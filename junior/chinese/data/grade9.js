/* 國中國文九年級（九上＋九下・會考總複習與高中銜接）完整講義與題庫資料 — 108 課綱 */
window.JH_CHINESE_DATA_G9 = {
  gradeId: "jh9",
  gradeLabel: "九年級國文",
  semesters: [
    {
      semesterId: "jh9-1",
      semesterLabel: "九上",
      bookTitle: "國中國文九上：會考經典長古文與白話雙文本跨篇比較",
      units: [
        /* ==================== Unit 1: jh9-1-u1 (Ch1) ==================== */
        {
          id: "jh9-1-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中國文",
          track: "會考總複習",
          code: "Ch1",
          title: "會考必考經典長古文（上）：〈岳陽樓記〉與〈醉翁亭記〉",
          subtitle: "北宋貶謫雙璧：寫景、抒情與議論的雙層結構與民本胸襟",
          examTags: ["岳陽樓記", "醉翁亭記", "貶謫文學", "先憂後樂", "與民同樂", "對比寫景"],
          summary:
            "本單元聚焦會考最高頻的北宋雙璧——范仲淹〈岳陽樓記〉與歐陽脩〈醉翁亭記〉。兩篇皆作於慶曆年間貶官之際，卻各自走出截然不同的審美與哲思路線：范仲淹以「霪雨／春和」兩幅對比畫卷鋪墊「不以物喜，不以己悲」與「先天下之憂而憂，後天下之樂而樂」的政治擔當；歐陽脩則以二十一個「也」字層層推進，由山林四時朝暮之景寫到「太守與民同樂」的從容豁達。",
          seniorBridge: {
            title: "銜接高中核心古文：貶謫山水與物我哲思",
            desc: "將國中〈岳陽樓記〉「不以物喜」與〈醉翁亭記〉「與民同樂」的寫景議論結構，延伸至高中核心古文十五篇〈始得西山宴遊記〉、〈赤壁賦〉與〈晚遊六橋待月記〉的空間移步與生命超越。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握〈岳陽樓記〉與〈醉翁亭記〉的寫作背景、公版原文脈絡、核心字詞與基本主旨。",
              keyPoints: [
                {
                  heading: "〈岳陽樓記〉寫作背景與四段結構脈絡",
                  content:
                    "宋仁宗慶曆四年，滕子京貶守巴陵郡，越明年「政通人和，百廢具興」，重修岳陽樓並請同遭貶謫的好友范仲淹作記。全文採「敘事→寫景→抒情→議論」四層推進：首段交代作記緣由；次段總寫洞庭湖「銜遠山，吞長江，浩浩湯湯，橫無際涯」的宏闊氣象，並以「覽物之情，得無異乎」設問啟下；第三、四段分寫「霪雨霏霏」（悲）與「春和景明」（喜）兩種遷客騷人之情；末段則翻轉推出「古仁人之心」——「不以物喜，不以己悲」，以「先天下之憂而憂，後天下之樂而樂」收束全篇，既勸勉友人，亦自明心志。",
                  formula: "敘事（重修作記）→ 總寫（巴陵勝狀）→ 對比（陰雨悲／晴明喜）→ 議論（古仁人・先憂後樂）",
                  svgCaption: "〈岳陽樓記〉四段結構與情感轉折圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="岳陽樓記四段結構與情感轉折圖">
  <defs>
    <marker id="jh9-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈岳陽樓記〉寫景與議論推進架構</text>
  <rect x="20" y="46" width="94" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="67" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">一、敘事</text>
  <text x="67" y="92" text-anchor="middle" font-size="11" fill="#0c4a6e">政通人和重修</text>
  <line x1="114" y1="77" x2="134" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u1-m1)"/>
  <rect x="138" y="46" width="94" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="185" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">二、總寫</text>
  <text x="185" y="92" text-anchor="middle" font-size="11" fill="#1e40af">銜遠山吞長江</text>
  <line x1="232" y1="64" x2="254" y2="56" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u1-m1)"/>
  <line x1="232" y1="90" x2="254" y2="108" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u1-m1)"/>
  <rect x="258" y="40" width="96" height="44" rx="7" fill="#e2e8f0" stroke="#64748b"/>
  <text x="306" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">三、霪雨霏霏</text>
  <text x="306" y="75" text-anchor="middle" font-size="10" fill="#475569">感極而悲（憂讒）</text>
  <rect x="258" y="92" width="96" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="306" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">四、春和景明</text>
  <text x="306" y="127" text-anchor="middle" font-size="10" fill="#78350f">喜洋洋（寵辱忘）</text>
  <line x1="354" y1="62" x2="374" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u1-m1)"/>
  <line x1="354" y1="114" x2="374" y2="94" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u1-m1)"/>
  <rect x="378" y="52" width="84" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="420" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">五、議論</text>
  <text x="420" y="96" text-anchor="middle" font-size="10" fill="#14532d">不以物喜</text>
  <text x="420" y="112" text-anchor="middle" font-size="10" fill="#14532d">先憂後樂</text>
  <g class="svg-anno">
    <rect x="24" y="156" width="432" height="84" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="179" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">關鍵轉折句：「覽物之情，得無異乎？」（承上啟下）</text>
    <text x="240" y="201" text-anchor="middle" font-size="11" fill="#78350f">遷客騷人：隨外在景物陰晴與個人去留而悲喜（受制於物）</text>
    <text x="240" y="223" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">古仁人之心：居廟堂之高憂其民，處江湖之遠憂其君（超越物境）</text>
  </g>
</svg>`
                },
                {
                  heading: "〈醉翁亭記〉剝筍層遞與「樂」字主軸",
                  content:
                    "歐陽脩貶任滁州太守時作〈醉翁亭記〉，全文以「樂」字為靈魂，開篇用「剝筍法」（層層縮焦空間）：由「環滁皆山也」→「西南諸峰」→「林壑尤美者，琅邪也」→「釀泉」→「有亭翼然臨於泉上者，醉翁亭也」，自然引出「醉翁之意不在酒，在乎山水之間也」。第二段寫山間朝暮（日出林霏開、雲歸巖穴暝）與四時（野芳發、佳木秀、風霜高潔、水落石出）之景；第三段寫滁人遊、太守宴、眾賓歡、太守醉；末段由「禽鳥之樂」→「人之樂」→「太守之樂其樂」，揭示「與民同樂」的為政境界。",
                  formula: "空間剝筍：環滁皆山 → 西南諸峰 → 琅邪 → 釀泉 → 醉翁亭；三層之樂：禽鳥樂 → 滁人樂 → 太守樂其樂",
                  svgCaption: "〈醉翁亭記〉空間剝筍焦點縮放圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="醉翁亭記空間剝筍焦點縮放圖">
  <defs>
    <linearGradient id="jh9-u1-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈醉翁亭記〉剝筍法空間層層聚焦</text>
  <rect x="24" y="42" width="432" height="156" rx="10" fill="url(#jh9-u1-g1)" stroke="#0284c7"/>
  <text x="38" y="62" font-size="11" font-weight="700" fill="#0369a1">1. 環滁皆山也（全景）</text>
  <rect x="54" y="70" width="372" height="118" rx="9" fill="#f0fdf4" stroke="#16a34a"/>
  <text x="68" y="90" font-size="11" font-weight="700" fill="#166534">2. 西南諸峰 → 琅邪山（定方位）</text>
  <rect x="86" y="98" width="308" height="80" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <text x="100" y="118" font-size="11" font-weight="700" fill="#854d0e">3. 釀泉：漸聞水聲潺潺（聽覺引導）</text>
  <rect x="126" y="126" width="228" height="42" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="151" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">4. 醉翁亭：翼然臨於泉上（核心）</text>
  <g class="svg-anno">
    <rect x="28" y="208" width="424" height="36" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">寫作技巧：由大而小、由遠而近「剝筍法」，搭配 21 個「也」字營造從容韻味</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈岳陽樓記〉中「遷客騷人」的心情為何會隨天氣起伏？〈醉翁亭記〉中歐陽脩所謂「醉翁之意不在酒」，他真正沉醉的是什麼？"
            },
            standard: {
              focus: "精析兩篇的寫景對比技法、關鍵文言實詞與虛詞用法，並比較范仲淹與歐陽脩的貶謫心境異同。",
              keyPoints: [
                {
                  heading: "〈岳陽樓記〉陰晴雙景的感官摹寫與駢散交錯",
                  content:
                    "范仲淹在寫景段落巧妙融合視覺、聽覺與動態摹寫：陰雨段以「濁浪排空、日星隱曜、山岳潛形、薄暮冥冥、虎嘯猿啼」營造壓抑孤寂，引出「去國懷鄉，憂讒畏譏」的悲情；晴明段則以「春和景明、波瀾不驚、上下天光、一碧萬頃、沙鷗翔集、錦鱗游泳、岸芷汀蘭、郁郁青青、浮光躍金、靜影沉璧」呈現開闊生機，引出「心曠神怡，寵辱偕忘」的喜悅。句式上採「散句敘事、駢句寫景」（大量四字對偶），節奏鏗鏘，形成強烈的明暗反差。",
                  formula: "霪雨（暗色＋猛獸哀啼→悲） vs. 春和（亮色＋鳥魚香草→喜）＝ 雙重鋪墊反襯「不以物喜，不以己悲」",
                  svgCaption: "〈岳陽樓記〉陰雨與晴明寫景對比矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="岳陽樓記陰雨與晴明寫景對比矩陣圖">
  <defs>
    <marker id="jh9-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈岳陽樓記〉陰晴雙景對比分析</text>
  <rect x="20" y="42" width="212" height="146" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
  <text x="126" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">霪雨霏霏（陰景・悲）</text>
  <text x="32" y="88" font-size="11" fill="#334155">• 視覺：濁浪排空、日星隱曜</text>
  <text x="32" y="108" font-size="11" fill="#334155">• 動態：檣傾楫摧、商旅不行</text>
  <text x="32" y="128" font-size="11" fill="#334155">• 聽覺：虎嘯猿啼（淒厲孤絕）</text>
  <text x="32" y="148" font-size="11" fill="#334155">• 心境：去國懷鄉、憂讒畏譏</text>
  <text x="32" y="170" font-size="11" font-weight="700" fill="#991b1b">→ 滿目蕭然，感極而悲者矣</text>
  <rect x="248" y="42" width="212" height="146" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="354" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">春和景明（晴景・喜）</text>
  <text x="260" y="88" font-size="11" fill="#78350f">• 視覺：上下天光、浮光躍金</text>
  <text x="260" y="108" font-size="11" fill="#78350f">• 動態：沙鷗翔集、錦鱗游泳</text>
  <text x="260" y="128" font-size="11" fill="#78350f">• 嗅聽：郁郁青青、漁歌互答</text>
  <text x="260" y="148" font-size="11" fill="#78350f">• 心境：心曠神怡、寵辱偕忘</text>
  <text x="260" y="170" font-size="11" font-weight="700" fill="#166534">→ 其喜洋洋者矣（仍受物牽）</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">會考高頻陷阱：「浮光躍金」寫月夜微波閃動（動景），「靜影沉璧」寫無風月影倒映（靜景）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#047857">兩段皆屬「遷客騷人」層次，目的在反襯末段「古仁人」不為外物所動的更高境界</text>
  </g>
</svg>`
                },
                {
                  heading: "〈醉翁亭記〉三層之樂與兩篇貶謫心境對讀",
                  content:
                    "〈醉翁亭記〉末段「人知從太守遊而樂，而不知太守之樂其樂也」是全篇詩眼：禽鳥只知山林之樂，不知人之樂；滁州百姓只知隨太守出遊之樂，卻不知太守正是因為「看見百姓安居樂業」而感到快樂。將兩篇並讀：范仲淹雖身處貶謫，仍時刻繫念廟堂與蒼生，展現儒家剛毅的「憂患承擔」；歐陽脩則以輕鬆自適的筆調寫治理有成後的民安物阜，將貶謫的失意化為「與民同樂」的寬厚從容。兩者表現手法一莊嚴、一灑脫，核心皆是北宋士大夫的民本關懷。",
                  formula: "范仲淹（憂患意識・剛毅擔當） vs. 歐陽脩（與民同樂・豁達從容）→ 同歸儒家「民本濟世」精神",
                  svgCaption: "〈岳陽樓記〉與〈醉翁亭記〉貶謫心境與文風對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="岳陽樓記與醉翁亭記對照圖">
  <defs>
    <marker id="jh9-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">北宋貶謫雙璧：三層之樂與民本精神對照</text>
  <rect x="20" y="44" width="208" height="126" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="124" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">范仲淹〈岳陽樓記〉</text>
  <text x="32" y="88" font-size="11" fill="#1e40af">• 寫法：未親臨，據圖寫景生論</text>
  <text x="32" y="108" font-size="11" fill="#1e40af">• 文風：駢散交錯、雄渾莊重</text>
  <text x="32" y="128" font-size="11" fill="#1e40af">• 核心：先天下之憂而憂</text>
  <text x="32" y="148" font-size="11" fill="#1e40af">• 對象：規勸並勉勵貶友滕子京</text>
  <rect x="252" y="44" width="208" height="126" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="356" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">歐陽脩〈醉翁亭記〉</text>
  <text x="264" y="88" font-size="11" fill="#14532d">• 寫法：實地遊覽、剝筍逐層寫</text>
  <text x="264" y="108" font-size="11" fill="#14532d">• 文風：散文為主、21「也」悠揚</text>
  <text x="264" y="128" font-size="11" fill="#14532d">• 核心：太守之樂其樂（與民同樂）</text>
  <text x="264" y="148" font-size="11" fill="#14532d">• 對象：自抒滁州政績與曠達情懷</text>
  <line x1="124" y1="170" x2="210" y2="196" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jh9-u1-m3)"/>
  <line x1="356" y1="170" x2="270" y2="196" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jh9-u1-m3)"/>
  <g class="svg-anno">
    <rect x="86" y="198" width="308" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="240" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">共同底色：慶曆新政受挫貶謫，卻不怨天尤人</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">以民為本、推己及人的北宋士大夫公共承擔</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈醉翁亭記〉第三段描寫「傴僂提攜，往來而不絕者，滁人遊也」，這段熱鬧的百姓出遊景象，暗中反映出什麼政治訊息？"
            },
            advanced: {
              focus: "深入辨析兩篇中的互文、借代、詞類活用與「也／之／而」虛詞語氣，並連結北宋古文運動與亭臺樓閣記體例。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 亭臺樓閣記的「記體」演變與「不以物喜」之互文修辭",
                  content:
                    "[超綱延伸] 唐宋「記」體散文原以紀事、寫景為主，至范仲淹〈岳陽樓記〉與歐陽脩〈醉翁亭記〉，正式確立「以寫景為骨、以議論抒情為魂」的宋代古文新典範（即所謂「以議論為文」）。修辭上，〈岳陽樓記〉名句「不以物喜，不以己悲」運用了高頻必考的「互文見義」：並非「不因外物而喜、不因自己而悲」，而是上下句互相補足，實指「不因外物的好壞與個人的得失而感到欣喜或悲傷」。此外，「居廟堂之高」與「處江湖之遠」分別以「廟堂」（朝廷）、「江湖」（民間貶所）構成借代。",
                  formula: "互文還原：不以（物與己之順逆）而（喜或悲）；借代：廟堂＝朝廷、江湖＝民間、錦鱗＝美麗魚兒",
                  svgCaption: "互文見義拆解與宋代記體散文典範圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="互文見義與記體散文典範圖">
  <defs>
    <marker id="jh9-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 互文見義語義交叉還原圖</text>
  <rect x="40" y="48" width="160" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="120" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">不以「物」（景）</text>
  <rect x="40" y="114" width="160" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="120" y="141" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">不以「己」（遇）</text>
  <rect x="280" y="48" width="160" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="360" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">「喜」（欣喜）</text>
  <rect x="280" y="114" width="160" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="360" y="141" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">「悲」（悲傷）</text>
  <line x1="200" y1="64" x2="276" y2="64" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jh9-u1-m4)"/>
  <line x1="200" y1="76" x2="276" y2="128" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#jh9-u1-m4)"/>
  <line x1="200" y1="130" x2="276" y2="76" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#jh9-u1-m4)"/>
  <line x1="200" y1="142" x2="276" y2="142" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jh9-u1-m4)"/>
  <g class="svg-anno">
    <rect x="28" y="178" width="424" height="64" rx="8" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">完整語義：不因外物好壞與個人際遇順逆，而產生悲喜起伏</text>
    <text x="240" y="220" text-anchor="middle" font-size="10" fill="#475569">同類互文例：〈木蘭詩〉「將軍百戰死，壯士十年歸」、〈岳陽樓記〉「朝暉夕陰」</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#475569">宋代記體特色：由純粹紀事轉向「借樓亭寄託政治理想與哲理」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 〈醉翁亭記〉二十一個「也」字語氣與「而」字虛詞功能",
                  content:
                    "[超綱延伸] 歐陽脩在〈醉翁亭記〉全篇連用二十一個「也」字，卻毫無重複滯澀之感，關鍵在於其語氣層次分明：開篇連用表判斷與介紹（「環滁皆山也」「名之者誰？太守自謂也」），中段轉為抒情讚歎（「樂亦無窮也」），末段則呈現娓娓道來的餘韻（「太守謂誰？廬陵歐陽脩也」）。同時，文中高頻出現的虛詞「而」承擔四種語法關係：並列（「溪深而魚肥」）、承接（「日出而林霏開」）、修飾（「雜然而前陳者」）、轉折（「禽鳥知山林之樂，而不知人之樂」），為會考與高中學測必考核心。",
                  formula: "「而」字四功能：並列（且）／承接（就）／修飾（地）／轉折（卻）；「也」字：判斷＋詠歎＋收束餘韻",
                  svgCaption: "〈醉翁亭記〉「而」字四大虛詞功能分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="醉翁亭記而字四大虛詞功能分類圖">
  <defs>
    <marker id="jh9-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 〈醉翁亭記〉「而」字四大語法功能</text>
  <rect x="24" y="44" width="206" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 表並列（而且）</text>
  <text x="127" y="88" text-anchor="middle" font-size="11" fill="#0c4a6e">溪深「而」魚肥／泉香「而」酒洌</text>
  <rect x="250" y="44" width="206" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 表承接（於是、就）</text>
  <text x="353" y="88" text-anchor="middle" font-size="11" fill="#14532d">日出「而」林霏開／飲少輒醉</text>
  <rect x="24" y="124" width="206" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 表修飾（……地）</text>
  <text x="127" y="168" text-anchor="middle" font-size="11" fill="#78350f">雜然「而」前陳者／朝「而」往</text>
  <rect x="250" y="124" width="206" height="68" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">4. 表轉折（但是、卻）</text>
  <text x="353" y="168" text-anchor="middle" font-size="11" fill="#7f1d1d">知山林之樂，「而」不知人之樂</text>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">速判秘訣：前後詞性相同多並列；有時間先後為承接；語意相反必轉折</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請判斷下列兩句「而」字功能是否相同：(1)「泉香而酒洌」；(2)「人知從太守遊而樂，而不知太守之樂其樂也」。"
            }
          },
          confusions: [
            {
              title: "〈岳陽樓記〉與〈醉翁亭記〉高頻易錯字詞辨析",
              compareTable: {
                headers: ["易錯字詞", "本篇正確字義", "常見誤解陷阱"],
                rows: [
                  ["越明年（岳陽樓記）", "到了（第二年）", "誤解為「跨越、超越」"],
                  ["春和景明（岳陽樓記）", "「景」指日光（春風和煦、陽光燦爛）", "誤解為「風景」"],
                  ["薄暮冥冥（岳陽樓記）", "「薄」音ㄅㄛˊ，迫近（接近傍晚）", "誤解為「淡薄、稀薄」"],
                  ["臨溪而漁（醉翁亭記）", "「臨」指靠近、來到；「漁」轉動詞指捕魚", "誤將「漁」當名詞漁夫"]
                ]
              },
              trapAlert: "會考極常考「景」字古義：在「春和景明」、「至若春和景明」與「四時之景不同」中，前者指「日光」，後者才指「景物、景色」，務必依語境區分！"
            },
            {
              title: "「微」「或」「去」「樂」一詞多義辨析",
              compareTable: {
                headers: ["關鍵詞", "詞義一（例句）", "詞義二（例句）"],
                rows: [
                  ["微", "如果沒有（微斯人，吾誰與歸）", "細微、隱微（微風徐來）"],
                  ["去", "離開（去國懷鄉）", "距離（去村四里有森林）"],
                  ["樂（ㄌㄜˋ）", "名詞：快樂（不知人之樂）", "意動動詞：以……為樂（太守之樂其樂也）"],
                  ["屬（ㄓㄨˇ）", "通「囑」，託付（屬予作文以記之）", "類別、隸屬（有良田美池桑竹之屬）"]
                ]
              },
              trapAlert: "「太守之樂其樂也」前一個「樂」是意動動詞（以……為樂），後一個「樂」是名詞（快樂），不可混為一談。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "關於范仲淹〈岳陽樓記〉與歐陽脩〈醉翁亭記〉的文學常識，下列敘述何者正確？",
              options: [
                { label: "A", text: "兩篇皆作於北宋仁宗慶曆年間，作者當時皆處於遭貶外放的仕途逆境" },
                { label: "B", text: "范仲淹親自登臨岳陽樓多日，實地觀察洞庭湖四季晴雨變化後完成此記" },
                { label: "C", text: "歐陽脩自號「醉翁」是因為仕途失意、每日借酒澆愁而荒廢滁州政務" },
                { label: "D", text: "兩篇皆屬唐代古文運動代表作，開創了後世亭臺樓閣記的先河" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "確認寫作背景：慶曆新政失敗後，范仲淹貶守鄧州、歐陽脩貶守滁州，兩人均於貶所寫下千古名篇。",
                  "排除史實錯誤：范仲淹當時在鄧州，並未親臨岳陽樓，而是據滕子京寄來的〈洞庭晚秋圖〉憑想像作記。"
                ],
                conceptBasis: "〈岳陽樓記〉與〈醉翁亭記〉作者生平與寫作背景。",
                optionAnalysis: {
                  A: "正確：兩篇皆作於慶曆五、六年貶官期間，並稱北宋貶謫記體雙璧。",
                  B: "錯誤：范仲淹作記時身在河南鄧州，並未親赴岳陽樓，乃據畫圖構思而成。",
                  C: "錯誤：歐陽脩治理滁州政績清明，百姓安樂，「醉翁之意不在酒，在乎山水之間」與與民同樂，並非借酒消愁荒廢政務。",
                  D: "錯誤：范仲淹與歐陽脩皆為北宋文豪，非唐代作家。"
                }
              }
            },
            {
              id: "jh9-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心字詞辨析",
              stem: "下列各句「」中的字詞解釋，何者完全正確？",
              options: [
                { label: "A", text: "「越」明年，政通人和：超越、勝過" },
                { label: "B", text: "「薄」暮冥冥，虎嘯猿啼：迫近、接近" },
                { label: "C", text: "至若春和「景」明，波瀾不驚：風景、景色" },
                { label: "D", text: "「屬」予作文以記之：屬於、歸屬" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐一核對〈岳陽樓記〉高頻易錯字義。",
                  "「薄暮」之「薄」讀ㄅㄛˊ，意為迫近、接近傍晚，解釋完全正確。"
                ],
                conceptBasis: "〈岳陽樓記〉高頻古漢語實詞辨析。",
                optionAnalysis: {
                  A: "錯誤：「越」在此作動詞「到了、及」解，「越明年」即到了第二年。",
                  B: "正確：「薄」意為迫近，「薄暮」即接近傍晚。",
                  C: "錯誤：「景」在「春和景明」中指「日光」，而非風景。",
                  D: "錯誤：「屬」音ㄓㄨˇ，通「囑」，意為託付、囑託。"
                }
              }
            },
            {
              id: "jh9-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "公版古文精讀",
              passage: {
                title: "范仲淹〈岳陽樓記〉（節錄）",
                meta: "公版古文｜北宋記體名篇",
                blocks: [
                  {
                    label: "選文",
                    body: "嗟夫！予嘗求古仁人之心，或異二者之為，何哉？不以物喜，不以己悲。居廟堂之高，則憂其民；處江湖之遠，則憂其君。是進亦憂，退亦憂；然則何時而樂耶？其必曰：「先天下之憂而憂，後天下之樂而樂」乎！噫！微斯人，吾誰與歸！"
                  }
                ]
              },
              stem: "細讀上文，關於「古仁人之心」與前文「遷客騷人」的差異，下列分析何者最正確？",
              options: [
                { label: "A", text: "古仁人厭惡自然山水，因此刻意避開晴雨景色的干擾" },
                { label: "B", text: "古仁人只有在朝廷擔任高官時才關心百姓，貶官退隱後便不再過問國事" },
                { label: "C", text: "遷客騷人的悲喜受外在陰晴與個人去留左右，而古仁人無論身處順逆進退，心中始終懷抱憂國憂民的擔當" },
                { label: "D", text: "范仲淹感嘆「微斯人，吾誰與歸」，意在責怪滕子京無法達到古仁人的標準" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對比兩類人的心境根源：遷客騷人因霪雨而悲、因晴明而喜（以物喜悲）；古仁人則是「進亦憂，退亦憂」，將天下蒼生置於個人榮辱之上。",
                  "釐清「微斯人，吾誰與歸」的語氣：是自勵兼勉勵友人滕子京共同追隨古仁人風範，而非責怪。"
                ],
                conceptBasis: "〈岳陽樓記〉主旨深化與對比結構分析。",
                optionAnalysis: {
                  A: "錯誤：古仁人並非厭惡山水，而是不讓外境陰晴支配自己的政治節操與情緒。",
                  B: "錯誤：原文「處江湖之遠，則憂其君」，即使退居貶所依然心繫國事。",
                  C: "正確：精準指出「受物境支配」與「超越進退、先憂後樂」的核心差異。",
                  D: "錯誤：此句含蓄自勵並期勉滕子京與自己志同道合，並無責怪之意。"
                }
              }
            },
            {
              id: "jh9-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "公版古文精讀",
              passage: {
                title: "歐陽脩〈醉翁亭記〉（節錄）",
                meta: "公版古文｜北宋散文名篇",
                blocks: [
                  {
                    label: "選文",
                    body: "若夫日出而林霏開，雲歸而巖穴暝，晦明變化者，山間之朝暮也。野芳發而幽香，佳木秀而繁陰，風霜高潔，水落而石出者，山間之四時也。朝而往，暮而歸，四時之景不同，而樂亦無窮也。"
                  }
                ]
              },
              stem: "關於上文描寫山間朝暮與四時景色的手法，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "「日出而林霏開，雲歸而巖穴暝」運用視覺光影對比，勾勒山林早晚明暗交替" },
                { label: "B", text: "「野芳發而幽香」寫春季百花綻放，兼顧視覺與嗅覺摹寫" },
                { label: "C", text: "「佳木秀而繁陰」寫夏季林木茂盛濃蔭，「水落而石出」寫冬季溪水退淺" },
                { label: "D", text: "本段連用大量四字整齊駢句，旨在營造淒涼肅殺的貶官孤寂感" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "檢視本段情感基調：結尾明言「四時之景不同，而樂亦無窮也」，全文充滿欣然自適的愉悅，絕非「淒涼肅殺的孤寂感」。"
                ],
                conceptBasis: "〈醉翁亭記〉四時寫景對應與情感基調判讀。",
                optionAnalysis: {
                  A: "不選（敘述正確）：日出霧散為明，雲歸巖暗為晦，精準寫出朝暮光影變化。",
                  B: "不選（敘述正確）：「野芳發」為視覺，「幽香」為嗅覺，描寫春季生機。",
                  C: "不選（敘述正確）：「佳木秀」為夏，「風霜高潔」為秋，「水落石出」為冬，依春夏秋冬順序排列。",
                  D: "正確（本敘述錯誤）：本段情感明朗愉悅（「樂亦無窮也」），毫無淒涼肅殺之意。"
                }
              }
            },
            {
              id: "jh9-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "句意與邏輯推論",
              passage: {
                title: "歐陽脩〈醉翁亭記〉（末段節錄）",
                meta: "公版古文｜三層之樂結構",
                blocks: [
                  {
                    label: "選文",
                    body: "已而夕陽在山，人影散亂，太守歸而賓客從也。樹林陰翳，鳴聲上下，遊人去而禽鳥樂也。然而禽鳥知山林之樂，而不知人之樂；人知從太守遊而樂，而不知太守之樂其樂也。醉能同其樂，醒能述以文者，太守也。太守謂誰？廬陵歐陽脩也。"
                  }
                ]
              },
              stem: "上文中，作者依序寫出「禽鳥之樂」、「人之樂」與「太守之樂其樂」，這種層遞寫法最主要想凸顯什麼？",
              options: [
                { label: "A", text: "層層墊高境界，以禽鳥與百姓之樂襯托太守「與民同樂」的為政襟懷與最高樂趣" },
                { label: "B", text: "強調歐陽脩孤高自賞，認為百姓與禽鳥同樣淺薄，無法理解文人的雅興" },
                { label: "C", text: "說明滁州百姓只喜歡飲酒作樂，導致太守必須獨自承擔所有公事" },
                { label: "D", text: "藉由夕陽西下、人影散亂的畫面，暗示作者即將辭官歸隱廬陵老家" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "拆解三層遞進：禽鳥樂（本能之樂）→ 人之樂（百姓太平出遊之樂）→ 太守之樂其樂（太守因見百姓安樂而感到的欣慰）。",
                  "歐陽脩並非貶低百姓，而是透過層層推升點出「與民同樂」的政治胸懷。"
                ],
                conceptBasis: "〈醉翁亭記〉三層之樂的層遞結構與主旨。",
                optionAnalysis: {
                  A: "正確：準確掌握由禽鳥到百姓再到太守的層遞襯托手法，凸顯與民同樂主旨。",
                  B: "錯誤：太守正是以百姓之樂為樂，絕無輕視百姓、孤高自賞之意。",
                  C: "錯誤：百姓扶老攜幼出遊正反映政通人和、社會安定，並非貪圖享樂。",
                  D: "錯誤：夕陽人散僅自然交代遊宴結束歸去，末句「廬陵歐陽脩」為自報籍貫姓名，非暗示辭官。"
                }
              }
            },
            {
              id: "jh9-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "虛詞語法辨析",
              stem: "文言虛詞「而」在不同語境中具不同邏輯關係。下列各句中的「而」字，何者與「禽鳥知山林之樂，『而』不知人之樂」一樣表示「轉折」關係？",
              options: [
                { label: "A", text: "泉香「而」酒洌，山肴野蔌，雜然而前陳者" },
                { label: "B", text: "感極「而」悲者矣" },
                { label: "C", text: "朝「而」往，暮「而」歸" },
                { label: "D", text: "人知從太守遊而樂，「而」不知太守之樂其樂也" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題幹「知山林之樂，而不知人之樂」前後為「知」與「不知」的語意反轉，故「而」表轉折（卻、但是）。",
                  "比對四選項：(D)「知……而不知……」同樣為語意轉折，與題幹完全一致。"
                ],
                conceptBasis: "文言虛詞「而」字四大用法（並列、承接、修飾、轉折）。",
                optionAnalysis: {
                  A: "錯誤：「泉香而酒洌」前後平列，表並列（而且）。",
                  B: "錯誤：「感極而悲」由感慨極深進而悲傷，表承接或因果（於是、因而）。",
                  C: "錯誤：「朝而往，暮而歸」表修飾關係（在早晨前往）。",
                  D: "正確：「知……而不知……」前後語意相反，與題幹同表轉折（卻）。"
                }
              }
            },
            {
              id: "jh9-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階修辭與語法 [超綱延伸]",
              stem: "[超綱延伸] 范仲淹〈岳陽樓記〉名句「不以物喜，不以己悲」運用了「互文見義」的修辭手法。下列哪一個古文句子同樣屬於「互文見義」？",
              options: [
                { label: "A", text: "居廟堂之高，則憂其民；處江湖之遠，則憂其君" },
                { label: "B", text: "先天下之憂而憂，後天下之樂而樂" },
                { label: "C", text: "將軍百戰死，壯士十年歸（〈木蘭詩〉）" },
                { label: "D", text: "沙鷗翔集，錦鱗游泳" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "確認互文定義：上下文句字詞互相省略、互相補足，合起來才能完整表達句意。",
                  "〈木蘭詩〉「將軍百戰死，壯士十年歸」並非將軍全死、壯士全歸，而是「將軍與壯士歷經百戰，有的戰死，有的十年後歸來」，與「不以物喜，不以己悲」完全同屬互文。"
                ],
                conceptBasis: "[超綱延伸] 互文見義與對偶、借代之區別。",
                optionAnalysis: {
                  A: "錯誤：此句為對偶兼借代（廟堂代朝廷、江湖代民間），上下句各自獨立成義，非互文。",
                  B: "錯誤：此句為映襯兼對偶，強調憂在人先、樂在人後。",
                  C: "正確：「將軍／壯士」與「百戰死／十年歸」上下互相補足，為最經典的互文見義。",
                  D: "錯誤：此句為對偶兼借代（「錦鱗」借代美麗魚兒），沙鷗飛停、魚兒悠游各自表述，非互文。"
                }
              }
            },
            {
              id: "jh9-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "跨篇深度對讀 [超綱延伸]",
              passage: {
                title: "跨篇對讀：貶謫文人的兩種超越路徑",
                meta: "原創現代文學評論｜國高中銜接選文",
                blocks: [
                  {
                    label: "選文",
                    body: "北宋慶曆年間的貶官群體，在中國散文史上留下極為動人的精神座標。面對政治改革受挫，范仲淹選擇把目光投向更宏大的歷史與蒼生，以「進亦憂，退亦憂」的道德自律，將個人委屈壓縮至極小，建立起一座仰之彌高的士大夫理想典範；歐陽脩則選擇俯身貼近貶所的日常煙火，在琅邪山泉與滁州百姓的笑語之間，把被放逐的邊緣小城經營成安居樂業的樂園。前者以「承擔」對抗苦難，後者以「包容」消化失意，看似一剛一柔，實則殊途同歸——兩人都拒絕讓政治上的貶謫，剝奪自己成就生命價值的權利。"
                  }
                ]
              },
              stem: "[超綱延伸] 根據上文評論，若要將范仲淹與歐陽脩的貶謫書寫串聯至高中核心古文（如蘇軾〈赤壁賦〉），下列哪一項推論最符合文章核心觀點？",
              options: [
                { label: "A", text: "范仲淹的「承擔」展現崇高的公共倫理，歐陽脩的「包容」則以地方善政與審美從容轉化逆境，兩者皆體現不被外在貶抑擊垮的主體精神" },
                { label: "B", text: "范仲淹因過度執著於廟堂政治而顯得格局狹隘，不如歐陽脩完全放棄儒家理想來得灑脫" },
                { label: "C", text: "評論者認為貶謫文人唯有遠離百姓、獨自隱居山林，才能寫出流傳千古的山水散文" },
                { label: "D", text: "文章主張歐陽脩的寫作技巧高於范仲淹，因為散文比駢散交錯更適合表達政治訴求" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "提取評論核心句：「前者以承擔對抗苦難，後者以包容消化失意……殊途同歸——兩人都拒絕讓政治上的貶謫，剝奪自己成就生命價值的權利」。",
                  "排除文中未提及的褒貶優劣比較或「放棄儒家理想」等過度推論。"
                ],
                conceptBasis: "[超綱延伸] 北宋貶謫文學精神與國高中核心古文脈絡銜接。",
                optionAnalysis: {
                  A: "正確：精準整合「承擔／包容」雙路徑及「不被貶抑擊垮的主體精神」。",
                  B: "錯誤：評論高度肯定范仲淹建立「仰之彌高的理想典範」，且歐陽脩與民同樂仍是儒家精神，並未放棄理想。",
                  C: "錯誤：歐陽脩恰恰是「俯身貼近貶所日常煙火」與百姓同遊，而非遠離百姓。",
                  D: "錯誤：評論僅分析兩人風格一剛一柔，並未評價寫作技巧高下。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh9-1-u2 (Ch2) ==================== */
        {
          id: "jh9-1-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中國文",
          track: "會考總複習",
          code: "Ch2",
          title: "會考必考經典長古文（下）：〈出師表〉、〈生於憂患死於安樂〉與〈張釋之執法〉",
          subtitle: "奏議忠誠、孟子排比論辯與《史記》法治精神人物刻畫",
          examTags: ["出師表", "生於憂患死於安樂", "張釋之執法", "奏議說服", "類比論證", "史記人物"],
          summary:
            "本單元精選會考三大經典議論與史傳名篇：諸葛亮〈出師表〉以「先帝」為情感紐帶，融「議政諫言」與「追憶知遇」於一爐，提出廣開言路、嚴明賞罰、親賢遠佞三大國策；《孟子》〈生於憂患，死於安樂〉由六位歷史賢才苦境起家，層層歸納出個人修養與國家興亡的憂患規律；司馬遷《史記》〈張釋之執法〉則透過精彩對話交鋒，刻畫漢文帝從震怒到納諫、張釋之不畏皇權捍衛「法者，天子所與天下公共也」的法治風骨。",
          seniorBridge: {
            title: "銜接高中核心古文：奏議說服與《史記》列傳筆法",
            desc: "將〈出師表〉動之以情的奏議結構對接高中李斯〈諫逐客書〉的利害說服，並將〈張釋之執法〉的對話剪裁延伸至《史記・鴻門宴》與《左傳・燭之武退秦師》。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握〈出師表〉三大建言、〈生於憂患死於安樂〉論證主線與〈張釋之執法〉事件衝突脈絡。",
              keyPoints: [
                {
                  heading: "〈出師表〉三大治國建言與「先帝」情感脈絡",
                  content:
                    "蜀漢建興五年，諸葛亮率軍北伐曹魏前，憂心後主劉禪年少易受小人蒙蔽，遂上〈出師表〉（「表」為臣子向君王陳情言事的奏議文體）。全文前半「曉之以理」，提出三大國策：(1)「開張聖聽」（廣開言路，不妄自菲薄、引喻失義）；(2)「陟罰臧否，不宜異同」（宮中府中俱為一體，賞罰公正）；(3)「親賢臣，遠小人」（舉薦郭攸之、費禕、董允理內政，向寵掌軍事，並以先漢興隆、後漢傾頹對比示警）。後半「動之以情」，追憶先帝劉備「三顧茅廬、臨崩託孤」的知遇之恩，表白「鞠躬盡瘁」的忠誠，全篇十三次提及「先帝」，語氣懇切而不失臣禮。",
                  formula: "三大建言：廣開言路（開張聖聽）＋ 賞罰公正（宮府一體）＋ 親賢遠佞（核心關鍵）",
                  svgCaption: "〈出師表〉理情雙軌與三大治國建言結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="出師表理情雙軌結構圖">
  <defs>
    <marker id="jh9-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈出師表〉曉之以理 × 動之以情雙軌架構</text>
  <rect x="22" y="42" width="210" height="142" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">前半：曉之以理（三大建言）</text>
  <rect x="34" y="76" width="186" height="28" rx="5" fill="#ffffff" stroke="#93c5fd"/>
  <text x="127" y="94" text-anchor="middle" font-size="11" fill="#1e40af">1. 廣開言路：開張聖聽，納諫</text>
  <rect x="34" y="110" width="186" height="28" rx="5" fill="#ffffff" stroke="#93c5fd"/>
  <text x="127" y="128" text-anchor="middle" font-size="11" fill="#1e40af">2. 賞罰嚴明：宮府一體，無異同</text>
  <rect x="34" y="144" width="186" height="28" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="127" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. 親賢遠佞（文武人事安排）</text>
  <rect x="248" y="42" width="210" height="142" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">後半：動之以情（忠貞表白）</text>
  <text x="260" y="92" font-size="11" fill="#7f1d1d">• 追憶身世：布衣躬耕南陽</text>
  <text x="260" y="114" font-size="11" fill="#7f1d1d">• 感恩知遇：三顧草廬、受命危難</text>
  <text x="260" y="136" font-size="11" fill="#7f1d1d">• 託孤重任：五月渡瀘、北定中原</text>
  <text x="260" y="158" font-size="11" fill="#7f1d1d">• 臨表涕零：分清君臣責分</text>
  <g class="svg-anno">
    <rect x="26" y="198" width="428" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">策略精髓：全文 13 次提及「先帝」，藉父輩遺志柔和勸諫，免除後主逆反心理</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#047857">成語出處：妄自菲薄、引喻失義、作姦犯科、三顧茅廬、斟酌損益</text>
  </g>
</svg>`
                },
                {
                  heading: "〈生於憂患，死於安樂〉與〈張釋之執法〉核心主旨",
                  content:
                    "《孟子・告子下》〈生於憂患，死於安樂〉以「排比舉例→歸納推論→類比治國→總結名言」展開：開篇列舉舜、傅說、膠鬲、管夷吾、孫叔敖、百里奚六位從卑微困境崛起的人物，論證上天降大任前必先「苦其心志，勞其筋骨，餓其體膚，空乏其身，行拂亂其所為」，以「動心忍性，曾益其所不能」；再由個人推及國家——「入則無法家拂士，出則無敵國外患者，國恆亡」，得出「生於憂患，而死於安樂也」的結論。《史記》〈張釋之執法〉則記敘縣人犯蹕驚馬案，張釋之堅持依法判罰金，力抗漢文帝欲重罰甚至誅殺的怒意，闡明「法者，天子所與天下公共也」的法治原則。",
                  formula: "孟子：六賢舉例（歸納）→ 個人磨礪 → 國家興亡（類比）→ 憂患生、安樂死；張釋之：犯蹕判罰 → 說服文帝 → 法律公信力",
                  svgCaption: "〈生於憂患，死於安樂〉與〈張釋之執法〉核心脈絡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生於憂患與張釋之執法核心脈絡圖">
  <defs>
    <marker id="jh9-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈生於憂患〉論證鏈 × 〈張釋之執法〉衝突線</text>
  <rect x="20" y="42" width="440" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="34" y="62" font-size="12" font-weight="700" fill="#92400e">《孟子》〈生於憂患，死於安樂〉論證結構</text>
  <rect x="34" y="72" width="90" height="30" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="79" y="91" text-anchor="middle" font-size="10" fill="#78350f">六賢起於微寒</text>
  <line x1="124" y1="87" x2="142" y2="87" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh9-u2-m2)"/>
  <rect x="146" y="72" width="90" height="30" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="191" y="91" text-anchor="middle" font-size="10" fill="#78350f">動心忍性增益</text>
  <line x1="236" y1="87" x2="254" y2="87" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh9-u2-m2)"/>
  <rect x="258" y="72" width="92" height="30" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="304" y="91" text-anchor="middle" font-size="10" fill="#78350f">個人推及國家</text>
  <line x1="350" y1="87" x2="368" y2="87" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh9-u2-m2)"/>
  <rect x="372" y="72" width="76" height="30" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="410" y="91" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">憂患生安樂死</text>
  <rect x="20" y="126" width="440" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="34" y="146" font-size="12" font-weight="700" fill="#0369a1">《史記》〈張釋之執法〉法治交鋒</text>
  <text x="34" y="166" font-size="11" fill="#0c4a6e">• 衝突點：縣人驚乘輿馬，廷尉依律判「罰金」 vs. 漢文帝震怒欲重罰</text>
  <text x="34" y="184" font-size="11" fill="#0c4a6e">• 轉折點：張釋之剖析「法更重則民不信、措手足無所」→ 漢文帝「良久」悟而稱當</text>
  <g class="svg-anno">
    <rect x="26" y="206" width="428" height="36" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">共通精神：皆以「實例＋後果推演」說理，展現儒家憂患意識與司法獨立風骨</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈張釋之執法〉中，為何張釋之說「方其時，上使立誅之則已；今既下廷尉，廷尉，天下之平也」？這句話對說服漢文帝有什麼作用？"
            },
            standard: {
              focus: "剖析張釋之「以退為進」的說服藝術、孟子類比與排比氣勢，以及三篇高頻字詞與詞類活用。",
              keyPoints: [
                {
                  heading: "〈張釋之執法〉對話交鋒與人物性格刻畫",
                  content:
                    "司馬遷在〈張釋之執法〉中極少直接評價人物，而是透過精準的動作與對話刻畫形象：面對文帝勃然大怒，張釋之先「免冠頓首謝」（姿態卑謹，顧全君王顏面），接著展現冷靜邏輯：(1)先定性「法者，天子所與天下公共也」——法律不是天子私產，任意加重會使「法不信於民」；(2)再「以退為進」言「方其時，上使立誅之則已；今既下廷尉，廷尉，天下之平也，一傾而天下用法皆為輕重，民安所措其手足？」巧妙將「重判一人」的個案，拉高到「動搖全國司法公信、導致百姓無所適從」的統治危機。文帝沉吟「良久」後回答「廷尉當是也」，展現從善如流的明君氣度。",
                  formula: "免冠頓首（守臣禮）→ 法乃天下公共（立原則）→ 一傾天下皆傾（推後果）→ 文帝良久稱當（納諫明君）",
                  svgCaption: "張釋之說服漢文帝的三步邏輯攻防圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="張釋之說服漢文帝邏輯攻防圖">
  <defs>
    <marker id="jh9-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">張釋之執法：不卑不亢的三層說服藝術</text>
  <rect x="24" y="44" width="132" height="114" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="90" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">漢文帝（君怒）</text>
  <text x="34" y="92" font-size="10" fill="#7f1d1d">• 此人親驚吾馬</text>
  <text x="34" y="110" font-size="10" fill="#7f1d1d">• 吾馬賴柔和，令他</text>
  <text x="34" y="124" font-size="10" fill="#7f1d1d">  馬，固不敗傷我乎？</text>
  <text x="34" y="144" font-size="10" font-weight="700" fill="#991b1b">→ 欲從重處置</text>
  <line x1="156" y1="100" x2="180" y2="100" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jh9-u2-m3)"/>
  <rect x="184" y="44" width="160" height="114" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="264" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">張釋之（理折）</text>
  <text x="194" y="88" font-size="10" fill="#1e40af">1. 禮貌：免冠頓首謝</text>
  <text x="194" y="108" font-size="10" fill="#1e40af">2. 原則：法與天下公共</text>
  <text x="194" y="128" font-size="10" fill="#1e40af">3. 讓步：立誅則已，下廷尉</text>
  <text x="194" y="144" font-size="10" fill="#1e40af">   則須守天下之平</text>
  <line x1="344" y1="100" x2="368" y2="100" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jh9-u2-m3)"/>
  <rect x="372" y="44" width="88" height="114" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="416" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">結局（明君）</text>
  <text x="416" y="96" text-anchor="middle" font-size="11" fill="#14532d">良久曰：</text>
  <text x="416" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">廷尉當是也</text>
  <text x="416" y="142" text-anchor="middle" font-size="10" fill="#14532d">尊重司法</text>
  <g class="svg-anno">
    <rect x="26" y="176" width="428" height="66" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">細節密碼：「良久」二字刻畫文帝內心天人交戰（私怒 vs. 公法）的真實掙扎</text>
    <text x="240" y="218" text-anchor="middle" font-size="10" fill="#78350f">縣人詞彙辨析：「蹕」＝帝王出行的交通管制；「唯陛下察之」＝希望陛下明察</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">現代法治對應：罪刑法定原則、法律之前人人平等、司法獨立公信力</text>
  </g>
</svg>`
                },
                {
                  heading: "〈生於憂患，死於安樂〉的使動用法與正反對照",
                  content:
                    "孟子行文氣勢磅礴，擅長以排比連珠與詞類活用強化說服力。文中「必先『苦』其心志，『勞』其筋骨，『餓』其體膚，『空乏』其身，行拂亂其所為，所以『動』心『忍』性，『曾』益其所不能」，連用多個「使動用法」——「苦」是使……痛苦、「勞」是使……勞累、「餓」是使……飢餓、「動」是使……震動、「忍」是使……堅韌，「曾」通「增」。接著以「人恆過，然後能改；困於心，衡於慮，而後作；徵於色，發於聲，而後喻」說明從內在反思到外在表現的覺醒歷程，再以無「法家拂士（內憂防線）」與無「敵國外患（外在警覺）」反面論證亡國危機。",
                  formula: "使動用法：苦／勞／餓／空乏／動／忍（皆作「使……如何」解）；「衡」通「橫」（阻塞）、「拂」通「弼」（輔佐）",
                  svgCaption: "孟子〈生於憂患〉使動用法與通假字總覽圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生於憂患使動用法與通假字總覽圖">
  <defs>
    <linearGradient id="jh9-u2-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#fde68a"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈生於憂患，死於安樂〉關鍵語法與通假字</text>
  <rect x="22" y="42" width="210" height="142" rx="8" fill="url(#jh9-u2-g1)" stroke="#d97706"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">使動用法（使……如何）</text>
  <text x="34" y="88" font-size="11" fill="#78350f">• 苦其心志：使心志痛苦</text>
  <text x="34" y="108" font-size="11" fill="#78350f">• 勞其筋骨：使筋骨勞累</text>
  <text x="34" y="128" font-size="11" fill="#78350f">• 餓其體膚：使身體飢餓</text>
  <text x="34" y="148" font-size="11" fill="#78350f">• 動心忍性：使心驚動、性堅韌</text>
  <text x="34" y="168" font-size="11" fill="#78350f">• 空乏其身：使身家貧困缺乏</text>
  <rect x="248" y="42" width="210" height="142" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">會考必背三大通假字</text>
  <text x="260" y="92" font-size="11" font-weight="700" fill="#4c1d95">1. 「曾」益 → 通「增」</text>
  <text x="272" y="110" font-size="10" fill="#5b21b6">增加其原本不具備的能力</text>
  <text x="260" y="132" font-size="11" font-weight="700" fill="#4c1d95">2. 「衡」於慮 → 通「橫」</text>
  <text x="272" y="150" font-size="10" fill="#5b21b6">思慮阻塞不通，方能奮起</text>
  <text x="260" y="170" font-size="11" font-weight="700" fill="#4c1d95">3. 「拂」士 → 通「弼」（ㄅㄧˋ）</text>
  <g class="svg-anno">
    <rect x="26" y="198" width="428" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">考點提醒：「法家拂士」指守法度的大臣與輔佐君王的賢士（拂音ㄅㄧˋ，勿讀ㄈㄨˊ）</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#047857">「行拂亂其所為」的「拂」讀ㄈㄨˊ，意為違背、阻撓，兩處字音與字義完全不同！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈生於憂患，死於安樂〉中兩處「拂」字——「行拂亂其所為」與「入則無法家拂士」——讀音與字義有何不同？"
            },
            advanced: {
              focus: "跨篇比較三篇的「說服對象與策略選擇」，掌握奏議、諸子散文與史傳文學的文體特徵。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 三篇經典的「向上說服」與「公開論辯」策略光譜",
                  content:
                    "[超綱延伸] 將本單元三篇並置觀察，能清晰看見古代說服藝術的三種典型光譜：諸葛亮面對的是年輕且有依賴心的後主劉禪，採「託古（先帝）＋分責＋感性」策略，語氣如父兄般溫厚卻不失原則；張釋之面對的是盛怒中握有生殺大權的漢文帝，採「敬禮＋法理＋後果推演」策略，將君王的個人怒氣轉化為帝國治理的理性考量；孟子面向的是列國君主與世人，則採「歷史歸納＋氣勢排比＋生死警語」的雄辯風格。此一「對象決定策略」的分析視角，直接銜接高中學測古文鑑賞與論辯寫作。",
                  formula: "諸葛亮（動情託先帝） vs. 張釋之（執法推後果） vs. 孟子（排比舉史實）＝ 依對象調整說服權重",
                  svgCaption: "古代三種經典說服策略光譜比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古代三種經典說服策略光譜比較圖">
  <defs>
    <marker id="jh9-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 三篇經典說服策略與對象光譜</text>
  <rect x="20" y="46" width="136" height="136" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">〈出師表〉</text>
  <text x="30" y="90" font-size="10" fill="#7f1d1d">• 對象：少主劉禪</text>
  <text x="30" y="108" font-size="10" fill="#7f1d1d">• 障礙：易親近小人</text>
  <text x="30" y="126" font-size="10" fill="#7f1d1d">• 策略：先帝遺志＋</text>
  <text x="30" y="142" font-size="10" fill="#7f1d1d">  明定內外賢臣分工</text>
  <text x="30" y="166" font-size="10" font-weight="700" fill="#991b1b">重心：情理交融</text>
  <rect x="172" y="46" width="136" height="136" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">〈張釋之執法〉</text>
  <text x="182" y="90" font-size="10" fill="#1e40af">• 對象：盛怒漢文帝</text>
  <text x="182" y="108" font-size="10" fill="#1e40af">• 障礙：皇權干預司法</text>
  <text x="182" y="126" font-size="10" fill="#1e40af">• 策略：免冠讓步＋</text>
  <text x="182" y="142" font-size="10" fill="#1e40af">  推演全國失信後果</text>
  <text x="182" y="166" font-size="10" font-weight="700" fill="#1e3a8a">重心：法理邏輯</text>
  <rect x="324" y="46" width="136" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">〈生於憂患〉</text>
  <text x="334" y="90" font-size="10" fill="#78350f">• 對象：列國君民</text>
  <text x="334" y="108" font-size="10" fill="#78350f">• 障礙：安逸懈怠心態</text>
  <text x="334" y="126" font-size="10" fill="#78350f">• 策略：六賢排比＋</text>
  <text x="334" y="142" font-size="10" fill="#78350f">  個人類比國家興亡</text>
  <text x="334" y="166" font-size="10" font-weight="700" fill="#92400e">重心：氣勢歸納</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="44" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">高中銜接：對比〈出師表〉（溫厚感人）與李斯〈諫逐客書〉（鋒銳利害鋪陳）</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#475569">同為臣子上書君王，對象性格不同（仁厚少主 vs. 雄猜秦王），修辭策略便截然不同</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 〈出師表〉偏義複詞、謙詞與《史記》體例常識",
                  content:
                    "[超綱延伸] 〈出師表〉中「陟罰臧否，不宜異同」的「異同」屬高頻「偏義複詞」，文意偏指「異」（不應有所不同，即賞罰標準一致）；另如「誠宜開張聖聽」之「聖」為尊稱，「卑鄙」（先帝不以臣卑鄙）原指「出身低微、見識淺陋」（中性謙詞，非現代品行惡劣之意）。《史記》方面，〈張釋之執法〉選自《史記・張釋之馮唐列傳》，為西漢司馬遷所著我國第一部「紀傳體通史」（上起黃帝、下迄漢武帝，共 130 篇，分本紀、表、書、世家、列傳五體），魯迅譽為「史家之絕唱，無韻之離騷」。",
                  formula: "偏義複詞：不宜異同（偏指「異」）；古今異義：卑鄙（出身低微見識淺陋）、痛恨（痛心遺憾）、開張（擴大）",
                  svgCaption: "〈出師表〉古今異義詞與《史記》五體架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="出師表古今異義與史記五體圖">
  <defs>
    <marker id="jh9-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 古今異義排雷 × 《史記》五體架構</text>
  <rect x="20" y="42" width="216" height="142" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <text x="128" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">〈出師表〉古今異義／偏義</text>
  <text x="32" y="88" font-size="11" fill="#713f12">• 卑鄙：地位低微、見識淺陋</text>
  <text x="32" y="108" font-size="11" fill="#713f12">• 痛恨：痛心遺憾（非仇恨）</text>
  <text x="32" y="128" font-size="11" fill="#713f12">• 感激：感動奮發（非單純感謝）</text>
  <text x="32" y="148" font-size="11" fill="#713f12">• 異同：偏義複詞，偏指「異」</text>
  <text x="32" y="168" font-size="11" fill="#713f12">• 驅馳：奔走效勞（非賽車）</text>
  <rect x="248" y="42" width="212" height="142" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">《史記》紀傳體通史五體</text>
  <text x="260" y="88" font-size="11" fill="#4c1d95">• 本紀（12）：帝王政績大事</text>
  <text x="260" y="108" font-size="11" fill="#4c1d95">• 表（10）：各代大事年表</text>
  <text x="260" y="128" font-size="11" fill="#4c1d95">• 書（8）：禮樂天文經濟制度</text>
  <text x="260" y="148" font-size="11" fill="#4c1d95">• 世家（30）：諸侯王與孔子</text>
  <text x="260" y="168" font-size="11" fill="#4c1d95">• 列傳（70）：大臣與奇人（張釋之）</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">特別記憶：張釋之屬大臣，歸《史記》「列傳」；項羽雖未稱帝卻入「本紀」</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#047857">〈出師表〉收錄於南朝梁蕭統《昭明文選》，與〈陳情表〉並稱抒情奏議雙絕</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 「先帝不以臣卑鄙」與「陟罰臧否，不宜異同」這兩句話若照現代漢語直譯會出什麼錯？正確文言義為何？"
            }
          },
          confusions: [
            {
              title: "〈出師表〉高頻古今異義詞與易誤解成語",
              compareTable: {
                headers: ["原文詞語", "文言原義", "現代常見誤解"],
                rows: [
                  ["先帝不以臣「卑鄙」", "出身低微、見識淺陋（謙詞）", "誤解為品格惡劣無恥"],
                  ["未嘗不嘆息「痛恨」於桓、靈也", "痛心遺憾", "誤解為深切仇恨"],
                  ["誠宜「開張」聖聽", "擴大、廣開（言路）", "誤解為商店開張營業"],
                  ["妄自「菲薄」", "過分看輕自己（菲薄為動詞）", "誤解為微薄的禮物"]
                ]
              },
              trapAlert: "會考常考「陟罰臧否」的讀音與義項：陟（ㄓˋ，提拔）、罰（懲處）、臧（ㄗㄤ，善）、否（ㄆㄧˇ，惡），切勿將「否」讀作ㄈㄡˇ！"
            },
            {
              title: "〈張釋之執法〉關鍵官制與詞彙辨析",
              compareTable: {
                headers: ["原文詞彙", "正確解釋", "語境判斷重點"],
                rows: [
                  ["廷尉", "漢代掌管全國司法審判的最高官員", "「廷尉，天下之平也」指司法公正標準"],
                  ["犯蹕（ㄅㄧˋ）", "衝撞帝王出行清道戒嚴的管制區", "「蹕」指帝王出行清道禁止行人通行"],
                  ["屬之廷尉", "「屬」音ㄓㄨˇ，交付、託付給廷尉審理", "同〈岳陽樓記〉「屬予作文以記之」"],
                  ["唯陛下察之", "「唯」表希望、祈求語氣（希望陛下明察）", "不可誤解為「只有」"]
                ]
              },
              trapAlert: "「令他馬，固不敗傷我乎？」中「令」表假設（假如、如果），「固」意為「豈、難道」，整句為反問句「假如換作別匹馬，難道不會摔傷我嗎？」"
            }
          ],
          questions: [
            {
              id: "jh9-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "諸葛亮在〈出師表〉中向後主劉禪提出多項治國建言，其中被認為最核心、貫穿文武人事安排的方針為何？",
              options: [
                { label: "A", text: "親賢臣，遠小人" },
                { label: "B", text: "廢除法律，全憑君王好惡賞罰" },
                { label: "C", text: "停止北伐，與曹魏劃江而治" },
                { label: "D", text: "宮中與府中各自獨立，分採不同標準" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視〈出師表〉結構：廣開言路、賞罰公正與推薦郭攸之、費禕、董允、向寵等賢臣，最終皆指向「親賢臣，遠小人」的核心方針。",
                  "諸葛亮更以先漢興隆、後漢傾頹作為歷史借鏡強化此核心。"
                ],
                conceptBasis: "〈出師表〉三大建言與核心主旨。",
                optionAnalysis: {
                  A: "正確：「親賢臣，遠小人」是〈出師表〉最核心的治國綱領。",
                  B: "錯誤：諸葛亮主張「不宜偏私，使內外異法」，強調賞罰嚴明依法辦理。",
                  C: "錯誤：諸葛亮此行正是為了「獎率三軍，北定中原」，絕非停止北伐。",
                  D: "錯誤：原文強調「宮中府中，俱為一體，陟罰臧否，不宜異同」。"
                }
              }
            },
            {
              id: "jh9-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "字詞通假辨析",
              stem: "關於《孟子》〈生於憂患，死於安樂〉中的字音與字義，下列何者完全正確？",
              options: [
                { label: "A", text: "「曾」益其所不能：「曾」讀ㄘㄥˊ，意為曾經" },
                { label: "B", text: "入則無法家「拂」士：「拂」讀ㄅㄧˋ，通「弼」，意為輔佐" },
                { label: "C", text: "困於心，「衡」於慮：「衡」意為權衡比較" },
                { label: "D", text: "行「拂」亂其所為：「拂」通「弼」，意為協助" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐一檢驗三個必考通假字：曾→增（ㄗㄥ）、衡→橫（ㄏㄥˊ，阻塞）、拂士→弼士（ㄅㄧˋ，輔佐）。",
                  "「行拂亂其所為」的「拂」讀ㄈㄨˊ，意為違背、阻撓，並非通假。"
                ],
                conceptBasis: "〈生於憂患，死於安樂〉通假字與一字多音。",
                optionAnalysis: {
                  A: "錯誤：「曾」通「增」，讀ㄗㄥ，意為增加。",
                  B: "正確：「拂士」之「拂」通「弼」，讀ㄅㄧˋ，指輔佐君王的賢士。",
                  C: "錯誤：「衡」通「橫」，意為阻塞、不順暢。",
                  D: "錯誤：「行拂亂其所為」的「拂」讀ㄈㄨˊ，意為違背、干擾，非協助。"
                }
              }
            },
            {
              id: "jh9-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "公版古文精讀",
              passage: {
                title: "《史記・張釋之馮唐列傳》〈張釋之執法〉（節錄）",
                meta: "公版古文｜漢代史傳經典",
                blocks: [
                  {
                    label: "選文",
                    body: "上行出中渭橋，有一人從橋下走出，乘輿馬驚。於是使騎捕，屬之廷尉。釋之治問。曰：「縣人來，聞蹕，匿橋下。久之，以為行已過，即出，見乘輿車騎，即走耳。」廷尉奏當，一人犯蹕，當罰金。文帝怒曰：「此人親驚吾馬，吾馬賴柔和，令他馬，固不敗傷我乎？而廷尉乃當之罰金！」釋之曰：「法者，天子所與天下公共也。今法如此而更重之，是法不信於民也。且方其時，上使立誅之則已。今既下廷尉，廷尉，天下之平也，一傾而天下用法皆為輕重，民安所措其手足？唯陛下察之。」良久，上曰：「廷尉當是也。」"
                  }
                ]
              },
              stem: "細讀上文，張釋之說「今法如此而更重之，是法不信於民也」，這段論述最核心的法治理念為何？",
              options: [
                { label: "A", text: "縣人雖然犯錯，但因漢文帝的馬性情溫和未造成傷害，所以應免除所有刑罰" },
                { label: "B", text: "法律是天子與天下人共同遵守的公器，若統治者因私怒任意加重刑罰，將破壞法律公信力與量刑標準" },
                { label: "C", text: "廷尉的權力高於皇帝，因此皇帝無權過問任何案件的判決結果" },
                { label: "D", text: "張釋之暗示文帝應該在事發當下直接處死縣人，如此才顯得有威嚴" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "掌握張釋之核心主張：「法者，天子所與天下公共也」與「一傾而天下用法皆為輕重，民安所措其手足」。",
                  "釐清「上使立誅之則已」是「以退為進」的假設讓步語氣，目的在強調既已進入司法程序就必須依法審判，絕非鼓勵任意殺人。"
                ],
                conceptBasis: "〈張釋之執法〉法治精神與以退為進說服策略。",
                optionAnalysis: {
                  A: "錯誤：張釋之仍依律判處「罰金」，並未主張免除刑罰。",
                  B: "正確：精準對應「法與天下公共」與「維護法律公信、避免量刑失衡」的核心理念。",
                  C: "錯誤：張釋之先「免冠頓首謝」並請「唯陛下察之」，尊重君權同時堅守司法職責，並非宣稱權力高於皇帝。",
                  D: "錯誤：「上使立誅之則已」為退一步設詞，藉以對比「既下廷尉」就必須依法守平，絕非鼓吹當場濫殺。"
                }
              }
            },
            {
              id: "jh9-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "公版古文精讀",
              passage: {
                title: "諸葛亮〈出師表〉（節錄）",
                meta: "公版古文｜三國奏議名篇",
                blocks: [
                  {
                    label: "選文",
                    body: "臣本布衣，躬耕於南陽，苟全性命於亂世，不求聞達於諸侯。先帝不以臣卑鄙，猥自枉屈，三顧臣於草廬之中，諮臣以當世之事，由是感激，遂許先帝以驅馳。後值傾覆，受任於敗軍之際，奉命於危難之間，爾來二十有一年矣。"
                  }
                ]
              },
              stem: "關於上文諸葛亮自述身世與追憶先帝的寫作目的，下列分析何者最恰當？",
              options: [
                { label: "A", text: "藉此炫耀自己當年功勞顯赫，要求後主劉禪加官進爵並賜予厚祿" },
                { label: "B", text: "抱怨劉備當年三顧茅廬打亂了自己隱居南陽的平靜生活" },
                { label: "C", text: "透過深情追述先帝知遇之恩與二十一年患難與共，證明自己忠心無私，進而使後主更誠心接納前文諫言" },
                { label: "D", text: "暗示自己年事已高，決定在北伐前辭官回歸南陽務農" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析〈出師表〉前後段呼應：前半段直陳規勸，後半段以「追憶知遇、表白忠貞」動之以情，消除少主對權臣專斷的疑慮。",
                  "確認「不求聞達於諸侯」「許先帝以驅馳」乃表白無私忠誠，非炫耀或抱怨。"
                ],
                conceptBasis: "〈出師表〉動之以情的說服結構與忠貞形象。",
                optionAnalysis: {
                  A: "錯誤：諸葛亮明言「不求聞達於諸侯」，毫無邀功求賞之意。",
                  B: "錯誤：「由是感激，遂許先帝以驅馳」滿懷感恩，絕無抱怨。",
                  C: "正確：以深厚情誼與無私忠誠作為後盾，讓後主深信前文所有忠告皆出於公心。",
                  D: "錯誤：諸葛亮正準備率軍北伐報答先帝，並未打算辭官歸隱。"
                }
              }
            },
            {
              id: "jh9-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "公版古文論證分析",
              passage: {
                title: "《孟子・告子下》〈生於憂患，死於安樂〉（節錄）",
                meta: "公版古文｜先秦諸子散文",
                blocks: [
                  {
                    label: "選文",
                    body: "人恆過，然後能改；困於心，衡於慮，而後作；徵於色，發於聲，而後喻。入則無法家拂士，出則無敵國外患者，國恆亡。然後知生於憂患，而死於安樂也。"
                  }
                ]
              },
              stem: "關於上文的推論層次與句意理解，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "「人恆過，然後能改」說明人常在犯錯後才懂得反省改過，是從個人成長切入" },
                { label: "B", text: "「入則無法家拂士，出則無敵國外患者，國恆亡」將論點由個人修養擴展至國家存亡" },
                { label: "C", text: "「敵國外患」在孟子眼中雖屬危機，卻也能激發國家的警覺與凝聚力" },
                { label: "D", text: "孟子認為只要國家完全消滅所有外敵、國內不再有任何直言大臣，就能長保太平興盛" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "原文「入則無法家拂士，出則無敵國外患者，國恆亡」恰恰指出：沒有直言守法之臣與外部危機意識的國家，往往容易鬆懈滅亡，與 (D) 完全相反。"
                ],
                conceptBasis: "〈生於憂患，死於安樂〉個人至國家的類比論證。",
                optionAnalysis: {
                  A: "不選（敘述正確）：從個人犯錯改過、受困奮發寫起。",
                  B: "不選（敘述正確）：由「人」推及「國」，完成小大類比。",
                  C: "不選（敘述正確）：外患如同警鐘，能使君臣戒慎恐懼而不致沉溺安逸。",
                  D: "正確（本敘述錯誤）：與原文「國恆亡」的論斷完全相反。"
                }
              }
            },
            {
              id: "jh9-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古今異義與詞類活用",
              stem: "下列各句「」中的詞語，何者的詞義與現代日常白話用法**最接近**（沒有發生明顯古今異義）？",
              options: [
                { label: "A", text: "先帝不以臣「卑鄙」，猥自枉屈" },
                { label: "B", text: "未嘗不嘆息「痛恨」於桓、靈也" },
                { label: "C", text: "陟罰臧否，不宜「異同」" },
                { label: "D", text: "法者，天子所與天下「公共」也" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視四選項之古今義對照：(A)卑鄙（古：低微淺陋／今：無恥）；(B)痛恨（古：痛心遺憾／今：仇恨）；(C)異同（古：偏指「異」／今：相異與相同）。",
                  "(D)「公共」古今皆指「大家共同擁有、共同遵守」，語義最接近。"
                ],
                conceptBasis: "古今異義詞與偏義複詞辨析。",
                optionAnalysis: {
                  A: "錯誤：古義為謙詞「地位低微、見識淺陋」，與現代貶義「品行惡劣」差異極大。",
                  B: "錯誤：古義為「痛心遺憾」，與現代「深切怨恨」不同。",
                  C: "錯誤：此處為偏義複詞，僅取「異」義（不應有所不同），與現代並列義不同。",
                  D: "正確：「公共」古今皆指共同遵守、屬於眾人所有，詞義一致。"
                }
              }
            },
            {
              id: "jh9-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "史傳筆法進階 [超綱延伸]",
              stem: "[超綱延伸] 司馬遷在〈張釋之執法〉結尾寫道：「良久，上曰：『廷尉當是也。』」此處「良久」二字的敘事效果，下列分析何者最深刻？",
              options: [
                { label: "A", text: "精煉呈現漢文帝從個人震怒轉為理性省思的心理折衝過程，既顯張釋之論辯之有力，亦見文帝克己納諫的明君風度" },
                { label: "B", text: "表示漢文帝年邁耳背，需要很久才能聽懂張釋之的辯詞" },
                { label: "C", text: "暗示漢文帝其實仍懷恨在心，只是刻意拖延時間尋找機會罷免張釋之" },
                { label: "D", text: "說明當時朝廷議事效率低落，大臣們花了整整一天才達成共識" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "體會《史記》「留白寫神」的敘事藝術：短短「良久」二字不寫文帝心中獨白，卻讓讀者感受到帝王在「個人威嚴受損的怒氣」與「天下法治公信」之間權衡掙扎的張力。",
                  "最終吐出「廷尉當是也」，使明君與直臣的雙重形象同時立體起來。"
                ],
                conceptBasis: "[超綱延伸] 《史記》細節留白與人物心理刻畫。",
                optionAnalysis: {
                  A: "正確：準確捕捉「良久」一詞在心理轉折與雙向人物塑造上的高超筆力。",
                  B: "錯誤：毫無文本依據，曲解史家筆法。",
                  C: "錯誤：史實與文本皆顯示文帝真心折服並高度敬重張釋之，並無懷恨罷免之事。",
                  D: "錯誤：「良久」僅描寫文帝個人片刻沉吟，非指群臣爭論一整天。"
                }
              }
            },
            {
              id: "jh9-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "跨篇策略比較 [超綱延伸]",
              stem: "[超綱延伸] 比較諸葛亮〈出師表〉與張釋之在〈張釋之執法〉中勸諫君王的共通智慧，下列歸納何者最貼切？",
              options: [
                { label: "A", text: "兩人皆以強硬激昂的語氣公開指責君王昏庸無能，迫使君王屈服" },
                { label: "B", text: "兩人皆刻意避談國家制度與法律原則，只訴諸私人交情換取君王妥協" },
                { label: "C", text: "兩人皆能在嚴守臣禮、顧全君王顏面的前提下，緊扣「國家長遠治理與公信力」的根本利益，使君王心悅誠服" },
                { label: "D", text: "兩人皆主張以嚴刑峻法震懾百姓，才能確保政權穩固" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "比較兩者共通點：態度上（諸葛亮敬稱先帝、謙稱愚臣；張釋之免冠頓首謝）皆守臣禮；內容上皆立足於「漢室興隆／天下法治公信」的長遠大局，而非私人意氣。"
                ],
                conceptBasis: "[超綱延伸] 古代諫言藝術之「守禮持正」與「公利立論」。",
                optionAnalysis: {
                  A: "錯誤：兩人語氣皆懇切恭敬，絕非公開羞辱君王。",
                  B: "錯誤：兩人恰恰極重視制度（宮府一體、賞罰公正、天下之平）。",
                  C: "正確：精準概括兩人「外圓內方、守禮持正、以公利服人」的共同諫言智慧。",
                  D: "錯誤：張釋之正是在阻止文帝過度加重刑罰，反對恣意嚴刑。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: jh9-1-u3 (Ch3) ==================== */
        {
          id: "jh9-1-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中國文",
          track: "會考總複習",
          code: "Ch3",
          title: "會考白話雙文本跨篇比較與觀點立場辨析",
          subtitle: "甲乙對讀四關係（互補／對立／印證／延伸）與論據檢核策略",
          examTags: ["雙文本對讀", "觀點立場", "論點論據", "互補與對立", "寫作手法比較", "會考素養題"],
          summary:
            "近年國中教育會考白話閱讀題組最核心的命題趨勢，便是「甲乙雙文本跨篇對讀」：將兩篇圍繞同一議題（如科技與閱讀、生態與開發、傳統與創新）卻立場不同、視角各異的文章並列，測驗學生辨識作者立場、判斷兩文邏輯關係（互補、對立、例證印證、觀念延伸）、比較寫作手法與推論「甲文作者會如何回應乙文」的高階思辨能力。",
          seniorBridge: {
            title: "銜接高中學測國寫知性題與雙文本思辨",
            desc: "將國中會考「辨識甲乙立場與異同」的閱讀架構，直接升級為高中學測國寫知性題「客觀統整甲乙觀點→提出個人立場與深化論證」的寫作實戰。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "建立雙文本閱讀的「三步定位法」與四種基本文本關係（互補、對立、印證、延伸）。",
              keyPoints: [
                {
                  heading: "雙文本跨篇閱讀「三步定位法」",
                  content:
                    "面對長篇甲乙雙文本，切忌從頭到尾漫無目的重讀，應採「三步定位法」快速建立對照座標：(1)抓「共同議題」：先用一句話界定兩文共同討論的核心問題（如「數位閱讀是否取代紙本」）；(2)畫「各自立場與關鍵句」：圈出轉折詞（「然而、但是、其實、反觀」）與結論句（「因此、換言之、由此可見」），標記甲文與乙文各站在支持、反對還是折衷立場；(3)比「論據類型與寫法」：區分甲乙各使用數據調查、歷史案例、個人經驗還是專家引言，便能精準秒殺跨篇比較題。",
                  formula: "雙文本解題公式＝共同議題（交集）＋ 立場方向（同／異／折衷）＋ 論據與手法（怎麼證明）",
                  svgCaption: "白話雙文本閱讀三步定位流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="白話雙文本三步定位流程圖">
  <defs>
    <marker id="jh9-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考白話雙文本「三步定位法」</text>
  <rect x="20" y="48" width="132" height="120" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="86" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Step 1 鎖議題</text>
  <text x="30" y="96" font-size="11" fill="#0c4a6e">• 找標題與首段</text>
  <text x="30" y="116" font-size="11" fill="#0c4a6e">• 兩文在談什麼</text>
  <text x="30" y="136" font-size="11" fill="#0c4a6e">  共同核心主題？</text>
  <line x1="152" y1="108" x2="170" y2="108" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jh9-u3-m1)"/>
  <rect x="174" y="48" width="132" height="120" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Step 2 判立場</text>
  <text x="184" y="96" font-size="11" fill="#78350f">• 圈「然而／其實」</text>
  <text x="184" y="116" font-size="11" fill="#78350f">• 標記支持／反對</text>
  <text x="184" y="136" font-size="11" fill="#78350f">  或有條件折衷</text>
  <line x1="306" y1="108" x2="324" y2="108" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jh9-u3-m1)"/>
  <rect x="328" y="48" width="132" height="120" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="394" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Step 3 比論據</text>
  <text x="338" y="96" font-size="11" fill="#14532d">• 數據 vs. 故事</text>
  <text x="338" y="116" font-size="11" fill="#14532d">• 宏觀 vs. 微觀</text>
  <text x="338" y="136" font-size="11" fill="#14532d">• 推演互相回應</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="432" height="54" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">高分秘訣：看到「然而、但、反觀、其實」後面九成藏著作者真正立場！</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#4c1d95">切忌把作者先引用來反駁的「他人觀點（假想敵）」，誤認為作者本人的立場</text>
  </g>
</svg>`
                },
                {
                  heading: "甲乙雙文本的四大邏輯關係判別",
                  content:
                    "會考雙文本題組中，甲文與乙文的關係幾乎不脫四大類型：(1)「正反對立型」：甲肯定 A 的效益，乙揭露 A 的弊端或反駁甲的前提；(2)「視角互補型」：兩文立場不衝突，分別從不同切面（如經濟面 vs. 生態面、歷史面 vs. 現代面）拼湊全貌；(3)「理論印證型」：甲提出抽象原則或心理現象，乙提供具體人物故事或實驗案例加以印證；(4)「問題解方型」：甲剖析社會困境與成因，乙則進一步提出制度解方或反思解方的限制。",
                  formula: "四大關係：正反對立（衝突）｜視角互補（拼圖）｜理論印證（抽象↔具體）｜問題解方（病症→藥方）",
                  svgCaption: "甲乙雙文本四大邏輯關係矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲乙雙文本四大邏輯關係矩陣圖">
  <defs>
    <marker id="jh9-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙文本甲乙關係四大類型</text>
  <rect x="22" y="42" width="210" height="72" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">1. 正反對立型（甲 ⚔ 乙）</text>
  <text x="127" y="84" text-anchor="middle" font-size="10" fill="#7f1d1d">同議題立場相反，互相反駁前提</text>
  <text x="127" y="102" text-anchor="middle" font-size="10" fill="#7f1d1d">例：支持全面數位化 vs. 捍衛紙本深讀</text>
  <rect x="248" y="42" width="210" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">2. 視角互補型（甲 ＋ 乙）</text>
  <text x="353" y="84" text-anchor="middle" font-size="10" fill="#0c4a6e">無衝突，分從不同面向補充全貌</text>
  <text x="353" y="102" text-anchor="middle" font-size="10" fill="#0c4a6e">例：甲談古道歷史 ＋ 乙談生態保育</text>
  <rect x="22" y="126" width="210" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 理論印證型（抽象 ↔ 具體）</text>
  <text x="127" y="168" text-anchor="middle" font-size="10" fill="#78350f">甲談原理／概念，乙以真實案例印證</text>
  <text x="127" y="186" text-anchor="middle" font-size="10" fill="#78350f">例：甲談認知偏誤 ↔ 乙記消費實驗</text>
  <rect x="248" y="126" width="210" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">4. 問題解方型（甲 → 乙）</text>
  <text x="353" y="168" text-anchor="middle" font-size="10" fill="#14532d">甲剖析現象困境，乙提出行動對策</text>
  <text x="353" y="186" text-anchor="middle" font-size="10" fill="#14532d">例：甲寫剩食浪費 → 乙推食物銀行</text>
  <g class="svg-anno">
    <rect x="26" y="208" width="428" height="34" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">判別口訣：先問「乙是否否定甲？」→ 否，再問「是補充角度、舉例印證還是提解方？」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若甲文主張「夜市一次性餐具造成大量垃圾，必須立刻全面禁用」，乙文主張「全面禁用前須先建立攤商清洗補貼與環保餐具租借系統，否則政策難以落實」，甲乙兩文的關係屬於「完全對立」還是「目標一致但路徑修正」？"
            },
            standard: {
              focus: "區分「事實陳述 vs. 價值判斷」、識別「讓步轉折句」的真正立場，並破解跨篇推論陷阱。",
              keyPoints: [
                {
                  heading: "事實陳述 vs. 觀點立場，以及「讓步轉折」陷阱",
                  content:
                    "會考極常測試學生是否能區分「客觀事實」（可查證的數據、日期、事件，如「該市去年再生能源占比達 22%」）與「主觀觀點」（帶有評價、推測或主張，如「該政策成效卓著，值得全面推廣」）。此外，成熟作者常使用「先讓步、後反轉」的論證結構——例如「固然（雖然）短影音能在三十秒內傳遞資訊，看似大幅提升吸收效率；然而，長期依賴碎片化刺激，卻可能削弱青少年的深度閱讀耐力」。閱讀時若只看到前半句，就會徹底誤判作者立場！",
                  formula: "讓步轉折公式：「固然／誠然／不可否認 A（讓步），但／然而／實則 B（作者真正核心立場）」",
                  svgCaption: "讓步轉折句立場判別與事實觀點二分圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="讓步轉折與事實觀點二分圖">
  <defs>
    <marker id="jh9-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">破解雙文本立場陷阱：讓步轉折與事實／觀點</text>
  <rect x="22" y="44" width="188" height="70" rx="8" fill="#e2e8f0" stroke="#64748b"/>
  <text x="116" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">前半：讓步（非核心）</text>
  <text x="116" y="88" text-anchor="middle" font-size="10" fill="#475569">「固然／雖然／誠然…」</text>
  <text x="116" y="104" text-anchor="middle" font-size="10" fill="#475569">先承認對方部分合理性</text>
  <line x1="210" y1="79" x2="262" y2="79" stroke="#dc2626" stroke-width="2" marker-end="url(#jh9-u3-m3)"/>
  <text x="236" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">然而／但</text>
  <rect x="266" y="44" width="192" height="70" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="362" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">後半：轉折（真正立場）</text>
  <text x="362" y="88" text-anchor="middle" font-size="10" fill="#7f1d1d">點出隱憂、代價或真正主張</text>
  <text x="362" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">★ 考題正解重心在此！</text>
  <rect x="22" y="130" width="210" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">客觀事實（Fact）</text>
  <text x="127" y="172" text-anchor="middle" font-size="10" fill="#0c4a6e">可驗證數據、時間、實驗結果</text>
  <rect x="248" y="130" width="210" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="353" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">主觀觀點（Opinion）</text>
  <text x="353" y="172" text-anchor="middle" font-size="10" fill="#78350f">價值判斷、政策建議、態度褒貶</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">會考排雷：選項出現「完全、絕對、唯一、毫無價值」等極端詞，通常為過度推論陷阱！</text>
  </g>
</svg>`
                },
                {
                  heading: "跨篇高階題型：「甲文作者會如何回應乙文？」",
                  content:
                    "會考 A++ 決勝題常問：「若甲文作者讀了乙文的觀點，他最可能會提出哪一項回應？」這類題目絕非考個人直覺，而是嚴格要求「依甲文已明示的核心原則，去檢視乙文的論點」。解題步驟：(1)先鎖定甲文的核心價值標準（例如甲文重視「長期公平與環境成本」）；(2)檢視乙文主張（例如乙文強調「短期便利與低價」）；(3)在四個選項中，選出「邏輯上完全從甲文核心標準出發、且沒有夾帶甲文未提及之新前提」的選項。",
                  formula: "跨篇回應公式：甲文核心價值標準 × 檢核乙文前提 ＝ 精準回應（零腦補、零越界）",
                  svgCaption: "跨篇對話推論：「甲如何回應乙」解題模型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲如何回應乙解題模型圖">
  <defs>
    <marker id="jh9-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">A++ 決勝題：「甲作者如何回應乙」檢核模型</text>
  <rect x="24" y="46" width="136" height="84" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">提取甲文核心</text>
  <text x="92" y="92" text-anchor="middle" font-size="10" fill="#1e40af">甲最在乎的價值</text>
  <text x="92" y="110" text-anchor="middle" font-size="10" fill="#1e40af">與評斷標準為何？</text>
  <line x1="160" y1="88" x2="180" y2="88" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jh9-u3-m4)"/>
  <rect x="184" y="46" width="112" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">比對乙文盲點</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#78350f">乙忽略了甲所</text>
  <text x="240" y="110" text-anchor="middle" font-size="10" fill="#78350f">重視的哪一點？</text>
  <line x1="296" y1="88" x2="316" y2="88" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jh9-u3-m4)"/>
  <rect x="320" y="46" width="136" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">鎖定精準回應</text>
  <text x="388" y="92" text-anchor="middle" font-size="10" fill="#14532d">符合甲立場</text>
  <text x="388" y="110" text-anchor="middle" font-size="10" fill="#14532d">且不無中生有</text>
  <g class="svg-anno">
    <rect x="24" y="150" width="432" height="92" rx="8" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">三大常見干擾選項（必刪！）</text>
    <text x="40" y="194" font-size="11" fill="#881337">1. 移花接木：把乙文的觀點張冠李戴成甲文的想法</text>
    <text x="40" y="214" font-size="11" fill="#881337">2. 過度推論：擅自替甲文加上「全面禁止、徹底廢除」等未言明極端主張</text>
    <text x="40" y="234" font-size="11" fill="#881337">3. 憑常識腦補：敘述在現實中看似有道理，但甲文根本未提供此依據</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼在做「甲乙雙文本」題目時，看到選項語句在現實生活中「很有道理」，卻不能直接選它？"
            },
            advanced: {
              focus: "進階檢核論證品質（論據充分性、常見邏輯謬誤）與寫作視角、語氣風格的細緻比較。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 批判性閱讀：識別雙文本中的隱藏前提與常見邏輯謬誤",
                  content:
                    "[超綱延伸] 在高階素養題與高中學測閱讀中，不僅要「讀懂作者說什麼」，更要檢驗「作者推論是否嚴謹」。常見需警覺的邏輯陷阱包括：(1)「以偏概全」（單憑一兩個極端個案就推論全體皆然）；(2)「非黑即白／假二選一」（強行把複雜議題簡化為只有兩個極端選項，忽略中間折衷方案）；(3)「滑坡謬誤」（缺乏必然因果鏈結，將小改變誇大為毀滅性後果）；(4)「相關誤作因果」（兩件事同時發生，卻未證明誰導致誰）。具備這把邏輯濾網，就能一眼看穿雙文本彼此攻防的破綻。",
                  formula: "四大論證破綻：以偏概全｜假二選一｜滑坡謬誤｜相關誤作因果",
                  svgCaption: "批判性閱讀四大邏輯謬誤辨識圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="批判性閱讀四大邏輯謬誤辨識圖">
  <defs>
    <linearGradient id="jh9-u3-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ede9fe"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 雙文本論證檢核：四大常見邏輯謬誤</text>
  <rect x="22" y="42" width="210" height="72" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">1. 以偏概全</text>
  <text x="127" y="84" text-anchor="middle" font-size="10" fill="#7f1d1d">樣本過少卻下全稱結論</text>
  <text x="127" y="102" text-anchor="middle" font-size="10" fill="#7f1d1d">例：見二人沉迷便稱全體皆毀</text>
  <rect x="248" y="42" width="210" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 假二選一（非黑即白）</text>
  <text x="353" y="84" text-anchor="middle" font-size="10" fill="#78350f">抹煞折衷或多元方案</text>
  <text x="353" y="102" text-anchor="middle" font-size="10" fill="#78350f">例：不建水庫就必然全台缺水</text>
  <rect x="22" y="126" width="210" height="72" rx="8" fill="url(#jh9-u3-g1)" stroke="#6366f1"/>
  <text x="127" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">3. 滑坡謬誤</text>
  <text x="127" y="168" text-anchor="middle" font-size="10" fill="#312e81">無依據地層層誇大災難</text>
  <text x="127" y="186" text-anchor="middle" font-size="10" fill="#312e81">例：延後上課→紀律崩盤→國亡</text>
  <rect x="248" y="126" width="210" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">4. 相關誤作因果</text>
  <text x="353" y="168" text-anchor="middle" font-size="10" fill="#14532d">同時發生不等於互為因果</text>
  <text x="353" y="186" text-anchor="middle" font-size="10" fill="#14532d">例：冰品銷量升導致溺水增加</text>
  <g class="svg-anno">
    <rect x="24" y="208" width="432" height="34" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">檢核心法：遇到因果斷言時，多問一句「有沒有第三變數，或中間折衷空間？」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 寫作語氣、人稱視角與修辭功能的跨篇比較",
                  content:
                    "[超綱延伸] 雙文本除了比較「說了什麼（內容）」，進階題更常比較「怎麼說（形式與語氣）」。常見比較維度包含：(1)語氣色彩：客觀冷靜的科普報導 vs. 飽含情感的散文呼籲 vs. 尖銳諷刺的時事評論；(2)人稱視角：第一人稱「我」增強親歷感與共鳴，第三人稱「研究者／人們」營造權威客觀感；(3)開頭與結尾策略：以具體生活場景破題引發代入感，或以設問結尾留給讀者反思空間。精準辨析形式差異，即可從容銜接高中現代文鑑賞。",
                  formula: "形式比較三維度：語氣（客觀／抒情／反諷）× 視角（第一／第三人稱）× 結構（設問／對比／案例）",
                  svgCaption: "雙文本形式與語氣三維度比較雷達圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙文本形式與語氣三維度比較圖">
  <defs>
    <marker id="jh9-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 寫作手法與語氣跨篇比較三維度</text>
  <rect x="20" y="46" width="136" height="134" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">維度一：語氣色彩</text>
  <text x="30" y="92" font-size="10" fill="#0c4a6e">• 理性分析（平實）</text>
  <text x="30" y="112" font-size="10" fill="#0c4a6e">• 溫情呼籲（抒情）</text>
  <text x="30" y="132" font-size="10" fill="#0c4a6e">• 犀利反諷（批判）</text>
  <text x="30" y="156" font-size="10" font-weight="700" fill="#0369a1">關鍵：形容詞褒貶</text>
  <rect x="172" y="46" width="136" height="134" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">維度二：敘事視角</text>
  <text x="182" y="92" font-size="10" fill="#78350f">• 第一人稱「我」：</text>
  <text x="190" y="108" font-size="10" fill="#78350f">真實親切、共鳴強</text>
  <text x="182" y="130" font-size="10" fill="#78350f">• 第三人稱旁觀：</text>
  <text x="190" y="146" font-size="10" fill="#78350f">客觀全面、權威感</text>
  <rect x="324" y="46" width="136" height="134" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">維度三：論證結構</text>
  <text x="334" y="92" font-size="10" fill="#14532d">• 數據圖表佐證</text>
  <text x="334" y="112" font-size="10" fill="#14532d">• 古今實例對比</text>
  <text x="334" y="132" font-size="10" fill="#14532d">• 設問破題／留白</text>
  <text x="334" y="156" font-size="10" font-weight="700" fill="#166534">關鍵：段落功能</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">審題提醒：題幹問「寫作手法」看修辭結構；問「觀點立場」看核心主張</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">切忌答非所問，把內容正確的選項誤選為手法比較題的答案</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 「如果學校取消早自習小考，學生就會失去讀書動力，最後競爭力全失、國家陷入衰退」，這句話犯了哪一種邏輯謬誤？"
            }
          },
          confusions: [
            {
              title: "雙文本四大關係易混淆判別表",
              compareTable: {
                headers: ["易混組合", "核心差異", "判斷實例"],
                rows: [
                  ["正反對立 vs. 視角互補", "對立是「彼此否定結論」；互補是「切入點不同但可並存」", "甲談AI提升效率，乙談AI須防隱私外洩→實為互補提醒，非全面否定AI"],
                  ["理論印證 vs. 問題解方", "印證是「抽象原理＋具體事例」；解方是「指出困境＋提出對策」", "甲講「從眾效應」原理，乙寫餐廳排隊實驗→理論印證"],
                  ["作者立場 vs. 假想敵觀點", "「有人認為…然而…」前者是假想敵，後者才是作者立場", "「不少人覺得手寫過時，其實手寫有助記憶」→作者支持手寫"]
                ]
              },
              trapAlert: "常考陷阱：乙文提醒某項政策的風險與配套，不代表乙文「反對」該政策！務必檢視乙文究竟是「全盤否定」還是「有條件支持／修正」。"
            },
            {
              title: "客觀事實 vs. 主觀觀點辨識表",
              compareTable: {
                headers: ["句型特徵", "歸屬類型", "判讀關鍵詞"],
                rows: [
                  ["「根據 2025 年調查，68% 國中生每週使用圖書館」", "客觀事實", "有明確統計數字、機構、時間、可驗證"],
                  ["「這項數據證明紙本閱讀已徹底過時，應該全面淘汰」", "主觀觀點", "含「證明、徹底、應該」等價值判斷與推論"],
                  ["「該路段增設人行道後，事故件數較去年減少三成」", "客觀事實", "陳述可查核的前後統計變化"],
                  ["「此舉堪稱近年最具遠見的城市改造典範」", "主觀觀點", "含「堪稱、最具遠見、典範」等褒貶評價"]
                ]
              },
              trapAlert: "遇到「數據＋評價」混寫的句子，須拆分前半為事實、後半為作者推論，不可將作者的評價當成客觀定論。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "雙文本基礎判讀",
              passage: {
                title: "校園「手機統一保管」政策甲乙觀點",
                meta: "原創現代白話雙文本｜校園議題對讀",
                blocks: [
                  {
                    label: "甲文",
                    body: "上課時手機頻繁跳出社群通知，即使學生沒有點開螢幕，餘光掃過亮起的提示燈就足以中斷專注力。實證觀察顯示，實施早自習統一保管手機的班級，課堂討論投入度明顯提升，下課時同學面對面交談的頻率也顯著增加。因此，校園適度限制手機使用，實為保護學習專注力與真實人際互動的必要措施。"
                  },
                  {
                    label: "乙文",
                    body: "單純將手機鎖進保管箱，或許能換來八小時的課堂安靜，卻無法教會學生如何在數位時代自律。許多學生一放學領回手機，反而因整日的剝奪感而展開報復性滑手機直到深夜。與其採取一刀切的強制沒收，學校更應該搭配「數位時間管理課程」，引導學生練習設定勿擾模式與自主規劃使用時段，才能培養受用一生的自制力。"
                  }
                ]
              },
              stem: "關於甲、乙兩文對「校園手機統一保管」的立場比較，下列敘述何者最精準？",
              options: [
                { label: "A", text: "甲文認為統一保管有助提升課堂專注與面對面互動；乙文則指出單純強制保管恐引發放學後報復性使用，主張應以自律教育取代一刀切沒收" },
                { label: "B", text: "甲文主張學生完全不應擁有手機；乙文則認為上課期間可以自由滑手機聊天" },
                { label: "C", text: "甲、乙兩文皆高度肯定強制統一保管是最完美的終極解方" },
                { label: "D", text: "甲文採用歷史故事舉證；乙文則引用大量國際統計數據佐證" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位甲文核心：肯定統一保管對課堂專注與真實互動的效益。",
                  "定位乙文核心：批判「單純鎖進保管箱」會造成放學報復性滑手機，主張改以數位自律課程引導。"
                ],
                conceptBasis: "雙文本觀點立場精準歸納。",
                optionAnalysis: {
                  A: "正確：完整且不過度推論地呈現甲乙兩文的立場差異。",
                  B: "錯誤：甲文僅主張「校園適度限制」，乙文亦未主張上課可自由滑手機，皆屬極端曲解。",
                  C: "錯誤：乙文明確指出單純強制保管的盲點，並非高度肯定。",
                  D: "錯誤：甲乙兩文皆未引用歷史故事或具體國際統計數字。"
                }
              }
            },
            {
              id: "jh9-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "讓步轉折辨析",
              stem: "閱讀下列短文：「固然人工智慧繪圖能在數秒內產出精緻畫面，大幅降低商業設計的初期成本；然而，若創作者因此放棄基本素描觀察與構圖思辨，最終只會淪為只會輸入關鍵字的指令操作員。」這段文字作者的真正立場為何？",
              options: [
                { label: "A", text: "全面讚美人工智慧繪圖，認為基本素描已經毫無學習價值" },
                { label: "B", text: "雖承認 AI 繪圖具備效率與成本優勢，但核心立場在警示創作者不可因此荒廢基本功與獨立思辨" },
                { label: "C", text: "主張政府應立刻立法全面禁止人工智慧繪圖軟體上市" },
                { label: "D", text: "認為商業設計不需要考慮初期成本，只要手繪就一定能成功" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識「固然……然而……」讓步轉折結構。",
                  "「固然」之後為讓步承認 AI 效率；「然而」之後才是作者真正想強調的警訊：不可放棄觀察力與構圖思辨。"
                ],
                conceptBasis: "讓步轉折句與作者真正立場判別。",
                optionAnalysis: {
                  A: "錯誤：只擷取前半讓步句，與後半警訊背道而馳。",
                  B: "正確：精準掌握「先讓步肯定效率、再轉折警示基本功」的雙層結構。",
                  C: "錯誤：原文未主張立法禁止軟體上市，屬過度推論。",
                  D: "錯誤：原文承認 AI 降低初期成本，並未否定成本考量。"
                }
              }
            },
            {
              id: "jh9-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "雙文本關係判斷",
              passage: {
                title: "「老屋活化」與「在地記憶」雙文本對讀",
                meta: "原創現代文化雙文本｜都市更新議題",
                blocks: [
                  {
                    label: "甲文",
                    body: "老街區裡年久失修的紅磚老屋，若只一味要求原封不動保存，卻缺乏穩定的商業收益支撐修繕經費，最終只會在風雨中頹圮倒塌。近年許多地方引入文創咖啡館與設計旅宿，透過空間再造讓老屋重新產生人流與營收，不僅保住了建築骨架，更讓年輕世代願意走進老城消費，為沒落的街區注入活水。"
                  },
                  {
                    label: "乙文",
                    body: "走進台灣各地標榜「老屋新生」的觀光老街，卻常有一種似曾相識的失落感：清一色的乾燥花牆、高價網美甜點店與雷同的文創選物，原本修鞋的老師傅與賣傳統米糕的老店，則因租金飆漲被迫搬離。當老屋只剩下一層可供拍照打卡的紅磚外殼，卻掏空了原本的社區生活與工藝脈絡，這樣的活化究竟是重生，還是另一種溫柔的抹除？"
                  }
                ]
              },
              stem: "關於甲、乙兩文的關係與寫作手法比較，下列分析何者正確？",
              options: [
                { label: "A", text: "甲文著重商業活化對建築存續與街區經濟的正面效益；乙文則反思商業化帶來的同質性與原住戶流失隱憂，兩文呈現立場張力與深層反思" },
                { label: "B", text: "甲、乙兩文皆反對引入任何商業活動進入老屋，主張老屋應全數由政府買下封存" },
                { label: "C", text: "甲文以反問句作結引發讀者深思；乙文則完全採用客觀中立的統計數字鋪陳" },
                { label: "D", text: "乙文完全印證了甲文「引進咖啡館即可完整保留社區文化」的論點" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "比較內容立場：甲肯定商業收益拯救老屋建築與人流；乙憂心過度商業化與租金飆漲導致「有殼無魂」、在地脈絡被抹除。",
                  "比較修辭手法：以反問句作結的是乙文（「究竟是重生，還是另一種溫柔的抹除？」），並非甲文。"
                ],
                conceptBasis: "雙文本立場張力與寫作手法跨篇比較。",
                optionAnalysis: {
                  A: "正確：精準對應甲的經濟保存視角與乙的文化流失反思。",
                  B: "錯誤：甲文正面肯定文創咖啡館等商業收益，並未反對商業活動。",
                  C: "錯誤：張冠李戴，反問句結尾出現在乙文，且乙文並無統計數字。",
                  D: "錯誤：乙文是在反思與質疑甲文模式可能產生的副作用，非印證。"
                }
              }
            },
            {
              id: "jh9-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨篇對話推論",
              passage: {
                title: "「老屋活化」與「在地記憶」雙文本對讀（承上題）",
                meta: "原創現代文化雙文本｜跨篇回應推論",
                blocks: [
                  {
                    label: "甲文要旨",
                    body: "老屋若缺乏商業收益支撐修繕經費終將頹圮，引進文創咖啡館與旅宿可保住建築並帶動人流。"
                  },
                  {
                    label: "乙文要旨",
                    body: "過度商業化與租金飆漲使傳統老店被迫搬離，各地老街趨於同質化，只剩紅磚外殼卻掏空在地生活記憶。"
                  }
                ]
              },
              stem: "若乙文作者讀了甲文「引進文創咖啡館與旅宿可為老城注入活水」的說法，依乙文核心觀點，他最可能會提出哪一項回應？",
              options: [
                { label: "A", text: "老屋本來就不值得花錢修繕，全部拆除改建高樓大廈最符合現代需求" },
                { label: "B", text: "咖啡館與旅宿的營收太低，應該改開大型連鎖量販店才能帶來更多人流" },
                { label: "C", text: "商業人流固然能支撐修繕，但若缺乏租金管控與在地工藝留存機制，只會讓老街千篇一律、失去原本的社區靈魂" },
                { label: "D", text: "年輕世代根本不喜歡走進老城，所以甲文所說的人流增加純屬虛構" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "提取乙文核心關懷：反對「同質化」與「租金飆漲驅逐原住戶／掏空在地生活脈絡」。",
                  "比對四選項：(C) 緊扣乙文對「同質化」與「原住戶工藝留存」的憂慮，未偏離原意且無極端曲解。"
                ],
                conceptBasis: "跨篇對話推論：「依文本核心標準提出合理回應」。",
                optionAnalysis: {
                  A: "錯誤：乙文珍視老街與在地記憶，絕不會主張拆除改建高樓。",
                  B: "錯誤：乙文擔憂的是過度商業化與抹除特色，不可能改推大型連鎖量販店。",
                  C: "正確：完全符合乙文核心關懷，指出光有商業人流不足以守護在地文化靈魂。",
                  D: "錯誤：乙文並未否認觀光人流，而是質疑打卡消費背後的文化空洞化。"
                }
              }
            },
            {
              id: "jh9-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "事實與觀點辨析",
              stem: "新聞與評論常將客觀事實與主觀觀點交錯呈現。下列四個句子中，何者屬於**純粹的客觀事實陳述**，不含作者的主觀價值判斷？",
              options: [
                { label: "A", text: "這座全新落成的海濱步道設計極具巧思，勢必成為今年最受歡迎的打卡秘境" },
                { label: "B", text: "依據氣象署觀測紀錄，本測站七月累積降雨量為 412 毫米，較近十年同期平均多出兩成" },
                { label: "C", text: "與其花大筆預算興建華而不實的景觀橋，地方政府更應該優先修補鄉間道路" },
                { label: "D", text: "隨著短影音平台普及，現代青少年的閱讀深度已無可挽回地全面崩壞" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢核「可查證性」與「評價詞彙」：(A)「極具巧思、勢必」為評價預測；(C)「華而不實、更應該」為價值主張；(D)「無可挽回、全面崩壞」為主觀誇張評價。",
                  "(B) 僅陳述氣象署觀測數據與十年同期比較，完全客觀可查證。"
                ],
                conceptBasis: "客觀事實陳述與主觀觀點判斷之區分。",
                optionAnalysis: {
                  A: "錯誤：「極具巧思」為審美評價，「勢必」為主觀預測。",
                  B: "正確：來源明確、數據具體、無褒貶評價，為標準客觀事實陳述。",
                  C: "錯誤：「華而不實」帶強烈貶義，「更應該」屬政策主張。",
                  D: "錯誤：「無可挽回地全面崩壞」為高度主觀且極端化的價值判斷。"
                }
              }
            },
            {
              id: "jh9-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "雙文本互補印證",
              passage: {
                title: "「專注力」與「背景白噪音」雙文本",
                meta: "原創現代科普雙文本｜理論與實例對讀",
                blocks: [
                  {
                    label: "甲文",
                    body: "認知心理學研究發現，人類大腦在絕對安靜的環境下，有時反而會因為缺乏基本聽覺刺激而過度警覺，任何突如其來的細微聲響（如隔壁翻書或走廊腳步聲）都會瞬間打斷思緒。相對地，頻率均勻、沒有語意干擾的低音量環境音（如細雨聲或咖啡館低語），能形成一層「聲音遮蔽幕」，降低突發雜音的對比度，幫助部分人進入穩定的心流狀態。"
                  },
                  {
                    label: "乙文",
                    body: "高三備考期間，我原以為躲在完全無聲的房間裡念書效率最高，卻總是因為樓下偶爾傳來的機車聲或時鐘滴答聲而心煩意亂。後來我試著在書桌旁播放輕柔的雨聲白噪音，神奇的是，那些零星的環境突發聲響不再刺耳，我竟然第一次連續專注寫完兩回數學模擬卷。"
                  }
                ]
              },
              stem: "關於甲、乙兩文的邏輯關係與敘述視角，下列分析何者最恰當？",
              options: [
                { label: "A", text: "甲、乙兩文立場尖銳對立，乙文以親身經歷推翻了甲文的心理學研究" },
                { label: "B", text: "甲文以客觀第三人稱闡述「聲音遮蔽」原理，乙文則以第一人稱備考經驗具體印證甲文論點" },
                { label: "C", text: "甲文主張所有人念書都必須播放搖滾樂，乙文則建議大家去圖書館保持絕對安靜" },
                { label: "D", text: "乙文指出雨聲白噪音雖然好聽，卻會嚴重干擾數學計算的準確率" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "判斷兩文關係：甲文說明「無語意環境音形成聲音遮蔽、有助穩定心流」的心理學機制；乙文以自身在無聲房間分心、改聽雨聲白噪音後順利專注的經歷加以印證。",
                  "確認視角差異：甲文為第三人稱科普說明，乙文為第一人稱親身體驗。"
                ],
                conceptBasis: "雙文本「理論印證型」關係與敘述視角比較。",
                optionAnalysis: {
                  A: "錯誤：乙文經驗完全支持甲文理論，並非推翻。",
                  B: "正確：準確指出「客觀原理」與「第一人稱實例印證」的搭配關係。",
                  C: "錯誤：甲文強調「低音量、無語意干擾」環境音，絕非搖滾樂；乙文在無聲環境反而分心。",
                  D: "錯誤：乙文因此「連續專注寫完兩回數學模擬卷」，並未干擾計算。"
                }
              }
            },
            {
              id: "jh9-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "批判閱讀邏輯 [超綱延伸]",
              stem: "[超綱延伸] 某網路評論寫道：「市政府宣布圖書館週末延長開放後，本市今年夏季冷氣用電量創下新高；由此可見，圖書館延長開放正是導致全市用電暴增的元凶，應該立刻縮短開館時間。」這段論述最明顯犯了哪一項邏輯謬誤？",
              options: [
                { label: "A", text: "以偏概全：只訪問了一位圖書館員就推論全市市民的想法" },
                { label: "B", text: "訴諸權威：盲目引用氣象專家頭銜卻不給出任何數據" },
                { label: "C", text: "相關誤作因果：忽略「夏季高溫」等主要變數，僅因兩事同期間發生便將圖書館延時開館武斷歸咎為全市用電暴增的主因" },
                { label: "D", text: "循環論證：用同一個定義反覆解釋延長開放的意思" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "拆解題幹推論鏈：A（圖書館週末延長開放）與 B（全市夏季冷氣用電創高）發生在同一時期，評論者直接斷言 A 是 B 的元凶。",
                  "檢核遺漏變數：夏季極端高溫、家戶與商辦用電皆為關鍵變數，單一圖書館週末延長數小時不足以造成全市用電暴增，屬典型的「相關誤作因果」。"
                ],
                conceptBasis: "[超綱延伸] 批判性閱讀與「相關誤作因果」邏輯謬誤辨析。",
                optionAnalysis: {
                  A: "錯誤：題幹未提及訪問單一館員，非樣本不足之以偏概全。",
                  B: "錯誤：題幹完全未引用任何權威專家頭銜。",
                  C: "正確：精準點破忽略第三變數（夏季高溫等）、將時間重疊武斷當作因果關係的謬誤。",
                  D: "錯誤：題幹並非同義反覆的循環論證。"
                }
              }
            },
            {
              id: "jh9-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "批判閱讀進階 [超綱延伸]",
              stem: "[超綱延伸] 在一場關於「校園營養午餐是否推行每週一日蔬食」的辯論中，反方發言：「如果不讓學生每天中午吃肉，學生就會蛋白質不足、發育遲緩，接著上課無力、成績一落千丈，最終影響整個世代的國家競爭力！」正方若要直指這段發言的邏輯破綻，最精準的反駁為何？",
              options: [
                { label: "A", text: "指出反方犯了「滑坡謬誤」，將一週僅有一餐改為蔬食（且豆類蛋奶仍具優質蛋白質）誇張推演至國家競爭力崩潰，缺乏必然因果鏈結" },
                { label: "B", text: "承認反方說得完全正確，改主張全校學生從明天起改吃全素七天" },
                { label: "C", text: "批評反方發言者本身喜歡吃炸雞，因此他的論點一定全是謊言" },
                { label: "D", text: "要求學校廢除營養午餐，讓學生各自帶便當就不會有爭論" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "識別反方論證結構：每週一日蔬食 → 發育遲緩 → 成績崩盤 → 國家競爭力瓦解，每一步之間都缺乏必然因果連結，且忽略植物性蛋白與其他六日飲食，屬典型「滑坡謬誤」。",
                  "排除人身攻擊 (C) 與偏離議題的選項 (B)(D)。"
                ],
                conceptBasis: "[超綱延伸] 滑坡謬誤之精準辨識與理性反駁。",
                optionAnalysis: {
                  A: "正確：直指「滑坡謬誤」核心破綻並以營養常識補破其前提漏洞，最具說服力。",
                  B: "錯誤：未針對邏輯破綻反駁，反而走向另一極端。",
                  C: "錯誤：攻擊對方個人飲食習慣屬「人身攻擊謬誤」，無法有效反駁論點本身。",
                  D: "錯誤：屬轉移焦點，未回應蔬食與營養的辯論核心。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "jh9-2",
      semesterLabel: "九下",
      bookTitle: "國中國文九下：非連續文本、陌生文言實戰與會考寫作銜接",
      units: [
        /* ==================== Unit 4: jh9-2-u1 (Ch4) ==================== */
        {
          id: "jh9-2-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中國文",
          track: "會考總複習",
          code: "Ch4",
          title: "非連續文本、圖表整合與生活情境推論",
          subtitle: "公告海報、統計圖表、法規條文與跨領域資訊的精準判讀",
          examTags: ["非連續文本", "圖表整合", "條文條件檢核", "生活情境題", "數據陷阱", "跨領域素養"],
          summary:
            "國中教育會考高度重視真實生活情境的閱讀應用，常以「非連續文本」（如借閱規則、展覽票價表、車次時刻表、用藥標示、統計圖表與法規條文）搭配情境對話命題。本單元建立「條件清單檢核法」、「圖表軸線與單位排雷法」以及「例外條款（但書）鎖定術」，幫助學生在複雜資訊中零遺漏、零誤判地完成生活推論。",
          seniorBridge: {
            title: "銜接高中跨領域素養與數據邏輯檢核",
            desc: "將國中非連續文本的條件篩選與圖表趨勢判讀，銜接至高中學測跨科素養題組（自然／社會數據與文本互證）及資訊真偽檢核。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "認識非連續文本的常見類型，掌握「先看問題→鎖定欄位→核對條件」的高效讀圖表步驟。",
              keyPoints: [
                {
                  heading: "非連續文本三大類型與「逆向鎖定法」",
                  content:
                    "相較於由段落連貫構成的「連續文本」，「非連續文本」是以表格、清單、圖表、流程圖、地圖或條列公告呈現資訊。面對這類題型，最有效率的讀法不是逐字背誦表格，而是「逆向鎖定法」：(1)先讀題目情境的人物條件（如身分、年齡、時間、人數、是否含優惠資格）；(2)依條件回到表格與備註欄精準定位對應欄位；(3)務必檢查表格下方字體較小的「註、備註、注意事項、除外條款」，因為會考最常把關鍵反轉條件藏在備註裡！",
                  formula: "非連續文本三步：拆人物條件 → 定位主表欄位 → 強制複查「備註／但書」",
                  svgCaption: "非連續文本逆向鎖定與備註排雷流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非連續文本逆向鎖定流程圖">
  <defs>
    <marker id="jh9-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">非連續文本解題「逆向鎖定法」</text>
  <rect x="20" y="46" width="132" height="118" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="86" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 拆情境條件</text>
  <text x="30" y="94" font-size="10" fill="#0c4a6e">• 身分（學生／敬老）</text>
  <text x="30" y="114" font-size="10" fill="#0c4a6e">• 時間（平日／假日）</text>
  <text x="30" y="134" font-size="10" fill="#0c4a6e">• 數量（人數／件數）</text>
  <line x1="152" y1="105" x2="170" y2="105" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jh9-u4-m1)"/>
  <rect x="174" y="46" width="132" height="118" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 查主表交叉點</text>
  <text x="184" y="94" font-size="10" fill="#14532d">• 對準直欄與橫列</text>
  <text x="184" y="114" font-size="10" fill="#14532d">• 確認單位與基準</text>
  <text x="184" y="134" font-size="10" fill="#14532d">• 標記「以上／未滿」</text>
  <line x1="306" y1="105" x2="324" y2="105" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jh9-u4-m1)"/>
  <rect x="328" y="46" width="132" height="118" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="394" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">3. 強制查備註！</text>
  <text x="338" y="94" font-size="10" fill="#7f1d1d">• 不得併用優惠？</text>
  <text x="338" y="114" font-size="10" fill="#7f1d1d">• 國定假日例外？</text>
  <text x="338" y="134" font-size="10" fill="#7f1d1d">• 需事先預約？</text>
  <g class="svg-anno">
    <rect x="24" y="182" width="432" height="58" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">關鍵界線詞彙：「以上／以下／以內」含本數；「未滿／超過／逾」不含本數！</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#78350f">例：「未滿 12 歲免費」→ 剛滿 12 歲生日當天就「不符合」免費資格，須購票</text>
  </g>
</svg>`
                },
                {
                  heading: "統計圖表判讀四大要素：標題、軸線、單位與圖例",
                  content:
                    "跨領域題組常附長條圖、折線圖、圓餅圖或雙軸圖。判讀任何圖表前，必須依序掃描四大要素：(1)「圖表標題與資料來源」：確認統計對象、年份與母體範圍；(2)「橫軸與縱軸座標」：注意縱軸是否從 0 開始（截斷縱軸會視覺放大微小差異）；(3)「數值單位與比例」：區分「絕對人數（人）」與「占比百分比（%）」，占比上升不等於總數一定增加；(4)「圖例與附註」：確認實線／虛線或不同色塊分別代表哪個群體，避免看錯對應曲線。",
                  formula: "圖表四檢核：標題範圍 → 座標軸起點 → 單位（人數 vs. 百分比） → 圖例對應",
                  svgCaption: "統計圖表四大判讀要素與視覺陷阱示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="統計圖表四大判讀要素示意圖">
  <defs>
    <marker id="jh9-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">統計圖表判讀四要素與常見陷阱</text>
  <rect x="24" y="44" width="206" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="127" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">範例：雙指標折線／長條圖</text>
  <line x1="56" y1="164" x2="210" y2="164" stroke="#334155" stroke-width="1.5"/>
  <line x1="56" y1="164" x2="56" y2="76" stroke="#334155" stroke-width="1.5"/>
  <text x="48" y="84" text-anchor="end" font-size="9" fill="#475569">80%</text>
  <text x="48" y="122" text-anchor="end" font-size="9" fill="#475569">40%</text>
  <text x="48" y="164" text-anchor="end" font-size="9" fill="#dc2626" font-weight="700">0%</text>
  <rect x="74" y="128" width="22" height="36" fill="#38bdf8"/>
  <rect x="116" y="102" width="22" height="62" fill="#38bdf8"/>
  <rect x="158" y="88" width="22" height="76" fill="#0284c7"/>
  <polyline points="85,134 127,114 169,98" fill="none" stroke="#ea580c" stroke-width="2"/>
  <circle cx="85" cy="134" r="3" fill="#ea580c"/>
  <circle cx="127" cy="114" r="3" fill="#ea580c"/>
  <circle cx="169" cy="98" r="3" fill="#ea580c"/>
  <text x="85" y="178" text-anchor="middle" font-size="9" fill="#475569">2023</text>
  <text x="127" y="178" text-anchor="middle" font-size="9" fill="#475569">2024</text>
  <text x="169" y="178" text-anchor="middle" font-size="9" fill="#475569">2025</text>
  <rect x="246" y="44" width="214" height="142" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">三大會考圖表地雷</text>
  <text x="258" y="90" font-size="10" fill="#7f1d1d">1. 比例 ≠ 總人數：</text>
  <text x="268" y="106" font-size="10" fill="#7f1d1d">母體人數縮小，占比仍可上升</text>
  <text x="258" y="126" font-size="10" fill="#7f1d1d">2. 截斷縱軸視覺誇大：</text>
  <text x="268" y="142" font-size="10" fill="#7f1d1d">起點非 0 時須看實際數值差</text>
  <text x="258" y="162" font-size="10" fill="#7f1d1d">3. 趨勢 ≠ 因果原因：</text>
  <text x="268" y="178" font-size="10" fill="#7f1d1d">圖表只呈現現象，不直接證明原因</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實戰口訣：圖表題選項若出現「因為……導致……」須回文確認有無文字佐證！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">單純數據上升只代表「趨勢」，未經文本說明切勿腦補上升原因</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若某校 2024 年全校有 1000 人、參加社團比例為 50%；2025 年全校減為 600 人、參加社團比例升為 60%。請問 2025 年參加社團的「實際人數」是增加還是減少？"
            },
            standard: {
              focus: "熟練法規條文的「原則／但書／且或邏輯」拆解，以及多文本（圖表＋公告＋對話）的交叉整合推論。",
              keyPoints: [
                {
                  heading: "法規與規則條文的「原則＋但書」與「且／或」邏輯",
                  content:
                    "會考極愛考圖書館規則、退票辦法、保固條款或自治條例。解讀條文最關鍵的是分清三個邏輯連接詞：(1)「且／並／同時符合」（AND 邏輯）：所有列舉條件必須「全部成立」，缺一不可；(2)「或／之一者」（OR 邏輯）：只要符合「其中任一項」即成立；(3)「但／惟／除外」（但書條款）：原則成立時，若落入但書情境就會被推翻或適用例外規定。閱讀時在題本上標註「且＝全對、或＝擇一、但＝反轉」，即可杜絕粗心失分。",
                  formula: "條文三邏輯：且（全數滿足）｜或（擇一滿足）｜但書（例外反轉原則）",
                  svgCaption: "法規條文「且／或／但書」邏輯判定樹狀圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="法規條文且或但書邏輯判定圖">
  <defs>
    <marker id="jh9-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">法規條文與規則判定邏輯樹</text>
  <rect x="150" y="40" width="180" height="34" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="240" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">步驟 1：檢核原則條件</text>
  <line x1="190" y1="74" x2="110" y2="102" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u4-m3)"/>
  <line x1="290" y1="74" x2="370" y2="102" stroke="#475569" stroke-width="1.5" marker-end="url(#jh9-u4-m3)"/>
  <rect x="24" y="106" width="190" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="119" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">「且／並」（AND 邏輯）</text>
  <text x="119" y="148" text-anchor="middle" font-size="10" fill="#78350f">條件 A 與條件 B 須「同時成立」</text>
  <rect x="266" y="106" width="190" height="58" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="361" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">「或／之一」（OR 邏輯）</text>
  <text x="361" y="148" text-anchor="middle" font-size="10" fill="#14532d">符合 A 或 B「其中一項」即成立</text>
  <line x1="240" y1="164" x2="240" y2="188" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jh9-u4-m3)"/>
  <g class="svg-anno">
    <rect x="34" y="192" width="412" height="50" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="240" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">步驟 2：最終複查「但書（但／惟／下列情形不在此限）」</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#7f1d1d">若命中但書條款，原則規定直接反轉（例：符合退票原則，但特價票不適用）</text>
  </g>
</svg>`
                },
                {
                  heading: "多媒材交叉整合：文字敘述 × 表格數據互證",
                  content:
                    "高難度非連續文本題組往往結合「一則短文說明＋一張統計圖表（或價目表）＋一段情境對話」。命題核心在於「跨媒材互證」：例如文字說明某產品的適用限制，表格列出價格與尺寸，對話交代當事人的預算與需求。解題時可用「條件刪去矩陣」：把四個選項（或四個方案）列為橫列，把文、表、對話中的限制條件列為直欄，逐格打勾或打叉，唯一全數打勾者即為鐵證正解。",
                  formula: "跨媒材整合＝文字限制（質性）× 表格數據（量化）× 情境需求（目標）→ 矩陣逐格刪去",
                  svgCaption: "多媒材交叉整合條件刪去矩陣示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多媒材交叉整合條件刪去矩陣圖">
  <defs>
    <marker id="jh9-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">跨媒材情境題「條件刪去矩陣」範例</text>
  <rect x="24" y="44" width="432" height="28" fill="#1e293b" rx="4"/>
  <text x="74" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">方案</text>
  <text x="172" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">預算上限(表)</text>
  <text x="278" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">開放時段(文)</text>
  <text x="388" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">但書檢核(註)</text>
  <rect x="24" y="74" width="432" height="28" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="74" y="92" text-anchor="middle" font-size="11" fill="#334155">方案甲</text>
  <text x="172" y="92" text-anchor="middle" font-size="11" fill="#16a34a" font-weight="700">✓ 符合</text>
  <text x="278" y="92" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="700">✗ 週一休館</text>
  <text x="388" y="92" text-anchor="middle" font-size="11" fill="#64748b">淘汰</text>
  <rect x="24" y="102" width="432" height="28" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="74" y="120" text-anchor="middle" font-size="11" fill="#334155">方案乙</text>
  <text x="172" y="120" text-anchor="middle" font-size="11" fill="#16a34a" font-weight="700">✓ 符合</text>
  <text x="278" y="120" text-anchor="middle" font-size="11" fill="#16a34a" font-weight="700">✓ 符合</text>
  <text x="388" y="120" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="700">✗ 須滿 10 人</text>
  <rect x="24" y="130" width="432" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="74" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">方案丙</text>
  <text x="172" y="149" text-anchor="middle" font-size="11" fill="#166534" font-weight="700">✓ 符合</text>
  <text x="278" y="149" text-anchor="middle" font-size="11" fill="#166534" font-weight="700">✓ 符合</text>
  <text x="388" y="149" text-anchor="middle" font-size="11" fill="#166534" font-weight="700">✓ 全部過關</text>
  <g class="svg-anno">
    <rect x="24" y="176" width="432" height="64" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">為什麼一定要畫打勾矩陣？</text>
    <text x="240" y="218" text-anchor="middle" font-size="10" fill="#4c1d95">大腦同時記憶 4 項以上條件極易漏看「休館日／最低人數／不可併用」，</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">逐格核對能把非連續文本的正確率推升至 100%！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某博物館規定：「凡設籍本市市民，或持有有效學生證者，平日入場免費；但特展區不適用免費優惠。」若一名外縣市國中生於平日攜帶學生證參觀，他參觀「常設展」與「特展區」分別需要購票嗎？"
            },
            advanced: {
              focus: "進階識破媒體資訊圖表（Infographic）的數據偏誤、母體切換陷阱，並連結生活科普文本的科學推論。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 資訊圖表的數據偏誤：母體切換、平均數陷阱與樣本選擇",
                  content:
                    "[超綱延伸] 在高階素養題與現實媒體識讀中，圖表本身往往暗藏「數據誤導」：(1)「平均數 vs. 中位數陷阱」：少數極端高值（如高收入者）會大幅拉高平均數，使平均數無法代表多數人的真實處境；(2)「母體切換陷阱」：例如前半段談「受訪者中 70% 支持」，後半段卻偷換成「全國七成民眾支持」，忽略抽樣僅限特定網路族群；(3)「相對增幅 vs. 絕對增量」：基數極小時（如從 1 人增為 2 人），成長率高達 100%，聽起來驚人卻僅多 1 人。",
                  formula: "媒體識讀三防線：看清母體範圍｜分辨平均數與中位數｜還原成長率背後的原始基數",
                  svgCaption: "數據識讀三大隱藏偏誤示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數據識讀三大隱藏偏誤圖">
  <defs>
    <linearGradient id="jh9-u4-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fee2e2"/>
      <stop offset="100%" stop-color="#fef3c7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 資訊圖表三大隱藏偏誤拆解</text>
  <rect x="20" y="46" width="136" height="132" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 平均數陷阱</text>
  <text x="30" y="92" font-size="10" fill="#0c4a6e">• 極端值拉高平均</text>
  <text x="30" y="112" font-size="10" fill="#0c4a6e">• 須對照「中位數」</text>
  <text x="30" y="132" font-size="10" fill="#0c4a6e">  才知多數人實況</text>
  <text x="30" y="158" font-size="10" font-weight="700" fill="#0369a1">防範：問分布結構</text>
  <rect x="172" y="46" width="136" height="132" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 母體偷換</text>
  <text x="182" y="92" font-size="10" fill="#78350f">• 網路問卷 ≠ 全民</text>
  <text x="182" y="112" font-size="10" fill="#78350f">• 抽樣對象偏斜</text>
  <text x="182" y="132" font-size="10" fill="#78350f">  不可推論全體</text>
  <text x="182" y="158" font-size="10" font-weight="700" fill="#92400e">防範：查問卷來源</text>
  <rect x="324" y="46" width="136" height="132" rx="8" fill="url(#jh9-u4-g1)" stroke="#dc2626"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">3. 基數誇大</text>
  <text x="334" y="92" font-size="10" fill="#7f1d1d">• 1 例 → 2 例</text>
  <text x="334" y="112" font-size="10" fill="#7f1d1d">• 號稱「暴增 100%」</text>
  <text x="334" y="132" font-size="10" fill="#7f1d1d">  實質僅增 1 例</text>
  <text x="334" y="158" font-size="10" font-weight="700" fill="#991b1b">防範：看原始數值</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">高中跨科銜接：此三大數據素養同時適用高中公民、數學統計與國文知性題！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">面對誇張標題數字時，養成「查母體、查基數、查縱軸」的三查習慣</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 跨領域科普實驗流程與變因判讀",
                  content:
                    "[超綱延伸] 近年會考與高中學測皆喜歡將自然科學實驗報告（如植物向光性、材料隔熱測試、心理認知實驗）轉化為國文閱讀題。國文科考的不是艱深專業公式，而是「實驗邏輯與語文精準度」：辨認「操縱變因（刻意改變的唯一條件）」、「控制變因（保持不變的條件）」與「實驗組／對照組的結論邊界」。若實驗僅測試溫度 20°C 至 40°C，結論便不能宣稱「在任何溫度下皆有效」。",
                  formula: "科普文本檢核：鎖定對照組 → 確認單一操縱變因 → 嚴守實驗條件的結論邊界",
                  svgCaption: "跨領域科普實驗變因與結論邊界圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="跨領域科普實驗變因與結論邊界圖">
  <defs>
    <marker id="jh9-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 科普實驗文本閱讀：變因與結論邊界</text>
  <rect x="24" y="46" width="130" height="104" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="89" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">實驗設計</text>
  <text x="34" y="94" font-size="10" fill="#1e40af">• 實驗組 vs. 對照組</text>
  <text x="34" y="114" font-size="10" fill="#1e40af">• 僅變動單一變因</text>
  <text x="34" y="134" font-size="10" fill="#1e40af">• 其餘條件全固定</text>
  <line x1="154" y1="98" x2="174" y2="98" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jh9-u4-m5)"/>
  <rect x="178" y="46" width="124" height="104" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">數據結果</text>
  <text x="188" y="94" font-size="10" fill="#78350f">• 比較兩組差異</text>
  <text x="188" y="114" font-size="10" fill="#78350f">• 檢視樣本與範圍</text>
  <text x="188" y="134" font-size="10" fill="#78350f">• 觀察是否顯著</text>
  <line x1="302" y1="98" x2="322" y2="98" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jh9-u4-m5)"/>
  <rect x="326" y="46" width="130" height="104" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="391" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">合理結論</text>
  <text x="336" y="94" font-size="10" fill="#14532d">• 限於受測條件內</text>
  <text x="336" y="114" font-size="10" fill="#14532d">• 不隨意擴大推論</text>
  <text x="336" y="134" font-size="10" fill="#14532d">• 保留未驗證空間</text>
  <g class="svg-anno">
    <rect x="24" y="172" width="432" height="68" rx="8" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">科普題最常見錯誤選項：把「動物實驗初步有效」偷換為「已證實可治癒人類疾病」</text>
    <text x="240" y="214" text-anchor="middle" font-size="10" fill="#881337">抓準「受測對象、測試範圍、保留語氣（可能／有助於）」，即可避開跨領域誇大陷阱</text>
    <text x="240" y="231" text-anchor="middle" font-size="10" fill="#881337">對接高中學測自然／社會跨域國文題組的核心解題力</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 某新聞標題稱「新型飲品讓受試小鼠記憶力提升 30%」，若選項推論「喝此飲品能讓國中生會考成績大幅進步」，違反了哪一項科普閱讀原則？"
            }
          },
          confusions: [
            {
              title: "條文界線詞彙與邏輯連接詞易錯表",
              compareTable: {
                headers: ["易混淆詞組", "精準法律／公告定義", "舉例判定"],
                rows: [
                  ["「以上／以下／以內」vs.「未滿／超過／逾」", "前者含本數；後者不含本數", "「未滿 6 歲免費」→ 6 歲當天起須購票；「6 歲以下免費」→ 6 歲仍免費"],
                  ["「且／並」vs.「或／之一」", "「且」須全部滿足；「或」擇一即成立", "「設籍本市且滿 65 歲」須兩者兼具；「設籍本市或持學生證」擇一即可"],
                  ["「原則規定」vs.「但書（惟／除外）」", "但書優先於原則，命中但書即反轉結果", "「七日內可退貨，但客製化商品除外」→ 客製化商品隔天亦不可退"]
                ]
              },
              trapAlert: "會考非連續文本最愛在「剛好踩在臨界值（如剛滿 12 歲、剛好第 7 天、剛好滿 20 人）」設計陷阱，務必圈出「以上／未滿」再作答！"
            },
            {
              title: "圖表判讀常見三大誤區對照表",
              compareTable: {
                headers: ["圖表資訊", "正確判讀", "常見錯誤推論"],
                rows: [
                  ["占比（%）上升", "該類別在母體中的比例變高", "誤以為該類別的「實際人數」一定變多（若母體縮水，實際人數反可能減少）"],
                  ["折線圖兩線同步上升", "兩項數據在該期間呈現正相關趨勢", "未見文字說明便武斷宣稱「甲導致乙上升」"],
                  ["問卷統計「受訪者 80% 贊成」", "該批受訪樣本中有八成表示贊成", "誤擴大為「全國八成民眾皆贊成」"]
                ]
              },
              trapAlert: "看到圖表題選項出現「可見……是主要原因」時，一定要回頭確認文字區是否有說明原因；若圖表純呈現數據，該因果選項通常是錯的。"
            }
          ],
          questions: [
            {
              id: "jh9-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "公告條件檢核",
              passage: {
                title: "青山市立美術館票價與優待公告",
                meta: "原創非連續文本｜票價規則表",
                blocks: [
                  {
                    label: "票價規則",
                    body: "【全票】200 元（一般成人）。\n【優待票】100 元（持有效學生證之在學學生、20 人以上團體）。\n【免費入場】未滿 6 歲兒童；年滿 65 歲以上長者（須出示證件）；身心障礙者及其必要陪伴者一人。\n【備註】1. 週一休館（遇國定假日照常開放，隔日順延休館）。2. 本館「敦煌特展」屬特展區，除未滿 6 歲兒童外，其餘免費身分參觀特展區均須另購 120 元特展優待票。3. 各項優惠不得併用。"
                  }
                ]
              },
              stem: "小安一家四口計畫於「週二（前一日為週一國定假日）」前往青山市立美術館參觀常設展與敦煌特展：成員包括爸爸（42歲）、媽媽（40歲）、小安（15歲國中生，帶學生證）與爺爺（68歲，帶身分證）。根據公告，他們當天前往的結果為何？",
              options: [
                { label: "A", text: "全家共需付費 840 元即可順利參觀兩展區" },
                { label: "B", text: "因週一適逢國定假日照常開放，週二順延休館，他們當天無法入場參觀" },
                { label: "C", text: "爺爺年滿 65 歲，參觀常設展與敦煌特展皆完全免費" },
                { label: "D", text: "小安持學生證可免費參觀常設展，只需另付 120 元看特展" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先核對時間條件：計畫於「週二」前往，且「前一日為週一國定假日」。",
                  "查閱【備註 1】：「週一休館（遇國定假日照常開放，隔日順延休館）」。因週一遇國定假日照常開放，故隔日（週二）順延休館，全家當天白跑一趟！"
                ],
                conceptBasis: "非連續文本「逆向鎖定法」與備註條款優先檢核。",
                optionAnalysis: {
                  A: "錯誤：未注意到備註 1 的「隔日順延休館」規定，當天根本未開館。",
                  B: "正確：精準命中備註 1 的時間反轉條件，週二順延休館無法入場。",
                  C: "錯誤：不僅週二休館，且備註 2 明定長者看特展仍須另購 120 元特展優待票。",
                  D: "錯誤：在學學生參觀常設展為優待票 100 元，非免費，且週二休館。"
                }
              }
            },
            {
              id: "jh9-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "界線詞彙判讀",
              passage: {
                title: "星海捷運「青春暢遊券」購買須知",
                meta: "原創非連續文本｜交通票證規則",
                blocks: [
                  {
                    label: "購買與使用規定",
                    body: "1. 適用對象：年滿 12 歲以上、未滿 18 歲之青少年（以購票當日實際足歲計算）。\n2. 票價：每張 150 元，開卡後連續 24 小時內不限次數搭乘。\n3. 退票規定：未開卡之票券於購票日起 7 日以內可全額退費；逾期或已開卡者，恕不受理退費。"
                  }
                ]
              },
              stem: "根據上列規定，下列哪一位青少年的做法或判斷**完全符合**規則？",
              options: [
                { label: "A", text: "剛滿 18 歲生日當天的小華，仍符合「未滿 18 歲」資格，可購買青春暢遊券" },
                { label: "B", text: "小美 14 歲，於 5 月 1 日購票且未開卡，她在 5 月 10 日前往辦理全額退費" },
                { label: "C", text: "小傑 11 歲半，因即將升國中，所以可提前購買並使用青春暢遊券" },
                { label: "D", text: "剛滿 12 歲生日當天的小琪，符合「年滿 12 歲以上」資格，可購買並於開卡後 24 小時內不限次搭乘" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "核對界線詞彙：「年滿 12 歲以上」含 12 歲本數；「未滿 18 歲」不含 18 歲本數；「7 日以內」含第 7 日。",
                  "逐項核對：剛滿 12 歲的小琪符合資格 (D)；剛滿 18 歲已超齡 (A錯)；5/1 到 5/10 逾 7 日 (B錯)；11 歲半未滿 12 歲 (C錯)。"
                ],
                conceptBasis: "條文界線詞彙（以上／未滿／以內）精準判定。",
                optionAnalysis: {
                  A: "錯誤：「未滿 18 歲」不含本數，滿 18 歲生日當天即不適用。",
                  B: "錯誤：5 月 1 日至 5 月 10 日已超過「7 日以內」期限，不得退費。",
                  C: "錯誤：11 歲半未達「年滿 12 歲以上」門檻。",
                  D: "正確：「以上」含本數，剛滿 12 歲完全符合資格，且開卡後 24 小時內不限次數搭乘。"
                }
              }
            },
            {
              id: "jh9-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "統計數據整合推論",
              passage: {
                title: "某國中「課後閱讀媒介」三年抽樣統計摘要",
                meta: "原創非連續文本｜跨年度數據表",
                blocks: [
                  {
                    label: "統計表（每年皆抽樣 500 名學生，單選最常使用媒介）",
                    body: "【2023 年】紙本書籍：48%｜電子書閱讀器：12%｜手機網頁與短文：32%｜有聲書：8%\n【2024 年】紙本書籍：42%｜電子書閱讀器：18%｜手機網頁與短文：30%｜有聲書：10%\n【2025 年】紙本書籍：36%｜電子書閱讀器：24%｜手機網頁與短文：26%｜有聲書：14%\n【說明】本研究僅統計「最常使用之單一媒介」，未測量每日總閱讀時數。"
                  }
                ]
              },
              stem: "依據上列統計資料與說明，下列哪一項推論最為合理且嚴謹？",
              options: [
                { label: "A", text: "2025 年受訪學生每日花在閱讀上的總時數，比 2023 年大幅減少" },
                { label: "B", text: "2023 至 2025 年間，手機網頁與短文的比例持續上升，已超越紙本書籍" },
                { label: "C", text: "三年來紙本書籍占比逐年下降，但至 2025 年仍為單一選項中比例最高者；同時電子書閱讀器與有聲書占比呈現穩定成長" },
                { label: "D", text: "電子書閱讀器占比翻倍，證明學校已全面禁止學生攜帶紙本課外書" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "核對各年數據趨勢：紙本 48%→42%→36%（逐年降，但 2025 年 36% 仍高於其餘三項）；電子書 12%→18%→24%（翻倍成長）；有聲書 8%→10%→14%（穩定成長）；手機 32%→30%→26%（逐年降）。",
                  "檢核【說明】邊界：本研究「未測量每日總閱讀時數」，故不可推論閱讀時數增減。"
                ],
                conceptBasis: "統計數據趨勢判讀與結論邊界檢核。",
                optionAnalysis: {
                  A: "錯誤：說明欄明載「未測量每日總閱讀時數」，屬無依據腦補。",
                  B: "錯誤：手機網頁比例由 32% 降至 26%，且低於紙本的 36%。",
                  C: "正確：每一項數據趨勢與 2025 年最高占比皆完全符合表格。",
                  D: "錯誤：圖表僅呈現媒介占比變化，未提及學校禁止紙本課外書，屬無端猜測原因。"
                }
              }
            },
            {
              id: "jh9-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "法規且或但書判讀",
              passage: {
                title: "市圖「跨館通借與預約書」借閱條例節錄",
                meta: "原創非連續文本｜條文邏輯檢核",
                blocks: [
                  {
                    label: "條文",
                    body: "第五條：讀者持本館借閱證，單次最多可借閱 10 冊（含視聽資料至多 2 件），借期 28 日；惟「熱門新書」借期一律為 14 日且不得續借。\n第六條：借閱圖書逾期歸還者，每冊每逾期 1 日停借 1 日；若同時符合「逾期達 15 日以上」且「經兩次通知仍未歸還」者，須暫停跨館通借權限 30 日。\n第七條：預約書到館保留 5 日，一年內累計「未取預約書達 3 次」或「累計逾期冊數達 10 冊」者，暫停預約權限 60 日。"
                  }
                ]
              },
              stem: "小宇目前沒有任何違規紀錄，本週他一次借了 8 本普通圖書與 2 片 DVD（其中無熱門新書），但後來其中 1 本書逾期 18 天才歸還（期間館方僅寄發過 1 次催還通知）。依據條文，小宇將面臨哪一項處置？",
              options: [
                { label: "A", text: "僅須依第六條停借 18 日，不會被暫停跨館通借權限 30 日，也不會被暫停預約權限 60 日" },
                { label: "B", text: "因逾期已達 15 日以上，直接暫停跨館通借權限 30 日" },
                { label: "C", text: "因同時借了 8 本書與 2 片 DVD 超過 10 冊上限，當場無法借書" },
                { label: "D", text: "因逾期天數超過 10 日，依第七條須暫停預約權限 60 日" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢核第五條：8 本書＋2 片 DVD＝10 冊（視聽資料 2 件未超限），完全合規。",
                  "檢核第六條「且」邏輯：須同時滿足「逾期達 15 日以上」AND「經兩次通知仍未歸還」才停跨館通借；小宇僅收到 1 次通知，故不觸發 30 日處分，僅停借 18 日。",
                  "檢核第七條：停預約權限看的是「累計逾期冊數達 10 冊」，不是「逾期天數 10 日」，小宇僅 1 冊逾期，不觸發。"
                ],
                conceptBasis: "條文「且／或」邏輯與單位（冊數 vs. 天數）精準區分。",
                optionAnalysis: {
                  A: "正確：逐條精準套用「且」條件與「冊數／天數」差異，完全無誤。",
                  B: "錯誤：忽略第六條「且經兩次通知」的必要條件，小宇僅獲 1 次通知。",
                  C: "錯誤：8＋2＝10 冊，且視聽資料至多 2 件，剛好符合第五條上限。",
                  D: "錯誤：混淆第七條的「累計逾期 10 冊」與「逾期 18 天」。"
                }
              }
            },
            {
              id: "jh9-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "生活用藥標示判讀",
              passage: {
                title: "「清涼鎮痛凝膠」外盒仿單節錄",
                meta: "原創非連續文本｜生活安全資訊",
                blocks: [
                  {
                    label: "使用說明與警語",
                    body: "【適應症】暫時緩解輕微肌肉痠痛、關節疲勞與運動扭傷。\n【用法用量】成人及 12 歲以上青少年，每日塗抹患處 3 至 4 次；塗抹後請以肥皂徹底洗淨雙手。\n【注意事項】1. 本品僅供外用，切勿塗抹於開放性傷口、紅腫潰爛處或眼周黏膜。2. 塗抹後請勿使用電熱毯或熱敷袋覆蓋患處，以免加速吸收導致皮膚灼傷。3. 若連續使用 7 日症狀未改善，應立即停用並就醫。"
                  }
                ]
              },
              stem: "關於四位使用者閱讀上列仿單後的操作方式，下列何者**完全安全且符合說明**？",
              options: [
                { label: "A", text: "阿明打球跌倒膝蓋破皮流血，立刻將凝膠厚敷在傷口上以止痛" },
                { label: "B", text: "小芳跑完馬拉松小腿痠痛，抹完凝膠後馬上貼上暖暖包熱敷加強效果" },
                { label: "C", text: "阿志腳踝輕微扭傷連續抹了 10 天仍未好轉，決定每天改抹 6 次加速痊癒" },
                { label: "D", text: "15 歲的小宏練球後肩膀痠痛且皮膚完好，每日塗抹 3 次，每次塗完皆以肥皂洗淨雙手" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "逐項核對【注意事項】禁令：(A) 破皮流血屬開放性傷口，禁用；(B) 貼暖暖包熱敷違反「勿熱敷覆蓋」警語；(C) 逾 7 日未改善未停用就醫，且日抹 6 次超量。",
                  "(D) 年齡 15 歲（滿 12 歲）、皮膚完好、日抹 3 次、肥皂洗手，完全合規。"
                ],
                conceptBasis: "生活情境安全標示與禁忌條件逐項檢核。",
                optionAnalysis: {
                  A: "錯誤：違反注意事項 1「切勿塗抹於開放性傷口」。",
                  B: "錯誤：違反注意事項 2「塗抹後請勿熱敷覆蓋，以免皮膚灼傷」。",
                  C: "錯誤：同時違反「每日 3 至 4 次」用量與「逾 7 日未改善應停用就醫」。",
                  D: "正確：對象、症狀、頻率與洗淨雙手步驟全數符合仿單指示。"
                }
              }
            },
            {
              id: "jh9-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "多條件行程篩選",
              passage: {
                title: "山海農場半日體驗方案比較表",
                meta: "原創非連續文本｜方案篩選矩陣",
                blocks: [
                  {
                    label: "方案表",
                    body: "【方案一：採果趣】每人 280 元｜時段：09:00–12:00｜最低成行：4 人｜備註：限週末開放，雨天取消。\n【方案二：手作果醬】每人 350 元｜時段：13:30–16:00｜最低成行：2 人｜備註：全室內空間，每日皆可預約。\n【方案三：生態導覽】每人 200 元｜時段：09:30–11:30｜最低成行：6 人｜備註：戶外步道，平日週末皆開放。\n【方案四：窯烤披薩】每人 420 元｜時段：14:00–16:30｜最低成行：4 人｜備註：室內半開放棚架，限平日優惠價 380 元。"
                  }
                ]
              },
              stem: "小琳與兩位好友（共 3 人）打算於「週三下午」造訪山海農場，且氣象預報當天有大雨，每人預算上限為 400 元。若要順利成行且不受雨天影響，他們唯一能選擇哪一個方案？",
              options: [
                { label: "A", text: "方案一：採果趣" },
                { label: "B", text: "方案二：手作果醬" },
                { label: "C", text: "方案三：生態導覽" },
                { label: "D", text: "方案四：窯烤披薩" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "列出小琳一行的四項硬條件：人數＝3 人、時間＝週三（平日）下午、天氣＝大雨（須室內）、預算≦400 元。",
                  "逐方案篩選：方案一限週末且須 4 人、雨天取消（淘汰）；方案三在上午且須 6 人、戶外（淘汰）；方案四雖平日 380 元在下午，但最低成行 4 人，3 人無法成行（淘汰）；唯有方案二（350 元、下午、最低 2 人、全室內、每日開放）全數過關！"
                ],
                conceptBasis: "非連續文本「多條件刪去矩陣」實戰應用。",
                optionAnalysis: {
                  A: "錯誤：同時不符人數（須 4 人）、時間（限週末上午）與雨天取消限制。",
                  B: "正確：350 元≦400 元、下午時段、3 人≧2 人、全室內不受大雨影響，全數符合。",
                  C: "錯誤：在上午時段、戶外步道且最低須 6 人成行。",
                  D: "錯誤：最低成行人數為 4 人，小琳一行僅 3 人無法成行。"
                }
              }
            },
            {
              id: "jh9-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "數據偏誤識讀 [超綱延伸]",
              stem: "[超綱延伸] 某網路商城發布廣告宣稱：「本平台今年第一季『無糖氣泡茶』銷售量較去年同期暴增 200%，已成為全台最受歡迎的健康飲品！」從媒體識讀與統計數據的角度審視，這則廣告最可能隱藏哪兩項數據陷阱？",
              options: [
                { label: "A", text: "把折線圖誤畫成圓餅圖，且未標示價格單位" },
                { label: "B", text: "誤用了中位數取代平均數，導致銷售數字被低估" },
                { label: "C", text: "未揭露去年同期的原始銷售基數（若基數極小，成長 200% 實際銷量仍少），且將單一平台數據偷換母體擴大宣稱為「全台最受歡迎」" },
                { label: "D", text: "廣告未附上氣泡茶的化學成分表，違反食品安全法規" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視「暴增 200%」：缺乏原始基數（例如去年僅賣 10 箱、今年賣 30 箱即成長 200%）。",
                  "檢視「本平台 → 全台最受歡迎」：明顯犯了「母體偷換」陷阱，單一商城銷量增幅無法推論為全台灣總銷量第一。"
                ],
                conceptBasis: "[超綱延伸] 數據識讀：原始基數隱藏與母體偷換偏誤。",
                optionAnalysis: {
                  A: "錯誤：題幹為文字廣告，未涉及折線圖或圓餅圖誤繪。",
                  B: "錯誤：廣告中完全未提及平均數或中位數。",
                  C: "正確：一針見血點破「隱藏小基數誇大增幅」與「單一平台偷換全台母體」兩大數據偏誤。",
                  D: "錯誤：未附成分表並非本題所指之統計數據偏誤。"
                }
              }
            },
            {
              id: "jh9-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "科普變因與邊界 [超綱延伸]",
              passage: {
                title: "隔音棉材質吸音效能實驗摘要",
                meta: "原創跨領域科普文本｜實驗變因判讀",
                blocks: [
                  {
                    label: "實驗報告",
                    body: "研究團隊在面積 10 平方公尺的密閉測試室中，以相同厚度（3 公分）分別鋪設「甲材質（再生聚酯纖維）」與「乙材質（天然軟木板）」，並在室內播放 1000 赫茲中頻純音（音量固定為 80 分貝）。結果顯示：甲材質使室內音量降至 62 分貝，乙材質降至 68 分貝。團隊於報告末段註明：本測試尚未涵蓋 100 赫茲以下的低頻震動噪音（如重機引擎或冷氣壓縮機）。"
                  }
                ]
              },
              stem: "[超綱延伸] 根據上列實驗報告，下列哪一項推論最符合科學嚴謹性與結論邊界？",
              options: [
                { label: "A", text: "甲材質在所有聲音頻率下的隔音效果都遠勝乙材質，且完全能阻絕重機引擎低頻噪音" },
                { label: "B", text: "乙材質因為使用天然軟木板，所以價格一定比甲材質更昂貴" },
                { label: "C", text: "本實驗沒有設定控制變因，因此甲與乙的測試數據完全無法比較" },
                { label: "D", text: "在相同厚度（3 公分）與 1000 赫茲中頻噪音條件下，甲材質的降噪幅度（18 分貝）優於乙材質（12 分貝），但其對低頻噪音的表現仍有待進一步測試" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "核對操縱與控制變因：操縱變因為材質（甲 vs. 乙）；控制變因為房間面積、厚度 3 公分、頻率 1000 赫茲、初始音量 80 分貝，設計嚴謹。",
                  "核對數據與邊界：甲降 80-62=18 分貝，乙降 80-68=12 分貝；報告明言尚未測試 100 赫茲以下低頻噪音，故結論須嚴守此邊界。"
                ],
                conceptBasis: "[超綱延伸] 科普實驗變因控制與結論邊界判讀。",
                optionAnalysis: {
                  A: "錯誤：報告明言「尚未涵蓋低頻噪音」，宣稱適用所有頻率與重機引擎屬嚴重越界。",
                  B: "錯誤：報告完全未提及兩者價格。",
                  C: "錯誤：報告明確固定了空間、厚度、頻率與初始音量等控制變因，數據具可比性。",
                  D: "正確：數據計算精準且嚴守報告註明的低頻測試邊界。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: jh9-2-u2 (Ch5) ==================== */
        {
          id: "jh9-2-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中國文",
          track: "會考總複習",
          code: "Ch5",
          title: "陌生文言文會考實戰策略",
          subtitle: "斷句、主詞省略還原、語境猜詞與人物事件對應四步通關術",
          examTags: ["陌生文言文", "斷句技巧", "主詞省略還原", "語境猜詞", "人物事件對應", "會考文言實戰"],
          summary:
            "會考文言文題組幾乎全數選自課外陌生古文（筆記小說、先秦寓言、史傳軼事或明清小品），考的不是死背課文翻譯，而是「現場拆解陌生古文」的實戰策略。本單元系統化傳授四大解題利器：(1)靠虛詞與對話標記快速「斷句」；(2)追蹤動作鏈精準「還原省略主詞」；(3)善用對偶結構與偏旁組詞進行「語境猜詞」；(4)建立「人物—行為—態度」事件對應表，徹底克服陌生古文恐懼症。",
          seniorBridge: {
            title: "銜接高中學測課外長篇文言文與古漢語語法",
            desc: "將國中陌生文言四步拆解法延伸至高中學測長篇史傳與筆記小品閱讀，強化省略句、倒裝句與一詞多義的語境推導能力。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握「對話＋虛詞斷句法」與「主詞省略還原術」，讀懂陌生古文的基本情節誰在做什麼。",
              keyPoints: [
                {
                  heading: "陌生文言文斷句四把金鑰：名詞、對話、虛詞、對偶",
                  content:
                    "遇到無標點或需判斷句讀的陌生古文，切忌憑感覺亂點，請直接套用「斷句四金鑰」：(1)「對話標記」：看到「曰、云、言、對曰、問曰」後面幾乎必斷開，引出對話；(2)「句首與句尾虛詞」：句首發語詞（夫、蓋、且、若夫、至於）前面必斷；句尾語氣詞（也、矣、乎、哉、焉、耳、邪）後面必斷；(3)「人名官職」：主詞重複出現處多為新句開端；(4)「對偶排比」：字數整齊、結構對稱的短句（如四字、六字排比）中間規律斷開。",
                  formula: "斷句四金鑰：對話詞後斷（曰／云）｜句首詞前斷（夫／蓋）｜句尾詞後斷（也／矣／乎／哉）｜對稱句整齊斷",
                  svgCaption: "陌生文言文斷句四把金鑰速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="陌生文言文斷句四把金鑰圖">
  <defs>
    <marker id="jh9-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">陌生文言文斷句四把金鑰</text>
  <rect x="22" y="42" width="210" height="72" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. 對話標記（後必斷）</text>
  <text x="127" y="84" text-anchor="middle" font-size="11" fill="#1e40af">曰、云、對曰、謂……曰</text>
  <text x="127" y="102" text-anchor="middle" font-size="10" fill="#334155">例：子曰／學而時習之</text>
  <rect x="248" y="42" width="210" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 句首／句尾虛詞</text>
  <text x="353" y="84" text-anchor="middle" font-size="11" fill="#78350f">前斷：夫、蓋、若夫、且</text>
  <text x="353" y="102" text-anchor="middle" font-size="11" fill="#78350f">後斷：也、矣、乎、哉、耳</text>
  <rect x="22" y="126" width="210" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 名詞主詞（人名／官名）</text>
  <text x="127" y="168" text-anchor="middle" font-size="10" fill="#14532d">人物切換時通常為新句起點</text>
  <text x="127" y="186" text-anchor="middle" font-size="10" fill="#14532d">例：公大笑／左右皆驚</text>
  <rect x="248" y="126" width="210" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">4. 對偶排比（字數對稱）</text>
  <text x="353" y="168" text-anchor="middle" font-size="10" fill="#4c1d95">結構相同之短句依節奏對切</text>
  <text x="353" y="186" text-anchor="middle" font-size="10" fill="#4c1d95">例：居廟堂之高／處江湖之遠</text>
  <g class="svg-anno">
    <rect x="24" y="208" width="432" height="34" rx="6" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">斷句禁忌：絕不可將「專有名詞（人名、地名、官名）」或「固定動賓詞組」從中切開！</text>
  </g>
</svg>`
                },
                {
                  heading: "主詞省略還原術：破解「誰對誰做了什麼」的頭號陷阱",
                  content:
                    "文言文極度精簡，最愛在連續動作或對話中「省略主詞」（甚至悄悄切換主詞！）。若沒補回主詞，極易張冠李戴選錯答案。還原三原則：(1)「承前省」：若無新人物出現，動作預設由前一句的主詞繼續執行；(2)「對話輪替省」：兩人對話出現「曰……曰……」時，即使未寫人名，說話者必然輪流切換（甲問→乙答→甲再言）；(3)「動詞對象推理」：依據社會身分與動作合理性判斷（如「召之」必為上位者召見下位者，「跪謝」必為下位者向尊長請罪）。",
                  formula: "省略主詞還原：先圈全篇人物代號（甲／乙）→ 標記每次動作主體 → 遇「曰」必檢視是否換人說",
                  svgCaption: "文言文主詞省略還原與對話切換追蹤圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言文主詞省略還原追蹤圖">
  <defs>
    <marker id="jh9-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文言文「主詞省略還原」實戰追蹤示範</text>
  <rect x="24" y="44" width="432" height="44" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">例句：「客過主家，見壁上懸琴，問曰：『善鼓乎？』笑曰：『聊自娛耳。』」</text>
  <text x="240" y="81" text-anchor="middle" font-size="10" fill="#475569">（短短一句暗藏 4 個動詞，主詞悄悄從「客」切換成「主人」！）</text>
  <rect x="24" y="106" width="132" height="72" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">動作 1–3（承前省）</text>
  <text x="90" y="148" text-anchor="middle" font-size="10" fill="#1e40af">【客】過主家</text>
  <text x="90" y="164" text-anchor="middle" font-size="10" fill="#1e40af">【客】見琴、【客】問曰</text>
  <line x1="156" y1="142" x2="180" y2="142" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jh9-u5-m2)"/>
  <rect x="184" y="106" width="132" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="250" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">對話切換！</text>
  <text x="250" y="148" text-anchor="middle" font-size="10" fill="#78350f">客發問「善鼓乎？」</text>
  <text x="250" y="164" text-anchor="middle" font-size="10" fill="#78350f">下一句「笑曰」必換人</text>
  <line x1="316" y1="142" x2="340" y2="142" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jh9-u5-m2)"/>
  <rect x="344" y="106" width="112" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="400" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">動作 4（還原）</text>
  <text x="400" y="148" text-anchor="middle" font-size="10" fill="#14532d">【主人】笑曰：</text>
  <text x="400" y="164" text-anchor="middle" font-size="10" fill="#14532d">姑且自娛罷了</text>
  <g class="svg-anno">
    <rect x="24" y="194" width="432" height="48" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">考場防錯動作：讀課外文言文時，隨手在省略處用鉛筆寫上「甲／乙」代號</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#047857">90% 的文意錯題都源於「把乙做的事誤認成甲做的事」！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「鄰人亡斧，疑其鄰之子。視其行步，竊斧也；顏色，竊斧也。」這段話裡，「視其行步」的主詞是誰？「其」又是指誰？"
            },
            standard: {
              focus: "熟練「語境猜詞四大技法」與「人物—行為—態度對應表」，不認識生字也能精準破題。",
              keyPoints: [
                {
                  heading: "遇生字不慌張：語境猜詞四大實戰技法",
                  content:
                    "會考課外古文難免出現沒背過的單字，此時可啟動「語境猜詞四技法」：(1)「單音擴雙音（組詞法）」：將文言單字組成現代常見雙音詞或成語代入驗證（如「遽」→急遽、「稔」→熟稔、「窺」→窺視）；(2)「對偶互推法」：對偶或並列結構中，對應位置詞性相同、詞義往往相近或相反（如「忠言逆耳」對「良藥苦口」、「朝暉」對「夕陰」）；(3)「字形部首法」：從部首推斷大方向（如「蹕、趨、逾」與腳步移動有關，「瞋、睨、矚」與眼睛看有關）；(4)「上下文因果法」：由前後行為結果反推字義。",
                  formula: "猜詞四技：組雙音成語｜對偶近義反義互推｜部首語意場｜上下文因果反推",
                  svgCaption: "陌生文言文語境猜詞四大技法圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="陌生文言文語境猜詞四大技法圖">
  <defs>
    <linearGradient id="jh9-u5-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">不背字典也能懂：語境猜詞四大技法</text>
  <rect x="22" y="42" width="210" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 成語組詞法</text>
  <text x="127" y="84" text-anchor="middle" font-size="10" fill="#0c4a6e">由熟悉成語還原單字本義</text>
  <text x="127" y="102" text-anchor="middle" font-size="10" fill="#0369a1">例：「走」→ 奔走相告（跑）</text>
  <rect x="248" y="42" width="210" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 對偶互推法</text>
  <text x="353" y="84" text-anchor="middle" font-size="10" fill="#78350f">對稱位置同詞性、義近或義反</text>
  <text x="353" y="102" text-anchor="middle" font-size="10" fill="#92400e">例：善「賈」→ 對「良農」（商人）</text>
  <rect x="22" y="126" width="210" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 部首語意場</text>
  <text x="127" y="168" text-anchor="middle" font-size="10" fill="#14532d">依偏旁鎖定感官或物質類別</text>
  <text x="127" y="186" text-anchor="middle" font-size="10" fill="#166534">例：目部（睨、瞋）皆與「看」有關</text>
  <rect x="248" y="126" width="210" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">4. 語境因果法</text>
  <text x="353" y="168" text-anchor="middle" font-size="10" fill="#4c1d95">看前後句反應反推詞語褒貶</text>
  <text x="353" y="186" text-anchor="middle" font-size="10" fill="#5b21b6">例：「王大悅，厚賞之」→ 前語必佳</text>
  <g class="svg-anno">
    <rect x="24" y="208" width="432" height="34" rx="6" fill="url(#jh9-u5-g1)" stroke="#0f766e"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">驗證原則：把猜出的詞義代回原句，若整句邏輯通順、符合人物性格，即為正解！</text>
  </g>
</svg>`
                },
                {
                  heading: "人物事件對應法與寓言「寓意升級」技巧",
                  content:
                    "會考課外古文題組常選「史傳軼事」或「先秦寓言」。讀史傳軼事時，用三欄快速筆記「人物／具體行為／結局與評價」，並留意「文末作者評語」（如「君子曰」「太史公曰」「故曰」），那裡往往直接揭曉主旨。讀寓言故事時，切忌停留在故事表層（如「賣矛又賣盾很蠢」），必須完成「寓意升級」——把具體人物事件抽象化為普遍處事道理（如「言論前後矛盾、無法自圓其說」或「治國須因時制宜、不可墨守成規」）。",
                  formula: "史傳抓「人→事→評語」；寓言做「故事表層 → 抽象處事道理」寓意升級",
                  svgCaption: "史傳對應表與寓言寓意升級雙模型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="史傳對應與寓言寓意升級模型圖">
  <defs>
    <marker id="jh9-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">課外文言兩大主力體裁破題模型</text>
  <rect x="22" y="44" width="210" height="138" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">類型 A：史傳與筆記軼事</text>
  <text x="34" y="90" font-size="10" fill="#1e40af">1. 列人物：主角 vs. 配角</text>
  <text x="34" y="110" font-size="10" fill="#1e40af">2. 對行為：誰提議？誰反對？</text>
  <text x="34" y="130" font-size="10" fill="#1e40af">3. 判性格：機智／清廉／短視</text>
  <text x="34" y="150" font-size="10" font-weight="700" fill="#1e3a8a">★ 必看篇末「故曰／嘆曰」</text>
  <text x="34" y="168" font-size="10" fill="#334155">常直接點破作者讚賞或諷刺重點</text>
  <rect x="248" y="44" width="210" height="138" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">類型 B：先秦／明清寓言</text>
  <text x="260" y="90" font-size="10" fill="#78350f">1. 看表層：愚人／動物犯何錯？</text>
  <text x="260" y="110" font-size="10" fill="#78350f">2. 找盲點：固執？貪心？盲從？</text>
  <text x="260" y="130" font-size="10" fill="#78350f">3. 升寓意：抽離故事轉為通則</text>
  <text x="260" y="150" font-size="10" font-weight="700" fill="#92400e">★ 刪除「只談表層」的選項</text>
  <text x="260" y="168" font-size="10" fill="#78350f">選能概括人生／處事哲理者</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">高分提醒：會考常把「翻譯白話句」當作選項，逐詞核對「副詞、否定詞、主詞」即可破案！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">特別留意否定詞：弗、勿、莫、毋、靡、非、未（漏看一個否定詞就全盤相反）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "讀到陌生古文句「富者有餘而吝，貧者不足而奢」，若不認識「吝」字，如何透過對偶互推法推知它的意思？"
            },
            advanced: {
              focus: "掌握會考進階「文言特殊句式（判斷、被動、倒裝）」與「一詞多義高頻虛詞（之、其、以、於）」精準辨析。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 陌生文言三大特殊句式：判斷、被動與賓語前置",
                  content:
                    "[超綱延伸] 讀懂進階課外古文，必須認得三種與現代漢語語序不同的特殊句式：(1)「判斷句」：常用「……者，……也」或「乃、即、為」表「是」（如「廷尉，天下之平也」）；(2)「被動句」：常見標記為「於」（受制於人）、「見」（見笑於大方之家）、「為……所……」（為天下所笑），甚至無標記意念被動；(3)「賓語前置（倒裝句）」：最常出現在否定句代詞（如「莫之能禦」＝莫能禦之）與疑問代詞（如「何陋之有」＝有何陋、「吾誰與歸」＝吾與誰歸），翻譯時須還原為現代「主—動—賓」語序。",
                  formula: "判斷（…者…也）｜被動（見／於／為…所）｜賓語前置（何…之有／誰與歸 → 還原語序）",
                  svgCaption: "文言三大特殊句式結構還原圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言三大特殊句式還原圖">
  <defs>
    <marker id="jh9-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 文言三大特殊句式還原速查</text>
  <rect x="20" y="44" width="440" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="34" y="64" font-size="12" font-weight="700" fill="#0369a1">1. 判斷句：……者，……也（＝是）</text>
  <text x="34" y="80" font-size="10" fill="#0c4a6e">例：「陳勝者，陽城人也」→ 陳勝是陽城人</text>
  <rect x="20" y="96" width="440" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="34" y="116" font-size="12" font-weight="700" fill="#92400e">2. 被動句：於／見／為……所……（＝被）</text>
  <text x="34" y="132" font-size="10" fill="#78350f">例：「舌一吐而二蟲盡為所吞」→ 兩隻蟲全被（蛤蟆）吞掉</text>
  <rect x="20" y="148" width="440" height="44" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="34" y="168" font-size="12" font-weight="700" fill="#5b21b6">3. 賓語前置（倒裝）：疑問代詞或「之」提賓</text>
  <text x="34" y="184" font-size="10" fill="#4c1d95">例：「微斯人，吾誰與歸？」→ 還原為「吾與誰歸？」（我和誰同道？）</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實戰口訣：遇「何……之有」「唯……是……」其中「之／是」僅為提賓助詞，無實義！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 高頻虛詞「之、以、於」語境速判系統",
                  content:
                    "[超綱延伸] 會考常將四個陌生古文句並列，測驗同一虛詞是否意義相同。最常考的三大家族：(1)「之」：作代詞（他／它／這，多在動詞後，如「送之」）、作助詞「的」（名＋之＋名，如「水陸草木之花」）、作動詞「往／去」（主＋之＋地名，如「送孟浩然之廣陵」）、作賓語前置無義助詞（「何陋之有」）；(2)「以」：憑藉／用（以刀劈狼）、因為（不以物喜）、用來（屬予作文以記之）；(3)「於」：在／到（生於憂患）、比（苛政猛於虎）、被（受制於人）。",
                  formula: "「之」：代詞(它)／助詞(的)／動詞(往)／無義；「以」：用／因為／用來；「於」：在／比／被",
                  svgCaption: "高頻虛詞「之、以、於」語境速判對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高頻虛詞之以於語境速判圖">
  <defs>
    <marker id="jh9-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 會考三大虛詞家族「位置速判法」</text>
  <rect x="20" y="44" width="138" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="89" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">「之」看前後詞</text>
  <text x="30" y="90" font-size="10" fill="#1e40af">• 動＋之：代詞(他/它)</text>
  <text x="30" y="110" font-size="10" fill="#1e40af">• 名＋之＋名：的</text>
  <text x="30" y="130" font-size="10" fill="#1e40af">• 之＋地名：往、去</text>
  <text x="30" y="150" font-size="10" fill="#1e40af">• 主＋之＋謂：取消獨立</text>
  <text x="30" y="170" font-size="10" fill="#1e40af">• 何…之有：提賓無義</text>
  <rect x="171" y="44" width="138" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">「以」看邏輯</text>
  <text x="181" y="90" font-size="10" fill="#78350f">• 以＋工具：用、拿</text>
  <text x="181" y="110" font-size="10" fill="#78350f">• 以＋原因：因為</text>
  <text x="181" y="130" font-size="10" fill="#78350f">• 動＋以＋動：用來</text>
  <text x="181" y="150" font-size="10" fill="#78350f">• 以 A 為 B：把…當作</text>
  <text x="181" y="170" font-size="10" fill="#78350f">• 以＋時間：在(某時)</text>
  <rect x="322" y="44" width="138" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="391" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">「於」看賓語</text>
  <text x="332" y="90" font-size="10" fill="#14532d">• 於＋時地：在、到</text>
  <text x="332" y="110" font-size="10" fill="#14532d">• 於＋對象：對、向</text>
  <text x="332" y="130" font-size="10" fill="#14532d">• 形＋於＋名：比</text>
  <text x="332" y="150" font-size="10" fill="#14532d">• 動＋於＋施事：被</text>
  <text x="332" y="170" font-size="10" fill="#14532d">• 出／取＋於：從</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="42" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">速判原則：將白話替換詞（「的／它／往」「用／因為」「在／比／被」）直接代入原句</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#475569">替換詞完全相同者，即為同義虛詞正解！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請比較「苛政猛於虎」與「生於憂患，死於安樂」兩句中的「於」字，白話替換詞分別是什麼？"
            }
          },
          confusions: [
            {
              title: "文言高頻「易錯否定詞與人稱代詞」辨析表",
              compareTable: {
                headers: ["易混詞彙", "正確文言義", "常見誤讀陷阱"],
                rows: [
                  ["莫（莫之能禦／莫如）", "沒有人、沒有什麼、不要", "誤與「漠（冷漠）」混淆"],
                  ["微（微斯人／微夫人）", "如果沒有（假設否定詞）", "誤解為「微小」"],
                  ["爾／汝／若／子／君", "皆指第二人稱「你／您」", "「若」在「若為傭耕」指「你」，在「若夫」指「至於」"],
                  ["彼／其／之／夫（ㄈㄨˊ）", "第三人稱「他／那」", "「其」有時表反問語氣「難道」（如「其真無馬邪」）"]
                ]
              },
              trapAlert: "看到「莫」「弗」「勿」「靡」「未」務必畫圈標記否定！會考翻譯題常故意少翻一個否定詞來混淆視聽。"
            },
            {
              title: "課外文言「之」字四大用法快速對照表",
              compareTable: {
                headers: ["句型結構", "「之」的詞性與譯法", "經典例句"],
                rows: [
                  ["動詞 ＋ 之", "代詞：他／她／它／這件事", "策「之」不以其道（鞭策千里馬）"],
                  ["名詞／形容詞 ＋ 之 ＋ 名詞", "結構助詞：的", "水陸草木「之」花"],
                  ["主詞 ＋ 之 ＋ 地名", "動詞：前往、到……去", "黃鶴樓送孟浩然「之」廣陵"],
                  ["何／唯 ＋ 賓語 ＋ 之 ＋ 動詞", "提賓助詞：無實義（表倒裝）", "何陋「之」有／馬首是瞻"]
                ]
              },
              trapAlert: "「之」後面如果直接接「地名」（如廣陵、楚、秦、南海），99% 作動詞「前往」解，切勿譯作「的」！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "斷句實戰題",
              stem: "運用「對話標記、句尾虛詞與對偶」斷句原則，下列公版古文《世說新語》短句的斷句方式，何者最正確？\n原文：謝公因子弟集聚問毛詩何句最佳遏稱曰昔我往矣楊柳依依",
              options: [
                { label: "A", text: "謝公因子／弟集聚問／毛詩何句最／佳遏稱曰／昔我往矣／楊柳依依" },
                { label: "B", text: "謝公因子弟集／聚問毛詩／何句最佳遏／稱曰昔我／往矣楊柳依依" },
                { label: "C", text: "謝公因／子弟集聚問毛／詩何句最佳／遏稱曰昔／我往矣楊柳依依" },
                { label: "D", text: "謝公因子弟集聚／問毛詩何句最佳／遏稱曰／昔我往矣／楊柳依依" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "鎖定專有名詞不可拆：「子弟」「毛詩」「遏（謝玄小字）」不可切開。",
                  "鎖定對話標記「問」「稱曰」與句尾虛詞「矣」，搭配《詩經》四字整齊句「昔我往矣／楊柳依依」，(D) 完全正確。"
                ],
                conceptBasis: "斷句四金鑰（專有名詞、對話標記、句尾虛詞、四言韻律）。",
                optionAnalysis: {
                  A: "錯誤：將「子弟」「最佳」硬生生切開，破壞詞組完整性。",
                  B: "錯誤：把「集聚」切開，且將人名「遏」錯歸前句。",
                  C: "錯誤：把書名《毛詩》切開，且將「昔」字黏在「稱曰」之後。",
                  D: "正確：語意、專有名詞、對話引導與《詩經》四言節奏全數精準。"
                }
              }
            },
            {
              id: "jh9-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "主詞省略還原",
              passage: {
                title: "《世說新語・德行》〈管寧割席〉（節錄）",
                meta: "公版古文｜魏晉筆記小說",
                blocks: [
                  {
                    label: "選文",
                    body: "管寧、華歆共園中鋤菜，見地有片金，管揮鋤與瓦石不異，華捉而擲去之。又嘗同席讀書，有乘軒冕過門者，寧讀如故，歆廢書出看。寧割席分坐，曰：「子非吾友也。」"
                  }
                ]
              },
              stem: "細讀上文，關於句中省略主詞與人物行為的還原，下列敘述何者正確？",
              options: [
                { label: "A", text: "「華捉而擲去之」顯示華歆完全不動心，比管寧更淡泊名利" },
                { label: "B", text: "「有乘軒冕過門者」指有達官貴人乘車經過門前，此時華歆放下書本出去觀看，管寧則照常讀書" },
                { label: "C", text: "「子非吾友也」是華歆對管寧說的話，責怪管寧不陪他出門看熱鬧" },
                { label: "D", text: "「見地有片金」之後，管寧把金子撿起來收進懷中，華歆氣得把席子割開" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "追蹤人物與行為：管寧（揮鋤不異、讀如故、割席分坐、曰子非吾友）；華歆（捉而擲去、廢書出看）。",
                  "對比細節：管寧視金如瓦石毫不動心，華歆「捉而擲去」仍先起了愛金之心才克制丟掉，加上出看權貴車馬，顯露慕榮之心。"
                ],
                conceptBasis: "文言人物行為對應與主詞省略還原。",
                optionAnalysis: {
                  A: "錯誤：華歆「捉而擲去」代表曾動心拿起，反襯管寧「揮鋤與瓦石不異」的徹底淡泊。",
                  B: "正確：準確還原「乘軒冕過門者（達官貴人）」與管、華二人截然不同的反應。",
                  C: "錯誤：說出「子非吾友也」的是割席的管寧，非華歆。",
                  D: "錯誤：完全顛倒兩人行為，割席與視金如瓦石者皆為管寧。"
                }
              }
            },
            {
              id: "jh9-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "語境猜詞實戰",
              passage: {
                title: "《韓非子・外儲說左上》〈買櫝還珠〉",
                meta: "公版古文｜先秦寓言經典",
                blocks: [
                  {
                    label: "選文",
                    body: "楚人有賣其珠於鄭者，為木蘭之櫃，薰以桂椒，綴以珠玉，飾以玫瑰，輯以羽翠。鄭人買其櫝而還其珠。此可謂善賣櫝矣，未可謂善賣珠也。"
                  }
                ]
              },
              stem: "若閱讀上文時不認識「櫝（ㄉㄨˊ）」字，透過「為木蘭之櫃……鄭人買其櫝而還其珠」的上下文與部首（木部）推測，「櫝」與這則寓言的核心寓意分別為何？",
              options: [
                { label: "A", text: "「櫝」指裝珠寶的木盒；寓意諷刺人本末倒置、取捨失當，只重視華麗包裝而忽略真正核心價值" },
                { label: "B", text: "「櫝」指香料桂椒；寓意稱讚楚國商人極具商業創意，值得全面仿效" },
                { label: "C", text: "「櫝」指鄭國的貨幣；寓意教導商人做生意不可接受退貨" },
                { label: "D", text: "「櫝」指羽毛扇子；寓意說明木蘭樹比珍珠更有收藏價值" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "語境＋部首猜詞：「櫝」為木部，對應前句「為木蘭之櫃」，故知「櫝」即精緻木盒。",
                  "寓意升級：篇末評語「善賣櫝矣，未可謂善賣珠也」點破喧賓奪主、本末倒置、捨本逐末之諷刺。"
                ],
                conceptBasis: "部首與上下文猜詞＋寓言「寓意升級」。",
                optionAnalysis: {
                  A: "正確：詞義推斷與寓言深層寓意（本末倒置、捨本逐末）全數精準。",
                  B: "錯誤：桂椒為薰香之物，且作者末句實帶諷刺，非全面稱讚。",
                  C: "錯誤：「櫝」為木部且與「木蘭之櫃」呼應，非貨幣。",
                  D: "錯誤：羽翠為裝飾木盒之翠鳥羽毛，非扇子，亦非比較木蘭與珍珠價格。"
                }
              }
            },
            {
              id: "jh9-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "課外寓言寓意升級",
              passage: {
                title: "《列子・說符》〈疑鄰竊斧〉",
                meta: "公版古文｜先秦心理寓言",
                blocks: [
                  {
                    label: "選文",
                    body: "人有亡鈇（斧）者，意其鄰之子。視其行步，竊鈇也；顏色，竊鈇也；言語，竊鈇也；動作態度，無為而不竊鈇也。俄而掘其谷而得其鈇，他日復見其鄰人之子，動作態度，無似竊鈇者。"
                  }
                ]
              },
              stem: "關於〈疑鄰竊斧〉中「鄰人之子」前後行為完全沒有改變，遺失斧頭者的觀感卻截然相反，這則寓言最深刻揭示的心理與處事盲點為何？",
              options: [
                { label: "A", text: "教導大家工具一定要收在山谷裡，才不會被鄰居偷走" },
                { label: "B", text: "說明鄰居的小孩其實很擅長偽裝，等失主找到斧頭後才恢復正常" },
                { label: "C", text: "揭示「先入為主的主觀成見」會嚴重扭曲人們對客觀事實的觀察與判斷" },
                { label: "D", text: "強調人與人之間應該隨時互相懷疑，才能避免財物損失" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "抓轉折關鍵：「意其鄰之子」（主觀猜疑）→ 怎麼看都像小偷；「得其鈇」（猜疑消除）→ 怎麼看都不像小偷。",
                  "寓意升級：客觀對象未變，變的只是觀察者的「主觀偏見（成見）」，警示處事不可先入為主、妄加猜忌。"
                ],
                conceptBasis: "先秦寓言寓意升級：主觀成見扭曲客觀判斷。",
                optionAnalysis: {
                  A: "錯誤：停留在故事表層且曲解「掘其谷」是自己遺忘找回，非教導收納。",
                  B: "錯誤：鄰人之子從頭到尾都是清白的，並無偽裝。",
                  C: "正確：精準提煉「主觀成見蒙蔽客觀判斷」的普遍心理規律。",
                  D: "錯誤：寓言正是在批判無端猜疑，而非鼓勵互相懷疑。"
                }
              }
            },
            {
              id: "jh9-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "陌生史傳實戰",
              passage: {
                title: "《晏子春秋・內篇雜下》〈晏子使楚〉（節錄）",
                meta: "公版古文｜春秋外交機智",
                blocks: [
                  {
                    label: "選文",
                    body: "晏子使楚。楚人以晏子短，為小門於大門之側而延晏子。晏子不入，曰：「使狗國者，從狗門入。今臣使楚，不當從此門入。」儐者更道，從大門入。見楚王。王曰：「齊無人耶？使子為使。」晏子對曰：「齊之臨淄三百閭，張袂成陰，揮汗成雨，比肩繼踵而在，何為無人？」王曰：「然則何為使子？」晏子對曰：「齊命使，各有所主。其賢者使使賢主，不肖者使使不肖主。嬰最不肖，故宜使楚矣！」"
                  }
                ]
              },
              stem: "細讀〈晏子使楚〉，面對楚王「齊無人耶？使子為使」的輕蔑挑釁，晏子最後回答「嬰最不肖，故宜使楚矣」，他運用了哪一種高明的論辯策略？",
              options: [
                { label: "A", text: "坦承自己能力不足並向楚王下跪求饒，以博取同情" },
                { label: "B", text: "先順勢自貶「最不肖」，再扣合「不肖者出使不肖主」的前提，反將一軍暗諷楚王是不肖之君" },
                { label: "C", text: "直接與楚國接待官員大打出手，用武力迫使楚王道歉" },
                { label: "D", text: "宣稱齊國已經亡國，所以沒有其他大臣可以派遣" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "拆解晏子三段論反擊：大前提「賢者使賢主，不肖者使不肖主」；小前提「嬰（我）最不肖」；結論「故宜使楚」→ 邏輯必然推導出「楚王乃不肖主」！",
                  "展現表面自謙、實則綿裡藏針的外交機鋒。"
                ],
                conceptBasis: "陌生文言對話交鋒與三段論反諷機智。",
                optionAnalysis: {
                  A: "錯誤：晏子並未求饒，自稱「最不肖」是為了反諷楚王的邏輯陷阱。",
                  B: "正確：精準拆解晏子以退為進、順勢自貶以反擊楚王的論辯邏輯。",
                  C: "錯誤：全文全憑機智辭令取勝，毫無動武情節。",
                  D: "錯誤：晏子以「張袂成陰，揮汗成雨」誇飾形容齊國人口極度興盛，非亡國。"
                }
              }
            },
            {
              id: "jh9-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "高頻虛詞辨析",
              stem: "下列各句中的「之」字，何者的詞性與意義與〈買櫝還珠〉「為木蘭『之』櫃」相同（皆作結構助詞「的」解）？",
              options: [
                { label: "A", text: "華捉而擲去「之」" },
                { label: "B", text: "黃鶴樓送孟浩然「之」廣陵" },
                { label: "C", text: "何陋「之」有" },
                { label: "D", text: "意其鄰「之」子" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題幹「木蘭之櫃」結構為「名詞＋之＋名詞」，「之」為結構助詞「的」（木蘭做的櫃子）。",
                  "逐項套用位置速判法：(A) 動＋之＝代詞（指金片）；(B) 之＋地名＝動詞（前往）；(C) 何…之有＝提賓助詞無實義；(D) 名＋之＋名＝「鄰居的兒子」，與題幹完全相同。"
                ],
                conceptBasis: "高頻虛詞「之」字四大用法位置速判。",
                optionAnalysis: {
                  A: "錯誤：置於動詞「擲去」之後，作代詞「它（指片金）」。",
                  B: "錯誤：後接地名「廣陵」，作動詞「前往、到」。",
                  C: "錯誤：為賓語前置倒裝句「有何陋」的提賓標記，無實義。",
                  D: "正確：「鄰之子」即「鄰居的兒子」，與「木蘭之櫃」同作結構助詞「的」。"
                }
              }
            },
            {
              id: "jh9-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "特殊句式辨析 [超綱延伸]",
              stem: "[超綱延伸] 判斷文言特殊句式是讀懂進階古文的關鍵。下列四個文言句子中，何者屬於**賓語前置（倒裝句）**？",
              options: [
                { label: "A", text: "廷尉，天下之平也" },
                { label: "B", text: "舌一吐而二蟲盡為所吞" },
                { label: "C", text: "噫！微斯人，吾誰與歸" },
                { label: "D", text: "晏子使楚，為小門於大門之側" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項辨識句式：(A)「……也」為判斷句；(B)「為所吞」為被動句；(D)「於大門之側」為介詞結構後置（狀語後置）；(C)「吾誰與歸」中疑問代詞賓語「誰」前置於介詞「與」之前，還原語序為「吾與誰歸」。"
                ],
                conceptBasis: "[超綱延伸] 文言判斷句、被動句與賓語前置倒裝句辨析。",
                optionAnalysis: {
                  A: "錯誤：屬標準判斷句（廷尉是天下公正的標準）。",
                  B: "錯誤：屬「為……所……」標記的被動句。",
                  C: "正確：疑問代詞「誰」置於介詞「與」前，還原為「吾與誰歸」，屬典型賓語前置。",
                  D: "錯誤：屬介詞結構「於大門之側」後置的狀語後置句，非賓語前置。"
                }
              }
            },
            {
              id: "jh9-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "陌生古文綜合推論 [超綱延伸]",
              passage: {
                title: "《資治通鑑》〈曾子殺彘〉（節錄）",
                meta: "公版古文｜先秦儒家家教典故",
                blocks: [
                  {
                    label: "選文",
                    body: "曾子之妻之市，其子隨之而泣。其母曰：「女還，顧反為女殺彘（豬）。」妻適市來，曾子欲捕彘殺之。妻止之曰：「特與嬰兒戲耳。」曾子曰：「嬰兒非與戲也。嬰兒非有知也，待父母而學者也，聽父母之教。今子欺之，是教子欺也。母欺子，子而不信其母，非所以成教也。」遂烹彘也。"
                  }
                ]
              },
              stem: "[超綱延伸] 細讀〈曾子殺彘〉，關於文中字詞與主旨的深度分析，下列何者**完全正確**？",
              options: [
                { label: "A", text: "首句「曾子之妻之市」兩個「之」字意義相同，都解釋為「的」" },
                { label: "B", text: "「女還，顧反為女殺彘」中的「女」指曾子的女兒，「特與嬰兒戲耳」的「特」指特別隆重" },
                { label: "C", text: "曾子堅持殺豬是為了責罰妻子亂花錢逛市集，並藉機大吃一頓" },
                { label: "D", text: "「特」意為「只不過」，「女」通「汝」（你）；曾子堅持兌現承諾，旨在闡明父母「言而有信、身教重於言教」的家庭教育根本原則" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "精析字詞：首句「曾子之（的）妻之（前往）市」兩「之」異義；「女」通「汝」（你）；「特」作副詞「只不過、僅僅」解。",
                  "把握核心主旨：曾子言「今子欺之，是教子欺也」，強調孩子向父母模仿學習，故父母絕不可失信於幼子，展現「言教不如身教、誠信立教」的精神。"
                ],
                conceptBasis: "[超綱延伸] 陌生古文字詞通假、虛詞異同與儒家身教思想綜合評量。",
                optionAnalysis: {
                  A: "錯誤：前「之」為助詞「的」，後「之」接場所「市」作動詞「前往」。",
                  B: "錯誤：「女」通「汝」（你），「特」意為「只不過、僅是」。",
                  C: "錯誤：曲解原意，曾子殺豬是為了維護父母誠信與家庭教育原則。",
                  D: "正確：通假字、副詞釋義與「誠信身教」主旨全數精準無誤。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh9-2-u3 (Ch6) ==================== */
        {
          id: "jh9-2-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中國文",
          track: "會考總複習",
          code: "Ch6",
          title: "會考六級分寫作審題立意與國高中核心古文銜接",
          subtitle: "會考寫作測驗六級分結構策略＋無縫對接高中核心古文十五篇",
          examTags: ["會考寫作六級分", "審題立意", "鳳頭豬肚豹尾", "細節摹寫", "高中十五篇銜接", "學測國寫前哨"],
          summary:
            "本單元為九年級總結與升學銜接壓軸：前半部聚焦國中會考寫作測驗（包含傳統命題、引導寫作與無題圖表／生活情境寫作），系統拆解「審題四問、立意拔高、結構黃金比例、感官細節置換空泛抒情」四大六級分關鍵；後半部則繪製「國中國文→高中核心古文十五篇」知識遷移地圖，讓九年級生在會考衝刺之餘，搶先看懂高中古文與學測國寫（知性＋情意）的演進脈絡。",
          seniorBridge: {
            title: "全面啟程：直達高中部國文（核心古文十五篇與學測國寫）",
            desc: "恭喜完成九年級全單元！點擊下方連結進入高中部國文模組，依先秦兩漢、魏晉唐宋至明清台灣古典文學脈絡，展開高中深度學習。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "認識會考寫作評分規準（四至六級分關鍵分水嶺），學會「審題四問」與穩健四段式結構。",
              keyPoints: [
                {
                  heading: "會考寫作測驗四級分 vs. 五級分 vs. 六級分的關鍵分水嶺",
                  content:
                    "會考寫作滿分為六級分，全國多數考生停留在四級分（符合題意、結構完整、敘事平順但流於流水帳與空泛口號）。從四級分躍升五級分的關鍵在於「聚焦單一核心事件＋具備具體畫面細節」；而拿下六級分的決定性門檻則是「立意深刻獨到（能從個人經驗提煉出普遍生命感悟或辯證反思）＋修辭自然精鍊＋結尾餘韻迴響」。寫作前先花 5 分鐘列提綱，遠比盲目寫滿字數更能穩拿高分。",
                  formula: "四級分（平順完整）→ 五級分（聚焦事件＋具體細節）→ 六級分（立意深化＋結構精巧＋語言生動）",
                  svgCaption: "會考寫作測驗四至六級分躍升階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考寫作四至六級分躍升階梯圖">
  <defs>
    <marker id="jh9-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考寫作測驗：四級分 → 六級分關鍵躍升</text>
  <rect x="24" y="138" width="132" height="62" rx="8" fill="#e2e8f0" stroke="#64748b"/>
  <text x="90" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">四級分（基本盤）</text>
  <text x="90" y="180" text-anchor="middle" font-size="10" fill="#475569">不離題、段落完整</text>
  <text x="90" y="194" text-anchor="middle" font-size="10" fill="#475569">但平淡如流水帳</text>
  <rect x="174" y="92" width="132" height="108" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">五級分（精熟）</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#1e40af">• 聚焦單一核心事件</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#1e40af">• 具備感官動作細節</text>
  <text x="240" y="176" text-anchor="middle" font-size="10" fill="#1e40af">• 情感轉折自然合理</text>
  <rect x="324" y="44" width="132" height="156" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="390" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">六級分（頂尖）</text>
  <text x="390" y="92" text-anchor="middle" font-size="10" fill="#14532d">• 立意深刻有思辨</text>
  <text x="390" y="114" text-anchor="middle" font-size="10" fill="#14532d">• 細節生動如電影</text>
  <text x="390" y="136" text-anchor="middle" font-size="10" fill="#14532d">• 首尾呼應具餘韻</text>
  <text x="390" y="158" text-anchor="middle" font-size="10" fill="#14532d">• 句式流暢無冗詞</text>
  <text x="390" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">★ 跳脫八股口號</text>
  <g class="svg-anno">
    <rect x="24" y="210" width="432" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">時間配置黃金律：審題列綱 5 分鐘 ＋ 書寫 40 分鐘 ＋ 檢查錯別字與標點 5 分鐘</text>
  </g>
</svg>`
                },
                {
                  heading: "審題四問與「不必訂題（圖表／引導型）」破題法",
                  content:
                    "近年會考寫作屢次推出「不必訂題」的圖表、生活現象或多元視角引導題（如統計圖表搭配「寫下你的觀察與想法」）。下筆前務必完成「審題四問」：(1)題目給了哪些必回應的引導語或圖表關鍵資訊？（不可無視圖表只寫自己的舊範文）；(2)要求的是「個人經驗抒發」、「現象觀察評論」還是兩者兼具？(3)我可以選擇哪一個具體切入點（以小見大）？(4)文章結尾要帶給閱卷老師什麼核心觀點？",
                  formula: "審題四問：回應題目線索 → 鎖定文體重心 → 選定小切口深挖 → 預定結尾立意高度",
                  svgCaption: "會考引導寫作「審題四問」與四段黃金比例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="審題四問與四段黃金比例圖">
  <defs>
    <marker id="jh9-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">四段黃金比例：鳳頭 × 豬肚 × 豹尾</text>
  <rect x="24" y="46" width="90" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="69" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">第一段 15%</text>
  <text x="69" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">鳳頭破題</text>
  <text x="69" y="114" text-anchor="middle" font-size="10" fill="#78350f">場景／設問</text>
  <text x="69" y="132" text-anchor="middle" font-size="10" fill="#78350f">精準點題</text>
  <line x1="114" y1="107" x2="132" y2="107" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jh9-u6-m2)"/>
  <rect x="136" y="46" width="208" height="122" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">第二、三段 70%（豬肚主體）</text>
  <text x="148" y="94" font-size="10" fill="#1e40af">• 第二段：鋪陳衝突／觀察現象細節</text>
  <text x="148" y="116" font-size="10" fill="#1e40af">• 第三段：關鍵轉折／深度剖析原因</text>
  <text x="148" y="138" font-size="10" font-weight="700" fill="#1e3a8a">★ 慢鏡頭特寫：動作、聲音、心理</text>
  <text x="148" y="156" font-size="10" fill="#1e40af">拒絕「三件流水帳」，深挖一件事！</text>
  <line x1="344" y1="107" x2="362" y2="107" stroke="#2563eb" stroke-width="1.5" marker-end="url(#jh9-u6-m2)"/>
  <rect x="366" y="46" width="90" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="411" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">第四段 15%</text>
  <text x="411" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">豹尾升華</text>
  <text x="411" y="114" text-anchor="middle" font-size="10" fill="#14532d">首尾呼應</text>
  <text x="411" y="132" text-anchor="middle" font-size="10" fill="#14532d">餘韻收束</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="432" height="54" rx="6" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">致命扣分地雷：套用背誦的萬能開頭（如「人生就像一場馬拉松…」）與題幹脫節！</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#881337">評審最欣賞「從真實生活微觀切片出發、自然長出觀點」的真誠文字</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼會考寫作中，花大篇幅依序羅列「國小、國一、國三」三件不同小事，反而比不上「只聚焦一件具體事件深入描寫」容易拿高分？"
            },
            standard: {
              focus: "練習「展示而非告知（Show, Don't Tell）」的細節替換術，以及立意「二層轉折拔高法」。",
              keyPoints: [
                {
                  heading: "告別空泛抒情：Show, Don't Tell 細節置換術",
                  content:
                    "四級分文章最常見的毛病是「直接貼情緒標籤」（如「我非常難過」、「媽媽很辛苦」、「我下定決心要努力」），這種寫法稱為 Tell（告知），缺乏畫面感染力。六級分寫手則擅長 Show（展示）：把抽象情緒翻譯成「可看見的動作、可聽見的聲音、具體物件特寫」。例如不寫「媽媽很辛苦」，而寫「深夜客廳裡，檯燈照著她沾滿麵粉的指節，她一邊揉著發酸的手腕，一邊仍仔細把明天早餐的麵團分揉成均勻的小球」。畫面一出來，感動便不言而喻。",
                  formula: "空泛標籤（Tell）→ 動作＋感官＋具體物件特寫（Show）＝ 讓讀者自己感受到情緒",
                  svgCaption: "空泛告知（Tell）vs. 具體展示（Show）改寫對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tell與Show寫作改寫對照圖">
  <defs>
    <marker id="jh9-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">六級分必殺技：Show, Don't Tell 細節置換</text>
  <rect x="20" y="46" width="186" height="134" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="113" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">平淡告知（Tell・4級分）</text>
  <text x="30" y="94" font-size="10" fill="#7f1d1d">✗ 考試前我非常緊張害怕。</text>
  <text x="30" y="122" font-size="10" fill="#7f1d1d">✗ 輸掉比賽我覺得很難過。</text>
  <text x="30" y="150" font-size="10" fill="#7f1d1d">✗ 爺爺年紀很大，動作很慢。</text>
  <line x1="206" y1="113" x2="236" y2="113" stroke="#16a34a" stroke-width="2" marker-end="url(#jh9-u6-m3)"/>
  <rect x="240" y="46" width="220" height="134" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="350" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">畫面展示（Show・6級分）</text>
  <text x="250" y="90" font-size="10" fill="#14532d">✓ 掌心沁出冷汗，筆桿在指縫間微微</text>
  <text x="258" y="104" font-size="10" fill="#14532d">發滑，連考場時鐘滴答聲都震耳欲聾。</text>
  <text x="250" y="126" font-size="10" fill="#14532d">✓ 盯著鞋尖上乾涸的泥點，久久不敢</text>
  <text x="258" y="140" font-size="10" fill="#14532d">抬頭看計分板那刺眼的紅字。</text>
  <text x="250" y="162" font-size="10" fill="#14532d">✓ 他扶著門框停了兩秒，才緩緩邁步。</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">檢核口訣：把文章裡的「很緊張、很難過、很開心」全劃掉，改用「五官＋微動作」表現！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">越克制的細節描寫，往往比堆砌華麗形容詞更具震撼人心的力量</text>
  </g>
</svg>`
                },
                {
                  heading: "立意「二層轉折拔高法」：從表面現象走向辯證思考",
                  content:
                    "想讓文章立意脫穎而出，最實用的思維工具是「二層轉折拔高法」：(1)第一層（大眾直覺）：多數人看到題目第一秒會想到的答案（例如寫「慢」，只寫「現代人太匆忙，應該放慢腳步」）；(2)第二層（反轉與深化）：主動追問「難道只有一種可能嗎？快與慢之間如何平衡？」進而寫出「真正的慢，不是消極逃避時間，而是為了在關鍵時刻看清方向、積蓄再次奔跑的力量」。有過一層自我提問與思辨轉折的文章，立意層次立刻拉開差距。",
                  formula: "立意拔高：大眾表層觀點（第一層）→ 自我反問與辯證（第二層轉折）→ 深刻洞見（六級分）",
                  svgCaption: "寫作立意「二層轉折拔高法」思維圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="寫作立意二層轉折拔高法圖">
  <defs>
    <marker id="jh9-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">立意「二層轉折拔高法」示範</text>
  <rect x="24" y="46" width="198" height="128" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="123" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">第一層：表層直覺（易撞題）</text>
  <text x="36" y="92" font-size="10" fill="#78350f">• 題目〈面對失敗〉：</text>
  <text x="44" y="108" font-size="10" fill="#78350f">失敗為成功之母，不要放棄。</text>
  <text x="36" y="132" font-size="10" fill="#78350f">• 題目〈安靜的時刻〉：</text>
  <text x="44" y="148" font-size="10" fill="#78350f">安靜時讀書效率很高。</text>
  <line x1="222" y1="110" x2="254" y2="110" stroke="#7c3aed" stroke-width="2" marker-end="url(#jh9-u6-m4)"/>
  <text x="238" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">追問</text>
  <rect x="258" y="46" width="198" height="128" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="357" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">第二層：辯證深化（六級分）</text>
  <text x="270" y="92" font-size="10" fill="#4c1d95">• 失敗的價值不只在「再試一次」，</text>
  <text x="278" y="108" font-size="10" fill="#4c1d95">而在逼出自我盲點、修正路徑。</text>
  <text x="270" y="132" font-size="10" fill="#4c1d95">• 安靜不是無聲，而是讓內心</text>
  <text x="278" y="148" font-size="10" fill="#4c1d95">與世界對話的留白空間。</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="50" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實用句型轉換：「我原本以為 A 只是……，直到那天我才明白，真正的 A 其實是……」</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#047857">這組轉折句能瞬間讓文章從「記流水帳」升級為「有成長弧線的深度散文」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若寫作題目與「科技帶來便利」相關，請用「二層轉折拔高法」說出比「科技讓生活變方便，我們要善用科技」更深刻一層的立意角度。"
            },
            advanced: {
              focus: "全面繪製「國中國文→高中核心古文十五篇」知識銜接圖譜，並預覽高中學測國寫「知性題＋情意題」雙軌架構。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 國高中核心古文銜接圖譜：對接高中十五篇",
                  content:
                    "[超綱延伸] 國中階段所學的經典古文，其實正是高中「108 課綱核心古文十五篇」的最佳前導地基！四條主要銜接脈絡：(1)「先秦史傳與遊說」：國中〈張釋之執法〉、〈晏子使楚〉→ 銜接高中《左傳》〈燭之武退秦師〉、《史記》〈鴻門宴〉；(2)「奏議與政治論辯」：國中〈出師表〉、〈生於憂患〉→ 銜接高中李斯〈諫逐客書〉、顧炎武〈廉恥〉；(3)「貶謫山水與物我哲思」：國中〈岳陽樓記〉、〈醉翁亭記〉、〈記承天寺夜遊〉→ 銜接高中蘇軾〈赤壁賦〉、袁宏道〈晚遊六橋待月記〉；(4)「親情倫理與自傳散文」：國中〈五柳先生傳〉→ 銜接高中歸有光〈項脊軒志〉、蒲松齡〈勞山道士〉與台灣古典散文。",
                  formula: "國中經典（基礎地基）→ 高中核心古文十五篇（深化思辨、文體演變與跨時代對讀）",
                  svgCaption: "國中國文至高中核心古文十五篇四大銜接脈絡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="國中至高中核心古文十五篇銜接圖譜">
  <defs>
    <marker id="jh9-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 國中國文 → 高中核心古文十五篇銜接圖譜</text>
  <rect x="20" y="40" width="184" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="112" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">史傳對話：張釋之執法</text>
  <line x1="204" y1="58" x2="250" y2="58" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh9-u6-m5)"/>
  <rect x="254" y="40" width="206" height="36" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="357" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">燭之武退秦師／鴻門宴</text>

  <rect x="20" y="84" width="184" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="112" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">奏議論辯：出師表／生於憂患</text>
  <line x1="204" y1="102" x2="250" y2="102" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh9-u6-m5)"/>
  <rect x="254" y="84" width="206" height="36" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="357" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">諫逐客書／大同與小康／廉恥</text>

  <rect x="20" y="128" width="184" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="112" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">貶謫山水：岳陽樓／醉翁亭</text>
  <line x1="204" y1="146" x2="250" y2="146" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh9-u6-m5)"/>
  <rect x="254" y="128" width="206" height="36" rx="6" fill="#d1fae5" stroke="#059669"/>
  <text x="357" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">赤壁賦／晚遊六橋待月記</text>

  <rect x="20" y="172" width="184" height="36" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="112" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">志趣書寫：愛蓮說／五柳先生</text>
  <line x1="204" y1="190" x2="250" y2="190" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh9-u6-m5)"/>
  <rect x="254" y="172" width="206" height="36" rx="6" fill="#fae8ff" stroke="#a21caf"/>
  <text x="357" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#701a75">桃花源記／項脊軒志／師說</text>

  <g class="svg-anno">
    <rect x="24" y="216" width="432" height="30" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="235" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">7–12 年級 6 年一貫：把國中語法與文脈遷移至高中，開學直接無縫領跑！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 從會考單篇寫作到高中學測國寫「知性＋情意」雙軌",
                  content:
                    "[超綱延伸] 升上高中後，大考國語文寫作（國寫）將拆分為兩大題、合計 90 分鐘：(1)「知性統整判斷題」：先要求依甲乙雙文本或數據圖表客觀歸納觀點（常限 80–150 字短答），再針對爭議議題明確表態並提出有理有據的論證（直接承接國中 Ch3 雙文本＋Ch4 圖表整合）；(2)「情意感受抒發題」：強調以個人真實生命切片、感官細節與自我反思寫出動人散文（直接承接國中六級分 Show, Don't Tell 細節與二層立意拔高）。",
                  formula: "會考寫作（單篇融合）→ 學測國寫雙軌：知性題（客觀統整＋邏輯立論）＋ 情意題（細節摹寫＋生命哲思）",
                  svgCaption: "會考寫作與高中學測國寫雙軌能力對接圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考寫作與高中學測國寫雙軌對接圖">
  <defs>
    <linearGradient id="jh9-u6-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#ede9fe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 國中會考寫作 → 高中學測國寫雙軌</text>
  <rect x="20" y="48" width="146" height="130" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="93" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">國中會考寫作</text>
  <text x="93" y="96" text-anchor="middle" font-size="10" fill="#78350f">• 50 分鐘／1 篇</text>
  <text x="93" y="118" text-anchor="middle" font-size="10" fill="#78350f">• 經驗敘事＋觀點</text>
  <text x="93" y="140" text-anchor="middle" font-size="10" fill="#78350f">• 圖表／生活引導</text>
  <text x="93" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">滿分六級分</text>
  <rect x="206" y="46" width="254" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="333" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">高中學測國寫一：知性題（25 分）</text>
  <text x="333" y="88" text-anchor="middle" font-size="10" fill="#1e40af">短答統整甲乙觀點 ＋ 明確立場與邏輯論證</text>
  <text x="333" y="102" text-anchor="middle" font-size="9" fill="#334155">（對接國中 Ch3 雙文本 ＋ Ch4 圖表邏輯）</text>
  <rect x="206" y="118" width="254" height="62" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="333" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">高中學測國寫二：情意題（25 分）</text>
  <text x="333" y="160" text-anchor="middle" font-size="10" fill="#4c1d95">真實感官細節摹寫 ＋ 情感轉折與生命哲思</text>
  <text x="333" y="174" text-anchor="middle" font-size="9" fill="#334155">（對接國中 Show 細節置換 ＋ 二層立意拔高）</text>
  <line x1="166" y1="90" x2="202" y2="78" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="166" y1="136" x2="202" y2="148" stroke="#7c3aed" stroke-width="1.8"/>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="6" fill="url(#jh9-u6-g1)" stroke="#6366f1"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">關鍵心法：在國中就練好「精準審題、具體細節、邏輯立論」，高中兩大題皆游刃有餘！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#3730a3">點選本單元下方「高中部銜接入口」，即可探索高中三冊完整互動學習網</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 國中學過的〈岳陽樓記〉與〈醉翁亭記〉，升上高中後最直接銜接哪兩篇核心古文十五篇的「貶謫山水書寫」脈絡？"
            }
          },
          confusions: [
            {
              title: "會考寫作「高分實作 vs. 常見失分盲點」對照表",
              compareTable: {
                headers: ["寫作面向", "六級分高分實作", "四級分以下常見盲點"],
                rows: [
                  ["選材策略", "聚焦單一具體事件，放大動作與心理轉折", "把國小到國三寫成流水帳，每件事只寫兩句"],
                  ["情緒表達", "Show（展示）：用汗水、眼神、沉默與物件特寫傳情", "Tell（告知）：反覆寫「我非常難過、非常感動」"],
                  ["開頭結尾", "首段切入情境點題，末段呼應意象並拔高感悟", "背誦萬能八股名言開頭，結尾喊口號「讓我們一起加油」"]
                ]
              },
              trapAlert: "遇到「不必訂題」的會考寫作，第一行千萬不要自己亂加標題，也不要直接照抄題本長篇引導文來湊字數，這兩種行為都會明顯扣分！"
            },
            {
              title: "國中必考古文與高中核心古文十五篇作者朝代防混表",
              compareTable: {
                headers: ["常見易混組別", "國中核心篇目（作者／朝代）", "高中十五篇銜接（作者／朝代）"],
                rows: [
                  ["貶謫記遊雙線", "〈岳陽樓記〉范仲淹、〈醉翁亭記〉歐陽脩（北宋）", "〈赤壁賦〉蘇軾（北宋）、〈晚遊六橋待月記〉袁宏道（明）"],
                  ["奏議忠諫雙線", "〈出師表〉諸葛亮（三國蜀漢）", "〈諫逐客書〉李斯（秦）、〈大同與小康〉《禮記》（先秦兩漢）"],
                  ["史傳列傳雙線", "〈張釋之執法〉司馬遷《史記》（西漢）", "〈燭之武退秦師〉《左傳》（春秋）、〈鴻門宴〉司馬遷（西漢）"]
                ]
              },
              trapAlert: "常考跨時代混淆陷阱：范仲淹、歐陽脩、蘇軾皆為「北宋」；袁宏道、歸有光為「明代」；顧炎武、蒲松齡為「明末清初」，朝代切勿張冠李戴！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "寫作評分基準",
              stem: "依據國中教育會考寫作測驗的評分規準，若一篇文章「大致符合題意、段落完整、文句通順，但僅平鋪直敘地記錄多件日常小事，缺乏具體細節描寫與深刻感悟」，這篇文章最可能獲得哪一個級分？",
              options: [
                { label: "A", text: "四級分（符合題意、結構完整，但取材平淡且缺乏細節深度）" },
                { label: "B", text: "六級分（只要不離題且寫滿六百字就一定滿分）" },
                { label: "C", text: "一級分（因為沒有引用古人名言佳句）" },
                { label: "D", text: "零級分（因為沒有使用排比與誇飾修辭）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對會考寫作四至六級分標準：四級分為「一般水準（合題、完整、平順但缺乏亮點）」；五級分須具聚焦事件與細節；六級分須立意深刻、結構精巧、文采斐然。",
                  "題幹描述「平鋪直敘、缺細節與深刻感悟」正是典型的四級分特徵。"
                ],
                conceptBasis: "會考寫作測驗級分評量規準。",
                optionAnalysis: {
                  A: "正確：精準對應會考寫作四級分「合題完整但流於平淡」的核心界定。",
                  B: "錯誤：六級分絕非只看字數與不離題，還須具備深刻立意與精鍊表現。",
                  C: "錯誤：一級分為嚴重離題或文不成篇，不引用名言絕不會落至一級分。",
                  D: "錯誤：零級分為完全空白、抄襲題本或亂寫無關符號，未使用特定修辭不會得零分。"
                }
              }
            },
            {
              id: "jh9-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "細節置換實戰",
              stem: "為了落實「Show, Don't Tell（以畫面展示取代空泛告知）」的寫作原則，下列哪一個句子改寫最能生動呈現「考完模擬考後的失落與不甘」？",
              options: [
                { label: "A", text: "拿到考卷的那一刻，我心裡覺得非常難過、非常失落，也很不甘心" },
                { label: "B", text: "我把寫滿紅叉的考卷對摺再對摺，塞進書包最底層，推開教室門時，黃昏的風明明很暖，我卻覺得眼眶發酸" },
                { label: "C", text: "俗話說失敗為成功之母，這次考不好沒關係，下次我一定會更努力加油的" },
                { label: "D", text: "這次模擬考我考了六十分，比上次少了十分，所以我一整天都很不開心" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視四選項：(A)(D) 直接說出「非常難過、很不開心」（Tell）；(C) 為空泛勵志口號。",
                  "(B) 透過「對摺再對摺、塞進書包最底層」的微動作，加上「暖風與眼眶發酸」的感官對比，不著一個「難過」字卻將失落寫得入木三分（Show）。"
                ],
                conceptBasis: "Show, Don't Tell 感官與微動作細節摹寫。",
                optionAnalysis: {
                  A: "錯誤：連續堆砌「非常難過、非常失落」等情緒標籤，缺乏畫面感。",
                  B: "正確：善用具體動作（對摺、塞書包底層）與感官映襯（暖風 vs. 眼眶發酸）展現深層情緒。",
                  C: "錯誤：流於俗套口號與八股收尾。",
                  D: "錯誤：單純報分數流水帳加上直接告知情緒，屬四級分平淡寫法。"
                }
              }
            },
            {
              id: "jh9-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "引導寫作審題",
              passage: {
                title: "會考模擬寫作引導題幹",
                meta: "原創寫作審題實戰｜不必訂題型",
                blocks: [
                  {
                    label: "題目引導",
                    body: "近年來，許多書店與咖啡館開始推出「無 Wi-Fi 閱讀角落」或「手機寄放換折價」活動，讓顧客在短暫的兩小時內暫別訊息通知。請不必訂題，結合你對這項現象的觀察或自身經驗，寫下你的看法與體會。"
                  }
                ]
              },
              stem: "針對上列「不必訂題」的寫作引導，下列哪一份審題大綱最符合「切題＋深度立意」的六級分方向？",
              options: [
                { label: "A", text: "自己訂一個標題〈我的暑假旅遊記〉，全程描寫去海邊玩水的快樂過程，結尾順便提一句手機沒電" },
                { label: "B", text: "直接將題目引導文完整抄寫兩遍當作第一、二段，第三段高喊「大家快點把手機丟掉吧」" },
                { label: "C", text: "首段由自己曾因頻繁跳出的通知而無法專注讀完一章書切入；中段描寫嘗試「寄放手機兩小時」從焦慮到重新聽見翻書聲與內心節奏的轉折；末段反思「暫時斷線」不是反科技，而是奪回注意力主導權" },
                { label: "D", text: "全文詳細介紹 Wi-Fi 無線網路的發明歷史與路由器架設步驟，完全不談閱讀與人際體驗" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "核對審題關鍵：不必訂題（不可亂加標題）、須扣緊「暫別通知／無 Wi-Fi 閱讀」現象、結合自身經驗與深度反思。",
                  "(C) 具備真實經驗切口、感官轉折（從焦慮到聽見翻書聲）與二層辯證立意（不是反科技，而是奪回注意力主導權），堪稱六級分典範。"
                ],
                conceptBasis: "無題引導寫作審題原則與二層立意深化。",
                optionAnalysis: {
                  A: "錯誤：違反「不必訂題」且嚴重離題，強行套用舊旅遊範文。",
                  B: "錯誤：抄襲題幹湊字數且觀點極端空洞。",
                  C: "正確：緊扣引導情境、具體細節鮮明、立意具辯證深度，完全符合六級分規格。",
                  D: "錯誤：偏題寫成科技說明書，未回應「觀察、經驗與體會」要求。"
                }
              }
            },
            {
              id: "jh9-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "結構與首尾呼應",
              passage: {
                title: "範文首段節錄",
                meta: "原創寫作結構評析",
                blocks: [
                  {
                    label: "首段",
                    body: "祖父書桌抽屜裡，始終躺著一把磨得發亮的黃銅裁紙刀。小時候我總嫌它不如美工刀俐落，直到陪他整理舊書的那個雨天，我才讀懂那道微微鈍圓的刀鋒裡，藏著他一輩子不疾不徐的溫柔。"
                  }
                ]
              },
              stem: "若要為上列首段設計一個「首尾呼應、餘韻悠長」的結尾段（豹尾），下列哪一段收束最為出色？",
              options: [
                { label: "A", text: "總而言之，美工刀很危險，以後大家裁紙的時候一定要小心安全，不要割到手了。" },
                { label: "B", text: "那天雨停了，我們吃了一頓豐盛的晚餐，我覺得能幫祖父整理書房真是太有意義的一天。" },
                { label: "C", text: "因此，我們每個人都應該孝順長輩，多花時間陪伴爺爺奶奶，這樣社會才會更溫暖。" },
                { label: "D", text: "如今我也常在急躁時想起那把黃銅裁紙刀——在凡事講求一刀切斷的時代裡，或許生命最需要的，正是那一分願意慢下來、溫柔順著紙張紋理前行的定力。" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視首段核心意象：「黃銅裁紙刀（鈍圓刀鋒）→ 不疾不徐的溫柔」。",
                  "(D) 精準回扣「黃銅裁紙刀」意象，並由個人回憶升華至「急躁時代中順著紋理前行的生命定力」，完成完美的鳳頭豹尾呼應。"
                ],
                conceptBasis: "核心意象首尾呼應與結尾升華技法。",
                optionAnalysis: {
                  A: "錯誤：嚴重跑題成安全宣導，破壞全文美感。",
                  B: "錯誤：流於國小日記式的流水帳收尾，缺乏昇華。",
                  C: "錯誤：落入空泛的道德說教口號，未能呼應裁紙刀的「不疾不徐」核心。",
                  D: "正確：緊扣「黃銅裁紙刀」核心意象，自然提煉出深刻的人生哲理。"
                }
              }
            },
            {
              id: "jh9-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "國高中古文脈絡銜接",
              stem: "整理國中國文與高中核心古文十五篇的文學脈絡時，下列哪一組「主題配對與朝代歸屬」**完全正確**？",
              options: [
                { label: "A", text: "〈岳陽樓記〉（唐代）→ 銜接高中〈赤壁賦〉（唐代），皆屬唐代貶謫名篇" },
                { label: "B", text: "〈張釋之執法〉（西漢・司馬遷《史記》）→ 銜接高中〈鴻門宴〉（西漢・司馬遷《史記》），皆展現透過對話與細節刻畫人物的史傳筆法" },
                { label: "C", text: "〈出師表〉（東漢・諸葛亮）→ 銜接高中〈諫逐客書〉（宋代・李斯），皆屬臣子向君王進諫的奏議" },
                { label: "D", text: "〈醉翁亭記〉（南宋・歐陽脩）→ 銜接高中〈桃花源記〉（明代・陶淵明），皆屬山水隱逸散文" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐一核對朝代與作者：(A) 范仲淹與蘇軾皆為北宋，非唐代；(C) 諸葛亮屬三國蜀漢、李斯屬秦代，非宋代；(D) 歐陽脩為北宋、陶淵明為東晉，非明代。",
                  "(B) 〈張釋之執法〉與〈鴻門宴〉皆出自西漢司馬遷《史記》，同為史傳人物刻畫典範，完全正確。"
                ],
                conceptBasis: "國高中核心古文朝代、作者與文體脈絡銜接。",
                optionAnalysis: {
                  A: "錯誤：范仲淹〈岳陽樓記〉與蘇軾〈赤壁賦〉皆為「北宋」作品。",
                  B: "正確：朝代、作者、典籍出處與史傳筆法脈絡全數正確。",
                  C: "錯誤：諸葛亮〈出師表〉作於三國蜀漢，李斯〈諫逐客書〉作於秦代。",
                  D: "錯誤：歐陽脩為北宋，陶淵明為東晉，朝代皆誤。"
                }
              }
            },
            {
              id: "jh9-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "國中至高中寫作轉型",
              passage: {
                title: "高中學測國寫「知性題 vs. 情意題」對照簡表",
                meta: "原創升學銜接資料",
                blocks: [
                  {
                    label: "雙軌說明",
                    body: "【知性題】通常附甲乙雙文本或數據圖表，第一小題測驗「精準摘述與比較文本觀點（須客觀中立、字數精簡）」；第二小題測驗「針對議題提出個人立場與具體論據」。\n【情意題】通常以文學引文或生活情境破題，測驗「以自身真實經驗與感官細節抒發情感，並深化對生命的體悟」。"
                  }
                ]
              },
              stem: "依據上列對照簡表，若高中生正在作答學測國寫「知性題第一小題（限 100 字內比較甲乙兩文觀點差異）」，下列哪一種寫法最恰當？",
              options: [
                { label: "A", text: "不加個人主觀情緒，直接條理清晰地指出甲文與乙文各自的核心立場與主要論據差異，並嚴守字數上限" },
                { label: "B", text: "大篇幅抒發自己童年難忘的溫馨故事，並加入大量譬喻與擬人修辭" },
                { label: "C", text: "只寫自己贊成甲文、痛批乙文作者邏輯荒謬，完全不摘述乙文原本說了什麼" },
                { label: "D", text: "把甲乙兩文的原文照抄三百字，證明自己有仔細閱讀" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "緊扣簡表中知性題第一小題要求：「客觀中立、精準摘述與比較觀點、字數精簡」。",
                  "(A) 完全符合知性題客觀摘要的核心規範，排除情意化寫法 (B)、偏頗批評 (C) 與超字抄錄 (D)。"
                ],
                conceptBasis: "國高中寫作轉型：學測國寫知性題客觀統整規範。",
                optionAnalysis: {
                  A: "正確：客觀、精準、條理清晰且守字數，完全契合知性題短答評分標準。",
                  B: "錯誤：混淆了情意題與知性題的文體要求。",
                  C: "錯誤：第一小題要求客觀摘述比較，不可未摘述即先情緒化痛批。",
                  D: "錯誤：嚴重超出 100 字上限，且照抄原文無法展現統整能力。"
                }
              }
            },
            {
              id: "jh9-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中古文先修對讀 [超綱延伸]",
              passage: {
                title: "跨學部先修：蘇軾〈赤壁賦〉（節錄）",
                meta: "公版古文｜高中核心古文十五篇先修",
                blocks: [
                  {
                    label: "選文",
                    body: "蘇子曰：「客亦知夫水與月乎？逝者如斯，而未嘗往也；盈虛者如彼，而卒莫消長也。蓋將自其變者而觀之，則天地曾不能以一瞬；自其不變者而觀之，則物與我皆無盡也，而又何羨乎？」"
                  }
                ]
              },
              stem: "[超綱延伸] 將國中〈岳陽樓記〉「不以物喜，不以己悲」、〈醉翁亭記〉「與民同樂」與上列高中核心古文〈赤壁賦〉並讀，蘇軾在貶謫黃州之際，是透過哪一種思維角度化解人生短暫與貶官失意的焦慮？",
              options: [
                { label: "A", text: "主張人應該拼命累積財富權勢，才能對抗歲月流逝" },
                { label: "B", text: "認為長江之水與明月終將徹底消失，所以人生毫無意義" },
                { label: "C", text: "勸告友人辭去官職並與世隔絕，再也不要觀賞江月美景" },
                { label: "D", text: "藉由江水奔流卻未曾消逝、明月盈虧卻終究不增減的「變與不變」雙重視角，將短暫的個人得失放進宇宙永恆中重新觀照，進而獲得物我無盡的豁達" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "解析〈赤壁賦〉哲思核心：「自其變者而觀之（剎那變化） vs. 自其不變者而觀之（物我無盡）」。",
                  "連結北宋貶謫三巨頭：范仲淹以「公共擔當」超越、歐陽脩以「與民同樂」超越、蘇軾則以「宇宙變與不變的哲理觀照」超越，三者共同譜出北宋散文的最高精神境界。"
                ],
                conceptBasis: "[超綱延伸] 高中核心古文〈赤壁賦〉「變與不變」哲思與國中貶謫文學銜接。",
                optionAnalysis: {
                  A: "錯誤：蘇軾主張放下對外物權利的執著，絕非累積財富權勢。",
                  B: "錯誤：原文強調「未嘗往也」「卒莫消長」「物與我皆無盡」，充滿曠達生機，非虛無悲觀。",
                  C: "錯誤：後文蘇軾與客共賞清風明月、相與枕藉乎舟中，極度珍惜當下自然之美。",
                  D: "正確：精準掌握「江月譬喻」與「變／不變」相對觀點的哲理超越。"
                }
              }
            },
            {
              id: "jh9-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "寫作修辭與思辨深化 [超綱延伸]",
              stem: "[超綱延伸] 撰寫議論文或知性寫作時，為了讓論點更具說服力且不流於偏頗，常會採用「先讓步、再反駁（預先回應反方質疑）」的進階結構。下列哪一段文字最精準地運用了這項技巧？",
              options: [
                { label: "A", text: "電子書既輕便又環保，討厭電子書的人根本不懂得與時俱進，完全不值得討論。" },
                { label: "B", text: "紙本書籍有獨特的墨香，電子書則可以調整字體大小，兩者各有好處，大家隨便選就好。" },
                { label: "C", text: "誠然，電子書在攜帶便利性與即時檢索上擁有無可取代的優勢；然而，當我們需要深度理解長篇複雜論述時，紙本的實體翻頁空間感與零推播干擾，依然能為大腦提供更穩固的記憶錨點。" },
                { label: "D", text: "我從小就非常喜歡逛書店，每逢假日都會去買一本新書，書架上已經排得滿滿的了。" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識「先讓步、再反駁／立論」結構：先以「誠然」客觀肯定對方（電子書）的真實優勢（便利、檢索），再以「然而」轉出己方（紙本深度閱讀）的核心論據（空間感、零干擾、記憶錨點）。",
                  "(A) 過於武斷攻擊；(B) 缺乏核心立場的騎牆敷衍；(D) 純屬個人記敘。"
                ],
                conceptBasis: "[超綱延伸] 進階議論寫作「先讓步、後深化立論」結構技法。",
                optionAnalysis: {
                  A: "錯誤：直接貶低反方立場，缺乏理性論辯氣度。",
                  B: "錯誤：「大家隨便選就好」迴避表態，未建立清晰論點。",
                  C: "正確：先以「誠然」承認電子書優勢展現客觀視野，再以「然而」提出紙本深讀的具體認知依據，說服力極強。",
                  D: "錯誤：為個人生活記敘，未涉及讓步與論證交鋒。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
