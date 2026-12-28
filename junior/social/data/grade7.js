/* 國中社會七年級（七上＋七下・台灣史、台灣地理、個人社會與民主政治）完整講義與題庫 — 108 課綱會考導向 */
window.JH_SOCIAL_DATA_G7 = {
  gradeId: "jh7",
  gradeLabel: "七年級社會",
  semesters: [
    {
      semesterId: "jh7-1",
      semesterLabel: "七上",
      bookTitle: "國中社會七上：史前至鄭氏台灣、台灣地形海岸與個人社區",
      units: [
        /* ==================== Unit 1: jh7-1-u1 (Ch1 歷史) ==================== */
        {
          id: "jh7-1-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中社會",
          track: "歷史",
          code: "Ch1",
          title: "史前台灣、大航海時代與鄭氏時期",
          subtitle: "舊石器長濱、新石器卑南圓山、金屬器十三行、荷西轉口與鄭氏軍屯",
          examTags: ["史前文化分期", "南島語族", "荷西轉口貿易", "熱蘭遮城", "鄭氏軍屯", "會考必考"],
          summary:
            "從距今數萬年前的史前文化與原住民族起源出發，梳理十七世紀大航海時代荷蘭與西班牙將台灣納入世界貿易體系的歷程，並理解鄭氏時期以台灣為反清復明基地、推動軍屯拓墾與海上貿易的歷史意義。",
          seniorBridge: {
            title: "銜接高中：早期台灣與東亞海洋貿易網絡",
            desc: "七上建立史前分期與荷西鄭時期脈絡後，高一台灣史將深化南島語族「出台灣說」、荷蘭東印度公司帳簿史料與東亞白銀貿易體系分析。",
            href: "../../history/index.html"
          },
          lessons: {
            basic: {
              focus: "辨識台灣史前文化三大時期（舊石器、新石器、金屬器）代表遺址、器物特徵與原住民族基本分布。",
              keyPoints: [
                {
                  heading: "台灣史前文化三大分期與代表遺址",
                  content:
                    "考古學依人類使用工具與生活方式，將台灣史前時代分為舊石器、新石器與金屬器三期。舊石器時代以台東「長濱文化」為代表，採打製石器、漁獵採集且已知用火；新石器時代出現磨製石器、陶器與農耕，代表遺址為台北「圓山文化」（貝塚）與台東「卑南文化」（石板棺與玉器）；金屬器時代以新北八里「十三行文化」最具代表性，已能煉鐵，並出土中國銅錢、玻璃珠等外來貿易品。",
                  formula: "舊石器（長濱：打製／漁獵）→ 新石器（圓山、卑南：磨製／陶器／農耕）→ 金屬器（十三行：煉鐵／海外貿易）",
                  svgCaption: "台灣史前文化三大時期演進與代表遺址對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣史前文化三大時期對照圖">
  <defs>
    <marker id="jhso7-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣史前文化三大分期演進圖</text>
  <rect x="20" y="48" width="132" height="120" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="86" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">舊石器時代</text>
  <text x="86" y="92" text-anchor="middle" font-size="11" fill="#78350f">代表：長濱文化</text>
  <text x="86" y="114" text-anchor="middle" font-size="10.5" fill="#78350f">工具：打製石器</text>
  <text x="86" y="134" text-anchor="middle" font-size="10.5" fill="#78350f">生計：漁獵採集</text>
  <text x="86" y="154" text-anchor="middle" font-size="10.5" fill="#78350f">特徵：已知用火</text>
  <line x1="152" y1="108" x2="170" y2="108" stroke="#475569" stroke-width="2" marker-end="url(#jhso7-u1-m1)"/>
  <rect x="174" y="48" width="132" height="120" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">新石器時代</text>
  <text x="240" y="92" text-anchor="middle" font-size="11" fill="#14532d">代表：圓山／卑南</text>
  <text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#14532d">工具：磨製石器陶器</text>
  <text x="240" y="134" text-anchor="middle" font-size="10.5" fill="#14532d">生計：定居農耕</text>
  <text x="240" y="154" text-anchor="middle" font-size="10.5" fill="#14532d">特徵：貝塚／石板棺</text>
  <line x1="306" y1="108" x2="324" y2="108" stroke="#475569" stroke-width="2" marker-end="url(#jhso7-u1-m1)"/>
  <rect x="328" y="48" width="132" height="120" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="394" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">金屬器時代</text>
  <text x="394" y="92" text-anchor="middle" font-size="11" fill="#1e3a8a">代表：十三行文化</text>
  <text x="394" y="114" text-anchor="middle" font-size="10.5" fill="#1e3a8a">工具：煉鐵、鐵器</text>
  <text x="394" y="134" text-anchor="middle" font-size="10.5" fill="#1e3a8a">生計：農耕＋貿易</text>
  <text x="394" y="154" text-anchor="middle" font-size="10.5" fill="#1e3a8a">特徵：銅錢／玻璃珠</text>
  <g class="svg-anno">
    <rect x="20" y="186" width="440" height="54" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">判題關鍵：出現「陶器／農耕」即進入新石器；出現「煉鐵／外來銅錢」即屬金屬器</text>
    <text x="240" y="228" text-anchor="middle" font-size="10.5" fill="#334155">史前與歷史時代分界：有無「文字記載」（台灣於十七世紀荷蘭時期進入歷史時代）</text>
  </g>
</svg>`
                },
                {
                  heading: "台灣原住民族與傳統社會制度",
                  content:
                    "台灣原住民族屬於南島語族，早期依居住地與漢化程度曾被清代文獻區分為「平埔族群」（多居西部平原與宜蘭，如西拉雅族、凱達格蘭族）與「高山族群」（多居山地與東部，如泰雅、阿美、排灣、布農、達悟等族）。各族社會組織多元：例如阿美族與卑南族為母系社會（從妻居、由女性繼承家產），排灣族與魯凱族則具備明確的貴族與平民階級制度，並以百步蛇、陶壺與琉璃珠為重要文化象徵。",
                  formula: "台灣原住民族 ＝ 南島語族 ｜ 母系代表：阿美、卑南 ｜ 階級制度：排灣、魯凱",
                  svgCaption: "台灣原住民族多元社會制度與文化特色分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣原住民族多元社會制度圖">
  <defs>
    <marker id="jhso7-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣原住民族社會制度與文化代表</text>
  <rect x="165" y="42" width="150" height="34" rx="17" fill="#0f766e"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">南島語族・多元社會</text>
  <line x1="190" y1="76" x2="96" y2="104" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jhso7-u1-m2)"/>
  <line x1="240" y1="76" x2="240" y2="104" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jhso7-u1-m2)"/>
  <line x1="290" y1="76" x2="384" y2="104" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jhso7-u1-m2)"/>
  <rect x="20" y="108" width="136" height="72" rx="8" fill="#fdf2f8" stroke="#db2777"/>
  <text x="88" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">母系社會</text>
  <text x="88" y="150" text-anchor="middle" font-size="10.5" fill="#831843">阿美族、卑南族</text>
  <text x="88" y="168" text-anchor="middle" font-size="10" fill="#831843">從妻居、女性持家</text>
  <rect x="172" y="108" width="136" height="72" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <text x="240" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">階級社會</text>
  <text x="240" y="150" text-anchor="middle" font-size="10.5" fill="#713f12">排灣族、魯凱族</text>
  <text x="240" y="168" text-anchor="middle" font-size="10" fill="#713f12">頭目貴族／百步蛇</text>
  <rect x="324" y="108" width="136" height="72" rx="8" fill="#ecfeff" stroke="#0891b2"/>
  <text x="392" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#155e75">漁團與氏族</text>
  <text x="392" y="150" text-anchor="middle" font-size="10.5" fill="#164e63">達悟族（拼板舟）</text>
  <text x="392" y="168" text-anchor="middle" font-size="10" fill="#164e63">布農族（八部合音）</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="48" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">平埔族群（如西拉雅族）因早與漢人接觸，部分留下「新港文書」雙語契約</text>
    <text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#334155">今日台灣法定原住民族共 16 族，尊重各族傳統領域與語言文化復振</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "考古隊在某遺址挖出煉鐵爐遺跡、瑪瑙珠與唐宋時期中國銅錢，該遺址最可能屬於台灣哪一個史前文化時期？"
            },
            standard: {
              focus: "掌握荷蘭與西班牙在台統治據點、轉口貿易商品流向，以及鄭氏時期的軍屯政策與海貿體系。",
              keyPoints: [
                {
                  heading: "大航海時代：荷蘭與西班牙的台灣經營",
                  content:
                    "1624 年荷蘭東印度公司（VOC）進駐台南安平，興建熱蘭遮城（今安平古堡）與普羅民遮城（今赤嵌樓），以台灣作為對中國、日本與東南亞的轉口貿易基地，輸出鹿皮（銷日本）、蔗糖（銷日本與波斯），並輸入中國絲綢與瓷器。為增加農產，荷蘭招募漢人來台開墾（王田制度），並以羅馬拼音拼寫西拉雅語傳教，形成「新港文書」。同時期 1626 年西班牙占領北台灣雞籠（聖薩爾瓦多城）與淡水（聖多明哥城），欲打開中日貿易與傳教，但於 1642 年遭荷蘭驅逐。",
                  formula: "荷蘭（1624–1662，南台：熱蘭遮城／鹿皮蔗糖／新港文書） vs. 西班牙（1626–1642，北台：雞籠淡水）",
                  svgCaption: "十七世紀荷蘭東印度公司台灣轉口貿易網與荷西據點示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="荷蘭台灣轉口貿易網示意圖">
  <defs>
    <marker id="jhso7-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
    <marker id="jhso7-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">十七世紀荷蘭台灣（大員）東亞轉口貿易網絡</text>
  <rect x="182" y="102" width="116" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="240" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">台灣（大員）</text>
  <text x="240" y="144" text-anchor="middle" font-size="10.5" fill="#78350f">熱蘭遮城・VOC</text>
  <rect x="24" y="96" width="96" height="48" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="72" y="117" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">中國大陸</text>
  <text x="72" y="135" text-anchor="middle" font-size="10" fill="#7f1d1d">絲綢、瓷器</text>
  <rect x="356" y="46" width="100" height="48" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="406" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">日本</text>
  <text x="406" y="85" text-anchor="middle" font-size="10" fill="#1e3a8a">白銀、銅</text>
  <rect x="356" y="144" width="100" height="48" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="406" y="165" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">東南亞／歐洲</text>
  <text x="406" y="183" text-anchor="middle" font-size="10" fill="#14532d">香料、胡椒</text>
  <line x1="120" y1="120" x2="178" y2="124" stroke="#b45309" stroke-width="2" marker-end="url(#jhso7-u1-m3)"/>
  <line x1="298" y1="112" x2="352" y2="78" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhso7-u1-m4)"/>
  <line x1="298" y1="142" x2="352" y2="164" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhso7-u1-m4)"/>
  <g class="svg-anno">
    <text x="148" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">生絲瓷器</text>
    <text x="318" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">鹿皮／蔗糖</text>
    <text x="318" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">蔗糖轉運</text>
    <rect x="24" y="202" width="432" height="42" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1642 年荷蘭北上驅逐西班牙，獨占台灣南北貿易；1652 年因重稅爆發郭懷一事件</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#334155">台灣大宗本土出口品：鹿皮（主要銷往日本製作武士甲冑）與蔗糖</text>
  </g>
</svg>`
                },
                {
                  heading: "鄭氏時期的政經建設與海上貿易",
                  content:
                    "1661 年鄭成功由鹿耳門登陸，隔年迫使荷蘭長官揆一投降，建立台灣第一個漢人政權。為解決龐大軍隊糧食問題，推行「寓兵於農」的軍屯制度，留下左營、新營、林鳳營等軍屯地名。鄭經時期由陳永華輔政，興建全台首座孔廟（台南孔廟）並設學校推行科舉。面對清廷實施「海禁」與「遷界令」封鎖經濟，鄭氏轉而透過走私及與日本、英國、東南亞通商，出口蔗糖、鹿皮，進口軍需與日用品，維持政權運作至 1683 年施琅攻台降清。",
                  formula: "鄭成功（驅荷・軍屯）→ 鄭經與陳永華（孔廟・文教・英日南洋海貿）→ 1683 年施琅攻台結束",
                  svgCaption: "鄭氏時期政權架構、軍屯開墾與突破海禁對外貿易示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鄭氏時期軍屯與海貿圖">
  <defs>
    <marker id="jhso7-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#991b1b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">鄭氏時期（1662–1683）三大核心治理措施</text>
  <rect x="20" y="48" width="136" height="114" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">土地拓墾：軍屯</text>
  <text x="88" y="92" text-anchor="middle" font-size="10.5" fill="#7f1d1d">寓兵於農解決軍糧</text>
  <text x="88" y="112" text-anchor="middle" font-size="10.5" fill="#7f1d1d">地名：左營、前鎮</text>
  <text x="88" y="132" text-anchor="middle" font-size="10.5" fill="#7f1d1d">新營、林鳳營等</text>
  <text x="88" y="152" text-anchor="middle" font-size="10" fill="#991b1b">主力集中嘉南高屏</text>
  <rect x="172" y="48" width="136" height="114" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">文教建設：陳永華</text>
  <text x="240" y="92" text-anchor="middle" font-size="10.5" fill="#713f12">興建全台首座孔廟</text>
  <text x="240" y="112" text-anchor="middle" font-size="10.5" fill="#713f12">（台南孔廟）</text>
  <text x="240" y="132" text-anchor="middle" font-size="10.5" fill="#713f12">設各級學校辦科舉</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" fill="#854d0e">建立漢人儒學傳統</text>
  <rect x="324" y="48" width="136" height="114" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">經濟命脈：海貿</text>
  <text x="392" y="92" text-anchor="middle" font-size="10.5" fill="#1e3a8a">抗衡清廷海禁遷界</text>
  <text x="392" y="112" text-anchor="middle" font-size="10.5" fill="#1e3a8a">與日、英、南洋通商</text>
  <text x="392" y="132" text-anchor="middle" font-size="10.5" fill="#1e3a8a">出口：蔗糖、鹿皮</text>
  <text x="392" y="152" text-anchor="middle" font-size="10" fill="#1e40af">進口：軍火、布匹</text>
  <g class="svg-anno">
    <rect x="20" y="180" width="440" height="60" rx="8" fill="#fff7ed" stroke="#ea580c"/>
    <text x="240" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">行政演變：鄭成功設「承天府＋天興、萬年二縣」→ 鄭經升格為「二州」</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#7c2d12">1683 年清將施琅於澎湖擊敗鄭軍，鄭克塽降清，台灣納入清帝國版圖</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "鄭氏時期因清廷實施海禁與遷界令，導致中國貨物來源受阻，鄭經政府採取哪兩項關鍵策略維繫財政與糧食？"
            },
            advanced: {
              focus: "銜接高中史學方法：解析「出台灣說」南島語族遷徙證據，以及荷蘭東印度公司贌社制度與地方會議的統治機制。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 南島語族「出台灣說」與考古語言學證據",
                  isExtended: true,
                  content:
                    "銜接高一台灣史核心議題：全球南島語族分布西起非洲馬達加斯加、東至南美復活節島、北起台灣、南至紐西蘭。語言學家發現全球南島語十個主要語群中，有九個僅分布於台灣（台灣南島語最具多樣性），結合台灣花蓮豐田玉器出土於菲律賓與東南亞的考古證據，支持「出台灣說（Out of Taiwan）」——台灣極可能是南島語族向太平洋與印度洋擴散的重要原鄉之一。",
                  formula: "語言多樣性最高（9/10 語群在台）＋ 台灣玉海外出土 ＝ 支持南島語族「出台灣說」",
                  svgCaption: "南島語族「出台灣說」語言多樣性與海上擴散路徑示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="南島語族出台灣說擴散路徑圖">
  <defs>
    <marker id="jhso7-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 南島語族「出台灣說」擴散模型</text>
  <circle cx="240" cy="72" r="24" fill="#ef4444" opacity="0.9"/>
  <text x="240" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">台灣</text>
  <path d="M 218 82 Q 130 106 86 154" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#jhso7-u1-m6)"/>
  <path d="M 240 96 L 240 144" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#jhso7-u1-m6)"/>
  <path d="M 262 82 Q 350 106 394 154" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#jhso7-u1-m6)"/>
  <rect x="20" y="158" width="132" height="38" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="86" y="181" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">西：馬達加斯加</text>
  <rect x="174" y="148" width="132" height="48" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">南：菲律賓、印尼</text>
  <text x="240" y="186" text-anchor="middle" font-size="10.5" fill="#14532d">延伸至紐西蘭</text>
  <rect x="328" y="158" width="132" height="38" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="394" y="181" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">東：復活節島</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="38" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">雙重證據：台灣擁有 9/10 南島語族主要分支 ＋ 花蓮玉器跨海出土於東南亞</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 荷蘭統治雙軌制：贌社制度與地方會議",
                  isExtended: true,
                  content:
                    "荷蘭在台人力有限，為有效控制原住民部落與榨取鹿皮利潤，設計兩套精密制度：政治上召開「地方會議」，由荷蘭長官頒發藤杖給歸順部落長老，建立間接統治權威；經濟上推行「贌社制度」，由漢商公開競標取得單一部落的獨家貿易權（以日用品交換鹿皮），荷蘭公司直接向得標漢商收取高額標金，既省下行政成本又穩定財政，卻也因漢商轉嫁成本而加深對原住民的剝削。",
                  formula: "政治間接統治（地方會議・頒藤杖）＋ 經濟包稅專賣（贌社制度・漢商競標）",
                  svgCaption: "荷蘭東印度公司「地方會議」與「贌社制度」三方關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="荷蘭地方會議與贌社制度關係圖">
  <defs>
    <marker id="jhso7-u1-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 荷蘭統治雙軌：地方會議與贌社制度</text>
  <rect x="160" y="44" width="160" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">荷蘭東印度公司</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#6d28d9">殖民統治者（最高權威）</text>
  <line x1="190" y1="88" x2="112" y2="128" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jhso7-u1-m7)"/>
  <line x1="290" y1="88" x2="368" y2="128" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jhso7-u1-m7)"/>
  <rect x="24" y="132" width="176" height="54" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="112" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">漢人贌商（競標得標）</text>
  <text x="112" y="174" text-anchor="middle" font-size="10.5" fill="#78350f">繳交標金換取獨占貿易權</text>
  <rect x="280" y="132" width="176" height="54" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="368" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">原住民各社（長老）</text>
  <text x="368" y="174" text-anchor="middle" font-size="10.5" fill="#14532d">出席地方會議、獲頒藤杖</text>
  <line x1="200" y1="159" x2="276" y2="159" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso7-u1-m7)"/>
  <g class="svg-anno">
    <text x="238" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">布鹽換鹿皮</text>
    <rect x="24" y="200" width="432" height="44" rx="8" fill="#fef2f2" stroke="#f43f5e"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">結果：荷蘭穩收標金，卻因贌商壟斷定價造成原住民負擔加重、鹿群銳減</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#881337">同時期「麻豆社事件」後荷蘭武力征伐，奠定南台灣統治基礎</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 荷蘭推行「贌社制度」時，為何不直接派遣荷蘭官員逐社收購鹿皮，而要交由漢商公開競標？"
            }
          },
          confusions: [
            {
              title: "台灣史前四大代表遺址特徵對照",
              subtitle: "會考最常以「出土器物」反推遺址名稱與文化分期",
              headers: ["代表遺址", "常見誤判陷阱", "正確分期與核心特徵"],
              rows: [
                ["長濱文化（台東）", "誤以為出現陶器或農耕", "舊石器時代：打製石器、漁獵採集、已知用火，無陶器與農耕"],
                ["圓山文化（台北）", "誤與十三行混淆為金屬器", "新石器時代：巨大貝塚、磨製石器、有段石錛、陶器"],
                ["卑南文化（台東）", "誤以為是舊石器（因同在台東）", "新石器時代：聚落規模大、石板棺葬、精美玉玦與玉管"],
                ["十三行文化（新北）", "誤以為只會用石器", "金屬器時代：煉鐵作坊、人面陶罐、中國銅錢與玻璃珠（海外貿易）"]
              ],
              tip: "記法：台東有兩大遺址，舊「長」新「卑」；北部也有兩大，新「圓」金「十三」！看到銅錢、煉鐵就選十三行。"
            },
            {
              title: "荷蘭時期 vs. 鄭氏時期治理措施辨析",
              subtitle: "兩時期都重視蔗糖與鹿皮貿易，但統治目的與文教政策截然不同",
              headers: ["比較項目", "荷蘭時期（1624–1662）", "鄭氏時期（1662–1683）"],
              rows: [
                ["統治定位", "東亞商業轉口基地（VOC 營利優先）", "反清復明政治軍事基地（第一個漢人政權）"],
                ["土地開墾", "王田制度（土地歸荷蘭公司，募漢人佃耕）", "軍屯制度（寓兵於農，官田、私田、營盤田）"],
                ["文化教育", "新港文書（羅馬拼音寫西拉雅語，宣教為主）", "陳永華建台南孔廟、設學校辦科舉（儒學漢化）"]
              ],
              tip: "看到「王田、贌社、新港文書、郭懷一」選荷蘭；看到「軍屯、左營新營、陳永華孔廟、突破海禁」選鄭氏！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u1-q1",
              unitId: "jh7-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "某博物館展出台灣史前遺址文物，展櫃中同時陳列了「石板棺模型」、「精緻玉玦」與「磨製石鐮」。這批文物最可能出土自哪一個史前文化遺址？",
              options: [
                { label: "A", text: "台東卑南文化" },
                { label: "B", text: "台東長濱文化" },
                { label: "C", text: "新北十三行文化" },
                { label: "D", text: "台南大坌坑文化" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識關鍵器物：「磨製石鐮」代表新石器時代農耕，「石板棺」與「玉玦」為卑南文化最具代表性的墓葬與玉器特徵。",
                  "台東長濱文化屬舊石器時代，僅有打製石器，無磨製石器與玉器。"
                ],
                conceptBasis: "卑南文化為台灣東部新石器時代晚期代表，以石板棺聚落與玉器著稱。",
                formula: "石板棺 ＋ 玉玦 ＋ 磨製農具 ＝ 台東卑南文化",
                optionAnalysis: {
                  A: "正確！卑南文化以石板棺與精美玉器聞名。",
                  B: "長濱文化為舊石器時代，無磨製石器與石板棺。",
                  C: "十三行文化為金屬器時代，核心特徵是煉鐵與外來銅錢。",
                  D: "大坌坑文化為新石器早期，代表特徵為粗繩紋陶，非大型石板棺聚落。"
                }
              }
            },
            {
              id: "jh7-1-u1-q2",
              unitId: "jh7-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "關於十七世紀西班牙占領北台灣的敘述，下列何者正確？",
              options: [
                { label: "A", text: "以台南安平熱蘭遮城作為統治中心" },
                { label: "B", text: "先後占領雞籠與淡水，建立聖薩爾瓦多城與聖多明哥城" },
                { label: "C", text: "以羅馬拼音拼寫平埔族語，留下大量新港文書" },
                { label: "D", text: "最終遭鄭成功軍隊自鹿耳門登陸擊敗而撤出台灣" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1626 年西班牙由菲律賓北上占領雞籠（基隆，建聖薩爾瓦多城）與淡水（建聖多明哥城）。",
                  "1642 年西班牙遭荷蘭派兵北上驅逐，結束十六年的北台統治。"
                ],
                conceptBasis: "區分西班牙（北台雞籠、淡水）與荷蘭（南台大員、熱蘭遮城）的據點與結局。",
                formula: "西班牙（1626–1642）：雞籠聖薩爾瓦多城、淡水聖多明哥城",
                optionAnalysis: {
                  A: "熱蘭遮城為荷蘭人建於台南安平。",
                  B: "正確！西班牙以雞籠與淡水為北台據點。",
                  C: "新港文書為荷蘭傳教士拼寫台南西拉雅族語所留。",
                  D: "西班牙是被荷蘭驅逐（1642 年），荷蘭才是被鄭成功擊敗（1662 年）。"
                }
              }
            },
            {
              id: "jh7-1-u1-q3",
              unitId: "jh7-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "荷蘭統治台灣期間，一艘由台南大員出發、滿載台灣本土出產大宗商品的貨船正航向日本長崎，準備換取當地盛產的貴金屬。這艘貨船上最可能裝載哪些台灣物產？",
              options: [
                { label: "A", text: "茶葉與樟腦" },
                { label: "B", text: "鹿皮與蔗糖" },
                { label: "C", text: "稻米與煤礦" },
                { label: "D", text: "瓷器與香料" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "荷蘭時期台灣本土出口至日本的最主要物產為鹿皮（供日本武士製作甲冑護具）與蔗糖。",
                  "茶葉與樟腦是十九世紀清領後期開港通商後的北部大宗出口品。"
                ],
                conceptBasis: "十七世紀荷蘭台灣轉口貿易的本土商品結構：鹿皮、蔗糖銷日本與波斯。",
                formula: "荷蘭時期台灣出口 ＝ 鹿皮 ＋ 蔗糖（換取日本白銀）",
                optionAnalysis: {
                  A: "茶葉、樟腦為清末開港通商（1860 年代後）的主力商品。",
                  B: "正確！鹿皮與蔗糖是荷蘭時期台灣兩大出口支柱。",
                  C: "煤礦大規模開採始於清領後期與日治時期。",
                  D: "瓷器產自中國、香料產自東南亞，皆為轉口商品而非台灣本土物產。"
                }
              }
            },
            {
              id: "jh7-1-u1-q4",
              unitId: "jh7-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "今日台南與高雄一帶仍保留「新營」、「林鳳營」、「左營」、「前鎮」等地名。這些地名的由來最能反映鄭氏時期的哪一項統治背景？",
              options: [
                { label: "A", text: "清廷海禁導致軍隊糧食不足，推動寓兵於農的軍屯政策" },
                { label: "B", text: "荷蘭東印度公司為防範原住民反抗所設的軍事堡壘" },
                { label: "C", text: "陳永華為推廣儒學科舉而在各地設立的書院名稱" },
                { label: "D", text: "鄭成功與英國東印度公司簽約設立的對外商館據點" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "鄭成功來台後兵員眾多且清廷實施海禁封鎖糧源，遂派部隊分赴各地開墾荒地，平時耕作、戰時作戰，稱為「軍屯」。",
                  "部隊番號與將領姓氏（如林鳳、左衝鎮）遂成為今日「營」、「鎮」地名的來源。"
                ],
                conceptBasis: "從歷史地名（營、鎮）連結鄭氏時期「寓兵於農」軍屯拓墾。",
                formula: "營、鎮地名 ＝ 鄭氏軍屯制度（寓兵於農）",
                optionAnalysis: {
                  A: "正確！軍屯政策使嘉南高屏留下大量營、鎮地名。",
                  B: "荷蘭據點為熱蘭遮城、普羅民遮城，非營鎮地名。",
                  C: "陳永華建孔廟與學校，與營鎮軍隊編制無關。",
                  D: "英國商館設於台南安平，並非各地營鎮。"
                }
              }
            },
            {
              id: "jh7-1-u1-q5",
              unitId: "jh7-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・南島語族",
              stem: "[超綱延伸] 歷史語言學家提出南島語族「出台灣說（Out of Taiwan）」，主張台灣是南島語族向外擴散的重要原鄉。下列哪一組證據最能直接支持此一學說？",
              options: [
                { label: "A", text: "台灣保有全球南島語十個語群中的九個，且花蓮玉器出土於菲律賓與東南亞" },
                { label: "B", text: "台灣出土的長濱文化打製石器與中國北京猿人石器外型相似" },
                { label: "C", text: "荷蘭傳教士在台南以羅馬拼音記錄西拉雅語並簽訂土地契約" },
                { label: "D", text: "鄭經時期台灣曾派遣商船前往菲律賓呂宋島與日本長崎貿易" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依語言學「多樣性中心即原鄉」原則，台灣聚集 9/10 的南島語主要語群，顯示分化時間最久。",
                  "考古學上花蓮豐田玉製成的玉器跨海出土於菲律賓、越南等地，證實新石器時代即存在以台灣為核心的海上移動與交流網絡。"
                ],
                conceptBasis: "綜合語言學多樣性與考古物質文化證據推論「出台灣說」。",
                formula: "高語言多樣性（9/10）＋ 台灣玉跨海出土 ⇒ 出台灣說",
                optionAnalysis: {
                  A: "正確！語言分支多樣性與玉器考古證據共同支持出台灣說。",
                  B: "長濱文化屬舊石器時代，早於南島語族新石器航海擴散。",
                  C: "新港文書為十七世紀歷史時代史料，與數千年前史前擴散無關。",
                  D: "鄭氏海貿屬十七世紀漢人政權貿易，非南島語族起源證據。"
                }
              }
            },
            {
              id: "jh7-1-u1-q6",
              unitId: "jh7-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・贌社制度",
              stem: "[超綱延伸] 荷蘭東印度公司在台灣推行「贌社制度」，由漢商公開競標各原住民部落的貿易權。此制度對當時荷蘭公司與原住民社會造成的影響，下列敘述何者最精確？",
              options: [
                { label: "A", text: "荷蘭公司穩定取得高額標金，但贌商壟斷收購壓低鹿皮價格，加重原住民負擔" },
                { label: "B", text: "原住民獲得自由議價權，各部落因而累積龐大白銀財富" },
                { label: "C", text: "漢商不得進入原住民部落，鹿皮全數改由荷蘭士兵自行獵捕" },
                { label: "D", text: "因採行永續保育規範，台灣梅花鹿族群數量在荷蘭時期大幅增加" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "贌社制度屬於「包稅獨占」：荷蘭公司透過漢商競標輕鬆獲取高額標金。",
                  "得標漢商為回收標金並獲利，憑藉獨占地位壓低收購價或抬高日用品售價，導致原住民受剝削且過度獵鹿使鹿群銳減。"
                ],
                conceptBasis: "理解荷蘭贌社制度的經濟運作邏輯與對原住民生態社會的衝擊。",
                formula: "漢商競標（高標金）→ 獨占壓價 → 荷蘭獲利、原住民受害且鹿群銳減",
                optionAnalysis: {
                  A: "正確！贌社制度讓荷蘭穩賺標金，卻透過漢商轉嫁成本剝削原住民。",
                  B: "獨占制度反而剝奪原住民自由議價的空間。",
                  C: "恰恰相反，正是委託漢商進入部落進行貿易。",
                  D: "大量外銷導致台灣西部平原梅花鹿數量急劇減少。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh7-1-u2 (Ch2 地理) ==================== */
        {
          id: "jh7-1-u2",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中社會",
          track: "地理",
          code: "Ch2",
          title: "地圖經緯度、台灣位置與地形海岸",
          subtitle: "地圖要素比例尺、經緯度時區、台灣五大地形等高線與四面海岸",
          examTags: ["比例尺換算", "經緯度與時區", "等高線判讀", "五大地形", "四面海岸類型", "會考必考"],
          summary:
            "建立讀圖與空間定位核心能力，熟練比例尺大小比較與經度時差計算；認識台灣位處環太平洋火山帶與歐亞板塊交界的地理特色，並能透過等高線地形圖判讀台灣五大地形與東西南北四面海岸類型。",
          seniorBridge: {
            title: "銜接高中：地圖投影、GIS 空間疊圖與地形演育",
            desc: "七上掌握比例尺與等高線判讀後，高一地理將延伸至地圖投影變形、等高線坡度精算，以及地理資訊系統（GIS）多圖層疊圖選址分析。",
            href: "../../geo/index.html"
          },
          lessons: {
            basic: {
              focus: "認識地圖四要素（圖名、方向標、比例尺、圖例）、大／小比例尺差異與經緯線網格定位。",
              keyPoints: [
                {
                  heading: "地圖要素與大、小比例尺比較",
                  content:
                    "閱讀地圖須先確認圖名、方向標、比例尺與圖例。比例尺 ＝ 圖上距離 ÷ 實際距離，可用數字（1:25,000）、文字或圖示表示。在相同圖幅下，比例尺「大」（分母小，如 1:5,000）涵蓋的實際範圍小，但街道建物等內容非常詳細；比例尺「小」（分母大，如 1:500,000）涵蓋範圍廣，但內容較簡略。",
                  formula: "比例尺 ＝ 圖上距離 ÷ 實際距離 ｜ 分母越小 → 比例尺越大 → 範圍小、內容詳",
                  svgCaption: "相同圖幅下大比例尺與小比例尺範圍與詳略對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大小比例尺範圍與詳略對照圖">
  <defs>
    <marker id="jhso7-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">相同圖幅：大比例尺 vs. 小比例尺比較</text>
  <rect x="24" y="46" width="204" height="126" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">大比例尺（如 1 : 5,000）</text>
  <rect x="46" y="80" width="160" height="46" rx="4" fill="#ffffff" stroke="#93c5fd"/>
  <line x1="46" y1="103" x2="206" y2="103" stroke="#60a5fa" stroke-width="2"/>
  <line x1="100" y1="80" x2="100" y2="126" stroke="#60a5fa" stroke-width="2"/>
  <line x1="154" y1="80" x2="154" y2="126" stroke="#60a5fa" stroke-width="2"/>
  <rect x="60" y="86" width="24" height="12" fill="#3b82f6" rx="2"/>
  <rect x="114" y="109" width="26" height="12" fill="#0d9488" rx="2"/>
  <text x="126" y="144" text-anchor="middle" font-size="10.5" fill="#1e3a8a">分母小・涵蓋範圍小（單一社區）</text>
  <text x="126" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">內容極詳細（看清巷弄建物）</text>
  <rect x="252" y="46" width="204" height="126" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">小比例尺（如 1 : 500,000）</text>
  <rect x="274" y="80" width="160" height="46" rx="4" fill="#ffffff" stroke="#fde047"/>
  <ellipse cx="354" cy="103" rx="26" ry="14" fill="#fde68a" stroke="#ca8a04"/>
  <circle cx="348" cy="101" r="2.5" fill="#dc2626"/>
  <circle cx="364" cy="106" r="2.5" fill="#dc2626"/>
  <text x="354" y="144" text-anchor="middle" font-size="10.5" fill="#713f12">分母大・涵蓋範圍廣（全台灣）</text>
  <text x="354" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">內容較簡略（僅標主要城市）</text>
  <g class="svg-anno">
    <rect x="24" y="188" width="432" height="52" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="240" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">單位換算快招：1 公里 ＝ 100,000 公分（去掉 5 個零）</text>
    <text x="240" y="229" text-anchor="middle" font-size="10.5" fill="#14532d">例：1 : 50,000 地圖上 1 公分 ＝ 實際 50,000 公分 ＝ 500 公尺 ＝ 0.5 公里</text>
  </g>
</svg>`
                },
                {
                  heading: "經緯度網格、台灣絕對位置與時區換算",
                  content:
                    "緯線東西向延伸、指示南北位置，以赤道（0°）分南北半球，北回歸線（23.5°N）橫貫台灣中南部（嘉義、花蓮），使台灣跨熱帶與副熱帶。經線南北向連接兩極、指示東西位置，以本初經線（0°）分東西半球；地球每 24 小時自西向東自轉 360°，故每差 15° 經度相差 1 小時，且「東早西晚」（東邊時間較快）。台灣採東經 120° 為標準經線（UTC＋8）。",
                  formula: "台灣位置：約 22°N–25°N，120°E–122°E ｜ 時差 ＝ 經度差 ÷ 15°（東加西減）",
                  svgCaption: "經緯度網格、北回歸線通過台灣與經度時差計算示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="經緯度與經度時差示意圖">
  <defs>
    <marker id="jhso7-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">經緯度系統與全球時區（每 15° 差 1 小時）</text>
  <line x1="40" y1="114" x2="440" y2="114" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>
  <line x1="40" y1="74" x2="440" y2="74" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="150" y1="44" x2="150" y2="164" stroke="#334155" stroke-width="2"/>
  <line x1="250" y1="44" x2="250" y2="164" stroke="#94a3b8" stroke-width="1.2"/>
  <line x1="350" y1="44" x2="350" y2="164" stroke="#0d9488" stroke-width="2"/>
  <circle cx="150" cy="74" r="5" fill="#334155"/>
  <circle cx="350" cy="74" r="6" fill="#0d9488"/>
  <text x="72" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">赤道 0°</text>
  <text x="86" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">北回歸線 23.5°N</text>
  <text x="150" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">倫敦 0° (UTC+0)</text>
  <text x="350" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">台灣 120°E (UTC+8)</text>
  <line x1="162" y1="54" x2="338" y2="54" stroke="#0d9488" stroke-width="2" marker-end="url(#jhso7-u2-m2)"/>
  <g class="svg-anno">
    <text x="250" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">向東 120° ⇒ 120 ÷ 15 ＝ ＋8 小時</text>
    <rect x="24" y="194" width="432" height="48" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>
    <text x="240" y="214" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">口訣：東早西晚（往東加時、往西減時）；北回歸線以南屬熱帶、以北屬副熱帶</text>
    <text x="240" y="233" text-anchor="middle" font-size="10.5" fill="#334155">例：倫敦（0°）中午 12:00 時，台灣（120°E）為同日 20:00（晚上 8 點）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若倫敦（0°）當地時間為週三上午 9:00，請問台灣（120°E）與日本東京（135°E）此時各為幾點？"
            },
            standard: {
              focus: "掌握台灣五大地形（山地、丘陵、台地、盆地、平原）特徵、等高線地形判讀，以及台灣東西南北四面海岸類型。",
              keyPoints: [
                {
                  heading: "台灣五大地形與等高線地形圖判讀",
                  content:
                    "台灣位於歐亞板塊與菲律賓海板塊擠壓交界，島內多山且南北縱貫五大山脈（中央、雪山、玉山、阿里山、海岸山脈）。依地勢與起伏可分為五大地形：山地（海拔高、起伏大，占最多）、丘陵（海拔低於 1000 公尺、起伏和緩，如竹苗丘陵）、台地（頂部平坦、四周陡峭，如林口、桃園、八卦台地）、盆地（四周高、中間低，如台北、台中、埔里盆地）與平原（地勢低平，如嘉南、屏東、蘭陽平原）。等高線越密代表坡度越陡，越疏代表坡度越緩。",
                  formula: "等高線密 ＝ 坡陡 ｜ 等高線疏 ＝ 坡緩 ｜ V 字尖端指高處 ＝ 河谷；指低處 ＝ 山脊",
                  svgCaption: "等高線地形圖判讀：山峰、鞍部、山脊、河谷與陡緩坡對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等高線地形判讀示意圖">
  <defs>
    <marker id="jhso7-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等高線地形圖核心判讀法則</text>
  <ellipse cx="140" cy="112" rx="92" ry="54" fill="none" stroke="#b45309" stroke-width="1.5"/>
  <ellipse cx="132" cy="112" rx="64" ry="38" fill="none" stroke="#b45309" stroke-width="1.5"/>
  <ellipse cx="122" cy="112" rx="34" ry="20" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
  <polygon points="122,106 117,116 127,116" fill="#dc2626"/>
  <text x="122" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">300m</text>
  <text x="184" y="116" text-anchor="middle" font-size="10" fill="#92400e">200m</text>
  <text x="220" y="116" text-anchor="middle" font-size="10" fill="#92400e">100m</text>
  <rect x="262" y="48" width="196" height="124" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="360" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">四大必考判讀規則</text>
  <text x="274" y="92" font-size="10.5" fill="#1e293b">1. 密陡疏緩：左側密為陡坡</text>
  <text x="274" y="112" font-size="10.5" fill="#1e293b">2. 河谷：等高線向高處凹</text>
  <text x="274" y="132" font-size="10.5" fill="#1e293b">3. 山脊：等高線向低處凸</text>
  <text x="274" y="152" font-size="10.5" fill="#1e293b">4. 鞍部：兩山峰間低平處</text>
  <g class="svg-anno">
    <text x="64" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">線密：陡坡</text>
    <text x="196" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16a34a">線疏：緩坡</text>
    <rect x="24" y="192" width="432" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">盆地與台地判讀：盆地「中間數字低、四周高」；台地「頂部線極疏、周圍極密」</text>
    <text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#334155">台灣地形面積排序：山地 ＞ 丘陵、台地 ＞ 平原、盆地（但人口多集中平原與盆地）</text>
  </g>
</svg>`
                },
                {
                  heading: "台灣東西南北四面海岸類型與利用",
                  content:
                    "台灣四面環海，因地質構造與外營力作用不同，形成截然不同的海岸景觀：北部為「岬灣海岸」（岩岸，海岸線曲折多天然良港如基隆港，並見野柳海蝕地形）；西部為「沙岸」（堆積作用為主，海岸線平直、多沙洲瀉湖與潮間帶，利於養殖漁業與曬鹽，但港口易淤積）；東部為「斷層海岸」（陡峭海崖逼近太平洋，如清水斷崖，腹地狹小）；南部恆春半島為「珊瑚礁海岸」（海水清澈溫暖，如墾丁，利於觀光潛水）。",
                  formula: "北：岬灣岩岸（良港）｜ 西：沙岸（沙洲潟湖養殖）｜ 東：斷層海岸（陡崖）｜ 南：珊瑚礁海岸（觀光）",
                  svgCaption: "台灣四面海岸類型、成因特色與人類土地利用總覽圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣四面海岸類型總覽圖">
  <defs>
    <marker id="jhso7-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣東西南北四面海岸類型與特色</text>
  <ellipse cx="240" cy="134" rx="34" ry="58" fill="#dcfce7" stroke="#16a34a" stroke-width="2" transform="rotate(14 240 134)"/>
  <text x="240" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">台灣</text>
  <rect x="164" y="38" width="152" height="40" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">北部：岬灣海岸（岩岸）</text>
  <text x="240" y="71" text-anchor="middle" font-size="10" fill="#1e3a8a">曲折多良港（基隆）、野柳</text>
  <rect x="16" y="106" width="154" height="58" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="93" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">西部：沙岸（堆積）</text>
  <text x="93" y="143" text-anchor="middle" font-size="10" fill="#78350f">平直、沙洲潟湖</text>
  <text x="93" y="158" text-anchor="middle" font-size="10" fill="#78350f">養殖漁業、曬鹽</text>
  <rect x="310" y="106" width="154" height="58" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="387" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">東部：斷層海岸</text>
  <text x="387" y="143" text-anchor="middle" font-size="10" fill="#6d28d9">陡峭逼近深海</text>
  <text x="387" y="158" text-anchor="middle" font-size="10" fill="#6d28d9">清水斷崖、交通險峻</text>
  <rect x="164" y="200" width="152" height="44" rx="7" fill="#fdf2f8" stroke="#db2777"/>
  <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">南部：珊瑚礁海岸</text>
  <text x="240" y="235" text-anchor="middle" font-size="10" fill="#831843">海水清澈溫暖、墾丁觀光</text>
  <g class="svg-anno">
    <line x1="170" y1="134" x2="202" y2="134" stroke="#d97706" stroke-width="1.8" marker-end="url(#jhso7-u2-m4)"/>
    <line x1="310" y1="134" x2="278" y2="134" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jhso7-u2-m4)"/>
  </g>
</svg>`
                }
              ],
              quickCheck: "若某濱海地區擁有廣大潮間帶、外海有沙洲屏障形成潟湖，居民多從事牡蠣與文蛤養殖，此處最可能位於台灣哪一側海岸？"
            },
            advanced: {
              focus: "銜接高中地理量化分析：利用等高線與比例尺計算實際坡度（%），以及運用 GIS 疊圖分析進行設施選址。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 等高線坡度定量計算與地形剖面",
                  isExtended: true,
                  content:
                    "銜接高一地理地形分析：坡度（Slope）定義為「垂直高度差（ΔH）÷ 水平距離（ΔD）× 100%」。實作時先由等高線讀出兩點海拔差，再以地圖比例尺將圖上距離換算為實際水平距離（注意兩者單位須同為公尺），相除即可精準比較兩條登山步道的陡緩程度。",
                  formula: "坡度(%) ＝ (高度差 ΔH ÷ 實際水平距離 ΔD) × 100%（單位皆須換算為公尺）",
                  svgCaption: "結合比例尺與等高線計算實際坡度範例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等高線坡度計算示意圖">
  <defs>
    <marker id="jhso7-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 等高線坡度定量計算模型</text>
  <polygon points="70,168 330,168 330,78" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
  <rect x="316" y="154" width="14" height="14" fill="none" stroke="#0d9488" stroke-width="1.5"/>
  <circle cx="70" cy="168" r="4.5" fill="#1d4ed8"/>
  <circle cx="330" cy="78" r="4.5" fill="#dc2626"/>
  <text x="58" y="164" text-anchor="end" font-size="11" font-weight="700" fill="#1d4ed8">A (100m)</text>
  <text x="342" y="76" font-size="11" font-weight="700" fill="#dc2626">B (250m)</text>
  <text x="200" y="186" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">實際水平距離 ΔD ＝ 500 m</text>
  <text x="394" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">ΔH ＝ 150 m</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="44" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="240" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">計算示範：坡度 ＝ 150 m ÷ 500 m × 100% ＝ 30%</text>
    <text x="240" y="235" text-anchor="middle" font-size="10.5" fill="#334155">（若圖上長 2 cm、比例尺 1 : 25,000，先算 ΔD ＝ 2 × 25,000 cm ＝ 500 m）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] GIS 地理資訊系統多圖層疊圖分析",
                  isExtended: true,
                  content:
                    "銜接高一地理資訊科技：GIS（地理資訊系統）將地表資訊拆分為「坡度圖、斷層帶圖、人口密度圖、交通路網圖」等獨立圖層。進行防災規劃或醫院、超商選址時，透過「疊圖分析（Overlay）」篩選同時符合多項條件（例如：坡度小於 15%、距離活動斷層超過 500 公尺且人口密集）的交集區域，提升決策科學性。",
                  formula: "GIS 疊圖分析 ＝ 多重條件圖層（地形 ＋ 地質 ＋ 人口）取交集 → 找出最適區位",
                  svgCaption: "GIS 多圖層疊圖分析選址流程示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GIS多圖層疊圖分析示意圖">
  <defs>
    <marker id="jhso7-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] GIS 多圖層疊圖分析（Overlay）</text>
  <polygon points="48,66 178,66 208,92 78,92" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="128" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">圖層 1：地形坡度圖</text>
  <polygon points="48,104 178,104 208,130 78,130" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="128" y="121" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">圖層 2：斷層與淹水潛勢</text>
  <polygon points="48,142 178,142 208,168 78,168" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="128" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">圖層 3：人口與交通路網</text>
  <line x1="216" y1="117" x2="262" y2="117" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#jhso7-u2-m6)"/>
  <rect x="272" y="64" width="184" height="106" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="364" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">疊圖交集結果</text>
  <text x="364" y="112" text-anchor="middle" font-size="10.5" fill="#312e81">✓ 地勢平緩、遠離斷層</text>
  <text x="364" y="132" text-anchor="middle" font-size="10.5" fill="#312e81">✓ 避開低窪淹水區</text>
  <text x="364" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4338ca">→ 選定防災庇護所／醫院</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="48" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">會考與高中銜接：看到「同時考量多項空間條件選址」即為 GIS 疊圖分析</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#713f12">若強調「距離某設施 500 公尺範圍內」則屬 GIS 環域分析（Buffer）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 在比例尺 1 : 20,000 的等高線圖上，甲、乙兩點圖上相距 4 公分，海拔分別為 120 公尺與 280 公尺，求甲乙間的平均坡度（%）？"
            }
          },
          confusions: [
            {
              title: "比例尺大小與涵蓋範圍的反比關係",
              subtitle: "常把「分母數字大」誤認為「大比例尺」",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念"],
              rows: [
                ["數字大小判斷", "以為 1 : 100,000 比 1 : 10,000 比例尺大", "比例尺是分數！1/10,000 ＞ 1/100,000，分母越小比例尺越大"],
                ["適用情境", "畫台灣全島交通網選大比例尺", "涵蓋大範圍（全台灣、世界）須用小比例尺；畫校園平面圖才用大比例尺"]
              ],
              tip: "口訣：把比例尺看成分數！分母小＝大比例尺＝範圍小、畫超細（大細、小粗）。"
            },
            {
              title: "等高線山脊 vs. 河谷與台地 vs. 盆地",
              subtitle: "看錯等高線凹凸方向或忽略高程數字遞增方向",
              headers: ["地形組合", "常見迷思／陷阱", "正確判讀技巧"],
              rows: [
                ["河谷 vs. 山脊", "只看 V 字形狀卻不看高度數字", "V 字尖端指向「高處（數字大）」是河谷（易積水成溪）；指向「低處（數字小）」是山脊"],
                ["台地 vs. 盆地", "兩者中間等高線都很稀疏，容易混為一談", "看高程數字：中間高四周低是台地（或高原）；中間低四周高才是盆地"]
              ],
              tip: "判讀等高線第一件事一定是「先找高度數字」，確認哪邊高、哪邊低再下判斷！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u2-q1",
              unitId: "jh7-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "小華想繪製一張能清楚標示校門口斑馬線、便利商店與每條巷弄名稱的「校園周邊安全步行地圖」，在相同紙張大小下，選擇下列哪一個比例尺最合適？",
              options: [
                { label: "A", text: "1 : 2,500" },
                { label: "B", text: "1 : 50,000" },
                { label: "C", text: "1 : 250,000" },
                { label: "D", text: "1 : 1,000,000" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "要詳細呈現校園周邊巷弄與斑馬線，需要「涵蓋範圍小、內容極詳細」的大比例尺。",
                  "比較四個分數，分母最小者 1 : 2,500 比例尺最大，最為合適。"
                ],
                conceptBasis: "大比例尺（分母小）涵蓋範圍小但內容詳細，適合繪製社區與校園地圖。",
                formula: "1/2,500 ＞ 1/50,000 ＞ 1/250,000 ＞ 1/1,000,000",
                optionAnalysis: {
                  A: "正確！分母最小、比例尺最大，最能詳繪巷弄與建物。",
                  B: "適合鄉鎮級地形圖，巷弄細節不足。",
                  C: "適合縣市級交通圖。",
                  D: "適合全國或大區域地圖，完全無法呈現單一巷弄。"
                }
              }
            },
            {
              id: "jh7-1-u2-q2",
              unitId: "jh7-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎計算",
              stem: "台灣（東經 120°）正在週六晚間 20:00 轉播一場在英國倫敦（經度 0°）舉行的國際足球賽現場直播。請問此時倫敦當地的標準時間為週六幾點？",
              options: [
                { label: "A", text: "中午 12:00" },
                { label: "B", text: "下午 16:00" },
                { label: "C", text: "週日凌晨 04:00" },
                { label: "D", text: "上午 08:00" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "台灣（120°E）與倫敦（0°）經度相差 120°，時差 ＝ 120° ÷ 15° ＝ 8 小時。",
                  "倫敦位於台灣西方，依「東早西晚」原則須減去 8 小時：20:00 − 8 ＝ 12:00。"
                ],
                conceptBasis: "每差 15° 經度差 1 小時，向西計算時間須相減。",
                formula: "時差 ＝ 120 ÷ 15 ＝ 8 小時 ； 20 − 8 ＝ 12:00",
                optionAnalysis: {
                  A: "正確！20:00 減去 8 小時即為週六中午 12:00。",
                  B: "誤將時差算成 4 小時。",
                  C: "方向算反，把倫敦當成在台灣東邊加了 8 小時。",
                  D: "誤減去 12 小時。"
                }
              }
            },
            {
              id: "jh7-1-u2-q3",
              unitId: "jh7-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "某地形區的等高線呈現「中央大片區域幾乎沒有等高線且高程約 250 公尺，周圍四面則緊密排列著 200、150、100 公尺的等高線」。此地形最可能與台灣哪一個地形區類型相同？",
              options: [
                { label: "A", text: "林口台地" },
                { label: "B", text: "台北盆地" },
                { label: "C", text: "嘉南平原" },
                { label: "D", text: "中央山脈" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "中央高（250m）且等高線極稀疏代表「頂部平坦」，周圍等高線極密且向外遞減代表「四周坡度陡峭」。",
                  "頂部平坦、四周陡峭正是「台地」的標準地形特徵，對應林口台地、桃園台地或八卦台地。"
                ],
                conceptBasis: "台地為中間高且平、四周陡降；盆地則為中間低、四周高。",
                formula: "中央高平 ＋ 四周密降 ＝ 台地（如林口台地）",
                optionAnalysis: {
                  A: "正確！林口台地即具備頂部平坦、周緣陡峭的特徵。",
                  B: "盆地應為中央海拔低、四周海拔高。",
                  C: "平原海拔低平，周圍不會出現密集陡降等高線。",
                  D: "山地缺乏大面積平坦頂部，等高線呈尖峰起伏。"
                }
              }
            },
            {
              id: "jh7-1-u2-q4",
              unitId: "jh7-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "蘇花公路沿線常見高聳峭壁緊鄰深邃太平洋，路基常因落石與坍方而修築隧道改道。此一路段所呈現的台灣海岸類型為何？",
              options: [
                { label: "A", text: "斷層海岸" },
                { label: "B", text: "岬灣海岸" },
                { label: "C", text: "沙岸" },
                { label: "D", text: "珊瑚礁海岸" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "蘇花公路位於台灣東部（宜蘭蘇澳至花蓮），知名的清水斷崖即為板塊擠壓斷層抬升所形成。",
                  "其特徵為海崖高聳陡峭、逼近深海、缺乏平緩腹地，屬於斷層海岸。"
                ],
                conceptBasis: "台灣東部海岸多為斷層海岸，以陡峭海崖與深海緊鄰為特徵。",
                formula: "台灣東部（蘇花、清水斷崖）＝ 斷層海岸",
                optionAnalysis: {
                  A: "正確！台灣東部蘇花沿岸為典型斷層海岸。",
                  B: "岬灣海岸主要分布於台灣北部（如基隆、東北角）。",
                  C: "沙岸主要分布於台灣西部（平直多沙洲潟湖）。",
                  D: "珊瑚礁海岸主要分布於台灣南部恆春半島（如墾丁）。"
                }
              }
            },
            {
              id: "jh7-1-u2-q5",
              unitId: "jh7-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・坡度計算",
              stem: "[超綱延伸] 在一張比例尺為 1 : 25,000 的等高線地形圖上，甲、乙兩登山口的圖上直線距離為 4 公分，甲點海拔 150 公尺，乙點海拔 350 公尺。請問由甲點直線攀登至乙點的平均坡度為何？",
              options: [
                { label: "A", text: "20%" },
                { label: "B", text: "2%" },
                { label: "C", text: "50%" },
                { label: "D", text: "8%" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先算實際水平距離 ΔD ＝ 4 cm × 25,000 ＝ 100,000 cm ＝ 1,000 m。",
                  "再算垂直高度差 ΔH ＝ 350 − 150 ＝ 200 m。",
                  "平均坡度 ＝ (200 ÷ 1,000) × 100% ＝ 20%。"
                ],
                conceptBasis: "坡度 ＝ (垂直高度差 ÷ 實際水平距離) × 100%，務必統一單位為公尺。",
                formula: "ΔD ＝ 1000 m ； ΔH ＝ 200 m ⇒ 坡度 ＝ 200/1000 × 100% ＝ 20%",
                optionAnalysis: {
                  A: "正確！200 ÷ 1000 × 100% ＝ 20%。",
                  B: "公分換公尺時多除了一個 10，誤把 ΔD 算成 10,000 m。",
                  C: "分子分母或比例尺換算錯誤。",
                  D: "誤用圖上距離 4 直接運算。"
                }
              }
            },
            {
              id: "jh7-1-u2-q6",
              unitId: "jh7-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・GIS疊圖",
              stem: "[超綱延伸] 某縣政府規劃興建一座大型區域防災收容中心，要求選址必須同時滿足「海拔高於淹水潛勢線」、「避開活動斷層兩側 200 公尺」且「位於人口密度最高的三個里」。規劃團隊最應運用 GIS（地理資訊系統）的哪一項核心功能來篩選最適地點？",
              options: [
                { label: "A", text: "疊圖分析（Overlay）" },
                { label: "B", text: "最佳路徑分析" },
                { label: "C", text: "視域分析" },
                { label: "D", text: "等高線內插法" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題目要求「同時滿足」淹水潛勢、斷層帶距離與人口密度三項不同主題的空間條件。",
                  "在 GIS 中，將多張不同主題圖層疊合取交集以進行選址評估，即為疊圖分析（Overlay）。"
                ],
                conceptBasis: "多條件綜合選址採 GIS 疊圖分析；導航路線採路徑分析；瞭望台視野採視域分析。",
                formula: "多主題圖層取交集選址 ＝ GIS 疊圖分析",
                optionAnalysis: {
                  A: "正確！整合淹水、斷層與人口三圖層篩選交集區屬於疊圖分析。",
                  B: "最佳路徑分析用於計算兩點間最短或最快行車路線。",
                  C: "視域分析用於判斷高點可觀測到的可視範圍（如基地台、瞭望台）。",
                  D: "等高線內插用於推估地表高程，無法綜合人口與斷層選址。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 3: jh7-1-u3 (Ch3 公民) ==================== */
        {
          id: "jh7-1-u3",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中社會",
          track: "公民",
          code: "Ch3",
          title: "自我成長、家庭型態、友善校園與社區參與",
          subtitle: "人性尊嚴與基本人權、多元家庭平權、校園自治反霸凌與社區營造",
          examTags: ["人性尊嚴", "基本人權", "家庭型態與親屬", "校園自治", "社區營造", "會考必考"],
          summary:
            "從個人成長與人性尊嚴出發，認識法律保障的基本人權與兒少權益；理解現代多元家庭型態、親屬關係與家庭暴力防治機制，並學習透過校園學生自治、反霸凌與社區總體營造實踐公民參與。",
          seniorBridge: {
            title: "銜接高中：基本權利保障、民法親屬與公民社會參與",
            desc: "七上建立人權、多元家庭與社區參與基礎後，高一公民將深入憲法基本權限制之比例原則、民法法定財產制與審議式民主公共參與機制。",
            href: "../../civics/index.html"
          },
          lessons: {
            basic: {
              focus: "認識人性尊嚴、憲法基本人權分類，以及血親、姻親與現代多元家庭型態。",
              keyPoints: [
                {
                  heading: "人性尊嚴與憲法基本人權",
                  content:
                    "「人性尊嚴」是指每個人生而為人所擁有的內在價值，不可被當作工具或肆意貶抑，是一切人權的最高核心。我國憲法與《兒童權利公約（CRC）》保障人民享有平等權、自由權、受益權與參政權，且無論性別、族群、宗教或身心狀況，皆應受同等尊重；國家非因必要且符合法律保留與比例原則，不得任意侵害人民基本權利。",
                  formula: "核心基石：人性尊嚴 → 四大基本人權（平等權、自由權、受益權、參政權）",
                  svgCaption: "人性尊嚴為核心之憲法四大基本人權架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人性尊嚴與基本人權架構圖">
  <defs>
    <marker id="jhso7-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#991b1b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人性尊嚴與憲法四大基本人權</text>
  <rect x="165" y="42" width="150" height="36" rx="18" fill="#991b1b"/>
  <text x="240" y="65" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">核心：人性尊嚴</text>
  <rect x="18" y="102" width="102" height="76" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="69" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">平等權</text>
  <text x="69" y="144" text-anchor="middle" font-size="10" fill="#7f1d1d">法律之前</text>
  <text x="69" y="162" text-anchor="middle" font-size="10" fill="#7f1d1d">一律平等</text>
  <rect x="132" y="102" width="102" height="76" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="183" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">自由權</text>
  <text x="183" y="144" text-anchor="middle" font-size="10" fill="#1e3a8a">人身、言論</text>
  <text x="183" y="162" text-anchor="middle" font-size="10" fill="#1e3a8a">宗教、遷徙</text>
  <rect x="246" y="102" width="102" height="76" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="297" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">受益權</text>
  <text x="297" y="144" text-anchor="middle" font-size="10" fill="#14532d">受教、生存</text>
  <text x="297" y="162" text-anchor="middle" font-size="10" fill="#14532d">訴訟、請願</text>
  <rect x="360" y="102" width="102" height="76" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <text x="411" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">參政權</text>
  <text x="411" y="144" text-anchor="middle" font-size="10" fill="#713f12">選舉、罷免</text>
  <text x="411" y="162" text-anchor="middle" font-size="10" fill="#713f12">創制、複決</text>
  <g class="svg-anno">
    <rect x="18" y="194" width="444" height="48" rx="8" fill="#fff7ed" stroke="#ea580c"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">《兒童權利公約（CRC）》四大原則：禁止歧視、兒少最佳利益、生存發展、表意權</text>
    <text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#7c2d12">實質平等＝相同情形相同處理、不同情形合理差別待遇（如無障礙設施）</text>
  </g>
</svg>`
                },
                {
                  heading: "家庭型態變遷、親屬分類與家暴防治",
                  content:
                    "依《民法》規定，親屬分為配偶、血親（自然血親如父母子女；法定血親即收養關係）與姻親（因婚姻產生，如配偶的父母與兄弟姊妹）。現代台灣家庭型態日益多元，包含核心家庭（小家庭，夫妻＋未婚子女，目前占比最高）、折衷家庭（三代同堂）、擴展家庭（大家庭）、單親家庭、頂客家庭與重組家庭。若家庭中發生身體、精神或經濟上的不法侵害，應立即撥打 113 保護專線或 110 報警，並可向法院聲請保護令。",
                  formula: "親屬 ＝ 配偶 ＋ 血親（自然／法定收養）＋ 姻親 ｜ 家暴求助：113 保護專線、保護令",
                  svgCaption: "現代常見家庭型態比較與親屬關係分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現代家庭型態與親屬分類圖">
  <defs>
    <marker id="jhso7-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣常見家庭型態與民法親屬分類</text>
  <rect x="20" y="46" width="212" height="128" rx="8" fill="#f0fdfa" stroke="#0d9488"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">常見家庭型態</text>
  <text x="32" y="90" font-size="10.5" fill="#134e4a">• 核心家庭：父母＋未婚子女</text>
  <text x="32" y="110" font-size="10.5" fill="#134e4a">• 折衷家庭：祖孫三代同堂</text>
  <text x="32" y="130" font-size="10.5" fill="#134e4a">• 單親／隔代／重組／頂客家庭</text>
  <text x="32" y="150" font-size="10.5" fill="#134e4a">• 同婚家庭（司法院釋字748施行法）</text>
  <rect x="248" y="46" width="212" height="128" rx="8" fill="#eef2ff" stroke="#4f46e5"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">民法親屬關係</text>
  <text x="260" y="90" font-size="10.5" fill="#312e81">• 自然血親：父母、祖父母、手足</text>
  <text x="260" y="110" font-size="10.5" fill="#312e81">• 法定血親：經法院認可之收養</text>
  <text x="260" y="130" font-size="10.5" fill="#312e81">• 姻親：公婆、岳父母、嫂嫂、姊夫</text>
  <text x="260" y="150" font-size="10.5" fill="#b91c1c">✕ 親家（兩家父母）無親屬關係</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="50" rx="8" fill="#fef2f2" stroke="#e11d48"/>
    <text x="240" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">家暴非家務事！包含肢體、言語精神威脅與經濟控制（113 專線／法院核發保護令）</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#881337">性別平權：打破「男主外女主內」刻板印象，家務勞動應由家人共同分擔</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "小明的姊姊結婚後，小明的媽媽與姊夫的媽媽（兩方親家）在民法上是否具有姻親關係？"
            },
            standard: {
              focus: "掌握校園學生自治與受教權保障、校園霸凌類型與申訴管道，以及社區總體營造的自主參與精神。",
              keyPoints: [
                {
                  heading: "友善校園、學生自治與反霸凌機制",
                  content:
                    "學校是學生學習民主參與的重要場域。透過班會、學生會與校務會議學生代表，學生可行使「校園自治」與表意權，依《會議規範》提出動議、充分討論並表決公共事務。面對校園霸凌（包含肢體、言語、關係排擠、反擊與網路霸凌）或性別平等事件，受害者與旁觀者皆應保留證據，向師長、學務處防制霸凌專線（1953）或性別平等教育委員會提出檢舉，共同營造尊重界線的友善校園。",
                  formula: "校園自治（班會／學生會／表意權）＋ 反霸凌五類型（肢體、言語、關係、網路、反擊）",
                  svgCaption: "友善校園自治運作與校園霸凌辨識處理流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="校園自治與反霸凌處理流程圖">
  <defs>
    <marker id="jhso7-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">友善校園雙支柱：學生自治與反霸凌流程</text>
  <rect x="20" y="48" width="440" height="58" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="240" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">學生自治與會議程序（服從多數、尊重少數）</text>
  <text x="240" y="92" text-anchor="middle" font-size="10.5" fill="#1e3a8a">提案動議 → 附議成立 → 理性討論 → 多數決表決（不侵害少數基本權）</text>
  <rect x="20" y="122" width="130" height="56" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="85" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">1. 辨識與存證</text>
  <text x="85" y="164" text-anchor="middle" font-size="10" fill="#7f1d1d">截圖／記錄人時地</text>
  <line x1="150" y1="150" x2="170" y2="150" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u3-m3)"/>
  <rect x="174" y="122" width="132" height="56" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <text x="240" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">2. 通報與求助</text>
  <text x="240" y="164" text-anchor="middle" font-size="10" fill="#713f12">導師／學務處／1953</text>
  <line x1="306" y1="150" x2="326" y2="150" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u3-m3)"/>
  <rect x="330" y="122" width="130" height="56" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="395" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. 調查與輔導</text>
  <text x="395" y="164" text-anchor="middle" font-size="10" fill="#14532d">防制委員會公正處理</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="48" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">霸凌關鍵要件：具有欺負行為、故意性、造成損害（網路匿名造謠亦屬霸凌）</text>
    <text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#14532d">拒絕當冷漠旁觀者：適時制止、陪伴受害者或向師長通報皆是具體行動</text>
  </g>
</svg>`
                },
                {
                  heading: "社區意識、社區總體營造與志願結社",
                  content:
                    "社區是由居住在同一地理區域或擁有共同利益關係的居民所組成，並凝聚出關心公共事務的「社區意識」。政府與民間推動的「社區總體營造」，核心在於「由下而上、居民自主參與」——透過社區發展協會、巡守隊或環保志工，結合在地文化與產業特色解決環境髒亂、長者共餐或老屋活化等問題。此外，現代人亦可依共同理念加入非營利組織（NPO）等志願結社，擴大社會影響力。",
                  formula: "社區總體營造核心 ＝ 居民由下而上自主參與 ＋ 凝聚社區意識 ＋ 發展在地特色",
                  svgCaption: "社區總體營造由下而上運作與社區資源整合圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="社區總體營造運作示意圖">
  <defs>
    <marker id="jhso7-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">社區總體營造：由下而上的公共參與循環</text>
  <rect x="30" y="130" width="126" height="50" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <text x="93" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">在地居民</text>
  <text x="93" y="170" text-anchor="middle" font-size="10" fill="#115e59">發現需求・凝聚意識</text>
  <line x1="156" y1="155" x2="178" y2="155" stroke="#0d9488" stroke-width="2" marker-end="url(#jhso7-u3-m4)"/>
  <rect x="182" y="130" width="120" height="50" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="242" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">社區發展協會</text>
  <text x="242" y="170" text-anchor="middle" font-size="10" fill="#1e3a8a">志工組織・整合行動</text>
  <line x1="302" y1="155" x2="324" y2="155" stroke="#0d9488" stroke-width="2" marker-end="url(#jhso7-u3-m4)"/>
  <rect x="328" y="130" width="124" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="390" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">永續社區成果</text>
  <text x="390" y="170" text-anchor="middle" font-size="10" fill="#78350f">長照共餐・文化保存</text>
  <rect x="140" y="48" width="200" height="46" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">政府與外部專業團隊</text>
  <text x="240" y="85" text-anchor="middle" font-size="10" fill="#475569">提供補助經費、法規協助（輔導角色）</text>
  <line x1="240" y1="94" x2="240" y2="126" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#jhso7-u3-m4)"/>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">區分關鍵：社區發展協會屬「民間人民團體」；里辦公室屬「基層行政組織」</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">社區營造成功與否的決定因素是「居民持續主動參與」，而非單靠政府補助</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某社區居民自發成立「舊街文史工作隊」並向政府申請社造補助，試問該工作隊與「里長辦公室」在組織性質上有何根本差異？"
            },
            advanced: {
              focus: "銜接高中公民法學與民主素養：理解憲法第 23 條比例原則檢驗校規／人權限制，以及審議式民主公共參與模式。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 比例原則與正當法律程序檢驗人權限制",
                  isExtended: true,
                  content:
                    "銜接高一公民憲法核心：基本人權並非絕對無限制，但國家或學校（如校規管教）若要限制人民／學生權利，須符合憲法第 23 條公益目的並通過「比例原則」三子原則檢驗：（1）適當性原則：手段有助於達成正當目的；（2）必要性原則：在同樣有效的手段中，須選擇對權利侵害最小者；（3）衡量性原則：手段造成的損害不得與欲達成的利益顯失均衡。",
                  formula: "比例原則三步驟：適當性（有效）→ 必要性（侵害最小）→ 衡量性（利大於弊）",
                  svgCaption: "憲法比例原則三階段檢驗流程（以校規限制為例）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="憲法比例原則三階段檢驗圖">
  <defs>
    <marker id="jhso7-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 比例原則三階段檢驗（憲法第 23 條）</text>
  <rect x="20" y="50" width="132" height="114" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="86" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">1. 適當性原則</text>
  <text x="86" y="96" text-anchor="middle" font-size="10.5" fill="#4c1d95">採取的手段是否</text>
  <text x="86" y="114" text-anchor="middle" font-size="10.5" fill="#4c1d95">有助於達成正當</text>
  <text x="86" y="132" text-anchor="middle" font-size="10.5" fill="#4c1d95">公共目的？</text>
  <text x="86" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">關鍵字：有效達標</text>
  <line x1="152" y1="107" x2="170" y2="107" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhso7-u3-m5)"/>
  <rect x="174" y="50" width="132" height="114" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">2. 必要性原則</text>
  <text x="240" y="96" text-anchor="middle" font-size="10.5" fill="#1e3a8a">在多種有效手段中</text>
  <text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#1e3a8a">是否選擇對人民</text>
  <text x="240" y="132" text-anchor="middle" font-size="10.5" fill="#1e3a8a">侵害最小者？</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">關鍵字：最小侵害</text>
  <line x1="306" y1="107" x2="324" y2="107" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhso7-u3-m5)"/>
  <rect x="328" y="50" width="132" height="114" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="394" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 衡量性原則</text>
  <text x="394" y="96" text-anchor="middle" font-size="10.5" fill="#78350f">造成的人權損害</text>
  <text x="394" y="114" text-anchor="middle" font-size="10.5" fill="#78350f">是否與公益顯失</text>
  <text x="394" y="132" text-anchor="middle" font-size="10.5" fill="#78350f">均衡（殺雞用牛刀）</text>
  <text x="394" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">關鍵字：利大於弊</text>
  <g class="svg-anno">
    <rect x="20" y="182" width="440" height="58" rx="8" fill="#fef2f2" stroke="#e11d48"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">實例：學生上課滑手機，沒收並銷毀手機違反「必要性與衡量性原則」</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#881337">較合比例之最小侵害手段：依校規暫時保管至放學歸還，並兼顧程序正當性</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 社區參與式預算與審議式民主",
                  isExtended: true,
                  content:
                    "銜接高中公民社會參與：傳統投票表決雖能快速決定勝負，卻容易忽略弱勢聲音或缺乏深度討論。「審議式民主（如公民咖啡館、社區參與式預算）」強調在投票前提供充分客觀資訊，讓不同立場的居民平等對話、傾聽彼此需求，共同修正提案後再凝聚共識，能有效彌補單純多數決的不足。",
                  formula: "審議式民主 ＝ 資訊公開 ＋ 平等理性對話 ＋ 修正共識（如參與式預算）",
                  svgCaption: "傳統多數決投票 vs. 審議式民主（參與式預算）對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="傳統多數決與審議式民主對照圖">
  <defs>
    <marker id="jhso7-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 傳統多數決 vs. 審議式民主</text>
  <rect x="22" y="48" width="206" height="124" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="125" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">傳統代議／單純多數決</text>
  <text x="34" y="94" font-size="10.5" fill="#475569">• 以「投票數人頭」快速定案</text>
  <text x="34" y="116" font-size="10.5" fill="#475569">• 討論時間短、易流於立場對立</text>
  <text x="34" y="138" font-size="10.5" fill="#475569">• 少數族群需求容易被忽略</text>
  <text x="34" y="160" font-size="10.5" fill="#475569">• 特色：效率高但共識感較弱</text>
  <rect x="252" y="48" width="206" height="124" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
  <text x="355" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">審議式民主（參與式預算）</text>
  <text x="264" y="94" font-size="10.5" fill="#047857">• 先「充分知情」再分組對話</text>
  <text x="264" y="116" font-size="10.5" fill="#047857">• 尊重多元觀點並共同修正提案</text>
  <text x="264" y="138" font-size="10.5" fill="#047857">• 由居民直接決定部分社區預算</text>
  <text x="264" y="160" font-size="10.5" font-weight="700" fill="#065f46">• 特色：高品質理性共識</text>
  <g class="svg-anno">
    <rect x="22" y="190" width="436" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">應用：台灣多縣市推動「參與式預算」，讓社區居民提案、審議並票選建設項目</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#334155">審議式民主並非取代選舉，而是強化公民參與深度的互補機制</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 某校為防止學生在校園內騎車超速，直接全面禁止所有學生騎腳踏車上學，卻未先嘗試劃設人車分道或限速標誌。此舉最可能違反比例原則中的哪一項子原則？"
            }
          },
          confusions: [
            {
              title: "民法親屬辨析：自然血親、法定血親與姻親",
              subtitle: "會考常以家族聚餐或婚禮情境考驗親屬關係有無",
              headers: ["關係對象", "常見誤判", "民法正確分類"],
              rows: [
                ["收養的養子女", "誤以為沒有血緣就不算血親", "經法院認可收養即為「法定血親」，法律地位與親生子女相同"],
                ["配偶的姊夫（連襟）", "以為透過配偶就算姻親", "依民法僅承認血親之配偶、配偶之血親、配偶之血親之配偶（連襟算姻親），但「親家（兩方父母）」彼此非親屬"],
                ["配偶本身", "誤歸類為姻親", "配偶是獨立的親屬分類，既非血親亦非姻親"]
              ],
              tip: "口訣：夫妻是配偶、收養是法定血親、親家無親屬關係！"
            },
            {
              title: "社區發展協會 vs. 村里辦公室",
              subtitle: "兩者都在服務社區居民，但法律定位完全不同",
              headers: ["比較項目", "社區發展協會", "村／里辦公室"],
              rows: [
                ["組織性質", "人民團體（民間志願結社）", "地方基層行政組織（公部門）"],
                ["產生方式", "居民自發依《人民團體法》立案，會員選舉理監事", "地方公職人員選舉產生村／里長"],
                ["主要經費", "會員費、募款與申請政府社造補助", "政府公務預算編列"]
              ],
              tip: "看到「居民發起立案、理事長、志工社造」選社區發展協會；看到「選舉產生、協助政令宣導」選村里長！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u3-q1",
              unitId: "jh7-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "小美與父母、未婚的弟弟同住一屋簷下，週末則會回外婆家吃飯。請問小美平日居住的家庭屬於哪一種家庭型態？",
              options: [
                { label: "A", text: "核心家庭" },
                { label: "B", text: "折衷家庭" },
                { label: "C", text: "擴展家庭" },
                { label: "D", text: "隔代教養家庭" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "平日同住成員為父母（一對夫妻）與未婚子女（小美、弟弟），符合「核心家庭（小家庭）」定義。",
                  "外婆並未同住，故非三代同堂的折衷家庭。"
                ],
                conceptBasis: "核心家庭由一對夫妻及其未婚子女組成，為現代台灣比例最高的家庭型態。",
                formula: "父母 ＋ 未婚子女同住 ＝ 核心家庭",
                optionAnalysis: {
                  A: "正確！由父母與未婚子女同住即為核心家庭。",
                  B: "折衷家庭須有祖孫三代同住。",
                  C: "擴展家庭（大家庭）須包含兩對以上已婚手足與父母同住。",
                  D: "隔代教養家庭係由祖父母獨力扶養孫子女，父母未同住。"
                }
              }
            },
            {
              id: "jh7-1-u3-q2",
              unitId: "jh7-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "某國中規定視障學生參加段考時，可申請放大字體試卷與延長作答時間，以確保其能公平展現學習成果。這項措施最符合下列哪一項人權原則？",
              options: [
                { label: "A", text: "實質平等原則" },
                { label: "B", text: "絕對齊頭式平等" },
                { label: "C", text: "參政權保障" },
                { label: "D", text: "社區自治原則" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "實質平等並非「機械式一模一樣」，而是針對不同生理條件給予「合理差別待遇」，使每個人立足點真正平等。",
                  "提供視障生放大試卷與延長時間，正是落實受教權上的實質平等。"
                ],
                conceptBasis: "實質平等＝相同情形相同處理，不同情形依合理理由為差別待遇。",
                formula: "考量身心差異提供合理調整 ＝ 實質平等",
                optionAnalysis: {
                  A: "正確！合理調整考場條件讓視障生公平應試，體現實質平等。",
                  B: "齊頭式平等反而會讓視障生處於不利地位。",
                  C: "與選舉罷免等參政權無關。",
                  D: "屬於學校教育與基本人權保障，非社區自治。"
                }
              }
            },
            {
              id: "jh7-1-u3-q3",
              unitId: "jh7-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "八年級的小強在班級群組內長期匿名張貼同學阿明的醜照，並號召大家在分組報告時故意孤立阿明，導致阿明焦慮拒學。關於此事件之敘述，下列何者正確？",
              options: [
                { label: "A", text: "同時構成網路霸凌與關係霸凌，阿明與家長應截圖存證並向學校或 1953 專線通報" },
                { label: "B", text: "因未發生肢體毆打流血，故僅屬一般同學口角，不構成校園霸凌" },
                { label: "C", text: "因發生在放學後的通訊軟體群組，學校完全無權介入調查" },
                { label: "D", text: "旁觀同學為了自保，最好的做法是跟著轉傳照片以融入群體" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "在網路群組散播醜照屬「網路霸凌」，號召同學孤立排擠屬「關係霸凌」，兩者皆具故意性與損害結果。",
                  "受害者或知情者應保留截圖證據，循學校學務處、導師或教育部 1953 反霸凌專線求助。"
                ],
                conceptBasis: "校園霸凌不限於肢體暴力，網路匿名誹謗與惡意排擠皆受規範，且學校有調查輔導義務。",
                formula: "匿名醜照（網路霸凌）＋ 故意孤立（關係霸凌）→ 存證並通報學校／1953",
                optionAnalysis: {
                  A: "正確！兼具網路與關係霸凌特徵，應留證並透過正式管道通報。",
                  B: "霸凌不以肢體傷害為必要，言語、關係與網路霸凌皆屬之。",
                  C: "學生間之網路霸凌仍屬學校防制霸凌調查權責範圍。",
                  D: "轉傳照片將淪為霸凌共犯，擴大傷害。"
                }
              }
            },
            {
              id: "jh7-1-u3-q4",
              unitId: "jh7-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "某老舊社區因年輕人口外移導致環境雜亂，在地居民於是自發召開會議、成立「社區發展協會」，募集志工整理閒置空地改建為生態公園，並開設長者共餐據點。此案例最能體現下列哪一項精神？",
              options: [
                { label: "A", text: "由下而上凝聚社區意識與自主實踐社區總體營造" },
                { label: "B", text: "完全仰賴中央政府由上而下強制徵收土地開發" },
                { label: "C", text: "透過政黨動員進行地方公職人員選舉造勢" },
                { label: "D", text: "以營利企業獨占社區公共空間收取高額門票" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "由居民主動發現問題、成立民間「社區發展協會」並動員志工改善生活環境，正是「社區總體營造」由下而上的核心價值。"
                ],
                conceptBasis: "社區總體營造強調在地居民自發參與、凝聚社區意識並永續經營地方特色。",
                formula: "居民自發 ＋ 社區發展協會 ＋ 改善公共生活 ＝ 社區總體營造",
                optionAnalysis: {
                  A: "正確！充分展現由下而上的社區意識與社造精神。",
                  B: "案例強調居民自發行動，非政府由上而下強制徵收。",
                  C: "與政黨選舉動員無關。",
                  D: "社區發展協會屬非營利人民團體，非營利企業獨占。"
                }
              }
            },
            {
              id: "jh7-1-u3-q5",
              unitId: "jh7-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・比例原則",
              stem: "[超綱延伸] 某中學為維護校內清潔，規定「凡攜帶含糖飲料進校門者，一律記大過一次並禁止參加畢業旅行」。有學生主張可先採口頭勸導、愛校服務等較溫和方式達成相同清潔目的。該學生的主張最主要係依據憲法比例原則中的哪一項子原則？",
              options: [
                { label: "A", text: "必要性原則（最小侵害原則）" },
                { label: "B", text: "法律不溯及既往原則" },
                { label: "C", text: "無罪推定原則" },
                { label: "D", text: "地方自治分權原則" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "學生指出「存在其他同樣能維持清潔、但對學生權益侵害更小的手段（口頭勸導、愛校服務）」，卻直接祭出重罰。",
                  "在多種有效手段中應選擇對權利侵害最小者，即為比例原則中的「必要性原則（最小侵害原則）」。"
                ],
                conceptBasis: "比例原則包含適當性（有效）、必要性（最小侵害）、衡量性（利大於弊）。",
                formula: "有更溫和之有效替代手段卻用重罰 ⇒ 違反「必要性原則」",
                optionAnalysis: {
                  A: "正確！捨棄較小侵害手段而直接重罰，正違反必要性原則。",
                  B: "法律不溯及既往指新法不處罰生效前之行為，與此無關。",
                  C: "無罪推定屬刑事訴訟程序原則。",
                  D: "地方自治分權係指中央與地方政府權限劃分。"
                }
              }
            },
            {
              id: "jh7-1-u3-q6",
              unitId: "jh7-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・審議式民主",
              stem: "[超綱延伸] 某市政府撥出兩千萬元預算供市民決定用途，先舉辦多場「住民工作坊」，邀請專家提供客觀財務與環境資料，讓不同年齡層居民充分討論、修改提案後，再交由全市居民投票選出執行方案。這種公共決策模式最符合下列哪一項民主理念？",
              options: [
                { label: "A", text: "結合審議式民主精神的參與式預算" },
                { label: "B", text: "排斥民意的威權官僚獨裁決策" },
                { label: "C", text: "僅由少數財團主導的市場自由競爭" },
                { label: "D", text: "省略溝通討論的直接多數暴力表決" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先提供客觀資訊、舉辦住民工作坊平等對話修正提案，再由公民投票決定預算用途，完整呈現「參與式預算」與「審議式民主」的結合。"
                ],
                conceptBasis: "審議式民主強調「知情討論、理性對話、修正共識」，可提升民主決策品質。",
                formula: "資訊公開 ＋ 公民工作坊對話 ＋ 市民票選預算 ＝ 審議式民主／參與式預算",
                optionAnalysis: {
                  A: "正確！兼具充分知情審議與公民決定預算的特色。",
                  B: "恰恰相反，此機制高度開放公民參與。",
                  C: "主體是一般市民與多元年齡層居民，非少數財團。",
                  D: "特別強調投票前的充分溝通與修正，避免多數暴力。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "jh7-2",
      semesterLabel: "七下",
      bookTitle: "國中社會七下：清領日治戰後台灣、台灣氣候人口產業與民主體制",
      units: [
        /* ==================== Unit 4: jh7-2-u1 (Ch4 歷史) ==================== */
        {
          id: "jh7-2-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中社會",
          track: "歷史",
          code: "Ch4",
          title: "清領開港、日治殖民與戰後台灣民主化",
          subtitle: "清領水利郊商與開港通商、日治專賣與嘉南大圳、戰後戒嚴與民主轉型",
          examTags: ["渡台禁令與水利", "開港通商茶糖樟腦", "劉銘傳近代化", "日治殖民建設", "解嚴與政黨輪替", "會考必考"],
          summary:
            "縱覽十七世紀末至當代台灣三百餘年的歷史巨變：從清領前期消極治台與民間水利開發、清末開港通商與近代化自強建設，到日治時期殖民統治與基礎建設，再至戰後戒嚴威權邁向解嚴、總統直選與政黨輪替的民主化歷程。",
          seniorBridge: {
            title: "銜接高中：近代台灣經濟轉型、殖民現代性與民主轉型史",
            desc: "七下建立清領至戰後主軸後，高一台灣史將深入剖析開港後經濟重心北移機制、日治「工業日本、農業台灣」與南進政策，以及戰後威權體制轉型與公民社會崛起。",
            href: "../../history/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握清領前期渡台禁令、三大水利設施（八堡圳、瑠公圳、曹公圳）、郊商組織，以及開港通商四大港口與三大出口品。",
              keyPoints: [
                {
                  heading: "清領前期：渡台禁令、水利開發與郊商貿易",
                  content:
                    "1684 年清廷將台灣納入版圖（隸屬福建省台灣府），初期採「為防台而治台」的消極政策，頒布渡台禁令（須申請照單、禁攜家眷），造成早期「羅漢腳」增多、械鬥頻傳（閩粵、漳泉械鬥）。然而民間仍積極開墾並興築大型水圳，以彰化「八堡圳」、台北「瑠公圳」與高雄「曹公圳」最著名。貿易上由商人組成「郊」（如台南三郊、鹿港泉郊），形成「一府、二鹿、三艋舺」的繁榮港口格局。",
                  formula: "三大水圳：北瑠公、中八堡、南曹公 ｜ 港口興衰：一府（台南）二鹿（鹿港）三艋舺（萬華）",
                  svgCaption: "清領前期台灣北中南三大水圳與重要貿易港口分布圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清領前期三大水圳與港口分布圖">
  <defs>
    <marker id="jhso7-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">清領前期：民間三大水圳與三大港口（北→南）</text>
  <rect x="20" y="46" width="136" height="122" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">北部：台北盆地</text>
  <text x="88" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">水圳：瑠公圳</text>
  <text x="88" y="112" text-anchor="middle" font-size="10" fill="#1e3a8a">（郭錫瑠興建）</text>
  <text x="88" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">名港：三艋舺</text>
  <text x="88" y="154" text-anchor="middle" font-size="10" fill="#1e3a8a">（今台北萬華）</text>
  <rect x="172" y="46" width="136" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">中部：彰化平原</text>
  <text x="240" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">水圳：八堡圳</text>
  <text x="240" y="112" text-anchor="middle" font-size="10" fill="#14532d">（施世榜・引濁水溪）</text>
  <text x="240" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">名港：二鹿</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#14532d">（今彰化鹿港）</text>
  <rect x="324" y="46" width="136" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">南部：高屏台南</text>
  <text x="392" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">水圳：曹公圳</text>
  <text x="392" y="112" text-anchor="middle" font-size="10" fill="#78350f">（官民合建・鳳山）</text>
  <text x="392" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">名港：一府</text>
  <text x="392" y="154" text-anchor="middle" font-size="10" fill="#78350f">（今台南安平）</text>
  <g class="svg-anno">
    <rect x="20" y="184" width="440" height="56" rx="8" fill="#fff7ed" stroke="#ea580c"/>
    <text x="240" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">開發方向：由南向北、由西向東；「郊」為同業或同地區對中國大陸貿易行會</text>
    <text x="240" y="226" text-anchor="middle" font-size="10.5" fill="#7c2d12">早期因渡台禁令「男多女少」與爭奪水源土地，常發生分類械鬥（閩粵、漳泉）</text>
  </g>
</svg>`
                },
                {
                  heading: "清領後期：開港通商、經濟北移與自強建設",
                  content:
                    "1860 年英法聯軍《北京條約》後，台灣開放淡水、雞籠、安平、打狗四口通商，洋行林立並大量出口「茶葉、蔗糖、樟腦」三大商品（其中茶葉、樟腦盛產於北部丘陵山地，促使台灣經濟與政治重心由南向北轉移，台北大稻埕崛起）。1874 年牡丹社事件後清廷改採積極治台，沈葆楨開山撫番、廢除渡台禁令；1885 年中法戰爭後台灣建省，首任巡撫劉銘傳興建基隆至新竹鐵路、鋪設電報線、推行清賦與新式學堂，奠定台灣近代化基礎。",
                  formula: "開港四口（淡、雞、安、打）＋ 三寶（茶、糖、樟腦）→ 沈葆楨開山撫番 → 1885 建省劉銘傳鐵路電報",
                  svgCaption: "清領後期開港通商與劉銘傳近代化改革因果脈絡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清領後期開港通商與建省改革圖">
  <defs>
    <marker id="jhso7-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">清領後期三大轉折：開港、治台轉向與建省</text>
  <rect x="18" y="48" width="134" height="118" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="85" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">1860 開港通商</text>
  <text x="85" y="92" text-anchor="middle" font-size="10" fill="#78350f">淡水、雞籠、安平、打狗</text>
  <text x="85" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">出口：茶、糖、樟腦</text>
  <text x="85" y="132" text-anchor="middle" font-size="10" fill="#78350f">洋行與傳教士來台</text>
  <text x="85" y="152" text-anchor="middle" font-size="10" fill="#92400e">經濟重心開始北移</text>
  <line x1="152" y1="107" x2="170" y2="107" stroke="#b45309" stroke-width="2" marker-end="url(#jhso7-u4-m2)"/>
  <rect x="174" y="48" width="132" height="118" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1874 牡丹社事件</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#1e3a8a">日軍侵台震撼清廷</text>
  <text x="240" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">沈葆楨積極治台</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#1e3a8a">廢渡台禁令・建億載金城</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" fill="#1e40af">設台北府・開山撫番</text>
  <line x1="306" y1="107" x2="324" y2="107" stroke="#b45309" stroke-width="2" marker-end="url(#jhso7-u4-m2)"/>
  <rect x="328" y="48" width="134" height="118" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="395" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">1885 台灣建省</text>
  <text x="395" y="92" text-anchor="middle" font-size="10" fill="#14532d">中法戰爭後設省</text>
  <text x="395" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">首任巡撫：劉銘傳</text>
  <text x="395" y="132" text-anchor="middle" font-size="10" fill="#14532d">鐵路（基隆—新竹）</text>
  <text x="395" y="152" text-anchor="middle" font-size="10" fill="#166534">郵電、清賦、新學堂</text>
  <g class="svg-anno">
    <rect x="18" y="184" width="444" height="56" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">西方醫療與教育引進：馬雅各（南台）、馬偕（北台淡水偕醫館、牛津學堂）</text>
    <text x="240" y="226" text-anchor="middle" font-size="10.5" fill="#334155">1895 年甲午戰敗簽署《馬關條約》，清廷割讓台灣與澎湖予日本</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "清末開港通商後，哪兩項大宗出口商品盛產於中北部丘陵山地，直接帶動台北大稻埕崛起與台灣經濟重心北移？"
            },
            standard: {
              focus: "掌握日治時期三階段統治政策、基礎建設與經濟開發（專賣、嘉南大圳），以及戰後戒嚴到解嚴、政黨輪替的民主化歷程。",
              keyPoints: [
                {
                  heading: "日治時期（1895–1945）：殖民統治與基礎建設",
                  content:
                    "日本透過《馬關條約》取得台灣後，設「台灣總督府」集行政、立法、司法與軍事大權（六三法），配合警察與保甲制度嚴密控制社會。治台政策分三期：前期「無方針主義」（武力鎮壓武裝抗日，推動土地林野調查、專賣制度與縱貫鐵路）；中期「內地延長主義」（受民族自決思潮影響，台人發起台灣議會設置請願運動與台灣文化協會）；後期「皇民化運動」（1937 年後配合二戰推動改日本姓名、說國語、拜神社與工業化南進）。八田與一設計的「嘉南大圳」則使嘉南平原化為重要米糖穀倉。",
                  formula: "日治三期：無方針（鎮壓／專賣／縱貫鐵路）→ 內地延長（文協請願）→ 皇民化（南進工業化）",
                  svgCaption: "日治五十年三階段統治政策與重大經濟建設時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治時期三階段統治政策時間軸">
  <defs>
    <marker id="jhso7-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">日治時期三階段政策演變（1895–1945）</text>
  <line x1="28" y1="62" x2="452" y2="62" stroke="#475569" stroke-width="2.2" marker-end="url(#jhso7-u4-m3)"/>
  <circle cx="92" cy="62" r="5" fill="#dc2626"/>
  <circle cx="240" cy="62" r="5" fill="#2563eb"/>
  <circle cx="388" cy="62" r="5" fill="#7c3aed"/>
  <text x="92" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">1895–1919</text>
  <text x="240" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">1919–1937</text>
  <text x="388" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">1937–1945</text>
  <rect x="20" y="78" width="136" height="96" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="88" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">無方針主義</text>
  <text x="88" y="118" text-anchor="middle" font-size="10" fill="#7f1d1d">總督專制・警察保甲</text>
  <text x="88" y="136" text-anchor="middle" font-size="10" fill="#7f1d1d">土地調查・專賣制度</text>
  <text x="88" y="154" text-anchor="middle" font-size="10" fill="#7f1d1d">西部縱貫鐵路完工</text>
  <rect x="172" y="78" width="136" height="96" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="240" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">內地延長主義</text>
  <text x="240" y="118" text-anchor="middle" font-size="10" fill="#1e3a8a">文官總督・日台共學</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#1e3a8a">台灣文化協會（林獻堂</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#1e3a8a">蔣渭水）／嘉南大圳</text>
  <rect x="324" y="78" width="136" height="96" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="392" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">皇民化運動</text>
  <text x="392" y="118" text-anchor="middle" font-size="10" fill="#4c1d95">二戰南進基地</text>
  <text x="392" y="136" text-anchor="middle" font-size="10" fill="#4c1d95">說日語、改姓、神社</text>
  <text x="392" y="154" text-anchor="middle" font-size="10" fill="#4c1d95">日月潭水力發電工業</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="50" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">經濟本質：前期「農業台灣、工業日本（米糖經濟）」→ 後期「工業台灣、農業南洋」</text>
    <text x="240" y="229" text-anchor="middle" font-size="10.5" fill="#713f12">1930 年爆發霧社事件（莫那魯道抗日），凸顯殖民壓迫與原住民理蕃政策矛盾</text>
  </g>
</svg>`
                },
                {
                  heading: "戰後台灣：從戒嚴威權邁向解嚴與民主深化",
                  content:
                    "1945 年二戰結束中華民國接收台灣，因政經失序與文化隔閡爆發 1947 年「二二八事件」。1949 年中華民國政府遷台並實施長達 38 年的「戒嚴」（搭配《動員戡亂時期臨時條款》凍結中央民代改選與限制言論組黨自由）。經濟上推動土地改革（三七五減租、公地放領、耕者有其田）、十大建設與竹科高科技轉型。1987 年宣布「解嚴」，隨後開放報禁黨禁、1991 年終止動員戡亂與國會全面改選、1996 年首次總統直選、2000 年達成首次政黨輪替，確立台灣成熟民主體制。",
                  formula: "1947 二二八 → 1949 戒嚴 → 1987 解嚴 → 1996 首次總統直選 → 2000 首次政黨輪替",
                  svgCaption: "戰後台灣政治民主化與經濟轉型關鍵里程碑時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後台灣民主化里程碑時間軸">
  <defs>
    <marker id="jhso7-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">戰後台灣民主化關鍵里程碑（1947–2000）</text>
  <line x1="28" y1="106" x2="452" y2="106" stroke="#0d9488" stroke-width="2.4" marker-end="url(#jhso7-u4-m4)"/>
  <circle cx="64" cy="106" r="5" fill="#dc2626"/>
  <circle cx="152" cy="106" r="5" fill="#d97706"/>
  <circle cx="240" cy="106" r="5.5" fill="#2563eb"/>
  <circle cx="328" cy="106" r="5" fill="#059669"/>
  <circle cx="416" cy="106" r="5.5" fill="#7c3aed"/>
  <text x="64" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1947</text>
  <text x="64" y="128" text-anchor="middle" font-size="10.5" fill="#7f1d1d">二二八事件</text>
  <text x="152" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1949</text>
  <text x="152" y="128" text-anchor="middle" font-size="10.5" fill="#78350f">政府遷台</text>
  <text x="152" y="144" text-anchor="middle" font-size="10" fill="#78350f">開始戒嚴</text>
  <text x="240" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1987</text>
  <text x="240" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">宣布解嚴</text>
  <text x="240" y="144" text-anchor="middle" font-size="10" fill="#1e3a8a">開放黨禁報禁</text>
  <text x="328" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1996</text>
  <text x="328" y="128" text-anchor="middle" font-size="10.5" fill="#065f46">首次總統</text>
  <text x="328" y="144" text-anchor="middle" font-size="10" fill="#047857">公民直選</text>
  <text x="416" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">2000</text>
  <text x="416" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">首次和平</text>
  <text x="416" y="144" text-anchor="middle" font-size="10" fill="#4c1d95">政黨輪替</text>
  <g class="svg-anno">
    <rect x="20" y="172" width="440" height="68" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="194" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">戰後經濟四階段：1950 土地改革進口替代 → 1960 加工出口區出口導向</text>
    <text x="240" y="214" text-anchor="middle" font-size="11" fill="#047857">→ 1970 十大建設重工業 → 1980 新竹科學園區高科技產業轉型</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#065f46">1990 野百合學運促成終止動員戡亂與萬年國會全面改選</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請依發生時間先後排列：(甲) 宣布解嚴 (乙) 首次總統直選 (丙) 終止動員戡亂時期 (丁) 首次政黨輪替。"
            },
            advanced: {
              focus: "銜接高中台灣史進階史論：剖析日治「殖民現代性」雙面性，以及戰後台灣經濟起飛與外交處境演變。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 日治時期「殖民現代性」的雙面解析",
                  isExtended: true,
                  content:
                    "銜接高一台灣史深度思辨：日治時期雖引進現代法治、西式衛生防疫、標準時間、新式銀行、縱貫鐵路與嘉南大圳（即「現代化」面向），但其根本目的在於服務日本母國的殖民資本積累與戰時動員（如專賣暴利、米糖剝削、日台教育差別待遇與缺乏平等參政權）。歷史學稱此種「在殖民不平等架構下推進的現代化」為「殖民現代性」，評析史料時須兼顧建設成果與殖民剝削兩面。",
                  formula: "殖民現代性 ＝ 基礎建設與現代制度引進（手段）＋ 服務母國剝削與差別待遇（本質）",
                  svgCaption: "日治時期「殖民現代性」雙面結構對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治殖民現代性雙面結構圖">
  <defs>
    <marker id="jhso7-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 日治「殖民現代性」雙面史觀</text>
  <rect x="20" y="48" width="208" height="126" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="124" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">現代化建設面向</text>
  <text x="32" y="94" font-size="10.5" fill="#1e3a8a">• 縱貫鐵路、基隆高雄築港</text>
  <text x="32" y="114" font-size="10.5" fill="#1e3a8a">• 嘉南大圳與蓬萊米改良</text>
  <text x="32" y="134" font-size="10.5" fill="#1e3a8a">• 自來水衛生、防治傳染病</text>
  <text x="32" y="154" font-size="10.5" fill="#1e3a8a">• 統一幣制、度量衡與守時觀念</text>
  <rect x="252" y="48" width="208" height="126" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="356" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">殖民壓迫與剝削面向</text>
  <text x="264" y="94" font-size="10.5" fill="#7f1d1d">• 總督集權、警察保甲監控</text>
  <text x="264" y="114" font-size="10.5" fill="#7f1d1d">• 「第一憨種甘蔗予會社磅」</text>
  <text x="264" y="134" font-size="10.5" fill="#7f1d1d">• 教育與公職升遷日台不平等</text>
  <text x="264" y="154" font-size="10.5" fill="#7f1d1d">• 二戰強徵軍伕、慰安婦與物資</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="50" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">會考與學測判讀：史料分析不可單一頌揚或全盤否定，須辨識殖民統治的根本動機</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#713f12">例：人口普查與土地調查雖具現代統計價值，最初目的在精準徵稅與掌握治安</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 戰後冷戰格局與美援對台灣的結構影響",
                  isExtended: true,
                  content:
                    "1950 年韓戰爆發成為戰後台灣命運的關鍵轉折：美國為圍堵共產陣營，派遣第七艦隊協防台灣海峽並於 1951–1965 年提供大量「美援」（軍經援助與農產品），加上 1954 年簽訂《中美共同防禦條約》，穩定了台灣防務與物價，提供基礎建設資金。直至 1971 年退出聯合國、1979 年台美斷交（美國改訂《台灣關係法》），台灣轉而推動務實外交並以經貿科技實力連結世界。",
                  formula: "1950 韓戰（美援・協防）→ 1971 退出聯合國 → 1979 台美斷交（《台灣關係法》）",
                  svgCaption: "戰後冷戰國際局勢與台灣外交經濟轉折圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後冷戰與美援外交轉折圖">
  <defs>
    <marker id="jhso7-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 戰後冷戰與台灣對外關係演變</text>
  <rect x="20" y="50" width="136" height="114" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="88" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1950 韓戰爆發</text>
  <text x="88" y="96" text-anchor="middle" font-size="10.5" fill="#1e3a8a">第七艦隊巡防台海</text>
  <text x="88" y="116" text-anchor="middle" font-size="10.5" fill="#1e3a8a">1951–65 大量美援</text>
  <text x="88" y="136" text-anchor="middle" font-size="10" fill="#1e3a8a">穩定財政與基礎建設</text>
  <line x1="156" y1="107" x2="170" y2="107" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u4-m6)"/>
  <rect x="174" y="50" width="132" height="114" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">1970 年代衝擊</text>
  <text x="240" y="96" text-anchor="middle" font-size="10.5" fill="#78350f">1971 退出聯合國</text>
  <text x="240" y="116" text-anchor="middle" font-size="10.5" fill="#78350f">1979 台美斷交</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#78350f">美制定台灣關係法</text>
  <line x1="306" y1="107" x2="320" y2="107" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u4-m6)"/>
  <rect x="324" y="50" width="136" height="114" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">務實外交與轉型</text>
  <text x="392" y="96" text-anchor="middle" font-size="10.5" fill="#14532d">推動十大建設</text>
  <text x="392" y="116" text-anchor="middle" font-size="10.5" fill="#14532d">設立竹科半導體業</text>
  <text x="392" y="136" text-anchor="middle" font-size="10" fill="#14532d">加入 APEC 與 WTO</text>
  <g class="svg-anno">
    <rect x="20" y="182" width="440" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">冷戰結構：1950 年代美援奠定電力與水利建設基礎，支撐後續加工出口經濟起飛</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#334155">1987 年起開放赴中國大陸探親，兩岸由軍事對峙轉向民間交流互動</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 1950 年代初期，原本打算放棄台灣的美國政府為何突然改派第七艦隊協防台灣並恢復大量美援？"
            }
          },
          confusions: [
            {
              title: "沈葆楨 vs. 劉銘傳治台建樹辨析",
              subtitle: "兩位清末大臣皆推動積極治台，考題常互換其代表建設",
              headers: ["比較項目", "沈葆楨（1874 牡丹社事件後）", "劉銘傳（1885 建省首任巡撫）"],
              rows: [
                ["歷史背景", "日本因牡丹社事件出兵恆春", "中法戰爭法國封鎖台灣後建省"],
                ["代表建設", "廢除渡台禁令、開山撫番、建億載金城、增設台北府", "修築基隆—新竹鐵路、架設電報線、推行清賦、創設西學堂"],
                ["記憶關鍵", "「沈（審）理牡丹社」→ 解除禁令與開山撫番", "「劉銘傳（傳）電報坐鐵路」→ 近代交通與建省"]
              ],
              tip: "看到「牡丹社、億載金城、廢渡台禁令」選沈葆楨；看到「建省首任巡撫、鐵路、電報、清賦」選劉銘傳！"
            },
            {
              title: "日治時期三大水利與鐵路建設易錯點",
              subtitle: "常將劉銘傳鐵路與日治縱貫鐵路、或清代水圳與嘉南大圳混為一談",
              headers: ["建設項目", "常見混淆", "正確時期與人物"],
              rows: [
                ["基隆—新竹鐵路 vs. 西部縱貫鐵路", "以為劉銘傳就蓋完台北到高雄鐵路", "劉銘傳只完成基隆到新竹；串聯基隆至高雄的「西部縱貫鐵路」係日治時期 1908 年全線通車"],
                ["八堡圳 vs. 嘉南大圳", "以為八堡圳也是日治蓋的", "八堡圳（彰化）是清領前期施世榜興建；嘉南大圳（烏山頭水庫）是日治時期八田與一設計"]
              ],
              tip: "劉銘傳鐵路只到新竹，日治才貫通南北；水圳「八瑠曹」在清領，「嘉南大圳」在日治！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u1-q1",
              unitId: "jh7-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "清領前期台灣流傳「一府、二鹿、三艋舺」的俗諺，說明當時台灣三大貿易港口的繁榮與開發順序。這句俗諺也反映出清領前期台灣漢人社會的開發方向為何？",
              options: [
                { label: "A", text: "由南向北逐漸拓展" },
                { label: "B", text: "由東向西跨越中央山脈" },
                { label: "C", text: "由北向南推進至恆春" },
                { label: "D", text: "由高山部落向沿海平原擴散" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "一府為台南（南）、二鹿為彰化鹿港（中）、三艋舺為台北萬華（北）。",
                  "港口興盛順序清楚呈現清領前期台灣西部「由南向北」的開發軌跡。"
                ],
                conceptBasis: "清領前期開發重心由台南府城逐步北移至中部鹿港與北部艋舺。",
                formula: "台南（南）→ 鹿港（中）→ 艋舺（北）＝ 由南向北",
                optionAnalysis: {
                  A: "正確！由南部府城往中部鹿港再往北部艋舺發展。",
                  B: "東部（後山）直到清末沈葆楨開山撫番才加速開發。",
                  C: "方向完全相反。",
                  D: "漢人拓墾是由西部沿海平原逐步向內陸丘陵推進。"
                }
              }
            },
            {
              id: "jh7-2-u1-q2",
              unitId: "jh7-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "1885 年清廷將台灣升格為行省，並任命劉銘傳為首任台灣巡撫。下列哪一項是劉銘傳任內最具代表性的近代化建設？",
              options: [
                { label: "A", text: "興建基隆至新竹的鐵路並架設電報線" },
                { label: "B", text: "興建嘉南大圳與烏山頭水庫" },
                { label: "C", text: "在台南興建全台第一座孔廟" },
                { label: "D", text: "在淡水設立偕醫館與牛津學堂" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "劉銘傳於 1885 年台灣建省後擔任首任巡撫，推動基隆—新竹鐵路、電報、郵政、清賦與西學堂等近代化建設。"
                ],
                conceptBasis: "劉銘傳為台灣首任巡撫，開創台灣鐵路與電訊近代化先河。",
                formula: "劉銘傳 ＝ 台灣首任巡撫 ＋ 基隆新竹鐵路 ＋ 電報清賦",
                optionAnalysis: {
                  A: "正確！基隆—新竹鐵路與電報為劉銘傳代表政績。",
                  B: "嘉南大圳為日治時期八田與一設計。",
                  C: "台南孔廟為鄭氏時期陳永華興建。",
                  D: "偕醫館與牛津學堂為加拿大傳教士馬偕所創。"
                }
              }
            },
            {
              id: "jh7-2-u1-q3",
              unitId: "jh7-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "日治時期 1920 年代，林獻堂、蔣渭水等人成立「台灣文化協會」，透過演講、讀報社與戲劇啟迪民智，並持續推動「台灣議會設置請願運動」。當時日本政府對台統治正處於哪一個階段？",
              options: [
                { label: "A", text: "內地延長主義時期" },
                { label: "B", text: "皇民化運動時期" },
                { label: "C", text: "無方針主義初期" },
                { label: "D", text: "開山撫番時期" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1919–1937 年受一次大戰後「民族自決」思潮影響，日本改派文官總督並採「內地延長主義」，台人抗爭也由武裝轉向非武裝政治社會運動。",
                  "1921 年台灣文化協會成立與議會設置請願運動即發生於此時期。"
                ],
                conceptBasis: "1920 年代屬日治中期「內地延長主義」，特色為文官總督與台灣非武裝社會文化運動勃興。",
                formula: "1920 年代（文協、議會請願）＝ 日治中期「內地延長主義」",
                optionAnalysis: {
                  A: "正確！內地延長主義時期（1919–1937）正值文協與議會請願運動高峰。",
                  B: "皇民化運動始於 1937 年中日戰爭爆發後，嚴厲壓制台人政治結社。",
                  C: "無方針主義（1895–1919）以武官總督鎮壓武裝抗日為主。",
                  D: "開山撫番為清領後期沈葆楨之政策。"
                }
              }
            },
            {
              id: "jh7-2-u1-q4",
              unitId: "jh7-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "關於戰後台灣民主化發展的重要事件，下列哪一項配對完全正確？",
              options: [
                { label: "A", text: "1987 年宣布解嚴：結束長達 38 年的戒嚴體制，隨後開放黨禁與報禁" },
                { label: "B", text: "1949 年二二八事件：促成首次中華民國總統由台灣人民直接選舉" },
                { label: "C", text: "1996 年終止動員戡亂時期：台灣首次實現中央執政權和平政黨輪替" },
                { label: "D", text: "1979 年美麗島事件：政府隨即宣布立即全面改選中央民意代表" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1949 年開始戒嚴，至 1987 年宣布解嚴（歷時 38 年），並開放黨禁與報禁，開啟台灣民主轉型大門。",
                  "首次總統直選為 1996 年，首次政黨輪替為 2000 年。"
                ],
                conceptBasis: "熟記戰後民主化關鍵年份：1947 二二八、1949 戒嚴、1987 解嚴、1996 總統直選、2000 政黨輪替。",
                formula: "1987 解嚴 → 1991 終止動員戡亂 → 1996 總統直選 → 2000 政黨輪替",
                optionAnalysis: {
                  A: "正確！1987 年解嚴結束 38 年戒嚴並開放黨禁報禁。",
                  B: "二二八事件發生於 1947 年，首次總統直選在 1996 年。",
                  C: "終止動員戡亂在 1991 年，首次政黨輪替在 2000 年。",
                  D: "美麗島事件當時遭軍法審判鎮壓，國會全面改選要到 1991–1992 年才實現。"
                }
              }
            },
            {
              id: "jh7-2-u1-q5",
              unitId: "jh7-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・殖民現代性",
              stem: "[超綱延伸] 歷史學者常以「殖民現代性」分析日治時期台灣的轉變。下列哪一項史實最能具體呈現此一概念的「雙面性」？",
              options: [
                { label: "A", text: "總督府興建現代化新式糖廠與嘉南大圳大幅提高產量，卻同時透過原料採收區制度壓低農民收購價，使利潤流向日本財團" },
                { label: "B", text: "清廷開放淡水與安平通商後，台灣茶葉與蔗糖大量外銷歐美市場" },
                { label: "C", text: "荷蘭東印度公司在台南興建熱蘭遮城，作為東亞轉口貿易中心" },
                { label: "D", text: "戰後台灣設立新竹科學工業園區，成功轉型為全球半導體重鎮" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "「殖民現代性」強調同時存在「現代化技術建設（新式糖廠、水利工程）」與「殖民經濟剝削（原料採收區壟斷壓價、利潤歸日本財團）」。"
                ],
                conceptBasis: "理解殖民現代性的核心在於「現代化手段」與「殖民剝削本質」並存。",
                formula: "新式製糖水利（現代化）＋ 原料採收區壓價（殖民剝削）＝ 殖民現代性",
                optionAnalysis: {
                  A: "正確！精準呈現現代化建設與殖民剝削並存的雙面性。",
                  B: "屬於清領後期開港通商，非日治殖民現代性。",
                  C: "屬於十七世紀荷蘭時期。",
                  D: "屬於 1980 年代戰後中華民國經濟轉型。"
                }
              }
            },
            {
              id: "jh7-2-u1-q6",
              unitId: "jh7-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・冷戰與美援",
              stem: "[超綱延伸] 1950 年代台灣在經濟極度困頓之際，獲得美國提供大量軍事與經濟援助（美援），並得以穩定物價、興建水力發電與基礎設施。促使美國對台態度由「觀望」轉為「積極協防與援助」的直接國際導火線為何？",
              options: [
                { label: "A", text: "1950 年韓戰爆發，美國將台灣納入西太平洋反共防線" },
                { label: "B", text: "1979 年中美建交，美國國會通過《台灣關係法》" },
                { label: "C", text: "1973 年第一次石油危機爆發，全球能源價格飆漲" },
                { label: "D", text: "1991 年蘇聯解體，全球冷戰體系宣告結束" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1950 年 6 月韓戰爆發，美國為圍堵共產勢力擴張，立即派遣第七艦隊協防台灣海峽並啟動長期美援計畫。"
                ],
                conceptBasis: "韓戰爆發將台灣納入美國冷戰圍堵防線，成為戰後台灣安全與美援的轉捩點。",
                formula: "1950 韓戰爆發 → 第七艦隊協防 ＋ 美援（1951–1965）",
                optionAnalysis: {
                  A: "正確！韓戰爆發直接逆轉美國對台政策，帶來協防與美援。",
                  B: "1979 年台美斷交反而終止了《中美共同防禦條約》。",
                  C: "1973 年石油危機在美援結束（1965 年）之後，促成台灣推動十大建設。",
                  D: "蘇聯解體遠在 1991 年，與 1950 年代美援無關。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 5: jh7-2-u2 (Ch5 地理) ==================== */
        {
          id: "jh7-2-u2",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中社會",
          track: "地理",
          code: "Ch5",
          title: "台灣氣候水文、人口結構與三大產業聚落",
          subtitle: "季風地形雨梅雨颱風、荒溪河川、少子高齡化人口金字塔與農工服務業轉型",
          examTags: ["季風與地形雨", "梅雨與颱風", "荒溪型河川", "人口金字塔", "少子高齡化", "三大產業轉型"],
          summary:
            "解析台灣副熱帶／熱帶季風氣候特徵、南北降雨季節差異與荒溪型河川水資源課題；學習判讀人口金字塔與扶養比以理解少子化與高齡化趨勢，並掌握台灣農業精緻化、工業高科技升級與服務業主導的產業聚落演變。",
          seniorBridge: {
            title: "銜接高中：氣候圖定量判讀、人口轉型模式與高科技產業群聚",
            desc: "七下建立台灣氣候、人口金字塔與三大產業概念後，高一地理將深入人口轉型四階段模型、氣候變遷調適策略，以及科學園區產業群聚與全球分工鏈。",
            href: "../../geo/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握台灣夏西南、冬東北季風成因與迎風／背風坡降雨差異，以及台灣河川坡陡流急、荒溪型的水文特徵。",
              keyPoints: [
                {
                  heading: "台灣季風氣候、地形雨、梅雨與颱風",
                  content:
                    "台灣屬季風氣候：夏季盛行「西南季風」（帶來暖濕水氣，中南部迎風面多雨），冬季盛行「東北季風」（北部基隆、宜蘭迎風面陰雨綿綿，中南部因中央山脈阻擋處於背風面而晴朗乾燥，形成「北部全年有雨、南部夏雨冬乾」的顯著差異）。此外，5–6 月因冷暖氣團交會形成滯留鋒「梅雨」，7–9 月盛行熱帶氣旋「颱風」，皆為台灣主要水資源來源，但也易致淹水與土石流。",
                  formula: "北部（基隆、宜蘭）：全年有雨（冬東北季風迎風）｜ 南部（高雄、台南）：夏雨冬乾",
                  svgCaption: "台灣冬夏兩季季風風向與迎風坡／背風坡降雨差異圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣冬夏季風與地形雨示意圖">
  <defs>
    <marker id="jhso7-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhso7-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣冬季東北季風與迎風／背風坡地形雨</text>
  <polygon points="150,174 240,70 330,174" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
  <text x="240" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">中央山脈</text>
  <line x1="20" y1="174" x2="460" y2="174" stroke="#64748b" stroke-width="1.5"/>
  <path d="M 380 86 Q 320 96 286 116" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhso7-u5-m1)"/>
  <path d="M 212 96 Q 150 116 106 146" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#jhso7-u5-m2)"/>
  <text x="386" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">冬季東北季風（濕冷）</text>
  <text x="386" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">東北部迎風坡</text>
  <text x="386" y="156" text-anchor="middle" font-size="10.5" fill="#0369a1">水氣抬升・地形雨多</text>
  <text x="86" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">西南部背風坡</text>
  <text x="86" y="150" text-anchor="middle" font-size="10.5" fill="#9a3412">氣流下沉・乾燥少雨</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">降水季節口訣：北「全年有雨（基隆雨港）」；南「夏雨冬乾（枯水期明顯）」</text>
    <text x="240" y="229" text-anchor="middle" font-size="10.5" fill="#334155">台灣年降水量約 2500 mm（世界平均 2.5 倍），但因降雨集中且地形陡峭仍常缺水</text>
  </g>
</svg>`
                },
                {
                  heading: "台灣河川水文特徵與水資源困境",
                  content:
                    "受中央山脈偏東與島嶼狹長影響，台灣河川普遍呈現「長度短、坡度陡、流速急、含沙量高」與「東西分流」特徵（最長為濁水溪，流域面積最廣為高屏溪）。中南部河川因雨量高度集中夏季，呈現夏季暴漲、冬季乾涸見底的「荒溪型河川」現象（僅北部淡水河因全年有雨而水量較穩定，昔日具航運價值）。因人均分得雨量偏低加上留水不易，須靠興建水庫、節約用水與多元造水（再生水、海淡）調度。",
                  formula: "台灣河川 ＝ 短、陡、急、含沙高 ｜ 中南部：荒溪型（夏暴漲冬枯竭）｜ 北部淡水河：水量較穩",
                  svgCaption: "台灣東西部河川剖面比較與荒溪型水資源挑戰示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣河川水文特徵與荒溪型示意圖">
  <defs>
    <marker id="jhso7-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣河川「東西分流」與中南部荒溪特徵</text>
  <rect x="20" y="48" width="212" height="122" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">西部河川（注入台灣海峽）</text>
  <text x="32" y="94" font-size="10.5" fill="#1e3a8a">• 河道較長、坡度相對較緩</text>
  <text x="32" y="114" font-size="10.5" fill="#1e3a8a">• 代表：濁水溪（最長）</text>
  <text x="32" y="134" font-size="10.5" fill="#1e3a8a">  高屏溪（流域最廣）</text>
  <text x="32" y="154" font-size="10.5" font-weight="700" fill="#1d4ed8">• 淡水河：全年水量最穩定</text>
  <rect x="248" y="48" width="212" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">東部河川（注入太平洋）</text>
  <text x="260" y="94" font-size="10.5" fill="#78350f">• 中央山脈偏東，河短坡極陡</text>
  <text x="260" y="114" font-size="10.5" fill="#78350f">• 代表：蘭陽溪、花蓮溪、</text>
  <text x="260" y="134" font-size="10.5" fill="#78350f">  秀姑巒溪、卑南溪</text>
  <text x="260" y="154" font-size="10.5" font-weight="700" fill="#b45309">• 利於水力發電但蓄水不易</text>
  <g class="svg-anno">
    <rect x="20" y="186" width="440" height="54" rx="8" fill="#fef2f2" stroke="#e11d48"/>
    <text x="240" y="207" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">荒溪型河川：夏季豐水暴漲奔流入海，冬季枯水河床乾涸（如高屏溪、曾文溪）</text>
    <text x="240" y="227" text-anchor="middle" font-size="10.5" fill="#881337">對策：建水庫（曾文、翡翠等）、水土保持防淤積、工業循環再生水</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼台灣年平均降雨量高達世界平均的 2.5 倍，卻仍被列為全球缺水地區之一？請舉出兩項核心原因。"
            },
            standard: {
              focus: "掌握人口成長（自然增加、社會增加）、人口金字塔與少子高齡化指標，以及台灣三大產業演變與城鄉聚落。",
              keyPoints: [
                {
                  heading: "人口結構、人口金字塔與少子高齡化",
                  content:
                    "人口總成長 ＝ 自然增加（出生率 − 死亡率）＋ 社會增加（移入率 − 移出率）。人口年齡結構分為幼年人口（0–14 歲）、壯年工作人口（15–64 歲）與老年人口（65 歲以上）。台灣因晚婚、育兒成本高與醫療進步，已進入「少子化」與「超高齡社會（老年人口比率達 20% 以上）」階段，人口金字塔呈現底部急劇內縮的「縮減型（彈頭／倒三角趨勢）」，導致青壯年扶養比攀升與勞動力短缺。",
                  formula: "扶養比 ＝ (幼年人口 ＋ 老年人口) ÷ 壯年人口 × 100% ｜ 老年 ≥ 14% 高齡、≥ 20% 超高齡",
                  svgCaption: "台灣人口金字塔三階段演變：低金字塔→靜止型→縮減型",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人口金字塔三類型演變圖">
  <defs>
    <marker id="jhso7-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人口金字塔三大類型與台灣少子高齡化趨勢</text>
  <polygon points="88,58 40,152 136,152" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>
  <text x="88" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">成長型（低金字塔）</text>
  <text x="88" y="186" text-anchor="middle" font-size="10" fill="#14532d">底寬頂尖・出生率高</text>
  <polygon points="240,58 206,94 202,152 278,152 274,94" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="240" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">靜止型（鐘形）</text>
  <text x="240" y="186" text-anchor="middle" font-size="10" fill="#1e3a8a">中底相當・成長趨緩</text>
  <polygon points="392,58 352,96 368,152 416,152 432,96" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8"/>
  <text x="392" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">縮減型（台灣現況）</text>
  <text x="392" y="186" text-anchor="middle" font-size="10" fill="#881337">底窄頂寬・少子高齡</text>
  <line x1="146" y1="108" x2="184" y2="108" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso7-u5-m4)"/>
  <line x1="296" y1="108" x2="334" y2="108" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso7-u5-m4)"/>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="44" rx="8" fill="#fef2f2" stroke="#f43f5e"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">高齡化標準：65 歲以上達 7%（高齡化）、14%（高齡）、20%（超高齡社會）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10.5" fill="#881337">因應對策：長照 2.0、托育補助、中高齡再就業與友善移工移民政策</text>
  </g>
</svg>`
                },
                {
                  heading: "台灣三大產業轉型與城鄉聚落發展",
                  content:
                    "經濟活動分為第一級產業（農林漁牧）、第二級產業（製造加工業）與第三級產業（商業、交通、金融、觀光等服務業）。戰後台灣由第一級農業為主，經 1960–1970 年代勞力密集加工出口與重工業（第二級崛起），至 1980 年代後走向知識技術密集的「高科技半導體業」（竹科、中科、南科）與占比超過六成的「第三級服務業」。人口隨工商業聚集而高度都市化，形成北中南三大都會區，並帶動集村（多見於水源集中或防禦需求的嘉南平原）與散村（多見於水源充足的宜蘭、桃園）聚落差異。",
                  formula: "產業結構演變：一級農業 → 二級加工與高科技製造 → 三級服務業為主（占比最高）",
                  svgCaption: "台灣三大產業結構升級歷程與鄉村聚落型態對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣三大產業轉型與聚落對照圖">
  <defs>
    <marker id="jhso7-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣三大產業結構演變與工業區位升級</text>
  <rect x="18" y="48" width="134" height="114" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="85" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">第一級：農林漁牧</text>
  <text x="85" y="92" text-anchor="middle" font-size="10" fill="#14532d">早期：稻米甘蔗</text>
  <text x="85" y="112" text-anchor="middle" font-size="10" fill="#14532d">現今：精緻有機農業</text>
  <text x="85" y="132" text-anchor="middle" font-size="10" fill="#14532d">休閒觀光農場</text>
  <text x="85" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">就業占比最低</text>
  <line x1="152" y1="105" x2="170" y2="105" stroke="#0d9488" stroke-width="2" marker-end="url(#jhso7-u5-m5)"/>
  <rect x="174" y="48" width="132" height="114" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">第二級：工業製造</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#1e3a8a">1960 勞力密集加工</text>
  <text x="240" y="112" text-anchor="middle" font-size="10" fill="#1e3a8a">1970 鋼鐵石化重工</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#1e3a8a">1980+ 竹中南科</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">半導體全球核心</text>
  <line x1="306" y1="105" x2="324" y2="105" stroke="#0d9488" stroke-width="2" marker-end="url(#jhso7-u5-m5)"/>
  <rect x="328" y="48" width="134" height="114" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="395" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">第三級：服務業</text>
  <text x="395" y="92" text-anchor="middle" font-size="10" fill="#78350f">金融、零售、電商</text>
  <text x="395" y="112" text-anchor="middle" font-size="10" fill="#78350f">醫療、教育、觀光</text>
  <text x="395" y="132" text-anchor="middle" font-size="10" fill="#78350f">物流與數位平台</text>
  <text x="395" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">產值就業占比最高</text>
  <g class="svg-anno">
    <rect x="18" y="180" width="444" height="60" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>
    <text x="240" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">工業區位選址：原料區位（水泥製糖）、交通區位（石化煉鋼）、技術區位（竹科）</text>
    <text x="240" y="223" text-anchor="middle" font-size="10.5" fill="#134e4a">鄉村聚落：嘉南平原多「集村」（缺水或防禦）；宜蘭桃園多「散村」（水源遍布）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某縣市去年的出生率為 6‰、死亡率為 9‰，但因科學園區擴廠吸引大量工程師移入，社會增加率為 ＋8‰。請問該縣市去年的總人口是增加還是減少？"
            },
            advanced: {
              focus: "銜接高中地理人口與產業理論：剖析人口轉型模式四階段與人口紅利窗口，以及高科技產業群聚效應。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 人口轉型模式與「人口紅利」窗口",
                  isExtended: true,
                  content:
                    "銜接高一地理人口專題：人口轉型模式依出生率與死亡率變化分為四階段：（1）高穩定（高生高死）；（2）早期擴張（高生低死，人口暴增）；（3）晚期擴張（出生率速降、死亡率低）；（4）低穩定（低生低死，甚至進入自然負成長）。當出生率下降使幼年人口減少、老年人口尚未暴增時，壯年勞動力占比達到高峰、扶養比降至最低，稱為「人口紅利期」（台灣 1970–2010 年代即受惠於此而經濟起飛）。",
                  formula: "人口紅利期 ＝ 壯年工作人口占比高 ＋ 總扶養比低（經濟起飛黃金期）",
                  svgCaption: "人口轉型四階段出生率／死亡率曲線與人口紅利區間圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人口轉型模式四階段曲線圖">
  <defs>
    <marker id="jhso7-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 人口轉型四階段與自然負成長</text>
  <line x1="44" y1="168" x2="450" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#jhso7-u5-m6)"/>
  <line x1="44" y1="168" x2="44" y2="48" stroke="#334155" stroke-width="1.8"/>
  <line x1="142" y1="48" x2="142" y2="168" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="242" y1="48" x2="242" y2="168" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="342" y1="48" x2="342" y2="168" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <path d="M 48 64 L 142 66 Q 210 72 260 116 T 436 150" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M 48 68 Q 110 72 152 118 T 342 142 L 436 134" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6 3"/>
  <text x="94" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">一、高穩定</text>
  <text x="192" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">二、早擴張</text>
  <text x="292" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">三、晚擴張</text>
  <text x="392" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">四、低穩定</text>
  <g class="svg-anno">
    <text x="108" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">實線：出生率</text>
    <text x="210" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">虛線：死亡率</text>
    <rect x="24" y="198" width="432" height="46" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="217" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">台灣現況已跨越第四階段：死亡率高於出生率（生不如死・自然負成長）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#334155">人口紅利消退後，須靠 AI 自動化與高附加價值產業提升人均生產力</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 高科技「產業群聚」與科學園區磁吸效應",
                  isExtended: true,
                  content:
                    "銜接高中經濟地理：台灣半導體與資通訊產業高度集中於新竹、中部、南部科學園區，形成緊密的「產業群聚（Industrial Cluster）」。上下游廠商（IC 設計、晶圓代工、封裝測試、設備材料）與頂尖大學、工研院比鄰而居，不僅大幅降低運輸與溝通成本，更能加速技術外溢、人才流動與共同創新，使台灣在全球半導體供應鏈中保有難以取代的競爭優勢。",
                  formula: "產業群聚效益 ＝ 上下游緊密協作 ＋ 降低交易運輸成本 ＋ 產學研技術人才外溢",
                  svgCaption: "台灣科學園區半導體產業群聚與產學研網絡示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="科學園區產業群聚效益示意圖">
  <defs>
    <marker id="jhso7-u5-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 科學園區半導體產業群聚生態系</text>
  <circle cx="240" cy="112" r="44" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
  <text x="240" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">晶圓代工</text>
  <text x="240" y="125" text-anchor="middle" font-size="10" fill="#4338ca">核心製造廠</text>
  <rect x="22" y="54" width="136" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">上游：IC 設計</text>
  <text x="90" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">矽晶圓・化學材料</text>
  <rect x="22" y="128" width="136" height="44" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="90" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">產學研機構</text>
  <text x="90" y="164" text-anchor="middle" font-size="10" fill="#14532d">大學理工人才・工研院</text>
  <rect x="322" y="54" width="136" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">下游：封裝測試</text>
  <text x="390" y="90" text-anchor="middle" font-size="10" fill="#78350f">全球 AI 伺服器模組</text>
  <rect x="322" y="128" width="136" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="390" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">支援服務與物流</text>
  <text x="390" y="164" text-anchor="middle" font-size="10" fill="#4c1d95">高鐵、空港、創投資金</text>
  <line x1="158" y1="84" x2="196" y2="100" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#jhso7-u5-m7)"/>
  <line x1="158" y1="142" x2="196" y2="126" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#jhso7-u5-m7)"/>
  <line x1="284" y1="100" x2="318" y2="84" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#jhso7-u5-m7)"/>
  <line x1="284" y1="126" x2="318" y2="142" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#jhso7-u5-m7)"/>
  <g class="svg-anno">
    <rect x="22" y="190" width="436" height="50" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">區位關鍵：高科技屬「技術／知識導向」，最重視研發人才與高效率空運物流</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#047857">對比：製糖水泥重視原料產地（原料導向）；石化煉鋼重視深水港（交通導向）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 為什麼竹科與南科的半導體大廠高度群聚在一起，而不分散設立於土地租金更低廉的偏遠縣市？"
            }
          },
          confusions: [
            {
              title: "氣候圖南北判讀：基隆／台北 vs. 高雄／台南",
              subtitle: "會考常給四張雨量氣溫圖，要求選出台灣北部與南部城市",
              headers: ["城市區域", "常見判讀錯誤", "精準判讀關鍵"],
              rows: [
                ["北部（基隆、宜蘭）", "以為冬天東北季風很乾冷", "東北季風經過東海吸飽水氣，撞上雪山與中央山脈形成地形雨，故冬季雨量仍多（全年有雨）"],
                ["中南部（台南、高雄）", "以為緯度較低就全年多雨", "冬季處於東北季風背風坡，雨量極少，呈現明顯「夏雨冬乾」（11–3 月柱狀極短）"]
              ],
              tip: "看台灣氣候圖先看「12、1、2 月雨量柱」：冬天雨量多＝北／東北部；冬天幾乎沒雨＝中南部！"
            },
            {
              title: "人口「自然增加」vs.「社會增加」",
              subtitle: "容易忽略移入移出而單憑出生率就斷定人口減少",
              headers: ["指標名稱", "計算公式", "台灣縣市實例"],
              rows: [
                ["自然增加率", "出生率 − 死亡率", "台灣全國近年多呈負值（生不如死）"],
                ["社會增加率", "移入率 − 移出率", "新竹縣市、桃園市因就業與重劃區磁吸效應，社會增加率常為正值，帶動總人口逆勢成長"]
              ],
              tip: "判斷一地總人口增減，一定要把「自然增加 ＋ 社會增加」兩者相加！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u2-q1",
              unitId: "jh7-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "冬季東北季風盛行時，宜蘭與基隆常連續陰雨綿綿，同一時間台南與高雄卻往往陽光普照、乾燥少雨。造成台灣冬季南北天氣截然不同的主要地形與氣候原因為何？",
              options: [
                { label: "A", text: "中央山脈與雪山山脈阻擋東北季風，使東北部為迎風坡多地形雨、西南部為背風坡乾燥" },
                { label: "B", text: "台灣南部冬季盛行西南季風，吹散了所有雲層" },
                { label: "C", text: "北部海拔全面高於 3000 公尺，氣溫極低而終年降雪" },
                { label: "D", text: "南部被太平洋黑潮暖流完全隔離，水氣無法進入" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "冬季東北季風行經海面吸收水氣後，在東北部迎風坡受山脈抬升凝結降下地形雨。",
                  "氣流越過山脈後水氣已耗盡並下沉增溫，使西南部背風坡晴朗乾燥。"
                ],
                conceptBasis: "東北季風配合山脈走向形成東北部迎風多雨、西南部背風少雨的地形雨效應。",
                formula: "冬季東北季風 ＋ 山脈阻擋 ⇒ 東北迎風多雨、西南背風乾爽",
                optionAnalysis: {
                  A: "正確！山脈阻隔造成迎風坡多雨與背風坡乾燥。",
                  B: "西南季風盛行於夏季而非冬季。",
                  C: "基隆與宜蘭平原皆為低海拔地區。",
                  D: "黑潮暖流流經台灣東部海域，與冬季西南部乾旱無關。"
                }
              }
            },
            {
              id: "jh7-2-u2-q2",
              unitId: "jh7-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "關於台灣河川水文特徵的敘述，下列何者正確？",
              options: [
                { label: "A", text: "普遍河道短、坡度陡、流速急，且中南部河川多屬夏漲冬枯的荒溪型" },
                { label: "B", text: "所有河川皆自北向南注入巴士海峽，航運極為發達" },
                { label: "C", text: "全島最長的河川是位於東部的秀姑巒溪" },
                { label: "D", text: "中南部河川因冬季降雨最多，故冬季最常發生洪患" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "台灣島嶼狹長、山脈高聳，河川大多東西分流且短、陡、急；中南部夏雨冬乾，形成荒溪型河川。"
                ],
                conceptBasis: "掌握台灣河川短陡急、東西分流、濁水溪最長、高屏溪流域最廣及中南部荒溪型特徵。",
                formula: "台灣河川 ＝ 短陡急 ＋ 東西分流 ＋ 中南部荒溪型",
                optionAnalysis: {
                  A: "正確！精準描述台灣河川與荒溪型水文特性。",
                  B: "台灣河川多為東西分流，且因坡陡流急不利航運（僅昔日淡水河具航運）。",
                  C: "全台最長河川為濁水溪，流域面積最廣為高屏溪。",
                  D: "中南部降雨集中夏季（梅雨、颱風），冬季為枯水期。"
                }
              }
            },
            {
              id: "jh7-2-u2-q3",
              unitId: "jh7-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "某鄉鎮最新人口統計顯示：0–14 歲幼年人口占 10%，15–64 歲壯年人口占 64%，65 歲以上老年人口占 26%。依聯合國與我國高齡社會定義，該鄉鎮目前最面臨哪一項人口課題？",
              options: [
                { label: "A", text: "已邁入「超高齡社會」，需強化長期照顧與無障礙醫療資源" },
                { label: "B", text: "屬於「成長型」年輕社會，應大量增建國小教室" },
                { label: "C", text: "壯年人口比例過高，短期內完全沒有老年扶養壓力" },
                { label: "D", text: "尚未達到 7% 的高齡化社會門檻" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "65 歲以上老年人口達 7% 為高齡化社會、14% 為高齡社會、20% 以上即為「超高齡社會」。",
                  "該鄉鎮老年人口占比達 26%（遠超 20%），幼年僅 10%，屬於典型的少子超高齡社會。"
                ],
                conceptBasis: "熟記 7%／14%／20% 三道高齡化門檻並連結長照政策需求。",
                formula: "老年人口 26% ≥ 20% ⇒ 超高齡社會",
                optionAnalysis: {
                  A: "正確！26% 已超過 20% 超高齡門檻，迫切需要長照資源。",
                  B: "幼年僅 10%，屬縮減型人口結構，國小反而面臨減班。",
                  C: "扶老比高達 26/64 ≈ 40.6%，青壯年扶養負擔沉重。",
                  D: "26% 遠高於 7%、14% 與 20%。"
                }
              }
            },
            {
              id: "jh7-2-u2-q4",
              unitId: "jh7-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "花蓮某知名水泥廠選址於石灰岩礦區旁設廠，而高雄臨海工業區的煉鋼廠與石化廠則緊鄰高雄深水港。請問這兩類工廠最主要考量的工業區位條件分別為何？",
              options: [
                { label: "A", text: "水泥廠為原料區位；煉鋼與石化廠為交通區位" },
                { label: "B", text: "兩者皆為勞力密集區位" },
                { label: "C", text: "水泥廠為技術區位；煉鋼廠為市場區位" },
                { label: "D", text: "水泥廠為動力區位；石化廠為原料區位" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "石灰岩笨重且製成水泥後失重率高，設廠於礦區旁可節省原料運費，屬「原料區位」。",
                  "台灣缺乏鐵礦與石油，煉鋼與石化廠須仰賴海運大量進口原料，緊鄰深水港可大幅節省轉運成本，屬「交通區位」。"
                ],
                conceptBasis: "辨析工業四大區位：原料（水泥、製糖）、交通（石化、煉鋼）、技術（半導體）、市場（烘焙、報社）。",
                formula: "水泥（重原料）＝ 原料區位 ； 煉鋼石化（海運進口）＝ 交通區位",
                optionAnalysis: {
                  A: "正確！水泥廠就近取石灰岩（原料），煉鋼石化緊鄰深水港（交通）。",
                  B: "兩者皆屬資本與設備密集重工業，非勞力密集。",
                  C: "水泥非高科技技術區位。",
                  D: "台灣本地無豐富石油原料，高雄石化廠依賴港口海運進口原油。"
                }
              }
            },
            {
              id: "jh7-2-u2-q5",
              unitId: "jh7-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・人口紅利",
              stem: "[超綱延伸] 經濟地理學指出，一個國家在人口轉型過程中會出現一段「人口紅利期」，為經濟起飛提供充沛勞動力與高儲蓄率。下列哪一項人口結構特徵最符合「人口紅利期」？",
              options: [
                { label: "A", text: "15–64 歲壯年工作人口占比達高峰，且總扶養比處於相對低點" },
                { label: "B", text: "0–14 歲幼年人口超過總人口一半，出生率與死亡率皆極高" },
                { label: "C", text: "65 歲以上老年人口超過 30%，醫療與長照支出暴增" },
                { label: "D", text: "出生率持續低於死亡率長達三十年，壯年人口快速萎縮" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "人口紅利期出現在出生率下降後、高齡化全面爆發前的過渡窗口：此時工作年齡人口（15–64 歲）占比最高，扶幼與扶老總負擔（扶養比）最低。"
                ],
                conceptBasis: "理解人口轉型模式與人口紅利（高壯年占比、低扶養比）的經濟意義。",
                formula: "人口紅利 ＝ 壯年占比高 ＋ 扶養比低",
                optionAnalysis: {
                  A: "正確！壯年勞動力充沛且總扶養比低，最利於資本累積與經濟起飛。",
                  B: "屬於第一階段高穩定，扶幼比過高且醫療落後。",
                  C: "屬於超高齡階段，人口紅利已消失並轉為人口負債壓力。",
                  D: "屬於長期自然負成長與勞動力萎縮階段。"
                }
              }
            },
            {
              id: "jh7-2-u2-q6",
              unitId: "jh7-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・產業群聚",
              stem: "[超綱延伸] 台灣新竹與南部科學園區匯聚了 IC 設計、晶圓代工、封裝測試、化學材料供應商與頂尖大學研發中心，讓台灣半導體產業領先全球。此種空間集中布局所創造的核心優勢稱為什麼？",
              options: [
                { label: "A", text: "產業群聚效應（降低交易成本並加速技術與人才外溢）" },
                { label: "B", text: "純粹的原料區位優勢（因新竹盛產豐富矽礦與石油）" },
                { label: "C", text: "第一級產業精緻農業轉型效應" },
                { label: "D", text: "鄉村散村聚落防禦效應" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "上下游關聯企業與研究機構高度集中於特定園區，可縮短溝通與物流時間、共享基礎設施並促進知識技術外溢，即為「產業群聚效應」。"
                ],
                conceptBasis: "高科技產業重視研發人才與上下游緊密協作，形成高度空間群聚。",
                formula: "上下游廠商 ＋ 產學研空間集中 ＝ 產業群聚效應",
                optionAnalysis: {
                  A: "正確！產業群聚是台灣科學園區最具代表性的競爭優勢。",
                  B: "半導體核心並非依賴新竹當地礦產，而是技術人才與群聚網絡。",
                  C: "半導體屬高科技第二級製造業，非第一級農業。",
                  D: "散村為傳統農村聚落型態，與科學園區無關。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh7-2-u3 (Ch6 公民) ==================== */
        {
          id: "jh7-2-u3",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中社會",
          track: "公民",
          code: "Ch6",
          title: "多元文化、媒體識讀、國家組成與民主政府體制",
          subtitle: "族群文化平權、假訊息查核與公共意見、國家四要素、五權分立與中央地方分權",
          examTags: ["多元文化平權", "媒體識讀查核", "國家四要素", "五權分立制衡", "中央與地方分權", "會考必考"],
          summary:
            "培養尊重多元族群與文化平權的公民素養，建立查核假訊息與理性參與公共意見的媒體識讀能力；並系統掌握現代國家的四大構成要素、我國中央政府五權分立制衡架構，以及中央與地方分權均權的民主政府體制。",
          seniorBridge: {
            title: "銜接高中：憲政體制比較、釋憲制度與地方自治監督",
            desc: "七下熟悉五權分立與地方政府架構後，高一公民將深入比較內閣制、總統制與我國雙首長制（半總統制）運作，並解析憲法法庭違憲審查與中央地方權限爭議處理。",
            href: "../../civics/index.html"
          },
          lessons: {
            basic: {
              focus: "理解台灣多元文化與文化平權精神、媒體識讀查核原則，以及現代國家四要素（人民、領土、政府、主權）。",
              keyPoints: [
                {
                  heading: "多元文化、族群平權與媒體識讀查核",
                  content:
                    "台灣匯聚原住民族、閩南、客家、戰後新移民與東南亞新住民等多元族群，文化並無高低優劣之分，應秉持「文化相對論」相互尊重與欣賞，避免以自身文化評判他者的「我族中心主義」。在數位時代，面對網路文章、短影音與通訊軟體轉傳訊息，須具備「媒體識讀」能力：檢核消息來源、交叉比對多家權威媒體與事實查核平台（如台灣事實查核中心），警惕標題黨、情緒煽動與「同溫層效應」，不輕信亦不隨意轉傳假訊息。",
                  formula: "尊重多元 ＝ 文化相對論（反歧視）｜ 媒體識讀三步驟：查來源 → 跨平台比對 → 辨事實與立場",
                  svgCaption: "台灣多元文化平權與數位假訊息三步驟查核示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多元文化與媒體識讀三步驟查核圖">
  <defs>
    <marker id="jhso7-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">媒體識讀：假訊息三步驟查核防線</text>
  <rect x="20" y="48" width="132" height="106" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="86" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. 查證來源</text>
  <text x="86" y="94" text-anchor="middle" font-size="10.5" fill="#1e3a8a">作者／網站是否</text>
  <text x="86" y="112" text-anchor="middle" font-size="10.5" fill="#1e3a8a">具公信力？是否</text>
  <text x="86" y="130" text-anchor="middle" font-size="10.5" fill="#1e3a8a">為內容農場？</text>
  <line x1="152" y1="101" x2="170" y2="101" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u6-m1)"/>
  <rect x="174" y="48" width="132" height="106" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. 交叉比對</text>
  <text x="240" y="94" text-anchor="middle" font-size="10.5" fill="#78350f">比對官方公告、</text>
  <text x="240" y="112" text-anchor="middle" font-size="10.5" fill="#78350f">主流媒體與事實</text>
  <text x="240" y="130" text-anchor="middle" font-size="10.5" fill="#78350f">查核中心報告</text>
  <line x1="306" y1="101" x2="324" y2="101" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u6-m1)"/>
  <rect x="328" y="48" width="132" height="106" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="394" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. 辨別立場</text>
  <text x="394" y="94" text-anchor="middle" font-size="10.5" fill="#14532d">區分客觀事實與</text>
  <text x="394" y="112" text-anchor="middle" font-size="10.5" fill="#14532d">主觀評論，跳出</text>
  <text x="394" y="130" text-anchor="middle" font-size="10.5" fill="#14532d">演算法同溫層</text>
  <g class="svg-anno">
    <rect x="20" y="174" width="440" height="66" rx="8" fill="#f0fdfa" stroke="#0d9488"/>
    <text x="240" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">多元文化精神：以《國家語言發展法》保障各族群母語平等傳承</text>
    <text x="240" y="216" text-anchor="middle" font-size="10.5" fill="#134e4a">媒體被譽為「第四權」，負有監督政府職責，但也可能受商業利益或立場偏頗影響</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#0f766e">公民近用權：人民不僅接收資訊，也可透過投書、公民新聞主動發聲</text>
  </g>
</svg>`
                },
                {
                  heading: "現代國家的四大構成要素與主權特性",
                  content:
                    "國際法上組成一個現代主權國家必須同時具備四大要素：（1）人民（具該國國籍之國民）；（2）領土（包含領陸、領海、領空，以及駐外使館與本國籍船艦航空器等浮動領土概念）；（3）政府（代表國家執行公權力與服務人民的組織）；（4）主權（國家對內具有最高統治權、對外具有獨立自主權，不受他國干涉）。民主國家強調「主權在民」，國家存在的終極目的在於保障人民安全、自由與福祉。",
                  formula: "現代國家四要素 ＝ 人民 ＋ 領土（陸海空）＋ 政府 ＋ 主權（對內最高、對外獨立）",
                  svgCaption: "現代主權國家四大構成要素與主權內涵圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現代國家四大構成要素圖">
  <defs>
    <marker id="jhso7-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">現代國家四大構成要素（缺一不可）</text>
  <rect x="172" y="44" width="136" height="34" rx="17" fill="#0f766e"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">現代主權國家</text>
  <rect x="18" y="98" width="102" height="78" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="69" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. 人民</text>
  <text x="69" y="140" text-anchor="middle" font-size="10" fill="#1e3a8a">具有本國國籍</text>
  <text x="69" y="158" text-anchor="middle" font-size="10" fill="#1e3a8a">主權在民核心</text>
  <rect x="132" y="98" width="102" height="78" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="183" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">2. 領土</text>
  <text x="183" y="140" text-anchor="middle" font-size="10" fill="#14532d">領陸、領海</text>
  <text x="183" y="158" text-anchor="middle" font-size="10" fill="#14532d">與上方領空</text>
  <rect x="246" y="98" width="102" height="78" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="297" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">3. 政府</text>
  <text x="297" y="140" text-anchor="middle" font-size="10" fill="#78350f">代表國家行使</text>
  <text x="297" y="158" text-anchor="middle" font-size="10" fill="#78350f">公權力之組織</text>
  <rect x="360" y="98" width="102" height="78" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="411" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">4. 主權</text>
  <text x="411" y="140" text-anchor="middle" font-size="10" fill="#7f1d1d">對內最高統治</text>
  <text x="411" y="158" text-anchor="middle" font-size="10" fill="#7f1d1d">對外獨立自主</text>
  <g class="svg-anno">
    <rect x="18" y="192" width="444" height="50" rx="8" fill="#fff7ed" stroke="#ea580c"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">關鍵區分：「政府」會因選舉政黨輪替而更迭，「國家」則具有持續性與主權獨立</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#7c2d12">領海通常為領海基線向外延伸 12 浬；經濟海域則可達 200 浬（具資源開發權）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某外籍航空班機未經我國許可擅自闖入台灣本島上空，我方空軍立即升空驅離。這是維護現代國家哪兩項構成要素？"
            },
            standard: {
              focus: "熟練我國中央政府「總統＋五院」職權分工與制衡關係，以及中央與地方政府（行政與立法機關）的分權均權架構。",
              keyPoints: [
                {
                  heading: "我國中央政府體制：總統與五權分立制衡",
                  content:
                    "我國採「五權分立」架構，由總統（國家元首，公民直選，統率三軍、公布法律、直接任命行政院長）與五院分工制衡：行政院（最高行政機關，規劃預算與施政，對立法院負責）、立法院（最高立法機關，公民直選立法委員，負責議決法律案與預算案、質詢並監督行政院）、司法院（最高司法機關，掌理審判與大法官憲法解釋）、考試院（掌理國家考試與公務員銓敘）、監察院（最高監察機關，行使彈劾、糾舉、糾正與審計權）。",
                  formula: "總統（元首）＋ 五院：行政（施政）、立法（法律預算監督）、司法（審判釋憲）、考試（考銓）、監察（彈劾糾正審計）",
                  svgCaption: "我國中央政府總統與五院職權分工及互動制衡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="我國中央政府總統與五院職權分工圖">
  <defs>
    <marker id="jhso7-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#991b1b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">我國中央政府：總統與五權分立職權總覽</text>
  <rect x="148" y="38" width="184" height="36" rx="8" fill="#991b1b"/>
  <text x="240" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">總統（公民直選・國家元首）</text>
  <text x="240" y="69" text-anchor="middle" font-size="9.5" fill="#fecaca">任命行政院長・公布法律・統率三軍</text>
  <rect x="14" y="92" width="84" height="86" rx="7" fill="#eff6ff" stroke="#2563eb"/>
  <text x="56" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">行政院</text>
  <text x="56" y="132" text-anchor="middle" font-size="9.5" fill="#1e3a8a">最高行政</text>
  <text x="56" y="148" text-anchor="middle" font-size="9.5" fill="#1e3a8a">提預算案</text>
  <text x="56" y="164" text-anchor="middle" font-size="9.5" fill="#1e3a8a">執行政策</text>
  <rect x="106" y="92" width="84" height="86" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="148" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">立法院</text>
  <text x="148" y="132" text-anchor="middle" font-size="9.5" fill="#14532d">制定法律</text>
  <text x="148" y="148" text-anchor="middle" font-size="9.5" fill="#14532d">審查預算</text>
  <text x="148" y="164" text-anchor="middle" font-size="9.5" fill="#14532d">質詢不信任</text>
  <rect x="198" y="92" width="84" height="86" rx="7" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="240" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">司法院</text>
  <text x="240" y="132" text-anchor="middle" font-size="9.5" fill="#4c1d95">民刑行政</text>
  <text x="240" y="148" text-anchor="middle" font-size="9.5" fill="#4c1d95">審判案件</text>
  <text x="240" y="164" text-anchor="middle" font-size="9.5" fill="#4c1d95">憲法法庭</text>
  <rect x="290" y="92" width="84" height="86" rx="7" fill="#fefce8" stroke="#ca8a04"/>
  <text x="332" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">考試院</text>
  <text x="332" y="132" text-anchor="middle" font-size="9.5" fill="#713f12">公務人員</text>
  <text x="332" y="148" text-anchor="middle" font-size="9.5" fill="#713f12">專技證照</text>
  <text x="332" y="164" text-anchor="middle" font-size="9.5" fill="#713f12">考試銓敘</text>
  <rect x="382" y="92" width="84" height="86" rx="7" fill="#fef2f2" stroke="#dc2626"/>
  <text x="424" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">監察院</text>
  <text x="424" y="132" text-anchor="middle" font-size="9.5" fill="#7f1d1d">彈劾糾舉</text>
  <text x="424" y="148" text-anchor="middle" font-size="9.5" fill="#7f1d1d">糾正機關</text>
  <text x="424" y="164" text-anchor="middle" font-size="9.5" fill="#7f1d1d">決算審計</text>
  <g class="svg-anno">
    <rect x="14" y="192" width="452" height="50" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">高頻考點：立法院審「預算案」、監察院審計部審「決算」；彈劾對「人」、糾正對「行政機關」</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#334155">司法院、考試院、監察院正副院長與委員由「總統提名、立法院同意」任命</text>
  </g>
</svg>`
                },
                {
                  heading: "中央與地方分權：均權制度與地方自治",
                  content:
                    "依憲法「均權制度」，具全國一致性質之事務（國防、外交、幣制、司法）歸中央政府；具因地制宜性質之事務（垃圾清運、公園綠地、地方教育交通）歸地方政府辦理。我國地方自治層級分為：（1）直轄市（六都：台北、新北、桃園、台中、台南、高雄）與縣、市（如基隆、新竹、嘉義市），皆設民選「市政府／縣政府」（行政）與「議會」（立法監督）；（2）縣之下另設「鄉、鎮、縣轄市」公所與代表會（直轄市與市的「區公所」為派出機關，區長官派、無區民代表會，僅直轄市山地原住民區為自治團體）。",
                  formula: "均權原則：全國一致歸中央、因地制宜歸地方 ｜ 地方行政（政府／公所）受地方立法（議會／代表會）監督",
                  svgCaption: "我國中央與地方自治層級及行政立法對應架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="我國地方政府層級與行政立法對應圖">
  <defs>
    <marker id="jhso7-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">我國地方自治層級與行政・立法對應表</text>
  <rect x="20" y="46" width="210" height="124" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="125" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">直轄市（六都）與市（基竹嘉）</text>
  <text x="32" y="90" font-size="10.5" fill="#1e3a8a">• 行政：市政府（民選市長）</text>
  <text x="32" y="110" font-size="10.5" fill="#1e3a8a">• 立法：市議會（民選議員）</text>
  <text x="32" y="130" font-size="10.5" fill="#b91c1c">• 下轄「區公所」：區長官派</text>
  <text x="32" y="150" font-size="10" fill="#b91c1c">  （非自治團體，無代表會）</text>
  <rect x="250" y="46" width="210" height="124" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="355" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">縣（如彰化、屏東、花蓮等）</text>
  <text x="262" y="90" font-size="10.5" fill="#14532d">• 行政：縣政府（民選縣長）</text>
  <text x="262" y="110" font-size="10.5" fill="#14532d">• 立法：縣議會（民選議員）</text>
  <text x="262" y="130" font-size="10.5" font-weight="700" fill="#15803d">• 下轄鄉鎮市：自治團體！</text>
  <text x="262" y="150" font-size="10" fill="#14532d">  民選鄉鎮市長 ＋ 代表會</text>
  <g class="svg-anno">
    <rect x="20" y="186" width="440" height="54" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">例外必記：直轄市「山地原住民區」（如新北烏來、高雄那瑪夏）具自治地位，區長民選</text>
    <text x="240" y="227" text-anchor="middle" font-size="10.5" fill="#713f12">地方財政來源：地方稅收、中央統籌分配稅款、中央補助款與規費收入</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某縣政府編列明年度興建圖書館的預算案，該預算案應送交哪一個機關審議通過？預算執行完畢後的「決算」又由哪個單位審核？"
            },
            advanced: {
              focus: "銜接高中公民憲政核心：解析行政院與立法院的「覆議、不信任案與解散國會」制衡機制，以及地方自治條例與中央法律牴觸之效力。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 行政與立法的憲政制衡：覆議、倒閣與解散國會",
                  isExtended: true,
                  content:
                    "銜接高一公民憲政運作：當行政院認為立法院通過的法律案、預算案窒礙難行時，經總統核可可移請立法院「覆議」（立院若維持原決議，行政院長即應接受）。相對地，立法院得對行政院長提出「不信任案（倒閣）」，若經全體立委二分之一以上贊成通過，行政院長須辭職，並得同時呈請總統「解散立法院」，於 60 日內重新改選立委，交由最新民意仲裁。",
                  formula: "行政院覆議（總統核可）⇄ 立法院不信任案（≥ 1/2 通過）→ 行政院長辭職並得請總統解散立法院",
                  svgCaption: "我國行政院、立法院與總統間憲政制衡互動流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="行政立法覆議倒閣解散國會制衡圖">
  <defs>
    <marker id="jhso7-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhso7-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 行政與立法憲政制衡機制</text>
  <rect x="24" y="74" width="142" height="80" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="95" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">行政院</text>
  <text x="95" y="128" text-anchor="middle" font-size="10.5" fill="#1e3a8a">施政・提法律預算案</text>
  <rect x="314" y="74" width="142" height="80" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="385" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">立法院</text>
  <text x="385" y="128" text-anchor="middle" font-size="10.5" fill="#14532d">立法・審預算・質詢</text>
  <line x1="166" y1="96" x2="310" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso7-u6-m5)"/>
  <line x1="314" y1="134" x2="170" y2="134" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso7-u6-m6)"/>
  <g class="svg-anno">
    <text x="240" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">經總統核可提「覆議」</text>
    <text x="240" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">提「不信任案（倒閣）」</text>
    <rect x="24" y="178" width="432" height="62" rx="8" fill="#fef2f2" stroke="#e11d48"/>
    <text x="240" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">總統僅能「被動解散立法院」：須待立院通過不信任案、行政院長呈請後方可解散</text>
    <text x="240" y="222" text-anchor="middle" font-size="10.5" fill="#881337">覆議維持原決議門檻：全體立法委員二分之一以上決議維持原案</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 法位階原則與地方自治條例監督",
                  isExtended: true,
                  content:
                    "銜接高中法治國原則：我國法律體系依「法律位階金字塔」由高至低為「憲法 ＞ 法律（立法院三讀、總統公布）＞ 命令與地方自治條例」。地方議會雖可因地制宜制定「自治條例」（例如環保減塑或食品安全加嚴規範），但依《地方制度法》規定，地方自治條例若牴觸憲法、中央法律或基於法律授權之法規命令者，一律無效；若中央與地方權限發生爭議，得聲請司法院憲法法庭裁判。",
                  formula: "法位階：憲法 ＞ 中央法律 ＞ 命令／地方自治條例（下位階牴觸上位階無效）",
                  svgCaption: "法治國法律位階金字塔與地方自治條例效力界線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="法律位階金字塔與自治條例效力圖">
  <defs>
    <marker id="jhso7-u6-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 法律位階金字塔與地方自治界線</text>
  <polygon points="240,42 184,88 296,88" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="240" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">憲法（最高）</text>
  <polygon points="184,88 134,132 346,132 296,88" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="240" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">法律（立法院三讀・總統公布）</text>
  <polygon points="134,132 82,176 398,176 346,132" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="240" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">行政命令 ／ 地方自治條例（不得牴觸法律）</text>
  <g class="svg-anno">
    <rect x="22" y="190" width="436" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">核心原則：下位階規範不得牴觸上位階規範，牴觸者無效（憲法法庭最終審查）</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#4c1d95">法律名稱常見：法、律、條例、通則；行政命令常見：規程、規則、細則、辦法</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若立法院對行政院長提出不信任案並獲全體立委過半數通過，行政院長與總統依法可以採取哪兩項後續作為？"
            }
          },
          confusions: [
            {
              title: "監察院「彈劾、糾舉、糾正」與「決算」辨析",
              subtitle: "會考公民中央政府題最愛考這三個名詞的對象差異",
              headers: ["職權名稱", "行使對象", "常見混淆陷阱"],
              rows: [
                ["彈劾權", "違法失職的「公務人員」（含總統副總統以外之中央地方官員）", "誤以為可以彈劾行政院機關本身（彈劾是對「人」，移送懲戒法院）"],
                ["糾正權", "施政不當的「行政院及其所屬各部會（機關）」", "誤以為可以糾正立法院或司法院（糾正僅針對「行政機關」）"],
                ["預算 vs. 決算", "預算案由「立法院」審查；決算由「監察院審計部」審核", "常把兩者職權對調"]
              ],
              tip: "口訣：「彈」人、「正」機關（僅行政院）；「立」先審預算、「監」後查決算！"
            },
            {
              title: "直轄市的「區」vs. 縣的「鄉鎮市」",
              subtitle: "常誤以為新北市板橋區長也是民選的",
              headers: ["行政區劃", "是否為地方自治團體", "首長產生方式與民意機關"],
              rows: [
                ["縣轄鄉、鎮、縣轄市（如彰化鹿港鎮）", "是（具公法人地位）", "鄉鎮市長由人民直接選舉；設有鄉鎮市民代表會"],
                ["直轄市與市之一般區（如台北大安區）", "否（市政府派出機關）", "區長由市長官派；不設區民代表會"],
                ["直轄市山地原住民區（如新北烏來區）", "是（法定例外自治團體）", "區長民選；設有區民代表會"]
              ],
              tip: "只有「縣下面的鄉鎮市」與「直轄市山地原住民區」有民選區鄉鎮長和代表會；一般直轄市區長都是市長指派！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u3-q1",
              unitId: "jh7-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "小琳在通訊群組收到一則標題寫著「震驚！明天起全台超商將全面禁止使用現金，快轉發給親友！」的訊息，內文沒有署名也沒有官方連結。身為具備媒體識讀能力的公民，小琳最妥當的做法為何？",
              options: [
                { label: "A", text: "先向政府主管機關官網、主流媒體或事實查核中心查證真偽，確認前不隨意轉傳" },
                { label: "B", text: "基於關心親友的好意，立刻轉傳到所有家庭群組提醒大家" },
                { label: "C", text: "只要貼文按讚與分享人數超過一萬，就代表內容絕對屬實" },
                { label: "D", text: "立即在網路上留言辱罵超商業者以表達抗議" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "標題聳動、製造恐慌且缺乏權威來源的網路貼文極可能為假訊息。",
                  "媒體識讀核心原則為「停、看、聽」：查核官方與多方權威來源，未確認前絕不轉傳。"
                ],
                conceptBasis: "培養查證來源、交叉比對與克制轉傳的媒體識讀素養。",
                formula: "聳動無來源訊息 → 查證官方與事實查核平台 → 不輕信不轉傳",
                optionAnalysis: {
                  A: "正確！先查證、不輕易轉傳是防堵假訊息擴散的最佳行動。",
                  B: "未查證即轉傳會成為假訊息幫兇，甚至可能觸法。",
                  C: "按讚數與分享數無法保證訊息真實性。",
                  D: "未查明事實即謾罵可能涉及公然侮辱或誹謗。"
                }
              }
            },
            {
              id: "jh7-2-u3-q2",
              unitId: "jh7-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "依我國憲法五權分立設計，當某中央政府部會施政出現嚴重疏失浪費公帑時，監察院依法可對「該行政機關」提出何種處置，要求其限期檢討改善？",
              options: [
                { label: "A", text: "糾正案" },
                { label: "B", text: "彈劾案" },
                { label: "C", text: "不信任案" },
                { label: "D", text: "憲法解釋" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "監察院針對「行政院及其所屬各機關」之施政不當，行使「糾正權」（對事／對機關）。",
                  "針對「公務人員個人」違法失職才提彈劾案或糾舉案。"
                ],
                conceptBasis: "區分監察院糾正（對行政機關）與彈劾（對公務人員個人）。",
                formula: "監察院糾正 ＝ 對行政院及其部會機關 ； 彈劾 ＝ 對公務人員",
                optionAnalysis: {
                  A: "正確！糾正案係針對行政院及其所屬機關之不當施政提出。",
                  B: "彈劾案的對象是違法失職的「公務人員個人」。",
                  C: "不信任案為立法院對行政院長行使之職權。",
                  D: "憲法解釋（違憲審查）為司法院憲法法庭之職權。"
                }
              }
            },
            {
              id: "jh7-2-u3-q3",
              unitId: "jh7-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "下列我國各項公共事務中，依憲法「均權制度」精神，哪一項最應歸由「地方政府」因地制宜辦理？",
              options: [
                { label: "A", text: "規劃在地社區公共自行車站點與垃圾清運路線" },
                { label: "B", text: "簽署國與國之間的雙邊自由貿易協定與外交建交" },
                { label: "C", text: "印製與發行新台幣法定貨幣" },
                { label: "D", text: "統籌全國三軍國防戰略與海空領土防衛" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "均權制度以「事務性質」劃分：全國一致（外交、國防、幣制）歸中央；因地制宜（垃圾清運、公共自行車、地方交通）歸地方。"
                ],
                conceptBasis: "掌握均權原則：全國一致歸中央，因地制宜歸地方。",
                formula: "地方自治事務 ＝ 社區交通、垃圾清運、地方公園教育",
                optionAnalysis: {
                  A: "正確！垃圾清運與公共自行車站點高度仰賴在地需求，屬地方自治事項。",
                  B: "外交與國際條約具全國一致性，歸中央。",
                  C: "貨幣發行須全國統一，歸中央（中央銀行）。",
                  D: "國防軍事安全歸中央政府統籌。"
                }
              }
            },
            {
              id: "jh7-2-u3-q4",
              unitId: "jh7-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "設籍於「彰化縣鹿港鎮」的阿忠與設籍於「台中市西屯區」的阿美，在地方公職人員九合一選舉中各領取了選票。依我國《地方制度法》，阿忠會比阿美多領到下列哪一組選票？",
              options: [
                { label: "A", text: "鎮長選票與鎮民代表選票" },
                { label: "B", text: "直轄市長選票與市議員選票" },
                { label: "C", text: "立法委員選票與總統選票" },
                { label: "D", text: "司法院大法官同意選票" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "彰化縣鹿港鎮屬「縣轄鎮」，具地方自治團體地位，須選舉鎮長與鎮民代表。",
                  "台中市西屯區屬直轄市一般行政區，區長由市長官派且無區民代表會，故不選區長與代表。"
                ],
                conceptBasis: "縣轄鄉鎮市為地方自治團體（選首長與代表）；直轄市一般區為派出機關（區長官派）。",
                formula: "縣轄鄉鎮市（5 張票：縣長、縣議員、鄉鎮長、代表、村里長） vs. 直轄市一般區（3 張票：市長、議員、里長）",
                optionAnalysis: {
                  A: "正確！鹿港鎮為縣轄自治團體，多領鎮長與鎮民代表兩張選票。",
                  B: "台中市才是直轄市，由阿美領取市長與市議員票。",
                  C: "總統與立委為中央公職人員選舉，且兩者皆須投票。",
                  D: "大法官係由總統提名、立法院同意，非公民直選。"
                }
              }
            },
            {
              id: "jh7-2-u3-q5",
              unitId: "jh7-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・憲政制衡",
              stem: "[超綱延伸] 若立法院因重大政策爭議對行政院長提出不信任案，並獲全體立法委員過半數贊成通過。依我國憲法增修條文規定，後續憲政程序下列何者正確？",
              options: [
                { label: "A", text: "行政院長須於十日內辭職，並得同時呈請總統解散立法院重新改選" },
                { label: "B", text: "總統須立即辭職下台並重新舉辦總統大選" },
                { label: "C", text: "行政院長可自行宣布廢除立法院且無須改選" },
                { label: "D", text: "監察院立即接管行政院所有施政業務" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依憲法增修條文第 3 條：不信任案通過後，行政院長應於十日內提出辭職，並得同時呈請總統解散立法院。",
                  "總統經諮詢立法院長後得宣告解散立法院，並於 60 日內舉行立委改選，由最新民意裁決。"
                ],
                conceptBasis: "熟悉我國不信任案（倒閣）與總統被動解散立法院之權力制衡設計。",
                formula: "立院不信任案通過 → 行政院長 10 日內辭職 ＋ 得呈請總統解散立院",
                optionAnalysis: {
                  A: "正確！完整符合我國憲法增修條文之倒閣與解散國會程序。",
                  B: "不信任案對象為行政院長，不影響民選總統任期。",
                  C: "解散立法院須由總統依法宣告，且須於 60 日內全面改選。",
                  D: "監察院為監察機關，不得接管行政院。"
                }
              }
            },
            {
              id: "jh7-2-u3-q6",
              unitId: "jh7-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・法律位階",
              stem: "[超綱延伸] 某縣議會為推動地方產業，三讀通過一項《地方自治條例》，內容允許當地工廠排放超過中央《空氣污染防制法》法定上限的廢氣。依我國法律位階原則與《地方制度法》，該自治條例之效力為何？",
              options: [
                { label: "A", text: "因牴觸中央法律而無效" },
                { label: "B", text: "因經過縣議會三讀通過，優先於中央法律適用" },
                { label: "C", text: "只要縣長同意公布即可自動修改中央法律" },
                { label: "D", text: "需送交考試院審查後即具憲法同等效力" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依法律位階金字塔：憲法 ＞ 中央法律（《空氣污染防制法》）＞ 地方自治條例。",
                  "下位階規範牴觸上位階規範者一律無效，地方自治條例不得放寬並違反中央法律的強制標準。"
                ],
                conceptBasis: "法治國法律位階原則：憲法 ＞ 法律 ＞ 命令／地方自治條例，牴觸上位階無效。",
                formula: "地方自治條例 牴觸 中央法律 ⇒ 無效",
                optionAnalysis: {
                  A: "正確！地方自治條例不得牴觸憲法與中央法律，牴觸者無效。",
                  B: "地方自治條例位階低於中央法律，不得優先適用。",
                  C: "縣長無權修改立法院通過之中央法律。",
                  D: "考試院掌理考銓業務，與法規範效力審查無關。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
