/* 國中社會九年級（九上＋九下・世界史、世界地理、經濟學與全球化會考總複習）完整講義與題庫資料 */
window.JH_SOCIAL_DATA_G9 = {
  gradeId: "jh9",
  gradeLabel: "九年級社會",
  semesters: [
    /* ==================== 九上 ==================== */
    {
      semesterId: "jh9-1",
      semesterLabel: "九上",
      bookTitle: "國中社會九上：古文明至中古歐洲、歐非西亞美洲與市場供需",
      units: [
        /* ==================== Unit 1: jh9-1-u1 (Ch1 歷史) ==================== */
        {
          id: "jh9-1-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中社會",
          track: "歷史",
          code: "Ch1",
          title: "西亞埃及印度古文明、希臘羅馬與中古歐洲",
          subtitle: "大河古文明與法典、城邦民主與羅馬法、中古封建莊園與伊斯蘭文化交流",
          examTags: ["兩河與埃及", "種姓與佛教", "希臘城邦", "羅馬帝國", "中古封建", "伊斯蘭傳播"],
          summary:
            "本單元梳理歐亞非上古至中古的文明主線：從兩河流域《漢摩拉比法典》、尼羅河太陽曆與印度種姓制度出發，進入地中海世界雅典民主、斯巴達軍國與羅馬由共和轉帝國的法制演進，最後剖析西歐中古封建莊園、基督教會權威、十字軍東征與伊斯蘭帝國扮演的東西文化橋梁角色。",
          seniorBridge: {
            title: "銜接高中歷史：古典文明遺產、中世紀政教衝突與歐亞交流",
            desc: "將國中時期的古文明與中古封建概念，銜接至高中世界史對羅馬法系演變、教宗與世俗王權之爭及歐亞大陸跨區域互動網絡的深度探討。",
            href: "../../history/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握兩河、埃及、印度三大上古河谷文明的文字、曆法、宗教與代表制度。",
              quickCheck: "兩河流域的楔形文字與埃及象形文字各有何特色？為何兩地發展出截然不同的曆法？",
              keyPoints: [
                {
                  heading: "兩河流域與尼羅河古文明對照",
                  content:
                    "西亞美索不達米亞位於底格里斯河與幼發拉底河之間，因地形平坦易受外族入侵，蘇美人發明楔形文字、太陰曆與六十進位法；古巴比倫國王漢摩拉比頒布《漢摩拉比法典》，採「以牙還牙」的報復原則並具階級差異。北非埃及依賴尼羅河定期氾濫帶來的肥沃淤泥，發展出象形文字、太陽曆、木乃伊與金字塔，法老集政治與宗教神權於一身。",
                  formula: "兩河：楔形文字・太陰曆・《漢摩拉比法典》 ｜ 埃及：象形文字・太陽曆・法老與金字塔",
                  svgCaption: "上古兩河流域與古埃及文明環境與文化成就對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩河與埃及古文明對照圖">
  <defs>
    <marker id="jhso9-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">西亞兩河流域 vs. 北非尼羅河古文明</text>
  <rect x="24" y="46" width="204" height="190" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="126" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">兩河流域（美索不達米亞）</text>
  <rect x="252" y="46" width="204" height="190" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="354" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#075985">古埃及（尼羅河流域）</text>
  <line x1="228" y1="140" x2="250" y2="140" stroke="#b45309" stroke-width="2" marker-end="url(#jhso9-u1-m1)"/>
  <g class="svg-anno" font-size="11" fill="#1e293b">
    <text x="38" y="96">・環境：開放平原，政權更迭頻繁</text>
    <text x="38" y="122">・文字：蘇美楔形文字（泥板）</text>
    <text x="38" y="148">・曆法：太陰曆、六十進位制</text>
    <text x="38" y="174">・法典：《漢摩拉比法典》報復原則</text>
    <text x="38" y="200">・信仰：重視現世，神廟為中心</text>
    <text x="266" y="96">・環境：沙漠阻隔，定期氾濫穩定</text>
    <text x="266" y="122">・文字：象形文字（紙草紙）</text>
    <text x="266" y="148">・曆法：太陽曆（一年 365 日）</text>
    <text x="266" y="174">・統治：法老具神權，政教合一</text>
    <text x="266" y="200">・信仰：重視來世，木乃伊金字塔</text>
  </g>
</svg>`
                },
                {
                  heading: "古印度種姓制度與佛教興起",
                  content:
                    "印度河流域早年發展出哈拉帕文明；後來中亞阿利安人入侵，建立嚴格世襲的「種姓制度」，依序分為婆羅門（祭司）、剎帝利（武士與貴族）、吠舍（農工商平民）與首陀羅（奴僕），階級外尚有賤民。西元前六世紀，釋迦牟尼反對種姓不平等，創立佛教，主張「眾生平等」與業報輪迴，後經孔雀王朝阿育王大力推廣而外傳至東南亞與東亞。",
                  formula: "種姓階級：婆羅門 → 剎帝利 → 吠舍 → 首陀羅 ｜ 佛教：反種姓・眾生平等",
                  svgCaption: "古印度阿利安人種姓階級金字塔與佛教改革對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古印度種姓制度與佛教改革圖">
  <defs>
    <marker id="jhso9-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">古印度種姓制度階級與佛教興起</text>
  <polygon points="150,48 100,92 200,92" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <polygon points="100,96 76,136 224,136 200,96" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <polygon points="76,140 52,180 248,180 224,140" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <polygon points="52,184 28,224 272,224 248,184" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <line x1="255" y1="136" x2="292" y2="136" stroke="#0f766e" stroke-width="2.5" marker-end="url(#jhso9-u1-m2)"/>
  <rect x="298" y="66" width="160" height="142" rx="8" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="150" y="82" font-weight="700" fill="#92400e">婆羅門（祭司）</text>
    <text x="150" y="121" font-weight="700" fill="#9a3412">剎帝利（武士貴族）</text>
    <text x="150" y="165" font-weight="700" fill="#991b1b">吠舍（農工商平民）</text>
    <text x="150" y="209" font-weight="700" fill="#334155">首陀羅（奴僕）</text>
    <text x="150" y="244" font-size="10.5" fill="#64748b">階級世襲・嚴禁通婚（外有賤民）</text>
    <text x="378" y="92" font-size="12" font-weight="700" fill="#115e59">佛教改革</text>
    <text x="378" y="118" fill="#134e4a">創始：釋迦牟尼</text>
    <text x="378" y="142" fill="#134e4a">主張：眾生平等</text>
    <text x="378" y="166" fill="#134e4a">反對：婆羅門特權</text>
    <text x="378" y="190" fill="#134e4a">弘揚：阿育王外傳</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "比較希臘雅典與斯巴達體制，理解羅馬共和至帝國的擴張、羅馬法與基督教合法化，以及中古封建莊園運作。",
              quickCheck: "雅典的「直接民主」為何仍有限制？西羅馬帝國滅亡後，西歐為何形成封建制度與莊園經濟？",
              keyPoints: [
                {
                  heading: "希臘城邦、亞歷山大與羅馬法制演進",
                  content:
                    "希臘半島多山臨海，形成各自獨立的城邦：雅典發展海洋貿易與「直接民主」，由成年男性公民在公民大會表決，但婦女、外邦人與奴隸無參政權；斯巴達則採尚武的軍事寡頭統治。西元前四世紀亞歷山大東征建立橫跨歐亞非的帝國，促成希臘與西亞、埃及融合的「希臘化文化」。羅馬先歷經王政、共和（設執政官與元老院、頒布《十二表法》），凱撒遇刺後由屋大維開啟帝國時期，開啟「羅馬和平」，《羅馬法》更成為現代西方法學基石。",
                  formula: "希臘城邦（雅典民主／斯巴達軍國）→ 希臘化文化 → 羅馬共和 → 羅馬帝國（羅馬法與基督教）",
                  svgCaption: "地中海古典文明政治體制演進時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="希臘羅馬政體演進時間軸">
  <defs>
    <marker id="jhso9-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">希臘城邦至羅馬帝國政體與文化演進</text>
  <line x1="34" y1="130" x2="448" y2="130" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhso9-u1-m3)"/>
  <circle cx="80" cy="130" r="6" fill="#2563eb"/>
  <circle cx="185" cy="130" r="6" fill="#0f766e"/>
  <circle cx="290" cy="130" r="6" fill="#d97706"/>
  <circle cx="395" cy="130" r="6" fill="#dc2626"/>
  <rect x="26" y="48" width="108" height="62" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <rect x="131" y="150" width="108" height="62" rx="6" fill="#ccfbf1" stroke="#0f766e"/>
  <rect x="236" y="48" width="108" height="62" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <rect x="341" y="150" width="114" height="62" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="80" y="68" font-weight="700" fill="#1d4ed8">希臘城邦</text>
    <text x="80" y="86">雅典直接民主</text>
    <text x="80" y="102">斯巴達軍國體制</text>
    <text x="185" y="170" font-weight="700" fill="#115e59">希臘化時代</text>
    <text x="185" y="188">亞歷山大東征</text>
    <text x="185" y="204">融合歐亞非文化</text>
    <text x="290" y="68" font-weight="700" fill="#92400e">羅馬共和</text>
    <text x="290" y="86">元老院與執政官</text>
    <text x="290" y="102">頒布《十二表法》</text>
    <text x="398" y="170" font-weight="700" fill="#991b1b">羅馬帝國</text>
    <text x="398" y="188">屋大維・羅馬和平</text>
    <text x="398" y="204">基督教合法為國教</text>
    <text x="240" y="240" font-size="10.5" fill="#475569">西元 395 年分裂為東、西羅馬；476 年西羅馬滅亡進入中古歐洲</text>
  </g>
</svg>`
                },
                {
                  heading: "中古西歐封建契約、莊園經濟與十字軍東征",
                  content:
                    "西羅馬帝國滅亡後，西歐面臨日耳曼民族遷徙與外族侵擾，地方形成以「土地分封」為核心的封建制度：領主授予封臣土地與保護，封臣提供軍事服役，彼此屬雙向契約關係。經濟上以自給自足的「莊園」為主體，農奴附著於土地並繳納勞役與實物地租。精神上由羅馬天主教會壟斷教育與信仰。11 至 13 世紀的「十字軍東征」雖未長久收復聖地耶路撒冷，卻活絡地中海商業、促進城市興起並削弱封建領主勢力。",
                  formula: "領主⇄封臣（土地與兵役契約） ｜ 莊園經濟（農奴自給自足） ｜ 十字軍東征 → 商業與城市復興",
                  svgCaption: "中古西歐封建契約關係與莊園自給自足架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中古西歐封建與莊園架構圖">
  <defs>
    <marker id="jhso9-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">中古西歐封建契約與莊園經濟結構</text>
  <rect x="160" y="44" width="160" height="34" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="145" y="108" width="190" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="115" y="176" width="250" height="40" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="215" y1="78" x2="215" y2="106" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso9-u1-m4)"/>
  <line x1="265" y1="108" x2="265" y2="80" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso9-u1-m4)"/>
  <line x1="215" y1="144" x2="215" y2="174" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso9-u1-m4)"/>
  <line x1="265" y1="176" x2="265" y2="146" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso9-u1-m4)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle" fill="#1e293b">
    <text x="240" y="65" font-weight="700" fill="#92400e">國王／大領主</text>
    <text x="240" y="130" font-weight="700" fill="#1d4ed8">貴族封臣／騎士（領有莊園）</text>
    <text x="240" y="200" font-weight="700" fill="#166534">農奴與佃農（附著土地・自給自足）</text>
    <text x="112" y="96" fill="#0f766e">分封采邑與保護</text>
    <text x="366" y="96" fill="#dc2626">宣誓效忠與從軍</text>
    <text x="112" y="164" fill="#0f766e">提供農地與庇護</text>
    <text x="366" y="164" fill="#dc2626">繳納勞役與實物</text>
    <text x="240" y="240" font-size="10.5" fill="#475569">特徵：地方分權・雙向契約關係（非西周宗法血緣）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 剖析拜占庭帝國保存古典文化之地位，以及伊斯蘭世界在歐亞科技與學術西傳中的關鍵樞紐作用。",
              quickCheck: "[超綱延伸] 為何說中古伊斯蘭帝國與拜占庭帝國共同促成了後來西歐的文藝復興？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 拜占庭帝國與《查士丁尼法典》",
                  content:
                    "東羅馬帝國（拜占庭帝國）以君士坦丁堡為首都，延續至 1453 年才被鄂圖曼土耳其滅亡。查士丁尼大帝在位時編纂《查士丁尼法典》（民法大全），系統保存並整理了羅馬法傳統；宗教上形成東正教並影響斯拉夫與俄羅斯文化（如西里爾字母）。帝國覆亡前夕，大批東羅馬學者攜帶希臘古典文獻西遷義大利，成為文藝復興的重要火種。",
                  formula: "拜占庭（東羅馬）→《查士丁尼法典》＋東正教＋希臘典籍西傳",
                  svgCaption: "拜占庭帝國與伊斯蘭世界連接古典與近代歐洲的知識傳遞網",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拜占庭與伊斯蘭文化傳遞圖">
  <defs>
    <marker id="jhso9-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">拜占庭與伊斯蘭帝國：東西文化傳承樞紐</text>
  <rect x="24" y="96" width="112" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="180" y="48" width="124" height="64" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="180" y="148" width="124" height="64" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="348" y="96" width="110" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="136" y1="118" x2="178" y2="86" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhso9-u1-m5)"/>
  <line x1="136" y1="142" x2="178" y2="174" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhso9-u1-m5)"/>
  <line x1="304" y1="86" x2="346" y2="118" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhso9-u1-m5)"/>
  <line x1="304" y1="174" x2="346" y2="142" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhso9-u1-m5)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="80" y="120" font-weight="700" fill="#92400e">東亞與古典源頭</text>
    <text x="80" y="138">造紙・羅盤・火藥</text>
    <text x="80" y="154">印度數字・希臘學</text>
    <text x="242" y="72" font-weight="700" fill="#5b21b6">拜占庭帝國</text>
    <text x="242" y="90">查士丁尼法典</text>
    <text x="242" y="105">保存希臘典籍</text>
    <text x="242" y="172" font-weight="700" fill="#166534">伊斯蘭世界</text>
    <text x="242" y="190">百年翻譯運動</text>
    <text x="242" y="205">代數・醫學・西傳</text>
    <text x="403" y="120" font-weight="700" fill="#1d4ed8">近代西歐</text>
    <text x="403" y="138">文藝復興</text>
    <text x="403" y="154">大航海與科學</text>
    <text x="240" y="240" font-size="10.5" fill="#475569">阿拉伯數字實源於印度，經阿拉伯人改良西傳歐洲</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 伊斯蘭教擴張、百年翻譯運動與跨洲貿易",
                  content:
                    "西元七世紀穆罕默德於阿拉伯半島創立伊斯蘭教，奉《古蘭經》為經典，信奉唯一真主阿拉，形成政教合一的帝國。阿拔斯王朝定都巴格達後推動「百年翻譯運動」，將希臘哲學、波斯天文、印度數字與中國造紙術融會貫通，在代數、光學與醫學領先當時西歐。透過地中海貿易、西班牙安達盧西亞與十字軍東征，這些知識傳入西歐，深刻改變歐洲中世紀晚期的學術面貌。",
                  formula: "伊斯蘭帝國（政教合一・商貿網絡）→ 融合歐亞科技與典籍 → 促成西歐知識復興",
                  svgCaption: "伊斯蘭世界核心教義與跨區域文化交流示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="伊斯蘭文化交流與核心教義圖">
  <defs>
    <marker id="jhso9-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">伊斯蘭教義特色與歐亞非商貿文化圈</text>
  <rect x="26" y="48" width="196" height="176" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <rect x="258" y="48" width="196" height="176" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="222" y1="136" x2="256" y2="136" stroke="#0f766e" stroke-width="2" marker-end="url(#jhso9-u1-m6)"/>
  <g class="svg-anno" font-size="11" fill="#1e293b">
    <text x="124" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">伊斯蘭核心內涵</text>
    <text x="40" y="98">・經典：《古蘭經》</text>
    <text x="40" y="124">・信仰：一神教（真主阿拉）</text>
    <text x="40" y="150">・五功：唸禮齋課朝（朝覲麥加）</text>
    <text x="40" y="176">・藝術：禁止偶像，精於幾何紋</text>
    <text x="40" y="202">・建築：圓頂與尖塔清真寺</text>
    <text x="356" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">科技與商貿貢獻</text>
    <text x="272" y="98">・怛羅斯戰役後西傳中國造紙術</text>
    <text x="272" y="124">・將印度數字傳入歐洲稱阿拉伯數字</text>
    <text x="272" y="150">・保留亞里斯多德等希臘哲學</text>
    <text x="272" y="176">・伊本西納《醫典》影響歐洲醫學</text>
    <text x="272" y="202">・橫跨歐亞非的商隊與印度洋航運</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "中國西周封建 vs. 中古西歐封建大不同",
              subtitle: "會考跨時期比較高頻考點",
              headers: ["比較項目", "中國西周封建", "中古西歐封建"],
              rows: [
                ["維繫基礎", "宗法血緣關係（天子為大宗）", "土地與兵役的雙向契約關係"],
                ["隸屬原則", "普天之下莫非王土（層層隸屬天子）", "「我附庸的附庸，不是我的附庸」"],
                ["經濟基層", "井田制度（農民耕作公田與私田）", "莊園經濟（農奴附著於領主土地）"]
              ],
              tip: "看到「血緣宗法」選西周；看到「契約宣誓、騎士、莊園農奴」選中古西歐！"
            },
            {
              title: "基督教、猶太教與伊斯蘭教的淵源與差異",
              subtitle: "西亞三大一神教同源分流",
              headers: ["宗教", "經典", "關鍵特色與聖地"],
              rows: [
                ["猶太教", "《舊約聖經》（希伯來聖經）", "最早一神教，視耶路撒冷為聖地"],
                ["基督教", "《新舊約聖經》", "耶穌創立，原受羅馬迫害後成國教"],
                ["伊斯蘭教", "《古蘭經》", "穆罕默德創立，聖地麥加、麥地那、耶路撒冷"]
              ],
              tip: "三教皆起源於西亞、皆為一神教，且共同尊崇耶路撒冷為聖地，是日後宗教衝突的背景之一。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u1-q1",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "歷史博物館展出一部刻在黑色玄武岩石柱上的古代法典，條文規定「若貴族打瞎另一貴族的眼睛，應挖去其眼；若打瞎奴隸的眼睛，則僅須賠償銀兩」。這部法典最可能出自哪一個古文明？",
              options: [
                { label: "A", text: "兩河流域的古巴比倫王國" },
                { label: "B", text: "尼羅河流域的古埃及王國" },
                { label: "C", text: "印度河流域的孔雀王朝" },
                { label: "D", text: "地中海畔的雅典城邦" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題幹描述「以牙還牙」的報復原則且依貴族與奴隸身分有所區別，正是《漢摩拉比法典》的核心特徵。",
                  "《漢摩拉比法典》由兩河流域古巴比倫國王漢摩拉比頒布，以楔形文字刻於石柱上。"
                ],
                conceptBasis: "《漢摩拉比法典》具報復原則與階級不平等特徵，屬西亞兩河流域古巴比倫文明。",
                formula: "《漢摩拉比法典》＝ 報復原則 ＋ 階級差異 ＋ 兩河古巴比倫",
                optionAnalysis: {
                  A: "正確！古巴比倫《漢摩拉比法典》刻於玄武岩石柱，採報復與階級原則。",
                  B: "古埃及以法老神權、太陽曆、象形文字與金字塔聞名，非該法典來源。",
                  C: "孔雀王朝阿育王以弘揚佛教著稱。",
                  D: "雅典以公民大會直接民主聞名。"
                }
              }
            },
            {
              id: "jh9-1-u1-q2",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "西元前六世紀，古印度某位思想家反對婆羅門獨占祭祀特權與森嚴的世襲階級，提倡「眾生平等」，主張透過修行脫離輪迴之苦。這位思想家創立的宗教為何？",
              options: [
                { label: "A", text: "印度教" },
                { label: "B", text: "佛教" },
                { label: "C", text: "伊斯蘭教" },
                { label: "D", text: "基督教" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "西元前六世紀古印度反對種姓制度、主張眾生平等的宗教為釋迦牟尼創立的佛教。",
                  "佛教後來在阿育王時期獲得大力支持並向印度境外傳播。"
                ],
                conceptBasis: "佛教興起於古印度，核心反對種姓制度、主張眾生平等。",
                formula: "反種姓 ＋ 眾生平等 ＋ 西元前六世紀 ＝ 佛教",
                optionAnalysis: {
                  A: "印度教延續並融合婆羅門教，保留種姓制度。",
                  B: "正確！釋迦牟尼創立佛教以回應種姓不平等。",
                  C: "伊斯蘭教創立於西元七世紀的阿拉伯半島。",
                  D: "基督教創立於西元一世紀的巴勒斯坦地區。"
                }
              }
            },
            {
              id: "jh9-1-u1-q3",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "西元前五世紀的雅典城邦號稱實行民主政治，但若一位雅典居民想出席「公民大會」參與國家法案投票，他必須同時具備下列哪項身分條件？",
              options: [
                { label: "A", text: "居住滿十年的外邦商人" },
                { label: "B", text: "擁有土地的成年雅典婦女" },
                { label: "C", text: "具備本邦公民身分的成年男性" },
                { label: "D", text: "繳交稅金即可參與的所有居民與奴隸" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "雅典實行直接民主，凡年滿一定年齡的本邦成年男性公民皆可出席公民大會表決與抽籤任官。",
                  "然而婦女、外邦人與奴隸皆被排除在公民權之外，是雅典民主的歷史侷限。"
                ],
                conceptBasis: "雅典直接民主僅限成年男性本邦公民參與。",
                formula: "雅典公民權 ＝ 本邦 ＋ 成年 ＋ 男性（排除婦女、外邦人、奴隸）",
                optionAnalysis: {
                  A: "外邦人即使長期居留或經商納稅，仍無公民權。",
                  B: "雅典婦女沒有參政權與投票權。",
                  C: "正確！僅本邦成年男性公民得參與公民大會。",
                  D: "奴隸毫無人身自由與政治權利。"
                }
              }
            },
            {
              id: "jh9-1-u1-q4",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "關於 11 至 13 世紀歐洲發動的「十字軍東征」，下列哪一項對歐洲後續歷史發展的影響敘述最為正確？",
              options: [
                { label: "A", text: "基督教勢力永久收復並統治耶路撒冷長達五百年" },
                { label: "B", text: "使西歐封建領主實力大增，莊園經濟更加封閉" },
                { label: "C", text: "活絡地中海東西貿易，促使歐洲城市與商業復興" },
                { label: "D", text: "導致羅馬帝國分裂為東羅馬與西羅馬兩大政權" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "十字軍東征雖在軍事上未能長久占領耶路撒冷，但大批騎士與軍隊往返地中海東岸，大幅刺激義大利沿海城市與西亞的貿易往來。",
                  "許多封建貴族因出征破產或陣亡，反而削弱封建勢力、強化王權，並帶動歐洲商業與城市興起。"
                ],
                conceptBasis: "十字軍東征的客觀影響：商業與城市復興、封建沒落、王權抬頭、文化交流。",
                formula: "十字軍東征 → 地中海貿易活絡 ＋ 城市興起 ＋ 封建衰微",
                optionAnalysis: {
                  A: "十字軍最終失敗，未能永久統治耶路撒冷。",
                  B: "貴族因遠征消耗財力與人力，封建莊園反而逐漸瓦解。",
                  C: "正確！東征活絡地中海商業並促進西歐城市復興。",
                  D: "羅馬帝國早於西元 395 年即已分裂，早於十字軍七百年。"
                }
              }
            },
            {
              id: "jh9-1-u1-q5",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・拜占庭與法系",
              stem: "[超綱延伸] 東羅馬帝國（拜占庭帝國）在西羅馬滅亡後又存續近千年。下列關於拜占庭帝國對歐洲歷史貢獻的敘述，何者正確？",
              options: [
                { label: "A", text: "編纂《漢摩拉比法典》，確立歐洲大陸法系基礎" },
                { label: "B", text: "查士丁尼編纂《民法大全》並保存希臘古典典籍" },
                { label: "C", text: "推動宗教改革，使北歐各國脫離天主教廷" },
                { label: "D", text: "以拉丁字母統一東歐與俄羅斯文字系統" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "拜占庭帝國皇帝查士丁尼下令系統整理歷代羅馬法，編成《查士丁尼法典》（《民法大全》），深刻影響後世歐陸法系。",
                  "拜占庭以希臘語為主，完整保存大量古希臘文獻，並於 15 世紀覆亡前後西傳義大利，助長文藝復興。"
                ],
                conceptBasis: "拜占庭帝國的兩大遺產：《查士丁尼法典》與希臘古典文化保存（及東正教）。",
                formula: "拜占庭 ＝《查士丁尼法典》＋ 希臘典籍保存 ＋ 東正教",
                optionAnalysis: {
                  A: "《漢摩拉比法典》屬兩河古巴比倫，非拜占庭。",
                  B: "正確！查士丁尼整編羅馬法且拜占庭保存希臘典籍。",
                  C: "宗教改革發生於 16 世紀德意志，由馬丁路德發起。",
                  D: "拜占庭傳教士創製的是西里爾字母，非拉丁字母。"
                }
              }
            },
            {
              id: "jh9-1-u1-q6",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・伊斯蘭文化橋梁",
              stem: "[超綱延伸] 中古時期當西歐處於莊園林立、學術相對沉寂的階段時，巴格達與西班牙的伊斯蘭學術中心卻欣欣向榮。下列何項史實最能印證伊斯蘭世界扮演「東西文明橋梁」的角色？",
              options: [
                { label: "A", text: "透過戰爭與商貿將中國造紙術與印度數字傳入歐洲" },
                { label: "B", text: "下令焚毀所有古希臘哲學著作以維護一神教純潔性" },
                { label: "C", text: "率先開闢繞過好望角直達印度的全海路航線" },
                { label: "D", text: "在西歐建立全國性議會並制定《大憲章》" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "阿拔斯王朝在怛羅斯戰役後習得中國造紙術並西傳，同時吸收印度十進位數字改良後傳入歐洲（即俗稱阿拉伯數字）。",
                  "此外伊斯蘭學者積極翻譯並註釋古希臘哲學與醫學著作，再反饋給中古晚期西歐。"
                ],
                conceptBasis: "伊斯蘭世界透過翻譯運動與跨洲商貿，將東亞科技、印度數學與希臘哲學傳入歐洲。",
                formula: "中國造紙術 ＋ 印度數字 ＋ 希臘典籍 → 伊斯蘭世界 → 西歐",
                optionAnalysis: {
                  A: "正確！造紙術與印度數字均經伊斯蘭世界西傳歐洲。",
                  B: "相反，伊斯蘭推動百年翻譯運動積極保存並研究古希臘哲學。",
                  C: "繞過好望角達印度航線為 15 世紀末葡萄牙人達伽馬所開闢。",
                  D: "《大憲章》為 1215 年英國貴族迫使約翰王簽署。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh9-1-u2 (Ch2 地理) ==================== */
        {
          id: "jh9-1-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中社會",
          track: "地理",
          code: "Ch2",
          title: "西亞北非、歐洲與俄羅斯、美洲與大洋洲地理",
          subtitle: "乾燥氣候與石油政治、歐洲多元氣候與歐盟、美洲縱向地形與大洋洲農礦業",
          examTags: ["西亞石油", "地中海氣候", "溫帶海洋氣候", "歐盟整合", "美洲地形", "澳洲牧礦"],
          summary:
            "本單元綜覽世界主要區域的自然環境與人文經濟：先剖析西亞北非副熱帶高壓乾燥氣候、綠洲灌溉與波斯灣石油地緣政治；再比較歐洲溫帶海洋性、地中海型與溫帶大陸性氣候差異、冰河地形與歐盟統合；進而解析俄羅斯重工業資源、美洲南北縱列山脈對氣候的影響，以及澳洲獨特生態、礦產出口與牧業。",
          seniorBridge: {
            title: "銜接高中地理：柯本氣候分類、行星風系季移與區域經濟整合",
            desc: "將國中對歐洲與美洲氣候的直觀認識，銜接至高中地理的柯本氣候代碼（Cfb／Csa／Dfb）、行星風帶季節性移動機制與全球區域經濟集團分析。",
            href: "../../geo/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握西亞北非乾燥成因與石油資源，以及歐洲冰河地形與兩大核心氣候（溫帶海洋、地中海）的特徵。",
              quickCheck: "為何地中海型氣候呈現「夏乾冬雨」，而溫帶海洋性氣候卻「終年有雨、年溫差小」？",
              keyPoints: [
                {
                  heading: "西亞北非：乾燥氣候、水源智慧與石油資源",
                  content:
                    "西亞與北非位處副熱帶高氣壓籠罩區，氣流下沉不易降雨，形成廣大的撒哈拉沙漠與阿拉伯半島熱帶沙漠氣候。居民發展出綠洲農業、西亞「坎兒井」（地下渠道減少蒸發）及以色列的滴灌科技與海水淡化。波斯灣沿岸蘊藏全球最豐富的石油與天然氣，產油國組成石油輸出國家組織（OPEC）影響國際油價；但因水資源、宗教聖地與石油利益交織，成為全球地緣衝突熱點。",
                  formula: "副熱帶高壓下沉 → 乾燥沙漠 → 坎兒井／滴灌 ｜ 波斯灣石油（OPEC）與三教聖地",
                  svgCaption: "西亞北非乾燥氣候成因、坎兒井原理與波斯灣石油分布示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西亞北非乾燥與坎兒井原理圖">
  <defs>
    <marker id="jhso9-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhso9-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">西亞乾燥氣候下沉氣流與坎兒井引水原理</text>
  <polygon points="24,195 110,95 190,150 456,195 456,232 24,232" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <path d="M96,125 L110,95 L126,110 Z" fill="#ffffff" stroke="#94a3b8"/>
  <line x1="120" y1="158" x2="360" y2="188" stroke="#0284c7" stroke-width="3" marker-end="url(#jhso9-u2-m1)"/>
  <line x1="170" y1="138" x2="170" y2="164" stroke="#475569" stroke-width="2"/>
  <line x1="230" y1="156" x2="230" y2="172" stroke="#475569" stroke-width="2"/>
  <line x1="290" y1="168" x2="290" y2="180" stroke="#475569" stroke-width="2"/>
  <line x1="330" y1="48" x2="330" y2="96" stroke="#ea580c" stroke-width="2.5" marker-end="url(#jhso9-u2-m2)"/>
  <line x1="390" y1="48" x2="390" y2="96" stroke="#ea580c" stroke-width="2.5" marker-end="url(#jhso9-u2-m2)"/>
  <circle cx="404" cy="184" r="14" fill="#22c55e" stroke="#15803d"/>
  <g class="svg-anno" font-size="11" fill="#1e293b">
    <text x="108" y="84" text-anchor="middle" font-weight="700" fill="#0369a1">高山融雪</text>
    <text x="360" y="114" text-anchor="middle" font-weight="700" fill="#c2410c">副熱帶高壓下沉（乾燥少雨）</text>
    <text x="230" y="142" text-anchor="middle" fill="#334155">豎井（維修通風）</text>
    <text x="240" y="214" text-anchor="middle" font-weight="700" fill="#0369a1">地下暗渠（減少烈日蒸發）</text>
    <text x="404" y="162" text-anchor="middle" font-weight="700" fill="#15803d">綠洲農田</text>
  </g>
</svg>`
                },
                {
                  heading: "歐洲兩大核心氣候：溫帶海洋性 vs. 地中海型",
                  content:
                    "歐洲海岸線曲折、多半島與冰河峽灣（如挪威），且阿爾卑斯山呈東西走向，有利大西洋水氣深入。西歐因終年受「西風」與「北大西洋暖流」調節，形成「溫帶海洋性氣候」，特徵為冬暖夏涼、年溫差小、終年有雨，利於酪農業與多汁牧草；南歐屬「地中海型氣候」，夏季受副熱帶高壓控制而炎熱乾燥，冬季受西風帶來降雨，形成「夏乾冬雨」，盛產橄欖、葡萄與柑橘等耐旱灌木作物。",
                  formula: "西歐（溫帶海洋）：西風＋暖流 → 終年有雨、年溫差小 ｜ 南歐（地中海）：夏乾冬雨 → 橄欖、葡萄",
                  svgCaption: "歐洲溫帶海洋性氣候與地中海型氣候降雨季節分布對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐洲兩大氣候對照圖">
  <defs>
    <marker id="jhso9-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">歐洲氣候比較：溫帶海洋性 vs. 地中海型（北半球）</text>
  <rect x="24" y="46" width="204" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="252" y="46" width="204" height="190" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="52" y="138" width="22" height="44" fill="#3b82f6"/>
  <rect x="92" y="142" width="22" height="40" fill="#3b82f6"/>
  <rect x="132" y="136" width="22" height="46" fill="#3b82f6"/>
  <rect x="172" y="134" width="22" height="48" fill="#3b82f6"/>
  <line x1="42" y1="182" x2="208" y2="182" stroke="#334155" stroke-width="1.5"/>
  <rect x="280" y="116" width="22" height="66" fill="#f59e0b"/>
  <rect x="320" y="168" width="22" height="14" fill="#f59e0b"/>
  <rect x="360" y="172" width="22" height="10" fill="#f59e0b"/>
  <rect x="400" y="112" width="22" height="70" fill="#f59e0b"/>
  <line x1="270" y1="182" x2="436" y2="182" stroke="#334155" stroke-width="1.5"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="126" y="68" font-size="12" font-weight="700" fill="#1d4ed8">溫帶海洋性（西歐）</text>
    <text x="126" y="88">西風＋北大西洋暖流</text>
    <text x="126" y="106" fill="#1d4ed8" font-weight="700">終年有雨・年溫差小</text>
    <text x="63" y="198">1月</text><text x="103" y="198">4月</text><text x="143" y="198">7月</text><text x="183" y="198">10月</text>
    <text x="126" y="220" fill="#475569">產業：酪農業、混合農業</text>
    <text x="354" y="68" font-size="12" font-weight="700" fill="#92400e">地中海型（南歐）</text>
    <text x="354" y="88">夏高壓下沉・冬西風吹拂</text>
    <text x="354" y="106" fill="#b45309" font-weight="700">夏乾冬雨（U 型降水）</text>
    <text x="291" y="198">1月</text><text x="331" y="198">4月</text><text x="371" y="198">7月</text><text x="411" y="198">10月</text>
    <text x="354" y="220" fill="#475569">作物：橄欖、葡萄、柑橘</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "理解歐盟整合與俄羅斯資源分布、美洲南北縱向山脈對氣候的影響，以及澳洲自然隔離與農礦業。",
              quickCheck: "北美洛磯山脈呈南北走向，如何影響北美中央大平原的冬夏季氣候？",
              keyPoints: [
                {
                  heading: "歐洲聯盟（EU）與俄羅斯地理格局",
                  content:
                    "歐洲為避免再爆發戰爭並提升經濟競爭力，從煤鋼共同體逐步整合為「歐洲聯盟（EU）」，建立單一市場、申根區人員自由流通與多數會員國共用的「歐元（Euro）」（但英國已於 2020 年正式脫歐）。俄羅斯橫跨歐亞兩洲，面積世界第一，緯度偏高以副極地針葉林與溫帶大陸性氣候為主；人口與經濟重心集中在較溫暖的東歐平原，西伯利亞則蘊藏豐富石油、天然氣與礦產，支撐其重工業與能源出口。",
                  formula: "歐盟：單一市場＋歐元＋申根區 ｜ 俄羅斯：歐俄人口重心 ＋ 西伯利亞能源礦產",
                  svgCaption: "歐盟一體化三大支柱與俄羅斯東西部空間差異示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐盟整合與俄羅斯空間格局圖">
  <defs>
    <marker id="jhso9-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">歐洲聯盟（EU）整合與俄羅斯東西差異</text>
  <rect x="24" y="46" width="204" height="190" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="252" y="46" width="204" height="190" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <rect x="268" y="96" width="76" height="96" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <rect x="364" y="96" width="78" height="96" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <line x1="364" y1="144" x2="346" y2="144" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso9-u2-m4)"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">歐洲聯盟（EU）</text>
    <text x="38" y="98">・單一市場：區內零關稅流通</text>
    <text x="38" y="124">・單一貨幣：歐元區（部分國）</text>
    <text x="38" y="150">・申根協定：跨國免邊境檢查</text>
    <text x="38" y="176">・挑戰：區域貧富差與脫歐</text>
    <text x="38" y="202">・總部：比利時布魯塞爾</text>
    <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">俄羅斯（烏拉山分界）</text>
    <text x="306" y="122" text-anchor="middle" font-weight="700" fill="#166534">東歐平原</text>
    <text x="306" y="144" text-anchor="middle">人口稠密</text>
    <text x="306" y="164" text-anchor="middle">莫斯科核心</text>
    <text x="403" y="122" text-anchor="middle" font-weight="700" fill="#075985">西伯利亞</text>
    <text x="403" y="144" text-anchor="middle">油氣煤礦豐</text>
    <text x="403" y="164" text-anchor="middle">寒帶針葉林</text>
    <text x="354" y="218" text-anchor="middle" fill="#475569">西伯利亞大鐵路串聯歐亞資源</text>
  </g>
</svg>`
                },
                {
                  heading: "美洲縱向山脈、拉丁文化與澳洲農礦業",
                  content:
                    "北美洲西側洛磯山脈、南美洲西側安地斯山脈皆呈「南北縱列」，阻擋太平洋水氣深入，使山脈背風側出現乾燥盆地或沙漠；但北美中央大平原南北暢通，冬季極地冷空氣可長驅直入墨西哥灣造成寒害，夏季暖濕氣流也能北上。文化上，美加為盎格魯美洲（英語、基督新教為主），墨國以南為拉丁美洲（西語／葡語、天主教為主，殖民留下混血與熱帶栽培業）。大洋洲的澳洲因長期與他洲隔離保有袋鼠、無尾熊等特有種，經濟以「騎在羊背上（牧羊與小麥）」及「坐在礦車上（鐵礦、煤礦出口）」著稱。",
                  formula: "美洲：西高東低縱向山脈（阻水氣、通冷暖氣流） ｜ 澳洲：特有生態 ＋ 牧羊小麥 ＋ 鐵煤出口",
                  svgCaption: "北美洲東西剖面地形與大氣氣流通道示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北美洲地形剖面與氣流影響圖">
  <defs>
    <marker id="jhso9-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhso9-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">北美洲東西地形剖面（西高・中低・東緩）與氣流</text>
  <path d="M26,200 L82,200 L125,84 L175,186 L345,186 L385,140 L422,200 L454,200 L454,224 L26,224 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <line x1="36" y1="128" x2="96" y2="108" stroke="#0284c7" stroke-width="2.5" marker-end="url(#jhso9-u2-m5)"/>
  <line x1="258" y1="68" x2="258" y2="162" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#jhso9-u2-m5)"/>
  <line x1="292" y1="166" x2="292" y2="74" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#jhso9-u2-m6)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="54" y="192" fill="#0369a1" font-weight="700">太平洋</text>
    <text x="125" y="72" font-weight="700" fill="#9a3412">洛磯山脈（高峻）</text>
    <text x="64" y="102" fill="#0369a1">西風受阻</text>
    <text x="195" y="156" fill="#b45309">背風雨影</text>
    <text x="275" y="206" font-weight="700" fill="#15803d">中央大平原（南北暢通）</text>
    <text x="228" y="114" fill="#0284c7">冬：極地冷空氣南下</text>
    <text x="334" y="114" fill="#dc2626">夏：暖濕氣流北上</text>
    <text x="386" y="130" font-weight="700" fill="#9a3412">阿帕拉契山</text>
    <text x="438" y="192" fill="#0369a1" font-weight="700">大西洋</text>
    <text x="240" y="244" font-size="10.5" fill="#475569">對照歐洲：阿爾卑斯山東西走向，利西風深入卻阻擋南北氣流</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中地理「柯本氣候分類代碼」與「行星風系季節性移動」，並比較安地斯山垂直氣候帶與澳洲自流井。",
              quickCheck: "[超綱延伸] 為何南北緯 30° 至 40° 的大陸西岸都會出現地中海型氣候（Cs），且南半球澳洲伯斯雨季落在 7 月？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 柯本氣候代碼與行星風系季移機制",
                  content:
                    "高中地理以「柯本氣候分類」代碼精準區分歐洲與世界氣候：溫帶海洋性氣候為 Cfb（全年濕潤、夏溫涼爽），地中海型氣候為 Cs（s 代表夏乾，夏季隨太陽直射點移動，副熱帶高壓移入導致乾燥；冬季高壓南退、西風帶移入帶來降水）。此機制在全球南北緯 30° 至 40° 的大陸西岸普遍重現，例如美國加州、智利中部、南非開普敦與澳洲西南角伯斯——注意南半球 7 月為冬季，故伯斯呈現「7 月多雨、1 月乾燥」！",
                  formula: "柯本代碼：Cfb（溫帶海洋）／Cs（地中海夏乾）／BW（沙漠） ｜ 南半球冬夏月份與北半球相反",
                  svgCaption: "行星風系季節性移動造成南北半球地中海型氣候（Cs）機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="行星風系季移與地中海氣候機制圖">
  <defs>
    <marker id="jhso9-u2-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">行星風帶季移 → 30°–40° 大陸西岸 Cs（地中海型）</text>
  <rect x="26" y="48" width="202" height="174" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="252" y="48" width="202" height="174" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="52" y="96" width="150" height="36" rx="6" fill="#fed7aa" stroke="#ea580c"/>
  <rect x="52" y="146" width="150" height="36" rx="6" fill="#fde68a" stroke="#d97706"/>
  <rect x="278" y="96" width="150" height="36" rx="6" fill="#bae6fd" stroke="#0284c7"/>
  <rect x="278" y="146" width="150" height="36" rx="6" fill="#e0f2fe" stroke="#0369a1"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="127" y="72" font-size="12" font-weight="700" fill="#9a3412">當地夏季（風帶向高緯移）</text>
    <text x="127" y="118" font-weight="700" fill="#c2410c">副熱帶高壓移入 30°–40°</text>
    <text x="127" y="168">氣流下沉 → 炎熱乾燥無雨</text>
    <text x="127" y="206" fill="#92400e">北半球：7月 ｜ 南半球：1月</text>
    <text x="353" y="72" font-size="12" font-weight="700" fill="#075985">當地冬季（風帶向低緯移）</text>
    <text x="353" y="118" font-weight="700" fill="#0369a1">盛行西風移入 30°–40°</text>
    <text x="353" y="168">水氣登陸 → 溫和濕潤多雨</text>
    <text x="353" y="206" fill="#0369a1">北半球：1月 ｜ 南半球：7月</text>
    <text x="240" y="242" font-size="10.5" fill="#475569">分布區：南歐、美國加州、智利中部、南非開普敦、澳洲伯斯</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 安地斯山垂直氣候帶與澳洲大自流盆地",
                  content:
                    "南美洲赤道附近的安地斯山脈海拔極高，氣溫隨高度每上升 1,000 公尺約下降 6°C，因此形成明顯的「垂直氣候帶」：山麓為熱帶雨林與甘蔗、香蕉帶，中海拔溫和涼爽適合種植咖啡與建立大城（如厄瓜多基多、哥倫比亞波哥大），高海拔則為馬鈴薯與羊駝放牧區，山頂終年積雪。澳洲內陸雖乾燥，但東部大分水嶺迎風面降水滲入地下承壓含水層，形成「大自流盆地」，地下水雖略含鹽分不宜農作，卻可供廣大牧羊場牲畜飲用。",
                  formula: "高度每升 1,000 m 降溫約 6°C → 安地斯垂直農業 ｜ 澳洲大分水嶺承壓水 → 大自流盆地牧業",
                  svgCaption: "安地斯山垂直氣候帶與高度遞減率示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="安地斯山垂直氣候帶示意圖">
  <defs>
    <linearGradient id="jhso9-u2-m8" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="35%" stop-color="#cbd5e1"/>
      <stop offset="68%" stop-color="#86efac"/>
      <stop offset="100%" stop-color="#16a34a"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">低緯高地垂直氣候帶（以安地斯山赤道區為例）</text>
  <polygon points="140,48 32,220 248,220" fill="url(#jhso9-u2-m8)" stroke="#475569" stroke-width="1.5"/>
  <line x1="114" y1="90" x2="268" y2="90" stroke="#64748b" stroke-dasharray="4 3"/>
  <line x1="86" y1="134" x2="268" y2="134" stroke="#64748b" stroke-dasharray="4 3"/>
  <line x1="59" y1="178" x2="268" y2="178" stroke="#64748b" stroke-dasharray="4 3"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="276" y="74" font-weight="700" fill="#334155">4500 m 以上：終年積雪寒帶</text>
    <text x="276" y="116" font-weight="700" fill="#475569">3000–4500 m：高山草甸・羊駝馬鈴薯</text>
    <text x="276" y="160" font-weight="700" fill="#15803d">1000–3000 m：四季如春・咖啡與大城</text>
    <text x="276" y="204" font-weight="700" fill="#166534">1000 m 以下：熱帶雨林・香蕉甘蔗</text>
    <text x="240" y="242" text-anchor="middle" fill="#475569">對流層氣溫垂直遞減率：每上升 1,000 公尺約下降 6°C</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "北半球 vs. 南半球氣候圖月份陷阱",
              subtitle: "會考讀氣候圖必先看 7 月氣溫曲線凸向上還是凹向下！",
              headers: ["判讀特徵", "北半球（如義大利羅馬）", "南半球（如澳洲伯斯）"],
              rows: [
                ["氣溫曲線形狀", "7 月最高溫（向上凸出）", "7 月最低溫（向下凹陷）"],
                ["地中海型雨季", "1 月冬季多雨、7 月乾燥", "7 月冬季多雨、1 月乾燥"],
                ["熱帶莽原雨季", "7 月夏季多雨", "1 月夏季多雨"]
              ],
              tip: "看到氣候圖「7 月氣溫最低＋7 月雨量最多」，不要誤判成夏雨型——那是南半球冬季多雨的地中海型氣候！"
            },
            {
              title: "歐洲山脈東西向 vs. 美洲山脈南北向的氣候差異",
              subtitle: "山脈走向決定西風水氣能深入內陸多遠",
              headers: ["比較項目", "歐洲（阿爾卑斯山）", "北美洲（洛磯山脈）"],
              rows: [
                ["主要山脈走向", "東西走向", "南北走向（緊鄰西岸）"],
                ["對西風水氣影響", "利於大西洋西風深入歐洲內陸", "阻擋太平洋西風，背風側乾燥"],
                ["對南北氣流影響", "阻擋部分極地冷氣流南下南歐", "中央平原暢通，寒流與暖氣流直驅"]
              ],
              tip: "歐洲溫帶海洋性氣候分布比北美寬廣許多，關鍵就是「阿爾卑斯山東西向、洛磯山脈南北向」。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u2-q1",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "西亞伊朗等乾燥地區的先民，為了將高山融雪安全引導至山麓綠洲灌溉，特別開鑿了地下暗渠與直通地面的豎井。這種傳統水利設施最主要的設計目的為何？",
              options: [
                { label: "A", text: "利用地下水壓發電供應工業用電" },
                { label: "B", text: "減少水源在烈日與乾熱風下大量蒸發" },
                { label: "C", text: "防止冬季暴雪凍結地表運河" },
                { label: "D", text: "將海水引入內陸進行天然淡化" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題幹所述水利設施為西亞（及中國新疆）常見的「坎兒井」。",
                  "當地屬乾燥氣候，蒸發量遠大於降水量，將雪水導入地下暗渠可大幅降低日照與乾風造成的水分蒸發。"
                ],
                conceptBasis: "坎兒井利用重力將高山融雪經地下暗渠引入綠洲，核心目的為減少蒸發。",
                formula: "坎兒井 ＝ 高山融雪 ＋ 地下暗渠（減少蒸發）",
                optionAnalysis: {
                  A: "傳統坎兒井用於灌溉與生活用水，非水力發電。",
                  B: "正確！地下引水能有效避開烈日蒸發。",
                  C: "西亞低地冬季並不以暴雪冰封為主。",
                  D: "坎兒井引的是高山融雪淡水，非海水。"
                }
              }
            },
            {
              id: "jh9-1-u2-q2",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "荷蘭、英國與丹麥等西歐國家酪農業高度發達，鮮奶與起司出口量居全球前列。這與當地哪一種氣候條件最為密切相關？",
              options: [
                { label: "A", text: "高溫多雨、終年如夏的熱帶雨林氣候" },
                { label: "B", text: "夏乾冬雨、日照充足的地中海型氣候" },
                { label: "C", text: "終年有雨、冬暖夏涼的溫帶海洋性氣候" },
                { label: "D", text: "冬長嚴寒、年溫差極大的副極地氣候" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "西歐受西風與北大西洋暖流影響，形成溫帶海洋性氣候，終年陰濕多雨、日照偏少且年溫差小。",
                  "此氣候不利小麥成熟，卻極適合多汁牧草生長，進而孕育發達的酪農業。"
                ],
                conceptBasis: "溫帶海洋性氣候終年濕涼，利於多汁牧草生長與酪農業發展。",
                formula: "西風＋暖流 → 溫帶海洋性氣候 → 多汁牧草 → 酪農業",
                optionAnalysis: {
                  A: "西歐位於中緯度，並非熱帶雨林氣候。",
                  B: "地中海型氣候分布於南歐，以橄欖與葡萄著稱。",
                  C: "正確！終年濕潤溫涼最適合牧草與乳牛飼養。",
                  D: "副極地氣候位於北歐高緯與西伯利亞，以針葉林為主。"
                }
              }
            },
            {
              id: "jh9-1-u2-q3",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "歐洲聯盟（EU）推動區域經濟整合後，許多跨國企業在法、德、荷、比等國間運送貨品與調度員工的成本大幅下降。這主要是受惠於歐盟的哪些措施？",
              options: [
                { label: "A", text: "單一市場零關稅、歐元區單一貨幣與申根協定" },
                { label: "B", text: "全面廢除各國政府並改由單一聯邦總統直選" },
                { label: "C", text: "禁止所有非歐洲國家商品進入大西洋港口" },
                { label: "D", text: "強制全體歐洲國家改以英語作為唯一官方語言" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "歐盟透過單一市場取消區內關稅、歐元降低跨國匯兌風險，並以申根協定便利人員自由通行。",
                  "這些制度大幅降低了法、德、荷、比等國間的貿易與人力流動成本。"
                ],
                conceptBasis: "歐盟核心整合機制：單一市場、單一貨幣（歐元區）、人員自由流動（申根區）。",
                formula: "歐盟整合 ＝ 零關稅 ＋ 歐元減匯差 ＋ 申根免邊檢",
                optionAnalysis: {
                  A: "正確！三大整合機制直接降低跨國企業營運成本。",
                  B: "歐盟成員國仍保有各自國家主權與政府，非單一聯邦。",
                  C: "歐盟與全球保持密切貿易，並未禁止外貨進入。",
                  D: "歐盟尊重多元語言，有二十餘種官方語言。"
                }
              }
            },
            {
              id: "jh9-1-u2-q4",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "冬季時，北美洲的芝加哥甚至美國南部德州偶爾會遭遇極端酷寒與暴風雪，但同緯度的歐洲義大利卻仍相當溫暖。造成這項差異最關鍵的地理因素為何？",
              options: [
                { label: "A", text: "北美洲沒有暖流經過，而義大利全年受赤道氣流籠罩" },
                { label: "B", text: "北美中央大平原南北暢通，冷空氣易直驅南下；歐洲阿爾卑斯山東西走向阻隔寒流" },
                { label: "C", text: "北美洲全境海拔皆高於三千公尺，氣溫垂直遞減劇烈" },
                { label: "D", text: "義大利位於南半球，與北美洲的冬夏季節完全相反" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "北美洲山脈呈南北走向，中央大平原由北極一路貫通至墨西哥灣，冬季極地冷高壓氣流毫無阻擋即可長驅南下。",
                  "歐洲阿爾卑斯山呈東西走向，加上地中海海水調節，大幅減緩極地冷空氣對南歐的影響。"
                ],
                conceptBasis: "山脈走向決定冷暖氣團的移動通道。",
                formula: "北美南北縱列（冷空氣直驅）vs. 歐洲東西走向（阻擋寒流）",
                optionAnalysis: {
                  A: "北美東岸有墨西哥灣流（暖流），且義大利位於中緯度非赤道。",
                  B: "正確！地形走向差異是兩地冬季寒害懸殊的主因。",
                  C: "北美中央大平原地勢低平，並非高海拔高原。",
                  D: "義大利與北美洲皆位於北半球。"
                }
              }
            },
            {
              id: "jh9-1-u2-q5",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・柯本氣候與南半球判讀",
              stem: "[超綱延伸] 某港口城市氣候資料顯示：1 月均溫 24°C、雨量 10 mm；7 月均溫 13°C、雨量 180 mm。依據柯本氣候分類與行星風系季移原理，此城市最可能位於下列何處？",
              options: [
                { label: "A", text: "北半球地中海沿岸（如義大利羅馬）" },
                { label: "B", text: "南半球緯度 30°–40° 大陸西岸（如澳洲伯斯）" },
                { label: "C", text: "北半球溫帶大陸東岸（如美國紐約）" },
                { label: "D", text: "赤道附近低地（如巴西馬瑙斯）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先判南北半球：7 月氣溫 13°C 低於 1 月 24°C，確定為「南半球」。",
                  "再判雨季：該地最冷月（7 月冬季）多雨（180 mm）、最熱月（1 月夏季）乾燥（10 mm），為標準「夏乾冬雨」的地中海型氣候（Cs），位於南緯 30°–40° 大陸西岸如澳洲伯斯。"
                ],
                conceptBasis: "7 月低溫表南半球；冬季受西風移入多雨、夏季受副高移入乾燥為 Cs 氣候。",
                formula: "7 月低溫（南半球）＋ 7 月多雨（冬雨）＝ 南半球 Cs（澳洲伯斯）",
                optionAnalysis: {
                  A: "羅馬位於北半球，7 月應為最高溫且乾燥。",
                  B: "正確！澳洲伯斯為南半球典型地中海型氣候。",
                  C: "紐約為北半球溫帶大陸性氣候，全年有雨且夏雨略多。",
                  D: "赤道熱帶雨林終年高溫（約 26°C）且全年多雨。"
                }
              }
            },
            {
              id: "jh9-1-u2-q6",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・安地斯垂直氣候帶",
              stem: "[超綱延伸] 厄瓜多首都基多緊鄰赤道，卻四季如春、年均溫僅約 14°C，且成為當地人口最集中的精華區。若海平面氣溫為 31°C，依對流層平均氣溫垂直遞減率（每升高 1,000 公尺降 6°C）估算，基多海拔最接近下列何者？",
              options: [
                { label: "A", text: "約 500 公尺" },
                { label: "B", text: "約 1,200 公尺" },
                { label: "C", text: "約 2,850 公尺" },
                { label: "D", text: "約 5,500 公尺" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "海平面與基多的溫差 ΔT ＝ 31 − 14 ＝ 17°C。",
                  "依每上升 1,000 公尺降溫 6°C 估算，海拔高度 ＝ (17 ÷ 6) × 1,000 ≈ 2,833 公尺，最接近 2,850 公尺（基多實際海拔約 2,850 公尺）。"
                ],
                conceptBasis: "低緯度高地因氣溫垂直遞減，於中海拔（2,000–3,000 m）形成宜居的溫和氣候帶。",
                formula: "H ＝ (31 − 14) ÷ 6 × 1000 ≈ 2,833 m",
                optionAnalysis: {
                  A: "500 公尺僅降溫約 3°C，氣溫仍高達 28°C。",
                  B: "1,200 公尺降溫約 7.2°C，氣溫約 23.8°C。",
                  C: "正確！約 2,850 公尺降溫約 17°C，符合四季如春的 14°C。",
                  D: "5,500 公尺降溫約 33°C，氣溫低於 0°C 為積雪冰原帶。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: jh9-1-u3 (Ch3 公民) ==================== */
        {
          id: "jh9-1-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中社會",
          track: "公民",
          code: "Ch3",
          title: "資源稀少、機會成本、供需均衡與市場競爭",
          subtitle: "選擇與機會成本計算、需求與供給法則、均衡價量與短缺過剩、市場型態與消保法",
          examTags: ["資源稀少", "機會成本", "需求與供給", "均衡價量", "獨占與寡占", "消費者保護"],
          summary:
            "本單元建立現代經濟學的核心思維：從人類慾望無窮與資源有限的「稀少性」出發，學會精確計算選擇背後的外顯與隱藏「機會成本」；進而以供需曲線判讀價格機能如何引導市場達成均衡、消除短缺與過剩；最後認識完全競爭、寡占與獨占等市場型態、公平交易法與消費者保護法，並銜接高中經濟學的消費者剩餘與無謂損失（DWL）。",
          seniorBridge: {
            title: "銜接高中公民經濟：彈性、消費者剩餘、價格管制與無謂損失（DWL）",
            desc: "將國中供需交點與短缺過剩概念，銜接至高中公民對需求價格彈性、價格上限／下限造成的無謂損失（DWL）與外部性市場失靈之分析。",
            href: "../../civics/index.html"
          },
          lessons: {
            basic: {
              focus: "理解資源稀少性與選擇的必然性，掌握「機會成本＝所放棄選項中價值最高者」及外顯＋隱藏成本的完整計算。",
              quickCheck: "小華花 200 元看一場 2 小時的電影，若這 2 小時去打工可賺 400 元、去補習估計收穫 300 元，則看電影的總機會成本是多少元？",
              keyPoints: [
                {
                  heading: "資源稀少性、選擇與機會成本計算",
                  content:
                    "「資源稀少性」指資源有限而人類慾望無窮，因此每個人與政府都必須做出「選擇」。做選擇時，所放棄的眾多替代方案中「價值最高的那一項」，就是該選擇的「機會成本」（不是所有放棄方案的總和！）。計算總機會成本時，須同時計入「外顯成本（實際支出的金錢）」與「隱藏成本（放棄的最高潛在收益，如打工薪資）」。",
                  formula: "總機會成本 ＝ 外顯成本（實際支出）＋ 隱藏成本（放棄之最高收益）",
                  svgCaption: "決策選擇與外顯成本、隱藏成本之機會成本拆解圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="機會成本拆解示意圖">
  <defs>
    <marker id="jhso9-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">機會成本 ＝ 外顯支出 ＋ 放棄方案中最高價值</text>
  <rect x="26" y="48" width="140" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="26" y="142" width="140" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="218" y="88" width="236" height="84" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="166" y1="84" x2="216" y2="118" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u3-m1)"/>
  <line x1="166" y1="178" x2="216" y2="144" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u3-m1)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle" fill="#1e293b">
    <text x="96" y="72" font-weight="700" fill="#1d4ed8">外顯成本</text>
    <text x="96" y="94">實際支付的錢</text>
    <text x="96" y="112" fill="#475569">例：門票 200 元</text>
    <text x="96" y="166" font-weight="700" fill="#92400e">隱藏成本</text>
    <text x="96" y="188">放棄最高收益</text>
    <text x="96" y="206" fill="#475569">例：打工 400 元</text>
    <text x="336" y="112" font-size="12" font-weight="700" fill="#991b1b">總機會成本 ＝ 600 元</text>
    <text x="336" y="136">僅計入「價值最高」的放棄選項</text>
    <text x="336" y="158" fill="#7f1d1d">絕非將所有放棄選項全部相加！</text>
    <text x="240" y="240" font-size="10.5" fill="#475569">比較法：若某選擇的總效益 ＞ 總機會成本，即屬理性選擇</text>
  </g>
</svg>`
                },
                {
                  heading: "需求法則、供給法則與市場均衡",
                  content:
                    "在其他條件不變下，「需求法則」指出商品價格越高、消費者願意且能夠購買的數量越少（價格與需求量反向變動，需求線 D 向右下傾斜）；「供給法則」指出商品價格越高、生產者願意且能夠提供的數量越多（價格與供給量同向變動，供給線 S 向右上傾斜）。兩線交點即為「市場均衡（Pₑ, Qₑ）」：當市價高於均衡價時出現「供過於求（過剩）」，價格下跌；當市價低於均衡價時出現「供不應求（短缺）」，價格上漲，這套自動調節機制稱為「價格機能（看不見的手）」。",
                  formula: "需求線 D（右下斜）∩ 供給線 S（右上斜）＝ 均衡點 E（Pₑ, Qₑ）",
                  svgCaption: "市場需求曲線 D、供給曲線 S、均衡點及過剩與短缺示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="供需曲線與均衡價量示意圖">
  <defs>
    <marker id="jhso9-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">市場供需均衡、超額供給（過剩）與超額需求（短缺）</text>
  <line x1="68" y1="216" x2="310" y2="216" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u3-m2)"/>
  <line x1="68" y1="216" x2="68" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u3-m2)"/>
  <line x1="92" y1="68" x2="278" y2="196" stroke="#2563eb" stroke-width="2.8"/>
  <line x1="92" y1="196" x2="278" y2="68" stroke="#16a34a" stroke-width="2.8"/>
  <line x1="68" y1="132" x2="185" y2="132" stroke="#64748b" stroke-dasharray="4 3"/>
  <line x1="185" y1="132" x2="185" y2="216" stroke="#64748b" stroke-dasharray="4 3"/>
  <line x1="132" y1="96" x2="238" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="3 2"/>
  <line x1="132" y1="168" x2="238" y2="168" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>
  <circle cx="185" cy="132" r="5" fill="#0f172a"/>
  <rect x="318" y="64" width="140" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="54" y="54" text-anchor="end" font-weight="700">P</text>
    <text x="316" y="220" font-weight="700">Q</text>
    <text x="284" y="198" font-weight="700" fill="#1d4ed8">D</text>
    <text x="284" y="72" font-weight="700" fill="#15803d">S</text>
    <text x="58" y="136" text-anchor="end" font-weight="700">Pₑ</text>
    <text x="185" y="232" text-anchor="middle" font-weight="700">Qₑ</text>
    <text x="185" y="88" text-anchor="middle" font-weight="700" fill="#dc2626">過剩（S ＞ D）</text>
    <text x="185" y="184" text-anchor="middle" font-weight="700" fill="#b45309">短缺（D ＞ S）</text>
    <text x="388" y="88" text-anchor="middle" font-weight="700" fill="#0f172a">價格機能調節</text>
    <text x="330" y="114" fill="#dc2626">・P ＞ Pₑ：過剩</text>
    <text x="336" y="132" fill="#475569">→ 降價出清</text>
    <text x="330" y="158" fill="#b45309">・P ＜ Pₑ：短缺</text>
    <text x="336" y="176" fill="#475569">→ 漲價搶購</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "區分「需求量變動（沿線移動）」與「需求變動（整線平移）」，並比較完全競爭、寡占、獨占與消保法權益。",
              quickCheck: "颱風重創高麗菜產地導致菜價大漲，在供需圖上應表現為哪一條線往哪個方向移動？",
              keyPoints: [
                {
                  heading: "供需曲線平移與均衡價量變動判讀",
                  content:
                    "當「商品自身價格」改變時，只會沿著原本的需求線或供給線上下移動（需求量／供給量變動）；但當「價格以外因素」改變時，整條曲線會左右平移：如所得增加、流行熱潮、替代品漲價會使「需求增加（D 右移）」→ 均衡價 Pₑ 漲、量 Qₑ 增；若原物料漲價、天災減產會使「供給減少（S 左移）」→ 均衡價 Pₑ 漲、量 Qₑ 減；技術進步與豐收則使「供給增加（S 右移）」→ 價跌量增。",
                  formula: "D 右移 → P↑ Q↑ ｜ D 左移 → P↓ Q↓ ｜ S 右移 → P↓ Q↑ ｜ S 左移 → P↑ Q↓",
                  svgCaption: "需求右移與供給左移對市場均衡價格與交易量的影響對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="供需曲線平移影響均衡價量圖">
  <defs>
    <marker id="jhso9-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">外生因素改變：曲線平移如何改寫均衡（Pₑ, Qₑ）</text>
  <rect x="20" y="46" width="212" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <rect x="248" y="46" width="212" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="48" y1="196" x2="212" y2="196" stroke="#334155" stroke-width="1.5"/>
  <line x1="48" y1="196" x2="48" y2="74" stroke="#334155" stroke-width="1.5"/>
  <line x1="68" y1="184" x2="190" y2="86" stroke="#16a34a" stroke-width="2"/>
  <line x1="68" y1="98" x2="156" y2="184" stroke="#93c5fd" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="104" y1="88" x2="192" y2="174" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="112" y1="138" x2="144" y2="138" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u3-m3)"/>
  <line x1="276" y1="196" x2="440" y2="196" stroke="#334155" stroke-width="1.5"/>
  <line x1="276" y1="196" x2="276" y2="74" stroke="#334155" stroke-width="1.5"/>
  <line x1="296" y1="88" x2="418" y2="184" stroke="#2563eb" stroke-width="2"/>
  <line x1="320" y1="184" x2="424" y2="96" stroke="#86efac" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="286" y1="168" x2="390" y2="80" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="366" y1="136" x2="334" y2="136" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u3-m3)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="126" y="66" font-size="11.5" font-weight="700" fill="#1d4ed8">需求增加（D → D₂ 右移）</text>
    <text x="126" y="218" font-weight="700" fill="#dc2626">結果：價格 P↑、交易量 Q↑</text>
    <text x="354" y="66" font-size="11.5" font-weight="700" fill="#15803d">供給減少（S → S₂ 左移）</text>
    <text x="354" y="218" font-weight="700" fill="#dc2626">結果：價格 P↑、交易量 Q↓</text>
  </g>
</svg>`
                },
                {
                  heading: "市場競爭型態、公平交易法與消費者保護",
                  content:
                    "依廠商數目與進出門檻，市場可分為：完全競爭（廠商極多、商品同質、無定價權，如傳統蔬果批發）、獨占性競爭（廠商多但具品牌差異，如手搖飲店）、寡占（少數大廠主導、常採非價格競爭，如電信業、油品業）與獨占（單一廠商掌控，如自來水、台電）。為防廠商聯合哄抬價格或壟斷，政府制定《公平交易法》禁止不法「聯合行為（卡特爾）」；並以《消費者保護法》保障網購七日猶豫期（無條件解約權，但生鮮易腐、客製化等合理例外不適用）。",
                  formula: "競爭程度：完全競爭 ＞ 獨占性競爭 ＞ 寡占 ＞ 獨占 ｜ 公平法禁聯合哄抬・消保法護七日鑑賞",
                  svgCaption: "四種市場競爭型態光譜與政府管制法規對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四種市場競爭型態光譜圖">
  <defs>
    <linearGradient id="jhso9-u3-m4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#16a34a"/>
      <stop offset="50%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">市場競爭型態光譜（競爭度由強至弱）</text>
  <rect x="30" y="44" width="420" height="12" rx="6" fill="url(#jhso9-u3-m4)"/>
  <rect x="24" y="76" width="102" height="122" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <rect x="134" y="76" width="102" height="122" rx="6" fill="#fef9c3" stroke="#ca8a04"/>
  <rect x="244" y="76" width="102" height="122" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <rect x="354" y="76" width="102" height="122" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="75" y="98" font-weight="700" fill="#166534">完全競爭</text>
    <text x="75" y="122">廠商極多</text>
    <text x="75" y="142">商品無差異</text>
    <text x="75" y="162">價格接受者</text>
    <text x="75" y="182" fill="#475569">例：批發農產</text>
    <text x="185" y="98" font-weight="700" fill="#854d0e">獨占性競爭</text>
    <text x="185" y="122">廠商眾多</text>
    <text x="185" y="142">品牌有差異</text>
    <text x="185" y="162">微弱定價力</text>
    <text x="185" y="182" fill="#475569">例：手搖餐飲</text>
    <text x="295" y="98" font-weight="700" fill="#9a3412">寡占市場</text>
    <text x="295" y="122">少數大廠</text>
    <text x="295" y="142">互相牽制</text>
    <text x="295" y="162">易生聯合行為</text>
    <text x="295" y="182" fill="#475569">例：電信航空</text>
    <text x="405" y="98" font-weight="700" fill="#991b1b">獨占市場</text>
    <text x="405" y="122">單一廠商</text>
    <text x="405" y="142">無相近替代</text>
    <text x="405" y="162">高進入障礙</text>
    <text x="405" y="182" fill="#475569">例：台水台電</text>
    <text x="240" y="226" font-weight="700" fill="#0f172a">政府介入：《公平交易法》防不當聯合與獨占 ｜ 《消保法》護網購七日猶豫期</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中經濟學「消費者剩餘／生產者剩餘」與「價格上限管制導致短缺與無謂損失（DWL）」。",
              quickCheck: "[超綱延伸] 政府為了照顧租屋族設定低於市場均衡租金的「租金上限」，為何反而可能造成房源短缺與無謂損失？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 消費者剩餘（CS）、生產者剩餘（PS）與社會總剩餘",
                  content:
                    "在自由競爭市場均衡點（Pₑ, Qₑ）時，消費者「願意支付的最高價格」減去「實際支付的均衡價格」所累積的三角形面積，稱為「消費者剩餘（CS）」；生產者「實際收到的均衡價格」減去「最低願售價格（邊際成本）」所累積的三角形面積，稱為「生產者剩餘（PS）」。兩者加總即為「社會總剩餘（CS ＋ PS）」，在完全競爭且無外部性的均衡狀態下，社會總剩餘達到最大（資源配置最有效率）。",
                  formula: "消費者剩餘 CS ＝ 願付價 − 實付價 ｜ 生產者剩餘 PS ＝ 實收價 − 成本 ｜ 總剩餘 ＝ CS ＋ PS",
                  svgCaption: "市場均衡時的消費者剩餘（CS）與生產者剩餘（PS）面積圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="消費者剩餘與生產者剩餘圖">
  <defs>
    <marker id="jhso9-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">市場均衡下的消費者剩餘（CS）與生產者剩餘（PS）</text>
  <polygon points="74,64 196,136 74,136" fill="#bfdbfe" opacity="0.85"/>
  <polygon points="74,208 196,136 74,136" fill="#bbf7d0" opacity="0.85"/>
  <line x1="74" y1="216" x2="296" y2="216" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u3-m5)"/>
  <line x1="74" y1="216" x2="74" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u3-m5)"/>
  <line x1="74" y1="64" x2="274" y2="182" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="74" y1="208" x2="274" y2="90" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="74" y1="136" x2="196" y2="136" stroke="#475569" stroke-dasharray="4 3"/>
  <line x1="196" y1="136" x2="196" y2="216" stroke="#475569" stroke-dasharray="4 3"/>
  <circle cx="196" cy="136" r="4.5" fill="#0f172a"/>
  <rect x="308" y="66" width="150" height="134" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="116" y="118" text-anchor="middle" font-weight="700" fill="#1d4ed8">CS</text>
    <text x="116" y="164" text-anchor="middle" font-weight="700" fill="#15803d">PS</text>
    <text x="64" y="140" text-anchor="end" font-weight="700">Pₑ</text>
    <text x="196" y="232" text-anchor="middle" font-weight="700">Qₑ</text>
    <text x="278" y="186" font-weight="700" fill="#1d4ed8">D</text>
    <text x="278" y="92" font-weight="700" fill="#15803d">S</text>
    <text x="383" y="90" text-anchor="middle" font-weight="700" fill="#0f172a">剩餘面積公式</text>
    <text x="320" y="116" fill="#1d4ed8">・CS ＝ ½ × Qₑ × ΔP上</text>
    <text x="320" y="142" fill="#15803d">・PS ＝ ½ × Qₑ × ΔP下</text>
    <text x="320" y="168" fill="#475569">・均衡時總剩餘最大</text>
    <text x="320" y="188" fill="#475569">・代表資源配置效率</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 有效的價格上限與無謂損失（DWL）",
                  content:
                    "當政府設定「低於均衡價格」的有效價格上限（如壓低房租或油價上限），市場實際價格無法漲回 Pₑ，導致需求量 Qd 大於供給量 Qs 而出現「超額需求（短缺）」，實際成交量被迫縮水至較小的供給量 Qs。結果原本雙方都願成交的（Qₑ − Qs）區間交易消失，在圖形上形成一塊無人獲得的淨福利減損三角形，稱為「無謂損失（Deadweight Loss, DWL）」，並常衍生排隊搶購與黑市交易。",
                  formula: "有效價格上限（P上限 ＜ Pₑ）→ 短缺（Qd − Qs）＋ 交易量縮減 ＋ 無謂損失（DWL）",
                  svgCaption: "有效價格上限造成短缺與無謂損失（DWL）三角形示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="價格上限與無謂損失DWL示意圖">
  <defs>
    <marker id="jhso9-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">有效價格上限（P上限 ＜ Pₑ）：短缺與無謂損失（DWL）</text>
  <polygon points="146,106 196,136 146,166" fill="#fca5a5" stroke="#dc2626" stroke-width="1.2"/>
  <line x1="74" y1="216" x2="296" y2="216" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u3-m6)"/>
  <line x1="74" y1="216" x2="74" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u3-m6)"/>
  <line x1="74" y1="64" x2="274" y2="182" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="74" y1="208" x2="274" y2="90" stroke="#16a34a" stroke-width="2.5"/>
  <line x1="74" y1="166" x2="280" y2="166" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="146" y1="106" x2="146" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="246" y1="166" x2="246" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>
  <rect x="308" y="64" width="150" height="140" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="64" y="170" text-anchor="end" font-weight="700" fill="#dc2626">P上限</text>
    <text x="146" y="232" text-anchor="middle" font-weight="700">Qs</text>
    <text x="246" y="232" text-anchor="middle" font-weight="700">Qd</text>
    <text x="164" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">DWL</text>
    <text x="383" y="88" text-anchor="middle" font-weight="700" fill="#991b1b">管制後果分析</text>
    <text x="318" y="114">・有效條件：P上限 ＜ Pₑ</text>
    <text x="318" y="138">・短缺量 ＝ Qd − Qs</text>
    <text x="318" y="162">・實際成交量跌至 Qs</text>
    <text x="318" y="186" fill="#dc2626">・社會損失 DWL 面積</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「需求量變動」vs.「需求變動」別再搞混！",
              subtitle: "會考經濟圖形題最常考的兩字之差",
              headers: ["比較項目", "需求量變動", "需求變動"],
              rows: [
                ["變動原因", "「該商品自身價格」改變", "「價格以外」因素（所得、偏好、替代品價）"],
                ["圖形表現", "在同一條需求線上「點對點移動」", "整條需求曲線「向右或向左平移」"],
                ["舉例", "珍珠奶茶特價降 10 元買氣增加", "醫師宣稱珍奶有益健康引發搶購"]
              ],
              tip: "口訣：「本身價格變→沿線走（量變動）；其他條件變→整線移（需求／供給變動）」。"
            },
            {
              title: "機會成本不是「全部放棄的總和」！",
              subtitle: "計算選擇題務必抓出「唯一最高」的放棄選項",
              headers: ["常見錯誤想法", "正確經濟學定義"],
              rows: [
                ["把沒選的 A、B、C 三項收益全部加總", "只取放棄選項中「價值最高的那一項」"],
                ["只算花掉的現金（外顯成本），漏算時間價值", "總機會成本 ＝ 外顯成本 ＋ 隱藏成本"],
                ["已花掉且無法回收的沉沒成本也算入未來決策", "沉沒成本不應影響未來的理性邊際決策"]
              ],
              tip: "算機會成本三步驟：①列出所有選項 ②抓出外顯支出 ③加上放棄選項中最高的一項收益！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u3-q1",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "小美週末有 3 小時空檔，她有三個選擇：去咖啡廳打工可賺 600 元、在家寫外包稿件可賺 450 元，或花 250 元門票去看畫展。若小美最後決定去看畫展，她看畫展的「總機會成本」是多少元？",
              options: [
                { label: "A", text: "250 元" },
                { label: "B", text: "600 元" },
                { label: "C", text: "850 元" },
                { label: "D", text: "1,300 元" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "看畫展的外顯成本為實際支付的門票 250 元。",
                  "放棄的替代方案有打工 600 元與寫稿 450 元，取最高價值 600 元作為隱藏成本。",
                  "總機會成本 ＝ 外顯成本 250 ＋ 隱藏成本 600 ＝ 850 元。"
                ],
                conceptBasis: "總機會成本 ＝ 外顯支出 ＋ 放棄方案中最高價值（非全部放棄方案加總）。",
                formula: "250 ＋ max(600, 450) ＝ 850 元",
                optionAnalysis: {
                  A: "僅計入外顯門票 250 元，漏計隱藏成本。",
                  B: "僅計入放棄打工的 600 元，漏計外顯門票費。",
                  C: "正確！250 ＋ 600 ＝ 850 元。",
                  D: "誤將所有放棄方案（600 ＋ 450）與門票 250 全部相加。"
                }
              }
            },
            {
              id: "jh9-1-u3-q2",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "某款熱門球鞋定價 3,000 元上市當天，門市湧入 500 位排隊民眾想買，但該店僅進貨 120 雙，結果球鞋瞬間秒殺且網路轉賣價飆升至 4,800 元。關於此現象的經濟學解讀，下列何者正確？",
              options: [
                { label: "A", text: "3,000 元高於市場均衡價格，導致球鞋供過於求" },
                { label: "B", text: "3,000 元低於市場均衡價格，出現超額需求（短缺）並推升價格" },
                { label: "C", text: "球鞋定價完全符合均衡價格，沒有任何短缺問題" },
                { label: "D", text: "網路轉賣價上漲違反了供給法則" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "在 3,000 元時需求量 500 雙大於供給量 120 雙，形成 380 雙的超額需求（短缺）。",
                  "短缺代表原價低於均衡價，市場價格機能會促使價格上漲（反映在網路轉賣價升至 4,800 元）。"
                ],
                conceptBasis: "市價低於均衡價時，需求量 ＞ 供給量，形成短缺並推動價格上漲。",
                formula: "Qd(500) ＞ Qs(120) ⇒ 短缺 380 雙 ⇒ 價格上漲",
                optionAnalysis: {
                  A: "供過於求（過剩）是供給量 ＞ 需求量，與題意相反。",
                  B: "正確！低於均衡價造成短缺，價格機能驅動價格上漲。",
                  C: "均衡時需求量應等於供給量，不會出現買不到的短缺。",
                  D: "價格上漲吸引更多賣家釋出球鞋，正符合供給法則。"
                }
              }
            },
            {
              id: "jh9-1-u3-q3",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "今年夏季氣候異常乾旱，導致主要咖啡豆產國巴西嚴重減產。在其他條件不變下，此事件將如何影響全球咖啡豆市場的供需曲線與均衡價量？",
              options: [
                { label: "A", text: "需求曲線右移，均衡價格上漲、均衡交易量增加" },
                { label: "B", text: "供給曲線右移，均衡價格下跌、均衡交易量增加" },
                { label: "C", text: "供給曲線左移，均衡價格上漲、均衡交易量減少" },
                { label: "D", text: "需求曲線左移，均衡價格下跌、均衡交易量減少" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "乾旱造成產地減產，屬於影響「生產供給」的外生衝擊，使咖啡豆供給減少，供給曲線 S 向左平移。",
                  "供給線左移與原需求線交於新均衡點，結果均衡價格上升（P↑）、均衡交易量減少（Q↓）。"
                ],
                conceptBasis: "天災減產屬於非價格供給因素惡化 → 供給曲線左移 → 價漲量縮。",
                formula: "乾旱減產 → S 左移 → Pₑ↑、Qₑ↓",
                optionAnalysis: {
                  A: "乾旱影響的是供給端而非消費者需求端。",
                  B: "供給曲線右移代表豐收增產，與減產相反。",
                  C: "正確！供給減少（S 左移）造成價漲量縮。",
                  D: "需求線左移會導致價格下跌，不符合減產漲價事實。"
                }
              }
            },
            {
              id: "jh9-1-u3-q4",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "國內市占率合計超過九成的三家大型電信業者，私下召開秘密會議約定同步調漲 5G 資費並取消低價方案。主管機關查獲後可依哪一部法律對業者開罰？這種市場屬於哪種型態？",
              options: [
                { label: "A", text: "《公平交易法》；寡占市場的違法聯合行為" },
                { label: "B", text: "《消費者保護法》；完全競爭市場的正常調價" },
                { label: "C", text: "《勞動基準法》；獨占市場的自然定價" },
                { label: "D", text: "《智慧財產權法》；獨占性競爭的品牌行銷" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "少數三家業者掌握超過九成市占率，屬於典型的「寡占市場」。",
                  "三家業者私下合意同步漲價，構成《公平交易法》明文禁止的「聯合行為（卡特爾）」，公平交易委員會可依法重罰。"
                ],
                conceptBasis: "少數大廠主導為寡占市場；私下合意漲價屬《公平交易法》禁止的聯合行為。",
                formula: "少數大廠（寡占）＋ 私下同步漲價（聯合行為）→ 違反《公平交易法》",
                optionAnalysis: {
                  A: "正確！公平會依《公平交易法》處罰寡占業者聯合漲價。",
                  B: "三家掌握九成非完全競爭，且私下約定漲價違反公平法。",
                  C: "《勞動基準法》規範勞資關係，非市場競爭秩序。",
                  D: "與智慧財產權無關。"
                }
              }
            },
            {
              id: "jh9-1-u3-q5",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・消費者剩餘計算",
              stem: "[超綱延伸] 某款限量公仔的市場需求線為直線，當價格為 1,000 元時需求量為 0，市場自由均衡價格為 400 元、均衡交易量為 60 個。請問在市場均衡狀態下，所有買家的「消費者剩餘（CS）」總和是多少元？",
              options: [
                { label: "A", text: "12,000 元" },
                { label: "B", text: "18,000 元" },
                { label: "C", text: "24,000 元" },
                { label: "D", text: "36,000 元" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "消費者剩餘（CS）等於需求線下方、均衡價格線上方所圍成的直角三角形面積。",
                  "三角形高 ＝ 最高願付價 1,000 − 均衡價 400 ＝ 600 元；底 ＝ 均衡交易量 60 個。",
                  "CS ＝ ½ × 60 × 600 ＝ 18,000 元。"
                ],
                conceptBasis: "線性需求曲線下的消費者剩餘面積 ＝ ½ × Qₑ × (P最大 − Pₑ)。",
                formula: "CS ＝ ½ × 60 × (1000 − 400) ＝ 18,000 元",
                optionAnalysis: {
                  A: "誤用均衡價 400 元乘以 60 再乘 ½，算成 12,000 元。",
                  B: "正確！½ × 60 × 600 ＝ 18,000 元。",
                  C: "此為消費者實際總支出（400 × 60 ＝ 24,000 元），非剩餘。",
                  D: "忘記乘以 ½，誤算成矩形面積 36,000 元。"
                }
              }
            },
            {
              id: "jh9-1-u3-q6",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・價格上限與無謂損失",
              stem: "[超綱延伸] 某城市小套房的市場均衡月租為 12,000 元、均衡成交量為 1,000 間。市政府為減輕青年負擔，立法規定月租上限不得超過 9,000 元，結果房東願出租量降至 700 間，但想租屋者增至 1,400 人。此政策在經濟學上會造成哪項直接後果？",
              options: [
                { label: "A", text: "市場出現 700 間房源過剩，房租將自動跌破 9,000 元" },
                { label: "B", text: "市場出現 700 間房源短缺，實際成交量減至 700 間並產生無謂損失（DWL）" },
                { label: "C", text: "實際成交量增加至 1,400 間，社會總剩餘達到最大" },
                { label: "D", text: "因上限低於均衡價，屬於無效管制，市場不受影響" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "租金上限 9,000 元低於均衡月租 12,000 元，屬於「有效價格上限」。",
                  "在 9,000 元下，需求量 1,400 間 ＞ 供給量 700 間，短缺量 ＝ 1,400 − 700 ＝ 700 間；實際成交量受限於較小的供給量 700 間。",
                  "原可成交的 300 間交易被迫消失，造成社會總剩餘減少即「無謂損失（DWL）」。"
                ],
                conceptBasis: "有效價格上限（P上限 ＜ Pₑ）會造成短缺、成交量縮減與無謂損失（DWL）。",
                formula: "短缺量 ＝ 1,400 − 700 ＝ 700 間；成交量 ＝ 700 間 → 產生 DWL",
                optionAnalysis: {
                  A: "需求大於供給是短缺而非過剩。",
                  B: "正確！短缺 700 間、成交縮為 700 間並產生 DWL。",
                  C: "房東僅願出租 700 間，不可能成交 1,400 間。",
                  D: "高於均衡價的價格上限才無效；低於均衡價屬於有效管制。"
                }
              }
            }
          ]
        }
      ]
    },

    /* ==================== 九下 ==================== */
    {
      semesterId: "jh9-2",
      semesterLabel: "九下",
      bookTitle: "國中社會九下：近代世界變局、漠南非洲全球化與跨科會考總複習",
      units: [
        /* ==================== Unit 4: jh9-2-u1 (Ch4 歷史) ==================== */
        {
          id: "jh9-2-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中社會",
          track: "歷史",
          code: "Ch4",
          title: "文藝復興、啟蒙工業革命、兩次世界大戰與冷戰",
          subtitle: "人文主義與大航海、啟蒙民主與工業化、兩次大戰與聯合國、冷戰格局與解體",
          examTags: ["文藝復興", "地理大發現", "啟蒙與革命", "工業革命", "兩次大戰", "美蘇冷戰"],
          summary:
            "本單元貫穿近現代世界史五大轉折：從義大利文藝復興人文主義、宗教改革與地理大發現開啟全球連結；接著剖析科學革命、啟蒙運動催生美法民主革命與英國工業革命引發的社會變遷；隨後梳理兩次世界大戰的成因、經濟大恐慌、極權崛起與聯合國成立；最後進入戰後美蘇冷戰對峙、蘇聯解體與當代多極化世界。",
          seniorBridge: {
            title: "銜接高中歷史：冷戰圍堵戰略、戰後去殖民化與第三世界興起",
            desc: "將國中對近現代歐美史與冷戰的脈絡掌握，銜接至高中歷史對杜魯門主義、馬歇爾計畫、韓戰越戰代理戰爭及亞非拉去殖民化運動的深度分析。",
            href: "../../history/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握文藝復興、宗教改革、地理大發現（哥倫布交換）以及啟蒙思想與美國獨立、法國大革命的因果脈絡。",
              quickCheck: "為何文藝復興最早發源於義大利？地理大發現中的「哥倫布交換」如何改變歐亞與美洲的飲食與人口？",
              keyPoints: [
                {
                  heading: "文藝復興、宗教改革與地理大發現",
                  content:
                    "14 至 16 世紀發源於義大利的「文藝復興」以「人文主義」為核心，肯定現世與人的價值（達文西、米開朗基羅、莎士比亞）。16 世紀德意志馬丁路德反對教廷販售贖罪券，主張「因信稱義」，揭開「宗教改革」序幕，使西歐分裂為天主教與基督新教。同時，葡萄牙與西班牙王室支持「地理大發現」（哥倫布抵美洲、達伽馬達印度、麥哲倫船隊完成環球航行），引發歐美非物種與人口流動的「哥倫布交換」（美洲馬鈴薯、玉米、番薯傳入歐亞，歐洲天花等疫病卻導致美洲原住民銳減）。",
                  formula: "文藝復興（人文主義）＋ 宗教改革（因信稱義）＋ 地理大發現（哥倫布交換與殖民擴張）",
                  svgCaption: "15 至 16 世紀三大思潮與大航海哥倫布交換影響圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文藝復興與哥倫布交換示意圖">
  <defs>
    <marker id="jhso9-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhso9-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">近代歐洲轉折：三大運動與「哥倫布交換」</text>
  <rect x="22" y="46" width="136" height="58" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <rect x="172" y="46" width="136" height="58" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <rect x="322" y="46" width="136" height="58" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <rect x="30" y="136" width="150" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="300" y="136" width="150" height="84" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <line x1="182" y1="164" x2="296" y2="164" stroke="#16a34a" stroke-width="2.5" marker-end="url(#jhso9-u4-m2)"/>
  <line x1="298" y1="194" x2="184" y2="194" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhso9-u4-m1)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="90" y="68" font-weight="700" fill="#92400e">文藝復興</text>
    <text x="90" y="88">義大利・人文主義</text>
    <text x="240" y="68" font-weight="700" fill="#5b21b6">宗教改革</text>
    <text x="240" y="88">馬丁路德・新教分立</text>
    <text x="390" y="68" font-weight="700" fill="#1d4ed8">地理大發現</text>
    <text x="390" y="88">海權崛起・貿易全球化</text>
    <text x="105" y="160" font-weight="700" fill="#166534">美洲（新大陸）</text>
    <text x="105" y="182">玉米、馬鈴薯</text>
    <text x="105" y="200">番薯、可可、白銀</text>
    <text x="375" y="160" font-weight="700" fill="#9a3412">歐亞非（舊大陸）</text>
    <text x="375" y="182">小麥、馬牛、甘蔗</text>
    <text x="375" y="200">天花疫病與黑奴貿易</text>
    <text x="240" y="156" font-weight="700" fill="#15803d">高產糧食養活歐亞</text>
    <text x="240" y="212" font-weight="700" fill="#1d4ed8">殖民與原住民銳減</text>
  </g>
</svg>`
                },
                {
                  heading: "啟蒙運動、民主革命與工業革命",
                  content:
                    "17 至 18 世紀「啟蒙運動」高舉理性與人權：洛克主張「天賦人權」、孟德斯鳩提出「三權分立」、盧梭倡導「主權在民」。這些理念直接推動 1776 年美國發表《獨立宣言》建立三權分立共和國，以及 1789 年法國大革命發表《人權宣言》推翻專制王權，後續拿破崙法典更將自由平等精神傳遍歐洲。同一時期，英國率先爆發「工業革命」（瓦特改良蒸汽機），生產由手工工場轉為機械化工廠，促成都市化與中產階級興起，卻也引發勞工剝削與社會主義思潮。",
                  formula: "啟蒙（洛克／孟德斯鳩／盧梭）→ 美獨・法革 ｜ 英國工業革命（蒸汽機）→ 工廠制度與資本主義",
                  svgCaption: "啟蒙思想家主張對應近代民主革命與工業革命變革圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="啟蒙運動與工業革命影響圖">
  <defs>
    <marker id="jhso9-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">雙元革命：啟蒙民主浪潮與英國工業革命</text>
  <rect x="24" y="48" width="200" height="176" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="256" y="48" width="200" height="176" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="124" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">政治革命（啟蒙實踐）</text>
    <text x="38" y="98">・洛克：天賦人權（生命自由財產）</text>
    <text x="38" y="124">・孟德斯鳩：行政立法司法三權分立</text>
    <text x="38" y="150">・盧梭：社會契約、主權在民</text>
    <text x="38" y="178" font-weight="700" fill="#1e40af">→ 1776 美國獨立（首部成文憲法）</text>
    <text x="38" y="202" font-weight="700" fill="#1e40af">→ 1789 法國大革命《人權宣言》</text>
    <text x="356" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">經濟革命（18世紀英國）</text>
    <text x="270" y="98">・條件：煤鐵豐富、市場與資金足</text>
    <text x="270" y="124">・關鍵：紡織機械＋瓦特改良蒸汽機</text>
    <text x="270" y="150">・交通：火車與蒸汽輪船縮短距離</text>
    <text x="270" y="178" font-weight="700" fill="#b45309">→ 工廠制取代手工、人口都市化</text>
    <text x="270" y="202" font-weight="700" fill="#b45309">→ 貧富懸殊催生社會主義與工會</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "梳理兩次世界大戰的爆發背景、關鍵轉折、聯合國建立，以及戰後美蘇冷戰對峙與解體過程。",
              quickCheck: "一次大戰後的《凡爾賽條約》與 1929 年經濟大恐慌，如何為二次大戰埋下伏筆？",
              keyPoints: [
                {
                  heading: "兩次世界大戰與聯合國成立",
                  content:
                    "19 世紀末歐洲因新帝國主義爭奪殖民地、極端民族主義與兩大軍事同盟（三國同盟 vs. 三國協約）對立，1914 年塞拉耶佛事件引爆第一次世界大戰（1914–1918）。戰後《凡爾賽條約》嚴懲德國，加上 1929 年全球經濟大恐慌，促使義、德、日極權與軍國勢力崛起（希特勒納粹屠殺猶太人）。1939 年德國閃擊波蘭引爆第二次世界大戰（1939–1945），軸心國與同盟國激戰歐亞非；1941 年日本偷襲珍珠港使美國參戰，1945 年美國對廣島、長崎投下原子彈，日本無條件投降。戰後成立「聯合國（UN）」，安理會五大常任理事國擁有否決權，盼維護世界和平。",
                  formula: "一戰（1914–1918・凡爾賽條約）→ 1929 大恐慌・極權興起 → 二戰（1939–1945）→ 聯合國",
                  svgCaption: "兩次世界大戰因果鏈與戰後國際秩序演變圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩次世界大戰因果鏈圖">
  <defs>
    <marker id="jhso9-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">兩次世界大戰因果鏈與聯合國建立（1914–1945）</text>
  <rect x="20" y="56" width="96" height="118" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <rect x="136" y="56" width="96" height="118" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <rect x="252" y="56" width="96" height="118" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <rect x="368" y="56" width="92" height="118" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <line x1="116" y1="115" x2="134" y2="115" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u4-m4)"/>
  <line x1="232" y1="115" x2="250" y2="115" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u4-m4)"/>
  <line x1="348" y1="115" x2="366" y2="115" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u4-m4)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="68" y="80" font-weight="700" fill="#92400e">一次大戰</text>
    <text x="68" y="100">1914–1918</text>
    <text x="68" y="122">同盟vs協約</text>
    <text x="68" y="142">塞拉耶佛導火</text>
    <text x="68" y="162">國際聯盟成立</text>
    <text x="184" y="80" font-weight="700" fill="#9a3412">戰間期危機</text>
    <text x="184" y="100">凡爾賽嚴懲德</text>
    <text x="184" y="122">1929大恐慌</text>
    <text x="184" y="142">義德日極權</text>
    <text x="184" y="162">綏靖政策失敗</text>
    <text x="300" y="80" font-weight="700" fill="#991b1b">二次大戰</text>
    <text x="300" y="100">1939–1945</text>
    <text x="300" y="122">德閃擊波蘭</text>
    <text x="300" y="142">珍珠港美參戰</text>
    <text x="300" y="162">原子彈終戰</text>
    <text x="414" y="80" font-weight="700" fill="#1d4ed8">戰後秩序</text>
    <text x="414" y="100">1945 聯合國</text>
    <text x="414" y="122">安理會五常</text>
    <text x="414" y="142">人權宣言</text>
    <text x="414" y="162">美蘇冷戰起</text>
    <text x="240" y="218" font-size="11" fill="#475569">聯合國與國際聯盟最大差異：聯合國具維和武力且美蘇初期皆參與</text>
  </g>
</svg>`
                },
                {
                  heading: "美蘇冷戰對峙、柏林圍牆倒塌與蘇聯解體",
                  content:
                    "二戰後美、蘇兩大超強因資本主義民主與共產主義極權意識形態對立，進入不直接開戰卻全面軍備競賽、區域代理戰爭（韓戰、越戰）與太空競賽的「冷戰（1947–1991）」。歐洲被「鐵幕」分隔，西方組成北大西洋公約組織（NATO），蘇聯陣營組成華沙公約組織，德國分裂為西德與東德並築起柏林圍牆。1980 年代末蘇聯領袖戈巴契夫推動改革仍難挽經濟困境，1989 年柏林圍牆倒塌、1990 年兩德統一、1991 年蘇聯解體，長達四十餘年的冷戰正式落幕。",
                  formula: "冷戰（1947–1991）：美國北約（民主資本）vs. 蘇聯華約（共產計畫）→ 1989 柏林圍牆倒 → 1991 蘇聯解體",
                  svgCaption: "冷戰兩極陣營對峙結構與 1989–1991 終結時間點圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="美蘇冷戰陣營對峙與解體圖">
  <defs>
    <marker id="jhso9-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">戰後冷戰兩極對峙格局（1947–1991）</text>
  <rect x="24" y="48" width="194" height="146" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="262" y="48" width="194" height="146" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="240" y1="48" x2="240" y2="194" stroke="#334155" stroke-width="3" stroke-dasharray="6 4"/>
  <rect x="24" y="206" width="432" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="121" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">西方民主陣營（美國）</text>
    <text x="38" y="96">・體制：自由民主、市場經濟</text>
    <text x="38" y="120">・軍事：北大西洋公約（NATO）</text>
    <text x="38" y="144">・經濟：馬歇爾計畫援助西歐</text>
    <text x="38" y="168">・東亞：協防台灣、日韓結盟</text>
    <text x="359" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">共產極權陣營（蘇聯）</text>
    <text x="276" y="96">・體制：一黨專政、計畫經濟</text>
    <text x="276" y="120">・軍事：華沙公約組織</text>
    <text x="276" y="144">・象徵：東歐鐵幕、柏林圍牆</text>
    <text x="276" y="168">・熱點：古巴飛彈危機、韓越戰</text>
    <text x="240" y="228" text-anchor="middle" font-weight="700" fill="#166534">終結：1989 柏林圍牆倒塌 → 1990 兩德統一 → 1991 蘇聯解體</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中歷史「美國圍堵政策對台灣史的連動（韓戰與第七艦隊）」以及「戰後亞非拉去殖民化與第三世界」。",
              quickCheck: "[超綱延伸] 1950 年韓戰爆發如何瞬間扭轉美國對中華民國台灣的戰略態度，並將台灣納入西太平洋第一島鏈？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 冷戰圍堵戰略與東亞島鏈（連動台灣史）",
                  content:
                    "1947 年美國總統杜魯門提出「圍堵政策（Containment）」，防堵共產勢力擴張，在歐洲以「馬歇爾計畫」復興西歐經濟、組建北約；在亞洲原於 1950 年初一度表態不介入台海，但同年 6 月北韓入侵南韓引爆「韓戰」，美國立刻改弦易轍，派遣第七艦隊巡防台灣海峽並於 1954 年簽署《中美共同防禦條約》，同時提供美援穩定台灣財政與基礎建設，形成東亞冷戰防線。",
                  formula: "1947 圍堵政策 ＋ 1950 韓戰爆發 → 美軍第七艦隊協防台海 ＋ 美援（1951–1965）",
                  svgCaption: "冷戰圍堵戰略從歐洲延伸至東亞與台灣的歷史連動圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冷戰圍堵政策與台灣連動圖">
  <defs>
    <marker id="jhso9-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">美國「圍堵政策」如何從歐洲連動至東亞與台灣</text>
  <rect x="148" y="44" width="184" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="26" y="118" width="194" height="104" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="260" y="118" width="194" height="104" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="196" y1="84" x2="124" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso9-u4-m6)"/>
  <line x1="284" y1="84" x2="356" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso9-u4-m6)"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1947 杜魯門主義（圍堵共產）</text>
    <text x="123" y="140" text-anchor="middle" font-weight="700" fill="#92400e">歐洲戰線</text>
    <text x="38" y="164">・1947 馬歇爾計畫復興西歐</text>
    <text x="38" y="186">・1949 成立北約（NATO）</text>
    <text x="38" y="208">・1948 柏林空運化解封鎖</text>
    <text x="357" y="140" text-anchor="middle" font-weight="700" fill="#166534">東亞與台灣戰線</text>
    <text x="272" y="164">・1950 韓戰→第七艦隊巡台海</text>
    <text x="272" y="186">・1951–65 美援穩定台灣經濟</text>
    <text x="272" y="208">・1954 中美共同防禦條約</text>
    <text x="240" y="244" text-anchor="middle" fill="#475569">會考高頻跨冊考點：將世界史冷戰直接連結台灣史戰後發展</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 戰後去殖民化浪潮與不結盟運動（第三世界）",
                  content:
                    "二戰重創英、法、荷等傳統歐洲殖民母國實力，亞非各地民族自決浪潮高漲：1947 年印度在甘地「非暴力不合作運動」推動下脫離英國獨立（同時因宗教分裂為印度與巴基斯坦），東南亞印尼、越南與非洲各國亦於 1950–1960 年代相繼獨立（1960 年被稱為「非洲獨立年」）。面對美蘇冷戰，許多新興亞非國家於 1955 年召開「萬隆會議」，主張反殖民主義與中立不依附兩大強權，逐步形成「不結盟運動」與「第三世界」力量。",
                  formula: "二戰削弱歐洲母國 → 亞非去殖民化（1947 印巴獨立・1960 非洲年）→ 1955 萬隆會議・不結盟運動",
                  svgCaption: "戰後去殖民化浪潮與美蘇之外第三世界興起圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後去殖民化與第三世界興起圖">
  <defs>
    <marker id="jhso9-u4-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">戰後去殖民化（1945–1960s）與第三世界形成</text>
  <rect x="24" y="54" width="128" height="148" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <rect x="176" y="54" width="128" height="148" rx="8" fill="#ccfbf1" stroke="#0f766e"/>
  <rect x="328" y="54" width="128" height="148" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <line x1="152" y1="128" x2="174" y2="128" stroke="#0f766e" stroke-width="2" marker-end="url(#jhso9-u4-m7)"/>
  <line x1="304" y1="128" x2="326" y2="128" stroke="#0f766e" stroke-width="2" marker-end="url(#jhso9-u4-m7)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="88" y="78" font-weight="700" fill="#92400e">去殖民背景</text>
    <text x="88" y="106">歐陸母國元氣大傷</text>
    <text x="88" y="130">民族自決思潮高漲</text>
    <text x="88" y="154">聯合國憲章支持</text>
    <text x="88" y="178">殖民經濟難以為繼</text>
    <text x="240" y="78" font-weight="700" fill="#115e59">亞非獨立浪潮</text>
    <text x="240" y="106">1947 印巴分治獨立</text>
    <text x="240" y="130">甘地非暴力不合作</text>
    <text x="240" y="154">東南亞陸續獨立</text>
    <text x="240" y="178">1960 非洲獨立年</text>
    <text x="392" y="78" font-weight="700" fill="#5b21b6">第三世界立場</text>
    <text x="392" y="106">1955 萬隆會議</text>
    <text x="392" y="130">不結盟運動興起</text>
    <text x="392" y="154">反殖民・求中立</text>
    <text x="392" y="178">爭取國際發聲權</text>
    <text x="240" y="232" fill="#475569">遺留課題：殖民時期直線劃界導致獨立後族群與宗教衝突</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "一次大戰 vs. 二次大戰關鍵事件對照",
              subtitle: "時間、陣營名稱與戰後國際組織不可張冠李戴",
              headers: ["比較項目", "第一次世界大戰（1914–1918）", "第二次世界大戰（1939–1945）"],
              rows: [
                ["交戰陣營", "三國同盟（德奧）vs. 三國協約（英法俄）", "軸心國（德義日）vs. 同盟國（美英蘇中）"],
                ["爆發導火線", "1914 塞拉耶佛暗殺事件", "1939 德國閃擊波蘭"],
                ["戰後和平組織", "國際聯盟（無軍隊、美國未加入）", "聯合國（安理會五常、具維和部隊）"]
              ],
              tip: "記住「一戰同盟國是德國那邊；二戰同盟國是美英蘇中這邊」，名字相同但陣營完全相反！"
            },
            {
              title: "三位啟蒙思想家的政治主張速記",
              subtitle: "會考史公跨科必考核心人物",
              headers: ["思想家", "核心政治主張", "對應歷史制度影響"],
              rows: [
                ["洛克", "天賦人權（生命、自由、財產權）", "美國《獨立宣言》、人民革命權"],
                ["孟德斯鳩", "三權分立（行政、立法、司法制衡）", "美國 1787 年聯邦憲法權力分立"],
                ["盧梭", "社會契約、主權在民（人民公意）", "法國大革命《人權宣言》與民主共和"]
              ],
              tip: "口訣：「洛人權、孟三權、盧主權」，一眼秒殺配對題！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u1-q1",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "16 世紀地理大發現後，原產於美洲的馬鈴薯、玉米與番薯傳入歐亞大陸，成為能適應貧瘠山地的高產糧食，帶動明清中國與歐洲人口大幅成長。歷史學家將這場跨大西洋的物種與文化交流稱為何？",
              options: [
                { label: "A", text: "哥倫布交換" },
                { label: "B", text: "十字軍東征" },
                { label: "C", text: "百年翻譯運動" },
                { label: "D", text: "馬歇爾計畫" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1492 年哥倫布抵達美洲後，舊大陸（歐亞非）與新大陸（美洲）之間展開大規模農作物、牲畜、人口與疫病交流。",
                  "學界稱此現象為「哥倫布交換」，徹底改變全球飲食與人口結構。"
                ],
                conceptBasis: "美洲高產作物西傳東傳、歐亞牲畜與疫病傳入美洲，稱為哥倫布交換。",
                formula: "大航海跨洲物種與疫病交流 ＝ 哥倫布交換",
                optionAnalysis: {
                  A: "正確！哥倫布交換描述大航海後新舊大陸的生物與文化大交流。",
                  B: "十字軍東征為 11–13 世紀歐洲與西亞的宗教軍事遠征。",
                  C: "百年翻譯運動為中古伊斯蘭阿拔斯王朝的學術譯介。",
                  D: "馬歇爾計畫為二戰後美國援助西歐復興的經濟計畫。"
                }
              }
            },
            {
              id: "jh9-2-u1-q2",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "18 世紀中葉，英國率先爆發工業革命，人類生產方式從家庭手工業邁入大型工廠機械化生產。下列哪一項發明克服了水力受限於河流地點的缺點，成為工業革命最關鍵的動力來源？",
              options: [
                { label: "A", text: "古騰堡活字印刷術" },
                { label: "B", text: "瓦特改良的蒸汽機" },
                { label: "C", text: "萊特兄弟發明飛機" },
                { label: "D", text: "網際網路通訊協定" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "18 世紀英國瓦特改良蒸汽機，使工廠不再受限於河岸水力，得以在煤礦與交通樞紐大量設廠。",
                  "蒸汽機並進一步應用於火車與蒸汽輪船，開啟交通與製造業革命。"
                ],
                conceptBasis: "瓦特改良蒸汽機是第一次工業革命的核心動力標誌。",
                formula: "英國工業革命核心動力 ＝ 瓦特改良蒸汽機",
                optionAnalysis: {
                  A: "古騰堡印刷術出現於 15 世紀，助長文藝復興與宗教改革。",
                  B: "正確！瓦特改良蒸汽機引爆工廠機械化與鐵路時代。",
                  C: "飛機發明於 20 世紀初（1903 年），屬更晚期的科技。",
                  D: "網際網路屬 20 世紀後半資訊革命。"
                }
              }
            },
            {
              id: "jh9-2-u1-q3",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "某部 18 世紀的憲法將國家權力劃分為總統（行政）、國會（立法）與最高法院（司法）三個彼此獨立又相互制衡的部門，以防止專制獨裁重演。這項設計最直接落實了哪一位啟蒙思想家的政治理論？",
              options: [
                { label: "A", text: "孟德斯鳩的「三權分立」" },
                { label: "B", text: "馬丁路德的「因信稱義」" },
                { label: "C", text: "亞當斯密的「自由放任」" },
                { label: "D", text: "達爾文的「物競天擇」" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題幹所述為 1787 年美國聯邦憲法的權力分立制衡架構。",
                  "行政、立法、司法三權分立制衡係由法國啟蒙思想家孟德斯鳩於《論法的精神》中系統提出。"
                ],
                conceptBasis: "孟德斯鳩主張行政、立法、司法三權分立與制衡，深刻影響美國憲法。",
                formula: "行政・立法・司法分立制衡 ＝ 孟德斯鳩《論法的精神》",
                optionAnalysis: {
                  A: "正確！孟德斯鳩提出三權分立原則。",
                  B: "因信稱義為宗教改革時期的基督新教神學主張。",
                  C: "亞當斯密主張市場價格機能與經濟自由放任。",
                  D: "達爾文提出生物演化論，非政治分權理論。"
                }
              }
            },
            {
              id: "jh9-2-u1-q4",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "1989 年 11 月，歐洲某座分裂城市中，數以萬計的民眾湧上街頭敲毀分隔東西兩區近三十年的水泥高牆，歡呼相擁。兩年後，這場劇變進一步連鎖導致哪一項重大歷史事件發生？",
              options: [
                { label: "A", text: "第一次世界大戰正式爆發" },
                { label: "B", text: "蘇聯解體，美蘇冷戰正式結束" },
                { label: "C", text: "英國與法國組成三國協約" },
                { label: "D", text: "聯合國於紐約宣布正式解散" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1989 年 11 月推倒的高牆為象徵冷戰鐵幕的「柏林圍牆」，次年（1990）東西德正式統一。",
                  "兩年後（1991 年底）蘇聯解體為 15 個獨立共和國，長達四十餘年的美蘇冷戰正式終結。"
                ],
                conceptBasis: "1989 柏林圍牆倒塌 → 1990 兩德統一 → 1991 蘇聯解體、冷戰落幕。",
                formula: "1989 柏林圍牆倒塌 ＋ 2 年 → 1991 蘇聯解體",
                optionAnalysis: {
                  A: "一戰爆發於 1914 年。",
                  B: "正確！1991 年蘇聯解體宣告冷戰結束。",
                  C: "三國協約形成於 20 世紀初一戰前夕。",
                  D: "聯合國至今仍持續運作，並未解散。"
                }
              }
            },
            {
              id: "jh9-2-u1-q5",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・冷戰圍堵與台灣連動",
              stem: "[超綱延伸] 1950 年初，美國原本發表聲明表示將不介入台灣海峽軍事衝突；然而不到半年，美國總統卻突然下令第七艦隊進入台灣海峽巡防，並隨後提供大量「美援」協助台灣經濟建設。促成美國政策急轉彎的關鍵國際事件為何？",
              options: [
                { label: "A", text: "日本偷襲夏威夷珍珠港" },
                { label: "B", text: "北韓越過北緯 38 度線進攻南韓（韓戰爆發）" },
                { label: "C", text: "柏林圍牆倒塌與兩德統一" },
                { label: "D", text: "古巴飛彈危機與美蘇核武對峙" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1950 年 6 月 25 日北韓大舉入侵南韓引發韓戰，美國深恐東亞共產骨牌效應擴散。",
                  "美國隨即調整「圍堵政策」，派第七艦隊協防台海，使台灣成為西太平洋反共防線一環，並於 1951–1965 年獲得關鍵美援。"
                ],
                conceptBasis: "1950 年韓戰爆發是美國將台灣納入冷戰圍堵體系與啟動美援的歷史轉折點。",
                formula: "1950 韓戰爆發 → 美國圍堵升級 → 第七艦隊巡台海 ＋ 美援",
                optionAnalysis: {
                  A: "珍珠港事件發生於 1941 年二戰期間。",
                  B: "正確！1950 年 6 月韓戰爆發直接扭轉美國對台政策。",
                  C: "柏林圍牆倒塌發生於 1989 年。",
                  D: "古巴飛彈危機發生於 1962 年。"
                }
              }
            },
            {
              id: "jh9-2-u1-q6",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・去殖民化與不結盟運動",
              stem: "[超綱延伸] 1955 年，29 個新興獨立的亞洲與非洲國家齊聚印尼召開「萬隆會議」，與會各國發表聯合公報，反對殖民主義與種族歧視，並強調在美蘇兩大強權之間維持中立。這場會議最能代表戰後哪一股國際歷史潮流？",
              options: [
                { label: "A", text: "新帝國主義瓜分非洲的高峰期" },
                { label: "B", text: "亞非去殖民化與「第三世界」不結盟運動的興起" },
                { label: "C", text: "歐洲煤鋼共同體轉型為歐盟的整合歷程" },
                { label: "D", text: "華沙公約組織在東歐的軍事擴張" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "二戰後歐陸殖民母國衰弱，亞非各國陸續獨立（去殖民化）。",
                  "1955 年萬隆會議展現新興獨立國家拒絕選邊站隊美蘇的立場，成為日後「不結盟運動」與「第三世界」政治認同的起點。"
                ],
                conceptBasis: "萬隆會議象徵戰後亞非去殖民化與中立不結盟的第三世界興起。",
                formula: "1955 萬隆會議 ＝ 亞非去殖民化 ＋ 不結盟運動（第三世界）",
                optionAnalysis: {
                  A: "新帝國主義瓜分非洲發生於 19 世紀末，與 1955 年反殖民相反。",
                  B: "正確！萬隆會議是亞非去殖民化與第三世界不結盟的里程碑。",
                  C: "歐洲整合發生於西歐，與亞非萬隆會議無關。",
                  D: "萬隆會議主張中立不結盟，並非蘇聯華約擴張。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: jh9-2-u2 (Ch5 地理) ==================== */
        {
          id: "jh9-2-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中社會",
          track: "地理",
          code: "Ch5",
          title: "漠南非洲、極地生態與全球化永續發展",
          subtitle: "非洲高原氣候對稱與單一經濟、南北極冰融變遷、糧食碳足跡與 UN SDGs",
          examTags: ["漠南非洲", "熱帶栽培業", "南北極冰融", "氣候變遷", "食物里程", "永續發展SDGs"],
          summary:
            "本單元聚焦全球南方與環境永續關鍵議題：先剖析漠南非洲以高原為主的地形、赤道南北對稱的氣候帶，以及殖民歷史遺留的單一經濟作物與直線國界困境；再比較北極海洋與南極大陸的環境差異及全球暖化引發的海平面上升與北極航道議題；最後導入食物里程、碳足跡、公平貿易與聯合國永續發展目標（UN SDGs），銜接高中地理的環境負荷力與氣候協定分析。",
          seniorBridge: {
            title: "銜接高中地理：全球糧食體系、氣候變遷調適與巴黎協定減碳",
            desc: "將國中對漠南非洲殖民經濟與全球暖化的認識，銜接至高中地理的空間分工、跨國企業供應鏈、碳邊境調整機制（CBAM）與氣候正義議題。",
            href: "../../geo/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握漠南非洲高原地形、赤道南北對稱氣候分布，以及殖民遺留「單一經濟結構」的脆弱性。",
              quickCheck: "為何漠南非洲雖蘊藏豐富礦產與農作資源，許多國家經濟卻仍易受國際市場價格劇烈衝擊？",
              keyPoints: [
                {
                  heading: "漠南非洲：古老高原與赤道南北對稱氣候",
                  content:
                    "漠南非洲指撒哈拉沙漠以南的非洲大陸，地形以古老結晶岩高原為主（平均海拔高，有「高原大陸」之稱），東非有板塊張裂形成的「東非大裂谷」。因赤道橫貫中部，氣候帶呈「南北對稱」分布：剛果盆地為終年高溫多雨的熱帶雨林氣候，向外依序為夏雨冬乾的熱帶莽原氣候（大型野生動物遷徙區）、熱帶沙漠氣候（撒哈拉與喀拉哈里），最南北兩端則為地中海型氣候。",
                  formula: "赤道對稱：熱帶雨林（中）→ 熱帶莽原 → 熱帶沙漠 → 地中海型（最南北端）",
                  svgCaption: "非洲氣候帶以赤道為軸呈南北對稱分布示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非洲赤道南北對稱氣候帶圖">
  <defs>
    <marker id="jhso9-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">非洲氣候帶分布：以赤道（0°）為中心南北對稱</text>
  <rect x="52" y="44" width="210" height="22" fill="#fed7aa" stroke="#ea580c"/>
  <rect x="52" y="68" width="210" height="26" fill="#fde68a" stroke="#d97706"/>
  <rect x="52" y="96" width="210" height="26" fill="#bef264" stroke="#65a30d"/>
  <rect x="52" y="124" width="210" height="28" fill="#4ade80" stroke="#15803d"/>
  <rect x="52" y="154" width="210" height="26" fill="#bef264" stroke="#65a30d"/>
  <rect x="52" y="182" width="210" height="26" fill="#fde68a" stroke="#d97706"/>
  <rect x="52" y="210" width="210" height="22" fill="#fed7aa" stroke="#ea580c"/>
  <line x1="36" y1="138" x2="278" y2="138" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <rect x="288" y="54" width="168" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="157" y="59" text-anchor="middle" font-weight="700" fill="#9a3412">北端：地中海型氣候</text>
    <text x="157" y="85" text-anchor="middle" font-weight="700" fill="#92400e">撒哈拉熱帶沙漠</text>
    <text x="157" y="113" text-anchor="middle" font-weight="700" fill="#3f6212">北熱帶莽原（夏雨冬乾）</text>
    <text x="157" y="142" text-anchor="middle" font-weight="700" fill="#14532d">赤道：剛果熱帶雨林</text>
    <text x="157" y="171" text-anchor="middle" font-weight="700" fill="#3f6212">南熱帶莽原（動物大遷徙）</text>
    <text x="157" y="199" text-anchor="middle" font-weight="700" fill="#92400e">喀拉哈里熱帶沙漠</text>
    <text x="157" y="225" text-anchor="middle" font-weight="700" fill="#9a3412">南端開普敦：地中海型</text>
    <text x="372" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">東非高原例外</text>
    <text x="300" y="106">・雖鄰近赤道 0°</text>
    <text x="300" y="130">・因海拔高、氣溫較低</text>
    <text x="300" y="154">・對流減弱，轉為</text>
    <text x="300" y="178" font-weight="700" fill="#15803d">  高地／熱帶莽原氣候</text>
    <text x="300" y="204" fill="#475569">・例：肯亞、東非裂谷</text>
  </g>
</svg>`
                },
                {
                  heading: "殖民歷史與單一經濟（熱帶栽培業）困境",
                  content:
                    "19 世紀末歐洲列強在柏林會議瓜分非洲，依經緯線劃出筆直國界，無視原有部族分布，種下獨立後的族群衝突。經濟上，殖民母國強迫當地改種可可、咖啡、橡膠、茶葉或開採單一礦產供出口，形成「單一經濟結構（熱帶栽培業）」。由於過度依賴單一初級農礦出口、缺乏加工工業，一旦國際市場價格崩跌或氣候歉收，國家財政立刻陷入危機，甚至因良田改種經濟作物而出現糧食不足。",
                  formula: "殖民直線劃界 → 族群衝突 ｜ 單一經濟作物（初級出口）→ 易受國際價格波動與糧荒衝擊",
                  svgCaption: "漠南非洲殖民單一經濟脆弱性與公平貿易改善路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="漠南非洲單一經濟與公平貿易圖">
  <defs>
    <marker id="jhso9-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhso9-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">漠南非洲殖民單一經濟困境 vs. 轉型解方</text>
  <rect x="24" y="50" width="128" height="72" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <rect x="176" y="50" width="128" height="72" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <rect x="328" y="50" width="128" height="72" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <line x1="152" y1="86" x2="174" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u5-m2)"/>
  <line x1="304" y1="86" x2="326" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso9-u5-m2)"/>
  <rect x="24" y="152" width="432" height="80" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="240" y1="122" x2="240" y2="150" stroke="#16a34a" stroke-width="2" marker-end="url(#jhso9-u5-m3)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="88" y="74" font-weight="700" fill="#991b1b">殖民單一栽培</text>
    <text x="88" y="94">可可・咖啡・礦產</text>
    <text x="88" y="112">排擠自給糧食田</text>
    <text x="240" y="74" font-weight="700" fill="#9a3412">低附加價值出口</text>
    <text x="240" y="94">賣原料・買貴成品</text>
    <text x="240" y="112">中間商層層剝削</text>
    <text x="392" y="74" font-weight="700" fill="#92400e">高度經濟脆弱</text>
    <text x="392" y="94">國際價崩即破產</text>
    <text x="392" y="112">童工與貧窮循環</text>
    <text x="240" y="176" font-size="11.5" font-weight="700" fill="#166534">永續轉型路徑：公平貿易（Fair Trade）＋ 產業多元化</text>
    <text x="240" y="200">保障小農最低收購價、禁止童工、發展在地食品加工與生態旅遊（如東非國家公園）</text>
    <text x="240" y="220" fill="#15803d">同時兼顧糧食自給與環境保育</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "比較北極與南極的自然環境差異，剖析全球暖化對極地海冰、海平面與海運航道的影響，並理解食物里程與 UN SDGs。",
              quickCheck: "北極與南極哪一處氣溫更低？為何極地融冰會進一步加速全球暖化（反照率效應）？",
              keyPoints: [
                {
                  heading: "北極 vs. 南極環境對照與氣候變遷衝擊",
                  content:
                    "北極核心為「北極海（海洋被陸地包圍）」，海冰漂浮且周圍有因紐特人等原住民居住，北極熊為代表物種；南極則是「南極洲（高海拔冰雪大陸被海洋包圍）」，海拔高、冰雪反射率強且受西風漂流阻隔，氣溫遠比北極寒冷，無永久定居居民，企鵝為代表物種，《南極條約》規定其僅供和平科學研究、禁止軍事與商業採礦。全球暖化導致北極海冰急劇消融，一方面危及北極熊棲息地，一方面使夏季「北極航道」通航時間拉長；而南極與格陵蘭「陸地冰蓋」融化更將直接抬升全球海平面，威脅馬爾地夫、吐瓦魯等低窪島國。",
                  formula: "北極（陸包海・北極熊・北極航道） vs. 南極（海包陸・高海拔最冷・企鵝・南極條約）",
                  svgCaption: "北極與南極海陸配置、代表生態與暖化衝擊對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北極與南極環境比較圖">
  <defs>
    <marker id="jhso9-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">北極（海洋為中心）vs. 南極（大陸為中心）對照</text>
  <rect x="24" y="46" width="204" height="190" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="252" y="46" width="204" height="190" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <circle cx="126" cy="96" r="24" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
  <circle cx="354" cy="96" r="24" fill="#ffffff" stroke="#334155" stroke-width="2"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="126" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">北極（陸包海）</text>
    <text x="126" y="100" text-anchor="middle" font-weight="700" fill="#ffffff">北極海</text>
    <text x="38" y="142">・代表動物：北極熊、海豹</text>
    <text x="38" y="164">・人文：因紐特人等原住民</text>
    <text x="38" y="186">・暖化：海冰消融、棲地縮</text>
    <text x="38" y="208">・航運：夏季北極航道開通</text>
    <text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">南極（海包陸）</text>
    <text x="354" y="100" text-anchor="middle" font-weight="700" fill="#334155">南極洲</text>
    <text x="266" y="142">・代表動物：企鵝（無北極熊）</text>
    <text x="266" y="164">・氣候：海拔高，全球最冷</text>
    <text x="266" y="186">・法規：《南極條約》僅科研</text>
    <text x="266" y="208">・暖化：陸冰融→海平面上升</text>
  </g>
</svg>`
                },
                {
                  heading: "食物里程、碳足跡與聯合國永續發展目標（UN SDGs）",
                  content:
                    "全球化讓台灣超市能買到智利櫻桃與紐西蘭奇異果，但跨洲空運或冷藏海運會產生大量「食物里程（食物從產地到餐桌的運送距離）」與溫室氣體「碳足跡」。選擇「在地生產、當季盛產」的食材可大幅減碳。2015 年聯合國提出 17 項「永續發展目標（SDGs）」，兼顧經濟成長、社會包容與環境保護（如 SDG 1 消除貧窮、SDG 4 優質教育、SDG 10 減少不平等、SDG 12 責任消費與生產、SDG 13 氣候行動），強調「滿足當代需求，且不損害後代滿足其需求的發展能力」。",
                  formula: "永續發展三支柱：環境保育 ∩ 社會公平 ∩ 經濟發展 ｜ 減碳實踐：吃在地、吃當季、降碳足跡",
                  svgCaption: "永續發展三大支柱交集與食物里程碳足跡實踐圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="永續發展三大支柱與SDGs示意圖">
  <defs>
    <marker id="jhso9-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">聯合國永續發展目標（UN SDGs）三支柱與行動</text>
  <circle cx="144" cy="108" r="52" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5" opacity="0.8"/>
  <circle cx="104" cy="164" r="52" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5" opacity="0.8"/>
  <circle cx="184" cy="164" r="52" fill="#fde68a" stroke="#d97706" stroke-width="1.5" opacity="0.8"/>
  <rect x="272" y="54" width="184" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="144" y="82" text-anchor="middle" font-weight="700" fill="#166534">環境永續</text>
    <text x="86" y="182" text-anchor="middle" font-weight="700" fill="#1d4ed8">社會公平</text>
    <text x="202" y="182" text-anchor="middle" font-weight="700" fill="#92400e">經濟發展</text>
    <text x="144" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">SDGs</text>
    <text x="364" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">公民日常減碳行動</text>
    <text x="284" y="106">・SDG 12：選購在地當季食材</text>
    <text x="284" y="130">  縮短食物里程與冷鏈耗能</text>
    <text x="284" y="156">・SDG 13：減塑、搭大眾運輸</text>
    <text x="284" y="180">  降低個人與產品碳足跡</text>
    <text x="284" y="206">・SDG 4/10：支持公平貿易</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中地理「冰雪反照率正回饋機制」、「碳邊境調整機制（CBAM）」與「全球氣候正義」。",
              quickCheck: "[超綱延伸] 歐盟推動的「碳邊境調整機制（CBAM）」為何會迫使台灣鋼鐵與製造業加速投入綠電與減碳？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 冰雪反照率正回饋與《巴黎協定》淨零排放",
                  content:
                    "白色的冰雪表面具有極高的「反照率（Albedo）」，可將大部分太陽輻射反射回太空；但當全球暖化使北極海冰融化、露出顏色較深的海洋表面時，海水吸收的太陽熱能暴增，進而導致海水更暖、海冰融得更快，這在氣候科學稱為「正回饋機制」。為控制升溫在工業革命前 1.5°C 至 2°C 以內，各國於 2015 年簽署《巴黎協定》，並相繼宣示「2050 淨零排放（Net Zero）」目標。",
                  formula: "暖化 → 海冰減少 → 反照率降低 → 吸熱增加 → 加速暖化（冰雪反照率正回饋）",
                  svgCaption: "北極海冰消融引發的冰雪反照率正回饋循環圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冰雪反照率正回饋機制圖">
  <defs>
    <marker id="jhso9-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">極地暖化加速機制：冰雪反照率（Albedo）正回饋</text>
  <rect x="160" y="46" width="160" height="42" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <rect x="310" y="114" width="144" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <rect x="160" y="182" width="160" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="26" y="114" width="144" height="44" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <path d="M320,68 Q382,68 382,112" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhso9-u5-m6)"/>
  <path d="M382,158 Q382,204 322,204" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhso9-u5-m6)"/>
  <path d="M160,204 Q98,204 98,160" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhso9-u5-m6)"/>
  <path d="M98,114 Q98,68 158,68" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhso9-u5-m6)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="240" y="71" font-weight="700" fill="#991b1b">全球氣溫上升</text>
    <text x="382" y="134" font-weight="700" fill="#075985">北極白冰融化</text>
    <text x="382" y="150">露出深色海面</text>
    <text x="240" y="202" font-weight="700" fill="#92400e">地表反照率下降</text>
    <text x="240" y="218">反射太陽能減少</text>
    <text x="98" y="134" font-weight="700" fill="#9a3412">海洋吸收熱能暴增</text>
    <text x="98" y="150">放大暖化效應</text>
    <text x="240" y="140" font-size="11.5" font-weight="700" fill="#dc2626">正回饋循環</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 碳邊境調整機制（CBAM）與全球氣候正義",
                  content:
                    "為防止企業將高排碳工廠遷往環保法規寬鬆的國家（「碳洩漏」），歐盟實施「碳邊境調整機制（CBAM，俗稱碳關稅）」，對進口的高排碳鋼鐵、水泥、鋁等產品依其碳含量課徵費用，倒逼全球供應鏈（包含台灣出口製造業）採用再生能源與低碳製程。此外，歷史累計排碳量最高的已開發國家與受海平面上升威脅最劇烈的低排碳開發中島國／非洲國家之間，更凸顯「氣候正義」與「共同但有區別的責任」原則。",
                  formula: "碳關稅（CBAM）→ 防碳洩漏・逼供應鏈減碳 ｜ 氣候正義 → 共同但有區別的責任",
                  svgCaption: "歐盟碳關稅（CBAM）防止碳洩漏與氣候正義原則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碳關稅CBAM與氣候正義示意圖">
  <defs>
    <marker id="jhso9-u5-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">全球減碳貿易新規：碳關稅（CBAM）與氣候正義</text>
  <rect x="24" y="52" width="198" height="168" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="258" y="52" width="198" height="168" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <line x1="222" y1="136" x2="256" y2="136" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso9-u5-m7)"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="123" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">歐盟 CBAM（碳關稅）</text>
    <text x="36" y="104">・對象：高排碳進口品（鋼鋁）</text>
    <text x="36" y="128">・目的：防止企業外移「碳洩漏」</text>
    <text x="36" y="152">・效應：外銷廠商須盤查碳足跡</text>
    <text x="36" y="176">・綠電與低碳技術成出口門檻</text>
    <text x="36" y="200" font-weight="700" fill="#1e40af">→ 經濟工具驅動全球減碳</text>
    <text x="357" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">全球氣候正義</text>
    <text x="270" y="104">・矛盾：排碳最少國受害最深</text>
    <text x="270" y="128">  （如吐瓦魯、漠南非洲農民）</text>
    <text x="270" y="152">・原則：共同但有區別的責任</text>
    <text x="270" y="176">・機制：已開發國提供氣候融資</text>
    <text x="270" y="200" font-weight="700" fill="#b45309">→ 協助開發中國家綠色調適</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "北極海冰融化 vs. 南極／格陵蘭陸地冰蓋融化",
              subtitle: "會考地科地理跨科超容易掉進去的阿基米德浮力陷阱！",
              headers: ["冰體類型", "所在位置", "融化對海平面的直接影響"],
              rows: [
                ["浮冰（海冰）", "北極海海面上漂浮的冰層", "排開水量與融水量相當，幾乎不直接抬升海平面"],
                ["陸地冰蓋／冰河", "南極洲大陸、格陵蘭島陸地上", "原不在海中，融水流入海洋會直接大幅抬升海平面！"],
                ["海水熱膨脹", "全球升溫的海洋水體", "水溫升高體積膨脹，也是海平面上升主因之一"]
              ],
              tip: "北極海冰融化主要破壞生態與降低反照率；造成海平面顯著上升的元凶是「南極與格陵蘭陸地冰蓋融化＋海水熱膨脹」！"
            },
            {
              title: "熱帶雨林 vs. 熱帶莽原（乾濕季分明）",
              subtitle: "看到動物大遷徙與獅子斑馬，別誤選熱帶雨林！",
              headers: ["氣候類型", "降雨特徵", "代表景觀與非洲分布"],
              rows: [
                ["熱帶雨林氣候", "終年高溫多雨（對流雨旺盛）", "多層次闊葉林、剛果盆地"],
                ["熱帶莽原氣候", "終年高溫、「夏雨冬乾」乾濕分明", "高草疏林、大型動物逐水草遷徙、東非與南北側"],
                ["熱帶沙漠氣候", "終年乾燥少雨、日溫差大", "耐旱仙人掌灌木、撒哈拉與喀拉哈里"]
              ],
              tip: "東非肯亞雖位處赤道附近，但因「東非高原海拔高」對流減弱，屬於熱帶莽原／高地氣候，不是熱帶雨林！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u2-q1",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "象牙海岸與迦納是全球最重要的可可豆產國，當地大量農民種植可可豆供應歐美巧克力大廠，卻常因國際可可豆收購價下跌而陷入貧困，甚至面臨糧食短缺。造成此現象的根本經濟結構問題為何？",
              options: [
                { label: "A", text: "殖民時期遺留過度依賴初級農作出口的單一經濟結構" },
                { label: "B", text: "當地屬於寒帶氣候，一年僅能耕作兩個月" },
                { label: "C", text: "西非完全沒有任何海運港口可供出口貨物" },
                { label: "D", text: "非洲各國已全面轉型為高科技半導體製造中心" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "西非多國在歐洲殖民時期被改造為專門輸出可可、咖啡等單一經濟作物的熱帶栽培業基地。",
                  "因產業單一、缺乏高附加價值加工業，且經濟作物排擠糧食耕地，極易受國際行情波動衝擊。"
                ],
                conceptBasis: "殖民遺留的單一經濟作物結構使漠南非洲經濟高度脆弱。",
                formula: "殖民熱帶栽培業 → 單一經濟出口 → 易受國際價格衝擊與糧食不足",
                optionAnalysis: {
                  A: "正確！單一初級產品出口正是西非可可產國貧困循環的主因。",
                  B: "象牙海岸與迦納位於赤道附近熱帶地區，並非寒帶。",
                  C: "西非瀕臨大西洋幾內亞灣，擁有海運港口。",
                  D: "目前西非仍以初級農礦為主，非半導體製造中心。"
                }
              }
            },
            {
              id: "jh9-2-u2-q2",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "關於北極地區與南極地區的自然與人文特徵比較，下列哪一項敘述完全正確？",
              options: [
                { label: "A", text: "北極與南極都能同時看見野生北極熊與野生企鵝共處" },
                { label: "B", text: "南極洲為高海拔冰雪覆蓋的大陸，氣溫較北極海更為寒冷" },
                { label: "C", text: "北極屬於《南極條約》保護區，完全沒有任何原住民居住" },
                { label: "D", text: "南極洲周圍被歐亞大陸與北美洲緊密包圍，屬於陸包海" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "南極為平均海拔超過兩千公尺的冰雪大陸（海包陸），加上冰蓋高反射與西風漂流阻隔，是地球上最寒冷的地區。",
                  "北極為海洋中心（陸包海），有海水調節氣溫，較南極略暖，且周邊有因紐特人等原住民。"
                ],
                conceptBasis: "南極海包陸、海拔高最冷（企鵝）；北極陸包海、有原住民（北極熊）。",
                formula: "南極（大陸・最冷・企鵝） vs. 北極（海洋・較暖・北極熊）",
                optionAnalysis: {
                  A: "北極熊僅在北極，企鵝主要在南半球南極，自然界不會相遇。",
                  B: "正確！南極洲為高海拔大陸，氣溫遠低於北極。",
                  C: "《南極條約》規範南極；北極圈有因紐特人、薩米人等原住民。",
                  D: "陸包海是北極，南極是被三大洋包圍的「海包陸」。"
                }
              }
            },
            {
              id: "jh9-2-u2-q3",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "肯亞首都奈洛比幾乎正位於赤道上，但當地的自然景觀卻是遼闊的熱帶草原與成群斑馬、長頸鹿，而非剛果盆地那樣悶熱潮濕的茂密熱帶雨林。造成肯亞氣候與剛果盆地迥異的最主要因素為何？",
              options: [
                { label: "A", text: "肯亞位於東非高原，海拔較高使氣溫較涼、對流雨減弱" },
                { label: "B", text: "肯亞沿岸受極強的極地寒流終年冰封" },
                { label: "C", text: "肯亞距海超過五千公里，屬溫帶大陸性氣候" },
                { label: "D", text: "肯亞位於南緯 40 度，屬於盛行西風帶" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "肯亞雖與剛果盆地同在赤道附近，但肯亞地處海拔超過一千五百公尺的東非高原。",
                  "高海拔使氣溫較低，空氣上升對流作用不如低地剛果盆地強烈，降水量減少而形成熱帶莽原／高地氣候。"
                ],
                conceptBasis: "東非高原雖位處赤道，因「地形高度」影響，呈現熱帶莽原／高地氣候而非雨林。",
                formula: "赤道 ＋ 高海拔（東非高原）→ 降溫減對流 → 熱帶莽原景觀",
                optionAnalysis: {
                  A: "正確！地形高度是造成東非赤道區出現莽原而非雨林的關鍵。",
                  B: "肯亞瀕臨赤道印度洋，並無極地寒流冰封。",
                  C: "肯亞臨印度洋，非內陸溫帶大陸性氣候。",
                  D: "肯亞橫跨赤道（緯度 0°），不在南緯 40 度。"
                }
              }
            },
            {
              id: "jh9-2-u2-q4",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "某超市同時販售兩款蘋果：甲款為台灣梨山當季採收、陸運 150 公里送達；乙款為南半球智利空運 18,000 公里進口。若消費者希望落實聯合國永續發展目標 SDG 12（責任消費）與 SDG 13（氣候行動），應優先選購哪一款及原因為何？",
              options: [
                { label: "A", text: "選購乙款，因為跨洲空運能增加全球航空業碳排放與經濟產值" },
                { label: "B", text: "選購甲款，因為在地當季食材的「食物里程」與運輸碳足跡大幅較低" },
                { label: "C", text: "兩款碳足跡完全相同，因為只要是水果就不會產生溫室氣體" },
                { label: "D", text: "選購乙款，因為距離越遠代表農產品品質必然越環保" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「食物里程」指食物由產地運至消費地的距離；空運長途冷鏈的單位碳排放量遠高於在地短程陸運。",
                  "選擇台灣在地當季梨山蘋果可大幅縮短食物里程與運輸碳足跡，符合 SDG 12 與 SDG 13 精神。"
                ],
                conceptBasis: "吃在地、吃當季可顯著降低食物里程與產品碳足跡。",
                formula: "食物里程越短 ＋ 避免空運 ＝ 運輸碳足跡越低",
                optionAnalysis: {
                  A: "增加航空碳排放會加劇全球暖化，違背氣候行動目標。",
                  B: "正確！在地當季大幅減少食物里程與碳足跡。",
                  C: "農產品的冷鏈倉儲與跨洲運輸皆會產生顯著碳足跡。",
                  D: "運輸距離與環保程度呈負相關而非正相關。"
                }
              }
            },
            {
              id: "jh9-2-u2-q5",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・反照率正回饋",
              stem: "[超綱延伸] 氣候學家觀測到近三十年來北極地區的升溫速度高達全球平均值的三至四倍（北極放大效應）。下列哪一項機制最能解釋為何「北極海冰減少」會反過來讓暖化進一步加速？",
              options: [
                { label: "A", text: "深色海水取代高反照率的白色冰層，吸收更多太陽輻射形成正回饋" },
                { label: "B", text: "海冰融化後露出深色海水，將更多太陽光反射回太空使地球變冷" },
                { label: "C", text: "北極海冰融化完全阻止了大氣溫室效應的發生" },
                { label: "D", text: "海冰融化使北極地區地殼快速抬升成為高原" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "白色冰雪反照率高（約 80% 以上），能反射大部分太陽輻射；深色海水反照率低（約 10% 以下），吸收大量熱能。",
                  "暖化→海冰減少→反照率下降→海洋吸熱暴增→加速融冰，此循環即「冰雪反照率正回饋」。"
                ],
                conceptBasis: "白色冰層高反照率 vs. 深色海洋低反照率，融冰導致吸熱增加形成正回饋。",
                formula: "冰融 → 反照率↓ → 吸熱↑ → 暖化加速（正回饋）",
                optionAnalysis: {
                  A: "正確！深色海水吸熱能力遠大於白冰，形成正回饋放大暖化。",
                  B: "敘述顛倒，是白色冰層反射陽光、深色海水吸收陽光。",
                  C: "融冰反而釋放永凍土甲烷並降低反照率，不會阻止溫室效應。",
                  D: "海冰融化與短時間地殼抬升無此因果關係。"
                }
              }
            },
            {
              id: "jh9-2-u2-q6",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・歐盟CBAM與減碳",
              stem: "[超綱延伸] 歐盟推動「碳邊境調整機制（CBAM）」，要求出口鋼鐵、鋁與水泥至歐盟的企業須申報產品碳含量並繳納對應碳費。歐盟設計此制度最核心的經濟與環保考量為何？",
              options: [
                { label: "A", text: "鼓勵歐洲工廠全數外移至環保法規寬鬆的開發中國家" },
                { label: "B", text: "防止高排碳產業外移造成「碳洩漏」，並驅動全球供應鏈低碳轉型" },
                { label: "C", text: "全面禁止歐盟境內使用任何太陽能與風力發電設備" },
                { label: "D", text: "取消《巴黎協定》對各國的減碳承諾" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "歐盟內部實施嚴格碳定價，若不對進口高碳產品收取碳費，企業可能將工廠遷往減碳標準寬鬆的海外再回銷歐盟，稱為「碳洩漏」。",
                  "CBAM 讓進口品與歐盟本土產品承擔同等碳成本，既防碳洩漏，也迫使全球外銷製造業加速使用綠電與低碳製程。"
                ],
                conceptBasis: "CBAM 透過貿易碳費防止「碳洩漏」，促使跨國供應鏈減碳。",
                formula: "歐盟 CBAM ＝ 對進口高碳品收碳費 → 防碳洩漏 ＋ 推動全球綠色轉型",
                optionAnalysis: {
                  A: "CBAM 正是為了阻止工廠為躲避減碳而外移。",
                  B: "正確！防止碳洩漏並推動全球供應鏈減碳。",
                  C: "歐盟大力推廣再生能源，與禁止相反。",
                  D: "CBAM 是落實《巴黎協定》淨零目標的具體政策工具。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh9-2-u3 (Ch6 公民) ==================== */
        {
          id: "jh9-2-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中社會",
          track: "公民",
          code: "Ch6",
          title: "貨幣貿易、國際組織與會考史地公跨科整合總複習",
          subtitle: "比較利益分工、匯率升貶與通膨理財、WTO／WHO／UN 與史地公跨科會考實戰",
          examTags: ["比較利益", "匯率升貶", "通貨膨脹", "理財風險", "國際組織", "史地公跨科"],
          summary:
            "本單元作為九年級社會科總收官，先完整建構國際貿易「比較利益法則」、匯率升值與貶值對進出口的雙面影響、通貨膨脹與儲蓄／股票／債券等理財風險配置；再釐清聯合國（UN）、世界貿易組織（WTO）、世界衛生組織（WHO）及非政府組織（NGO）的功能差異；最後透過高中先修的「貿易條件區間、名目 vs. 實質 GDP」與史地公跨科實戰，全面打通會考 A++ 統整力。",
          seniorBridge: {
            title: "銜接高中公民經濟：貿易條件區間、名目與實質 GDP 及中央銀行貨幣政策",
            desc: "將國中的比較利益與通膨概念，銜接至高中公民對「雙贏貿易條件區間」計算、名目 GDP 與實質 GDP 換算及央行升降息調控通膨的深入分析。",
            href: "../../civics/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握「比較利益法則（看機會成本誰較低）」、匯率升值／貶值對進出口的影響，以及貨幣功能與通膨。",
              quickCheck: "當新台幣對美元匯率由 1 美元兌 32 元變為 1 美元兌 30 元時，新台幣是升值還是貶值？對台灣出口商與出國旅遊者各有何影響？",
              keyPoints: [
                {
                  heading: "絕對利益 vs. 比較利益（國際貿易分工核心）",
                  content:
                    "即使甲國在所有商品的生產效率上都高於乙國（甲國同時擁有「絕對利益」），只要兩國生產同一商品的「機會成本不同」，仍應各自專精於自己「機會成本較低」的商品進行專業分工與貿易（即「比較利益法則」），如此雙方總產量都會增加、彼此皆能受惠。判斷步驟：①算出兩國各自生產 1 單位商品須放棄多少另一商品（機會成本）；②機會成本較低者即具備該商品的比較利益。",
                  formula: "比較利益 ＝ 生產該商品的「機會成本較低」者專業生產並交換（兩國皆獲益）",
                  svgCaption: "比較利益法則判讀三步驟：產能表 → 機會成本表 → 專業分工",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較利益法則判讀三步驟圖">
  <defs>
    <marker id="jhso9-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">比較利益法則：算「機會成本」而非只看絕對產量</text>
  <rect x="20" y="50" width="132" height="148" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <rect x="174" y="50" width="132" height="148" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <rect x="328" y="50" width="132" height="148" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <line x1="152" y1="124" x2="172" y2="124" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso9-u6-m1)"/>
  <line x1="306" y1="124" x2="326" y2="124" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso9-u6-m1)"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="86" y="74" font-weight="700" fill="#1d4ed8">① 每日最大產能</text>
    <text x="86" y="102">甲國：10晶片 或 20成衣</text>
    <text x="86" y="128">乙國：4晶片 或 16成衣</text>
    <text x="86" y="156" fill="#475569">甲國兩項產量皆高</text>
    <text x="86" y="176" fill="#475569">（皆有絕對利益）</text>
    <text x="240" y="74" font-weight="700" fill="#92400e">② 算 1 晶片成本</text>
    <text x="240" y="102" font-weight="700" fill="#1d4ed8">甲：20÷10 ＝ 2成衣</text>
    <text x="240" y="128">乙：16÷4 ＝ 4成衣</text>
    <text x="240" y="156">算 1 成衣成本：</text>
    <text x="240" y="176" font-weight="700" fill="#166534">甲 0.5 ＞ 乙 0.25 晶片</text>
    <text x="394" y="74" font-weight="700" fill="#166534">③ 比較利益分工</text>
    <text x="394" y="106" font-weight="700" fill="#1d4ed8">甲國專產：晶片</text>
    <text x="394" y="134" font-weight="700" fill="#166534">乙國專產：成衣</text>
    <text x="394" y="164" fill="#475569">彼此交換後</text>
    <text x="394" y="182" font-weight="700" fill="#0f766e">兩國總消費皆增加！</text>
    <text x="240" y="230" font-size="10.5" fill="#475569">必考鐵則：甲若在 A 有比較利益，乙必在 B 有比較利益（兩人不會同占兩項）</text>
  </g>
</svg>`
                },
                {
                  heading: "匯率升值與貶值對進出口、旅遊之影響",
                  content:
                    "「匯率」是兩國貨幣的兌換比率（例：1 美元兌 32 元新台幣）。當換 1 美元所需的新台幣「減少」（如 32 元 → 30 元），代表新台幣「升值」（美元貶值）：此時台灣進口商品變便宜、國人出國旅遊與留學更划算，但台灣出口商品以外幣計價變貴、不利出口商。反之，當換 1 美元所需新台幣「增加」（如 30 元 → 33 元），代表新台幣「貶值」：此時有利台灣出口商報價競爭力與吸引外國觀光客，但進口原物料與物價上漲、不利進口商與出國旅遊。",
                  formula: "台幣升值（32→30）：利進口、出國，不利出口 ｜ 台幣貶值（30→33）：利出口、外客來台，不利進口",
                  svgCaption: "新台幣對美元匯率升值與貶值之雙面影響對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="匯率升值與貶值影響對照圖">
  <defs>
    <marker id="jhso9-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#16a34a"/>
    </marker>
    <marker id="jhso9-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">新台幣對美元匯率變動：升值 vs. 貶值影響</text>
  <rect x="24" y="48" width="204" height="186" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="252" y="48" width="204" height="186" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="126" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">新台幣升值（變值錢）</text>
    <text x="126" y="94" text-anchor="middle" font-weight="700" fill="#15803d">1 美元：32 元 → 30 元</text>
    <text x="38" y="124">✔ 進口商：進貨成本變低</text>
    <text x="38" y="148">✔ 國人出國／網購外貨划算</text>
    <text x="38" y="172">✔ 減緩輸入性通貨膨脹</text>
    <text x="38" y="200" fill="#dc2626">✘ 出口商：收美元換回台幣變少</text>
    <text x="38" y="220" fill="#dc2626">✘ 外國觀光客來台變貴</text>
    <text x="354" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">新台幣貶值（變便宜）</text>
    <text x="354" y="94" text-anchor="middle" font-weight="700" fill="#dc2626">1 美元：30 元 → 33 元</text>
    <text x="266" y="124">✔ 出口商：外幣報價更具競爭力</text>
    <text x="266" y="148">✔ 出口收美元換回更多台幣</text>
    <text x="266" y="172">✔ 吸引外國觀光客來台消費</text>
    <text x="266" y="200" fill="#dc2626">✘ 進口石油與原物料變貴</text>
    <text x="266" y="220" fill="#dc2626">✘ 國人出國留學與旅遊變貴</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "認識通貨膨脹與常見理財工具的風險報酬配置，並辨別主要政府間國際組織（IGO）與非政府組織（NGO）。",
              quickCheck: "同樣是國際組織，聯合國（UN）、世界貿易組織（WTO）與無國界醫生（MSF）在成員性質與功能上有何不同？",
              keyPoints: [
                {
                  heading: "通貨膨脹與個人投資理財風險配置",
                  content:
                    "「通貨膨脹（Inflation）」是指一般物價水準持續且普遍地上漲，導致貨幣「實質購買力下降」（同樣 100 元買到的東西變少），對固定領薪族與現金存款者不利。為對抗通膨與累積資產，常見理財工具須權衡「報酬率、風險與流動性」：銀行定存風險最低但報酬低；政府公債／債券風險中低、收益穩定；共同基金／ETF 透過分散投資降低個股風險；股票潛在報酬高但價格波動大。理財鐵則為「不要把雞蛋放在同一個籃子裡（分散風險）」，且須防範高報酬零風險詐騙。",
                  formula: "通膨 → 物價持續上漲、貨幣購買力下降 ｜ 風險與報酬呈正相關：定存 ＜ 債券 ＜ 基金/ETF ＜ 股票",
                  svgCaption: "常見投資理財工具之風險與預期報酬階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="理財工具風險與報酬階梯圖">
  <defs>
    <marker id="jhso9-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">投資理財原則：預期報酬越高，承擔風險通常越大</text>
  <line x1="66" y1="212" x2="438" y2="212" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u6-m4)"/>
  <line x1="66" y1="212" x2="66" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhso9-u6-m4)"/>
  <line x1="88" y1="194" x2="412" y2="66" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="116" cy="182" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <circle cx="206" cy="146" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <circle cx="298" cy="110" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <circle cx="388" cy="76" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="56" y="54" text-anchor="end" font-weight="700">報酬</text>
    <text x="436" y="218" text-anchor="end" font-weight="700">風險（波動度）</text>
    <text x="116" y="186" text-anchor="middle" font-weight="700" fill="#166534">定存</text>
    <text x="116" y="206" text-anchor="middle" fill="#475569">低風險低息</text>
    <text x="206" y="150" text-anchor="middle" font-weight="700" fill="#1d4ed8">債券</text>
    <text x="206" y="172" text-anchor="middle" fill="#475569">固定配息</text>
    <text x="298" y="114" text-anchor="middle" font-weight="700" fill="#92400e">ETF</text>
    <text x="298" y="136" text-anchor="middle" fill="#475569">分散個股風險</text>
    <text x="388" y="80" text-anchor="middle" font-weight="700" fill="#991b1b">股票</text>
    <text x="388" y="102" text-anchor="middle" fill="#475569">高報酬高波動</text>
    <text x="240" y="246" text-anchor="middle" font-weight="700" fill="#dc2626">反詐警語：標榜「保證高獲利、零風險」必為金融詐騙！</text>
  </g>
</svg>`
                },
                {
                  heading: "重要國際組織（IGO vs. NGO）與台灣參與現況",
                  content:
                    "國際組織依成員性質分為「政府間國際組織（IGO，成員為主權國家或經濟體）」與「非政府國際組織（NGO，由民間個人或團體跨國組成）」。重要 IGO 包括：聯合國（UN，維護和平人權）、世界衛生組織（WHO，全球防疫醫療）、世界貿易組織（WTO，降低關稅與調解貿易爭端，台灣以「台澎金馬個別關稅領域」為正式會員）、亞太經濟合作會議（APEC，台灣為正式會員）。重要 NGO 如無國界醫生（MSF）、綠色和平（Greenpeace）、國際紅十字會，不受外交政治限制，台灣民間團體高度活躍。",
                  formula: "IGO（政府間）：UN・WHO・WTO（台灣正式會員）・APEC ｜ NGO（民間）：無國界醫生・綠色和平",
                  svgCaption: "政府間國際組織（IGO）與非政府國際組織（NGO）分類與台灣參與圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="國際組織IGO與NGO分類圖">
  <defs>
    <marker id="jhso9-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">國際組織分類：政府間（IGO）vs. 非政府（NGO）</text>
  <rect x="24" y="48" width="212" height="186" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="252" y="48" width="204" height="186" rx="8" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.5"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="130" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">政府間國際組織（IGO）</text>
    <text x="36" y="98">・成員：國家政府或關稅經濟體</text>
    <text x="36" y="122">・UN：維持和平、安全理事會</text>
    <text x="36" y="146">・WHO：全球公衛與防疫合作</text>
    <text x="36" y="170" font-weight="700" fill="#1e40af">・WTO：降關稅與貿易爭端（台會員）</text>
    <text x="36" y="194" font-weight="700" fill="#1e40af">・APEC：亞太經合會（台會員）</text>
    <text x="36" y="218" fill="#475569">・EU：歐洲區域經濟政治整合</text>
    <text x="354" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">非政府國際組織（NGO）</text>
    <text x="264" y="98">・成員：跨國民間團體與個人</text>
    <text x="264" y="122">・特色：非營利、較不受外交限制</text>
    <text x="264" y="146">・無國界醫生（MSF）：戰地醫療</text>
    <text x="264" y="170">・綠色和平：環境與氣候倡議</text>
    <text x="264" y="194">・國際特赦組織：人權救援</text>
    <text x="264" y="218" font-weight="700" fill="#0f766e">・台灣民間廣泛參與貢獻國際</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中公民「雙贏貿易條件區間計算」與「名目 GDP vs. 實質 GDP（扣除物價膨脹）」。",
              quickCheck: "[超綱延伸] 甲國產 1 晶片成本為 2 成衣，乙國產 1 晶片成本為 4 成衣；則兩國以「1 晶片換幾件成衣」的比率交易，才能讓雙方都賺到？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 比較利益之「雙贏貿易條件區間」",
                  content:
                    "在比較利益分工後，兩國還必須議定合理的「貿易條件（交換比率）」才會願意交易。雙贏的黃金區間必「介於兩國各自的機會成本之間」：例如甲國生產 1 晶片的機會成本是 2 件成衣，乙國是 4 件成衣，則甲國專產晶片並出口，只要換回超過 2 件成衣就比自己生產成衣划算；乙國進口 1 晶片只要付出少於 4 件成衣就比自己造晶片省力。因此，雙贏貿易條件區間為「2 件成衣 ＜ 1 晶片 ＜ 4 件成衣」（如 1 晶片換 3 件成衣）。",
                  formula: "雙贏貿易條件區間：低成本國機會成本 ＜ 交易比率 ＜ 高成本國機會成本",
                  svgCaption: "比較利益分工後之雙贏貿易條件數線區間示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙贏貿易條件區間數線圖">
  <defs>
    <marker id="jhso9-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">雙贏貿易條件區間（1 單位晶片可換幾件成衣）</text>
  <line x1="46" y1="138" x2="434" y2="138" stroke="#334155" stroke-width="2.5" marker-end="url(#jhso9-u6-m6)"/>
  <rect x="164" y="114" width="152" height="48" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
  <circle cx="164" cy="138" r="5" fill="#2563eb"/>
  <circle cx="316" cy="138" r="5" fill="#dc2626"/>
  <circle cx="240" cy="138" r="5" fill="#15803d"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle" fill="#1e293b">
    <text x="164" y="96" font-weight="700" fill="#1d4ed8">甲國成本：2 成衣</text>
    <text x="316" y="96" font-weight="700" fill="#dc2626">乙國成本：4 成衣</text>
    <text x="240" y="132" font-weight="700" fill="#166534">雙贏區間（2～4）</text>
    <text x="240" y="152" font-weight="700" fill="#15803d">例：1 晶片換 3 成衣</text>
    <text x="102" y="182" fill="#dc2626">＜ 2：甲國虧本不換</text>
    <text x="378" y="182" fill="#dc2626">＞ 4：乙國虧本不換</text>
    <text x="240" y="218" font-size="11" fill="#475569">口訣：交換比率落在「兩國機會成本之間」，雙方皆可突破各自生產可能曲線！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 名目 GDP vs. 實質 GDP 與史地公跨科統整",
                  content:
                    "衡量一國經濟規模常用「國內生產毛額（GDP）」，指一國境內一年內所有「最終商品與勞務」的市場總價值（不含二手交易、中間原料與非法地下經濟）。「名目 GDP」以當年度物價計算，可能因通膨虛胖；「實質 GDP」則以固定基期物價計算，剔除物價上漲灌水，才能真正反映實質產出成長。會考壓軸題組常結合「歷史（殖民／冷戰背景）＋地理（氣候資源位置）＋公民（貿易比較利益／匯率／國際組織）」，讀題時務必先定位時空與因果鏈。",
                  formula: "名目 GDP（當期價）含通膨影響 ｜ 實質 GDP（基期價）＝ 真實經濟成長率指標",
                  svgCaption: "名目 GDP 與實質 GDP 剔除通膨概念及史地公跨科整合架構",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="名目與實質GDP與跨科整合圖">
  <defs>
    <marker id="jhso9-u6-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">GDP 真實成長判讀與會考史地公跨科統整架構</text>
  <rect x="24" y="48" width="204" height="178" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="252" y="48" width="204" height="178" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <g class="svg-anno" font-size="10.5" fill="#1e293b">
    <text x="126" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">名目 GDP vs. 實質 GDP</text>
    <text x="36" y="100">・GDP 僅計「境內、當期、最終」</text>
    <text x="36" y="124">・名目 ＝ 當期產量 × 當期物價</text>
    <text x="36" y="148">・實質 ＝ 當期產量 × 基期物價</text>
    <text x="36" y="174" font-weight="700" fill="#6d28d9">・若產量不變但物價漲 10%：</text>
    <text x="36" y="198" fill="#dc2626">  名目漲 10%，實質成長 ＝ 0%！</text>
    <text x="354" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">會考跨科題組破題三軸</text>
    <text x="264" y="102" font-weight="700" fill="#b45309">1. 歷史軸（縱向時間）：</text>
    <text x="272" y="122">殖民、戰後冷戰、制度淵源</text>
    <text x="264" y="148" font-weight="700" fill="#15803d">2. 地理軸（橫向空間）：</text>
    <text x="272" y="168">緯度氣候、資源分布、碳足跡</text>
    <text x="264" y="194" font-weight="700" fill="#1d4ed8">3. 公民軸（制度經濟）：</text>
    <text x="272" y="214">供需匯率、比較利益、WTO/UN</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "看匯率數字「變小」其實是本國貨幣「升值」！",
              subtitle: "會考公民匯率題最容易直覺看反的陷阱",
              headers: ["匯率報價變化（1 美元兌新台幣）", "新台幣強弱變化", "受惠族群"],
              rows: [
                ["32 元 → 29 元（數字變小）", "新台幣「升值」（花較少台幣換 1 美元）", "進口商、出國旅遊留學族"],
                ["29 元 → 33 元（數字變大）", "新台幣「貶值」（花較多台幣換 1 美元）", "出口商、台灣觀光旅遊業"]
              ],
              tip: "不要只背數字大小！直接代入一句話：「買 1 美元從 32 元變 30 元，台幣變值錢了＝升值！」絕不會搞反。"
            },
            {
              title: "GDP（國內）vs. 哪些項目「不計入」GDP？",
              subtitle: "會考與高中先修經濟高頻辨析題",
              headers: ["經濟活動範例", "是否計入台灣當年度 GDP？", "判斷依據"],
              rows: [
                ["外籍工程師在台灣新竹工作領薪", "計入（屬於台灣境內生產）", "GDP 採「屬地原則」（境內即算）"],
                ["台灣人購買去年出廠的二手汽車", "不計入（去年生產時已計過）", "避免重複計算，僅計當期新產出"],
                ["自家免費煮飯做家事、地下賭博", "不計入（無市場交易或非法）", "GDP 僅計入合法市場交易產值"]
              ],
              tip: "記住 GDP 四關鍵字：「境內（屬地）、當期、最終、合法市場交易」。"
            }
          ],
          questions: [
            {
              id: "jh9-2-u3-q1",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "甲國與乙國皆生產筆記型電腦與運動鞋。甲國每小時可產 6 台筆電或 12 雙鞋；乙國每小時可產 2 台筆電或 8 雙鞋。依據「比較利益法則」，兩國應如何專業分工進行貿易才能雙贏？",
              options: [
                { label: "A", text: "甲國專業生產筆電、乙國專業生產運動鞋" },
                { label: "B", text: "甲國專業生產運動鞋、乙國專業生產筆電" },
                { label: "C", text: "甲國同時生產兩者，完全不需要與乙國貿易" },
                { label: "D", text: "乙國同時具備兩項商品的比較利益" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "計算生產 1 台筆電的機會成本：甲國 ＝ 12 ÷ 6 ＝ 2 雙鞋；乙國 ＝ 8 ÷ 2 ＝ 4 雙鞋。甲國成本較低，故甲國在筆電具比較利益。",
                  "計算生產 1 雙鞋的機會成本：甲國 ＝ 6 ÷ 12 ＝ 0.5 台筆電；乙國 ＝ 2 ÷ 8 ＝ 0.25 台筆電。乙國成本較低，故乙國在運動鞋具比較利益。"
                ],
                conceptBasis: "各國應專業生產自身「機會成本較低」的商品，再透過貿易互惠。",
                formula: "1 筆電成本：甲(2鞋) ＜ 乙(4鞋) → 甲產筆電、乙產運動鞋",
                optionAnalysis: {
                  A: "正確！甲國產筆電、乙國產運動鞋皆符合最低機會成本原則。",
                  B: "此分工反而讓兩國各自生產機會成本較高的商品，總產量下降。",
                  C: "甲國雖有兩項絕對利益，但分工貿易仍可增加雙方總消費量。",
                  D: "兩國不可能由同一國包辦兩項商品的比較利益。"
                }
              }
            },
            {
              id: "jh9-2-u3-q2",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "近半年來，新台幣對日圓的匯率由 1 日圓兌 0.25 元新台幣，變動為 1 日圓兌 0.20 元新台幣。假設日本當地商品日圓定價不變，此匯率變化對台灣民眾與企業的影響，下列何者正確？",
              options: [
                { label: "A", text: "新台幣對日圓貶值，台灣民眾赴日旅遊花費大幅增加" },
                { label: "B", text: "新台幣對日圓升值，台灣進口日本商品與赴日旅遊更划算" },
                { label: "C", text: "日圓對新台幣升值，有助台灣農產品大量出口至日本" },
                { label: "D", text: "兩國匯率變動對觀光與進出口皆無任何影響" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "買 1 日圓所需的新台幣由 0.25 元降為 0.20 元，代表新台幣變值錢了（新台幣對日圓升值、日圓貶值）。",
                  "台幣升值使台灣進口日本商品與赴日旅遊的台幣成本下降，對進口商與赴日旅客有利。"
                ],
                conceptBasis: "兌換同額外幣所需本幣減少 ＝ 本幣升值，有利進口與出國旅遊。",
                formula: "1 日圓：0.25 → 0.20 台幣 ＝ 台幣升值 → 利進口與赴日旅遊",
                optionAnalysis: {
                  A: "方向判反，新台幣是升值而非貶值。",
                  B: "正確！新台幣升值使赴日旅遊與進口日貨變便宜。",
                  C: "日圓實為貶值，台灣商品在日本售價相對變貴，反不利對日出口。",
                  D: "匯率直接改變跨國價格，對貿易與觀光影響甚鉅。"
                }
              }
            },
            {
              id: "jh9-2-u3-q3",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "台灣目前以「台澎金馬個別關稅領域」名義成為下列哪一個政府間國際組織（IGO）的正式會員，並可透過該組織的爭端解決機制處理跨國關稅與貿易摩擦？",
              options: [
                { label: "A", text: "聯合國安全理事會（UNSC）" },
                { label: "B", text: "世界貿易組織（WTO）" },
                { label: "C", text: "無國界醫生組織（MSF）" },
                { label: "D", text: "歐洲聯盟（EU）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "世界貿易組織（WTO）負責推動全球貿易自由化、降低關稅與調解國際貿易爭端。",
                  "我國於 2002 年起以「台澎金馬個別關稅領域」正式加入 WTO，享有會員權利與義務。"
                ],
                conceptBasis: "WTO 為專責貿易與關稅爭端的政府間國際組織，台灣為正式會員。",
                formula: "台澎金馬個別關稅領域 ＋ 貿易關稅爭端 ＝ 世界貿易組織（WTO）",
                optionAnalysis: {
                  A: "我國並非聯合國安理會成員。",
                  B: "正確！我國為 WTO 正式會員。",
                  C: "無國界醫生屬於人道醫療非政府國際組織（NGO）。",
                  D: "歐盟為歐洲區域整合組織，台灣非其會員。"
                }
              }
            },
            {
              id: "jh9-2-u3-q4",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考跨科整合題",
              stem: "【史地公跨科】20 世紀後半，某區域多國擺脫歐洲殖民獨立後，仍因歷史遺留的單一可可出口經濟陷入貧困，且地處赤道高溫多雨帶；近年當地農民組成合作社並取得國際民間「公平貿易」認證，保障最低收購價。上述情境依序連結了哪三項社會科核心概念？",
              options: [
                { label: "A", text: "去殖民化（歷史）→ 漠南非洲熱帶栽培業（地理）→ 跨國 NGO 與永續消費（公民）" },
                { label: "B", text: "十字軍東征（歷史）→ 歐洲溫帶海洋氣候（地理）→ 獨占市場管制（公民）" },
                { label: "C", text: "雅典民主政治（歷史）→ 北極海冰消融（地理）→ 聯邦憲法三權分立（公民）" },
                { label: "D", text: "工業革命蒸汽機（歷史）→ 澳洲大自流盆地（地理）→ 銀行定存利率（公民）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "「20 世紀後半擺脫歐洲殖民獨立」對應歷史科的戰後亞非去殖民化。",
                  "「赤道高溫多雨帶、單一可可出口」對應地理科的西非漠南非洲熱帶栽培業。",
                  "「國際民間公平貿易認證與保障小農收購價」對應公民科的跨國 NGO、全球倫理與永續責任消費。"
                ],
                conceptBasis: "會考跨科統整須同步對焦時間背景（史）、空間環境（地）與制度經濟（公）。",
                formula: "去殖民化（史）＋ 西非熱帶栽培業（地）＋ 公平貿易 NGO（公）",
                optionAnalysis: {
                  A: "正確！三科概念與題幹線索完全精準吻合。",
                  B: "十字軍、溫帶海洋與獨占管制皆與西非可可農情境不符。",
                  C: "雅典、北極與三權分立皆與題意無關。",
                  D: "蒸汽機、澳洲盆地與定存利率皆偏離題旨。"
                }
              }
            },
            {
              id: "jh9-2-u3-q5",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・雙贏貿易條件區間",
              stem: "[超綱延伸] 承比較利益分析：若甲國生產 1 單位晶片的機會成本為 2 件成衣，乙國生產 1 單位晶片的機會成本為 5 件成衣。兩國專業分工後進行貿易，下列哪一項「交換比率（貿易條件）」能讓甲、乙兩國同時獲利？",
              options: [
                { label: "A", text: "1 單位晶片交換 1.5 件成衣" },
                { label: "B", text: "1 單位晶片交換 3.5 件成衣" },
                { label: "C", text: "1 單位晶片交換 5.5 件成衣" },
                { label: "D", text: "1 單位晶片交換 6.0 件成衣" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "甲國產 1 晶片成本為 2 成衣，故甲國出口 1 晶片至少要換回超過 2 件成衣才划算。",
                  "乙國自產 1 晶片須犧牲 5 件成衣，故乙國進口 1 晶片付出的代價必須少於 5 件成衣才划算。",
                  "雙贏貿易條件區間為「2 件成衣 ＜ 1 晶片 ＜ 5 件成衣」，選項中僅 3.5 件成衣落於區間內。"
                ],
                conceptBasis: "雙贏貿易條件必介於兩國各自的機會成本之間。",
                formula: "2 ＜ 3.5 ＜ 5 ⇒ 1 晶片換 3.5 成衣，甲乙雙贏",
                optionAnalysis: {
                  A: "1.5 ＜ 2，甲國出口晶片換回的成衣比自己生產還少，甲國不願交易。",
                  B: "正確！3.5 介於 2 與 5 之間，甲國多賺 1.5 成衣、乙國省下 1.5 成衣。",
                  C: "5.5 ＞ 5，乙國不如自己生產晶片，乙國不願交易。",
                  D: "6.0 ＞ 5，乙國虧本不願交易。"
                }
              }
            },
            {
              id: "jh9-2-u3-q6",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・名目與實質 GDP",
              stem: "[超綱延伸] 某國僅生產一種商品「麵包」。去年（基期）生產 1,000 個麵包、每個售價 50 元；今年產量維持 1,000 個不變，但因通貨膨脹每個售價漲為 60 元。請問該國今年的「名目 GDP」與「實質 GDP」分別為多少元？",
              options: [
                { label: "A", text: "名目 GDP 60,000 元、實質 GDP 50,000 元" },
                { label: "B", text: "名目 GDP 50,000 元、實質 GDP 60,000 元" },
                { label: "C", text: "名目 GDP 60,000 元、實質 GDP 60,000 元" },
                { label: "D", text: "名目 GDP 50,000 元、實質 GDP 50,000 元" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "名目 GDP 以「當年度物價」計算 ＝ 1,000 × 60 ＝ 60,000 元。",
                  "實質 GDP 以「基期物價（50 元）」計算 ＝ 1,000 × 50 ＝ 50,000 元，顯示剔除通膨後實質產出零成長。"
                ],
                conceptBasis: "名目 GDP 用當期價（含通膨），實質 GDP 用基期價（反映真實產量）。",
                formula: "名目 ＝ 1000 × 60 ＝ 60,000；實質 ＝ 1000 × 50 ＝ 50,000",
                optionAnalysis: {
                  A: "正確！名目 60,000 元、實質 50,000 元。",
                  B: "將名目與實質的計算物價顛倒。",
                  C: "實質 GDP 漏掉以基期物價剔除通膨。",
                  D: "名目 GDP 應以當期售價 60 元計算，而非基期 50 元。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
