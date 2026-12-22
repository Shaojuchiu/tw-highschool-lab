/* ==========================================================================
   台灣高中 108 課綱互動學習網 — 國文科高二必修資料（上、下學期共 6 單元）
   掛載全域變數：window.CHINESE_DATA_G2
   版權聲明：所有古文選錄均屬公共領域；語譯、賞析、現代閱讀文本、題目、詳解與 SVG 圖解皆為 100% 原創。
   ========================================================================== */
window.CHINESE_DATA_G2 = {
  gradeId: "zh2",
  gradeLabel: "高二必修國文",
  semesters: [
    {
      semesterId: "zh2-1",
      semesterLabel: "二上",
      bookTitle: "必修國文二上：古典小說、明清散文與臺灣古典文學",
      units: [
        /* ================================================================
           二上 Ch1：唐傳奇與志怪小說敘事
           ================================================================ */
        {
          id: "zh2-1-u1",
          gradeId: "zh2",
          gradeLabel: "高二",
          semesterId: "zh2-1",
          semesterLabel: "二上",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch1",
          title: "唐傳奇與志怪小說敘事",
          subtitle: "《虯髯客傳》、《勞山道士》與古典文言小說的敘事張力、伏筆對照",
          examTags: ["唐傳奇", "清代志怪", "風塵三俠", "諷刺寓言", "伏筆照應"],
          summary: "從六朝筆記志怪演進至唐代「有意為小說」的傳奇，再到清代蒲松齡以傳奇法寫志怪，掌握情節結構、人物對照與主題諷喻。",
          lessons: {
            basic: {
              focus: "認識六朝志怪、唐傳奇與清代文言短篇小說的發展脈絡，掌握《虯髯客傳》與《勞山道士》的核心情節與人物性格。",
              keyPoints: [
                {
                  heading: "文言小說演變：從志怪到傳奇",
                  content: "六朝志怪小說（如干寶《搜神記》）多為叢殘小語、粗陳梗概，旨在證明鬼神實有；唐代傳奇（如杜光庭《虯髯客傳》）始「作意好奇」，篇幅加長、結構完整、人物立體，標誌中國古典小說正式成熟；清代蒲松齡《聊齋誌異》則融志怪題材與傳奇筆法於一爐，藉狐鬼花妖諷刺世情。",
                  formula: "六朝志怪（粗陳梗概）→ 唐傳奇（作意好奇・成熟）→ 清《聊齋》（傳奇法寫志怪）",
                  svgCaption: "中國古典文言短篇小說三階段演進與敘事特徵比較",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言小說三階段演進圖">
  <defs>
    <marker id="zh-zh2-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文言短篇小說演進脈絡</text>
  <rect x="20" y="54" width="128" height="120" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="84" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">六朝志怪</text>
  <text x="84" y="100" text-anchor="middle" font-size="11" fill="#334155">《搜神記》</text>
  <text x="84" y="120" text-anchor="middle" font-size="11" fill="#334155">粗陳梗概・記事短</text>
  <text x="84" y="140" text-anchor="middle" font-size="11" fill="#334155">神道設教・談鬼怪</text>
  <line x1="148" y1="114" x2="174" y2="114" stroke="#475569" stroke-width="2" marker-end="url(#zh-zh2-1-u1-b1-arr)"/>
  <rect x="176" y="54" width="128" height="120" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">唐代傳奇</text>
  <text x="240" y="100" text-anchor="middle" font-size="11" fill="#334155">《虯髯客傳》</text>
  <text x="240" y="120" text-anchor="middle" font-size="11" fill="#334155">有意為小說・完整</text>
  <text x="240" y="140" text-anchor="middle" font-size="11" fill="#334155">豪俠愛情・諷喻深</text>
  <line x1="304" y1="114" x2="330" y2="114" stroke="#475569" stroke-width="2" marker-end="url(#zh-zh2-1-u1-b1-arr)"/>
  <rect x="332" y="54" width="128" height="120" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="396" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#6d28d9">清代《聊齋》</text>
  <text x="396" y="100" text-anchor="middle" font-size="11" fill="#334155">《勞山道士》</text>
  <text x="396" y="120" text-anchor="middle" font-size="11" fill="#334155">傳奇法寫志怪</text>
  <text x="396" y="140" text-anchor="middle" font-size="11" fill="#334155">藉幻象諷刺世情</text>
  <g class="svg-anno">
    <rect x="30" y="194" width="420" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">演進核心：由「史傳附庸」走向「自覺虛構創作」</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">文體語言均採文言，與宋元話本、明清章回白話系統平行</text>
  </g>
</svg>`
                },
                {
                  heading: "《虯髯客傳》風塵三俠與人物軸線",
                  content: "《虯髯客傳》以隋末亂世為背景，透過紅拂女（張氏）慧眼識英雄夜奔李靖，再於靈石旅舍巧遇虯髯客，引出「風塵三俠」共赴太原見李世民。虯髯客一見李世民神采驚為天人，確認真命天子已出，遂傾盡家財贈予李靖佐唐，自己遠走扶餘國稱王，展現豪邁識時務的英雄氣度。",
                  formula: "紅拂私奔（起）→ 靈石相遇（承）→ 太原見秦王（轉）→ 贈產入扶餘（合）",
                  svgCaption: "《虯髯客傳》風塵三俠與李世民關係互動圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虯髯客傳人物關係圖">
  <defs>
    <marker id="zh-zh2-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《虯髯客傳》人物網絡與志業轉折</text>
  <rect x="30" y="54" width="110" height="58" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="85" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">紅拂女</text>
  <text x="85" y="98" text-anchor="middle" font-size="11" fill="#475569">慧眼識人・果決</text>
  <rect x="30" y="156" width="110" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="85" y="180" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">李靖</text>
  <text x="85" y="200" text-anchor="middle" font-size="11" fill="#475569">沉穩謀略・佐唐</text>
  <rect x="190" y="102" width="114" height="64" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="247" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">虯髯客</text>
  <text x="247" y="148" text-anchor="middle" font-size="11" fill="#475569">豪放識勢・王扶餘</text>
  <rect x="346" y="102" width="110" height="64" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="401" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">李世民</text>
  <text x="401" y="148" text-anchor="middle" font-size="11" fill="#475569">真命天子・神氣揚</text>
  <line x1="85" y1="112" x2="85" y2="152" stroke="#64748b" stroke-width="1.5" marker-end="url(#zh-zh2-1-u1-b2-arr)"/>
  <line x1="140" y1="86" x2="188" y2="122" stroke="#64748b" stroke-width="1.5" marker-end="url(#zh-zh2-1-u1-b2-arr)"/>
  <line x1="140" y1="184" x2="188" y2="148" stroke="#64748b" stroke-width="1.5" marker-end="url(#zh-zh2-1-u1-b2-arr)"/>
  <line x1="304" y1="134" x2="342" y2="134" stroke="#64748b" stroke-width="1.5" marker-end="url(#zh-zh2-1-u1-b2-arr)"/>
  <g class="svg-anno">
    <text x="64" y="138" text-anchor="end" font-size="10" fill="#be123c">夜奔</text>
    <text x="164" y="96" text-anchor="middle" font-size="10" fill="#b45309">結拜兄妹</text>
    <text x="164" y="182" text-anchor="middle" font-size="10" fill="#1d4ed8">贈產助業</text>
    <text x="323" y="122" text-anchor="middle" font-size="10" fill="#15803d">觀氣折服</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#334155">主題核心：真命天子非人力可強爭，英雄貴在知機進退</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "《虯髯客傳》中，虯髯客為何放棄中原逐鹿之志，反而將全數家產贈予李靖？"
            },
            standard: {
              focus: "分析《虯髯客傳》的烘托伏筆與結構對照，並剖析《勞山道士》如何透過虛實幻境與「穿牆撞頭」的戲劇反轉諷刺投機心態。",
              keyPoints: [
                {
                  heading: "《虯髯客傳》的層層烘托與細節伏筆",
                  content: "作者未直接堆砌李世民的偉大，而是採用「賓主層層烘托」：先寫楊素倨傲無禮反襯李靖不凡；再寫紅拂慧眼私奔襯托李靖；接著以虯髯客「乘驢而來、取心肝共食」的奇特豪邁壓過李靖；最後藉虯髯客與道士一見李世民即「心死」的震撼，將李世民的王者氣象推至最高峰。",
                  formula: "楊素（庸）＜ 李靖（智）＜ 虯髯客（豪）＜ 李世民（聖）",
                  svgCaption: "《虯髯客傳》四層階梯式人物烘托結構",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虯髯客傳烘托結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">賓主層層烘托：人物氣象階梯</text>
  <rect x="30" y="176" width="94" height="44" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="77" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">楊素</text>
  <text x="77" y="212" text-anchor="middle" font-size="10" fill="#475569">倨傲腐朽</text>
  <rect x="138" y="138" width="94" height="82" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="185" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">李靖・紅拂</text>
  <text x="185" y="188" text-anchor="middle" font-size="10" fill="#334155">智勇果決</text>
  <text x="185" y="206" text-anchor="middle" font-size="10" fill="#334155">風塵知音</text>
  <rect x="246" y="96" width="94" height="124" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="293" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">虯髯客</text>
  <text x="293" y="152" text-anchor="middle" font-size="10" fill="#334155">豪邁絕倫</text>
  <text x="293" y="170" text-anchor="middle" font-size="10" fill="#334155">坐擁巨資</text>
  <text x="293" y="188" text-anchor="middle" font-size="10" fill="#334155">有王霸志</text>
  <rect x="354" y="54" width="96" height="166" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="402" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">李世民</text>
  <text x="402" y="118" text-anchor="middle" font-size="10" fill="#166534">不衫不履</text>
  <text x="402" y="136" text-anchor="middle" font-size="10" fill="#166534">神氣揚揚</text>
  <text x="402" y="154" text-anchor="middle" font-size="10" fill="#166534">真命天子</text>
  <g class="svg-anno">
    <text x="240" y="244" text-anchor="middle" font-size="11" fill="#0f172a">寫作技巧：以「次要人物的驚嘆」側面完成主角最高規格的定調</text>
  </g>
</svg>`
                },
                {
                  heading: "《勞山道士》的幻術喜劇與人性諷刺",
                  content: "王生「少慕道」卻「不能作苦」，僅因貪羨道士剪紙為月、召嫦娥歌舞、斟酒不竭的奇術，便急欲求得「穿牆術」炫耀於妻。道士反覆叮嚀「潔持」，王生返家炫技卻「頭觸硬壁，驀然而踣」，額上墳起如巨卵。全篇藉「苦修／貪巧」、「仙境／現實」的強烈對比，戳破不勞而獲者的虛榮幻想。",
                  formula: "慕道入山 → 畏苦欲歸 → 貪奇求術 → 失潔撞壁（喜劇反轉）",
                  svgCaption: "《勞山道士》王生心態轉折與諷刺張力曲線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勞山道士情節諷刺曲線圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《勞山道士》情節起伏與諷刺反轉</text>
  <line x1="40" y1="200" x2="448" y2="200" stroke="#94a3b8" stroke-width="1.5"/>
  <polyline points="60,150 140,182 240,86 340,68 424,188" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <circle cx="60" cy="150" r="5" fill="#2563eb"/>
  <circle cx="140" cy="182" r="5" fill="#64748b"/>
  <circle cx="240" cy="86" r="5" fill="#d97706"/>
  <circle cx="340" cy="68" r="5" fill="#16a34a"/>
  <circle cx="424" cy="188" r="6" fill="#dc2626"/>
  <text x="60" y="136" text-anchor="middle" font-size="11" fill="#1e293b">少慕道</text>
  <text x="140" y="170" text-anchor="middle" font-size="11" fill="#475569">不堪樵苦</text>
  <text x="240" y="72" text-anchor="middle" font-size="11" fill="#b45309">見月飲羨術</text>
  <text x="340" y="54" text-anchor="middle" font-size="11" fill="#15803d">得穿牆法</text>
  <text x="424" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">撞壁如卵</text>
  <g class="svg-anno">
    <rect x="44" y="212" width="392" height="34" rx="6" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="240" y="233" text-anchor="middle" font-size="11" fill="#991b1b">異史氏評議核心：貪圖捷徑、心術不潔者，終將自取其辱</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "道士傳授穿牆術時為何特別交代「潔持，否則不驗」？這句伏筆與結尾有何呼應？"
            },
            advanced: {
              focus: "[超綱延伸] 探討《虯髯客傳》背後的唐末五代天命政治觀，以及《聊齋誌異》「異史氏曰」的敘事距離與後設評論功能。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 杜光庭寫作語境與天命正統論",
                  content: "杜光庭為唐末五代道士，歷經藩鎮割據、群雄並起之亂世。《虯髯客傳》結尾明言「乃知真人之興也，非英雄所冀。況非英雄者乎！」表面頌揚唐太宗受命於天，實則藉小說勸誡當世割據軍閥勿妄圖僭越。此外，文中「紅拂主動擇偶」打破禮教被動框架，亦展現唐代相對開放的女性自主意識。",
                  formula: "文本表層（俠義傳奇）＋ 歷史語境（五代藩鎮）＝ 政治勸誡（天命有歸）",
                  svgCaption: "[超綱延伸] 《虯髯客傳》表層敘事與深層歷史政治意涵對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虯髯客傳深層意涵圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《虯髯客傳》雙層結構解析</text>
  <rect x="26" y="50" width="204" height="136" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="128" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">表層：俠義愛情傳奇</text>
  <text x="128" y="98" text-anchor="middle" font-size="11" fill="#334155">・紅拂夜奔（女性自主）</text>
  <text x="128" y="118" text-anchor="middle" font-size="11" fill="#334155">・靈石結義（奇人異行）</text>
  <text x="128" y="138" text-anchor="middle" font-size="11" fill="#334155">・扶餘建國（英雄出路）</text>
  <text x="128" y="158" text-anchor="middle" font-size="11" fill="#334155">・情節緊湊富戲劇張力</text>
  <rect x="250" y="50" width="204" height="136" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="352" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">深層：唐末天命政治論</text>
  <text x="352" y="98" text-anchor="middle" font-size="11" fill="#334155">・作者背景：唐末五代亂世</text>
  <text x="352" y="118" text-anchor="middle" font-size="11" fill="#334155">・真人受命非人力可爭</text>
  <text x="352" y="138" text-anchor="middle" font-size="11" fill="#334155">・勸誡藩鎮勿生僭越之心</text>
  <text x="352" y="158" text-anchor="middle" font-size="11" fill="#334155">・道教望氣術融入史觀</text>
  <g class="svg-anno">
    <rect x="26" y="202" width="428" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#0f172a">超綱視角：小說非純娛樂，常承載作者對時代動盪的秩序焦慮</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 「異史氏曰」的史傳傳統與諷世美學",
                  content: "蒲松齡仿司馬遷《史記》「太史公曰」，於篇末設「異史氏曰」。在《勞山道士》中，異史氏將王生撞壁的滑稽事件擴大類比至官場上「嗾夫之流」——那些仗勢欺人、投機鑽營的權貴附庸，一旦失去靠山亦將「碰壁」。這種由個人笑劇躍升為社會批判的筆法，正是《聊齋》超越一般志怪書的關鍵。",
                  formula: "奇異故事（個體笑劇）＋ 異史氏曰（群體諷刺）＝ 社會寓言",
                  svgCaption: "[超綱延伸] 《聊齋》「異史氏曰」從個人事件昇華至社會批判的結構",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="異史氏曰敘事距離圖">
  <defs>
    <marker id="zh-zh2-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">「異史氏曰」的雙重敘事功能</text>
  <rect x="36" y="58" width="170" height="114" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="121" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">正文敘事層</text>
  <text x="121" y="108" text-anchor="middle" font-size="11" fill="#475569">王生貪巧求穿牆術</text>
  <text x="121" y="128" text-anchor="middle" font-size="11" fill="#475569">炫耀失潔・頭觸硬壁</text>
  <text x="121" y="148" text-anchor="middle" font-size="11" fill="#475569">（個人喜劇反轉）</text>
  <line x1="206" y1="115" x2="268" y2="115" stroke="#7c3aed" stroke-width="2" marker-end="url(#zh-zh2-1-u1-a2-arr)"/>
  <rect x="274" y="58" width="170" height="114" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="359" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">異史氏評議層</text>
  <text x="359" y="108" text-anchor="middle" font-size="11" fill="#475569">仿《史記》太史公曰</text>
  <text x="359" y="128" text-anchor="middle" font-size="11" fill="#475569">類比官場投機嗾夫</text>
  <text x="359" y="148" text-anchor="middle" font-size="11" fill="#475569">（社會群體諷刺）</text>
  <g class="svg-anno">
    <text x="237" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">意義擴大</text>
    <text x="240" y="210" text-anchor="middle" font-size="11" fill="#0f172a">敘事效果：拉開讀者與故事的距離，使荒誕奇聞轉化為現實省思</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "蒲松齡在《勞山道士》結尾加上「異史氏曰」，如何改變了讀者對王生撞牆事件的解讀層次？"
            }
          },
          confusions: [
            {
              title: "六朝志怪、唐傳奇與清代《聊齋》文體辨析",
              compareTable: {
                headers: ["比較項目", "六朝志怪", "唐代傳奇", "清《聊齋誌異》"],
                rows: [
                  ["語言文體", "文言短記", "文言（偶雜詩賦）", "文言（精鍊雅潔）"],
                  ["創作意識", "信實記異、神道設教", "有意為小說、虛構自覺", "孤憤著書、藉鬼狐諷世"],
                  ["敘事結構", "粗陳梗概、情節簡略", "完整曲折、人物立體", "傳奇筆法融合志怪題材"]
                ]
              },
              trapAlert: "切勿將唐傳奇與宋元話本混淆！唐傳奇屬「文言」小說，宋元話本才是「白話」小說的開端；明清則另有「傳奇」一詞指長篇南戲劇本（如《牡丹亭》），須依語境區分。"
            },
            {
              title: "《虯髯客傳》與《勞山道士》道士形象對比",
              compareTable: {
                headers: ["比較維度", "《虯髯客傳》道士", "《勞山道士》道士"],
                rows: [
                  ["角色功能", "望氣辨天命、點醒虯髯客", "施幻術試人心、教訓投機者"],
                  ["性格特質", "洞悉世局、深藏不露", "洞明人性、不動聲色"],
                  ["對主角影響", "促使虯髯客斷念轉赴扶餘", "滿足其欲卻令其自曝其短"]
                ]
              },
              trapAlert: "《勞山道士》中的老道士並非惡意捉弄王生，而是早看出王生「不能作苦」又心存僥倖，才順水推舟以「潔持」設下考驗。"
            }
          ],
          questions: [
            {
              id: "zh-zh2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心觀念",
              stem: "關於中國古典文言小說的發展，下列敘述何者正確？",
              options: [
                { label: "A", text: "唐代傳奇始有自覺的虛構創作意識，標誌古典小說正式成熟" },
                { label: "B", text: "六朝志怪小說篇幅宏大、結構嚴密，多採白話寫作以利說書" },
                { label: "C", text: "清代《聊齋誌異》完全摒棄志怪題材，僅描寫真實歷史人物" },
                { label: "D", text: "唐代傳奇與明清戲曲中的「傳奇」皆指同一種散文短篇體裁" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "確認各時期文言小說的核心特徵：六朝志怪簡略、唐傳奇成熟、清代《聊齋》集文言短篇大成。",
                  "檢視各敘述是否符合文學史實。"
                ],
                conceptBasis: "胡應麟言唐人始「作意好奇，假小說以寄筆端」，標誌古典文言小說成熟。",
                optionAnalysis: {
                  A: "正確：唐傳奇擺脫六朝筆記粗陳梗概的紀錄形態，具備完整情節與鮮明人物。",
                  B: "錯誤：六朝志怪多為簡短文言筆記，非白話亦非說書底本。",
                  C: "錯誤：《聊齋誌異》大量描寫狐鬼仙妖，是以傳奇筆法寫志怪。",
                  D: "錯誤：明清「傳奇」多指長篇戲曲劇本（如《長生殿》），與唐代文言短篇小說不同。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心古文",
              stem: "《虯髯客傳》中，紅拂女在楊素府中見李靖「一妹以天人之姿，蘊不世之略」後果斷夜奔，此舉最能凸顯紅拂女何種特質？",
              options: [
                { label: "A", text: "貪慕富貴權勢，急欲攀附名門" },
                { label: "B", text: "慧眼獨具識英雄，且果決敢於主導命運" },
                { label: "C", text: "生性多疑善變，對楊素懷有私怨" },
                { label: "D", text: "畏懼亂世動盪，僅求尋覓安穩庇護" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "回顧紅拂女評價楊素「屍居餘氣，不足畏也」與主動夜訪李靖的舉動。",
                  "歸納其「識人之明」與「行動果敢」的人格特質。"
                ],
                conceptBasis: "紅拂女能穿透權臣表象，辨識落魄布衣李靖的才略，展現非凡眼界與自主意識。",
                optionAnalysis: {
                  A: "錯誤：李靖當時只是布衣平民，並無富貴權勢可攀附。",
                  B: "正確：她看穿楊素腐朽，果斷託付終身於李靖，展現慧眼與膽識。",
                  C: "錯誤：她離去是因看清大勢，並非出於個人私怨或善變。",
                  D: "錯誤：隨布衣亡命天涯充滿風險，絕非貪圖安穩。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《虯髯客傳》節錄（公共領域）",
                meta: "唐・杜光庭",
                blocks: [
                  {
                    label: "原文",
                    body: "文皇到來，不衫不履，裼裘而來，神氣揚揚，貌與常異。虯髯默居末坐，見之心死。飲數杯，招靖曰：「真天子也！」靖以告劉，劉益喜，自負。既出，而虯髯曰：「吾得十八九矣，然須道兄見之。李郎宜與一妹復入京，某日午時，訪我於馬行東酒樓下。」"
                  }
                ]
              },
              stem: "依據選文，關於虯髯客初見李世民後的反應與後續安排，下列解讀何者最恰當？",
              options: [
                { label: "A", text: "見李世民衣冠不整，認為其缺乏帝王威儀而輕視之" },
                { label: "B", text: "因自愧貌寢不敢交談，決定立刻暗中刺殺李世民" },
                { label: "C", text: "一見即震懾於其非凡氣象而心服，仍謹慎邀道士再行確認" },
                { label: "D", text: "不滿劉文靜居功自傲，故藉故邀李靖前往京城避禍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解讀「不衫不履，神氣揚揚」：形容李世民灑脫自然卻自帶王者氣象。",
                  "掌握「見之心死」、「吾得十八九矣，然須道兄見之」：既已心服，仍保持大事業者的審慎。"
                ],
                conceptBasis: "唐傳奇善用細節刻畫人物心理，虯髯客豪放中見沉穩謹慎。",
                optionAnalysis: {
                  A: "錯誤：「不衫不履」反而凸顯李世民不拘小節的自然英氣，虯髯客極為折服。",
                  B: "錯誤：文中毫無刺殺之意，而是嘆服「真天子也」。",
                  C: "正確：「見之心死」顯示其已被震懾，但仍請道士覆核，展現行事周密。",
                  D: "錯誤：邀李靖赴京是為進一步見證天命並託付家產，非為避禍。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《勞山道士》節錄（公共領域）",
                meta: "清・蒲松齡",
                blocks: [
                  {
                    label: "原文",
                    body: "歸，自詡遇仙，堅壁所不能阻。妻不信。王效其作為，去牆數尺，奔而入。頭觸硬壁，驀然而踣。妻扶視之，額上墳起如巨卵焉。妻揶揄之。王慚忿，罵老道士之無良而已。"
                  }
                ]
              },
              stem: "選文中，王生撞壁失敗後「罵老道士之無良而已」，此一結尾細節對塑造王生形象有何作用？",
              options: [
                { label: "A", text: "證明老道士確實心懷惡意，故意傳授假法術害人" },
                { label: "B", text: "顯示王生夫妻感情不睦，妻子藉機羞辱丈夫" },
                { label: "C", text: "表現王生勇於挑戰權威，敢於揭穿神棍騙局" },
                { label: "D", text: "凸顯王生毫無自省能力，把貪巧失潔的過錯推諉他人" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "聯繫前文道士囑咐「歸宜潔持，否則不驗」與王生歸家即「自詡遇仙」的炫耀心態。",
                  "分析王生失敗後不反思自身違戒，反怪罪道士，完成性格諷刺的最後一筆。"
                ],
                conceptBasis: "蒲松齡善以極簡的結尾動作揭露人物深層劣根性。",
                optionAnalysis: {
                  A: "錯誤：在勞山時王生曾親身穿牆成功，足證法術非假，失敗源於自身心術不潔。",
                  B: "錯誤：妻子揶揄是針對其吹牛撞壁的滑稽表現，重點不在夫妻失和。",
                  C: "錯誤：王生罵道士純屬惱羞成怒，並非理性揭弊。",
                  D: "正確：不反求諸己而遷怒師長，將其投機、虛榮又推責的性格刻畫得入木三分。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "寫作手法",
              passage: {
                title: "《虯髯客傳》靈石旅舍場景節錄（公共領域）",
                meta: "唐・杜光庭",
                blocks: [
                  {
                    label: "原文",
                    body: "客曰：「觀李郎之行，貧士也，何以致斯異人？」曰：「靖雖貧，亦有心者焉。他人見問，故不言；兄之問，則不隱耳。」具言其由。曰：「然則將何之？」曰：「將避地太原。」曰：「然，故非君所致也。」"
                  }
                ]
              },
              stem: "關於《虯髯客傳》中「賓主烘托」與「伏筆照應」的寫作手法，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "作者透過直接長篇讚頌李世民的戰功政績，來建立其主角威望" },
                { label: "B", text: "虯髯客以「貧士何以致斯異人」發問，側面烘托紅拂女的非凡氣度" },
                { label: "C", text: "靈石旅舍中虯髯客取仇人心肝共食，暗示其行事果決狠辣的梟雄性格" },
                { label: "D", text: "前文虯髯客預告十年後東南有異事，與篇末扶餘國稱王形成前後呼應" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "核對《虯髯客傳》刻畫李世民的筆法：李世民出場篇幅極短，全靠側面烘托。"
                ],
                conceptBasis: "側面烘托（旁見側出）是《虯髯客傳》最核心的藝術成就。",
                optionAnalysis: {
                  A: "正確（本敘述錯誤）：文中並未長篇羅列李世民戰功，而是以李靖、虯髯客與道士的驚嘆層層側面烘托。",
                  B: "不選（敘述正確）：藉虯髯客之口稱紅拂為「異人」，有效墊高紅拂形象。",
                  C: "不選（敘述正確）：切心肝共食的奇詭細節，具體呈現其恩怨分明的豪俠梟雄氣概。",
                  D: "不選（敘述正確）：預言與篇末「海船千艘、殺主自立」遙相呼應，結構嚴密。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "詞義辨析",
              passage: {
                title: "《勞山道士》剪紙為月場景節錄（公共領域）",
                meta: "清・蒲松齡",
                blocks: [
                  {
                    label: "原文",
                    body: "道士剪紙如鏡，黏壁間。俄頃，月明輝室，光鑑毫芒。諸門人環聽奔走。一客曰：「良宵勝樂，不可不同。」乃於案上取壺酒，分賚諸徒，且囑盡醉。王自思：七八人，壺酒何能遍給？遂各覓盎盂，競飲先釂，惟恐樽盡；而往復挹注，竟不少減。"
                  }
                ]
              },
              stem: "選文中王生「遂各覓盎盂，競飲先釂，惟恐樽盡」的細節，在敘事上具有何種深意？",
              options: [
                { label: "A", text: "讚美王生酒量過人且性情豪爽，深受道士賞識" },
                { label: "B", text: "細膩暴露王生貪婪計較、只見眼前小利的凡俗心態，為後文破戒埋下伏筆" },
                { label: "C", text: "說明勞山物資極度匱乏，門人平日飽受飢渴折磨" },
                { label: "D", text: "暗示道士所施幻術即將失效，酒壺很快就會見底" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "抓住動作詞「競飲先釂」（搶先喝乾）與心理詞「惟恐樽盡」（深怕酒被喝光）。",
                  "連結全篇主題：王生眼裡只有佔便宜與奇巧之術，缺乏修道應有的淡泊清靜。"
                ],
                conceptBasis: "細節白描不僅推動情節，更是預示人物命運的心理伏筆。",
                optionAnalysis: {
                  A: "錯誤：搶先喝乾怕吃虧並非豪爽，而是小家子氣。",
                  B: "正確：此一貪小便宜的微動作，精準預告其後「心不潔持」必致失敗。",
                  C: "錯誤：仙宴奇酒乃道士幻化，重點不在勞山物資多寡。",
                  D: "錯誤：下文「往復挹注，竟不少減」正與王生的狹隘算計形成強烈反差。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・比較閱讀",
              passage: {
                title: "[超綱延伸] 雙文本對讀：小說結尾評議功能",
                meta: "甲：《虯髯客傳》篇末評語｜乙：《勞山道士》異史氏曰（均為公共領域）",
                blocks: [
                  {
                    label: "甲文",
                    body: "乃知真人之興也，非英雄所冀。況非英雄者乎！人臣之謬思亂者，乃螳臂之拒走輪耳。我皇家垂福萬葉，豈虛然哉！"
                  },
                  {
                    label: "乙文",
                    body: "異史氏曰：「聞此事，未有不大笑者；而不知世之為王生者，正復不少。今有嗾夫，喜礭而畏勞，挾術以干世，一旦失其所憑，未有不額墳如卵者也。」"
                  }
                ]
              },
              stem: "[超綱延伸] 比較甲、乙兩段篇末評議的寫作立場與修辭策略，下列分析何者最精準？",
              options: [
                { label: "A", text: "兩者皆採完全客觀中立的史家語氣，未流露作者個人價值判斷" },
                { label: "B", text: "甲文藉歷史典故諷刺唐朝皇室無能；乙文則歌頌民間術士的法力高強" },
                { label: "C", text: "甲文以「螳臂拒輪」強化天命正統的政治勸誡；乙文藉「額墳如卵」將個人笑劇轉化為世態諷諭" },
                { label: "D", text: "甲文著重批判個人虛榮心態；乙文著重維護朝廷的統治合法性" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析甲文：「真人之興非英雄所冀」、「人臣之謬思亂者，乃螳臂之拒走輪」明顯指向政治秩序與天命論。",
                  "分析乙文：從「大笑」轉折到「世之為王生者正復不少」，把穿牆撞頭類比成社會上的投機者。"
                ],
                conceptBasis: "古典文言小說常繼承史傳「論贊」體例，藉篇末議論收束並昇華主題。",
                optionAnalysis: {
                  A: "錯誤：兩段皆有極強的主觀價值立場（一為政治勸誡，一為世情批判）。",
                  B: "錯誤：甲文頌揚唐室受命非諷刺；乙文意在諷刺投機者非歌頌法力。",
                  C: "正確：精準對應甲文的政治天命勸誡與乙文的社會諷刺轉化。",
                  D: "錯誤：將甲、乙兩文的批判重心完全顛倒。"
                }
              }
            },
            {
              id: "zh-zh2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・敘事學",
              stem: "[超綱延伸] 若從現代敘事學角度審視《虯髯客傳》與《勞山道士》的「人物成長弧線」，下列評論何者最具說服力？",
              options: [
                { label: "A", text: "兩篇主角最終皆歷經徹底的道德覺醒，成為完美無瑕的聖賢" },
                { label: "B", text: "虯髯客因無法稱帝而陷入終身悲劇，王生則在撞壁後痛改前非重新修道" },
                { label: "C", text: "兩篇皆採第一人稱限制視角，使讀者無法窺見配角的內心活動" },
                { label: "D", text: "虯髯客完成「認清大勢—轉向開拓」的動態轉折；王生則停滯於「貪巧不悟」的扁平諷刺原型" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "比較虯髯客的轉折：起初懷抱逐鹿中原之志，見李世民後果斷調整方向、贈產扶餘稱王，呈現動態調整。",
                  "比較王生的狀態：從頭到尾畏苦貪巧，撞壁後仍只怪道士，刻意維持「不悟」以最大化喜劇諷刺效果。"
                ],
                conceptBasis: "敘事學中，動態圓形人物常服務於英雄史詩感，而固定不悟的扁平原型則是諷刺喜劇的常見手法。",
                optionAnalysis: {
                  A: "錯誤：王生並未覺醒，虯髯客亦非道德聖賢而是識時務的豪傑。",
                  B: "錯誤：虯髯客在扶餘稱王並無悲劇收場；王生結尾罵道士，毫無重新修道之意。",
                  C: "錯誤：兩篇皆採第三人稱全知敘事視角。",
                  D: "正確：準確區分兩篇人物弧線的差異與各自服務的美學目的。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二上 Ch2：明清抒情小品與日常美學
           ================================================================ */
        {
          id: "zh2-1-u2",
          gradeId: "zh2",
          gradeLabel: "高二",
          semesterId: "zh2-1",
          semesterLabel: "二上",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch2",
          title: "明清抒情小品與日常美學",
          subtitle: "《項脊軒志》、《晚遊六橋待月記》與空間記憶、細節白描、晚明審美",
          examTags: ["唐宋派", "公安派", "細節白描", "空間敘事", "性靈說"],
          summary: "對讀歸有光《項脊軒志》的家庭日常白描與袁宏道《晚遊六橋待月記》的晚明性靈審美，體會明代散文如何由微觀空間與獨特視角開拓抒情深度。",
          lessons: {
            basic: {
              focus: "認識明代「唐宋派」與「公安派」的散文主張，掌握《項脊軒志》的空間情感線索與《晚遊六橋待月記》的月景審美。",
              keyPoints: [
                {
                  heading: "《項脊軒志》：一室之內的悲喜記憶",
                  content: "歸有光以百年老屋「項脊軒」為情感座標，前段寫修葺前狹小漏雨與修葺後幽雅讀書之「多可喜」；後段轉入家族分產、追憶亡母與祖母的「多可悲」；多年後補記亡妻與庭中手植枇杷樹，全篇無一「哀」字呼號，卻以日常瑣事與物是人非道盡深沉骨肉之痛。",
                  formula: "修軒可喜（靜雅讀書）→ 家庭變故可悲（分產・憶母・憶祖母）→ 補記悼妻（枇杷樹）",
                  svgCaption: "《項脊軒志》以建築空間串聯時間記憶的雙軸結構",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="項脊軒志空間與情感結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《項脊軒志》空間座標與情感軸線</text>
  <rect x="176" y="48" width="128" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="75" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">中心空間：項脊軒</text>
  <line x1="208" y1="92" x2="100" y2="122" stroke="#64748b" stroke-width="1.5"/>
  <line x1="240" y1="92" x2="240" y2="122" stroke="#64748b" stroke-width="1.5"/>
  <line x1="272" y1="92" x2="380" y2="122" stroke="#64748b" stroke-width="1.5"/>
  <rect x="24" y="122" width="136" height="82" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="92" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">多可喜（修軒）</text>
  <text x="92" y="164" text-anchor="middle" font-size="11" fill="#334155">蘭桂竹木・明月半牆</text>
  <text x="92" y="184" text-anchor="middle" font-size="11" fill="#334155">偃仰嘯歌・小鳥親人</text>
  <rect x="172" y="122" width="136" height="82" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">多可悲（家族）</text>
  <text x="240" y="164" text-anchor="middle" font-size="11" fill="#334155">諸父異爨・雞棲於廳</text>
  <text x="240" y="184" text-anchor="middle" font-size="11" fill="#334155">老嫗憶母・祖母持笏</text>
  <rect x="320" y="122" width="136" height="82" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="388" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">補記（悼亡妻）</text>
  <text x="388" y="164" text-anchor="middle" font-size="11" fill="#334155">憑几學書・問古事</text>
  <text x="388" y="184" text-anchor="middle" font-size="11" fill="#334155">庭中枇杷・亭亭如蓋</text>
  <g class="svg-anno">
    <text x="240" y="234" text-anchor="middle" font-size="11" fill="#0f172a">藝術特色：以「不動之屋」承載「流逝之人」，寓深悲於平淡白描</text>
  </g>
</svg>`
                },
                {
                  heading: "《晚遊六橋待月記》：獨抒性靈的月景美學",
                  content: "袁宏道為明代「公安派」領袖，反對前後七子「文必秦漢、詩必盛唐」的擬古風氣，主張「獨抒性靈，不拘格套」。《晚遊六橋待月記》寫西湖春景，偏不隨俗在白日與歌吹遊人爭看桃花，獨愛「夕嵐始收，明月未上」的月景清幽，展現文人遺世獨立的審美眼光。",
                  formula: "總寫西湖之盛（桃花如雲）→ 轉寫月景之妙（清幽獨賞）→ 結歸真趣（唯山僧與遊客知）",
                  svgCaption: "《晚遊六橋待月記》俗賞與雅賞審美對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="晚遊六橋待月記審美對照圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《晚遊六橋待月記》審美視角對照</text>
  <rect x="28" y="54" width="198" height="130" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="127" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#c2410c">常人俗賞（午未之間）</text>
  <text x="127" y="102" text-anchor="middle" font-size="11" fill="#334155">時間：日中喧鬧之際</text>
  <text x="127" y="122" text-anchor="middle" font-size="11" fill="#334155">景物：歌吹為風、粉汗為雨</text>
  <text x="127" y="142" text-anchor="middle" font-size="11" fill="#334155">心境：追逐熱鬧、未識真味</text>
  <text x="127" y="162" text-anchor="middle" font-size="11" fill="#9a3412">評語：其實湖光染翠之工</text>
  <rect x="254" y="54" width="198" height="130" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="353" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">作者雅賞（朝煙夕嵐）</text>
  <text x="353" y="102" text-anchor="middle" font-size="11" fill="#334155">時間：夕陽既下、待月之際</text>
  <text x="353" y="122" text-anchor="middle" font-size="11" fill="#334155">景物：花態柳情、山容水意</text>
  <text x="353" y="142" text-anchor="middle" font-size="11" fill="#334155">心境：清幽自在、獨契自然</text>
  <text x="353" y="162" text-anchor="middle" font-size="11" fill="#075985">知音：唯此中人與山僧知</text>
  <g class="svg-anno">
    <rect x="28" y="200" width="424" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#0f172a">公安派核心：以真實個體感受取代刻板格套，於人棄我取間見真趣</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "《項脊軒志》最後補記「庭有枇杷樹，吾妻死之年所手植也，今已亭亭如蓋矣」，為何能產生強烈的抒情餘韻？"
            },
            standard: {
              focus: "精析歸有光「細節白描與聽覺記憶」的抒情技法，並比較唐宋派與公安派在明代文壇反擬古運動中的異同。",
              keyPoints: [
                {
                  heading: "《項脊軒志》的細節白描與物件象徵",
                  content: "歸有光擅長以極具生活感的物件與動作承載深情：如老嫗轉述亡母「以指叩門扉曰：『兒寒乎？欲食乎？』」的溫柔細節；祖母臨行「以手闔門，自語曰：『吾家讀書久不效，兒之成，則可待乎！』」與贈「象笏」的殷切期許；以及最後「亭亭如蓋」的枇杷樹，將無形的思念具象為可見的年輪成長。",
                  formula: "微小物象（叩門・象笏・枇杷樹）＋ 節制筆觸（不直抒悲痛）＝ 言有盡而意無窮",
                  svgCaption: "《項脊軒志》三大關鍵物象與情感寄託對應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="項脊軒志物象象徵圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《項脊軒志》細節白描與情感載體</text>
  <rect x="22" y="54" width="136" height="126" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <text x="90" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">亡母：以指叩門</text>
  <text x="90" y="102" text-anchor="middle" font-size="11" fill="#334155">「兒寒乎？欲食乎？」</text>
  <text x="90" y="122" text-anchor="middle" font-size="11" fill="#475569">藉老嫗轉述聽覺</text>
  <text x="90" y="142" text-anchor="middle" font-size="11" fill="#475569">重現慈母溫煦身影</text>
  <text x="90" y="164" text-anchor="middle" font-size="10" fill="#991b1b">→ 泣然落淚</text>
  <rect x="172" y="54" width="136" height="126" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="240" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">祖母：以手闔門</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#334155">持「象笏」贈孫</text>
  <text x="240" y="122" text-anchor="middle" font-size="11" fill="#475569">自語期許中興家業</text>
  <text x="240" y="142" text-anchor="middle" font-size="11" fill="#475569">功名未就之深愧</text>
  <text x="240" y="164" text-anchor="middle" font-size="10" fill="#92400e">→ 長號不自禁</text>
  <rect x="322" y="54" width="136" height="126" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="390" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">亡妻：手植枇杷</text>
  <text x="390" y="102" text-anchor="middle" font-size="11" fill="#334155">今已「亭亭如蓋」</text>
  <text x="390" y="122" text-anchor="middle" font-size="11" fill="#475569">以樹長反襯人逝</text>
  <text x="390" y="142" text-anchor="middle" font-size="11" fill="#475569">無字悲泣餘韻最長</text>
  <text x="390" y="164" text-anchor="middle" font-size="10" fill="#065f46">→ 哀而不傷</text>
  <g class="svg-anno">
    <text x="240" y="216" text-anchor="middle" font-size="11" fill="#0f172a">情感遞進：由「泣」至「長號」，終歸於「無聲凝望枇杷樹」的極致沉痛</text>
  </g>
</svg>`
                },
                {
                  heading: "《晚遊六橋待月記》的虛實寫月與誇飾修辭",
                  content: "本篇題為「待月」，全文卻極少正面描寫月輪升空，反而著墨於「花朝節」白日桃花與遊人的喧騰（以「歌吹為風，粉汗為雨，羅紈之盛，多於堤畔之草」誇飾俗世熱鬧），再以夕嵐初散、花態柳情烘托「月景尤不可言」，形成「以虛寫實、以鬧襯靜」的空靈美感。",
                  formula: "誇飾白日喧囂（賓・鬧）→ 反襯月下清幽（主・靜）→ 留白不寫滿月（餘韻）",
                  svgCaption: "《晚遊六橋待月記》以鬧襯靜與虛實寫月技法圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="晚遊六橋待月記寫作技法圖">
  <defs>
    <marker id="zh-zh2-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">「待月」不實寫月：烘托與留白策略</text>
  <rect x="30" y="56" width="174" height="118" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="117" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">正面濃墨（實寫）</text>
  <text x="117" y="102" text-anchor="middle" font-size="11" fill="#334155">・梅花為寒所勒</text>
  <text x="117" y="122" text-anchor="middle" font-size="11" fill="#334155">・歌吹為風・粉汗為雨</text>
  <text x="117" y="142" text-anchor="middle" font-size="11" fill="#334155">・羅紈多於堤畔之草</text>
  <text x="117" y="162" text-anchor="middle" font-size="10" fill="#92400e">（極力鋪張白日之鬧）</text>
  <line x1="204" y1="115" x2="270" y2="115" stroke="#0284c7" stroke-width="2" marker-end="url(#zh-zh2-1-u2-s2-arr)"/>
  <rect x="276" y="56" width="174" height="118" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="363" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">側寫留白（虛寫）</text>
  <text x="363" y="102" text-anchor="middle" font-size="11" fill="#334155">・月景尤不可言</text>
  <text x="363" y="122" text-anchor="middle" font-size="11" fill="#334155">・別是一種趣味</text>
  <text x="363" y="142" text-anchor="middle" font-size="11" fill="#334155">・僅言「待」而不寫滿月</text>
  <text x="363" y="162" text-anchor="middle" font-size="10" fill="#075985">（把想像權交給讀者）</text>
  <g class="svg-anno">
    <text x="237" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">以鬧襯靜</text>
    <text x="240" y="212" text-anchor="middle" font-size="11" fill="#0f172a">題眼解析：「待月」重在期待與獨賞的心境，非僅記錄天文月象</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "《晚遊六橋待月記》中，袁宏道寫「歌吹為風，粉汗為雨」是否代表他熱愛這種熱鬧場景？請說明理由。"
            },
            advanced: {
              focus: "[超綱延伸] 深入剖析明代「反擬古」文學思潮的演變（唐宋派→公安派→竟陵派），並探討晚明小品文與江南消費文化的互動。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 明代文壇反擬古譜系：從師古到師心",
                  content: "明代中葉前後七子高舉「文必秦漢，詩必盛唐」的復古大旗，流於剽竊字句。歸有光等「唐宋派」率先反擊，主張取法唐宋古文八大家之自然法度；至晚明，袁宏道三兄弟（「公安派」）更進一步徹底打破法度束縛，提倡「獨抒性靈，不拘格套」，肯定通俗小說與民歌價值，開啟晚明小品文的黃金時代。",
                  formula: "前後七子（擬古秦漢）⇄ 唐宋派（法度自然）→ 公安派（獨抒性靈）→ 竟陵派（幽深孤峭）",
                  svgCaption: "[超綱延伸] 明代中晚期散文流派反擬古光譜",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="明代散文流派演變圖">
  <defs>
    <marker id="zh-zh2-1-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">明代散文反擬古思潮演進</text>
  <rect x="18" y="62" width="96" height="106" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="66" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">前後七子</text>
  <text x="66" y="110" text-anchor="middle" font-size="10" fill="#475569">文必秦漢</text>
  <text x="66" y="128" text-anchor="middle" font-size="10" fill="#475569">詩必盛唐</text>
  <text x="66" y="148" text-anchor="middle" font-size="10" fill="#64748b">（擬古派）</text>
  <line x1="114" y1="115" x2="132" y2="115" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh2-1-u2-a1-arr)"/>
  <rect x="134" y="62" width="96" height="106" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="182" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">唐宋派</text>
  <text x="182" y="110" text-anchor="middle" font-size="10" fill="#334155">歸有光</text>
  <text x="182" y="128" text-anchor="middle" font-size="10" fill="#334155">法唐宋自然</text>
  <text x="182" y="148" text-anchor="middle" font-size="10" fill="#1e40af">（溫和革新）</text>
  <line x1="230" y1="115" x2="248" y2="115" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh2-1-u2-a1-arr)"/>
  <rect x="250" y="62" width="96" height="106" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="298" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">公安派</text>
  <text x="298" y="110" text-anchor="middle" font-size="10" fill="#334155">袁宏道三袁</text>
  <text x="298" y="128" text-anchor="middle" font-size="10" fill="#334155">獨抒性靈</text>
  <text x="298" y="148" text-anchor="middle" font-size="10" fill="#92400e">（徹底解放）</text>
  <line x1="346" y1="115" x2="364" y2="115" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh2-1-u2-a1-arr)"/>
  <rect x="366" y="62" width="96" height="106" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="414" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">竟陵派</text>
  <text x="414" y="110" text-anchor="middle" font-size="10" fill="#334155">鍾惺・譚元春</text>
  <text x="414" y="128" text-anchor="middle" font-size="10" fill="#334155">幽深孤峭</text>
  <text x="414" y="148" text-anchor="middle" font-size="10" fill="#5b21b6">（救俚俗流弊）</text>
  <g class="svg-anno">
    <text x="240" y="210" text-anchor="middle" font-size="11" fill="#0f172a">文學史趨勢：從外在古典規範，逐步回歸個體真情與日常審美</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 記憶空間理論與《項脊軒志》的補寫結構",
                  content: "《項脊軒志》寫於歸有光十八歲，十餘年後喪妻又作補記。前後兩次書寫形成「複調時間結構」：少年視角中的老屋充滿讀書志氣與家族衰落的敏感；中年補記則化為對亡妻音容與時光不可逆的靜默凝視。從空間詩學來看，項脊軒已非單純建築，而是凝聚三代女性生命記憶的「情感家屋」。",
                  formula: "少年本記（18歲・志氣與哀痛）＋ 中年補記（逾30歲・靜默悼亡）＝ 複調時間厚度",
                  svgCaption: "[超綱延伸] 《項脊軒志》雙時段書寫的記憶疊層圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="項脊軒志雙時段書寫結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《項脊軒志》前後補寫的時間疊層</text>
  <rect x="30" y="54" width="194" height="122" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">前段本記（約18歲）</text>
  <text x="127" y="102" text-anchor="middle" font-size="11" fill="#334155">・修葺老屋、自得其樂</text>
  <text x="127" y="122" text-anchor="middle" font-size="11" fill="#334155">・目睹分家、追憶母與祖母</text>
  <text x="127" y="142" text-anchor="middle" font-size="11" fill="#334155">・語氣帶少年敏銳與自期</text>
  <text x="127" y="162" text-anchor="middle" font-size="10" fill="#1e40af">情感表現：泣、長號</text>
  <rect x="256" y="54" width="194" height="122" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="353" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">後段補記（十餘年後）</text>
  <text x="353" y="102" text-anchor="middle" font-size="11" fill="#334155">・記亡妻來歸與閨房趣事</text>
  <text x="353" y="122" text-anchor="middle" font-size="11" fill="#334155">・軒屋再修而人事全非</text>
  <text x="353" y="142" text-anchor="middle" font-size="11" fill="#334155">・以枇杷樹成長凝結思念</text>
  <text x="353" y="162" text-anchor="middle" font-size="10" fill="#9d174d">情感表現：靜默無語</text>
  <g class="svg-anno">
    <rect x="30" y="194" width="420" height="44" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">空間詩學意涵：透過十餘年後的回望，讓老屋成為時間流逝的見證者</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#475569">三代女性（母、祖母、妻）之記憶共同構築作者的精神歸屬</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "唐宋派與公安派同樣反對前後七子的擬古風氣，兩派在「對待古典法度的態度」上有何根本差異？"
            }
          },
          confusions: [
            {
              title: "明代唐宋派與公安派散文主張對照",
              compareTable: {
                headers: ["比較項目", "唐宋派（歸有光）", "公安派（袁宏道）"],
                rows: [
                  ["取法對象", "唐宋古文八大家（尤重歐陽脩）", "反對擬古，主張時代各有所長"],
                  ["核心理念", "重視章法自然與日常生活真情", "「獨抒性靈，不拘格套」"],
                  ["文字風格", "樸素含蓄、節制深沉", "清新靈動、機趣橫生"]
                ]
              },
              trapAlert: "唐宋派並非「反對一切古人」，而是反對前後七子專摹秦漢的僵化作風，改以平易自然的唐宋古文為典範；公安派則更徹底地走向抒發當下個體性靈。"
            },
            {
              title: "《項脊軒志》古今詞義與特殊稱謂辨析",
              compareTable: {
                headers: ["原文詞彙", "文中正確釋義", "常見誤解陷阱"],
                rows: [
                  ["先妣 / 先大母", "已故母親 / 已故祖母", "誤把「先大母」當成伯母或曾祖母"],
                  ["束髮", "男子成童（約15歲）束髮讀書", "誤認為女子及笄或老年白髮"],
                  ["歸寧", "已婚女子回娘家省親", "誤認為出嫁至夫家（出嫁稱「來歸」）"]
                ]
              },
              trapAlert: "文中「吾妻來歸」指妻子嫁入歸家，「時至軒中」後文「吾妻歸寧」才是回娘家省親，兩處「歸」字方向完全相反！"
            }
          ],
          questions: [
            {
              id: "zh-zh2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文學流派",
              stem: "明代晚期的「公安派」在散文創作上提出的核心主張為何？",
              options: [
                { label: "A", text: "獨抒性靈，不拘格套，強調真情實感與時代特色" },
                { label: "B", text: "文必秦漢，詩必盛唐，力主字句嚴格模擬古人" },
                { label: "C", text: "載道明經，排斥一切山水遊記與日常小品" },
                { label: "D", text: "專尚駢驪對仗，追求辭藻華麗與典故繁密" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "確認公安派代表人物為袁宗道、袁宏道、袁中道三兄弟。",
                  "配對其標誌性口號「獨抒性靈，不拘格套」。"
                ],
                conceptBasis: "公安派反對前後七子擬古，主張文學應隨時代演變並忠實表達個人性情。",
                optionAnalysis: {
                  A: "正確：此為袁宏道〈敘小修詩〉中提出的公安派核心文學觀。",
                  B: "錯誤：這是前後七子復古派的主張，正是公安派批判的對象。",
                  C: "錯誤：公安派熱愛山水小品與日常情趣，並不排斥非載道之文。",
                  D: "錯誤：公安派崇尚清新流暢的散行白描，反對堆砌駢麗。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "詞義辨析",
              stem: "《項脊軒志》中「吾妻來歸，時至軒中，從余問古事」與「後五年，吾妻來歸」的「來歸」，以及後文「吾妻歸寧」的「歸寧」，其意義分別為何？",
              options: [
                { label: "A", text: "兩者皆指妻子回娘家省親" },
                { label: "B", text: "「來歸」指女子出嫁至夫家；「歸寧」指已婚女子回娘家省親" },
                { label: "C", text: "「來歸」指妻子從外地經商返家；「歸寧」指搬遷至新居" },
                { label: "D", text: "「來歸」指回娘家省親；「歸寧」指女子出嫁至夫家" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "古代禮俗稱女子出嫁為「歸」或「于歸」，夫家視角稱「來歸」。",
                  "已婚女子回父母家問安稱為「歸寧」。"
                ],
                conceptBasis: "古漢語禮俗稱謂須依說話者視角精準區分方向。",
                optionAnalysis: {
                  A: "錯誤：忽略「來歸」是夫家視角指迎娶入門。",
                  B: "正確：準確區分出嫁（來歸）與回娘家省親（歸寧）。",
                  C: "錯誤：與古代婚嫁禮俗無關。",
                  D: "錯誤：將兩詞釋義完全顛倒。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《項脊軒志》節錄（公共領域）",
                meta: "明・歸有光",
                blocks: [
                  {
                    label: "原文",
                    body: "三五之夜，明月半牆，桂影斑駁，風移影動，珊珊可愛。然余居於此，多可喜，亦多可悲。先是，庭中通南北為一。迨諸父異爨，內外多置小門，牆往往而是。東犬西吠，客踰庖而宴，雞棲於廳。庭中始為籬，已為牆，凡再變矣。"
                  }
                ]
              },
              stem: "選文中，作者以「庭中始為籬，已為牆，凡再變矣」承接前文，此句在全篇結構與情感上發揮了何種作用？",
              options: [
                { label: "A", text: "記錄歸家經濟富裕後不斷擴建豪宅的榮景" },
                { label: "B", text: "單純說明建築材料由竹籬升級為磚牆的工藝進步" },
                { label: "C", text: "以空間由通而隔的具象變化，折射大家族分崩離析的親情疏離" },
                { label: "D", text: "藉庭院改建表達作者對田園隱居生活的熱烈嚮往" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對比空間變化：「通南北為一」→「始為籬」→「已為牆」，隔閡步步加深。",
                  "連結「諸父異爨」（叔伯分家）與「東犬西吠、雞棲於廳」的雜亂景象，體會家族衰微之悲。"
                ],
                conceptBasis: "歸有光擅長以建築空間的物理分隔，暗喻人倫親情的疏離斷裂。",
                optionAnalysis: {
                  A: "錯誤：分灶築牆是家族分裂衰敗的象徵，非富裕擴建。",
                  B: "錯誤：重點在人情由疏漸絕的象徵，非建築工藝。",
                  C: "正確：從「通」到「籬」再到「牆」，精準視覺化親情的漸行漸遠。",
                  D: "錯誤：字裡行間流露的是無奈與悲涼，非隱居嚮往。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《晚遊六橋待月記》節錄（公共領域）",
                meta: "明・袁宏道",
                blocks: [
                  {
                    label: "原文",
                    body: "西湖最盛，為春為月。一日之盛，為朝煙，為夕嵐。今歲春雪甚盛，梅花為寒所勒，與杏桃相次開發，尤為奇觀。石簣數為余言：「傅金吾園中梅，張功甫玉照堂故物也，急往觀之。」余時為桃花所戀，竟不忍去湖上。"
                  }
                ]
              },
              stem: "依據選文，袁宏道面對友人石簣多次催促去觀賞名園古梅，卻「竟不忍去湖上」，此舉最能體現何種審美態度？",
              options: [
                { label: "A", text: "對名園古蹟懷有偏見，認為人工園林毫無觀賞價值" },
                { label: "B", text: "因路途遙遠且春雪未融，不願舟車勞頓而婉拒" },
                { label: "C", text: "與友人石簣意見不合，刻意違背其建議以示清高" },
                { label: "D", text: "不盲從名勝古蹟的權威光環，忠於當下眼前最真切的審美悸動" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "石簣推薦的是有歷史名氣的「張功甫玉照堂故物」，屬於文化名勝光環。",
                  "袁宏道卻因「為桃花所戀」留在湖上，忠實跟隨內心的真感受，呼應「獨抒性靈」。"
                ],
                conceptBasis: "晚明文人旅遊美學重視個人直覺的「真趣」，而非按圖索驥的打卡式名勝朝聖。",
                optionAnalysis: {
                  A: "錯誤：他並非貶低園林，只是當下被湖畔桃花深深吸引。",
                  B: "錯誤：文中未提及路途艱難，主因是「為桃花所戀」。",
                  C: "錯誤：石簣（陶望齡）是袁宏道摯友，此處僅呈現率真性情。",
                  D: "正確：不為古物名聲所動，純粹依循當下審美直覺，展現性靈本色。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "寫作手法",
              passage: {
                title: "《晚遊六橋待月記》結尾節錄（公共領域）",
                meta: "明・袁宏道",
                blocks: [
                  {
                    label: "原文",
                    body: "然杭人遊湖，止午、未、申三時。其實湖光染翠之工，山嵐設色之妙，皆在朝日始出，夕舂未下，始極其濃媚。月景尤不可言，花態柳情，山容水意，別是一種趣味。此樂留與山僧遊客受用，安可為俗士道哉！"
                  }
                ]
              },
              stem: "關於選文的寫作技巧與修辭運用，下列敘述何者正確？",
              options: [
                { label: "A", text: "「花態柳情，山容水意」採擬人化筆法，賦予西湖月景靈動的生命情韻" },
                { label: "B", text: "「止午、未、申三時」指杭州人只在清晨與深夜遊湖，故與作者趣味相投" },
                { label: "C", text: "「安可為俗士道哉」是語氣平和的設問句，意在邀請杭州市民共賞月色" },
                { label: "D", text: "本段以極為繁複的排比詳盡描摹滿月升空的每個階段，毫無留白" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨析「態、情、容、意」皆為人物神態情感，移用於花柳山水即為轉化（擬人）。",
                  "核對時辰：午、未、申為上午 11 時至下午 5 時（日中至傍晚前），正與朝煙夕嵐相對。"
                ],
                conceptBasis: "袁宏道小品文善用簡鍊的擬人與對偶，寫出景物的神韻與趣味。",
                optionAnalysis: {
                  A: "正確：將花柳山水賦予人的神態情意，生動傳神。",
                  B: "錯誤：午未申是白天正午至午後，與作者偏好的朝暮月景正好相反。",
                  C: "錯誤：「安可……哉」是激問（反詰），表達不屑向俗人言說的孤高自得。",
                  D: "錯誤：作者刻意以「尤不可言」、「別是一種趣味」留白，並未實寫滿月。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨篇比較",
              stem: "比較歸有光《項脊軒志》與袁宏道《晚遊六橋待月記》的藝術風格，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "兩篇皆打破繁複堆砌的擬古文風，展現明代散文貼近真實感受的轉向" },
                { label: "B", text: "兩篇皆大量援引先秦兩漢典故與宏大政治議論，以彰顯載道精神" },
                { label: "C", text: "《項脊軒志》以家族日常瑣事見沉痛深情；《晚遊六橋待月記》以西湖賞月見清雅性靈" },
                { label: "D", text: "兩篇皆善於留白：《項脊軒志》止於枇杷樹之景，《晚遊六橋待月記》不實寫月光" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "核對兩篇散文的題材與語言：兩者皆遠離廟堂政治議論，著眼於生活空間與自然審美。"
                ],
                conceptBasis: "明代中晚期散文由宏大敘事轉向微觀日常與個體性情。",
                optionAnalysis: {
                  A: "不選（敘述正確）：兩篇分別代表唐宋派與公安派的反擬古實踐。",
                  B: "正確（本敘述錯誤）：兩篇皆無宏大政治議論，更不以堆砌先秦典故載道為務。",
                  C: "不選（敘述正確）：精準概括兩篇的題材與美學基調。",
                  D: "不選（敘述正確）：兩篇結尾皆善用餘韻留白，耐人尋味。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・文學史觀",
              passage: {
                title: "[超綱延伸] 袁宏道〈敘小修詩〉節錄（公共領域）",
                meta: "明・袁宏道",
                blocks: [
                  {
                    label: "原文",
                    body: "蓋詩文至近代而卑極矣，文則必欲準於秦漢，詩則必欲準於盛唐，剿襲模擬，影響步趨，見人有一語不相肖者，則共指以為野狐外道。曾不知文準秦漢矣，秦漢人曷嘗字字學六經歟？詩準盛唐矣，盛唐人曷嘗字字學漢魏歟？"
                  }
                ]
              },
              stem: "[超綱延伸] 選文中，袁宏道如何運用論辯邏輯反駁當時文壇的復古主張？",
              options: [
                { label: "A", text: "主張秦漢散文與盛唐詩歌本身藝術價值低落，根本不值得閱讀" },
                { label: "B", text: "引用朝廷科舉功令，要求官府明令禁止士人模仿古文" },
                { label: "C", text: "以「歸謬反詰」指出秦漢與盛唐之偉大正在於不盲從前代，藉此瓦解擬古派的立論根基" },
                { label: "D", text: "主張文學應該完全放棄書面文字，全面改採口語歌謠創作" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析反問句：「秦漢人曷嘗字字學六經歟？盛唐人曷嘗字字學漢魏歟？」",
                  "歸納其邏輯：既然你們尊崇的秦漢盛唐本身都不盲目抄襲前人，那麼今日一味模仿秦漢盛唐反而違背了秦漢盛唐的創作精神。"
                ],
                conceptBasis: "「以子之矛，攻子之盾」的歸謬反詰法，是公安派打破擬古迷思的銳利武器。",
                optionAnalysis: {
                  A: "錯誤：袁宏道並未否定秦漢盛唐本身的成就，而是反對後人的盲目「剿襲模擬」。",
                  B: "錯誤：文中完全未提及科舉或官方禁令。",
                  C: "正確：從復古派所崇拜的典範本身切入反詰，論證極具說服力。",
                  D: "錯誤：公安派肯定民歌價值，但並未主張放棄書面詩文。"
                }
              }
            },
            {
              id: "zh-zh2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・文本細讀",
              stem: "[超綱延伸] 學者指出《項脊軒志》呈現「以小空間映照大歷史／家族興衰」的敘事策略。下列哪一組文本線索最能支持此一觀點？",
              options: [
                { label: "A", text: "修葺前「室僅方丈」的簡陋，與修葺後「冥然兀坐」的清靜" },
                { label: "B", text: "借書滿架與小鳥時來啄食，展現文人與自然的和諧關係" },
                { label: "C", text: "軒名取自遠祖歸道隆曾居項脊涇，與前文寫四鄰犬吠無關" },
                { label: "D", text: "從老屋承載歸氏百年家史、祖母持先朝象笏寄望科舉振業，到諸父異爨見證世族中落" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "鎖定題幹關鍵詞：「小空間」與「家族興衰／大歷史」的連結。",
                  "檢視各線索：唯有「百年老屋＋象笏（仕宦家族記憶）＋諸父異爨（家族中落）」直接串起個人書齋與家族史。"
                ],
                conceptBasis: "歸有光以「象笏」連結明代太常公的仕宦榮光，對照眼下破落分家，使一室小記具備家族史的厚重感。",
                optionAnalysis: {
                  A: "錯誤：此僅呈現空間修繕前後的居住環境對比，未涉家族興衰史。",
                  B: "錯誤：此為個人讀書自適的情趣，與家族興衰關聯較弱。",
                  C: "錯誤：軒名本身即暗含宗族淵源，且未完整涵蓋家族興衰脈絡。",
                  D: "正確：將方丈書齋與百年世族榮辱、科舉仕宦期許緊密扣合。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二上 Ch3：臺灣古典文學與族群土地書寫
           ================================================================ */
        {
          id: "zh2-1-u3",
          gradeId: "zh2",
          gradeLabel: "高二",
          semesterId: "zh2-1",
          semesterLabel: "二上",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch3",
          title: "臺灣古典文學與族群土地書寫",
          subtitle: "《勸和論》、《鹿港乘桴記》、《畫菊自序》與清代臺灣的族群、商港與女性書寫",
          examTags: ["分類械鬥", "臺灣古典散文", "鹿港繁華興衰", "女性自覺", "在地視角"],
          summary: "從鄭用錫《勸和論》弭平族群械鬥的在地關懷、洪棄生《鹿港乘桴記》見證商港滄桑的時代悲歌，到張李德和《畫菊自序》的現代轉型期女性自主，認識臺灣古典文學的本土意識與人文關懷。",
          lessons: {
            basic: {
              focus: "掌握《勸和論》、《鹿港乘桴記》、《畫菊自序》三篇臺灣古典名作的歷史背景、核心論旨與作者生命經驗。",
              keyPoints: [
                {
                  heading: "《勸和論》：族群分類械鬥與「同居臺灣」意識",
                  content: "清咸豐三年（1853年）北臺灣爆發嚴重的閩粵、漳泉分類械鬥。臺灣首位進士（「開臺黃甲」）鄭用錫挺身撰寫《勸和論》，以「同為一府之人，同為一縣之人」破除祖籍畛域，從「天理、國法、人情」三層面曉以利害，呼籲由「分類」走向「融合」，展現強烈的臺灣在地認同。",
                  formula: "痛陳械鬥慘禍（起）→ 辨明分類之謬（承）→ 倡議同舟共濟（轉）→ 歸結和睦生機（合）",
                  svgCaption: "鄭用錫《勸和論》化解族群對立的論證層次圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勸和論論證層次圖">
  <defs>
    <marker id="zh-zh2-1-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《勸和論》破除分類械鬥的三重論證</text>
  <rect x="24" y="56" width="128" height="114" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="88" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">打破原鄉畛域</text>
  <text x="88" y="102" text-anchor="middle" font-size="11" fill="#334155">閩粵・漳泉之分</text>
  <text x="88" y="122" text-anchor="middle" font-size="11" fill="#334155">皆為渡海拓墾之民</text>
  <text x="88" y="142" text-anchor="middle" font-size="11" fill="#334155">同居臺灣休戚與共</text>
  <line x1="152" y1="113" x2="174" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#zh-zh2-1-u3-b1-arr)"/>
  <rect x="176" y="56" width="128" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">釐清真正界線</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#334155">不當分閩粵漳泉</text>
  <text x="240" y="122" text-anchor="middle" font-size="11" fill="#334155">只當分「匪與良」</text>
  <text x="240" y="142" text-anchor="middle" font-size="11" fill="#334155">以是非代血緣偏見</text>
  <line x1="304" y1="113" x2="326" y2="113" stroke="#0f766e" stroke-width="2" marker-end="url(#zh-zh2-1-u3-b1-arr)"/>
  <rect x="328" y="56" width="128" height="114" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
  <text x="392" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">重建在地認同</text>
  <text x="392" y="102" text-anchor="middle" font-size="11" fill="#334155">同為一府一縣之人</text>
  <text x="392" y="122" text-anchor="middle" font-size="11" fill="#334155">化干戈為玉帛</text>
  <text x="392" y="142" text-anchor="middle" font-size="11" fill="#334155">共存共榮・本土化</text>
  <g class="svg-anno">
    <text x="240" y="212" text-anchor="middle" font-size="11" fill="#0f172a">歷史意義：從「唐山原鄉分類」轉向「臺灣共同體」的重要思想里程碑</text>
  </g>
</svg>`
                },
                {
                  heading: "《鹿港乘桴記》與《畫菊自序》的雙重視野",
                  content: "洪棄生（日治初期遺民文人）《鹿港乘桴記》描寫乘竹筏出遊鹿港，對照昔日「一府二鹿三艋舺」的千帆雲集與眼下泥沙淤積、政權易手的蕭條，抒發滄海桑田與故國之悲；張李德和《畫菊自序》則呈現日治時期臺灣才女兼顧家庭與藝術創作、不甘受傳統閨閣束縛的生命自覺，並以霜菊自況高潔堅韌。",
                  formula: "洪棄生（商港興衰・遺民悲懷）｜ 張李德和（畫菊明志・女性主體）",
                  svgCaption: "《鹿港乘桴記》與《畫菊自序》主題與時代視角對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鹿港乘桴記與畫菊自序對照圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">清末日治臺灣古典散文雙重視角</text>
  <rect x="26" y="54" width="200" height="134" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="126" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">《鹿港乘桴記》洪棄生</text>
  <text x="126" y="102" text-anchor="middle" font-size="11" fill="#334155">空間：鹿港河口與海天</text>
  <text x="126" y="122" text-anchor="middle" font-size="11" fill="#334155">今昔：繁華商港→淤塞荒涼</text>
  <text x="126" y="142" text-anchor="middle" font-size="11" fill="#334155">情感：滄桑之感・遺民哀痛</text>
  <text x="126" y="162" text-anchor="middle" font-size="10" fill="#075985">典故：「乘桴浮於海」</text>
  <rect x="254" y="54" width="200" height="134" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="354" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">《畫菊自序》張李德和</text>
  <text x="354" y="102" text-anchor="middle" font-size="11" fill="#334155">身分：嘉義琳瑯山閣女主人</text>
  <text x="354" y="122" text-anchor="middle" font-size="11" fill="#334155">衝突：家務瑣事 vs. 繪畫志趣</text>
  <text x="354" y="142" text-anchor="middle" font-size="11" fill="#334155">情感：突破禮教・自信自立</text>
  <text x="354" y="162" text-anchor="middle" font-size="10" fill="#92400e">象徵：凌霜傲雪之菊格</text>
  <g class="svg-anno">
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#0f172a">共通價值：皆以古典文言承載臺灣土地變遷與真實自我認同</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "鄭用錫在《勸和論》中認為社會上真正應該區分的界線是什麼，而非祖籍分類？"
            },
            standard: {
              focus: "分析《勸和論》的譬喻說理、《鹿港乘桴記》的今昔對比與典故化用，以及《畫菊自序》中「家庭責任與藝術自我」的張力。",
              keyPoints: [
                {
                  heading: "《勸和論》的譬喻修辭與層遞說服力",
                  content: "鄭用錫深知面對激憤的械鬥群眾，空談大道理難以奏效，遂以切身利害與生動譬喻層層推進：以「水之有源、木之有本」喻同根同源；以「同室操戈、自相魚肉」痛陳兩敗俱傷；更反覆運用層遞與對比，將「仇讎」轉化為「親朋鄰里」，兼顧道德感召與現實利益分析。",
                  formula: "切身利害（家破人亡）＋ 譬喻形象（同室操戈・水木本源）＋ 倫理呼籲 ＝ 說服力",
                  svgCaption: "《勸和論》情理兼備的修辭說服架構",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勸和論修辭說服架構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《勸和論》說服策略與修辭層次</text>
  <rect x="30" y="54" width="420" height="44" rx="6" fill="#fee2e2" stroke="#ef4444"/>
  <text x="240" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">一、訴諸現實痛感：直陳焚掠殺戮、田園荒蕪的慘烈後果</text>
  <rect x="30" y="108" width="420" height="44" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="240" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">二、訴諸邏輯辨析：分「匪與良」不應分「氣類籍貫」</text>
  <rect x="30" y="162" width="420" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">三、訴諸共同情感：同居臺灣如一家，相忍為和乃長久之計</text>
  <g class="svg-anno">
    <text x="240" y="236" text-anchor="middle" font-size="11" fill="#0f172a">文體風格：駢散兼行、排比鏗鏘，具公開宣講與廣傳鄉里的實用機能</text>
  </g>
</svg>`
                },
                {
                  heading: "《鹿港乘桴記》的地理變遷與「乘桴」雙關意蘊",
                  content: "篇名「乘桴」表面指乘竹筏遊鹿港溪海，實則暗用《論語》孔子「道不行，乘桴浮於海」之典故。洪棄生目睹鹿港因大水沖沙淤塞、鐵路改道與日本殖民統治而迅速沒落，將自然環境的「海陸滄桑」與政治易代的「遺民失落」緊密交織，使一篇遊記昇華為時代輓歌。",
                  formula: "表層：乘竹筏遊鹿港（寫實地景）＋ 深層：道不行乘桴浮海（遺民寄託）",
                  svgCaption: "《鹿港乘桴記》地理變遷與文化典故雙層意涵",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鹿港乘桴記雙層意涵圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《鹿港乘桴記》今昔對比與典故雙關</text>
  <rect x="26" y="54" width="200" height="126" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="126" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">昔日鹿港（追憶）</text>
  <text x="126" y="102" text-anchor="middle" font-size="11" fill="#334155">・帆檣林立・商賈雲集</text>
  <text x="126" y="122" text-anchor="middle" font-size="11" fill="#334155">・中臺灣貿易重鎮</text>
  <text x="126" y="142" text-anchor="middle" font-size="11" fill="#334155">・文風鼎盛・衣冠齊整</text>
  <text x="126" y="162" text-anchor="middle" font-size="10" fill="#92400e">（盛極一時的港口記憶）</text>
  <rect x="254" y="54" width="200" height="126" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="354" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">今日鹿港（目睹）</text>
  <text x="354" y="102" text-anchor="middle" font-size="11" fill="#334155">・沙泥淤淺・大船難入</text>
  <text x="354" y="122" text-anchor="middle" font-size="11" fill="#334155">・僅容竹筏淺水行舟</text>
  <text x="354" y="142" text-anchor="middle" font-size="11" fill="#334155">・改朝換代・遺民失語</text>
  <text x="354" y="162" text-anchor="middle" font-size="10" fill="#475569">（自然與歷史雙重滄桑）</text>
  <g class="svg-anno">
    <rect x="26" y="196" width="428" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">典故暗扣：化用孔子「乘桴浮於海」，寄寓亂世孤高與無奈悲憤</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "《鹿港乘桴記》篇名中的「乘桴」具有哪兩層意涵？"
            },
            advanced: {
              focus: "[超綱延伸] 探討臺灣古典文學從「宦遊／寓賢書寫」轉向「本土土著化書寫」的典範轉移，並分析《畫菊自序》在臺灣女性文學史的定位。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 臺灣古典文學的「本土化」轉向",
                  content: "清初來臺文人（如郁永河《裨海紀遊》）多抱持「過客／宦遊」視角，將臺灣視為異域蠻荒；至道光、咸豐以後，土生土長的科舉士紳（如鄭用錫、陳維英）崛起，開始以「斯土斯民」的主體立場書寫地方史事與社會危機；日治時期洪棄生、連橫更進一步以古典漢文維繫文化記憶，完成從「他者凝視」到「在地主體」的關鍵轉向。",
                  formula: "清初宦遊（他者・奇異化）→ 清中葉在地士紳（主體・鄉土關懷）→ 日治漢文人（文化保存・歷史見證）",
                  svgCaption: "[超綱延伸] 臺灣古典文學書寫視角三階段演變圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣古典文學本土化演變圖">
  <defs>
    <marker id="zh-zh2-1-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">臺灣古典文學視角轉移光譜</text>
  <rect x="20" y="56" width="128" height="118" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="84" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">清初宦遊時期</text>
  <text x="84" y="102" text-anchor="middle" font-size="11" fill="#475569">郁永河等寓賢</text>
  <text x="84" y="122" text-anchor="middle" font-size="11" fill="#475569">過客・異域獵奇</text>
  <text x="84" y="142" text-anchor="middle" font-size="11" fill="#475569">中原中心視角</text>
  <line x1="148" y1="115" x2="174" y2="115" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh2-1-u3-a1-arr)"/>
  <rect x="176" y="56" width="128" height="118" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="240" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">清中晚期在地化</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#334155">鄭用錫《勸和論》</text>
  <text x="240" y="122" text-anchor="middle" font-size="11" fill="#334155">土生士紳主體</text>
  <text x="240" y="142" text-anchor="middle" font-size="11" fill="#334155">關切族群與鄉土</text>
  <line x1="304" y1="115" x2="330" y2="115" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh2-1-u3-a1-arr)"/>
  <rect x="332" y="56" width="128" height="118" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="396" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">日治漢文轉型期</text>
  <text x="396" y="102" text-anchor="middle" font-size="11" fill="#334155">洪棄生・張李德和</text>
  <text x="396" y="122" text-anchor="middle" font-size="11" fill="#334155">見證政權與現代</text>
  <text x="396" y="142" text-anchor="middle" font-size="11" fill="#334155">拓展女性公共聲量</text>
  <g class="svg-anno">
    <text x="240" y="214" text-anchor="middle" font-size="11" fill="#0f172a">關鍵趨勢：書寫重心由「記錄海外奇聞」轉向「建構臺灣本土歷史意識」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 《畫菊自序》中的女性空間與「溫和突圍」",
                  content: "張李德和身處傳統禮教與現代教育交會的日治臺灣，她在《畫菊自序》中坦承自己須「操持家務、課子奉親」，卻不願因此埋沒才華，遂利用瑣碎餘暇勤練丹青，並以作品入選臺展證明實力。她並非以激烈反叛否定家庭，而是以「兼顧與堅持」的溫和突圍策略，在傳統閨範之外開闢出屬於女性的藝術公共空間。",
                  formula: "傳統責任（中饋家務）＋ 藝術堅持（餘暇畫菊・入選臺展）＝ 現代女性自主雛形",
                  svgCaption: "[超綱延伸] 張李德和《畫菊自序》女性自我實現路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="畫菊自序女性主體圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《畫菊自序》女性空間的溫和突圍</text>
  <circle cx="156" cy="126" r="64" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="1.5"/>
  <text x="132" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">傳統閨閣</text>
  <text x="132" y="134" text-anchor="middle" font-size="11" fill="#334155">家務瑣事</text>
  <text x="132" y="152" text-anchor="middle" font-size="11" fill="#334155">奉親課子</text>
  <circle cx="324" cy="126" r="64" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.5"/>
  <text x="348" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">藝術公領域</text>
  <text x="348" y="134" text-anchor="middle" font-size="11" fill="#334155">勤習畫菊</text>
  <text x="348" y="152" text-anchor="middle" font-size="11" fill="#334155">藝壇揚名</text>
  <rect x="194" y="102" width="92" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">自我主體</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#166534">霜菊傲骨</text>
  <g class="svg-anno">
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#0f172a">文化意義：打破「女子無才便是德」，開創日治臺灣女性詩畫社群典範</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "張李德和在《畫菊自序》中為何以「菊花」作為核心象徵，這與她所處時代的女性處境有何關聯？"
            }
          },
          confusions: [
            {
              title: "清代臺灣三大歷史名作之時代與作者對應",
              compareTable: {
                headers: ["篇名", "作者與時代", "核心關懷"],
                rows: [
                  ["《勸和論》", "鄭用錫（清咸豐年間・開臺進士）", "弭平閩粵漳泉分類械鬥、凝聚在地認同"],
                  ["《鹿港乘桴記》", "洪棄生（清末日治初期・鹿港文人）", "見證鹿港淤塞沒落與政權易代之悲"],
                  ["《畫菊自序》", "張李德和（日治時期・嘉義才女）", "突破閨閣限制、展現女性藝術自覺"]
                ]
              },
              trapAlert: "鄭用錫是「清代第一位臺籍進士」（開臺黃甲），活躍於清中葉咸豐年間；洪棄生與張李德和則主要活動於日治時期，切勿混淆三人年代先後。"
            },
            {
              title: "《勸和論》中「分類」與「分匪良」之辨",
              compareTable: {
                headers: ["區分標準", "鄭用錫態度", "社會後果"],
                rows: [
                  ["依祖籍分閩、粵、漳、泉", "堅決反對（視為亂源）", "株連無辜、兩敗俱傷、鄉里焚毀"],
                  ["依品行分「匪」與「良」", "明確主張（唯一正途）", "孤立滋事暴徒、保護善良百姓"]
                ]
              },
              trapAlert: "鄭用錫並非主張「毫無是非地一味姑息」，而是主張將區分標準從「血緣祖籍」轉換為「道德法治（良／匪）」。"
            }
          ],
          questions: [
            {
              id: "zh-zh2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文學常識",
              stem: "關於臺灣古典文學重要作家與作品的配對，下列何者正確？",
              options: [
                { label: "A", text: "鄭用錫《勸和論》——呼籲化解臺灣閩粵漳泉分類械鬥" },
                { label: "B", text: "洪棄生《鹿港乘桴記》——歌頌日治時期鹿港鐵路與港口建設的空前繁榮" },
                { label: "C", text: "張李德和《畫菊自序》——勸誡女性應放棄才藝專心操持家務" },
                { label: "D", text: "郁永河《裨海紀遊》——為清末臺灣土生進士撰寫的家族回憶錄" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "逐一核對作者、時代背景與作品核心旨趣。",
                  "鄭用錫為開臺進士，《勸和論》旨在平息咸豐年間北臺灣分類械鬥。"
                ],
                conceptBasis: "掌握臺灣古典散文代表作的歷史脈絡與基本主題。",
                optionAnalysis: {
                  A: "正確：《勸和論》針對咸豐三年分類械鬥而作，力勸族群和睦。",
                  B: "錯誤：洪棄生悲嘆鹿港淤塞沒落與政權易手，絕非歌頌日治建設。",
                  C: "錯誤：張李德和強調女性不應受家務完全束縛，應堅持藝術追求。",
                  D: "錯誤：郁永河為清初浙江來臺採硫的宦遊旅人，非臺灣土生進士。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心觀念",
              stem: "《鹿港乘桴記》篇名中的「乘桴」，除了字面指搭乘竹筏外，還化用了哪一部經典的典故？",
              options: [
                { label: "A", text: "《莊子》逍遙遊大鵬南徙之典" },
                { label: "B", text: "《論語》孔子「道不行，乘桴浮於海」之典" },
                { label: "C", text: "《史記》項羽烏江不肯渡江之典" },
                { label: "D", text: "《孟子》民猶水也、舟水關係之典" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識「乘桴」一詞的出處：《論語・公冶長》「道不行，乘桴浮於海」。",
                  "連結洪棄生日治遺民心境：既無力挽回時局，唯藉乘桴寄寓無奈與孤高。"
                ],
                conceptBasis: "古典遊記常以篇名典故定調全篇的情感基調。",
                optionAnalysis: {
                  A: "錯誤：《莊子》未有「乘桴」之語。",
                  B: "正確：化用孔子語，精準寄託遺民面對時代劇變的悲憤與孤獨。",
                  C: "錯誤：與烏江典故無涉。",
                  D: "錯誤：舟水喻君民出自《荀子》，亦非「乘桴」典源。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《勸和論》節錄（公共領域）",
                meta: "清・鄭用錫",
                blocks: [
                  {
                    label: "原文",
                    body: "甚矣，分類之害也！臺灣自設郡縣以來，閩、粵異籍，漳、泉異府，各分氣類，動輒構釁。然同居此土，則皆臺灣之人也。譬如一家之中，兄弟鬩牆，而外侮乘之，豈不痛哉！今不當分閩、粵，不當分漳、泉，惟當分匪與良耳。"
                  }
                ]
              },
              stem: "依據選文，鄭用錫提出「同居此土，則皆臺灣之人也」，這句話在臺灣文化史上最重要的意義為何？",
              options: [
                { label: "A", text: "要求清廷廢除臺灣郡縣制度，改由地方宗族自治" },
                { label: "B", text: "主張將所有粵籍移民遷回大陸原鄉以杜絕紛爭" },
                { label: "C", text: "超越祖籍原鄉的血緣界線，建立以「共同生活土地」為基礎的在地認同" },
                { label: "D", text: "認為族群衝突全由官方徵稅過重引起，與民間偏見無關" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "聚焦關鍵轉折：「閩粵異籍、漳泉異府」→「同居此土，則皆臺灣之人也」。",
                  "歸納其核心思維：由「原鄉認同」轉化為「土地共同體認同」，並以良匪代籍貫。"
                ],
                conceptBasis: "清中葉臺灣社會由「移墾社會」走向「定居土著化」，《勸和論》是重要思想見證。",
                optionAnalysis: {
                  A: "錯誤：鄭用錫為清廷進士，並無廢除郡縣之意。",
                  B: "錯誤：全文強調各族群共存共榮，絕非驅逐任一族群。",
                  C: "正確：以共同居住的土地消弭原鄉分類，展現成熟的本土共同體意識。",
                  D: "錯誤：文中明確指出「各分氣類，動輒構釁」為禍源，未歸咎於稅賦。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《鹿港乘桴記》節錄（公共領域）",
                meta: "清末日治・洪棄生",
                blocks: [
                  {
                    label: "原文",
                    body: "昔日鹿港，帆檣林立，商賈輻輳，為中臺第一巨鎮。曾幾何時，溪沙日淤，巨艦不能入，僅餘淺水小筏往來其間。余泛桴而出，見夕陽在山，海水蒼茫，昔之繁華市肆，今皆寂寥荒涼，不覺撫今追昔，潸然淚下。"
                  }
                ]
              },
              stem: "選文中，作者描寫鹿港「溪沙日淤，巨艦不能入」與「夕陽在山，海水蒼茫」的景致，其寫作手法為何？",
              options: [
                { label: "A", text: "以純客觀水文調查報告筆法，不含任何主觀情感" },
                { label: "B", text: "藉荒涼夕景反襯作者出遊時無比暢快愉悅的心情" },
                { label: "C", text: "以誇張奇幻的神話筆法，虛構鹿港海底龍宮的傳說" },
                { label: "D", text: "寓情於景並以今昔繁華荒涼對照，烘托歷史滄桑與遺民孤憤" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "辨識時間對比：「昔日帆檣林立」對照「今皆寂寥荒涼」。",
                  "辨識情景交融：「夕陽在山，海水蒼茫」烘托「撫今追昔，潸然淚下」的悲涼心境。"
                ],
                conceptBasis: "傳統散文「撫今追昔」與「情景交融」的雙重抒情架構。",
                optionAnalysis: {
                  A: "錯誤：文末明寫「潸然淚下」，情感極為濃烈。",
                  B: "錯誤：夕陽蒼茫是正襯悲涼，並非反襯愉悅。",
                  C: "錯誤：全段為寫實地景與抒情，並無神話虛構。",
                  D: "正確：今昔強烈對比加上蒼茫晚景，將地理沒落與時代悲情融為一體。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古文閱讀",
              passage: {
                title: "《畫菊自序》節錄（公共領域）",
                meta: "日治・張李德和",
                blocks: [
                  {
                    label: "原文",
                    body: "余性愛菊，每逢秋深，必植數盆於庭，觀其傲霜吐蕊，心竊慕之。然身為婦女，日理中饋，課子奉親，鮮有餘暇。親友或笑余徒勞，余則謂：巾幗豈必終老竈下？乃於燈下餘閒，研墨寫菊，雖未能追步古人，亦聊以寄吾孤芳自賞之志耳。"
                  }
                ]
              },
              stem: "關於選文中張李德和的自我定位與創作心態，下列解讀何者最符合文意？",
              options: [
                { label: "A", text: "肯定女性不應僅困守廚竈家務，藉餘暇畫菊實踐精神獨立與藝術志趣" },
                { label: "B", text: "因厭惡家庭生活，決定拋下親人遠走他鄉專攻繪畫" },
                { label: "C", text: "畫菊純粹是為了迎合親友讚美、博取社交名聲" },
                { label: "D", text: "自認繪畫技藝已超越歷代名家，因而輕視古代畫師" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "抓住核心反問句：「巾幗豈必終老竈下？」展現女性突破傳統角色框架的自覺。",
                  "注意「日理中饋，課子奉親」與「燈下餘閒，研墨寫菊」：在盡責之餘堅持藝術自我。"
                ],
                conceptBasis: "《畫菊自序》展現日治臺灣知識女性的溫和突圍與主體意識。",
                optionAnalysis: {
                  A: "正確：既未逃避責任，亦不甘於「終老竈下」，以霜菊寄託獨立品格。",
                  B: "錯誤：她依然「日理中饋，課子奉親」，並未拋家棄子。",
                  C: "錯誤：親友甚至「笑余徒勞」，她畫菊是為「寄吾孤芳自賞之志」。",
                  D: "錯誤：「雖未能追步古人」表現謙遜，並無輕視古人之意。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨篇比較",
              stem: "關於《勸和論》、《鹿港乘桴記》與《畫菊自序》三篇臺灣古典散文的比較，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "三篇作者皆與臺灣這片土地有深厚連結，展現不同角度的在地人文關懷" },
                { label: "B", text: "三篇皆以純粹白話口語寫成，刻意避免使用任何古典成語或典故" },
                { label: "C", text: "《勸和論》偏重公共議論與社會調解，《鹿港乘桴記》偏重紀遊抒懷" },
                { label: "D", text: "《畫菊自序》以「自序」體裁交代創作緣起，同時流露清晰的女性主體意識" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "三篇均屬於「臺灣古典散文」，使用典雅文言並多用典故（如兄弟鬩牆、乘桴浮海、孤芳自賞）。"
                ],
                conceptBasis: "清代至日治時期的臺灣古典散文承續漢文文言傳統，同時融入臺灣在地題材。",
                optionAnalysis: {
                  A: "不選（敘述正確）：分別呈現族群和解、港口興衰、女性自覺三種在地關懷。",
                  B: "正確（本敘述錯誤）：三篇皆為典雅文言散文，且善用經典典故，非純白話口語。",
                  C: "不選（敘述正確）：精準區分兩篇的文體功能與寫作重心。",
                  D: "不選（敘述正確）：「序」本為說明成書或創作緣起，作者藉此申明女性藝術志向。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・史地對讀",
              passage: {
                title: "[超綱延伸] 臺灣古典雙文本對讀：海峽視野與土地意識",
                meta: "甲：郁永河《裨海紀遊》摘意（清初）｜乙：連橫《臺灣通史序》節錄（日治，公共領域）",
                blocks: [
                  {
                    label: "甲文",
                    body: "渡黑水溝，波濤洶湧，舟人皆色變。抵臺郡，見番社草木深密，瘴癘四起，異於中土，誠海外荒服也。"
                  },
                  {
                    label: "乙文",
                    body: "臺灣固無史也。荷人啟之，鄭氏作之，清代營之，開物成務，以立我丕基，至於今三百有餘年矣。夫史者，民族之精神，而人群之龜鑑也。代之盛衰，俗之文野，政之得失，物之盈虛，均於是乎在。"
                  }
                ]
              },
              stem: "[超綱延伸] 對照甲、乙兩文對臺灣的定位與書寫視角，下列推論何者最深刻？",
              options: [
                { label: "A", text: "甲、乙兩文皆將臺灣視為化外荒服，缺乏歷史文化價值" },
                { label: "B", text: "甲文以臺灣土著角度讚美家鄉風土；乙文則以日本官方立場撰寫殖民史" },
                { label: "C", text: "從甲文的「外來過客異域視角」到乙文的「三百年本土歷史主體建構」，反映臺灣漢文人認同的深化" },
                { label: "D", text: "兩文皆主張臺灣歷史始於清廷設府，完全忽略荷蘭與鄭氏時期的開發" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析甲文關鍵詞：「異於中土」、「海外荒服」，典型的清初過客他者視角。",
                  "分析乙文關鍵詞：「荷人啟之，鄭氏作之，清代營之」、「立我丕基」，建立長時段的臺灣本土歷史主體。"
                ],
                conceptBasis: "從「異域奇觀」到「我輩史業」，呈現臺灣古典書寫視角的百年典範轉移。",
                optionAnalysis: {
                  A: "錯誤：乙文高度肯定臺灣三百年開發史與文化價值，絕非視作荒服。",
                  B: "錯誤：甲文為外來旅人視角；乙文為臺灣史家維繫本土文化記憶，非日本官方立場。",
                  C: "正確：準確捕捉從清初「他者凝視」到日治「本土歷史主體」的關鍵演變。",
                  D: "錯誤：乙文明確並列荷人、鄭氏與清代三階段。"
                }
              }
            },
            {
              id: "zh-zh2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・文化批評",
              stem: "[超綱延伸] 若從「公共領域與文化記憶」的角度綜合評價《勸和論》與《鹿港乘桴記》，下列論斷何者最恰當？",
              options: [
                { label: "A", text: "兩篇皆屬於私密日記，完全不具備對社會大眾發聲的意圖" },
                { label: "B", text: "《勸和論》著眼於自然生態保育，《鹿港乘桴記》著眼於商業利潤計算" },
                { label: "C", text: "兩篇皆透過激烈武裝抗爭動員民眾，展現革命文學特質" },
                { label: "D", text: "《勸和論》以士紳公論介入化解族群危機，《鹿港乘桴記》以地景追憶保存地方與時代記憶，皆體現知識分子的歷史擔當" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "辨明《勸和論》的社會功能：地方士紳運用文字輿論調和現實衝突。",
                  "辨明《鹿港乘桴記》的文化功能：在政權更迭與港口沒落之際，以文字留存集體記憶。"
                ],
                conceptBasis: "臺灣古典文人雖處不同時代，皆以漢文書寫承擔公共責任與記憶保存。",
                optionAnalysis: {
                  A: "錯誤：《勸和論》為公開勸世論說，極具公共發聲意圖。",
                  B: "錯誤：兩篇重心皆在社會人文與歷史興衰，非生態保育或純商業算計。",
                  C: "錯誤：《勸和論》反對武力械鬥，洪棄生亦為文人抒悲非武裝革命動員。",
                  D: "正確：從公共介入與記憶保存兩個維度精準提煉兩篇的知識分子精神。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "zh2-2",
      semesterLabel: "二下",
      bookTitle: "必修國文二下：韻文格律、章回小說與現代閱讀",
      units: [
        /* ================================================================
           二下 Ch4：詩經、樂府與近體詩格律意境
           ================================================================ */
        {
          id: "zh2-2-u1",
          gradeId: "zh2",
          gradeLabel: "高二",
          semesterId: "zh2-2",
          semesterLabel: "二下",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch4",
          title: "詩經、樂府與近體詩格律意境",
          subtitle: "《詩經》比興、古體與近體詩平仄黏對對仗、盛唐邊塞山水與晚唐詠史",
          examTags: ["詩經六義", "古體與近體", "平仄黏對", "頷聯頸聯對仗", "唐詩派別"],
          summary: "從先秦《詩經》的賦比興與漢樂府敘事，過渡至唐代近體詩嚴謹的平仄、押韻與對仗格律，並鑑賞盛唐山水田園、邊塞豪情與晚唐詠史懷古的多元意境。",
          lessons: {
            basic: {
              focus: "掌握《詩經》「風雅頌、賦比興」六義，並學會分辨古體詩與近體詩（絕句、律詩）在字數、句數、押韻與對仗上的核心規範。",
              keyPoints: [
                {
                  heading: "《詩經》六義與賦比興作法",
                  content: "《詩經》為中國最早詩歌總集，收錄西周初至春秋中葉 305 篇，依音樂性質分為「風（民間歌謠）、雅（朝廷樂歌）、頌（宗廟祭歌）」；依表現手法分為「賦（鋪陳直敘）、比（比喻譬喻）、興（先言他物以引起所詠之辭）」。如〈關雎〉以「關關雎鳩，在河之洲」起興，帶出「窈窕淑女，君子好逑」，展現自然聲色與人情的和諧共振。",
                  formula: "體製三類：風・雅・頌 ｜ 作法三法：賦（直敘）・比（比喻）・興（托物起興）",
                  svgCaption: "《詩經》六義分類架構與賦比興功能對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="詩經六義分類架構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《詩經》六義：內容體製與修辭作法</text>
  <rect x="24" y="50" width="204" height="142" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="126" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">三體（音樂與內容）</text>
  <text x="126" y="100" text-anchor="middle" font-size="11" fill="#1e293b">・風：十五國風（民間歌謠）</text>
  <text x="126" y="124" text-anchor="middle" font-size="11" fill="#1e293b">・雅：大雅小雅（朝廷宴饗）</text>
  <text x="126" y="148" text-anchor="middle" font-size="11" fill="#1e293b">・頌：周魯商頌（宗廟祭祀）</text>
  <text x="126" y="174" text-anchor="middle" font-size="10" fill="#1e40af">句式以四言為主・重章疊句</text>
  <rect x="252" y="50" width="204" height="142" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="354" y="74" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">三法（表現技巧）</text>
  <text x="354" y="100" text-anchor="middle" font-size="11" fill="#1e293b">・賦：鋪陳其事而直言之</text>
  <text x="354" y="124" text-anchor="middle" font-size="11" fill="#1e293b">・比：以彼物比此物（譬喻）</text>
  <text x="354" y="148" text-anchor="middle" font-size="11" fill="#1e293b">・興：先言他物以引起所詠</text>
  <text x="354" y="174" text-anchor="middle" font-size="10" fill="#92400e">例：關關雎鳩 → 窈窕淑女</text>
  <g class="svg-anno">
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#0f172a">文學史定位：北方寫實文學源頭，與南方浪漫《楚辭》並稱「風騷」</text>
  </g>
</svg>`
                },
                {
                  heading: "近體詩（律詩・絕句）格律四大鐵則",
                  content: "唐代定型的近體詩分為絕句（4句）與律詩（8句），字數限五言或七言。核心鐵則包括：(1) 押韻：必押平聲韻、一韻到底不可換韻，偶數句必押，首句可押可不押；(2) 對仗：律詩中間兩聯（頷聯第3–4句、頸聯第5–6句）必須對仗，絕句不強制；(3) 平仄：同聯「相對」、鄰聯「相黏」。",
                  formula: "偶句必押平聲韻・一韻到底 ｜ 律詩頷聯（3-4）頸聯（5-6）必對仗",
                  svgCaption: "八句律詩結構、押韻位置與對仗規範示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="律詩格律結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">律詩四聯結構與格律核心規範</text>
  <rect x="34" y="48" width="194" height="36" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="131" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">首聯（1–2句）：起</text>
  <rect x="246" y="48" width="200" height="36" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="346" y="71" text-anchor="middle" font-size="11" fill="#475569">對仗自由｜1句可押、2句必押</text>
  <rect x="34" y="92" width="194" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="131" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">頷聯（3–4句）：承</text>
  <rect x="246" y="92" width="200" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="346" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">必須對仗｜4句必押平聲韻</text>
  <rect x="34" y="136" width="194" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="131" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">頸聯（5–6句）：轉</text>
  <rect x="246" y="136" width="200" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="346" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">必須對仗｜6句必押平聲韻</text>
  <rect x="34" y="180" width="194" height="36" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="131" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">尾聯（7–8句）：合</text>
  <rect x="246" y="180" width="200" height="36" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="346" y="203" text-anchor="middle" font-size="11" fill="#475569">對仗自由｜8句必押平聲韻</text>
  <g class="svg-anno">
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#0f172a">口訣：二四六八必押平韻、一韻到底；三四五六必求工整對仗</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若一首八句五言詩在第四句與第六句中途換韻且多處押仄聲韻，它屬於律詩還是古體詩？"
            },
            standard: {
              focus: "熟練運用近體詩「對」與「黏」的平仄推演法判別詩句順序，並比較盛唐山水田園、邊塞詩與中晚唐社會詠史詩的風格差異。",
              keyPoints: [
                {
                  heading: "近體詩平仄「對」與「黏」的實戰判別法",
                  content: "判斷近體詩聯句重組與平仄格律，只需鎖定每句「第二字」（七言看二、四、六字，口訣「一三五不論，二四六分明」）：同一聯上下句平仄必須相反（稱為「對」：如1句平則2句仄）；相鄰兩聯的尾句與下聯首句平仄必須相同（稱為「黏」：如2句仄則3句仄，4句平則5句平）。",
                  formula: "同聯「相對」（1⇄2, 3⇄4）｜ 鄰聯「相黏」（2＝3, 4＝5, 6＝7）",
                  svgCaption: "近體詩平仄相對與相黏檢核模型（以首句仄起為例）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="近體詩平仄黏對模型圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">近體詩平仄「對」與「黏」（看第2字）</text>
  <rect x="44" y="52" width="160" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="124" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">第1句：仄起（仄）</text>
  <rect x="44" y="94" width="160" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="124" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">第2句：平起（平・韻）</text>
  <rect x="44" y="142" width="160" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="124" y="163" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">第3句：平起（平）</text>
  <rect x="44" y="184" width="160" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="124" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">第4句：仄起（仄・韻）</text>
  <path d="M 208 68 C 234 68, 234 110, 208 110" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="268" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">同聯「對」（相反）</text>
  <path d="M 208 110 C 234 110, 234 158, 208 158" fill="none" stroke="#16a34a" stroke-width="2"/>
  <text x="268" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">鄰聯「黏」（相同）</text>
  <path d="M 208 158 C 234 158, 234 200, 208 200" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="268" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">同聯「對」（相反）</text>
  <g class="svg-anno">
    <rect x="330" y="64" width="130" height="138" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="395" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">實戰檢核步驟</text>
    <text x="395" y="114" text-anchor="middle" font-size="10" fill="#334155">1. 先找押平韻偶句</text>
    <text x="395" y="136" text-anchor="middle" font-size="10" fill="#334155">2. 檢核頷頸聯對仗</text>
    <text x="395" y="158" text-anchor="middle" font-size="10" fill="#334155">3. 以二字黏對定序</text>
    <text x="395" y="180" text-anchor="middle" font-size="10" fill="#334155">4. 聲調：平(1,2) 仄(3,4)</text>
  </g>
</svg>`
                },
                {
                  heading: "唐詩四大時期與盛唐派別意境光譜",
                  content: "唐詩歷經初唐（四傑奠基）、盛唐（黃金高峰）、中唐（社會寫實與奇險）、晚唐（詠史感傷與綺麗朦朧）。盛唐尤以兩大派別輝映：王維、孟浩然的「山水田園派」融合禪意畫境，講求「詩中有畫」；岑參、高適、王昌齡的「邊塞派」描寫大漠孤煙、征戰豪情與戍邊悲壯；李白浪漫飄逸、杜甫沉鬱頓挫則雙峰並峙。",
                  formula: "盛唐雙壁：李白（浪漫）・杜甫（寫實）｜ 兩大派：王孟（山水）・高岑（邊塞）",
                  svgCaption: "唐詩流派與時代意境演變光譜圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐詩派別光譜圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">唐詩流派與時代風格座標</text>
  <rect x="20" y="54" width="104" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="72" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">山水田園派</text>
  <text x="72" y="100" text-anchor="middle" font-size="11" fill="#334155">王維・孟浩然</text>
  <text x="72" y="122" text-anchor="middle" font-size="10" fill="#475569">空靈禪意</text>
  <text x="72" y="140" text-anchor="middle" font-size="10" fill="#475569">詩中有畫</text>
  <rect x="132" y="54" width="104" height="122" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="184" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">邊塞詩派</text>
  <text x="184" y="100" text-anchor="middle" font-size="11" fill="#334155">高適・岑參</text>
  <text x="184" y="122" text-anchor="middle" font-size="10" fill="#475569">大漠風雪</text>
  <text x="184" y="140" text-anchor="middle" font-size="10" fill="#475569">悲壯豪邁</text>
  <rect x="244" y="54" width="104" height="122" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="296" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">社會寫實派</text>
  <text x="296" y="100" text-anchor="middle" font-size="11" fill="#334155">杜甫・白居易</text>
  <text x="296" y="122" text-anchor="middle" font-size="10" fill="#475569">反映民生</text>
  <text x="296" y="140" text-anchor="middle" font-size="10" fill="#475569">新樂府運動</text>
  <rect x="356" y="54" width="104" height="122" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="408" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">晚唐詠史綺麗</text>
  <text x="408" y="100" text-anchor="middle" font-size="11" fill="#334155">杜牧・李商隱</text>
  <text x="408" y="122" text-anchor="middle" font-size="10" fill="#475569">借古諷今</text>
  <text x="408" y="140" text-anchor="middle" font-size="10" fill="#475569">纏綿朦朧</text>
  <g class="svg-anno">
    <text x="240" y="216" text-anchor="middle" font-size="11" fill="#0f172a">時代轉折點：安史之亂後，唐詩由昂揚自信轉向憂患沉鬱與感傷懷古</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "現代國語中「入聲字」已派入平上去三聲，這對我們判讀唐詩平仄與押韻時會造成什麼陷阱？"
            },
            advanced: {
              focus: "[超綱延伸] 掌握「入聲字」在近體詩格律中的判讀技巧，並探討晚唐詠史詩（杜牧、李商隱）如何藉翻案與用典深化歷史反思。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 古入聲字與格律「拗救」現象",
                  content: "唐代中古音分為「平、上、去、入」四聲，其中「上、去、入」皆屬仄聲。現代國語已無入聲，許多古入聲字（如：白、國、竹、石、一、十、發、別）在國語唸一、二聲看似平聲，實則在唐詩中皆為「仄聲」！若遇格律刻意不合之處（稱「拗」），詩人常在本句或對句相應位置調換平仄補償（稱「救」），展現音律彈性。",
                  formula: "中古平聲＝國語陰平・陽平（扣除古入聲字）｜ 古入聲字（白・國・竹・一・十）皆屬仄聲",
                  svgCaption: "[超綱延伸] 中古四聲與現代國語聲調平仄對應陷阱圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古入聲字平仄對應圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">唐詩平仄最大陷阱：古入聲字</text>
  <rect x="28" y="54" width="194" height="122" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="125" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">中古平聲（平）</text>
  <text x="125" y="102" text-anchor="middle" font-size="11" fill="#334155">現代國語：一聲、二聲</text>
  <text x="125" y="122" text-anchor="middle" font-size="11" fill="#334155">（須扣除古入聲字）</text>
  <text x="125" y="144" text-anchor="middle" font-size="11" fill="#1e40af">例：山、花、明、雲、歸</text>
  <rect x="258" y="54" width="194" height="122" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="355" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">中古仄聲（上・去・入）</text>
  <text x="355" y="102" text-anchor="middle" font-size="11" fill="#334155">國語三、四聲 ＋ 古入聲</text>
  <text x="355" y="122" text-anchor="middle" font-size="11" fill="#991b1b">高頻入聲（國語1/2聲）：</text>
  <text x="355" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">白、國、石、竹、獨、一、十</text>
  <g class="svg-anno">
    <rect x="28" y="194" width="424" height="44" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">檢驗訣竅：以臺語或客語唸讀，凡短促收尾（-p/-t/-k/-h）即為古入聲仄字</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#78350f">如「白日依山盡」之「白」為入聲仄字，故首句屬仄起</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 晚唐詠史詩的「翻案議論」與象徵結構",
                  content: "晚唐國勢日蹙，杜牧與李商隱（「小李杜」）開創詠史詩新局。杜牧擅長「假設翻案」（如〈赤壁〉「東風不與周郎便，銅雀春深鎖二喬」），以小見大凸顯歷史偶然性與自身懷才不遇；李商隱則善用繁複典故與多義象徵（如〈錦瑟〉、〈賈生〉），在含蓄抑揚之間寄託對晚唐朝政與身世飄零的深沉哀嘆。",
                  formula: "詠史二法：杜牧（假設翻案・以小見大）｜ 李商隱（用典多義・抑揚反諷）",
                  svgCaption: "[超綱延伸] 晚唐小李杜詠史詩藝術策略對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="晚唐小李杜詠史詩對照圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">晚唐詠史雙璧：杜牧 vs. 李商隱</text>
  <rect x="26" y="54" width="200" height="132" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="126" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">杜牧（俊爽翻案）</text>
  <text x="126" y="102" text-anchor="middle" font-size="11" fill="#334155">手法：假設推想・以小見大</text>
  <text x="126" y="122" text-anchor="middle" font-size="11" fill="#334155">例：〈赤壁〉〈題烏江亭〉</text>
  <text x="126" y="142" text-anchor="middle" font-size="11" fill="#334155">語氣：明快警策・議論翻新</text>
  <text x="126" y="164" text-anchor="middle" font-size="10" fill="#92400e">寄託：歷史偶然與自負才略</text>
  <rect x="254" y="54" width="200" height="132" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="354" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#6d28d9">李商隱（沉鬱反諷）</text>
  <text x="354" y="102" text-anchor="middle" font-size="11" fill="#334155">手法：欲抑先揚・典故多義</text>
  <text x="354" y="122" text-anchor="middle" font-size="11" fill="#334155">例：〈賈生〉〈馬嵬〉</text>
  <text x="354" y="142" text-anchor="middle" font-size="11" fill="#334155">語氣：含蓄深曲・冷峻反諷</text>
  <text x="354" y="164" text-anchor="middle" font-size="10" fill="#5b21b6">寄託：晚唐君昏與身世孤悲</text>
  <g class="svg-anno">
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#0f172a">共通精神：皆非單純複述史實，而是借古人酒杯澆晚唐塊壘</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼杜甫〈春望〉首句「國破山河在」的「國」字在國語是二聲，卻符合五律仄起格律？"
            }
          },
          confusions: [
            {
              title: "古體詩、樂府詩與近體詩體製比較",
              compareTable: {
                headers: ["比較項目", "古體詩", "漢魏樂府", "近體詩（律絕）"],
                rows: [
                  ["入樂與否", "徒詩（多不入樂）", "可配樂歌唱", "多不入樂（絕句少數可歌）"],
                  ["句數與字數", "不限句數，五七言為主", "不限，多雜言長短句", "嚴格四句或八句，五或七言"],
                  ["押韻與平仄", "平仄皆可押、可換韻", "押韻寬鬆、不拘平仄", "限平聲一韻到底、嚴守黏對"]
                ]
              },
              trapAlert: "唐代白居易、元稹提倡的「新樂府」並不入樂，體裁實屬古體詩；切勿看到詩題有「歌、行、吟、引」就誤判為近體詩（這些多是古體或樂府題名）。"
            },
            {
              title: "《詩經》「比」與「興」手法分辨",
              compareTable: {
                headers: ["修辭類別", "定義核心", "經典範例與辨識線索"],
                rows: [
                  ["比（譬喻）", "以彼物直接比喻此物，兩者具相似性", "〈碩鼠〉以大老鼠比喻貪婪剝削的統治者"],
                  ["興（起興）", "先言他物渲染氣氛，再引出主題", "〈蒹葭〉先寫「蒹葭蒼蒼，白露為霜」營造秋水迷茫，再寫追尋伊人"]
                ]
              },
              trapAlert: "「比」與「興」常兼而有之（稱「興而比」），若開頭自然物象既營造氛圍又與後文人事具象徵關聯，判斷時須看選項是否強調「先言他物引起下文」。"
            }
          ],
          questions: [
            {
              id: "zh-zh2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心觀念",
              stem: "關於《詩經》「六義」的敘述，下列何者正確？",
              options: [
                { label: "A", text: "「風、雅、頌」依音樂與內容分類，「賦、比、興」依表現手法分類" },
                { label: "B", text: "「賦」指鋪張華麗的漢代辭賦，「頌」指民間男女情歌" },
                { label: "C", text: "「興」是指全篇平鋪直敘、完全不借用自然物象的寫法" },
                { label: "D", text: "《詩經》作品全數為七言整齊句式，呈現南方浪漫神話色彩" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "確認《詩經》六義定義：三體（風雅頌）＋三法（賦比興）。",
                  "排除對賦、頌、興及句式地域的錯誤描述。"
                ],
                conceptBasis: "《詩經》為北方寫實文學代表，以四言為主，六義分體製與作法兩組。",
                optionAnalysis: {
                  A: "正確：準確區分體製分類與修辭作法。",
                  B: "錯誤：賦在詩經指直陳其事；頌為宗廟祭祀樂歌，民間情歌屬「風」。",
                  C: "錯誤：直敘是「賦」，「興」是先言他物以引起所詠之辭。",
                  D: "錯誤：《詩經》以四言為主且屬北方寫實風格，南方浪漫為《楚辭》。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "近體詩格律",
              stem: "關於唐代近體詩「律詩」的格律要求，下列敘述何者正確？",
              options: [
                { label: "A", text: "首聯與尾聯必須嚴格對仗，中間兩聯則可自由散行" },
                { label: "B", text: "偶數句必須押平聲韻且一韻到底，頷聯與頸聯必須對仗" },
                { label: "C", text: "句數不限，且可視情感轉折在第五句中途換押仄聲韻" },
                { label: "D", text: "首句絕對禁止押韻，否則即視為違背格律的古體詩" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "複習律詩四鐵則：八句、偶句押平聲韻且一韻到底、首句可押可不押、頷聯頸聯必對仗。",
                  "核對各敘述是否符合鐵則。"
                ],
                conceptBasis: "律詩以嚴密對仗（中間兩聯）與平聲一韻到底為核心格律。",
                optionAnalysis: {
                  A: "錯誤：強制對仗的是中間兩聯（頷聯、頸聯），非首尾聯。",
                  B: "正確：完整符合律詩押韻與對仗規範。",
                  C: "錯誤：律詩固定八句，不可換韻亦不可押仄韻。",
                  D: "錯誤：首句可押可不押（七律尤常首句入韻）。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "詩歌閱讀",
              passage: {
                title: "《詩經・秦風・蒹葭》第一章（公共領域）",
                meta: "先秦民歌",
                blocks: [
                  {
                    label: "原文",
                    body: "蒹葭蒼蒼，白露為霜。所謂伊人，在水一方。溯洄從之，道阻且長。溯游從之，宛在水中央。"
                  }
                ]
              },
              stem: "關於〈蒹葭〉第一章的藝術表現與意境分析，下列敘述何者最恰當？",
              options: [
                { label: "A", text: "開篇寫秋葦與白露，意在記錄秦地農業收成的具體時令" },
                { label: "B", text: "「溯洄」與「溯游」表示詩人已順利渡河並與伊人團圓" },
                { label: "C", text: "以「蒹葭蒼蒼，白露為霜」起興渲染迷離清秋氛圍，烘托追尋理想而可望不可即的悵惘" },
                { label: "D", text: "全詩語氣激昂高亢，展現秦國軍隊出征沙場的雄壯氣勢" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識起興手法：「蒹葭蒼蒼，白露為霜」以秋晨霜露與蘆葦營造朦朧清冷意境。",
                  "解讀「道阻且長」與「宛在水中央」：彷彿近在眼前卻始終無法觸及的追尋感。"
                ],
                conceptBasis: "〈蒹葭〉是《詩經》「起興」與意境朦朧美的極致典範。",
                optionAnalysis: {
                  A: "錯誤：寫景非為農事記錄，而是抒情起興。",
                  B: "錯誤：「宛在水中央」意指彷彿在水中央，始終可望不可即，並未團圓。",
                  C: "正確：精準點出起興營造的清秋迷茫感與追尋失落的深層意蘊。",
                  D: "錯誤：全詩深情婉轉迷離，非軍隊出征詩。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "律詩重組",
              passage: {
                title: "王維〈山居秋暝〉節錄與格律判讀（公共領域）",
                meta: "唐・王維（五言律詩）",
                blocks: [
                  {
                    label: "原文",
                    body: "空山新雨後，天氣晚來秋。明月松間照，清泉石上流。竹喧歸浣女，蓮動下漁舟。隨意春芳歇，王孫自可留。"
                  }
                ]
              },
              stem: "關於王維〈山居秋暝〉的格律與寫景美學，下列分析何者正確？",
              options: [
                { label: "A", text: "本詩為古體詩，因「竹喧歸浣女」與「蓮動下漁舟」採倒裝而不工整對仗" },
                { label: "B", text: "「明月松間照，清泉石上流」全寫無聲靜景，未具任何動態與聽覺" },
                { label: "C", text: "尾聯化用《楚辭・招隱士》典故，表達詩人急於離開山林重返官場之意" },
                { label: "D", text: "頷聯以視覺光影與聽覺流動寫幽靜，頸聯以浣女漁舟「以動襯靜」，尾聯反用典故表達歸隱留戀" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視對仗：「竹喧歸浣女／蓮動下漁舟」詞性與結構嚴格對仗，為五言律詩頸聯。",
                  "檢視用典：《楚辭・招隱士》原意勸「王孫歸來，山中不可以久留」，王維反其意謂「王孫自可留」。"
                ],
                conceptBasis: "王維山水詩兼具「詩中有畫」、以動襯靜與反用典故的高超技法。",
                optionAnalysis: {
                  A: "錯誤：本詩嚴守五律格律，頷聯與頸聯皆工整對仗。",
                  B: "錯誤：「清泉石上流」兼具水流動態與泉聲聽覺。",
                  C: "錯誤：王維反用招隱士典故，是表達「願意長留山中」，非急返官場。",
                  D: "正確：全面精準概括本詩的視聽層次、以動襯靜與反用典故。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "格律檢核",
              passage: {
                title: "近體詩「對仗與韻腳」實戰檢核（公共領域）",
                meta: "唐・杜甫〈登高〉頷聯與頸聯",
                blocks: [
                  {
                    label: "詩句",
                    body: "無邊落木蕭蕭下，不盡長江滾滾來。萬里悲秋常作客，百年多病獨登臺。"
                  }
                ]
              },
              stem: "依據近體詩格律與修辭，關於這兩聯詩句的分析，下列何者錯誤？",
              options: [
                { label: "A", text: "「來」與「臺」皆屬仄聲韻，顯示杜甫在此刻意改押仄韻以配合悲秋情緒" },
                { label: "B", text: "「無邊落木」對「不盡長江」，以空間的廣袤與時間的奔流營造沉鬱蒼涼氣勢" },
                { label: "C", text: "「萬里悲秋常作客，百年多病獨登臺」在十四字中凝縮多層人生苦境，對仗極工" },
                { label: "D", text: "「蕭蕭」與「滾滾」皆為疊字詞，既摹寫聲勢，又強化節奏的雄渾感" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "檢驗韻腳「來（lái）」與「臺（tái）」：皆為平聲（中古灰韻），絕非仄聲韻。"
                ],
                conceptBasis: "近體詩必押平聲韻；〈登高〉更以全詩四聯皆對仗被譽為「古今七言律詩第一」。",
                optionAnalysis: {
                  A: "正確（本敘述錯誤）：「來、臺」皆屬平聲韻，律詩嚴禁押仄韻。",
                  B: "不選（敘述正確）：落木無邊、長江不盡，將秋景推向宇宙級蒼茫。",
                  C: "不選（敘述正確）：羅大經曾評此聯一句之中含「八層悲意」，對仗精絕。",
                  D: "不選（敘述正確）：疊字摹聲摹態，使詩句氣勢磅礴。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "唐詩風格",
              stem: "下列詩句與其所屬唐詩派別或風格特色的配對，何者正確？",
              options: [
                { label: "A", text: "「大漠孤煙直，長河落日圓」——晚唐綺麗派，描寫宮廷宴樂" },
                { label: "B", text: "「忽如一夜春風來，千樹萬樹梨花開」——盛唐邊塞派，以奇麗比喻寫塞外奇雪" },
                { label: "C", text: "「朱門酒肉臭，路有凍死骨」——盛唐山水田園派，歌頌自然清幽" },
                { label: "D", text: "「行到水窮處，坐看雲起時」——中唐社會寫實派，揭露戰亂賦稅沉重" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐一確認名句作者與流派：王維邊塞壯景、岑參〈白雪歌送武判官歸京〉、杜甫社會寫實、王維山水禪意。"
                ],
                conceptBasis: "熟記盛唐至晚唐各主要詩派代表詩人與經典名句意境。",
                optionAnalysis: {
                  A: "錯誤：為盛唐王維〈使至塞上〉，寫塞外雄渾大景，非晚唐綺麗派。",
                  B: "正確：為盛唐邊塞詩人岑參名句，以春風梨花喻塞外大雪，奇麗雄奇。",
                  C: "錯誤：為杜甫社會寫實名句，控訴貧富懸殊，非山水田園派。",
                  D: "錯誤：為王維〈終南別業〉，屬山水田園與禪意名句。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・詠史翻案",
              passage: {
                title: "[超綱延伸] 晚唐詠史雙詩對讀（公共領域）",
                meta: "甲：杜牧〈赤壁〉｜乙：李商隱〈賈生〉",
                blocks: [
                  {
                    label: "甲詩",
                    body: "折戟沉沙鐵未銷，自將磨洗認前朝。東風不與周郎便，銅雀春深鎖二喬。"
                  },
                  {
                    label: "乙詩",
                    body: "宣室求賢訪逐臣，賈生才調更無倫。可憐夜半虛前席，不問蒼生問鬼神。"
                  }
                ]
              },
              stem: "[超綱延伸] 比較甲、乙兩首晚唐七言絕句的詠史策略，下列評析何者最精闢？",
              options: [
                { label: "A", text: "甲詩歌頌曹操的仁政德行；乙詩讚美漢文帝禮賢下士、勤政愛民" },
                { label: "B", text: "兩詩皆嚴格按照史書紀年順序鋪陳戰役過程，不含作者主觀評論" },
                { label: "C", text: "甲詩藉假設性翻案以二喬命運折射家國興亡；乙詩先揚後抑，於末句陡轉反諷君王不重實政" },
                { label: "D", text: "兩詩皆大量使用冷僻佛教術語，刻意製造晦澀難懂的閱讀門檻" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解析甲詩：若無東風之便，東吳敗亡則二喬將鎖於銅雀臺——以「假設翻案＋以小見大」見巧思。",
                  "解析乙詩：前三句極力鋪寫文帝求賢、賈生才高、夜半前席，末句「不問蒼生問鬼神」急轉直下，反諷力道極強。"
                ],
                conceptBasis: "晚唐絕句以短小篇幅承載歷史翻案與冷峻反諷，極具思想鋒芒。",
                optionAnalysis: {
                  A: "錯誤：乙詩末句明諷漢文帝「不問蒼生問鬼神」，非讚美其勤政。",
                  B: "錯誤：兩詩皆高度濃縮並融入強烈主觀議論與諷刺。",
                  C: "正確：準確捕捉杜牧的假設翻案與李商隱的先揚後抑反諷結構。",
                  D: "錯誤：兩詩語言警策明快，並無冷僻佛教術語。"
                }
              }
            },
            {
              id: "zh-zh2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・聲韻入聲",
              stem: "[超綱延伸] 依中古音與近體詩格律檢視，下列各句「首字」或「關鍵字」均在現代國語讀一、二聲，但哪一句的粗體字在唐詩格律中屬於「古入聲仄字」，因此決定了該句為仄起？",
              options: [
                { label: "A", text: "「山」中相送罷（王維〈送別〉）" },
                { label: "B", text: "「春」眠不覺曉（孟浩然〈春曉〉）" },
                { label: "C", text: "「君」自故鄉來（王維〈雜詩〉）" },
                { label: "D", text: "「白」日依山盡（王之渙〈登鸛雀樓〉）與「國」破山河在（杜甫〈春望〉）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視中古聲調：「山、春、君」皆為中古平聲（臺語讀音亦無短促入聲塞尾）。",
                  "檢視「白（pe̍h）」與「國（kok）」：兩者皆為標準中古入聲字，在唐詩中屬仄聲。"
                ],
                conceptBasis: "判別唐詩平仄須留意「入派三聲」現象，避免以現代國語陽平誤判古入聲。",
                optionAnalysis: {
                  A: "錯誤：「山」為中古平聲字。",
                  B: "錯誤：「春」為中古平聲字。",
                  C: "錯誤：「君」為中古平聲字。",
                  D: "正確：「白」與「國」皆為典型古入聲字，在唐詩格律中屬仄聲。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二下 Ch5：宋詞豪放婉約、元曲與古典戲劇
           ================================================================ */
        {
          id: "zh2-2-u2",
          gradeId: "zh2",
          gradeLabel: "高二",
          semesterId: "zh2-2",
          semesterLabel: "二下",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch5",
          title: "宋詞豪放婉約、元曲與古典戲劇",
          subtitle: "詞牌體製、蘇辛豪放與柳李婉約詞風比較、元雜劇結構與戲曲關目",
          examTags: ["詞牌與詞題", "豪放派蘇辛", "婉約派柳李", "元曲襯字", "元雜劇四折一楔子"],
          summary: "認識「詩莊詞媚曲俗」的韻文流變，掌握宋詞詞牌體製與豪放、婉約兩大主流美學，並理解元代散曲的襯字活潑語言與元雜劇「四折一楔子、一人主唱」的舞台結構。",
          lessons: {
            basic: {
              focus: "認識宋詞的詞牌、字數分類與豪放／婉約兩大派別，並掌握元曲（散曲與雜劇）的基本體製。",
              keyPoints: [
                {
                  heading: "宋詞體製：詞牌、長短句與字數分類",
                  content: "詞原為配合燕樂歌唱的歌詞，又稱「詩餘、長短句、樂府」。每首詞必有「詞牌」（如〈念奴嬌〉、〈聲聲慢〉），它只規定音樂曲調、字數、句式與平仄押韻，**與內容無關**；詞牌後的文字才是「詞題」（如〈念奴嬌・赤壁懷古〉）。依字數可分：小令（58字以內）、中調（59–90字）、長調／慢詞（91字以上）。",
                  formula: "詞牌（定格律曲調・與內容無關）＋ 詞題（定主題內容）｜ 小令 ≤ 58 ＜ 中調 ≤ 90 ＜ 長調",
                  svgCaption: "宋詞體製三要素與字數分類階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宋詞體製結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">宋詞結構要素與字數分類</text>
  <rect x="28" y="48" width="200" height="66" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="128" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">詞牌（如：念奴嬌）</text>
  <text x="128" y="96" text-anchor="middle" font-size="11" fill="#334155">決定字數、平仄、曲調</text>
  <rect x="252" y="48" width="200" height="66" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="352" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">詞題（如：赤壁懷古）</text>
  <text x="352" y="96" text-anchor="middle" font-size="11" fill="#334155">點明寫作主題與背景</text>
  <rect x="28" y="132" width="132" height="68" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="94" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">小令</text>
  <text x="94" y="180" text-anchor="middle" font-size="11" fill="#334155">58 字以內</text>
  <rect x="174" y="132" width="132" height="68" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">中調</text>
  <text x="240" y="180" text-anchor="middle" font-size="11" fill="#334155">59 至 90 字</text>
  <rect x="320" y="132" width="132" height="68" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="386" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">長調（慢詞）</text>
  <text x="386" y="180" text-anchor="middle" font-size="11" fill="#334155">91 字以上</text>
  <g class="svg-anno">
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#0f172a">易錯提醒：詞牌與內容無關，同一詞牌可填寫完全不同題材的詞作</text>
  </g>
</svg>`
                },
                {
                  heading: "元曲雙軌：散曲（小令・套數）與元雜劇",
                  content: "元曲繼宋詞而興，分為「散曲」（純清唱，無科白）與「雜劇」（結合唱、念、做、打的完整戲劇）。元曲最大特色是允許在正字之外自由加入「襯字」，語言活潑潑辣、貼近口語。元雜劇則以「四折一楔子」為基本結構，全劇由「正末」（男主角）或「正旦」（女主角）一人主唱到底，代表作家為元曲四大家：關漢卿、馬致遠、白樸、鄭光祖。",
                  formula: "元曲 ＝ 散曲（小令・套數，無科白）＋ 雜劇（四折一楔子・一人主唱・有科白）",
                  svgCaption: "元曲體製分類與元雜劇舞台結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="元曲與元雜劇結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">元曲雙軌體製與雜劇規範</text>
  <rect x="24" y="54" width="204" height="132" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="126" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">散曲（清唱抒情）</text>
  <text x="126" y="102" text-anchor="middle" font-size="11" fill="#334155">・只有曲詞，無賓白科介</text>
  <text x="126" y="122" text-anchor="middle" font-size="11" fill="#334155">・小令：單支曲子（如天淨沙）</text>
  <text x="126" y="142" text-anchor="middle" font-size="11" fill="#334155">・套數：同宮調多曲聯唱</text>
  <text x="126" y="164" text-anchor="middle" font-size="10" fill="#92400e">可加「襯字」・語言口語生動</text>
  <rect x="252" y="54" width="204" height="132" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="354" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">雜劇（舞台戲劇）</text>
  <text x="354" y="102" text-anchor="middle" font-size="11" fill="#334155">・曲詞 ＋ 賓白 ＋ 科介（動作）</text>
  <text x="354" y="122" text-anchor="middle" font-size="11" fill="#334155">・一本四折，可加一「楔子」</text>
  <text x="354" y="142" text-anchor="middle" font-size="11" fill="#334155">・一人主唱（末本或旦本）</text>
  <text x="354" y="164" text-anchor="middle" font-size="10" fill="#881337">代表：關漢卿《竇娥冤》</text>
  <g class="svg-anno">
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#0f172a">與宋詞最大差異：元曲可加襯字、一韻到底不避重韻、平上去三聲通押</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "元雜劇中的「科」與「白」分別指舞台表演的哪兩個部分？"
            },
            standard: {
              focus: "深入比較宋詞「豪放派（蘇軾、辛棄疾）」與「婉約派（柳永、李清照）」的題材、意象與語言風格，並剖析元散曲的意象並置技法。",
              keyPoints: [
                {
                  heading: "宋詞雙峰：豪放蘇辛 vs. 婉約柳李",
                  content: "婉約派為詞壇正宗，多寫離愁別緒、閨情傷春，風格含蓄細膩：柳永創製大量慢詞善於鋪敘，李清照前期清新明快、南渡後沉痛哀婉（如〈聲聲慢〉連用十四疊字「尋尋覓覓」）。豪放派由蘇軾開創「以詩為詞」，打破花間豔科藩籬，將懷古、報國、曠達哲思入詞；辛棄疾更「以文為詞」，善用典故抒發收復中原的壯志悲憤。",
                  formula: "婉約正宗（柳永鋪敘・李清照易安體）⇄ 豪放革新（蘇軾以詩為詞・辛棄疾英雄悲歌）",
                  svgCaption: "宋詞豪放派與婉約派美學特徵對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宋詞豪放與婉約對照圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">宋詞兩大流派美學光譜</text>
  <rect x="26" y="52" width="200" height="140" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
  <text x="126" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#c2410c">豪放派（蘇軾・辛棄疾）</text>
  <text x="126" y="100" text-anchor="middle" font-size="11" fill="#334155">題材：懷古、軍旅、人生曠達</text>
  <text x="126" y="120" text-anchor="middle" font-size="11" fill="#334155">意象：大江、亂石、鐵馬、長劍</text>
  <text x="126" y="140" text-anchor="middle" font-size="11" fill="#334155">風格：雄渾奔放、沉鬱悲壯</text>
  <text x="126" y="160" text-anchor="middle" font-size="11" fill="#9a3412">突破：無意不可入、無事不可言</text>
  <rect x="254" y="52" width="200" height="140" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="354" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#be185d">婉約派（柳永・李清照）</text>
  <text x="354" y="100" text-anchor="middle" font-size="11" fill="#334155">題材：離情、相思、國破家亡</text>
  <text x="354" y="120" text-anchor="middle" font-size="11" fill="#334155">意象：曉風殘月、黃花、梧桐雨</text>
  <text x="354" y="140" text-anchor="middle" font-size="11" fill="#334155">風格：細膩含蓄、協律柔婉</text>
  <text x="354" y="160" text-anchor="middle" font-size="11" fill="#9d174d">特色：善鋪敘白描與疊字聲情</text>
  <g class="svg-anno">
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#0f172a">觀念提醒：流派為大體風格歸類，蘇軾亦寫婉約名篇（如〈江城子〉悼亡）</text>
  </g>
</svg>`
                },
                {
                  heading: "元散曲的「意象蒙太奇」與口語張力",
                  content: "馬致遠〈天淨沙・秋思〉僅 28 字，前三句「枯藤老樹昏鴉，小橋流水人家，古道西風瘦馬」全由九組名詞意象直接並列，不用任何動詞與連詞，卻如電影蒙太奇般勾勒出深秋旅途的蕭索與溫暖反差，最後以「夕陽西下，斷腸人在天涯」點破主旨，被譽為「秋思之祖」。",
                  formula: "九組純名詞意象並置（蕭瑟 vs. 溫馨反差）→ 末二句點題收束（斷腸天涯）",
                  svgCaption: "馬致遠〈天淨沙・秋思〉意象蒙太奇與情感對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="天淨沙秋思意象對比圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈天淨沙・秋思〉意象並列與反襯結構</text>
  <rect x="24" y="52" width="136" height="90" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="92" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">第1句（衰颯）</text>
  <text x="92" y="100" text-anchor="middle" font-size="11" fill="#475569">枯藤・老樹・昏鴉</text>
  <text x="92" y="122" text-anchor="middle" font-size="10" fill="#64748b">凋零暮色氛圍</text>
  <rect x="172" y="52" width="136" height="90" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">第2句（溫馨反襯）</text>
  <text x="240" y="100" text-anchor="middle" font-size="11" fill="#334155">小橋・流水・人家</text>
  <text x="240" y="122" text-anchor="middle" font-size="10" fill="#92400e">他人歸宿引思鄉</text>
  <rect x="320" y="52" width="136" height="90" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="388" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">第3句（孤苦）</text>
  <text x="388" y="100" text-anchor="middle" font-size="11" fill="#475569">古道・西風・瘦馬</text>
  <text x="388" y="122" text-anchor="middle" font-size="10" fill="#64748b">羈旅疲憊孤行</text>
  <rect x="86" y="160" width="308" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">第4–5句點題：夕陽西下，斷腸人在天涯</text>
  <g class="svg-anno">
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#0f172a">寫作奧妙：中間「小橋流水人家」以樂景寫哀情，倍增遊子無家可歸之痛</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "李清照〈聲聲慢〉開頭連用「尋尋覓覓，冷冷清清，淒淒慘慘戚戚」，這三組疊字在情感表現上有何由外而內的層次推進？"
            },
            advanced: {
              focus: "[超綱延伸] 探討李清照「詞別是一家」的音律論與蘇軾「以詩為詞」的理論交鋒，以及元雜劇與明清傳奇（南戲）在戲劇結構上的演變。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 「詞別是一家」與「以詩為詞」的詞學論爭",
                  content: "李清照在〈詞論〉中批評蘇軾詞「皆句讀不葺之詩耳」，主張「詞別是一家」，強調詞必須嚴守五音協律、輕重清濁與典雅本色；相對地，蘇軾與辛棄疾將詞從歌樓酒肆的附庸解放出來，使其成為與詩文平起平坐的獨立抒情載體。這場「音樂本位（協律）」與「文學本位（拓境）」的論爭，貫穿整個宋代詞史。",
                  formula: "李清照（音樂本位・嚴守協律本色）⇄ 蘇辛（文學本位・擴大題材境界）",
                  svgCaption: "[超綱延伸] 宋代詞學本位論爭核心焦點圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宋代詞學論爭圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">宋詞美學論爭：音樂本位 vs. 文學本位</text>
  <rect x="26" y="56" width="200" height="128" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="126" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">李清照〈詞論〉</text>
  <text x="126" y="102" text-anchor="middle" font-size="11" fill="#334155">主張：詞「別是一家」</text>
  <text x="126" y="122" text-anchor="middle" font-size="11" fill="#334155">核心：嚴守音律・可歌協樂</text>
  <text x="126" y="142" text-anchor="middle" font-size="11" fill="#334155">批評蘇軾：句讀不葺之詩</text>
  <text x="126" y="164" text-anchor="middle" font-size="10" fill="#9d174d">立場：維護詞體音樂獨特性</text>
  <rect x="254" y="56" width="200" height="128" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="354" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">蘇軾・辛棄疾</text>
  <text x="354" y="102" text-anchor="middle" font-size="11" fill="#334155">主張：以詩為詞・以文為詞</text>
  <text x="354" y="122" text-anchor="middle" font-size="11" fill="#334155">核心：打破豔科・擴大題材</text>
  <text x="354" y="142" text-anchor="middle" font-size="11" fill="#334155">追求：向上一路・抒寫懷抱</text>
  <text x="354" y="164" text-anchor="middle" font-size="10" fill="#1e40af">立場：提升詞體文學尊嚴</text>
  <g class="svg-anno">
    <text x="240" y="220" text-anchor="middle" font-size="11" fill="#0f172a">歷史影響：兩派張力促使宋詞兼具「音律精微」與「氣象宏闊」雙重高峰</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 元雜劇與明清傳奇（南戲）體製演變",
                  content: "中國古典戲曲由元代北曲雜劇演進至明清南曲傳奇（如湯顯祖《牡丹亭》、孔尚任《桃花扇》），舞台結構發生全面解放：篇幅從嚴格的「四折一楔子」擴展為動輒數十「齣」；歌唱權從「一人主唱到底」解放為「各角色皆可獨唱、對唱與合唱」；韻律從剛勁北曲轉為柔婉南曲（崑腔），使複雜長篇愛情與歷史興亡得以細膩鋪展。",
                  formula: "元雜劇（4折・北曲・一人主唱）→ 明清傳奇（多齣・南曲崑腔・多人輪唱對唱）",
                  svgCaption: "[超綱延伸] 元雜劇與明清傳奇舞台結構對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="元雜劇與明清傳奇演變圖">
  <defs>
    <marker id="zh-zh2-2-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">古典戲曲體製演進：元雜劇 → 明清傳奇</text>
  <rect x="26" y="54" width="188" height="132" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="120" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">元代雜劇（北曲）</text>
  <text x="120" y="102" text-anchor="middle" font-size="11" fill="#334155">・結構：一本四折一楔子</text>
  <text x="120" y="122" text-anchor="middle" font-size="11" fill="#334155">・演唱：正末或正旦獨唱</text>
  <text x="120" y="142" text-anchor="middle" font-size="11" fill="#334155">・押韻：每折一韻到底</text>
  <text x="120" y="164" text-anchor="middle" font-size="10" fill="#92400e">例：《竇娥冤》《西廂記》</text>
  <line x1="214" y1="120" x2="260" y2="120" stroke="#4f46e5" stroke-width="2" marker-end="url(#zh-zh2-2-u2-a2-arr)"/>
  <rect x="266" y="54" width="188" height="132" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="360" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">明清傳奇（南曲）</text>
  <text x="360" y="102" text-anchor="middle" font-size="11" fill="#334155">・結構：不限齣數（數十齣）</text>
  <text x="360" y="122" text-anchor="middle" font-size="11" fill="#334155">・演唱：各腳色對唱合唱</text>
  <text x="360" y="142" text-anchor="middle" font-size="11" fill="#334155">・押韻：一齣內可換韻</text>
  <text x="360" y="164" text-anchor="middle" font-size="10" fill="#312e81">例：《牡丹亭》《桃花扇》</text>
  <g class="svg-anno">
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#0f172a">劇本稱謂提醒：元雜劇分「折」、明清傳奇分「齣」，且《西廂記》為罕見五本二十折</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼李清照在〈詞論〉中批評蘇軾詞「皆句讀不葺之詩耳」？她站在什麼美學立場？"
            }
          },
          confusions: [
            {
              title: "宋詞與元散曲格律差異對照",
              compareTable: {
                headers: ["比較項目", "宋詞", "元散曲"],
                rows: [
                  ["襯字規定", "嚴格不可加襯字", "可於正字之外自由加襯字"],
                  ["語言風格", "典雅含蓄居多（詩莊詞媚）", "口語通俗、潑辣詼諧（曲俗）"],
                  ["押韻規範", "多守平仄分押、避重韻", "平上去三聲通押、不避重韻"]
                ]
              },
              trapAlert: "看到「〈天淨沙・秋思〉」中的「天淨沙」是「曲牌」而非「詞牌」；曲牌前常標示「宮調」（如【越調】天淨沙），而詞牌前不加宮調名。"
            },
            {
              title: "「詞牌」與「詞題」常見誤判陷阱",
              compareTable: {
                headers: ["名稱範例", "詞牌（格律曲調）", "詞題（內容主題）"],
                rows: [
                  ["〈念奴嬌・赤壁懷古〉", "念奴嬌（與念奴無關）", "赤壁懷古（詠赤壁英雄）"],
                  ["〈水調歌頭・明月幾時有〉", "水調歌頭", "丙辰中秋（序文點題）"],
                  ["〈永遇樂・京口北固亭懷古〉", "永遇樂（非必寫歡樂）", "京口北固亭懷古（悲壯懷古）"]
                ]
              },
              trapAlert: "切勿望文生義！〈永遇樂〉、〈賀新郎〉等詞牌名稱看似喜慶，卻常被辛棄疾用來填寫悲壯蒼涼的報國懷古詞。"
            }
          ],
          questions: [
            {
              id: "zh-zh2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "詞體常識",
              stem: "關於宋詞的體製與名稱，下列敘述何者正確？",
              options: [
                { label: "A", text: "詞牌僅規定字數、句式、平仄與曲調，與該首詞的內容主題並無必然關聯" },
                { label: "B", text: "宋詞可以像元曲一樣在句中自由加入大量襯字，不受字數約束" },
                { label: "C", text: "凡字數在 100 字以上者稱為「小令」，58 字以內者稱為「慢詞」" },
                { label: "D", text: "宋詞又稱「詩餘」，因此全數須嚴格遵守五言或七言整齊句式" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對詞牌功能、襯字規範、小令／長調字數界線與長短句特色。"
                ],
                conceptBasis: "宋詞以長短句、不可加襯字、詞牌定格律為核心體製特徵。",
                optionAnalysis: {
                  A: "正確：詞牌是樂譜曲調名，與實際填寫的主題無必然關係。",
                  B: "錯誤：可加襯字是元曲特色，宋詞不可隨意加襯字。",
                  C: "錯誤：58 字以內為小令，91 字以上為長調（慢詞），正好說反。",
                  D: "錯誤：詞又稱「長短句」，句式參差不齊，非五七言整齊句。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "元雜劇體製",
              stem: "關於元代雜劇的舞台體製與演出規範，下列敘述何者正確？",
              options: [
                { label: "A", text: "劇本由散曲小令拼湊而成，完全不包含說白與動作指示" },
                { label: "B", text: "基本結構為一本四折（可加一楔子），全劇由正末或正旦一人主唱到底" },
                { label: "C", text: "每部雜劇動輒長達三、四十齣，且各角色均可輪流對唱與合唱" },
                { label: "D", text: "元雜劇的語言要求極端典雅古奧，嚴禁使用民間口語" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "區分元雜劇（四折一楔子、一人主唱、含曲白科）與明清傳奇（多齣、多人合唱）。"
                ],
                conceptBasis: "「一本四折、一人主唱」是元雜劇最核心的體製特徵。",
                optionAnalysis: {
                  A: "錯誤：雜劇結合曲詞、賓白與科介（動作），無科白的是散曲。",
                  B: "正確：精準描述元雜劇的結構與主唱制度。",
                  C: "錯誤：數十齣且各角色對唱合唱是明清傳奇（南戲）的特徵。",
                  D: "錯誤：元雜劇語言本色當行、善用生動民間口語與襯字。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "宋詞閱讀",
              passage: {
                title: "蘇軾〈念奴嬌・赤壁懷古〉節錄（公共領域）",
                meta: "北宋・蘇軾",
                blocks: [
                  {
                    label: "原文",
                    body: "大江東去，浪淘盡、千古風流人物。故壘西邊，人道是、三國周郎赤壁。亂石穿空，驚濤拍岸，捲起千堆雪。江山如畫，一時多少豪傑。……故國神遊，多情應笑我，早生華髮。人生如夢，一尊還酹江月。"
                  }
                ]
              },
              stem: "依據選詞，蘇軾從開篇「大江東去」的壯闊英雄懷想，轉至結尾「人生如夢，一尊還酹江月」，呈現出何種心境轉折？",
              options: [
                { label: "A", text: "徹底否定周瑜的歷史功業，認為歷史人物全無價值" },
                { label: "B", text: "因自傷早生華髮而陷入徹底絕望，決定從此隱居絕食" },
                { label: "C", text: "由仰慕少年英雄反照自身年華老去之感慨，最終化為舉杯敬江月的曠達超脫" },
                { label: "D", text: "展現對朝廷黨爭的激烈怒火，誓言領兵重返赤壁開戰" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "上片寫長江滾滾、赤壁雄姿與周瑜少年得志；下片反觀自身貶謫黃州、早生華髮。",
                  "結句「人生如夢，一尊還酹江月」將失落昇華為與永恆自然共飲的豁達。"
                ],
                conceptBasis: "蘇軾豪放詞不僅在壯闊景語，更在「悲而不傷、化鬱為曠」的生命哲思。",
                optionAnalysis: {
                  A: "錯誤：詞中對周瑜充滿欽慕讚嘆，毫無否定之意。",
                  B: "錯誤：雖有自嘲失意，但結尾以酒酹月展現的是曠達而非絕望。",
                  C: "正確：完整掌握從「英雄壯闊→自傷華髮→曠達超脫」的情感弧線。",
                  D: "錯誤：全詞無領兵開戰之意，屬懷古抒懷與人生體悟。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "宋詞閱讀",
              passage: {
                title: "李清照〈聲聲慢〉節錄（公共領域）",
                meta: "南宋・李清照",
                blocks: [
                  {
                    label: "原文",
                    body: "尋尋覓覓，冷冷清清，淒淒慘慘戚戚。乍暖還寒時候，最難將息。三杯兩盞淡酒，怎敵他、晚來風急？雁過也，正傷心，卻是舊時相識。……梧桐更兼細雨，到黃昏、點點滴滴。這次第，怎一個愁字了得！"
                  }
                ]
              },
              stem: "關於李清照〈聲聲慢〉開頭十四疊字與全詞寫作手法的分析，下列何者最精準？",
              options: [
                { label: "A", text: "十四疊字純粹是為了湊足詞牌字數，缺乏實質情感層次" },
                { label: "B", text: "「三杯兩盞淡酒」指酒質極劣，表現作者對南宋釀酒工藝的不滿" },
                { label: "C", text: "「雁過也，正傷心，卻是舊時相識」表達看到候鳥歸來後的喜悅歡欣" },
                { label: "D", text: "疊字由動作「尋覓」推向環境「冷清」再直刺內心「淒慘戚戚」，並以淡酒、秋風、過雁與梧桐細雨層層疊加亡國喪夫之痛" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "拆解三層疊字：尋尋覓覓（失落動作）→ 冷冷清清（孤寂空間）→ 淒淒慘慘戚戚（心靈劇痛）。",
                  "理解「淡酒」非酒淡，乃愁太濃而酒不能解；「舊時相識」之北雁勾起靖康南渡前的家國舊憶。"
                ],
                conceptBasis: "李清照南渡後詞作善以白描口語與層遞意象，將深沉國破家亡之悲寫得哀婉動人。",
                optionAnalysis: {
                  A: "錯誤：十四疊字被譽為詞史「公孫大娘舞劍手」，情感層次極為精密。",
                  B: "錯誤：「淡酒」是因愁苦深重而覺酒力不敵晚風，非批評釀酒技術。",
                  C: "錯誤：見北來舊雁反增故國淪喪、親人已逝的傷痛，絕非喜悅。",
                  D: "正確：精確解析疊字由外而內的遞進與全篇物象層層渲染之功。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "元曲閱讀",
              passage: {
                title: "馬致遠【越調】〈天淨沙・秋思〉（公共領域）",
                meta: "元・馬致遠（散曲小令）",
                blocks: [
                  {
                    label: "原文",
                    body: "枯藤老樹昏鴉，小橋流水人家，古道西風瘦馬。夕陽西下，斷腸人在天涯。"
                  }
                ]
              },
              stem: "關於這首元代散曲小令的結構與修辭特色，下列敘述何者正確？",
              options: [
                { label: "A", text: "「小橋流水人家」以安適溫馨的畫面反襯遊子漂泊無依，屬「以樂景寫哀」" },
                { label: "B", text: "「越調」是這首曲的題目，「秋思」是規定音樂曲調的曲牌名" },
                { label: "C", text: "前三句密集使用九個強烈動詞，營造出快節奏的追逐打鬥感" },
                { label: "D", text: "本曲為元雜劇的第四折高潮唱段，需配合多名角色輪流對唱" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識結構：【越調】為宮調名，〈天淨沙〉為曲牌名，〈秋思〉為曲題。",
                  "分析意象：前三句全為純名詞組（無動詞），其中「小橋流水人家」的溫馨恰反襯漂泊之悲。"
                ],
                conceptBasis: "〈天淨沙・秋思〉展現元散曲極致的意象凝練與反襯藝術。",
                optionAnalysis: {
                  A: "正確：見他人溫馨家園，益發凸顯自身天涯孤旅的斷腸之痛。",
                  B: "錯誤：「越調」是宮調，「天淨沙」是曲牌，「秋思」才是題目。",
                  C: "錯誤：前三句全由名詞與修飾語組成，完全沒有動詞。",
                  D: "錯誤：本篇為獨立清唱的「散曲小令」，非元雜劇唱段。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "流派辨析",
              stem: "關於宋詞豪放派與婉約派的比較，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "蘇軾與辛棄疾並稱「蘇辛」，為宋詞豪放派的兩大代表人物" },
                { label: "B", text: "豪放派詞人終生只寫戰爭與豪情，從未創作過任何細膩婉轉的抒情詞作" },
                { label: "C", text: "柳永大力發展長調慢詞，善用鋪敘白描與市民口語刻畫羈旅行役之情" },
                { label: "D", text: "李清照以南渡為界，前期詞作清麗明快，後期則融入家國滄桑而轉趨沉鬱哀婉" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "檢視豪放派詞人的創作多元性：蘇軾〈江城子〉（「十年生死兩茫茫」）、〈蝶戀花〉，辛棄疾〈青玉案・元夕〉皆極富婉約柔情。"
                ],
                conceptBasis: "豪放與婉約是風格歸類，大詞人往往兼擅兩長，不可過度簡化貼標籤。",
                optionAnalysis: {
                  A: "不選（敘述正確）：「蘇辛」為豪放派公認雙峰。",
                  B: "正確（本敘述錯誤）：蘇軾與辛棄疾皆有極為動人的婉約深情名篇，並非只寫戰爭豪情。",
                  C: "不選（敘述正確）：柳永對長調慢詞與市井題材的開拓貢獻極大。",
                  D: "不選（敘述正確）：靖康之難使李清照詞風由清麗轉為深沉悲苦。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・詞史對讀",
              passage: {
                title: "[超綱延伸] 辛棄疾〈永遇樂・京口北固亭懷古〉節錄（公共領域）",
                meta: "南宋・辛棄疾",
                blocks: [
                  {
                    label: "原文",
                    body: "千古江山，英雄無覓，孫仲謀處。舞榭歌臺，風流總被，雨打風吹去。斜陽草樹，尋常巷陌，人道寄奴曾住。想當年，金戈鐵馬，氣吞萬里如虎。……憑誰問：廉頗老矣，尚能飯否？"
                  }
                ]
              },
              stem: "[超綱延伸] 辛棄疾在本詞密集驅遣孫權、劉裕（寄奴）、廉頗等歷史典故，這種「以文為詞、掉書袋」的筆法在南宋歷史語境下產生了何種藝術張力？",
              options: [
                { label: "A", text: "意在炫耀博學多聞，與南宋當下的政治軍事局勢毫無關聯" },
                { label: "B", text: "藉廉頗之典向朝廷表明自己年老體衰，懇請立刻准予辭官歸隱" },
                { label: "C", text: "透過歷代英雄與當朝苟安的對照，以及自比老將廉頗仍思報國，把個人懷才不遇與家國沉痛融鑄為厚重史詩感" },
                { label: "D", text: "遵循李清照「詞別是一家」的柔婉音律規範，刻意淡化詞中的政治意識" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解析典故脈絡：孫權坐斷東南、劉裕北伐氣吞萬里→映襯南宋朝廷偏安；末句以廉頗自比→表達雖老猶堪大用卻無人問津的悲憤。",
                  "理解辛詞特質：將史事典故化為情感炸藥，非無病呻吟地堆砌學問。"
                ],
                conceptBasis: "辛棄疾善用歷史典故建構「今昔對照」與「自況悲慨」，將豪放詞推向沉鬱頓挫的新境。",
                optionAnalysis: {
                  A: "錯誤：全詞緊扣南宋韓侂冑冒進北伐與朝廷用人不當的時局憂思。",
                  B: "錯誤：廉頗「一飯斗米，肉十斤，被甲上馬，以示尚可用」，辛棄疾意在表達仍堪報國卻苦無機會。",
                  C: "正確：準確指出用典如何建構歷史厚度與壯志難酬的悲憤張力。",
                  D: "錯誤：本詞氣勢雄渾、政治關懷極強，正與柔婉豔科背道而馳。"
                }
              }
            },
            {
              id: "zh-zh2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・戲曲史比較",
              stem: "[超綱延伸] 若比較元代雜劇（如關漢卿《竇娥冤》）與明清傳奇（如湯顯祖《牡丹亭》）在舞台美學上的差異，下列敘述何者最準確？",
              options: [
                { label: "A", text: "元雜劇多以數十齣呈現宏大結構，明清傳奇則嚴格限於四折之內" },
                { label: "B", text: "元雜劇由多位角色輪流對唱合唱，明清傳奇改為僅限單一主角獨唱" },
                { label: "C", text: "兩者皆完全沒有音樂伴奏，屬於純粹念白的話劇形式" },
                { label: "D", text: "元雜劇以四折北曲、一人主唱凝縮尖銳社會衝突；明清傳奇以多齣南曲、多人對唱鋪展細膩綿長的情感與歷史畫卷" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "核對兩者在「篇幅單位（折 vs. 齣）」、「唱腔系統（北曲 vs. 南曲）」、「主唱規則（一人主唱 vs. 多人輪唱）」上的系統性差異。"
                ],
                conceptBasis: "體製決定敘事容量：元雜劇緊湊銳利，明清傳奇舒緩綿長。",
                optionAnalysis: {
                  A: "錯誤：篇幅規則正好顛倒。",
                  B: "錯誤：演唱規則正好顛倒。",
                  C: "錯誤：中國古典戲曲皆為「以歌舞演故事」的音樂劇傳統。",
                  D: "正確：精準概括體製結構與舞台美學之間的因果關聯。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二下 Ch6：章回小說、現代詩散文與圖表統整閱讀
           ================================================================ */
        {
          id: "zh2-2-u3",
          gradeId: "zh2",
          gradeLabel: "高二",
          semesterId: "zh2-2",
          semesterLabel: "二下",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch6",
          title: "章回小說、現代詩散文與圖表統整閱讀",
          subtitle: "《紅樓夢》《水滸》《儒林外史》公版選讀、現代敘事視角與跨文本圖表素養",
          examTags: ["明清章回小說", "白話諷刺藝術", "敘事視角", "現代詩意象", "圖表非連續文本"],
          summary: "從宋元話本演進至明清白話章回小說高峰，精讀《水滸傳》、《儒林外史》與《紅樓夢》的人物塑造與諷刺筆法，並銜接現代文學敘事視角與學測高頻的跨文本圖表整合閱讀策略。",
          lessons: {
            basic: {
              focus: "認識明清白話章回小說的體製特徵與四大奇書／《紅樓夢》《儒林外史》的定位，並掌握敘事視角的基本分類。",
              keyPoints: [
                {
                  heading: "明清白話章回小說的體製與經典系譜",
                  content: "章回小說源於宋元說話人的「話本」，保留了「分回標目（工整對偶回目）」、「開篇詩詞引子」、「欲知後事如何，且聽下回分解」的說書痕跡。明代四大奇書為《三國演義》（歷史演義）、《水滸傳》（英雄傳奇）、《西遊記》（神魔奇幻）、《金瓶梅》（世情寫實）；清代則以吳敬梓《儒林外史》（諷刺科舉）與曹雪芹《紅樓夢》（世情悲劇巔峰）登峰造極。",
                  formula: "宋元話本 → 明四大奇書（三國・水滸・西遊・金瓶梅）→ 清雙峰（儒林外史・紅樓夢）",
                  svgCaption: "中國古典白話章回小說系譜與四大體裁分類",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="明清章回小說系譜圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">明清白話章回小說經典系譜</text>
  <rect x="20" y="52" width="104" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="72" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">歷史・英雄</text>
  <text x="72" y="100" text-anchor="middle" font-size="11" fill="#334155">《三國演義》</text>
  <text x="72" y="120" text-anchor="middle" font-size="11" fill="#334155">《水滸傳》</text>
  <text x="72" y="144" text-anchor="middle" font-size="10" fill="#92400e">集體世代累積</text>
  <rect x="132" y="52" width="104" height="122" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="184" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">神魔奇幻</text>
  <text x="184" y="100" text-anchor="middle" font-size="11" fill="#334155">《西遊記》</text>
  <text x="184" y="120" text-anchor="middle" font-size="11" fill="#334155">吳承恩</text>
  <text x="184" y="144" text-anchor="middle" font-size="10" fill="#075985">奇幻寓言詼諧</text>
  <rect x="244" y="52" width="104" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="296" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">科舉諷刺</text>
  <text x="296" y="100" text-anchor="middle" font-size="11" fill="#334155">《儒林外史》</text>
  <text x="296" y="120" text-anchor="middle" font-size="11" fill="#334155">吳敬梓</text>
  <text x="296" y="144" text-anchor="middle" font-size="10" fill="#166534">戚而能諧・婉諷</text>
  <rect x="356" y="52" width="104" height="122" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="408" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">世情巔峰</text>
  <text x="408" y="100" text-anchor="middle" font-size="11" fill="#334155">《金瓶梅》</text>
  <text x="408" y="120" text-anchor="middle" font-size="11" fill="#334155">《紅樓夢》</text>
  <text x="408" y="144" text-anchor="middle" font-size="10" fill="#881337">文人獨創高峰</text>
  <g class="svg-anno">
    <text x="240" y="214" text-anchor="middle" font-size="11" fill="#0f172a">演進脈絡：由「說書集體演繹」走向「文人獨立創作與深度心理寫實」</text>
  </g>
</svg>`
                },
                {
                  heading: "現代小說與散文的「敘事視角」光譜",
                  content: "分析古典與現代文本時，判別「誰在看、誰在說」至關重要：(1) 第一人稱「我」視角：親切真實，但資訊受限於敘事者自身（有時為不可靠敘事者）；(2) 第三人稱全知視角：如《三國演義》《紅樓夢》常見，可自由進出多位角色內心；(3) 第三人稱限制視角：鏡頭緊跟單一角色，製造懸疑感與代入感。",
                  formula: "第一人稱（主觀親切・受限）｜ 第三人稱全知（宏觀全景）｜ 第三人稱限制（聚焦懸疑）",
                  svgCaption: "文學敘事三大視角與資訊視野比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文學敘事視角比較圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">敘事視角三類型與閱讀效果</text>
  <rect x="24" y="54" width="136" height="128" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="92" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">第一人稱「我」</text>
  <text x="92" y="102" text-anchor="middle" font-size="11" fill="#334155">視野：僅見「我」所知</text>
  <text x="92" y="122" text-anchor="middle" font-size="11" fill="#334155">優點：親切感強</text>
  <text x="92" y="142" text-anchor="middle" font-size="11" fill="#334155">提醒：可能帶偏見</text>
  <text x="92" y="164" text-anchor="middle" font-size="10" fill="#1e40af">例：〈項脊軒志〉</text>
  <rect x="172" y="54" width="136" height="128" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">第三人稱全知</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#334155">視野：上帝俯瞰全景</text>
  <text x="240" y="122" text-anchor="middle" font-size="11" fill="#334155">優點：穿梭多人內心</text>
  <text x="240" y="142" text-anchor="middle" font-size="11" fill="#334155">常用：長篇史詩家族</text>
  <text x="240" y="164" text-anchor="middle" font-size="10" fill="#166534">例：《三國》《水滸》</text>
  <rect x="320" y="54" width="136" height="128" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="388" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">第三人稱限制</text>
  <text x="388" y="102" text-anchor="middle" font-size="11" fill="#334155">視野：鎖定單一角色</text>
  <text x="388" y="122" text-anchor="middle" font-size="11" fill="#334155">優點：懸疑與代入感</text>
  <text x="388" y="142" text-anchor="middle" font-size="11" fill="#334155">常用：現代短篇小說</text>
  <text x="388" y="164" text-anchor="middle" font-size="10" fill="#92400e">例：劉姥姥進大觀園</text>
  <g class="svg-anno">
    <text x="240" y="220" text-anchor="middle" font-size="11" fill="#0f172a">細讀關鍵：曹雪芹常在全知框架下切換「劉姥姥／林黛玉」的聚焦鏡頭</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼《紅樓夢》寫林黛玉初進賈府或劉姥姥進大觀園時，刻意透過「外來者的眼睛」來介紹榮國府？"
            },
            standard: {
              focus: "精析《儒林外史》「戚而能諧、婉而多諷」的諷刺技法、《紅樓夢》的人物性格刻畫，以及學測「非連續圖表＋長文」的統整解題流程。",
              keyPoints: [
                {
                  heading: "《儒林外史》與《紅樓夢》的細節白描與諷刺藝術",
                  content: "《儒林外史》寫范進中舉發瘋、胡屠戶前倨後恭，作者不直接斥罵，而是透過「屠戶把銀子攥在手裡緊緊的，把拳頭舒過來」等動作細節，讓勢利醜態自我暴露，達到「戚而能諧、婉而多諷」之境；《紅樓夢》則藉「未見其人，先聞其聲」的王熙鳳、率真機智的劉姥姥，以高度個性化的對話與細節撐起龐大家族浮世繪。",
                  formula: "不直接說教批評 ＋ 精準動作與口語白描 ＝ 角色自曝其性（高明寫實）",
                  svgCaption: "《儒林外史》〈范進中舉〉前後態度反轉對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="范進中舉人物態度反轉圖">
  <defs>
    <marker id="zh-zh2-2-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《儒林外史》〈范進中舉〉勢利反轉白描</text>
  <rect x="26" y="54" width="188" height="128" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="120" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">中舉前（窮秀才）</text>
  <text x="120" y="102" text-anchor="middle" font-size="11" fill="#475569">胡屠戶稱：現世寶、窮鬼</text>
  <text x="120" y="122" text-anchor="middle" font-size="11" fill="#475569">動作：橫披衣服、唾罵</text>
  <text x="120" y="142" text-anchor="middle" font-size="11" fill="#475569">鄉紳張靜齋：從無往來</text>
  <text x="120" y="164" text-anchor="middle" font-size="10" fill="#64748b">（冷酷輕蔑的世態）</text>
  <line x1="214" y1="118" x2="260" y2="118" stroke="#dc2626" stroke-width="2" marker-end="url(#zh-zh2-2-u3-s1-arr)"/>
  <rect x="266" y="54" width="188" height="128" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="360" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">中舉後（范老爺）</text>
  <text x="360" y="102" text-anchor="middle" font-size="11" fill="#334155">胡屠戶稱：文曲星、賢婿</text>
  <text x="360" y="122" text-anchor="middle" font-size="11" fill="#334155">動作：替扯衣襟、攥銀推辭</text>
  <text x="360" y="142" text-anchor="middle" font-size="11" fill="#334155">張靜齋：親臨送屋送銀</text>
  <text x="360" y="164" text-anchor="middle" font-size="10" fill="#92400e">（趨炎附勢的極致諷刺）</text>
  <g class="svg-anno">
    <text x="240" y="218" text-anchor="middle" font-size="11" fill="#0f172a">批判核心：科舉制度不僅扭曲讀書人心智，更腐蝕整個社會的人情價值</text>
  </g>
</svg>`
                },
                {
                  heading: "跨文本與圖表統整閱讀（學測素養解題三步）",
                  content: "108 課綱學測高度重視「非連續文本（統計圖表、流程圖、年代對照表）＋ 連續長文」的整合判讀。解題三步驟：(1) 先讀圖表標題、座標軸單位與圖例，避開「比例 vs. 總數」陷阱；(2) 將圖表趨勢與文字論點交叉比對，區分「直接數據事實」與「推論原因」；(3) 留意無中生有、過度推論與因果倒置的干擾項。",
                  formula: "步驟1 讀軸與單位 → 步驟2 圖文交叉印證 → 步驟3 抓出「過度推論／因果倒置」陷阱",
                  svgCaption: "跨文本與圖表統整閱讀三步驟檢核流程",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圖表統整閱讀三步驟圖">
  <defs>
    <marker id="zh-zh2-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">圖表與多文本素養閱讀三步策略</text>
  <rect x="20" y="56" width="128" height="118" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="84" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 定位圖表規格</text>
  <text x="84" y="102" text-anchor="middle" font-size="11" fill="#334155">看標題・橫縱軸</text>
  <text x="84" y="122" text-anchor="middle" font-size="11" fill="#334155">辨「百分比 vs 數值」</text>
  <text x="84" y="142" text-anchor="middle" font-size="11" fill="#334155">找極值與轉折點</text>
  <line x1="148" y1="115" x2="174" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#zh-zh2-2-u3-s2-arr)"/>
  <rect x="176" y="56" width="128" height="118" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
  <text x="240" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">2. 圖文交叉對照</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#334155">圖表呈現「現象」</text>
  <text x="240" y="122" text-anchor="middle" font-size="11" fill="#334155">文本解釋「成因」</text>
  <text x="240" y="142" text-anchor="middle" font-size="11" fill="#334155">核對異同與補充</text>
  <line x1="304" y1="115" x2="330" y2="115" stroke="#0f766e" stroke-width="2" marker-end="url(#zh-zh2-2-u3-s2-arr)"/>
  <rect x="332" y="56" width="128" height="118" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="396" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">3. 排雷常見陷阱</text>
  <text x="396" y="102" text-anchor="middle" font-size="11" fill="#334155">・相關誤作因果</text>
  <text x="396" y="122" text-anchor="middle" font-size="11" fill="#334155">・範圍以偏概全</text>
  <text x="396" y="142" text-anchor="middle" font-size="11" fill="#334155">・時間區間錯置</text>
  <g class="svg-anno">
    <text x="240" y="214" text-anchor="middle" font-size="11" fill="#0f172a">高分心法：圖表僅能證實「相關與趨勢」，除非文本明言，否則勿輕下因果定論</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在閱讀「圖表＋論說文」題組時，為何「A 曲線與 B 曲線同步上升」不能直接推論「A 導致 B」？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析《紅樓夢》「草蛇灰線，伏脈千里」的網狀悲劇結構，以及現代詩「陌生化」與跨感官通感（移覺）的深度解讀。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 《紅樓夢》的判詞伏筆與「盛極而衰」複調結構",
                  content: "不同於《三國》《水滸》的線性單線推進，《紅樓夢》採網狀複調結構：第五回賈寶玉夢遊太虛幻境，透過「金陵十二釵判詞」與〈紅樓夢〉十二支曲，預先劇透所有核心人物的悲劇命運。隨後作者刻意在元妃省親、大觀園詩社等極致繁華場景中埋下「草蛇灰線」的衰敗徵兆，讓讀者帶著宿命預知感觀看盛世崩塌，悲劇力量倍增。",
                  formula: "太虛幻境判詞（宿命預告）＋ 繁華日常伏筆（草蛇灰線）＝ 盛極而衰的悲劇張力",
                  svgCaption: "[超綱延伸] 《紅樓夢》宿命預告與繁華衰敗雙軌結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紅樓夢複調結構圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《紅樓夢》「草蛇灰線」悲劇結構</text>
  <rect x="30" y="52" width="420" height="44" rx="8" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">第五回太虛幻境：金陵十二釵判詞與曲文（宿命總綱）</text>
  <rect x="30" y="114" width="194" height="80" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">表層繁華（盛）</text>
  <text x="127" y="160" text-anchor="middle" font-size="11" fill="#334155">元妃省親・大觀園詩社</text>
  <text x="127" y="180" text-anchor="middle" font-size="11" fill="#334155">鮮花著錦・烈火烹油</text>
  <rect x="256" y="114" width="194" height="80" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">暗線危機（衰）</text>
  <text x="353" y="160" text-anchor="middle" font-size="11" fill="#334155">秦可卿託夢・財政透支</text>
  <text x="353" y="180" text-anchor="middle" font-size="11" fill="#334155">抄檢大觀園・白茫茫大地</text>
  <g class="svg-anno">
    <text x="240" y="228" text-anchor="middle" font-size="11" fill="#0f172a">敘事美學：預告結局非但未減弱懸疑，反而讓繁華場景籠罩無可挽回的蒼涼</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 現代詩「陌生化」與跨感官移覺解讀",
                  content: "現代詩擺脫古典格律束縛，常透過「陌生化」（打破日常語言習慣，迫使讀者重新感知世界）、「跳躍剪接」（省略過渡因果）與「移覺／通感」（將視覺、聽覺、觸覺、味覺互相轉換，如「脆亮的日光」、「苦澀的藍色」）開拓多義空間。解讀現代詩忌逐字死譯，應先鎖定「核心意象群的情感色調」與「主體姿態」。",
                  formula: "現代詩解碼三鑰：陌生化詞組 ＋ 移覺（感官互通）＋ 意象群整體情感色調",
                  svgCaption: "[超綱延伸] 現代詩陌生化與感官移覺解碼模型",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現代詩陌生化與移覺解碼圖">
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">現代詩意象解碼三大核心機制</text>
  <rect x="24" y="54" width="136" height="126" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="92" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">陌生化語言</text>
  <text x="92" y="102" text-anchor="middle" font-size="11" fill="#334155">打破慣常搭配</text>
  <text x="92" y="122" text-anchor="middle" font-size="11" fill="#334155">喚醒遲鈍知覺</text>
  <text x="92" y="146" text-anchor="middle" font-size="10" fill="#075985">例：「把黃昏摺進信封」</text>
  <rect x="172" y="54" width="136" height="126" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="240" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">跨感官移覺</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#334155">視・聽・觸・味互通</text>
  <text x="240" y="122" text-anchor="middle" font-size="11" fill="#334155">放大感知密度</text>
  <text x="240" y="146" text-anchor="middle" font-size="10" fill="#9d174d">例：「鐘聲滴落成微溫」</text>
  <rect x="320" y="54" width="136" height="126" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="388" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">留白與跳接</text>
  <text x="388" y="102" text-anchor="middle" font-size="11" fill="#334155">省去邏輯連接詞</text>
  <text x="388" y="122" text-anchor="middle" font-size="11" fill="#334155">由意象群共構主旨</text>
  <text x="388" y="146" text-anchor="middle" font-size="10" fill="#065f46">忌逐字死譯・重整體</text>
  <g class="svg-anno">
    <text x="240" y="218" text-anchor="middle" font-size="11" fill="#0f172a">閱讀策略：先抓全詩重複意象與情感色調，再回推奇特句子的象徵功能</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何《紅樓夢》在第五回就透過判詞提前揭露眾人結局，卻不會破壞讀者的閱讀興致？"
            }
          },
          confusions: [
            {
              title: "明清四大奇書與《紅樓夢》《儒林外史》歸類辨析",
              compareTable: {
                headers: ["作品名稱", "成書朝代與作者", "核心題材與地位"],
                rows: [
                  ["《三國演義》《水滸傳》", "明初（羅貫中／施耐庵）", "歷史演義／英雄傳奇，皆屬明四大奇書"],
                  ["《西遊記》《金瓶梅》", "明代（吳承恩／蘭陵笑笑生）", "神魔奇幻／世情寫實，皆屬明四大奇書"],
                  ["《儒林外史》《紅樓夢》", "清代（吳敬梓／曹雪芹）", "科舉諷刺／世情悲劇巔峰（非明四大奇書）"]
                ]
              },
              trapAlert: "「明代四大奇書」不包含《紅樓夢》！《紅樓夢》是清代作品，後世才將它取代《金瓶梅》並稱為「中國古典四大名著」。"
            },
            {
              title: "《儒林外史》結構特徵與一般長篇小說之別",
              compareTable: {
                headers: ["結構維度", "一般長篇章回（如《紅樓夢》）", "《儒林外史》"],
                rows: [
                  ["主角貫穿", "有固定核心主角與家族主線", "無貫穿全書的固定主角，人物此起彼落"],
                  ["章回串聯", "環環相扣、前後因果緊密", "雖云長篇，頗同短製（如連環珠串聯百態）"]
                ]
              },
              trapAlert: "魯迅評《儒林外史》「雖云長篇，頗同短製」，指的就是它以「科舉腐蝕士風」為共同主題，由一個個相對獨立的儒林人物故事接力串成全景。"
            }
          ],
          questions: [
            {
              id: "zh-zh2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文學常識",
              stem: "關於明清白話章回小說的文學史定位，下列敘述何者正確？",
              options: [
                { label: "A", text: "明代「四大奇書」為《三國演義》《水滸傳》《西遊記》《金瓶梅》，《紅樓夢》為清代作品" },
                { label: "B", text: "《儒林外史》由明代施耐庵撰寫，主要歌頌八股科舉制度選賢與能的公正性" },
                { label: "C", text: "明清章回小說全數以嚴格典雅的先秦文言寫成，絕不使用口語白話" },
                { label: "D", text: "《水滸傳》的體裁為清代筆記文言志怪，與宋元說書話本毫無淵源" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對四大奇書名單（三國、水滸、西遊、金瓶梅）與清代《儒林外史》《紅樓夢》的朝代與作者。"
                ],
                conceptBasis: "明清章回小說由宋元白話話本演化而來，以白話寫實見長。",
                optionAnalysis: {
                  A: "正確：精準區分明代四大奇書與清代《紅樓夢》。",
                  B: "錯誤：《儒林外史》為清代吳敬梓所作，核心在諷刺科舉毒害。",
                  C: "錯誤：章回小說屬白話文學系統，善用鮮活口語。",
                  D: "錯誤：《水滸傳》為明代白話章回英雄小說，深承宋元話本傳統。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "敘事視角",
              stem: "若一篇現代短篇小說以第三人稱「他」敘述，但讀者始終只能透過「他」的所見所聞與猜測來推敲事件真相，無法直接得知其他角色的秘密想法，這屬於何種敘事視角？",
              options: [
                { label: "A", text: "第一人稱自傳視角" },
                { label: "B", text: "第三人稱限制（聚焦）視角" },
                { label: "C", text: "第三人稱上帝全知視角" },
                { label: "D", text: "第二人稱書信對話視角" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識人稱：使用「他」即為第三人稱。",
                  "辨識視野範圍：僅鎖定單一角色所見所思，故為「限制（聚焦）視角」。"
                ],
                conceptBasis: "第三人稱限制視角兼具客觀距離與單一焦點懸疑感，為現代小說常見技法。",
                optionAnalysis: {
                  A: "錯誤：第一人稱應使用「我」。",
                  B: "正確：人稱與視野限制條件完全吻合。",
                  C: "錯誤：全知視角可自由進出所有角色內心，不受單一角色限制。",
                  D: "錯誤：第二人稱應使用「你」。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "章回小說閱讀",
              passage: {
                title: "《紅樓夢》第三回〈林黛玉進賈府〉節錄（公共領域）",
                meta: "清・曹雪芹",
                blocks: [
                  {
                    label: "原文",
                    body: "一語未了，只聽後院中有人笑聲，說：「我來遲了，不曾迎接遠客！」黛玉納罕道：「這些人個個皆斂聲屏氣，恭肅嚴整如此，這來者係誰，這樣放誕無禮？」心下想時，只見一群媳婦丫鬟圍擁著一個人從後房門進來。這個人打扮與眾姑娘不同，彩繡輝煌，恍若神妃仙子。"
                  }
                ]
              },
              stem: "依據選文，曹雪芹安排王熙鳳「未見其人，先聞其聲」的出場方式，並借林黛玉的心理「納罕」側面映襯，最主要凸顯了王熙鳳何種特質？",
              options: [
                { label: "A", text: "生性怯懦內向，在賈府中毫無實權與地位" },
                { label: "B", text: "不諳待客禮節，因迷路遲到而感到萬分羞愧" },
                { label: "C", text: "潑辣張揚、精明強勢，且在賈府備受賈母寵愛而擁有特殊當家地位" },
                { label: "D", text: "刻意與林黛玉結怨，故以大笑聲嚇阻初來乍到的表妹" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對比全場氛圍：眾人皆「斂聲屏氣，恭肅嚴整」，唯有王熙鳳人未到、笑聲先至。",
                  "解讀「彩繡輝煌、一群媳婦丫鬟圍擁」：凸顯其受寵得勢、精明張揚的管家地位。"
                ],
                conceptBasis: "《紅樓夢》擅長透過初入者（林黛玉）的聚焦視角與反差對比，立體刻畫核心人物。",
                optionAnalysis: {
                  A: "錯誤：與其眾星拱月、高調張揚的氣場完全相反。",
                  B: "錯誤：她「笑聲」先至且從容不迫，毫無羞愧之意。",
                  C: "正確：從眾人屏息與她放誕喧笑的反差，瞬間立起鳳姐潑辣掌權的鮮明形象。",
                  D: "錯誤：下文鳳姐立刻熱情拉手讚美黛玉，並無刻意結怨之意。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "章回小說閱讀",
              passage: {
                title: "《水滸傳》〈魯提轄拳打鎮關西〉節錄（公共領域）",
                meta: "明・施耐庵",
                blocks: [
                  {
                    label: "原文",
                    body: "魯達尋思道：「俺只指望痛打這廝一頓，不想三拳真個打死了他。灑家須吃官司，又沒人送飯，不如及早撒開。」拔步便走，回頭指著鄭屠屍道：「你詐死，灑家和你慢慢理會！」一頭罵，一頭大踏步去了。"
                  }
                ]
              },
              stem: "選文中，魯達失手打死鎮關西後，竟回頭指著屍體大罵「你詐死，灑家和你慢慢理會」，這處細節展現了魯達何種性格層次？",
              options: [
                { label: "A", text: "神智錯亂，完全無法分辨對手已經死亡" },
                { label: "B", text: "生性殘忍嗜血，刻意在眾人面前炫耀殺人武功" },
                { label: "C", text: "膽小怕事、懦弱無能，企圖推卸責任給旁觀百姓" },
                { label: "D", text: "粗中有細、機智果斷，藉「詐死」之語拖延街坊報官時間以從容脫身" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "注意內心獨白：「不想三拳真個打死了他。灑家須吃官司……不如及早撒開」，證明他非常清醒。",
                  "分析對外台詞：「你詐死」是故意說給圍觀街坊聽的障眼法，避免眾人立刻攔阻或報官。"
                ],
                conceptBasis: "《水滸傳》人物塑造忌扁平化，魯達疾惡如仇卻「粗中有細」，極具真實感。",
                optionAnalysis: {
                  A: "錯誤：他內心明確知道「真個打死了他」，並未神智錯亂。",
                  B: "錯誤：他原只「指望痛打一頓」，並非嗜血炫耀。",
                  C: "錯誤：他挺身救金氏父女展現大勇，此處逃離是冷靜應變而非懦弱。",
                  D: "正確：一內心清醒、一外在佯罵，精準呈現魯達「粗中有細」的機智。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "圖表素養閱讀",
              passage: {
                title: "現代跨文本閱讀：高中生紙本與數位閱讀習慣調查（原創）",
                meta: "資料整合：文本說明＋統計摘要",
                blocks: [
                  {
                    label: "調查文本",
                    body: "某教育研究團隊追蹤國內高中生連續五年（2021–2025）課外閱讀習慣，發現「每日純紙本長篇閱讀超過 30 分鐘」的比例由 38% 緩步降至 26%；同一時期，「每日以手機瀏覽短文、社群懶人包與影音字幕」的比例則由 62% 攀升至 84%。研究團隊進一步訪談指出，多數受訪學生並非「完全不讀字」，而是將閱讀時間切割為通勤與課間的零碎片段；但受限於螢幕頻繁跳轉通知，學生在進行 1,500 字以上論說文的「深層論點辨析」測驗時，平均正確率顯著低於紙本長篇閱讀組。"
                  },
                  {
                    label: "統計摘要表",
                    body: "【2021年】紙本長篇≥30分：38%｜手機碎片閱讀：62%｜長文深層辨析平均分：78分\n【2023年】紙本長篇≥30分：31%｜手機碎片閱讀：75%｜長文深層辨析平均分：73分\n【2025年】紙本長篇≥30分：26%｜手機碎片閱讀：84%｜長文深層辨析平均分：69分"
                  }
                ]
              },
              stem: "綜合調查文本與統計摘要表，下列推論何者最符合資料內容？",
              options: [
                { label: "A", text: "2021 至 2025 年間高中生並未停止接觸文字，但碎片化與通知干擾可能削弱長文深層辨析表現" },
                { label: "B", text: "2025 年有高達 84% 的高中生全年完全沒有翻開過任何一本紙本書" },
                { label: "C", text: "只要全面禁止高中生使用手機，長文深層辨析平均分必定立即回升至 100 分" },
                { label: "D", text: "統計資料顯示手機碎片閱讀比例與長文深層辨析平均分呈現高度正相關" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對文本：學生「並非完全不讀字」，而是轉向零碎片段；螢幕通知干擾與深層辨析下降同時發生。",
                  "核對數據：手機碎片閱讀從 62% 升至 84%，長文辨析平均分從 78 降至 69（負相關）。"
                ],
                conceptBasis: "圖表整合題須嚴守「數據邊界」，拒絕過度推論與極端全稱。",
                optionAnalysis: {
                  A: "正確：完整整合文本訪談結果與五年趨勢數據，措辭嚴謹有據。",
                  B: "錯誤：84% 是有手機碎片閱讀的比例，不代表他們「全年完全沒翻過紙本書」。",
                  C: "錯誤：屬過度武斷推論，資料未支持禁手機即得滿分。",
                  D: "錯誤：一升（62%→84%）一降（78→69），呈現負相關而非正相關。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "現代詩賞析",
              passage: {
                title: "現代詩原創選讀：〈老車站的時鐘〉（100% 原創）",
                meta: "原創示範詩作",
                blocks: [
                  {
                    label: "詩文",
                    body: "月臺的風把黃昏摺疊成一張泛黃車票\n停擺的指針仍固執地指著一九八七年的微涼\n鐵軌早已長出沉默的野草\n只有生鏽的鈴聲，偶爾在雨季裡滴落成鹹鹹的記憶\n提醒路過的人：有些出發，從未真正抵達"
                  }
                ]
              },
              stem: "關於這首原創現代詩的修辭與意象運用，下列分析何者正確？",
              options: [
                { label: "A", text: "全詩嚴格遵守七言律詩的平仄黏對與押平聲韻規範" },
                { label: "B", text: "「生鏽的鈴聲……滴落成鹹鹹的記憶」結合聽覺、視覺與味覺，運用了跨感官「移覺（通感）」技法" },
                { label: "C", text: "「鐵軌早已長出沉默的野草」意在讚美老車站目前班次頻繁、旅運繁忙" },
                { label: "D", text: "末句「有些出發，從未真正抵達」表達對現代高鐵延誤班次的不滿抗議" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "分析修辭：「生鏽（視）的鈴聲（聽）滴落（視/動）成鹹鹹（味）的記憶」將多種感官打通，為典型移覺。",
                  "掌握全詩情感色調：泛黃車票、停擺指針、野草鐵軌，共構懷舊與失落的時間感。"
                ],
                conceptBasis: "現代詩善以「陌生化」與「跨感官移覺」將抽象時間記憶具象化。",
                optionAnalysis: {
                  A: "錯誤：本詩為自由體現代詩，不拘平仄對仗與古詩韻腳。",
                  B: "正確：準確辨識跨感官移覺如何放大懷舊與淚水般的味覺聯想。",
                  C: "錯誤：鐵軌長滿野草象徵車站早已廢棄停駛，非旅運繁忙。",
                  D: "錯誤：此句為人生追尋與歲月遺憾的哲思隱喻，非抗議高鐵誤點。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・諷刺美學",
              passage: {
                title: "[超綱延伸] 《儒林外史》第三回〈范進中舉〉節錄（公共領域）",
                meta: "清・吳敬梓",
                blocks: [
                  {
                    label: "原文",
                    body: "胡屠戶道：「我那裡還殺豬！有我這賢婿，還怕後半世靠不著也怎的？我每常說，我的這個賢婿，才學又高，品貌又好，就是城裡頭那張府、周府這些老爺，也沒有我女婿這樣一個體面的相貌。」……范進拿出銀子來遞給胡屠戶。屠戶把銀子攥在手裡緊緊的，把拳頭舒過來，道：「這個，你且收著。我原是賀你的，怎好又拿你的？」"
                  }
                ]
              },
              stem: "[超綱延伸] 學者評吳敬梓筆法「戚而能諧，婉而多諷」。依據選文中胡屠戶的言行細節，下列哪一項最能解釋「婉而多諷」的敘事機制？",
              options: [
                { label: "A", text: "作者在段末插入大段道德訓誡，嚴厲痛罵胡屠戶見錢眼開" },
                { label: "B", text: "胡屠戶發自內心拒絕銀兩，證明他早已改過自新、視錢財如糞土" },
                { label: "C", text: "作者不作直接道德評斷，僅並置「攥緊銀子」的肢體動作與「你且收著」的虛偽客套，讓讀者在笑聲中自行看穿其貪婪嘴臉" },
                { label: "D", text: "透過奇幻神怪法術懲罰胡屠戶，以因果報應達到勸善效果" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "捕捉極致喜劇反差：手裡「攥緊」銀子，嘴上卻說「你且收著」——言行徹底背離。",
                  "理解「婉而多諷」：作者隱身幕後，不喊口號，讓人物自己演完醜態，諷刺力道反而更犀利。"
                ],
                conceptBasis: "高級諷刺文學貴在「零度介入、白描自顯」，由讀者完成價值判斷。",
                optionAnalysis: {
                  A: "錯誤：吳敬梓極力避免直白說教，全靠動作與對白自顯荒謬。",
                  B: "錯誤：「把銀子攥在手裡緊緊的」暴露其極度貪財，客套純屬假意推辭。",
                  C: "正確：精準揭示言行反差白描如何成就「婉而多諷」的美學效果。",
                  D: "錯誤：《儒林外史》屬純寫實諷刺小說，不靠神怪報應。"
                }
              }
            },
            {
              id: "zh-zh2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・小說結構論",
              stem: "[超綱延伸] 若從長篇敘事結構比較《紅樓夢》與《儒林外史》兩部清代章回巨著，下列論述何者最精當？",
              options: [
                { label: "A", text: "兩書皆以單一戰爭戰役為主線，嚴格按編年史順敘推進" },
                { label: "B", text: "《紅樓夢》沒有任何主要角色貫穿全書，《儒林外史》則全程聚焦於范進一人的家族興衰" },
                { label: "C", text: "兩書皆為世代說書人集體累積改寫而成，無單一文人作者" },
                { label: "D", text: "《紅樓夢》以賈府興衰與寶黛愛情為網狀中心、草蛇灰線伏脈千里；《儒林外史》則以「無固定主角」的連環短篇接力勾勒科舉百態" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "比較結構：《紅樓夢》緊扣賈府與寶黛釵核心網絡，前後伏筆綿密；《儒林外史》為「雖云長篇，頗同短製」的連環群像結構。",
                  "確認創作性質：兩書皆為清代文人獨立創作巔峰（曹雪芹、吳敬梓），非世代集體累積。"
                ],
                conceptBasis: "掌握清代兩大文人獨創章回小說在結構美學上的根本差異。",
                optionAnalysis: {
                  A: "錯誤：編年戰役主線為《三國演義》特色，非此二書。",
                  B: "錯誤：正好將兩書的結構特徵完全顛倒。",
                  C: "錯誤：世代累積是《三國》《水滸》，《紅樓夢》與《儒林外史》均為文人獨創。",
                  D: "正確：精準對照網狀伏筆結構與連環群像結構的藝術特色。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
