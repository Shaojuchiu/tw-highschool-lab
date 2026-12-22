/* 高一必修國文講義與題庫資料 — 108 課綱（先秦至唐宋經典＋現代素養閱讀） */
window.CHINESE_DATA_G1 = {
  gradeId: "zh1",
  gradeLabel: "高一必修國文",
  semesters: [
    {
      semesterId: "zh1-1",
      semesterLabel: "一上",
      bookTitle: "必修國文一上：先秦兩漢敘事與議論",
      units: [
        /* ==================== Unit 1: zh1-1-u1 (Ch1) ==================== */
        {
          id: "zh1-1-u1",
          gradeId: "zh1",
          gradeLabel: "高一",
          semesterId: "zh1-1",
          semesterLabel: "一上",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch1",
          title: "先秦史傳與遊說修辭",
          subtitle: "《燭之武退秦師》與《左傳》春秋筆法、外交說服層次",
          examTags: ["燭之武退秦師", "左傳", "春秋三傳", "外交說服", "春秋筆法", "伏筆照應"],
          summary:
            "本單元聚焦先秦編年體史傳經典《左傳》，以核心古文〈燭之武退秦師〉為主軸，剖析春秋列國合縱連橫的外交背景、燭之武以退為進與分化敵盟的遊說層次，以及《左傳》簡潔凝練的敘事筆法、伏筆照應與「微言大義」的春秋精神。",
          lessons: {
            basic: {
              focus: "認識《左傳》體例與春秋三傳定位，掌握〈燭之武退秦師〉的事件起因、經過、結果與核心字詞。",
              keyPoints: [
                {
                  heading: "《左傳》體例與春秋三傳定位",
                  content:
                    "《左傳》全稱《春秋左氏傳》，相傳為春秋末年魯國史官左丘明所作，為我國最早、敘事最詳備的「編年體」史書，與《公羊傳》、《穀梁傳》並稱「春秋三傳」。《公羊》《穀梁》側重逐字闡釋《春秋》經文的微言大義，《左傳》則偏重以豐富史實與生動外交辭令來印證《春秋》大義，兼有史學與敘事文學典範之雙重價值。後世《資治通鑑》即承襲其編年體脈絡。",
                  formula: "春秋三傳＝《左傳》（重史實敘事・編年體始祖）＋《公羊傳》＋《穀梁傳》（重釋經義例）",
                  svgCaption: "春秋三傳比較與史傳體例定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="春秋三傳比較圖">
  <defs>
    <marker id="zh-zh1-1-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《春秋》與春秋三傳體例定位</text>
  <rect x="164" y="44" width="152" height="40" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">《春秋》（經）</text>
  <line x1="200" y1="84" x2="98" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m1)"/>
  <line x1="240" y1="84" x2="240" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m1)"/>
  <line x1="280" y1="84" x2="382" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m1)"/>
  <rect x="22" y="122" width="144" height="74" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="94" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">《左傳》</text>
  <text x="94" y="164" text-anchor="middle" font-size="11" fill="#78350f">詳載史實與辭令</text>
  <text x="94" y="182" text-anchor="middle" font-size="11" fill="#78350f">編年體敘事高峰</text>
  <rect x="176" y="122" width="128" height="74" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="240" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">《公羊傳》</text>
  <text x="240" y="164" text-anchor="middle" font-size="11" fill="#334155">問答體闡發義例</text>
  <text x="240" y="182" text-anchor="middle" font-size="11" fill="#334155">重微言大義</text>
  <rect x="314" y="122" width="144" height="74" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="386" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">《穀梁傳》</text>
  <text x="386" y="164" text-anchor="middle" font-size="11" fill="#334155">釋經謹嚴平實</text>
  <text x="386" y="182" text-anchor="middle" font-size="11" fill="#334155">重禮法褒貶</text>
  <g class="svg-anno">
    <rect x="36" y="210" width="408" height="32" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">考點：《左傳》屬經部春秋類，亦為先秦編年體史傳代表</text>
  </g>
</svg>`
                },
                {
                  heading: "〈燭之武退秦師〉情節脈絡與三國局勢",
                  content:
                    "魯僖公三十年（西元前 630 年），晉文公與秦穆公聯軍圍鄭，理由是鄭國「無禮於晉（昔日未禮遇流亡的晉文公）且貳於楚」。鄭國危在旦夕，佚之狐薦燭之武。燭之武起初以「臣之壯也，猶不如人；今老矣，無能為也已」婉拒並流露懷才不遇之怨，鄭伯誠懇引咎自責並以「然鄭亡，子亦有不利焉」動之以利害。燭之武遂於夜間縋城而出，單身赴秦營說服秦穆公退兵，並留杞子、逢孫、楊孫戍鄭；晉軍見秦盟瓦解，晉文公權衡「不仁、不知、不武」三害，亦下令撤軍。",
                  formula: "起（秦晉圍鄭、分軍駐守） → 承（鄭伯請出、燭之武夜縋） → 轉（利害析秦、秦退留戍） → 合（晉衡三害、班師撤圍）",
                  svgCaption: "秦晉圍鄭形勢與情節推演圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="秦晉圍鄭形勢與情節推演圖">
  <defs>
    <marker id="zh-zh1-1-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
    <marker id="zh-zh1-1-u1-m2b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">秦晉圍鄭地理位置與局勢轉折</text>
  <rect x="24" y="64" width="112" height="66" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="80" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">秦國（西）</text>
  <text x="80" y="108" text-anchor="middle" font-size="11" fill="#7f1d1d">軍駐氾南・遠鄭</text>
  <rect x="184" y="64" width="112" height="66" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">晉國（中）</text>
  <text x="240" y="108" text-anchor="middle" font-size="11" fill="#1e40af">軍駐函陵・鄰鄭</text>
  <rect x="344" y="64" width="112" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="400" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">鄭國（東）</text>
  <text x="400" y="108" text-anchor="middle" font-size="11" fill="#14532d">越晉以鄙遠難守</text>
  <line x1="136" y1="84" x2="180" y2="84" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m2)"/>
  <line x1="296" y1="84" x2="340" y2="84" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m2)"/>
  <path d="M 380 132 Q 240 172 96 134" fill="none" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#zh-zh1-1-u1-m2b)"/>
  <g class="svg-anno">
    <text x="240" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">燭之武夜縋說秦：切斷秦晉同盟</text>
    <rect x="28" y="188" width="424" height="52" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="209" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">關鍵伏筆：「晉軍函陵，秦軍氾南」分兵駐紮</text>
    <text x="240" y="229" text-anchor="middle" font-size="11" fill="#78350f">預示秦晉各懷鬼胎，給予燭之武單獨夜見秦伯之機</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "開篇「晉軍函陵，秦軍氾南」兩句看似交代駐軍位置，實際上為後文埋下什麼關鍵伏筆？"
            },
            standard: {
              focus: "拆解燭之武五層說服策略的心理攻防，並分析晉文公「不仁、不知、不武」的政治算計與《左傳》人物刻畫。",
              keyPoints: [
                {
                  heading: "燭之武說秦五層次：站在敵方立場的心理攻防",
                  content:
                    "燭之武說秦之所以大獲成功，在於全程絕口不提「為鄭求情」，反而處處「為秦設想」，層層瓦解秦伯心防：(1)以退為進：先認「鄭既知亡矣」，示弱卸防；(2)分析亡鄭無益：點出「越國以鄙遠，君知其難也」，亡鄭只厚晉而薄秦；(3)轉化存鄭之利：將鄭國定位為秦「東道之主」，供應行李往來資糧；(4)揭露歷史舊怨：提及晉惠公「朝濟而夕設版焉」，喚醒秦對晉背信之戒心；(5)推演未來威脅：以「既東封鄭，又欲肆其西封」警告晉國野心必將危及秦國，徹底擊潰秦晉聯盟。",
                  formula: "示弱卸防 → 亡鄭倍晉（害秦） → 舍鄭東道（利秦） → 追述晉背（疑晉） → 肆其西封（懼晉）",
                  svgCaption: "燭之武遊說五層次心理攻防階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="燭之武遊說五層次圖">
  <defs>
    <marker id="zh-zh1-1-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">燭之武說秦五層次心理攻防</text>
  <rect x="24" y="42" width="320" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="36" y="62" font-size="11" font-weight="700" fill="#0c4a6e">1. 以退為進：鄭既知亡矣（示弱卸除防備）</text>
  <rect x="38" y="82" width="320" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="50" y="102" font-size="11" font-weight="700" fill="#1e3a8a">2. 亡鄭害秦：越國鄙遠，鄰厚君薄（零利益）</text>
  <rect x="52" y="122" width="320" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="64" y="142" font-size="11" font-weight="700" fill="#166534">3. 舍鄭利秦：東道之主，共其乏困（正誘因）</text>
  <rect x="66" y="162" width="320" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="78" y="182" font-size="11" font-weight="700" fill="#92400e">4. 追述舊怨：許君焦瑕，朝濟夕設版（埋猜忌）</text>
  <rect x="80" y="202" width="320" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="92" y="222" font-size="11" font-weight="700" fill="#991b1b">5. 推演遠患：東封鄭、肆西封（迫秦倒戈）</text>
  <g class="svg-anno">
    <line x1="428" y1="54" x2="428" y2="220" stroke="#0369a1" stroke-width="2" marker-end="url(#zh-zh1-1-u1-m3)"/>
    <text x="418" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#0369a1">由近而遠</text>
    <text x="418" y="148" text-anchor="end" font-size="11" font-weight="700" fill="#0369a1">層層進逼</text>
  </g>
</svg>`
                },
                {
                  heading: "文言實詞活用、虛詞「之／其」與晉文公形象",
                  content:
                    "本文蘊含豐富文言詞類活用現象：如「晉軍函陵」之「軍」（名詞轉動詞，駐軍）、「越國以鄙遠」之「鄙」（名詞意動用法，以……為邊邑）與「遠」（形容詞轉名詞，遠地）、「既東封鄭」之「封」（名詞轉動詞，劃定疆界）。人物形象方面，篇末子犯請擊秦師，晉文公以「微夫人之力不及此。因人之力而敝之，不仁；失其所與，不知；以亂易整，不武」斷然拒絕，展現春秋霸主隱忍克制、顧全大局與重視政治正當性的深沉格局，與秦伯重利轉向形成鮮明對比。",
                  formula: "詞類活用：軍（駐軍）／鄙（以…為邊邑）／封（擴疆）；晉文公三不：不仁（忘恩）・不知（失盟）・不武（亂陣）",
                  svgCaption: "秦穆公、鄭文公與晉文公三國君主形象對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三國君主形象對照圖">
  <defs>
    <linearGradient id="zh-zh1-1-u1-g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-1-u1-g1)" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈燭之武退秦師〉三位君主政治性格對比</text>
  <rect x="20" y="48" width="138" height="148" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="89" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">鄭文公</text>
  <text x="89" y="96" text-anchor="middle" font-size="11" fill="#334155">平時不能早用賢才</text>
  <text x="89" y="116" text-anchor="middle" font-size="11" fill="#334155">臨危從諫、誠懇引咎</text>
  <text x="89" y="136" text-anchor="middle" font-size="11" fill="#334155">「是寡人之過也」</text>
  <text x="89" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">以誠與利雙管請賢</text>
  <rect x="171" y="48" width="138" height="148" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">秦穆公</text>
  <text x="240" y="96" text-anchor="middle" font-size="11" fill="#334155">逐利敏銳、當機立斷</text>
  <text x="240" y="116" text-anchor="middle" font-size="11" fill="#334155">聽言即與鄭盟並留戍</text>
  <text x="240" y="136" text-anchor="middle" font-size="11" fill="#334155">「秦伯說，與鄭人盟」</text>
  <text x="240" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">現實利益至上之梟雄</text>
  <rect x="322" y="48" width="138" height="148" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="391" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">晉文公</text>
  <text x="391" y="96" text-anchor="middle" font-size="11" fill="#334155">拒子犯擊秦之請</text>
  <text x="391" y="116" text-anchor="middle" font-size="11" fill="#334155">權衡仁、知、武三義</text>
  <text x="391" y="136" text-anchor="middle" font-size="11" fill="#334155">「以亂易整，不武」</text>
  <text x="391" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">隱忍克制之霸主氣度</text>
  <g class="svg-anno">
    <rect x="28" y="210" width="424" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">敘事技巧：《左傳》少直接評論，全由對話與行動自然顯現性格</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「因人之力而敝之，不仁；失其所與，不知；以亂易整，不武」中的「知」與「與」分別該如何解釋？"
            },
            advanced: {
              focus: "[超綱延伸] 深入比較《左傳》與《戰國策》的遊說修辭差異，以及春秋禮制崩解與「春秋筆法」的敘事美學。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 《左傳》外交辭令 vs. 《戰國策》縱橫遊說",
                  content:
                    "[超綱延伸] 春秋時期列國尚維持周禮表象與宗法倫理，故《左傳》的外交辭令講求「委婉有節、辭令彬彬」，往往援引先王舊誼、盟誓道義與隱微利害，如燭之武稱秦伯為「君」、自謙「亡鄭以陪鄰」，語氣卑微而鋒芒內斂。相對地，戰國時期禮崩樂壞、弱肉強食，《戰國策》中的縱橫家（如蘇秦、張儀、馮諼）則善用誇飾鋪陳、寓言設譬與赤裸利害恫嚇，語鋒銳利直白。此一修辭轉向正折射出先秦政治倫理從「尊禮尚義」走向「功利霸術」的時代變遷。",
                  formula: "《左傳》辭令：委婉含蓄・援禮寓利（春秋） vs. 《戰國策》遊說：鋪張雄辯・赤裸功利（戰國）",
                  svgCaption: "先秦《左傳》與《戰國策》遊說修辭演變對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="左傳與戰國策遊說修辭對照圖">
  <defs>
    <marker id="zh-zh1-1-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">先秦外交辭令演變：《左傳》vs.《戰國策》</text>
  <rect x="22" y="48" width="194" height="144" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="119" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">《左傳》（春秋）</text>
  <text x="34" y="96" font-size="11" fill="#78350f">• 體例：編年體史書</text>
  <text x="34" y="116" font-size="11" fill="#78350f">• 語氣：委婉從容、彬彬有禮</text>
  <text x="34" y="136" font-size="11" fill="#78350f">• 論據：援引盟約、歷史先例</text>
  <text x="34" y="156" font-size="11" fill="#78350f">• 精神：尚存宗法禮義表象</text>
  <text x="34" y="176" font-size="11" fill="#78350f">• 代表：燭之武、宮之奇</text>
  <line x1="220" y1="120" x2="256" y2="120" stroke="#7c3aed" stroke-width="2" marker-end="url(#zh-zh1-1-u1-m4)"/>
  <rect x="264" y="48" width="194" height="144" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="361" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">《戰國策》（戰國）</text>
  <text x="276" y="96" font-size="11" fill="#4c1d95">• 體例：國別體策士語錄</text>
  <text x="276" y="116" font-size="11" fill="#4c1d95">• 語氣：縱橫捭闔、誇飾銳利</text>
  <text x="276" y="136" font-size="11" fill="#4c1d95">• 論據：寓言設譬、權謀利害</text>
  <text x="276" y="156" font-size="11" fill="#4c1d95">• 精神：禮崩樂壞、純尚功利</text>
  <text x="276" y="176" font-size="11" fill="#4c1d95">• 代表：馮諼、蘇秦、張儀</text>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">[超綱延伸] 辭令風格的轉變，直接對應春秋尊禮到戰國尚霸的政治結構劇變</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 春秋筆法「一字褒貶」與史家敘事剪裁",
                  content:
                    "[超綱延伸] 傳統經學稱《春秋》「一字寓褒貶」，如用「殺、弒、誅」區分上下名分，用「伐、侵、襲」區別出師是否有正當名義。《左傳》進一步將此史家意識融入「敘事剪裁」中：〈燭之武退秦師〉全文僅約三百字，對兩軍對峙、鄭宮驚惶等枝節一筆帶過，卻將核心篇幅傾注於燭之武的長篇獨白與秦、晉兩君的關鍵抉擇；且篇末秦留杞子等戍鄭之筆，實為兩年後「殽之戰」（秦師襲鄭遭晉伏擊全軍覆沒）埋下長程歷史伏筆，展現高超的宏觀敘事張力。",
                  formula: "春秋筆法＝遣詞名分（微言大義）＋ 詳略剪裁（重言輕戰）＋ 長程伏筆（留戍→殽之戰）",
                  svgCaption: "《左傳》敘事剪裁與長程歷史伏筆結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="左傳敘事剪裁與歷史伏筆圖">
  <defs>
    <marker id="zh-zh1-1-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《左傳》敘事詳略與歷史長程伏筆</text>
  <rect x="24" y="48" width="96" height="58" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="72" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">略寫戰事</text>
  <text x="72" y="92" text-anchor="middle" font-size="10" fill="#475569">秦晉圍鄭緣由</text>
  <line x1="120" y1="77" x2="146" y2="77" stroke="#0f766e" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m5)"/>
  <rect x="150" y="42" width="176" height="70" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <text x="238" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">詳寫核心辭令（高潮）</text>
  <text x="238" y="88" text-anchor="middle" font-size="11" fill="#134e4a">燭之武夜說秦伯＋晉文公三不</text>
  <line x1="326" y1="77" x2="352" y2="77" stroke="#0f766e" stroke-width="1.5" marker-end="url(#zh-zh1-1-u1-m5)"/>
  <rect x="356" y="48" width="100" height="58" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="406" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">長程伏筆</text>
  <text x="406" y="92" text-anchor="middle" font-size="10" fill="#78350f">杞子戍鄭→殽之戰</text>
  <rect x="36" y="136" width="408" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">春秋用字名分舉隅：伐（有鐘鼓聲罪）／侵（無名潛掠）／襲（輕兵掩擊）</text>
  <text x="240" y="172" text-anchor="middle" font-size="10" fill="#475569">弒（臣殺君・子殺父）／殺（一般殺害）／誅（有罪伏法）</text>
  <g class="svg-anno">
    <rect x="36" y="196" width="408" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">延伸史實：杞子後密報秦穆公可為內應，引爆秦晉殽之戰</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#7f1d1d">足見秦伯退兵非仁慈，實乃伺機另謀吞鄭之權術</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 秦穆公既已答應燭之武退兵，為何又派杞子、逢孫、楊孫三人留戍鄭國？這在《左傳》敘事上有何長程作用？"
            }
          },
          confusions: [
            {
              title: "先秦四大史書體例辨析",
              compareTable: {
                headers: ["典籍名稱", "體例類型", "時代與敘事重心"],
                rows: [
                  ["《左傳》", "編年體", "春秋時期；依魯國十二公年代編次，詳載列國史實與外交辭令"],
                  ["《國語》", "國別體（始祖）", "西周至春秋；分周、魯、齊、晉等八國記言為主，世稱《春秋外傳》"],
                  ["《戰國策》", "國別體", "戰國時期；西漢劉向編訂，分十二國記縱橫策士遊說謀略"],
                  ["《史記》", "紀傳體（通史始祖）", "黃帝至漢武帝；司馬遷著，以人物為中心（本紀、表、書、世家、列傳）"]
                ]
              },
              trapAlert: "常考陷阱：《左傳》在四庫全書中歸「經部」（春秋類），而非史部；《國語》才是國別體始祖，不可誤植為《戰國策》。"
            },
            {
              title: "〈燭之武退秦師〉高頻古今異義詞",
              compareTable: {
                headers: ["古文詞語", "本篇文言原義", "現代常見誤解"],
                rows: [
                  ["行李（行李之往來）", "外交使節（亦作「行使」）", "誤解為旅客隨身攜帶的行囊"],
                  ["夫人（微夫人之力不及此）", "那個人（指秦穆公，「夫」讀ㄈㄨˊ）", "誤解為妻子或尊稱女性"],
                  ["東道主（以為東道主）", "東方道路上的主人（鄭在秦東）", "今泛指招待賓客的主人，考題須回溯本義"],
                  ["去（亦去之）", "離開、撤離（晉軍撤退）", "誤解為前往某地"]
                ]
              },
              trapAlert: "翻譯「微夫人之力不及此」時，「微」必解為「如果沒有」（假設連詞），「夫人」為「那個人」，切勿誤譯為「微小的夫人」。"
            }
          ],
          questions: [
            {
              id: "zh-zh1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "關於《左傳》與〈燭之武退秦師〉的文學常識敘述，下列何者正確？",
              options: [
                { label: "A", text: "《左傳》為我國現存最早且敘事詳備的編年體史書，與《公羊傳》《穀梁傳》並稱春秋三傳" },
                { label: "B", text: "《左傳》依國別分卷記言，開創後世國別體史書的先河" },
                { label: "C", text: "〈燭之武退秦師〉中，燭之武是受晉文公所託前往秦營勸退秦軍" },
                { label: "D", text: "《左傳》在傳統四部圖書分類中歸屬於史部編年類，不列入儒家十三經" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "確認《左傳》的體例與經學地位：《左傳》以魯國十二公年序編排，屬編年體，並與《公羊》《穀梁》合稱春秋三傳，列於十三經之中。",
                  "檢核其餘敘述是否混淆國別體（《國語》）或史事主角（燭之武為鄭國大夫）。"
                ],
                conceptBasis: "《左傳》體例、春秋三傳與四部分類常識。",
                optionAnalysis: {
                  A: "正確：《左傳》為編年體史傳典範，並列春秋三傳。",
                  B: "錯誤：依國別分卷且開創國別體先河者為《國語》，非《左傳》。",
                  C: "錯誤：燭之武為鄭國老臣，受鄭文公懇請而夜縋說秦。",
                  D: "錯誤：《左傳》因詮釋《春秋》經，在四庫分類中歸屬「經部」春秋類，並列儒家十三經。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心字詞辨析",
              stem: "下列各組文句中，「」內字詞的解釋，何者完全正確？",
              options: [
                { label: "A", text: "越國以「鄙」遠：庸俗、淺陋" },
                { label: "B", text: "若舍鄭以為東道主，「行李」之往來，共其乏困：外交使節" },
                { label: "C", text: "微「夫人」之力不及此：鄭國國君的妻子" },
                { label: "D", text: "失其所「與」，不知：給予、賞賜" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐一核對〈燭之武退秦師〉古今異義詞與詞類活用。",
                  "「行李」在先秦外交語境指往來使者，符合文意。"
                ],
                conceptBasis: "〈燭之武退秦師〉核心字詞與古今異義辨析。",
                optionAnalysis: {
                  A: "錯誤：「鄙」在此為名詞意動用法，意為「把……當作邊邑」。",
                  B: "正確：「行李」通「行使」，指奉命出使的外交使節。",
                  C: "錯誤：「夫人」在此讀ㄈㄨˊ ㄖㄣˊ，意為「那個人」，指秦穆公。",
                  D: "錯誤：「與」在此作動詞「親附、結盟」解，「所與」即盟友（秦國）。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "文意層次分析",
              passage: {
                title: "《左傳・僖公三十年》（節錄）",
                meta: "公版古文｜先秦史傳",
                blocks: [
                  {
                    label: "選文",
                    body: "夜縋而出，見秦伯，曰：「秦、晉圍鄭，鄭既知亡矣。若亡鄭而有益於君，敢以煩執事。越國以鄙遠，君知其難也，焉用亡鄭以陪鄰？鄰之厚，君之薄也。若舍鄭以為東道主，行李之往來，共其乏困，君亦無所害。且君嘗為晉君賜矣，許君焦、瑕，朝濟而夕設版焉，君之所知也。夫晉，何厭之有？既東封鄭，又欲肆其西封，若不闕秦，將焉取之？闕秦以利晉，唯君圖之。」"
                  }
                ]
              },
              stem: "細讀上文燭之武的說辭，關於其遊說策略與心理鋪陳的分析，下列何者最為適切？",
              options: [
                { label: "A", text: "開頭先斥責秦晉聯軍師出無名，以道德大義迫使秦穆公心生愧疚" },
                { label: "B", text: "避談鄭國存亡本身，反而刻意誇大鄭國兵力以威懾秦軍不敢久戰" },
                { label: "C", text: "全程站在秦國的戰略利益立論，先以亡鄭無益、存鄭有利動之，再以晉國背信與擴張野心離間秦晉" },
                { label: "D", text: "承諾若秦國退兵，鄭國願割讓焦、瑕兩城予秦作為回報" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "梳理說辭結構：先示弱（鄭既知亡），再分析地理利害（越國鄙遠、鄰厚君薄），繼而提出互利方案（東道主），最後借歷史（焦瑕背約）與未來（肆其西封）離間秦晉。",
                  "對照四項敘述，唯有全程立足秦國利益、由利誘轉向離間的分析完全契合原文。"
                ],
                conceptBasis: "燭之武五層次遊說策略與立場轉換。",
                optionAnalysis: {
                  A: "錯誤：燭之武未以道德譴責秦國，反採示弱謙卑姿態卸除敵意。",
                  B: "錯誤：開頭明言「鄭既知亡矣」，完全沒有誇大鄭國軍力。",
                  C: "正確：精準概括燭之武「利害權衡＋歷史揭瘡＋未來示警」的說服脈絡。",
                  D: "錯誤：焦、瑕是昔日晉惠公答應割讓給秦國卻反悔的城邑，並非鄭國所許。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "課外古文對讀",
              passage: {
                title: "《左傳・僖公五年》〈宮之奇諫假道〉（節錄）",
                meta: "公版古文｜課外史傳對讀",
                blocks: [
                  {
                    label: "選文",
                    body: "晉侯復假道於虞以伐虢。宮之奇諫曰：「虢，虞之表也；虢亡，虞必從之。晉不可啟，寇不可翫，一之謂甚，其可再乎？諺所謂『輔車相依，唇亡齒寒』者，其虞、虢之謂也。」公曰：「晉，吾宗也，豈害我哉？」對曰：「大伯、虞仲，大王之昭也……虢仲、虢叔，王季之穆也……若晉取虞，而明德以薦馨香，神其吐之乎？」弗聽，許晉使。宮之奇以其族行，曰：「虞不臘矣，在此行也，晉不更舉矣。」"
                  }
                ]
              },
              stem: "比較〈宮之奇諫假道〉與〈燭之武退秦師〉兩篇《左傳》選文，下列分析何者錯誤？",
              options: [
                { label: "A", text: "宮之奇以「唇亡齒寒」譬喻虞、虢休戚與共，燭之武則以「鄰之厚，君之薄」點破秦、晉零和消長" },
                { label: "B", text: "宮之奇預言「虞不臘矣」指虞國撐不到年底臘祭即亡，展現洞悉強權野心的遠見" },
                { label: "C", text: "兩位說客皆面臨強鄰晉國的擴張威脅，且皆以切身利害作為說服核心" },
                { label: "D", text: "虞公與秦穆公皆能從善如流、及時採納忠言，使兩國都成功化解了滅國危機" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述，須逐一核對兩篇結局。",
                  "選文中虞公「弗聽，許晉使」，最終晉國滅虢後順道滅虞；秦穆公則採納燭之武之言而退兵。故稱虞公從善如流並化解危機明顯與文本不符。"
                ],
                conceptBasis: "《左傳》課內外外交諫言文本比較閱讀。",
                optionAnalysis: {
                  A: "不選（敘述正確）：兩者皆善用簡潔對比揭示地緣政治的連動關係。",
                  B: "不選（敘述正確）：「不臘」即活不到歲末大祭，預言晉將回師滅虞。",
                  C: "不選（敘述正確）：兩篇皆針對晉國野心，從聽話者的實質利害切入。",
                  D: "正確（本敘述錯誤）：虞公迷信同宗之誼而「弗聽」，導致虞國隨虢國覆亡，並未化解危機。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "詞類活用與語法",
              stem: "文言文中常透過名詞或形容詞的活用使句式精鍊。下列各句「」中的字詞，何者與「晉『軍』函陵」屬於相同的詞類活用類型（名詞轉作動詞）？",
              options: [
                { label: "A", text: "既東「封」鄭，又欲肆其西封" },
                { label: "B", text: "越國以鄙「遠」，君知其難也" },
                { label: "C", text: "因人之力而「敝」之，不仁" },
                { label: "D", text: "若亡鄭而有「益」於君" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題幹「晉軍函陵」的「軍」原為名詞（軍隊），此處活用為動詞（駐軍）。",
                  "「既東封鄭」的「封」原為名詞（疆界），此處活用為動詞（以……為疆界／劃定邊界），與題幹同屬名詞轉作動詞。"
                ],
                conceptBasis: "文言詞類活用：名詞作動詞 vs. 形容詞作名詞／使動用法。",
                optionAnalysis: {
                  A: "正確：「封」本為名詞疆界，此處轉為動詞「作為疆界、開拓邊界」，與「軍」轉為「駐軍」同類。",
                  B: "錯誤：「遠」原為形容詞，此處轉為名詞，指「遠方的土地」。",
                  C: "錯誤：「敝」原為形容詞（破敗），此處為使動用法，意為「使之受損」。",
                  D: "錯誤：「益」在「有益」中為名詞「好處、利益」，並未轉作動詞。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "現代素養雙文本對讀",
              passage: {
                title: "現代談判心理與古今說服比較",
                meta: "原創現代跨領域閱讀文本",
                blocks: [
                  {
                    label: "現代評述",
                    body: "現代談判心理學提出「立場與利益分離」原則：當雙方陷入僵局時，硬碰硬地堅持己方立場只會激化對立；唯有穿透對方表面的要求，精準辨識其背後真正焦慮的「底層利益」，再將己方訴求重新包裝為「解決對方風險的方案」，才可能逆轉劣勢。此外，高明的談判者懂得利用「損失規避」心理——人們對失去既有優勢的恐懼，往往遠大於對獲得額外報酬的渴望。因此，在提出互惠條件後，適時勾勒出「若不合作將面臨的潛在威脅」，常是促使決策者拍板轉向的臨門一腳。"
                  }
                ]
              },
              stem: "若以上述現代談判心理學觀點解讀〈燭之武退秦師〉，燭之武哪一句話最精準地運用了「損失規避」心理來擊中秦穆公的恐懼？",
              options: [
                { label: "A", text: "秦、晉圍鄭，鄭既知亡矣。若亡鄭而有益於君，敢以煩執事" },
                { label: "B", text: "若舍鄭以為東道主，行李之往來，共其乏困，君亦無所害" },
                { label: "C", text: "既東封鄭，又欲肆其西封，若不闕秦，將焉取之" },
                { label: "D", text: "臣之壯也，猶不如人；今老矣，無能為也已" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依文本定義，「損失規避」是指利用人們對「失去既有優勢或面臨潛在威脅」的恐懼來促成轉向。",
                  "「既東封鄭，又欲肆其西封，若不闕秦，將焉取之」直接警告秦伯：晉國東擴後必西侵削弱秦國既有領土，完美對應損失規避心理。"
                ],
                conceptBasis: "跨領域素養閱讀：將現代心理學概念映照古典文本語句。",
                optionAnalysis: {
                  A: "錯誤：此句屬「示弱卸防」，用以降低對方戒心，尚未觸及秦國自身損失。",
                  B: "錯誤：此句屬「正向互惠誘因」，強調留鄭可得的好處，而非損失恐懼。",
                  C: "正確：點出晉國擴張必將「闕秦」（侵削秦國既有版圖），精準觸發損失規避心理。",
                  D: "錯誤：此為燭之武婉拒鄭伯時的自謙與微怨之語，非對秦遊說之詞。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "深度推論 [超綱延伸]",
              passage: {
                title: "《左傳・僖公三十二年》〈殽之戰〉前奏（節錄）",
                meta: "公版古文｜長程史事連動",
                blocks: [
                  {
                    label: "選文",
                    body: "冬，晉文公卒。庚辰，將殯于曲沃……杞子自鄭使告于秦曰：「鄭人使我掌其北門之管，若潛師以來，國可得也。」穆公訪諸蹇叔。蹇叔曰：「勞師以襲遠，非所聞也。師勞力竭，遠主備之，無乃不可乎？師之所為，鄭必知之，勤而無所，必有悖心。且行千里，其誰不知？」公辭焉。"
                  }
                ]
              },
              stem: "[超綱延伸] 結合〈燭之武退秦師〉篇末與上引〈殽之戰〉前奏，關於秦穆公的外交心態與《左傳》的敘事藝術，下列推論何者最深刻且合理？",
              options: [
                { label: "A", text: "秦穆公當初退兵純粹是因被燭之武的忠誠感動，事後留杞子戍鄭只是基於保護鄭國的善意" },
                { label: "B", text: "秦穆公聽信燭之武時便已埋下伺機圖鄭的暗棋（留杞子戍鄭），待晉文公一死即無視蹇叔勸阻欲襲鄭，顯見霸權外交本質皆為權謀算計" },
                { label: "C", text: "蹇叔反對襲鄭的理由與燭之武「越國以鄙遠」的論點完全相反，足見秦國朝中對地理形勢毫無共識" },
                { label: "D", text: "《左傳》在兩篇中皆以大量戰場廝殺場面為主，刻意淡化君臣間的對話與決策辯論" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "連結前後史事：僖公三十年秦伯留杞子等戍鄭；僖公三十二年晉文公剛卒，杞子即密報「掌其北門之管，若潛師以來，國可得也」，秦穆公立刻意動不聽蹇叔之諫。",
                  "由此可見秦伯退兵與留戍都是利益計算，也凸顯《左傳》長程伏筆與揭示霸政本質的史家眼光。"
                ],
                conceptBasis: "[超綱延伸] 《左傳》長程歷史伏筆與春秋霸權外交本質。",
                optionAnalysis: {
                  A: "錯誤：留杞子戍鄭表面助防，實為安插內應，並非單純善意。",
                  B: "正確：串聯兩年後的杞子密報與襲鄭決策，精準看穿秦穆公的權謀本質與《左傳》的伏筆結構。",
                  C: "錯誤：蹇叔言「勞師以襲遠」與燭之武「越國以鄙遠」觀點高度一致，皆指遠征難成。",
                  D: "錯誤：《左傳》敘事特色正是「重言輕戰」，極為重視君臣謀略對話。"
                }
              }
            },
            {
              id: "zh-zh1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "史傳風格比較 [超綱延伸]",
              stem: "[超綱延伸] 若從先秦散文史演變觀察，將〈燭之武退秦師〉（《左傳》）與戰國策士遊說文（如《戰國策》）相互比較，下列敘述何者最精準？",
              options: [
                { label: "A", text: "《左傳》辭令喜用誇張寓言與連珠排比，語氣咄咄逼人；《戰國策》則偏向簡短克制、溫潤典雅" },
                { label: "B", text: "《左傳》人物對話全為後世漢代史官虛構，故不具任何先秦歷史研究價值" },
                { label: "C", text: "《左傳》編排以各國獨立分卷為主，《戰國策》則嚴格依照魯國君主在位年份編次" },
                { label: "D", text: "《左傳》辭令尚保留春秋貴族委婉含蓄、援禮寓利的風度；《戰國策》則隨禮崩樂壞而轉為鋪張雄辯、赤裸剖析功利權謀" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "比對兩書時代背景與修辭風格：春秋尚存周禮外表，《左傳》辭令委婉有節；戰國兼併劇烈，《戰國策》雄辯縱橫、直言利害。",
                  "排除體例顛倒與史料價值極端化之誤述。"
                ],
                conceptBasis: "[超綱延伸] 先秦史傳散文從《左傳》到《戰國策》的修辭與時代演變。",
                optionAnalysis: {
                  A: "錯誤：兩書修辭風格正好說反，誇飾寓言與連珠鋪陳屬《戰國策》特色。",
                  B: "錯誤：《左傳》保存大量春秋史實與禮制外交紀錄，具極高史學價值。",
                  C: "錯誤：體例顛倒，《左傳》為編年體，《戰國策》為國別體。",
                  D: "正確：準確點出兩書辭令風格與春秋、戰國時代政治倫理演變的對應關係。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: zh1-1-u2 (Ch2) ==================== */
        {
          id: "zh1-1-u2",
          gradeId: "zh1",
          gradeLabel: "高一",
          semesterId: "zh1-1",
          semesterLabel: "一上",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch2",
          title: "秦漢論辯與人物刻畫",
          subtitle: "《諫逐客書》、《鴻門宴》與駢散鋪陳、《史記》人物對比",
          examTags: ["諫逐客書", "李斯", "鴻門宴", "史記", "鋪陳排比", "人物對比"],
          summary:
            "本單元聚焦秦漢散文兩座高峰：李斯〈諫逐客書〉以汪洋恣肆的駢散鋪陳與「泰山不讓土壤、河海不擇細流」的宏闊譬喻，展現政論奏議的說服極致；司馬遷《史記・項羽本紀》〈鴻門宴〉則以精妙的席次安排、動作細節與雙雄對比，將楚漢爭霸的命運轉折定格於一場暗潮洶湧的宴席之中。",
          lessons: {
            basic: {
              focus: "掌握〈諫逐客書〉的寫作背景與四段論證骨架，以及〈鴻門宴〉的宴前、宴中、宴後情節與座位尊卑。",
              keyPoints: [
                {
                  heading: "李斯〈諫逐客書〉寫作背景與開篇破題",
                  content:
                    "秦王政十年（西元前 237 年），韓國水工鄭國入秦修渠的「疲秦」計謀敗露，秦國宗室大臣趁機排擠外籍客卿，促成秦王下「逐客令」。楚人李斯亦在被逐之列，遂上〈諫逐客書〉力挽狂瀾。全篇開門見山直斷「臣聞吏議逐客，竊以為過矣」，接著分三條主線論證：(1)史證（秦穆、孝、惠、昭四君任客致強）；(2)物證（秦王愛異國珍寶美色卻獨棄異國人才之矛盾）；(3)喻證（泰山河海之量與藉寇兵、齎盜糧之禍），終使秦王撤銷逐客令。",
                  formula: "破題（竊以為過） → 史證（四君任客） → 物證（重物輕人） → 喻證（泰山河海／藉寇齎盜）",
                  svgCaption: "〈諫逐客書〉四段式政論結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="諫逐客書論證結構圖">
  <defs>
    <marker id="zh-zh1-1-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">李斯〈諫逐客書〉立論推進架構</text>
  <rect x="20" y="54" width="94" height="118" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="67" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">1. 開門破題</text>
  <text x="67" y="106" text-anchor="middle" font-size="11" fill="#7f1d1d">竊以為過矣</text>
  <text x="67" y="128" text-anchor="middle" font-size="10" fill="#7f1d1d">直指逐客非策</text>
  <text x="67" y="150" text-anchor="middle" font-size="10" fill="#7f1d1d">氣勢先聲奪人</text>
  <line x1="114" y1="113" x2="132" y2="113" stroke="#b45309" stroke-width="1.5" marker-end="url(#zh-zh1-1-u2-m1)"/>
  <rect x="136" y="54" width="96" height="118" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="184" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 歷史例證</text>
  <text x="184" y="106" text-anchor="middle" font-size="11" fill="#78350f">穆孝惠昭四君</text>
  <text x="184" y="128" text-anchor="middle" font-size="10" fill="#78350f">皆因客卿強秦</text>
  <text x="184" y="150" text-anchor="middle" font-size="10" fill="#78350f">客何負於秦哉</text>
  <line x1="232" y1="113" x2="250" y2="113" stroke="#b45309" stroke-width="1.5" marker-end="url(#zh-zh1-1-u2-m1)"/>
  <rect x="254" y="54" width="96" height="118" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="302" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">3. 現實物證</text>
  <text x="302" y="106" text-anchor="middle" font-size="11" fill="#1e40af">珍寶美色音樂</text>
  <text x="302" y="128" text-anchor="middle" font-size="10" fill="#1e40af">皆非秦產而愛</text>
  <text x="302" y="150" text-anchor="middle" font-size="10" fill="#1e40af">重物輕人自相矛盾</text>
  <line x1="350" y1="113" x2="368" y2="113" stroke="#b45309" stroke-width="1.5" marker-end="url(#zh-zh1-1-u2-m1)"/>
  <rect x="372" y="54" width="88" height="118" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="416" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">4. 宏闊收束</text>
  <text x="416" y="106" text-anchor="middle" font-size="11" fill="#14532d">泰山河海之量</text>
  <text x="416" y="128" text-anchor="middle" font-size="10" fill="#14532d">逐客＝藉寇兵</text>
  <text x="416" y="150" text-anchor="middle" font-size="10" fill="#14532d">危及一統大業</text>
  <g class="svg-anno">
    <rect x="28" y="192" width="424" height="46" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">核心說服密碼：李斯絕口不提自身去留，全程以「秦王統一天下之大業」立論</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#78350f">與燭之武站隊秦國利益異曲同工，皆為先秦秦漢游說上乘心法</text>
  </g>
</svg>`
                },
                {
                  heading: "〈鴻門宴〉席次尊卑與情節張力三幕劇",
                  content:
                    "《史記》為西漢司馬遷所著，乃我國第一部「紀傳體通史」（上起黃帝、下迄漢武帝）。〈鴻門宴〉選自〈項羽本紀〉，記敘劉邦先入關中後，項羽大怒欲擊，張良借項伯調停，劉邦親赴鴻門謝罪脫險之過程。宴中席次暗藏權力密碼：室內堂上以「東向（坐西朝東）」為最尊，項羽與項伯東向坐、亞父范增南向坐、沛公劉邦北向坐、張良西向侍，生動呈現項羽居高臨下自傲、劉邦卑躬示弱的權力位階。",
                  formula: "室內席次尊卑：東向（項羽・項伯，最尊） ＞ 南向（范增，次尊） ＞ 北向（劉邦，卑位） ＞ 西向（張良，侍坐）",
                  svgCaption: "〈鴻門宴〉室內席次尊卑配置圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鴻門宴席次尊卑配置圖">
  <defs>
    <marker id="zh-zh1-1-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈鴻門宴〉室內席次尊卑示意圖（俯視）</text>
  <rect x="148" y="88" width="184" height="84" rx="8" fill="#fef3c7" stroke="#b45309" stroke-dasharray="4 3"/>
  <text x="240" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">宴席中央（項莊舞劍處）</text>
  <rect x="20" y="96" width="114" height="68" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="77" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">項羽・項伯</text>
  <text x="77" y="140" text-anchor="middle" font-size="11" fill="#7f1d1d">東向坐（最尊）</text>
  <rect x="174" y="38" width="132" height="40" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">亞父范增・南向坐（次尊）</text>
  <rect x="174" y="182" width="132" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">沛公劉邦・北向坐（卑位）</text>
  <rect x="346" y="96" width="114" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="403" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">張良</text>
  <text x="403" y="140" text-anchor="middle" font-size="11" fill="#14532d">西向侍（最卑）</text>
  <g class="svg-anno">
    <text x="77" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">西側朝東＝尊位</text>
    <text x="403" y="184" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">近門易出入報信</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">口訣：室內東向尊（西賓東主），朝廷君王則南面而王</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何司馬遷要在〈鴻門宴〉中精細記錄「項王、項伯東向坐，亞父南向坐，沛公北向坐，張良西向侍」？這暗示了什麼？"
            },
            standard: {
              focus: "分析〈諫逐客書〉的鋪陳排比與駢散交錯修辭，並深入對比〈鴻門宴〉楚漢雙方陣營人物群像。",
              keyPoints: [
                {
                  heading: "〈諫逐客書〉的鋪陳排比、對比論證與駢文先聲",
                  content:
                    "〈諫逐客書〉被後世推為「駢文之初祖、漢賦之先聲」，關鍵在於其「鋪采摛文」的排比鋪張與正反對照：寫四君功業，以「并國二十、移風易俗、散六國之從、蠶食諸侯」四組整齊句式氣貫長虹；寫秦王所用之物，鋪陳崑山玉、隨和寶、明月珠、太阿劍、鄭衛桑間之樂，再反詰「擊甕叩缶、彈箏搏髀」之秦聲，以「所重者在乎色樂珠玉，而所輕者在乎人民」一針見血揭穿秦王雙重標準；篇末「泰山不讓土壤，故能成其大；河海不擇細流，故能就其深」則以對偶兼排比將氣勢推向最高峰。",
                  formula: "修辭特色：史事排比（強氣勢）＋ 鋪陳物產（漢賦先聲）＋ 駢偶對仗（駢文初祖）＋ 設問反詰（逼對方自省）",
                  svgCaption: "〈諫逐客書〉正反對比修辭與氣勢推升圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="諫逐客書對比修辭圖">
  <defs>
    <marker id="zh-zh1-1-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈諫逐客書〉雙重標準對比與譬喻升華</text>
  <rect x="24" y="48" width="200" height="92" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="124" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">對「外國器物聲色」</text>
  <text x="124" y="92" text-anchor="middle" font-size="11" fill="#1e40af">崑山玉・太阿劍・鄭衛樂</text>
  <text x="124" y="112" text-anchor="middle" font-size="11" fill="#1e40af">不問產地，唯「快意適觀」</text>
  <text x="124" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">（包容接納・唯美是取）</text>
  <rect x="256" y="48" width="200" height="92" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="356" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">對「外國賢才客卿」</text>
  <text x="356" y="92" text-anchor="middle" font-size="11" fill="#7f1d1d">不論可否、不論曲直</text>
  <text x="356" y="112" text-anchor="middle" font-size="11" fill="#7f1d1d">非秦者去、為客者逐</text>
  <text x="356" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">（排斥驅離・重物輕人）</text>
  <line x1="224" y1="94" x2="252" y2="94" stroke="#475569" stroke-width="1.5"/>
  <text x="240" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">VS</text>
  <rect x="40" y="160" width="400" height="78" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="240" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">譬喻升華：王者氣象 vs. 資敵之禍</text>
  <text x="240" y="202" text-anchor="middle" font-size="11" fill="#047857">正面：泰山不讓土壤、河海不擇細流 → 王者不卻眾庶，故能明其德</text>
  <g class="svg-anno">
    <text x="240" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">反面：卻客以業諸侯 ＝ 藉寇兵而齎盜糧（助敵損己）</text>
  </g>
</svg>`
                },
                {
                  heading: "〈鴻門宴〉人物群像對比與性格決定命運",
                  content:
                    "司馬遷在〈鴻門宴〉中安排了三組高度對稱的人物映照：(1)主帥對比——項羽剛愎自用、優柔寡斷、好大喜功（一聽劉邦卑辭便脫口供出告密者曹無傷，對范增三舉玉玦默然不應）；劉邦能屈能伸、多謀善聽、果決狠辣（脫險返營「立誅殺曹無傷」）；(2)謀士對比——范增老辣敏銳卻性急失度（拔劍撞破玉斗怒罵「豎子不足與謀」）；張良沉著冷靜、運籌帷幄（善用項伯、引樊噲入帳、巧辭留謝）；(3)武將對比——樊噲粗中有細、忠勇有謀（帶劍擁盾入帳，先以壯士氣魄折服項羽，再以懷王之約反將項羽一軍），反襯項莊舞劍的被動無功。",
                  formula: "雙雄（項羽自負優柔 vs. 劉邦忍辱果決）＋ 謀士（范增性急 vs. 張良沉穩）＋ 猛將（樊噲粗中有細）",
                  svgCaption: "〈鴻門宴〉楚漢雙方人物性格對照矩陣",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鴻門宴楚漢人物性格對照圖">
  <defs>
    <linearGradient id="zh-zh1-1-u2-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef2f2"/>
      <stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-1-u2-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈鴻門宴〉楚漢陣營三組人物對比</text>
  <rect x="20" y="44" width="210" height="54" rx="6" fill="#ffffff" stroke="#dc2626"/>
  <text x="125" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">項羽（楚軍主帥）</text>
  <text x="125" y="85" text-anchor="middle" font-size="10" fill="#7f1d1d">直率自負、優柔寡斷、輕洩曹無傷</text>
  <rect x="250" y="44" width="210" height="54" rx="6" fill="#ffffff" stroke="#2563eb"/>
  <text x="355" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">劉邦（漢軍主帥）</text>
  <text x="355" y="85" text-anchor="middle" font-size="10" fill="#1e40af">能屈能伸、善納諫言、返營立誅內奸</text>
  <rect x="20" y="108" width="210" height="54" rx="6" fill="#ffffff" stroke="#ea580c"/>
  <text x="125" y="129" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">范增（楚軍謀士）</text>
  <text x="125" y="149" text-anchor="middle" font-size="10" fill="#7c2d12">洞燭先機、數目舉玦、怒撞玉斗失和</text>
  <rect x="250" y="108" width="210" height="54" rx="6" fill="#ffffff" stroke="#0d9488"/>
  <text x="355" y="129" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">張良（漢軍謀士）</text>
  <text x="355" y="149" text-anchor="middle" font-size="10" fill="#134e4a">冷靜周密、借力項伯、巧妙留謝脫身</text>
  <rect x="20" y="172" width="210" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="125" y="198" text-anchor="middle" font-size="11" fill="#334155">項伯（洩密私情）・項莊（刺殺未果）</text>
  <rect x="250" y="172" width="210" height="44" rx="6" fill="#ffffff" stroke="#16a34a"/>
  <text x="355" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">樊噲（忠勇有謀・生彘肩折服項羽）</text>
  <g class="svg-anno">
    <text x="240" y="240" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">《史記》筆法：在生死張力中以性格缺陷預示楚敗漢勝的歷史結局</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "樊噲在鴻門宴上「生彘肩、飲斗卮酒」後，對項羽發表的長篇慷慨陳詞，為何能讓氣勢凌人的項羽「未有以應」？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析《史記》「互見法」與「本紀」體例的史觀意義，並探討李斯法家政論的功利本質與歷史反諷。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 《史記》「互見法」與項羽入〈本紀〉之史觀",
                  content:
                    "[超綱延伸] 司馬遷創設「本紀、表、書、世家、列傳」五體，其中「本紀」原記歷代天子政事，然而司馬遷破格將未曾稱帝的項羽列入〈項羽本紀〉，係因秦亡漢興之際「政由羽出」，體現「不以成敗論英雄」的實錄精神。此外，《史記》善用「互見法」——於本篇集中呈現主角主調，將其側面事蹟分載他篇以互補：如〈項羽本紀〉寫鴻門宴著重渲染項羽的婦人之仁與剛愎失機，而劉邦入關「約法三章」的政治手腕則詳見於〈高祖本紀〉，兩相參讀方見楚漢成敗全貌。",
                  formula: "項羽入本紀＝實錄精神（政由羽出、不以成敗論英雄）；互見法＝本篇定主調＋他篇補細節",
                  svgCaption: "《史記》五體架構與「互見法」運作示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="史記五體與互見法示意圖">
  <defs>
    <marker id="zh-zh1-1-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《史記》五體架構與「互見法」敘事美學</text>
  <rect x="20" y="46" width="82" height="50" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="61" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">本紀(12)</text>
  <text x="61" y="86" text-anchor="middle" font-size="10" fill="#7f1d1d">帝王・項羽</text>
  <rect x="110" y="46" width="82" height="50" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="151" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">世家(30)</text>
  <text x="151" y="86" text-anchor="middle" font-size="10" fill="#78350f">諸侯・孔子</text>
  <rect x="200" y="46" width="82" height="50" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="241" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">列傳(70)</text>
  <text x="241" y="86" text-anchor="middle" font-size="10" fill="#1e40af">各類人物</text>
  <rect x="290" y="46" width="80" height="50" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="330" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">表(10)</text>
  <text x="330" y="86" text-anchor="middle" font-size="10" fill="#14532d">大事年表</text>
  <rect x="378" y="46" width="82" height="50" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="419" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">書(8)</text>
  <text x="419" y="86" text-anchor="middle" font-size="10" fill="#4c1d95">典章制度</text>
  <rect x="32" y="120" width="184" height="62" rx="8" fill="#ffffff" stroke="#7c3aed"/>
  <text x="124" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">〈項羽本紀〉主寫</text>
  <text x="124" y="162" text-anchor="middle" font-size="10" fill="#334155">鴻門宴失機、霸氣與悲劇性格</text>
  <rect x="264" y="120" width="184" height="62" rx="8" fill="#ffffff" stroke="#7c3aed"/>
  <text x="356" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">〈留侯世家〉〈高祖本紀〉補寫</text>
  <text x="356" y="162" text-anchor="middle" font-size="10" fill="#334155">張良謀畫、劉邦約法三章與收民心</text>
  <line x1="216" y1="151" x2="260" y2="151" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#zh-zh1-1-u2-m4)"/>
  <g class="svg-anno">
    <rect x="32" y="198" width="416" height="40" rx="6" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">[超綱延伸] 互見法既維持單篇人物焦點，又使全書史實立體互證</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#6d28d9">魯迅譽《史記》為「史家之絕唱，無韻之離騷」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 李斯政論的法家功利底色與歷史反諷",
                  content:
                    "[超綱延伸] 〈諫逐客書〉高舉「泰山不讓土壤、河海不擇細流，王者不卻眾庶」的開放胸襟，看似充滿包容氣度，但細究其底層邏輯，實為法家「富國強兵、成就帝業」的純粹工具理性——李斯所重者乃「客卿有助於秦滅六國」，一旦帝國統一，同一位李斯卻在十餘年後上書建議「焚書」、嚴禁私學與異議，甚至在沙丘之變中曲從趙高，終遭腰斬咸陽。將〈諫逐客書〉置於李斯一生政治軌跡中對讀，更能看見先秦秦漢士人在「依附皇權」與「堅持道統」之間的深層張力。",
                  formula: "諫逐客書（開放納才＝為秦統一） ↔ 焚書議（思想專制＝為秦固權） → 皆根源於法家帝國功利主義",
                  svgCaption: "李斯法家工具理性與歷史命運反諷圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="李斯政治軌跡與法家邏輯圖">
  <defs>
    <marker id="zh-zh1-1-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">李斯政治思想的統一性與歷史反諷</text>
  <rect x="26" y="54" width="186" height="82" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="119" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">秦王政十年：〈諫逐客書〉</text>
  <text x="119" y="98" text-anchor="middle" font-size="11" fill="#14532d">主張廣納六國客卿</text>
  <text x="119" y="118" text-anchor="middle" font-size="10" fill="#15803d">目的：加速秦國兼併天下</text>
  <line x1="212" y1="95" x2="262" y2="95" stroke="#b91c1c" stroke-width="2" marker-end="url(#zh-zh1-1-u2-m5)"/>
  <rect x="268" y="54" width="186" height="82" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="361" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">始皇三十四年：〈焚書議〉</text>
  <text x="361" y="98" text-anchor="middle" font-size="11" fill="#7f1d1d">主張禁絕私學與詩書</text>
  <text x="361" y="118" text-anchor="middle" font-size="10" fill="#b91c1c">目的：鞏固中央集權專制</text>
  <rect x="34" y="156" width="412" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">底層核心不變：法家「功利效能至上」與「唯君權是從」</text>
  <g class="svg-anno">
    <text x="240" y="218" text-anchor="middle" font-size="11" fill="#475569">歷史反諷：昔日以客卿身分助秦一統，終因喪失獨立風骨而受制趙高、腰斬咸陽</text>
    <text x="240" y="238" text-anchor="middle" font-size="10" fill="#64748b">（參見《史記・李斯列傳》「倉鼠之嘆」與「牽黃犬出上蔡東門」悲劇）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 司馬遷為何將未曾稱帝的項羽列入〈本紀〉、將未曾封侯的孔子列入〈世家〉？這展現了何種史家史觀？"
            }
          },
          confusions: [
            {
              title: "《史記》與《漢書》體例比較",
              compareTable: {
                headers: ["比較向度", "《史記》（司馬遷）", "《漢書》（班固）"],
                rows: [
                  ["斷代性質", "紀傳體「通史」始祖（黃帝～漢武帝）", "紀傳體「斷代史」始祖（西漢一朝）"],
                  ["五體名稱", "本紀、表、書、世家、列傳（130 篇）", "紀、表、志、傳（無世家，「書」改稱「志」）"],
                  ["文章風格", "雄深雅健、富浪漫悲劇抒情色彩", "典雅整飭、謹嚴詳贍、漢賦鋪陳感較濃"],
                  ["人物評價", "重真情實錄，列項羽入本紀、孔子入世家", "重儒家正統與名分，改項羽入〈列傳〉"]
                ]
              },
              trapAlert: "常考陷阱：《史記》稱「書」，《漢書》改稱「志」並取消「世家」；《史記》是通史，《漢書》才是斷代史。"
            },
            {
              title: "〈鴻門宴〉易混淆典故與詞語辨析",
              compareTable: {
                headers: ["原文詞句", "精準釋義與出處語境", "常見誤解陷阱"],
                rows: [
                  ["秋豪不敢有所近", "「秋豪」通「秋毫」，喻極細微之物（指財物絲毫不取）", "誤解為秋季豪傑或軍隊秋毫之禮"],
                  ["沛公今事有急，亡去不義", "「亡」為「逃跑、私自離開」之意", "誤譯為「死亡」"],
                  ["大行不顧細謹，大禮不辭小讓", "成大事者不拘泥小節（樊噲勸劉邦不辭而別）", "誤植為張良或劉邦所說"],
                  ["人為刀俎，我為魚肉", "喻處於任人宰割的被動險境（樊噲警語）", "「俎」為砧板，切勿誤作「祖」或解為容器"]
                ]
              },
              trapAlert: "「大行不顧細謹」與「如今人方為刀俎，我為魚肉，何辭為」皆為樊噲所言，顯示樊噲絕非有勇無謀之莽夫。"
            }
          ],
          questions: [
            {
              id: "zh-zh1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文學常識基礎",
              stem: "關於李斯〈諫逐客書〉與司馬遷《史記》的敘述，下列何者正確？",
              options: [
                { label: "A", text: "李斯上〈諫逐客書〉的直接導火線是韓國水工鄭國間秦事件，引發秦國宗室排斥客卿" },
                { label: "B", text: "〈諫逐客書〉全文純用四六駢偶寫成，絕無散句，故為唐代古文運動所推崇" },
                { label: "C", text: "《史記》是中國第一部紀傳體斷代史，專記西漢開國至漢武帝時期的歷史" },
                { label: "D", text: "〈鴻門宴〉選自《史記・高祖本紀》，主要在讚揚劉邦勇猛善戰的武將氣魄" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對〈諫逐客書〉寫作背景：鄭國修渠疲秦計敗露，宗室大臣建議逐客。",
                  "核對其餘敘述：〈諫逐客書〉屬駢散交錯，《史記》為通史，〈鴻門宴〉選自〈項羽本紀〉。"
                ],
                conceptBasis: "〈諫逐客書〉寫作背景與《史記》體例常識。",
                optionAnalysis: {
                  A: "正確：鄭國事件引爆秦宗室排外浪潮，李斯遂作〈諫逐客書〉力諫秦王。",
                  B: "錯誤：〈諫逐客書〉乃駢散兼用、氣勢雄渾，被譽為駢文先聲而非純四六駢文。",
                  C: "錯誤：《史記》是紀傳體「通史」，起自黃帝，非斷代史。",
                  D: "錯誤：〈鴻門宴〉選自《史記・項羽本紀》，重點在刻畫楚漢雙雄性格與張力。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "禮俗席次判讀",
              stem: "〈鴻門宴〉記載：「項王、項伯東向坐；亞父南向坐；沛公北向坐；張良西向侍。」依漢代室內宴飲禮俗，下列解讀何者正確？",
              options: [
                { label: "A", text: "劉邦北向而坐，象徵他已獲得關中王的最高尊位" },
                { label: "B", text: "項羽與項伯東向坐居於最尊之位，展現項羽自居霸主、傲視劉邦的心理" },
                { label: "C", text: "范增南向坐位居最卑，顯示項羽早已完全不信任范增" },
                { label: "D", text: "張良西向侍坐於最尊之位，因項伯極力推崇張良為貴賓" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "漢代室內座次尊卑順序為：東向（最尊）＞南向（次尊）＞北向（次卑）＞西向（最卑，侍坐）。",
                  "項羽毫不謙讓地據東向尊位，將前來謝罪的客方劉邦置於北向卑位，凸顯其自大。"
                ],
                conceptBasis: "漢代室內宴飲座次禮俗與人物心理映襯。",
                optionAnalysis: {
                  A: "錯誤：室內北向坐為卑位，表現劉邦受制於人、卑躬示弱的處境。",
                  B: "正確：東向坐為室內最尊之位，項羽與項伯居之，盡顯傲慢霸氣。",
                  C: "錯誤：南向坐為次尊，顯示項羽仍尊范增為「亞父」，僅次於己。",
                  D: "錯誤：西向侍為最卑之侍坐位置，且近門便於張良進出召喚樊噲。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "政論修辭賞析",
              passage: {
                title: "李斯〈諫逐客書〉（節錄）",
                meta: "公版古文｜秦代政論",
                blocks: [
                  {
                    label: "選文",
                    body: "夫物不產於秦，可寶者多；士不產於秦，而願忠者眾。今逐客以資敵國，損民以益讎，內自虛而外樹怨於諸侯，求國無危，不可得也。……是以泰山不讓土壤，故能成其大；河海不擇細流，故能就其深；王者不卻眾庶，故能明其德。是以地無四方，民無異國，四時充美，鬼神降福，此五帝、三王之所以無敵也。"
                  }
                ]
              },
              stem: "關於上引〈諫逐客書〉選段的論證手法與修辭效果，下列分析何者正確？",
              options: [
                { label: "A", text: "作者透過「物不產於秦」與「士不產於秦」的類比，指出人才應如異國奇珍般以血統與產地為唯一篩選標準" },
                { label: "B", text: "「損民以益讎」運用借代修辭，旨在說明秦國應將本國百姓遷移至他國以減少糧食負擔" },
                { label: "C", text: "「泰山不讓土壤……河海不擇細流……王者不卻眾庶」以排比兼譬喻由自然現象推及治國胸襟，使論說氣勢磅礴" },
                { label: "D", text: "「此五帝、三王之所以無敵也」意在嘲諷五帝、三王過於仁慈，不如秦國武力強盛" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析選段修辭：「泰山不讓土壤……河海不擇細流……王者不卻眾庶」三句結構工整（排比），並以自然高山深海譬喻王者海納百川之氣度。",
                  "檢核其餘選項皆曲解文意（非以血統為唯一標準、非遷移百姓、非嘲諷五帝三王）。"
                ],
                conceptBasis: "〈諫逐客書〉類比、譬喻與排比修辭賞析。",
                optionAnalysis: {
                  A: "錯誤：作者恰恰反對以產地籍貫作為篩選標準，主張唯才是用。",
                  B: "錯誤：「損民以益讎」指驅逐人才削弱己方、反而壯大敵國實力，且為對比而非遷移百姓。",
                  C: "正確：精準指出排比與譬喻交融所營造的宏闊說服氣勢。",
                  D: "錯誤：作者引五帝、三王乃正面樹立典範，激發秦王成就統一大業之志。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "人物動作細節判讀",
              passage: {
                title: "司馬遷《史記・項羽本紀》〈鴻門宴〉（節錄）",
                meta: "公版古文｜漢代史傳",
                blocks: [
                  {
                    label: "選文",
                    body: "范增數目項王，舉所佩玉玦以示之者三，項王默然不應。范增起，出召項莊，謂曰：「君王為人不忍。若入前為壽，壽畢，請以劍舞，因擊沛公於坐，殺之。不者，若屬皆且為所虜。」莊則入為壽。壽畢，曰：「君王與沛公飲，軍中無以為樂，請以劍舞。」項王曰：「諾。」項莊拔劍起舞，項伯亦拔劍起舞，常以身翼蔽沛公，莊不得擊。"
                  }
                ]
              },
              stem: "細讀上文〈鴻門宴〉片段，關於人物動作背後的心理與戲劇張力，下列解讀何者錯誤？",
              options: [
                { label: "A", text: "范增「舉所佩玉玦以示之者三」，借「玦」與「決」諧音，一再暗示項羽當機立斷誅殺劉邦" },
                { label: "B", text: "項王「默然不應」，展現其優柔寡斷與沽名釣譽、不願背負殺降惡名的複雜心理" },
                { label: "C", text: "項伯「常以身翼蔽沛公」，顯示項伯為報張良昔日救命之恩，竟在軍國大事上徇私護敵" },
                { label: "D", text: "范增評價項王「為人不忍」，意在讚美項羽仁德寬厚、定能以德服人統一天下" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目問「何者錯誤」。",
                  "范增說「君王為人不忍」後緊接警告「不者，若屬皆且為所虜」，顯然是對項羽心軟誤事、錯失除患良機的深切焦慮與批評，絕非讚美其能以德服人。"
                ],
                conceptBasis: "〈鴻門宴〉動作細節（舉玉玦、默然、翼蔽）與人物心理剖析。",
                optionAnalysis: {
                  A: "不選（敘述正確）：「玦」諧音「決」，三舉玉玦凸顯范增的急切。",
                  B: "不選（敘述正確）：「默然不應」四字生動刻畫項羽的猶疑與錯失戰機。",
                  C: "不選（敘述正確）：項伯以私情凌駕楚軍大局，形成楚營內部裂痕。",
                  D: "正確（本敘述錯誤）：「為人不忍」在范增口中是憂慮項羽婦人之仁必釀大禍，絕非讚美。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "語句對比與修辭",
              stem: "〈諫逐客書〉中「此所謂藉寇兵而齎盜糧者也」一句，以生動譬喻點出逐客的致命惡果。下列各句所使用的說理方式或成語意涵，何者與此句最為接近？",
              options: [
                { label: "A", text: "閼秦以利晉，唯君圖之（助長敵人、損害自身）" },
                { label: "B", text: "項莊舞劍，意在沛公（另有所圖、聲東擊西）" },
                { label: "C", text: "人為刀俎，我為魚肉（處境危殆、任人宰割）" },
                { label: "D", text: "勞苦而功高如此，未有封侯之賞（賞罰不公、心懷怨懟）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "理解「藉寇兵而齎盜糧」：借武器給敵寇、送糧食給強盜，喻「做損己利敵的蠢事」。",
                  "「閼（闕）秦以利晉」意為削弱秦國以壯大晉國，與「損己資敵」核心邏輯完全一致。"
                ],
                conceptBasis: "先秦秦漢說理文核心譬喻與跨篇邏輯類比。",
                optionAnalysis: {
                  A: "正確：兩者皆以「削弱己方反而壯大對手」的戰略矛盾勸諫當權者。",
                  B: "錯誤：此句喻表面掩飾、實則暗藏殺機，非損己資敵。",
                  C: "錯誤：此句喻己方處於弱勢被動，非助長敵人。",
                  D: "錯誤：此句指責項羽虧待功臣，非損己利敵之譬喻。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "現代素養跨領域閱讀",
              passage: {
                title: "組織決策中的「人才流動」與「資訊濾泡」",
                meta: "原創現代管理素養文本",
                blocks: [
                  {
                    label: "現代評述",
                    body: "現代組織行為學研究指出，當一個快速擴張的團隊開始排斥「外部空降人才」、只願重用出身相同的核心元老時，往往會迅速陷入「同溫層效應」與「創新停滯」。歷史與商戰一再證明，排外政策最致命的後遺症不只是內部戰力下滑，更在於被驅離的外部專才往往會帶著核心技術與機密轉投競爭對手，形成雙重打擊。反之，高韌性的領導者在面對內部危機時，除了廣納多元人才，更必須建立嚴格的「紀律與情報防線」——對外能忍辱周旋、靈活讓步，對內則須迅速清除洩密破口，方能在激烈競爭中轉危為安。"
                  }
                ]
              },
              stem: "若以上述現代組織管理觀點檢視本單元兩篇古典名作，下列對應分析何者最為貼切？",
              options: [
                { label: "A", text: "項羽在鴻門宴上當面揭露曹無傷告密，充分展現了建立「情報防線」的高超領導手腕" },
                { label: "B", text: "劉邦脫險返營後立刻誅殺曹無傷，代表他陷入了盲目排斥外部人才的同溫層效應" },
                { label: "C", text: "秦國宗室排擠客卿正是陷入「同溫層排外」，而李斯警示被逐客卿轉投六國正是「雙重打擊」" },
                { label: "D", text: "范增在鴻門宴後怒撞玉斗，證明楚軍團隊具備極高的內部協作韌性" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "將現代組織概念「排外雙重打擊」對應秦國逐客（內部人才流失＋客卿轉投敵國「業諸侯」）。",
                  "核對其餘三項皆與〈鴻門宴〉史實相悖（項羽洩密是情報失守；劉邦誅曹無傷是清除洩密破口；范增撞玉斗是內部裂痕加劇）。"
                ],
                conceptBasis: "跨領域素養閱讀：現代組織管理與古典歷史文本對照。",
                optionAnalysis: {
                  A: "錯誤：項羽輕率供出內線曹無傷，反而是徹底破壞情報防線的失策。",
                  B: "錯誤：劉邦立誅曹無傷對應文中的「對內迅速清除洩密破口」，非排斥人才。",
                  C: "正確：精準對應秦國排外危機與「逐客以資敵國」的雙重打擊。",
                  D: "錯誤：范增撞玉斗並痛罵「豎子不足與謀」，恰恰顯示楚營君臣離心。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "《史記》互見法對讀 [超綱延伸]",
              passage: {
                title: "《史記・高祖本紀》與〈項羽本紀〉對讀（節錄）",
                meta: "公版古文｜互見法專題",
                blocks: [
                  {
                    label: "甲文（高祖本紀）",
                    body: "沛公欲王關中，使子嬰為相，珍寶盡有之。……樊噲諫沛公出舍，沛公不聽。良曰：「夫秦為無道，故沛公得至此。夫為天下除殘賊，宜縞素為資。今始入秦，即安其樂，此所謂『助桀為虐』。且『忠言逆耳利於行，毒藥苦口利於病』，願沛公聽樊噲言。」沛公乃還軍霸上。"
                  },
                  {
                    label: "乙文（項羽本紀）",
                    body: "沛公居山東時，貪於財貨，好美姬。今入關，財物無所取，婦女無所幸，此其志不在小。吾令人望其氣，皆為龍虎，成五采，此天子氣也。急擊勿失！"
                  }
                ]
              },
              stem: "[超綱延伸] 對讀上引《史記》甲、乙兩段，最能體現司馬遷史傳寫作的哪一特色與歷史洞察？",
              options: [
                { label: "A", text: "乙文證明劉邦本性清廉寡欲、從不貪戀秦宮財色，甲文則是司馬遷刻意抹黑劉邦的筆誤" },
                { label: "B", text: "透過「互見法」參照可知，劉邦能克制私欲還軍霸上實歸功於善聽樊噲、張良忠諫，反襯范增雖洞察劉邦大志，卻無法說動剛愎的項羽" },
                { label: "C", text: "甲、乙兩文皆強調「望氣」等陰陽迷信才是決定楚漢成敗的唯一關鍵，淡化了人謀的重要性" },
                { label: "D", text: "由甲文可知張良與樊噲素來不和，兩人常在劉邦面前互相攻訐" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "甲文揭示劉邦入關初原想留居秦宮享樂，是聽從樊噲、張良諫言才改弦易轍「還軍霸上」。",
                  "乙文呈現范增看見劉邦「財物無所取，婦女無所幸」的外在結果而驚覺其志不在小。兩文互見，凸顯「善聽諫言」與「剛愎拒諫」的成敗分野。"
                ],
                conceptBasis: "[超綱延伸] 《史記》互見法與楚漢君臣納諫互動對比。",
                optionAnalysis: {
                  A: "錯誤：甲文正是司馬遷實錄劉邦原有貪欲，透過納諫克制才顯其能屈能伸，非筆誤。",
                  B: "正確：精準掌握《史記》互見法的立體敘事功能與楚漢君臣互動對比。",
                  C: "錯誤：甲文全然著眼於「納諫與民心」，乙文望氣只是范增強調危機的修辭佐證，絕非唯一關鍵。",
                  D: "錯誤：甲文中張良明確勸劉邦「願沛公聽樊噲言」，兩人高度協作而非不和。"
                }
              }
            },
            {
              id: "zh-zh1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "文學史定位 [超綱延伸]",
              stem: "[超綱延伸] 近代學者評〈諫逐客書〉為「駢文之初祖、漢賦之先聲」，同時又將其視為秦代散文最高峰。下列何者最能解釋此一跨文體的文學史評價？",
              options: [
                { label: "A", text: "全篇嚴格遵守平仄押韻與四六字數限制，與六朝駢文格式分毫不差" },
                { label: "B", text: "因李斯為楚人，全篇皆以楚地方言與「兮」字句寫成，直接繼承《楚辭》體式" },
                { label: "C", text: "該文是中國歷史上第一篇純粹描寫山水景物的抒情小品，毫無政治議論成分" },
                { label: "D", text: "篇中大量鋪陳異國珍寶美色聲樂，具漢賦鋪采摛文之風；又善用工整排偶句式與散行氣勢交錯，預開後世駢文對仗美學" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "解析「漢賦先聲」：鋪陳崑山玉、隨和寶、明月珠、鄭衛樂等，具「鋪采摛文」之誇飾鋪排特色。",
                  "解析「駢文初祖」：多用對偶排比（如「泰山不讓土壤……河海不擇細流……」），與散句交融成雄辯氣勢。"
                ],
                conceptBasis: "[超綱延伸] 〈諫逐客書〉在中國散文、駢文與漢賦演變史上的樞紐地位。",
                optionAnalysis: {
                  A: "錯誤：平仄四六嚴格格律係南朝至唐代才成熟，秦代〈諫逐客書〉乃駢散交錯，並無嚴格平仄限制。",
                  B: "錯誤：全篇以秦漢典雅書面政論散文寫成，並未使用「兮」字楚辭體。",
                  C: "錯誤：〈諫逐客書〉是極具現實政治目的的奏議政論文，非山水抒情小品。",
                  D: "正確：準確說明其「鋪排物產（漢賦）」與「對偶排比（駢文）」雙重先驅特徵。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 3: zh1-1-u3 (Ch3) ==================== */
        {
          id: "zh1-1-u3",
          gradeId: "zh1",
          gradeLabel: "高一",
          semesterId: "zh1-1",
          semesterLabel: "一上",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch3",
          title: "儒道思想與禮治典範",
          subtitle: "《大同與小康》與《論語》《孟子》《莊子》政治與人生思辨",
          examTags: ["大同與小康", "禮記", "論語", "孟子", "莊子", "儒道互補"],
          summary:
            "本單元以《禮記・禮運》〈大同與小康〉為核心，剖析儒家「天下為公」的最高政治理想與「以禮為紀」的現實小康秩序，並延伸對讀《論語》《孟子》的仁政民本與《莊子》的逍遙齊物，建立先秦儒道思想的立體思辨座標。",
          lessons: {
            basic: {
              focus: "認識《禮記》經典定位，清晰區辨「大同之世」與「小康之世」在政權傳承、社會保障、資源觀與治安上的差異。",
              keyPoints: [
                {
                  heading: "《禮記》典籍定位與〈大同與小康〉背景",
                  content:
                    "《禮記》又稱《小戴禮記》，為西漢戴聖編訂之儒家論禮文集，與《周禮》《儀禮》並稱「三禮」，列於十三經；其中〈大學〉〈中庸〉二篇經宋代朱熹抽出，與《論語》《孟子》合稱「四書」。〈大同與小康〉選自《禮記・禮運》，記述孔子參與魯國蜡祭（歲末合祭萬物之禮）後，有感於禮崩樂壞而嘆息，弟子言偃（子游）發問，孔子遂娓娓道出「大道之行」（大同）與「大道既隱」（小康）兩種社會藍圖。",
                  formula: "三禮＝《周禮》＋《儀禮》＋《禮記》；四書＝《大學》＋《中庸》（皆出自《禮記》）＋《論語》＋《孟子》",
                  svgCaption: "儒家「三禮」與「四書」典籍系譜圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="儒家三禮與四書典籍系譜圖">
  <defs>
    <marker id="zh-zh1-1-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">儒家經典《禮記》與「三禮」「四書」系譜</text>
  <rect x="24" y="48" width="128" height="44" rx="8" fill="#e2e8f0" stroke="#64748b"/>
  <text x="88" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">《周禮》・《儀禮》</text>
  <rect x="176" y="48" width="128" height="44" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <text x="240" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">《禮記》（小戴）</text>
  <rect x="328" y="48" width="128" height="44" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="392" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">《論語》・《孟子》</text>
  <line x1="210" y1="92" x2="128" y2="128" stroke="#0f766e" stroke-width="1.5" marker-end="url(#zh-zh1-1-u3-m1)"/>
  <line x1="270" y1="92" x2="340" y2="128" stroke="#0f766e" stroke-width="1.5" marker-end="url(#zh-zh1-1-u3-m1)"/>
  <rect x="28" y="132" width="196" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">〈禮運〉篇</text>
  <text x="126" y="175" text-anchor="middle" font-size="11" fill="#78350f">〈大同與小康〉出處（孔子答子游）</text>
  <rect x="256" y="132" width="196" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="354" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">〈大學〉〈中庸〉二篇</text>
  <text x="354" y="175" text-anchor="middle" font-size="11" fill="#1d4ed8">宋・朱熹抽出與論孟合稱「四書」</text>
  <g class="svg-anno">
    <rect x="36" y="206" width="408" height="34" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">記憶點：《禮記》屬「三禮」之一，又孕育了「四書」中的兩書</text>
  </g>
</svg>`
                },
                {
                  heading: "大同之世 vs. 小康之世核心特徵對照",
                  content:
                    "大同社會是「大道之行也，天下為公」的理想境地：政權「選賢與能」（禪讓）、人際「講信修睦、不獨親其親」、社福「老有所終，壯有所用，幼有所長，矜寡孤獨廢疾者皆有所養」、資源「貨惡其棄於地也，不必藏於己；力惡其不出於身也，不必為己」、治安「謀閉而不興，盜竊亂賊而不作，故外戶而不閉」。小康社會則是「大道既隱，天下為家」的現實秩序：政權「大人世及以為禮」（世襲）、人際「各親其親」、以「城郭溝池」為固、以「禮義以為紀」，代表人物為禹、湯、文、武、成王、周公六君子。",
                  formula: "大同＝天下為公（禪讓・無私・外戶不閉） vs. 小康＝天下為家（世襲・城郭・禮義為紀・六君子）",
                  svgCaption: "大同之世與小康之世五大維度對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大同與小康對比圖">
  <defs>
    <linearGradient id="zh-zh1-1-u3-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ecfdf5"/>
      <stop offset="100%" stop-color="#fffbeb"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-1-u3-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈大同與小康〉雙重社會藍圖對比</text>
  <rect x="20" y="44" width="212" height="162" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/>
  <text x="126" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">大同之世（最高理想）</text>
  <text x="32" y="90" font-size="11" fill="#14532d">• 政治：天下為公、選賢與能</text>
  <text x="32" y="112" font-size="11" fill="#14532d">• 倫理：不獨親其親、博愛互信</text>
  <text x="32" y="134" font-size="11" fill="#14532d">• 社福：老壯幼矜寡廢疾皆養</text>
  <text x="32" y="156" font-size="11" fill="#14532d">• 財力：貨不藏己、力不為己</text>
  <text x="32" y="178" font-size="11" fill="#14532d">• 治安：謀閉不興、外戶不閉</text>
  <rect x="248" y="44" width="212" height="162" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
  <text x="354" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">小康之世（現實禮治）</text>
  <text x="260" y="90" font-size="11" fill="#78350f">• 政治：天下為家、大人世及</text>
  <text x="260" y="112" font-size="11" fill="#78350f">• 倫理：各親其親、各子其子</text>
  <text x="260" y="134" font-size="11" fill="#78350f">• 制度：禮義為紀、正君臣篤父子</text>
  <text x="260" y="156" font-size="11" fill="#78350f">• 財力：貨力為己、設制度立田里</text>
  <text x="260" y="178" font-size="11" fill="#78350f">• 治安：城郭溝池、謀用是作</text>
  <g class="svg-anno">
    <rect x="28" y="216" width="424" height="28" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">關鍵觀念：孔子並未否定小康，小康乃禮崩樂壞時「以禮維序」的務實典範</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「貨惡其棄於地也，不必藏於己；力惡其不出於身也，不必為己」中的兩個「惡」字讀音與意義為何？"
            },
            standard: {
              focus: "辨析儒家「仁、禮、義」內涵（孔孟異同）與道家「自然無為、齊物逍遙」（老莊異同），並掌握儒道互補的人格精神。",
              keyPoints: [
                {
                  heading: "《論語》與《孟子》：從「仁禮並重」到「性善民本」",
                  content:
                    "先秦儒家以孔子為宗師、孟子為亞聖。孔子核心在「仁」（內在道德自覺：忠恕、愛人）與「禮」（外在行為規範：克己復禮），強調「為政以德」、「因材施教」。孟子承繼孔子，進一步提出「性善論」（人皆有惻隱、羞惡、辭讓、是非四端之心），政治上主張「仁政王道」與「民貴君輕」（民為貴，社稷次之，君為輕），並以「大丈夫」（富貴不能淫，貧賤不能移，威武不能屈）確立士人的浩然正氣與人格尊嚴。",
                  formula: "孔子：仁（內核）＋禮（外範）＋德治 → 孟子：性善四端＋民貴君輕＋浩然之氣",
                  svgCaption: "先秦儒家孔孟思想承繼與深化結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孔孟思想承繼結構圖">
  <defs>
    <marker id="zh-zh1-1-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">先秦儒家思想深化：孔子 → 孟子</text>
  <rect x="22" y="48" width="194" height="142" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="119" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">孔子（《論語》）</text>
  <text x="34" y="96" font-size="11" fill="#1e40af">• 核心：仁（內）與禮（外）</text>
  <text x="34" y="118" font-size="11" fill="#1e40af">• 人性：性相近也，習相遠也</text>
  <text x="34" y="140" font-size="11" fill="#1e40af">• 政治：為政以德、正名定分</text>
  <text x="34" y="162" font-size="11" fill="#1e40af">• 風格：溫潤含蓄、語錄簡約</text>
  <line x1="216" y1="119" x2="260" y2="119" stroke="#1d4ed8" stroke-width="2" marker-end="url(#zh-zh1-1-u3-m2)"/>
  <rect x="264" y="48" width="194" height="142" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="361" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">孟子（《孟子》）</text>
  <text x="276" y="96" font-size="11" fill="#4c1d95">• 核心：仁義並舉、擴充四端</text>
  <text x="276" y="118" font-size="11" fill="#4c1d95">• 人性：明確主張「性善論」</text>
  <text x="276" y="140" font-size="11" fill="#4c1d95">• 政治：民貴君輕、王霸之辨</text>
  <text x="276" y="162" font-size="11" fill="#4c1d95">• 風格：氣勢充沛、善用譬喻</text>
  <g class="svg-anno">
    <rect x="32" y="204" width="416" height="38" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">對照荀子：荀子主張「性惡論」與「隆禮重法」，為儒家另一重要支流</text>
  </g>
</svg>`
                },
                {
                  heading: "《莊子》的「無用之用」、齊物觀與儒道互補",
                  content:
                    "道家以老子、莊子為代表。莊子針對戰國亂世與世俗功名束縛，善用奇幻寓言（如鯤鵬展翅、庖丁解牛、莊周夢蝶、大樗無用）打破人類中心與相對執念：(1)「齊物」——破除是非、大小、貴賤的僵化對立，體悟萬物各適其性；(2)「無用之用」——跳脫世俗工具價值，唯有不為世俗所用的大樹反能保全天年、庇蔭眾生；(3)「逍遙」——無待於外物，達致精神的絕對自由。中國歷代知識分子常在「達則兼善天下（儒家入世）」與「窮則獨善其身（道家出世）」間形成「儒道互補」的精神結構。",
                  formula: "莊子三境：破相對執念（齊物） → 轉功利視角（無用之用） → 精神自由（逍遙無待）",
                  svgCaption: "儒家入世與道家出世的「儒道互補」精神座標",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="儒道互補精神座標圖">
  <defs>
    <marker id="zh-zh1-1-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">中國士人「儒道互補」雙軌人生哲學</text>
  <circle cx="150" cy="126" r="76" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.8"/>
  <text x="128" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">儒家（入世）</text>
  <text x="128" y="120" text-anchor="middle" font-size="11" fill="#1e40af">仁義禮智・修齊治平</text>
  <text x="128" y="140" text-anchor="middle" font-size="11" fill="#1e40af">積極擔當社會責任</text>
  <text x="128" y="160" text-anchor="middle" font-size="10" fill="#1d4ed8">「知其不可而為之」</text>
  <circle cx="330" cy="126" r="76" fill="#ccfbf1" fill-opacity="0.7" stroke="#0d9488" stroke-width="1.8"/>
  <text x="352" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#115e59">道家（出世）</text>
  <text x="352" y="120" text-anchor="middle" font-size="11" fill="#134e4a">自然無為・齊物逍遙</text>
  <text x="352" y="140" text-anchor="middle" font-size="11" fill="#134e4a">超脫功名利祿束縛</text>
  <text x="352" y="160" text-anchor="middle" font-size="10" fill="#0f766e">「順應自然・保全天年」</text>
  <g class="svg-anno">
    <rect x="196" y="102" width="88" height="48" rx="6" fill="#ffffff" stroke="#64748b"/>
    <text x="240" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">外儒內道</text>
    <text x="240" y="140" text-anchor="middle" font-size="10" fill="#475569">進退皆安頓</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">如陶淵明、蘇軾：得志時濟世愛民，受挫時以莊子達觀自我療癒</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "莊子〈逍遙遊〉中「惠子謂莊子曰：吾有大樹，人謂之樗……大而無用」，莊子為何反而稱許這棵大樗樹？"
            },
            advanced: {
              focus: "[超綱延伸] 探究〈禮運大同〉是否融合道家色彩的學術公案，以及先秦諸子（儒、道、墨、法）治國路徑的深層對話。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 〈大同與小康〉中的「儒道融合」學術討論",
                  content:
                    "[超綱延伸] 細讀〈大同與小康〉，不少近代學者指出「大同」將「禮義」視為「大道既隱」後的次佳產物（小康階段才「禮義以為紀」），這與孔子平素高度推崇周禮、認為「郁郁乎文哉，吾從周」的立場似有張力，反而近似《老子》「失道而後德，失德而後仁，失仁而後義，失義而後禮」的歷史退化觀。因此學界普遍推測，〈禮運〉成篇於戰國晚期至漢初，正反映出當時儒家吸收道家自然無為與墨家兼愛尚賢思想，融鑄成更具包容性的「大同」烏托邦藍圖。",
                  formula: "〈禮運〉成篇背景＝儒家禮治核心 ＋ 道家大道自然觀 ＋ 墨家尚賢互利色彩（戰國漢初思想合流）",
                  svgCaption: "〈禮運大同〉融攝先秦諸子思想示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="禮運大同融攝諸子思想圖">
  <defs>
    <marker id="zh-zh1-1-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 〈禮運大同〉背後的先秦思想合流</text>
  <rect x="24" y="46" width="132" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">儒家主體</text>
  <text x="90" y="90" text-anchor="middle" font-size="10" fill="#1e40af">仁愛教化・小康禮義</text>
  <rect x="174" y="46" width="132" height="58" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">道家痕跡</text>
  <text x="240" y="90" text-anchor="middle" font-size="10" fill="#134e4a">大道既隱而後興禮</text>
  <rect x="324" y="46" width="132" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">墨家呼應</text>
  <text x="390" y="90" text-anchor="middle" font-size="10" fill="#78350f">選賢與能・兼愛無私</text>
  <line x1="90" y1="104" x2="210" y2="140" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#zh-zh1-1-u3-m4)"/>
  <line x1="240" y1="104" x2="240" y2="140" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#zh-zh1-1-u3-m4)"/>
  <line x1="390" y1="104" x2="270" y2="140" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#zh-zh1-1-u3-m4)"/>
  <rect x="108" y="146" width="264" height="50" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="240" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">《禮記・禮運》大同理想藍圖</text>
  <text x="240" y="186" text-anchor="middle" font-size="10" fill="#4c1d95">影響近代康有為《大同書》與孫中山「天下為公」</text>
  <g class="svg-anno">
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#475569">學界觀察：經典並非封閉孤立，常在歷史流傳中吸收各家精華</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 先秦四大顯學（儒、道、墨、法）治國方案對比",
                  content:
                    "[超綱延伸] 面對春秋戰國禮崩樂壞的失序危機，先秦四大顯學提出截然不同的解方：儒家開出「德禮教化」處方，主張正名定分、恢復仁愛倫常；道家開出「無為反樸」處方，認為人為制度與智巧正是亂源，宜清靜無為、小國寡民；墨家開出「兼愛尚同」處方，反對儒家「愛有差等」與厚葬繁禮，主張兼愛、非攻、節用、尚賢；法家（韓非、李斯）則以「人性好利」為前提，否定道德教化效能，主張以嚴刑峻法、君主權術與威勢（法、術、勢）建立高效率集權國家。",
                  formula: "儒（禮樂德化・愛有差等）｜道（自然無為）｜墨（兼愛非攻・節用）｜法（法術勢・嚴刑集權）",
                  svgCaption: "先秦儒、道、墨、法四大流派治國對策矩陣",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="先秦儒道墨法治國對策圖">
  <defs>
    <linearGradient id="zh-zh1-1-u3-g2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-1-u3-g2)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">先秦四大流派面對「亂世」的治國藥方</text>
  <rect x="20" y="44" width="214" height="86" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">儒家（孔・孟・荀）</text>
  <text x="127" y="88" text-anchor="middle" font-size="11" fill="#1e40af">病根：禮崩樂壞、人心失仁</text>
  <text x="127" y="108" text-anchor="middle" font-size="11" fill="#1e40af">藥方：推己及人（愛有差等）、禮樂德化</text>
  <rect x="246" y="44" width="214" height="86" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">道家（老・莊）</text>
  <text x="353" y="88" text-anchor="middle" font-size="11" fill="#134e4a">病根：人為干預、名利智巧太盛</text>
  <text x="353" y="108" text-anchor="middle" font-size="11" fill="#134e4a">藥方：清靜無為、反樸歸真</text>
  <rect x="20" y="142" width="214" height="86" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">墨家（墨子）</text>
  <text x="127" y="186" text-anchor="middle" font-size="11" fill="#78350f">病根：彼此私愛、攻伐浪費</text>
  <text x="127" y="206" text-anchor="middle" font-size="11" fill="#78350f">藥方：兼愛（無差等）、非攻、節用</text>
  <rect x="246" y="142" width="214" height="86" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">法家（商鞅・韓非）</text>
  <text x="353" y="186" text-anchor="middle" font-size="11" fill="#7f1d1d">病根：法度不嚴、君權旁落</text>
  <text x="353" y="206" text-anchor="middle" font-size="11" fill="#7f1d1d">藥方：法・術・勢並用、信賞必罰</text>
  <g class="svg-anno">
    <text x="240" y="246" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">學測常考判讀：辨別古文引文屬於哪一學派的關鍵在「愛有無差等」與「對禮法的態度」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 儒家「仁愛」與墨家「兼愛」最大的哲學分歧點在哪裡？"
            }
          },
          confusions: [
            {
              title: "〈大同與小康〉高頻通假與字義辨析",
              compareTable: {
                headers: ["原文語句", "正確讀音與精準釋義", "常見誤讀陷阱"],
                rows: [
                  ["選賢「與」能", "「與」通「舉」，音ㄐㄩˇ，推舉之意", "誤讀為ㄩˇ並解為「和、給予」"],
                  ["「矜」、寡、孤、獨", "「矜」通「鰥」，音ㄍㄨㄢ，年老無妻者", "誤讀為ㄐㄧㄣ並解為「驕傲、憐憫」"],
                  ["男有「分」，女有歸", "「分」音ㄈㄣˋ，職分、工作；「歸」指女子出嫁有所歸宿", "誤將「分」讀作ㄈㄣ（分開）"],
                  ["「惡」其棄於地也", "「惡」音ㄨˋ，厭惡（討厭資源被浪費棄置）", "誤讀為ㄜˋ（邪惡）"]
                ]
              },
              trapAlert: "四類弱勢精準對應：矜（鰥，老而無妻）、寡（老而無夫）、孤（幼而無父）、獨（老而無子），切勿混淆「孤」與「獨」！ "
            },
            {
              title: "先秦諸子代表譬喻與核心概念配對",
              compareTable: {
                headers: ["諸子典籍", "經典譬喻／寓言", "核心哲學意涵"],
                rows: [
                  ["《論語》", "歲寒，然後知松柏之後凋也", "艱難逆境方能考驗君子堅貞節操"],
                  ["《孟子》", "五十步笑百步／魚與熊掌", "本質相同僅程度之差／捨生取義的價值抉擇"],
                  ["《莊子》", "庖丁解牛／莊周夢蝶／大樗無用", "順應自然規律養生／物我齊一／突破功利價值"],
                  ["《韓非子》", "守株待兔／自相矛盾", "反對墨守成規，主張隨時代變法革新"]
                ]
              },
              trapAlert: "《韓非子》善用寓言諷刺泥古不化（如守株待兔、鄭人買履），切勿因見到寓言體裁便一律誤判為《莊子》！"
            }
          ],
          questions: [
            {
              id: "zh-zh1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "字音字義基礎",
              stem: "關於〈大同與小康〉中的字音與詞義解釋，下列何者完全正確？",
              options: [
                { label: "A", text: "「選賢『與』能」之「與」通「舉」，音ㄐㄩˇ，意為推舉賢能之人" },
                { label: "B", text: "「『矜』、寡、孤、獨」之「矜」音ㄐㄧㄣ，指年幼喪父的孩童" },
                { label: "C", text: "「男有分，女有『歸』」之「歸」指女子出嫁後定期返回娘家省親" },
                { label: "D", text: "「大人『世及』以為禮」之「世及」指君位依賢能禪讓給天下所有人" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對通假字：「選賢與能」的「與」通「舉」，讀ㄐㄩˇ。",
                  "檢核其餘三項：「矜」通「鰥」（老而無妻，音ㄍㄨㄢ）；「歸」指女子出嫁得所歸宿；「世及」指父死子繼（世）、兄終弟及（及）的世襲制度。"
                ],
                conceptBasis: "〈大同與小康〉通假字與重要實詞釋義。",
                optionAnalysis: {
                  A: "正確：「與」通「舉」，為大同社會推舉賢能執政之制度。",
                  B: "錯誤：「矜」通「鰥」，音ㄍㄨㄢ，指年老無妻者；幼而無父為「孤」。",
                  C: "錯誤：「歸」在先秦指女子出嫁有美滿歸宿，非回娘家。",
                  D: "錯誤：「世及」指家族世襲傳位，屬小康「天下為家」之特徵，非禪讓。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文意對照基礎",
              stem: "依《禮記・禮運》〈大同與小康〉的描述，下列哪一組特徵完全屬於「小康之世」？",
              options: [
                { label: "A", text: "天下為公／講信修睦／外戶而不閉" },
                { label: "B", text: "天下為家／城郭溝池以為固／禮義以為紀" },
                { label: "C", text: "選賢與能／貨不必藏於己／盜竊亂賊而不作" },
                { label: "D", text: "不獨親其親／力不必為己／老有所終，壯有所用" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "區辨大同與小康：小康是「大道既隱，天下為家」，需靠城郭溝池防禦外患、以禮義制度規範君臣父子兄弟夫婦。",
                  "其餘三組特徵（天下為公、外戶不閉、選賢與能、不獨親其親）皆屬大同之世。"
                ],
                conceptBasis: "大同與小康社會特徵分類。",
                optionAnalysis: {
                  A: "錯誤：皆屬大同之世的特徵。",
                  B: "正確：天下為家、設城郭防禦、以禮義立紀綱皆為小康之世核心特徵。",
                  C: "錯誤：皆屬大同之世的特徵。",
                  D: "錯誤：皆屬大同之世的博愛與福利特徵。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "經典文意深化",
              passage: {
                title: "《禮記・禮運》〈大同與小康〉（節錄）",
                meta: "公版古文｜儒家經典",
                blocks: [
                  {
                    label: "選文",
                    body: "今大道既隱，天下為家。各親其親，各子其子，貨力為己。大人世及以為禮，城郭溝池以為固，禮義以為紀；以正君臣，以篤父子，以睦兄弟，以和夫婦，以設制度，以立田里，以賢勇知，以功為己。故謀用是作，而兵由此起。禹、湯、文、武、成王、周公，由此其選也。此六君子者，未有不謹於禮者也。"
                  }
                ]
              },
              stem: "關於上引〈小康〉段落的語意與作者態度，下列解讀何者最為準確？",
              options: [
                { label: "A", text: "「以賢勇知，以功為己」表示小康時代完全廢除了知識與才能的評比" },
                { label: "B", text: "作者列舉禹、湯、文、武、成王、周公六君子，意在批判他們破壞了大同社會的和平" },
                { label: "C", text: "雖大道既隱、私心與兵謀由此興起，但作者仍肯定六君子「謹於禮」，能以禮義法度維繫現實社會安定" },
                { label: "D", text: "「故謀用是作，而兵由此起」意指建立禮義制度是導致天下無止盡戰亂的唯一根源" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "釐清因果：「各親其親……貨力為己、以功為己」的私心造成「謀用是作，兵由此起」，而六君子正因「謹於禮」才能在大道既隱之世建立小康秩序。",
                  "可見作者對小康抱持「雖次於大同，但乃現實中值得肯定的禮治典範」之態度。"
                ],
                conceptBasis: "〈大同與小康〉對「禮治」與「六君子」的正面肯定態度。",
                optionAnalysis: {
                  A: "錯誤：「以賢勇知」指以勇敢與智謀為賢能標準（動詞意動用法），並未廢除才能評比。",
                  B: "錯誤：六君子是儒家推崇的聖賢明君，作者明確讚許其「未有不謹於禮者」。",
                  C: "正確：準確把握小康既承認私心與衝突存在，又高度肯定「謹於禮」維序價值的雙層意涵。",
                  D: "錯誤：戰亂與陰謀源於「天下為家、貨力為己、以功為己」的私欲，禮義反而是用來約束與導正的工具。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "課外莊子寓言判讀",
              passage: {
                title: "《莊子・秋水》〈濠梁之辯〉",
                meta: "公版古文｜道家哲理寓言",
                blocks: [
                  {
                    label: "選文",
                    body: "莊子與惠子遊於濠梁之上。莊子曰：「儵魚出游從容，是魚之樂也。」惠子曰：「子非魚，安知魚之樂？」莊子曰：「子非我，安知我不知魚之樂？」惠子曰：「我非子，固不知子矣；子固非魚也，子之不知魚之樂，全矣！」莊子曰：「請循其本。子曰『汝安知魚樂』云者，既已知吾知之而問我，我知之濠上也。」"
                  }
                ]
              },
              stem: "關於〈濠梁之辯〉中莊子與惠子的思辨方式與精神境界，下列分析何者錯誤？",
              options: [
                { label: "A", text: "惠子立足於嚴謹的名辯邏輯與主客二分，質疑人類無法客觀驗證魚的內在感受" },
                { label: "B", text: "莊子末句「我知之濠上也」，巧妙將「安知」（怎麼知道）偷換轉化為「在哪裡知道」，展現機智靈動之風" },
                { label: "C", text: "莊子透過「是魚之樂也」流露物我相通、以自由心境觀照萬物的審美與齊物情懷" },
                { label: "D", text: "這場辯論旨在證明莊子主張人類必須透過嚴密科學解剖與實驗，才能認識自然萬物" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "莊子並非主張科學解剖驗證，反而是跳脫工具理性與主客對立，以「物我合一」的直覺審美體驗萬物之樂。"
                ],
                conceptBasis: "《莊子》齊物審美思維與名家惠施邏輯辯證的對比。",
                optionAnalysis: {
                  A: "不選（敘述正確）：惠施屬名家，重邏輯界限與主客區分。",
                  B: "不選（敘述正確）：莊子巧用「安」字兼有「何以／何處」二義化解邏輯攻勢。",
                  C: "不選（敘述正確）：莊子以己之悠遊印證魚之從容，體現物我交融的審美境界。",
                  D: "正確（本敘述錯誤）：莊子追求的是直覺體驗與精神逍遙，絕非科學解剖與實驗驗證。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "孔孟思想辨析",
              passage: {
                title: "《孟子・盡心下》與《論語・為政》對讀",
                meta: "公版古文｜先秦儒家政治觀",
                blocks: [
                  {
                    label: "甲文（孟子）",
                    body: "孟子曰：「民為貴，社稷次之，君為輕。是故得乎丘民而為天子，得乎天子為諸侯，得乎諸侯為大夫。諸侯危社稷，則變置。」"
                  },
                  {
                    label: "乙文（論語）",
                    body: "子曰：「道之以政，齊之以刑，民免而無恥；道之以德，齊之以禮，有恥且格。」"
                  }
                ]
              },
              stem: "對讀甲、乙兩則先秦儒家經典，下列詮釋何者最為恰當？",
              options: [
                { label: "A", text: "甲文確立人民乃國家存立之根本，君主失職可予更替；乙文則強調道德禮教的內在感化優於純粹刑罰威嚇" },
                { label: "B", text: "甲文主張廢除一切君主與國家制度，實現無政府主義；乙文則主張以嚴刑峻法取代禮樂" },
                { label: "C", text: "乙文中「民免而無恥」意指若施行德政禮教，人民就會厚顏無恥地逃避責任" },
                { label: "D", text: "甲、乙兩文皆高度認同法家「重刑輕德」的統治效率" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "甲文為孟子著名「民貴君輕」民本思想，「危社稷則變置」顯示政權正當性繫於民心。",
                  "乙文為孔子「德主刑輔」論述，單靠政令刑罰只能讓百姓僥倖免罪而無羞恥心；以德引導、以禮整齊，方能使百姓知恥向善（格）。"
                ],
                conceptBasis: "孔孟德治教化與民貴君輕思想核心。",
                optionAnalysis: {
                  A: "正確：準確統合孟子民本論與孔子德禮教化論之精髓。",
                  B: "錯誤：孟子仍保留天子諸侯架構，非無政府主義；孔子更明確反對純用刑罰。",
                  C: "錯誤：「民免而無恥」是「道之以政，齊之以刑」的弊端，非德政所致。",
                  D: "錯誤：兩文皆與法家重刑輕德立場截然相反。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "現代素養社會福利對照",
              passage: {
                title: "從「社會安全網」與「共享經濟」重讀古典烏托邦",
                meta: "原創現代社會素養文本",
                blocks: [
                  {
                    label: "現代評述",
                    body: "當代社會福利國家強調「全生命週期照顧」與「去商品化保障」：無論個人是否因高齡、失能或家庭變故而喪失勞動收入，公共制度都應確保其基本尊嚴與醫療照護，使壯年勞動力得以安心投入生產。同時，循環經濟學者倡導「資源共享、減少閒置浪費」，反對將過剩物資囤積於少數人之手而任其腐朽。有趣的是，這套結合「弱勢保障」、「人力發揮」與「資源反浪費」的現代治理理念，早在兩千多年前的東方經典中便已描繪出高度神似的理想雛形。"
                  }
                ]
              },
              stem: "若將上文提及的「反對將過剩物資囤積於少數人之手而任其腐朽」與〈大同與小康〉原文對照，最契合下列哪一句？",
              options: [
                { label: "A", text: "大道之行也，天下為公，選賢與能，講信修睦" },
                { label: "B", text: "城郭溝池以為固，禮義以為紀，以正君臣，以篤父子" },
                { label: "C", text: "貨惡其棄於地也，不必藏於己" },
                { label: "D", text: "是故謀閉而不興，盜竊亂賊而不作，故外戶而不閉" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "緊扣題幹關鍵句：「反對過剩物資囤積於少數人之手（不必藏於己）」與「任其腐朽浪費（貨惡其棄於地也）」。",
                  "「貨惡其棄於地也，不必藏於己」指厭惡財貨被棄置浪費於地上，開發利用後也不必私藏於一己，與現代循環共享理念最為相符。"
                ],
                conceptBasis: "跨時代素養對讀：現代循環經濟與〈禮運大同〉財富資源觀。",
                optionAnalysis: {
                  A: "錯誤：此句著重政治公有、選賢舉能與社會誠信，未直接談論物資配置。",
                  B: "錯誤：此句屬小康社會的國防與倫理法度。",
                  C: "正確：「惡其棄於地」對應反浪費，「不必藏於己」對應反對私囤，完全契合。",
                  D: "錯誤：此句描寫大同社會治安良好、夜不閉戶之盛景。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "諸子學派判讀 [超綱延伸]",
              passage: {
                title: "先秦思想文本辨析（《老子》與《墨子》節錄）",
                meta: "公版古文｜諸子對讀",
                blocks: [
                  {
                    label: "甲文",
                    body: "故失道而後德，失德而後仁，失仁而後義，失義而後禮。夫禮者，忠信之薄，而亂之首。"
                  },
                  {
                    label: "乙文",
                    body: "視人之國若視其國，視人之家若視其家，視人之身若視其身。是故諸侯相愛，則不野戰；家主相愛，則不相篡。"
                  }
                ]
              },
              stem: "[超綱延伸] 細讀甲、乙兩則先秦引文，關於其所屬學派及與〈大同與小康〉的關聯推論，下列何者最為精確？",
              options: [
                { label: "A", text: "甲文屬法家，主張禮法是治國最高原則；乙文屬儒家，強調孝悌須先親其親、愛有差等" },
                { label: "B", text: "甲文屬道家《老子》，認為「禮」是「失道」後的次級產物；乙文屬墨家《墨子》，主張無差等「兼愛」，兩者皆與〈大同〉中「大道既隱而後興禮」、「不獨親其親」的書寫有所呼應" },
                { label: "C", text: "甲、乙兩文皆出自《孟子》，旨在批判小康社會的六君子不重視禮義" },
                { label: "D", text: "乙文主張「諸侯相愛則不野戰」，反映戰國法家鼓勵各國積極吞併以達統一的立場" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識甲文：「失道而後德……夫禮者，忠信之薄」出自《老子・第三十八章》，屬道家對禮制人為化的批判。",
                  "辨識乙文：「視人之國若視其國……諸侯相愛則不野戰」出自《墨子・兼愛中》，屬墨家無差等「兼愛」「非攻」。",
                  "連結〈禮運大同〉：學術界指出〈禮運〉將禮義歸入「大道既隱」之小康、將「不獨親其親」歸入大同，正呈現戰國漢初儒道墨合流的思想痕跡。"
                ],
                conceptBasis: "[超綱延伸] 先秦儒、道、墨核心命題辨識與〈禮運〉思想合流。",
                optionAnalysis: {
                  A: "錯誤：甲文貶抑「禮」為亂之首，非推崇禮法；乙文視人若己為無差等兼愛，屬墨家非儒家。",
                  B: "正確：精準辨識《老子》與《墨子》出處，並深刻連結〈大同與小康〉的儒道墨交融特質。",
                  C: "錯誤：兩文皆非出自《孟子》，且孟子主張「愛有差等」，曾激烈批評墨家兼愛。",
                  D: "錯誤：乙文主張「不野戰」（非攻），與法家耕戰吞併立場正好相反。"
                }
              }
            },
            {
              id: "zh-zh1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "儒道互補思辨 [超綱延伸]",
              stem: "[超綱延伸] 學者常以「外儒內道」形容中國傳統士人的精神調適機制。下列哪一組歷史人物的處世姿態與詩文表現，最無法體現此種「儒道互補」的精神？",
              options: [
                { label: "A", text: "陶淵明早年懷抱「猛志逸四海」的濟世之志，認清官場汙濁後歸隱田園「久在樊籠裡，復得返自然」" },
                { label: "B", text: "蘇軾任官時積極興修水利、賑濟災民，遭貶黃州後在〈赤壁賦〉中以物我無盡之哲思化解人生無常之悲" },
                { label: "C", text: "孟子稱「窮則獨善其身，達則兼善天下」，白居易亦在仕途順逆間於「兼濟詩」與「閒適詩」間取得平衡" },
                { label: "D", text: "商鞅在秦國徹底推行連坐告奸、焚燒詩書與嚴刑峻法，以赤裸國家暴力將全民納入耕戰機器" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "理解「儒道互補」：得志入世時懷儒家濟世仁心，失意出世時借道家自然達觀安頓生命。",
                  "商鞅變法屬極端法家功利威權路線，既反儒家仁義詩書，亦背離道家清靜無為，故最無法體現儒道互補。"
                ],
                conceptBasis: "[超綱延伸] 儒道互補文化心理與法家集權實踐的本質差異。",
                optionAnalysis: {
                  A: "不選（符合儒道互補）：陶淵明兼有早年儒家濟世志與晚年道家自然觀。",
                  B: "不選（符合儒道互補）：蘇軾出仕勤政（儒）與貶謫超脫（道佛）正是典型代表。",
                  C: "不選（符合儒道互補）：白居易進退調適兼濟與閒適，呼應儒道互補精神。",
                  D: "正確（最無法體現）：商鞅屬嚴酷法家，專尚刑罰權勢與耕戰，與儒家德化及道家自然均背道而馳。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "zh1-2",
      semesterLabel: "一下",
      bookTitle: "必修國文一下：魏晉唐宋古文與現代閱讀策略",
      units: [
        /* ==================== Unit 4: zh1-2-u1 (Ch4) ==================== */
        {
          id: "zh1-2-u1",
          gradeId: "zh1",
          gradeLabel: "高一",
          semesterId: "zh1-2",
          semesterLabel: "一下",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch4",
          title: "漢魏表奏與田園隱逸美學",
          subtitle: "《出師表》、《桃花源記》與抒情議論文氣、理想象徵",
          examTags: ["出師表", "諸葛亮", "桃花源記", "陶淵明", "表奏體", "寓言象徵"],
          summary:
            "本單元走入漢末至東晉動盪時代，對照兩種截然不同卻同樣真摯動人的士人典範：諸葛亮〈出師表〉以質樸懇切、忠貞不渝的臣子情懷，樹立「鞠躬盡瘁」的入世表奏典範；陶淵明〈桃花源記〉則以平淡自然、虛實相生的敘事藝術，構築「無君無稅、怡然自樂」的田園烏托邦，寄託對魏晉亂世的深沉批判與精神歸宿。",
          lessons: {
            basic: {
              focus: "掌握「表」的文體特色、〈出師表〉三項治國建言，以及〈桃花源記〉漁人行蹤脈絡與田園派祖師陶淵明定位。",
              keyPoints: [
                {
                  heading: "「表」之文體特色與〈出師表〉三項核心建言",
                  content:
                    "「表」是古代臣子向君王陳情、言事或諫諍的奏議文體（如諸葛亮〈出師表〉、李密〈陳情表〉、韓愈〈論佛骨表〉），重在「以情動人、以理服人」。蜀漢建興五年（227 年），諸葛亮率軍北駐漢中準備北伐曹魏，憂心後主劉禪年輕易受小人蒙蔽，遂上〈出師表〉。全篇反覆叮嚀三大核心建言：(1)「廣開言路」（開張聖聽，不宜妄自菲薄、引喻失義）；(2)「嚴明賞罰」（宮中府中，俱為一體，陟罰臧否，不宜異同）；(3)「親賢遠佞」（親賢臣，遠小人，並具體推薦郭攸之、費禕、董允、向寵等文武賢臣）。",
                  formula: "出師表核心三策：廣開言路（納諫）＋ 嚴明賞罰（宮府一體）＋ 親賢遠佞（用人為本）",
                  svgCaption: "〈出師表〉政治局勢與三項治國建言架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="出師表三項建言架構圖">
  <defs>
    <marker id="zh-zh1-2-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">諸葛亮〈出師表〉忠諫架構（北伐前夕）</text>
  <rect x="132" y="42" width="216" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">危局起筆：先帝創業未半・益州疲弊</text>
  <line x1="172" y1="82" x2="90" y2="112" stroke="#b45309" stroke-width="1.5" marker-end="url(#zh-zh1-2-u1-m1)"/>
  <line x1="240" y1="82" x2="240" y2="112" stroke="#b45309" stroke-width="1.5" marker-end="url(#zh-zh1-2-u1-m1)"/>
  <line x1="308" y1="82" x2="390" y2="112" stroke="#b45309" stroke-width="1.5" marker-end="url(#zh-zh1-2-u1-m1)"/>
  <rect x="20" y="116" width="138" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="89" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1. 廣開言路</text>
  <text x="89" y="158" text-anchor="middle" font-size="10" fill="#78350f">開張聖聽・不妄自菲薄</text>
  <text x="89" y="176" text-anchor="middle" font-size="10" fill="#78350f">勿塞忠諫之路</text>
  <rect x="171" y="116" width="138" height="72" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">2. 嚴明賞罰</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#1e40af">宮中府中、俱為一體</text>
  <text x="240" y="176" text-anchor="middle" font-size="10" fill="#1e40af">陟罰臧否、不宜異同</text>
  <rect x="322" y="116" width="138" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="391" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 親賢遠佞（核心）</text>
  <text x="391" y="158" text-anchor="middle" font-size="10" fill="#14532d">文薦郭費董・武薦向寵</text>
  <text x="391" y="176" text-anchor="middle" font-size="10" fill="#14532d">先漢興隆 vs. 後漢傾頹</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">情感密碼：全文十三次提及「先帝」，以父執長輩口吻寓規勸於感念</text>
  </g>
</svg>`
                },
                {
                  heading: "陶淵明〈桃花源記〉行蹤線索與世外圖景",
                  content:
                    "陶淵明（名潛，字元亮，自號五柳先生，私諡靖節先生）是東晉末年最傑出的「田園詩派始祖」，也是「古今隱逸詩人之宗」。〈桃花源記〉原為〈桃花源詩〉之序，以武陵漁人為敘事視角，依空間行蹤推展四幕：(1)「迷路遇桃林」（忘路之遠近→夾岸數百步，落英繽紛）；(2)「穿狹口見桃源」（從口入，初極狹，豁然開朗→屋舍儼然、雞犬相聞、黃髮垂髫怡然自樂）；(3)「問答揭身世」（先世避秦時亂，乃不知有漢，無論魏晉）；(4)「出而復尋迷蹤」（處處誌之，太守遣人隨尋竟迷不復得，南陽劉子驥欣然規往亦未果）。",
                  formula: "行蹤線索：緣溪迷路 → 忽逢桃花林 → 穿狹口豁然開朗 → 聞避秦之言 → 出而誌之 → 復尋不復得",
                  svgCaption: "〈桃花源記〉漁人空間行蹤與虛實轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="桃花源記行蹤與虛實轉換圖">
  <defs>
    <marker id="zh-zh1-2-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈桃花源記〉空間行蹤與「實 → 虛 → 實」結構</text>
  <rect x="20" y="52" width="96" height="72" rx="8" fill="#e2e8f0" stroke="#64748b"/>
  <text x="68" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">1. 現實起點</text>
  <text x="68" y="96" text-anchor="middle" font-size="10" fill="#334155">晉太元中武陵</text>
  <text x="68" y="112" text-anchor="middle" font-size="10" fill="#334155">漁人緣溪迷路</text>
  <line x1="116" y1="88" x2="136" y2="88" stroke="#0d9488" stroke-width="1.5" marker-end="url(#zh-zh1-2-u1-m2)"/>
  <rect x="140" y="52" width="96" height="72" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="188" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">2. 奇境過渡</text>
  <text x="188" y="96" text-anchor="middle" font-size="10" fill="#831843">桃林落英繽紛</text>
  <text x="188" y="112" text-anchor="middle" font-size="10" fill="#831843">山有小口極狹</text>
  <line x1="236" y1="88" x2="256" y2="88" stroke="#0d9488" stroke-width="1.5" marker-end="url(#zh-zh1-2-u1-m2)"/>
  <rect x="260" y="52" width="96" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="308" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. 理想桃源</text>
  <text x="308" y="96" text-anchor="middle" font-size="10" fill="#14532d">豁然開朗平曠</text>
  <text x="308" y="112" text-anchor="middle" font-size="10" fill="#14532d">不知有漢魏晉</text>
  <line x1="356" y1="88" x2="376" y2="88" stroke="#0d9488" stroke-width="1.5" marker-end="url(#zh-zh1-2-u1-m2)"/>
  <rect x="380" y="52" width="80" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="420" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">4. 歸實成謎</text>
  <text x="420" y="96" text-anchor="middle" font-size="10" fill="#4c1d95">處處誌之失蹤</text>
  <text x="420" y="112" text-anchor="middle" font-size="10" fill="#4c1d95">後遂無問津者</text>
  <g class="svg-anno">
    <rect x="28" y="148" width="424" height="86" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="240" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">象徵解碼：為何「無心忘路」得見，「有心誌之」反而迷失？</text>
    <text x="240" y="196" text-anchor="middle" font-size="11" fill="#334155">• 忘路（摒除世俗功利心）方能契合自然桃源</text>
    <text x="240" y="218" text-anchor="middle" font-size="11" fill="#334155">• 漁人違約告太守、處處做記號（起貪念與權力染指）→ 理想遂永遠消逝</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「乃不知有漢，無論魏、晉」中的「無論」與現代白話文的「無論（不管）」意思有何不同？"
            },
            standard: {
              focus: "品味〈出師表〉「以情寓理、剛柔並濟」的敘事語氣，以及〈桃花源記〉以寫實筆法包裝烏托邦寓言的「虛實相生」美學。",
              keyPoints: [
                {
                  heading: "〈出師表〉的雙重身分語氣與抒情議論文氣",
                  content:
                    "蘇軾曾盛讚「讀〈出師表〉不墮淚者，其人必不忠」，其感人力量源自諸葛亮巧妙融合「人臣（對君主）」與「長輩（受先帝託孤之老臣）」的雙重語氣：論政時語重心長、正色直言（宜、不宜反覆叮嚀）；自述身世時（臣本布衣，躬耕於南陽……三顧臣於草廬之中……受任於敗軍之際，奉命於危難之間）則由議轉敘、由敘入情，字字質樸不尚華藻，卻飽含「鞠躬盡瘁、報答知遇」的千鈞赤誠，最後以「臨表涕泣，不知所云」收束，餘韻無窮。",
                  formula: "文氣轉折：危急局勢（警醒） → 治國三策（理諫） → 追憶知遇（情動） → 北伐明志（忠貞）",
                  svgCaption: "〈出師表〉情理交融與語氣張力曲線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="出師表情理交融結構圖">
  <defs>
    <marker id="zh-zh1-2-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈出師表〉情理交融與雙重語氣結構</text>
  <path d="M 44 176 Q 130 144 196 150 T 326 84 T 436 106" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#zh-zh1-2-u1-m3)"/>
  <circle cx="44" cy="176" r="5" fill="#2563eb"/>
  <circle cx="170" cy="150" r="5" fill="#2563eb"/>
  <circle cx="318" cy="86" r="5" fill="#dc2626"/>
  <circle cx="436" cy="106" r="5" fill="#b45309"/>
  <text x="58" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">開篇論勢</text>
  <text x="58" y="218" text-anchor="middle" font-size="10" fill="#475569">誠宜開張聖聽</text>
  <text x="176" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">薦賢明法</text>
  <text x="176" y="194" text-anchor="middle" font-size="10" fill="#475569">親賢臣遠小人</text>
  <text x="318" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">追憶三顧（情感高峰）</text>
  <text x="318" y="114" text-anchor="middle" font-size="10" fill="#7f1d1d">受任敗軍・五月渡瀘</text>
  <text x="412" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">臨表涕泣</text>
  <text x="412" y="152" text-anchor="middle" font-size="10" fill="#78350f">不知所云（收束）</text>
  <g class="svg-anno">
    <rect x="28" y="228" width="424" height="22" rx="4" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="240" y="243" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">特色：以「議」為骨、以「敘」為肉、以「情」為魂，純樸無華卻動人至深</text>
  </g>
</svg>`
                },
                {
                  heading: "〈桃花源記〉的「以實寫虛」手法與隱逸理想",
                  content:
                    "〈桃花源記〉明明是虛構的社會寓言，陶淵明卻刻意運用「歷史傳記般的寫實筆法」：開頭標註確切年代與地名（「晉太元中，武陵人」），結尾拉出東晉真實存在的著名高士「南陽劉子驥」作證，使虛構幻境顯得真切可信。然而，一旦進入尋訪階段，記號竟憑空失靈（「遂迷，不復得路」），劉子驥亦「未果，尋病終」，瞬間將寫實拉回「不可抵達的虛境」。這種「實—虛—實—虛」的精妙筆法，既暗示理想社會在黑暗的東晉現實中無處可尋，也凸顯「桃花源」本是存於人心清淨處的精神家園。",
                  formula: "寫實框架（晉太元中・武陵・真實高士劉子驥）＋ 虛幻本質（迷失不復得）＝ 虛實相生之寓言美學",
                  svgCaption: "〈桃花源記〉「以實寫虛」雙層結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="桃花源記以實寫虛結構圖">
  <defs>
    <linearGradient id="zh-zh1-2-u1-g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f0fdf4"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-2-u1-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈桃花源記〉「以實寫虛」的雙重敘事張力</text>
  <rect x="24" y="48" width="204" height="122" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">寫實外殼（營造真實感）</text>
  <text x="36" y="94" font-size="11" fill="#334155">• 確切紀年：晉太元中</text>
  <text x="36" y="116" font-size="11" fill="#334155">• 真實地名：武陵郡</text>
  <text x="36" y="138" font-size="11" fill="#334155">• 真實人物：高士劉子驥</text>
  <text x="36" y="158" font-size="11" fill="#334155">• 細節描摹：田舍雞犬農作</text>
  <rect x="252" y="48" width="204" height="122" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">虛幻內核（凸顯寓言性）</text>
  <text x="264" y="94" font-size="11" fill="#334155">• 隔絕時空：不知有漢魏晉</text>
  <text x="264" y="116" font-size="11" fill="#334155">• 記號失靈：處處誌之卻迷途</text>
  <text x="264" y="138" font-size="11" fill="#334155">• 尋訪未果：劉子驥尋病終</text>
  <text x="264" y="158" font-size="11" fill="#334155">• 戛然收束：後遂無問津者</text>
  <g class="svg-anno">
    <rect x="28" y="186" width="424" height="52" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">「不足為外人道也」深意：桃源人深懼外界戰亂與苛稅侵入</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#78350f">同時反諷東晉門閥政治腐敗與戰禍連年，寄託對「無君無稅」桃源的嚮往</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "陶淵明為何在〈桃花源記〉結尾特別補寫東晉真實高士「南陽劉子驥」欣然規往卻未果病終的故事？"
            },
            advanced: {
              focus: "[超綱延伸] 比較陶淵明「桃花源」與老子「小國寡民」、孔子「大同世界」三種中國古典烏托邦之異同，並對讀魏晉「三大表」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 中國古典三大烏托邦：大同、小國寡民與桃花源",
                  content:
                    "[超綱延伸] 先秦至魏晉誕生了三大古典理想社會藍圖：(1)儒家〈禮運大同〉是「積極制度型」烏托邦，有賢能執政者、有完整社會福利網與公共秩序；(2)道家《老子》「小國寡民」是「原始退守型」烏托邦，主張「雞犬之聲相聞，民至老死不相往來」，反對文明機巧；(3)陶淵明〈桃花源記〉則在詩中點破「秋熟靡王稅」（沒有君王與苛稅），既承襲道家「雞犬相聞、自然無爭」的田園情調，又保留了儒家「黃髮垂髫、設酒殺雞作食」的溫暖人情與農耕倫理，成為最具人文溫度的平民烏托邦。",
                  formula: "大同（公有制度・選賢社福） vs. 小國寡民（原始孤立・老死不相往來） vs. 桃花源（無稅農耕・溫情互助）",
                  svgCaption: "中國古典三大烏托邦（大同・小國寡民・桃花源）對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國古典三大烏托邦對照圖">
  <defs>
    <linearGradient id="zh-zh1-2-u1-g2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#f0fdf4"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-2-u1-g2)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 中國古典三大烏托邦理想對照</text>
  <rect x="18" y="46" width="140" height="148" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">儒家・大同世界</text>
  <text x="88" y="92" text-anchor="middle" font-size="10" fill="#334155">政權：選賢與能</text>
  <text x="88" y="114" text-anchor="middle" font-size="10" fill="#334155">人際：博愛互信</text>
  <text x="88" y="136" text-anchor="middle" font-size="10" fill="#334155">焦點：公共社福制度</text>
  <text x="88" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">（入世治國最高藍圖）</text>
  <rect x="170" y="46" width="140" height="148" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">道家・小國寡民</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#334155">政權：清靜無為</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#334155">人際：老死不相往來</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#334155">焦點：反智巧去文明</text>
  <text x="240" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">（返璞歸真原始狀態）</text>
  <rect x="322" y="46" width="140" height="148" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">陶淵明・桃花源</text>
  <text x="392" y="92" text-anchor="middle" font-size="10" fill="#334155">政權：無君無王稅</text>
  <text x="392" y="114" text-anchor="middle" font-size="10" fill="#334155">人際：殺雞設酒溫情</text>
  <text x="392" y="136" text-anchor="middle" font-size="10" fill="#334155">焦點：農耕自足和平</text>
  <text x="392" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">（道家景緻＋儒家溫情）</text>
  <g class="svg-anno">
    <rect x="28" y="208" width="424" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">關鍵差異：老子「老死不相往來」，桃源人卻熱情待客、鄰里往來和樂</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 中國文學史「抒情三大名作」與漢魏散文風格流變",
                  content:
                    "[超綱延伸] 後世文論常將諸葛亮〈出師表〉（忠）、李密〈陳情表〉（孝）、韓愈〈祭十二郎文〉（慈／友愛）並稱為古代三大抒情名作（亦有評〈出師表〉、〈陳情表〉與〈祭十二郎文〉讀之不墮淚者必不忠、不孝、不慈）。在漢魏六朝駢文逐漸興盛、追求雕琢辭藻與典故對仗的時代風氣下，諸葛亮〈出師表〉與陶淵明〈桃花源記〉皆反其道而行，堅持「不事雕飾、質樸自然」的散文美學，反而成為歷經千年而不朽的真情典範。",
                  formula: "三大抒情名作：〈出師表〉（忠）＋〈陳情表〉（孝）＋〈祭十二郎文〉（親情）；共同美學＝至情質樸、反雕琢",
                  svgCaption: "古代三大抒情名作情感主題與風格定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古代三大抒情名作定位圖">
  <defs>
    <marker id="zh-zh1-2-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">古代三大抒情散文名作（不事雕飾・至情動人）</text>
  <rect x="22" y="50" width="138" height="122" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="91" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">諸葛亮〈出師表〉</text>
  <text x="91" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">核心：忠</text>
  <text x="91" y="120" text-anchor="middle" font-size="10" fill="#7f1d1d">三國蜀漢・奏表</text>
  <text x="91" y="140" text-anchor="middle" font-size="10" fill="#7f1d1d">鞠躬盡瘁・報先帝</text>
  <text x="91" y="158" text-anchor="middle" font-size="10" fill="#7f1d1d">語氣懇切直樸</text>
  <rect x="171" y="50" width="138" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">李密〈陳情表〉</text>
  <text x="240" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">核心：孝</text>
  <text x="240" y="120" text-anchor="middle" font-size="10" fill="#78350f">西晉・奏表</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#78350f">烏鳥私情・乞終養</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#78350f">駢散兼行婉轉</text>
  <rect x="320" y="50" width="138" height="122" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="389" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">韓愈〈祭十二郎文〉</text>
  <text x="389" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">核心：慈（親情）</text>
  <text x="389" y="120" text-anchor="middle" font-size="10" fill="#1e40af">中唐・祭文</text>
  <text x="389" y="140" text-anchor="middle" font-size="10" fill="#1e40af">叔姪情深・哀慟欲絕</text>
  <text x="389" y="158" text-anchor="middle" font-size="10" fill="#1e40af">破駢為散如泣如訴</text>
  <g class="svg-anno">
    <rect x="28" y="190" width="424" height="48" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">時代反差：魏晉南朝文壇盛行駢麗浮華，諸葛亮與陶淵明獨守質樸真淳</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#475569">印證古文美學核心：「文以載道，情真乃能不朽」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 陶淵明〈桃花源記〉描繪的理想社會與《老子》「小國寡民」在「人際互動」上有何顯著差異？"
            }
          },
          confusions: [
            {
              title: "〈出師表〉與〈桃花源記〉古今異義詞辨析",
              compareTable: {
                headers: ["原文詞句", "本篇文言精義", "現代白話誤解"],
                rows: [
                  ["先帝不以臣「卑鄙」", "出身低微、見識鄙陋（自謙詞）", "誤解為品格惡劣、下流無恥"],
                  ["由是「感激」", "感動奮發（感恩激動而願效命）", "僅解為現代「感謝」而漏掉「激奮」之意"],
                  ["阡陌「交通」", "田間小路交錯相通", "誤解為現代車輛運輸系統"],
                  ["「無論」魏、晉", "更不用說、不必提（兩個單詞：無＋論）", "誤解為現代條件連詞「不管」"]
                ]
              },
              trapAlert: "〈桃花源記〉「率妻子邑人來此絕境」中，「妻子」指「妻子與兒女」（偏義複詞以外的並列雙詞），「絕境」指「與世隔絕之地」，皆非現代詞義！"
            },
            {
              title: "〈出師表〉常見成語與典故歸屬",
              compareTable: {
                headers: ["成語／名句", "原文出處與語境", "常見誤用辨正"],
                rows: [
                  ["妄自菲薄", "不宜妄自菲薄，引喻失義（勸劉禪勿輕視自己）", "指過分看輕自己，不可誤解為驕傲自大"],
                  ["陟罰臧否", "陟（升遷）罰（懲罰）臧（善）否（惡，音ㄆㄧˇ）", "「否」必讀ㄆㄧˇ（惡、貶抑），非ㄈㄡˇ"],
                  ["三顧茅廬", "先帝不以臣卑鄙，猥自枉屈，三顧臣於草廬之中", "喻誠心禮賢下士"],
                  ["豁然開朗／無人問津", "出自〈桃花源記〉（津：渡口；問津：探問路徑）", "「問津」本義為打聽渡口，後喻探尋或過問"]
                ]
              },
              trapAlert: "「陟罰臧否」的「否」讀ㄆㄧˇ，「引喻失義」指援引不當的比喻而違背大義，皆為高頻段考與學測字音義考點。"
            }
          ],
          questions: [
            {
              id: "zh-zh1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "古今異義辨析",
              stem: "下列〈出師表〉與〈桃花源記〉文句中，「」內詞語的古義解釋，何者完全正確？",
              options: [
                { label: "A", text: "率「妻子」邑人來此「絕境」：妻子與兒女／與外界隔絕的地方" },
                { label: "B", text: "先帝不以臣「卑鄙」，猥自枉屈：品行卑劣、手段下流" },
                { label: "C", text: "阡陌「交通」，雞犬相聞：馬車與船隻往來頻繁的運輸網" },
                { label: "D", text: "乃不知有漢，「無論」魏、晉：不管魏朝還是晉朝都一樣" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對文言古今異義：「妻子」在先秦兩漢魏晉多指「妻子與兒女」，「絕境」指「與世隔絕之地」。",
                  "排除以今釋古的錯誤選項：「卑鄙」為自謙出身低微見識淺陋；「交通」為交錯相通；「無論」為更不用說。"
                ],
                conceptBasis: "〈出師表〉與〈桃花源記〉高頻古今異義詞。",
                optionAnalysis: {
                  A: "正確：「妻子」指妻與子，「絕境」指與世隔絕處，皆為標準古義。",
                  B: "錯誤：「卑鄙」在此是謙辭，意為身分卑微、見識淺陋，非品格惡劣。",
                  C: "錯誤：「交通」指田間小路縱橫交錯相通。",
                  D: "錯誤：「無論」指「更不用說」，非現代連詞「不管」。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文本內容基礎",
              stem: "關於諸葛亮〈出師表〉的寫作內容與人物角色，下列敘述何者正確？",
              options: [
                { label: "A", text: "全篇最核心的治國建議是勸後主劉禪立刻放棄北伐、向曹魏稱臣納貢" },
                { label: "B", text: "諸葛亮主張「宮中府中，俱為一體」，強調皇宮內侍與丞相府官吏賞罰標準必須一致" },
                { label: "C", text: "文中推薦郭攸之、費禕、董允三人負責統率軍隊，推薦向寵負責宮中政務" },
                { label: "D", text: "諸葛亮以「先漢之所以傾頹」對照「後漢之所以興隆」，勸誡劉禪應親近小人" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "確認〈出師表〉三大建言：廣開言路、嚴明賞罰（宮中府中俱為一體）、親賢遠佞。",
                  "核對文武分工：郭、費、董主宮中政事，向寵主營中軍事；先漢興隆（親賢臣），後漢傾頹（親小人）。"
                ],
                conceptBasis: "〈出師表〉治國建言與人物推薦分工。",
                optionAnalysis: {
                  A: "錯誤：諸葛亮此文正是北伐曹魏前夕所上，誓言「北定中原，興復漢室」。",
                  B: "正確：「宮中府中，俱為一體，陟罰臧否，不宜異同」即要求執法賞罰標準統一。",
                  C: "錯誤：文武分工說反，郭、費、董主宮中政務，向寵才是「性行淑均，曉暢軍事」之武將。",
                  D: "錯誤：興衰史實說反，先漢（西漢）親賢臣而興隆，後漢（東漢）親小人而傾頹。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "表奏情理賞析",
              passage: {
                title: "諸葛亮〈出師表〉（節錄）",
                meta: "公版古文｜漢末三國奏議",
                blocks: [
                  {
                    label: "選文",
                    body: "臣本布衣，躬耕於南陽，苟全性命於亂世，不求聞達於諸侯。先帝不以臣卑鄙，猥自枉屈，三顧臣於草廬之中，諮臣以當世之事，由是感激，遂許先帝以驅馳。後值傾覆，受任於敗軍之際，奉命於危難之間，爾來二十有一年矣！先帝知臣謹慎，故臨崩寄臣以大事也。受命以來，夙夜憂嘆，恐託付不效，以傷先帝之明，故五月渡瀘，深入不毛。"
                  }
                ]
              },
              stem: "關於上引〈出師表〉選段的寫作藝術與情感張力，下列分析何者最為適切？",
              options: [
                { label: "A", text: "作者詳述自己昔日躬耕南陽的隱逸生活，旨在暗示劉禪自己即將辭官歸隱、不再過問朝政" },
                { label: "B", text: "全段刻意堆砌華麗駢偶與冷僻典故，展現三國時期追求浮誇辭藻的文風" },
                { label: "C", text: "「恐託付不效，以傷先帝之明」展現諸葛亮唯恐劉備識人不明的英名受損，凸顯其深沉的知遇之恩與責任感" },
                { label: "D", text: "「受任於敗軍之際，奉命於危難之間」意在誇耀自己戰無不勝的軍功，藉此壓迫劉禪服從" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "體會選段由敘入情的語氣轉折：諸葛亮追憶先帝三顧草廬與臨崩託孤，將自身鞠躬盡瘁的動機歸結於「恐託付不效，以傷先帝之明」。",
                  "排除誤解其意圖（非暗示辭官、非炫耀壓迫）與誤判文風（全篇質樸真摯，不事雕飾）之敘述。"
                ],
                conceptBasis: "〈出師表〉以情寓理的敘事語氣與質樸文風。",
                optionAnalysis: {
                  A: "錯誤：提及躬耕南陽意在反襯先帝知遇之恩使己甘願出山效命，並非暗示辭官。",
                  B: "錯誤：〈出師表〉以質樸真摯、不尚華藻著稱，絕非浮誇堆砌之作。",
                  C: "正確：精準點出諸葛亮顧全先帝知人之明、鞠躬盡瘁的赤誠忠心。",
                  D: "錯誤：此句在強調危難中受託的沉重使命感，非誇功壓迫幼主。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "寓言象徵與結構判讀",
              passage: {
                title: "陶淵明〈桃花源記〉（節錄）",
                meta: "公版古文｜東晉散文",
                blocks: [
                  {
                    label: "選文",
                    body: "停數日，辭去。此中人語云：「不足為外人道也。」既出，得其船，便扶向路，處處誌之。及郡下，詣太守，說如此。太守即遣人隨其往，尋向所誌，遂迷，不復得路。南陽劉子驥，高尚士也，聞之，欣然規往。未果，尋病終。後遂無問津者。"
                  }
                ]
              },
              stem: "關於上引〈桃花源記〉結尾段落的敘事手法與深層寓意，下列解讀何者錯誤？",
              options: [
                { label: "A", text: "桃源人叮嚀「不足為外人道也」，流露出對外界戰亂紛擾與苛政侵擾的戒心" },
                { label: "B", text: "漁人既出而「處處誌之」並「詣太守」，反襯世俗之人背信棄約與追逐名利權勢的習性" },
                { label: "C", text: "補寫真實歷史人物「南陽劉子驥」欣然規往卻未果病終，強化了「以實寫虛」的真實感與理想難尋的悵惘" },
                { label: "D", text: "「後遂無問津者」表示桃花源最終被太守軍隊攻佔開發，從此變成繁華的商業渡口" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "「後遂無問津者」意為「從此以後就再也沒有人探尋桃花源了」，營造神祕渺茫、理想難覓的餘韻，絕非被太守開發成商業渡口。"
                ],
                conceptBasis: "〈桃花源記〉結尾虛實筆法與寓言深意。",
                optionAnalysis: {
                  A: "不選（敘述正確）：桃源人因避秦亂而來，自然深恐外人打破平靜。",
                  B: "不選（敘述正確）：漁人違背約定沿途留記並稟報官府，成為桃源消逝的轉折。",
                  C: "不選（敘述正確）：借真實高士劉子驥既添可信度，又以「未果病終」烘托悵惘。",
                  D: "正確（本敘述錯誤）：「無問津者」指無人再探問路徑，桃花源始終未能被官府尋獲。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "課外詩文互證",
              passage: {
                title: "陶淵明〈桃花源詩〉（節錄）",
                meta: "公版古詩｜詩記互證",
                blocks: [
                  {
                    label: "選詩",
                    body: "相命肆農耕，日入從所憩。桑竹垂餘蔭，菽稷隨時藝。春蠶收長絲，秋熟靡王稅。荒路曖交通，雞犬互鳴吠。俎豆猶古法，衣裳無新製。童孺縱行歌，斑白歡游詣。"
                  }
                ]
              },
              stem: "將〈桃花源詩〉與〈桃花源記〉相互參讀，下列哪一項資訊在〈記〉中並未明言，卻在〈詩〉中直白點破，成為陶淵明批判東晉現實政治的關鍵密碼？",
              options: [
                { label: "A", text: "「秋熟靡王稅」——明確指出桃源沒有君王統治與沉重賦稅剝削" },
                { label: "B", text: "「雞犬互鳴吠」——描寫村落中有雞鳴犬吠之聲" },
                { label: "C", text: "「童孺縱行歌，斑白歡游詣」——描寫老人與孩童皆安樂自得" },
                { label: "D", text: "「相命肆農耕」——描寫桃源居民從事農耕生活" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "比對〈記〉與〈詩〉內容：〈記〉中已寫「雞犬相聞」、「黃髮垂髫，並怡然自樂」、「往來種作」。",
                  "唯獨「秋熟靡王稅」（秋收時沒有官府王稅）在〈記〉中未明寫，卻在〈詩〉中直白點出陶淵明「無君無稅」的社會批判核心。"
                ],
                conceptBasis: "〈桃花源記〉與〈桃花源詩〉互文對讀。",
                optionAnalysis: {
                  A: "正確：「秋熟靡王稅」一語道破桃源擺脫苛政賦稅的本質，為〈記〉所隱而〈詩〉所明。",
                  B: "錯誤：〈記〉中已有「雞犬相聞」，並非詩中獨有。",
                  C: "錯誤：〈記〉中已有「黃髮垂髫，並怡然自樂」，兩者相呼應。",
                  D: "錯誤：〈記〉中已有「其中往來種作」，已提及農耕生活。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "現代素養心理對照",
              passage: {
                title: "「心流體驗」與「意義的失落」",
                meta: "原創現代心理素養文本",
                blocks: [
                  {
                    label: "現代評述",
                    body: "現代正向心理學指出，人類最純粹的幸福感常發生於「不計較外在回報、全然沉浸當下」的「無功利狀態」。有趣的是，當一個人偶然進入某種美好心境或藝術感動，若立刻動念想將這份體驗「標記、佔有、量化或向權威炫耀以換取獎賞」，那份原本自然流淌的純粹感往往會瞬間蒸發，再也難以重返。這提醒現代人：許多珍貴的精神桃花源，只能以無心偶遇，一旦動了算計與佔有之心，入口便悄然封閉。"
                  }
                ]
              },
              stem: "若以上述現代心理學觀點重新詮釋〈桃花源記〉，下列情節演變最能印證文中「一旦動了算計與佔有之心，入口便悄然封閉」的論斷？",
              options: [
                { label: "A", text: "武陵漁人初入桃林時「甚異之，復前行，欲窮其林」的好奇探索" },
                { label: "B", text: "桃源村人熱情款待漁人，「便要還家，設酒殺雞作食」" },
                { label: "C", text: "漁人初時「忘路之遠近」而偶遇桃源，離去後卻「處處誌之」並稟報太守企圖重尋，結果竟「遂迷，不復得路」" },
                { label: "D", text: "桃源先世因避秦時戰亂而率領族人來到此地定居" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "緊扣現代文本關鍵對照：「無心偶遇」vs.「標記、向權威炫耀佔有而入口封閉」。",
                  "漁人先「忘路」得入，後「處處誌之、詣太守」而「遂迷不復得路」，精準對應此一心理隱喻。"
                ],
                conceptBasis: "現代心理學素養閱讀與〈桃花源記〉象徵結構互讀。",
                optionAnalysis: {
                  A: "錯誤：此為初入奇境時的純粹驚異，尚未出現算計佔有或入口封閉。",
                  B: "錯誤：此為桃源人淳樸好客的表現，非佔有算計。",
                  C: "正確：從「忘路」到「誌之、詣太守」再到「遂迷」，完美印證無功利偶遇與有心佔有失落的對比。",
                  D: "錯誤：此為交代桃源由來的歷史背景。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "表奏對讀 [超綱延伸]",
              passage: {
                title: "李密〈陳情表〉（節錄）",
                meta: "公版古文｜西晉奏議名篇",
                blocks: [
                  {
                    label: "選文",
                    body: "伏惟聖朝以孝治天下，凡在故老，猶蒙矜育，況臣孤苦，特為尤甚。……臣無祖母，無以至今日；祖母無臣，無以終餘年。母孫二人，更相為命，是以區區不能廢遠。臣密今年四十有四，祖母今年九十有六，是臣盡節於陛下之日長，報養劉之日短也。烏鳥私情，願乞終養。"
                  }
                ]
              },
              stem: "[超綱延伸] 對讀諸葛亮〈出師表〉與李密〈陳情表〉兩篇古代表奏名作，下列比較分析何者最為精確？",
              options: [
                { label: "A", text: "兩篇皆是在君主逼迫出仕的危急關頭所寫，作者皆以生病為由堅決辭官歸隱" },
                { label: "B", text: "〈出師表〉以老臣長輩口吻忠誠勸諫幼主，行文質樸直率；〈陳情表〉則以亡國舊臣身分委婉懇求晉武帝准予終養祖母，善用排偶對仗與「以孝治天下」巧借君王大旗化解猜忌" },
                { label: "C", text: "〈陳情表〉通篇以嚴厲斥責晉武帝不講孝道為主調，展現比〈出師表〉更強硬的諫諍姿態" },
                { label: "D", text: "兩篇皆因語氣過於冷酷無情、純講法家律條，而被後世評為缺乏人情味的公文" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "比較身分與寫作情境：諸葛亮乃蜀漢託孤重臣對幼主劉禪，語氣懇切質樸、重在「忠」；李密乃蜀漢亡國舊臣面對猜忌心重的晉武帝，辭不赴命極具風險，故巧舉「聖朝以孝治天下」與「盡節日長、報養日短」以情動君、重在「孝」。",
                  "比對四項敘述，精準掌握雙篇身分、語氣與文風差異。"
                ],
                conceptBasis: "[超綱延伸] 〈出師表〉與〈陳情表〉寫作情境、語氣與駢散風格對讀。",
                optionAnalysis: {
                  A: "錯誤：諸葛亮〈出師表〉是主動請命北伐而非辭官；李密亦非稱病而是懇求終養祖母。",
                  B: "正確：精準點出兩篇的君臣身分張力、情感焦點（忠 vs. 孝）與行文風格差異。",
                  C: "錯誤：李密面對新朝帝王姿態極為卑微委婉，絕無嚴厲斥責。",
                  D: "錯誤：兩篇皆以「至情動人」名垂千古，並列古代三大抒情名作。"
                }
              }
            },
            {
              id: "zh-zh1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "古典烏托邦比較 [超綱延伸]",
              stem: "[超綱延伸] 若將《禮記》〈大同〉、《老子》「小國寡民」與陶淵明〈桃花源記〉三種古典理想社會相互比較，下列敘述何者最精準？",
              options: [
                { label: "A", text: "三者皆主張設立強大的中央集權政府與常備軍隊，以保障疆界安全" },
                { label: "B", text: "〈桃花源記〉完全照搬《老子》「老死不相往來」的孤立模式，村中居民彼此絕不交談往來" },
                { label: "C", text: "〈大同〉強調「秋熟靡王稅」的無政府狀態，〈桃花源記〉則著重建立「選賢與能」的禪讓政治制度" },
                { label: "D", text: "〈大同〉重公共制度與選賢社福；「小國寡民」傾向原始退守與隔絕；〈桃花源記〉則融合道家無君無稅的自然觀與儒家溫情互助的農耕倫理" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "釐清三種烏托邦特質：大同（有公有選賢與社福制度）、小國寡民（原始孤立、不相往來）、桃花源（無君無稅又熱情殺雞設酒、黃髮垂髫和樂）。",
                  "排除張冠李戴與曲解原典的敘述。"
                ],
                conceptBasis: "[超綱延伸] 中國古典三大烏托邦思想內涵比較。",
                optionAnalysis: {
                  A: "錯誤：三者皆不尚中央集權武力統治，桃源與小國寡民甚至無君無兵。",
                  B: "錯誤：桃源村人「咸來問訊」、「餘人各復延至其家，皆出酒食」，極富溫情互動，並非老死不相往來。",
                  C: "錯誤：兩者特徵正好顛倒，「選賢與能」屬〈大同〉，「秋熟靡王稅」屬〈桃花源詩〉。",
                  D: "正確：精準概括三種古典烏托邦在制度、人際與哲學底色上的核心差異。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 5: zh1-2-u2 (Ch5) ==================== */
        {
          id: "zh1-2-u2",
          gradeId: "zh1",
          gradeLabel: "高一",
          semesterId: "zh1-2",
          semesterLabel: "一下",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch5",
          title: "唐宋古文運動與理趣山水",
          subtitle: "《師說》、《赤壁賦》與正反對比論證、哲理轉折",
          examTags: ["師說", "韓愈", "赤壁賦", "蘇軾", "唐宋八大家", "文賦主客問答"],
          summary:
            "本單元聚焦唐宋散文兩大里程碑：中唐古文運動領袖韓愈〈師說〉以破立並舉、三組強烈正反對比，針砭中唐士大夫「恥學於師」的門閥陋習，重建「道之所存，師之所存」的教育典範；北宋文壇大家蘇軾〈赤壁賦〉則熔寫景、抒情、說理於一爐，透過傳統主客問答架構，由「樂→悲→喜」的情感流轉與「變與不變」的宇宙哲思，完成貶謫苦悶的審美超脫。",
          lessons: {
            basic: {
              focus: "認識唐宋古文八大家與古文運動宗旨，掌握〈師說〉的立論骨架與〈赤壁賦〉「樂→悲→喜」的情感脈絡。",
              keyPoints: [
                {
                  heading: "唐宋古文運動與韓愈〈師說〉立論核心",
                  content:
                    "中唐以前文壇長期為講求華麗對仗、空洞無物的六朝駢文籠罩。韓愈（字退之，世稱韓昌黎，明人尊為「唐宋八大家之首」、蘇軾譽為「文起八代之衰」）與柳宗元力倡「古文運動」，主張「文以載道」、破除浮華駢偶，回歸先秦兩漢質樸流暢的散文傳統。〈師說〉為贈予年少好學的李蟠而作，開宗明義提出老師三大職責——「傳道、受業、解惑」，並確立「無貴無賤，無長無少，道之所存，師之所存也」的擇師標準，最後以「弟子不必不如師，師不必賢於弟子」的教學相長觀收束。",
                  formula: "唐宋八大家＝韓愈・柳宗元（唐）＋歐陽脩・三蘇（洵軾轍）・曾鞏・王安石（宋）；擇師標準＝道之所存，師之所存",
                  svgCaption: "唐宋古文運動脈絡與〈師說〉核心命題圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐宋古文運動與師說核心圖">
  <defs>
    <marker id="zh-zh1-2-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">唐宋古文運動與韓愈〈師說〉核心結構</text>
  <rect x="24" y="46" width="196" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="122" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">中唐倡導：韓愈・柳宗元</text>
  <text x="122" y="90" text-anchor="middle" font-size="10" fill="#1e40af">反駢文浮華・提倡文以載道</text>
  <line x1="220" y1="77" x2="256" y2="77" stroke="#0369a1" stroke-width="1.8" marker-end="url(#zh-zh1-2-u2-m1)"/>
  <rect x="260" y="46" width="196" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="358" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">北宋大成：歐陽脩・蘇軾等六家</text>
  <text x="358" y="90" text-anchor="middle" font-size="10" fill="#14532d">平易自然・融合抒情與哲理</text>
  <rect x="24" y="128" width="432" height="64" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">〈師說〉三大命題（贈李蟠・抗顏為師）</text>
  <text x="240" y="172" text-anchor="middle" font-size="11" fill="#78350f">職責：傳道、受業、解惑 ｜ 標準：道之所存，師之所存 ｜ 關係：聞道先後、術業專攻</text>
  <g class="svg-anno">
    <rect x="36" y="206" width="408" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">「說」體特色：屬古代議論文體，以論述事理、辨析時弊為主（如師說、愛蓮說）</text>
  </g>
</svg>`
                },
                {
                  heading: "蘇軾〈赤壁賦〉寫作背景與「樂→悲→喜」三段情志",
                  content:
                    "宋神宗元豐二年（1079 年），蘇軾因「烏臺詩案」險遭殺身之禍，貶為黃州團練副使。元豐五年（1082 年）秋，蘇軾兩遊黃州城外赤壁（實為黃岡赤鼻磯，非三國赤壁之戰古戰場），寫下千古名篇〈赤壁賦〉（前赤壁賦）。全篇採賦體經典「主客問答」形式（客實為蘇軾內心悲觀自我的投影），情感歷經三次層遞轉折：(1)「泛舟之樂」（清風徐來、水波不興，遺世獨立、羽化登仙）；(2)「簫聲之悲」（悲曹操一世之雄安在、哀吾生須臾、羨長江無窮）；(3)「達觀之喜」（以水月「變與不變」破執，體悟清風明月取之無禁，終至相與枕藉乎舟中）。",
                  formula: "情感弧線：泛舟賞月（樂） → 吹簫懷古哀須臾（悲） → 論水月變與不變（喜・超脫）",
                  svgCaption: "〈赤壁賦〉「樂→悲→喜」情感弧線與主客問答圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="赤壁賦樂悲喜情感弧線圖">
  <defs>
    <marker id="zh-zh1-2-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">蘇軾〈赤壁賦〉情感轉折與哲理升華</text>
  <path d="M 52 96 Q 140 72 204 166 T 424 78" fill="none" stroke="#0d9488" stroke-width="2.5" marker-end="url(#zh-zh1-2-u2-m2)"/>
  <circle cx="52" cy="96" r="6" fill="#2563eb"/>
  <circle cx="220" cy="176" r="6" fill="#dc2626"/>
  <circle cx="424" cy="78" r="6" fill="#16a34a"/>
  <text x="86" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">第一段：樂</text>
  <text x="86" y="126" text-anchor="middle" font-size="10" fill="#334155">清風水波・羽化登仙</text>
  <text x="220" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">第二、三段：悲（客言）</text>
  <text x="220" y="220" text-anchor="middle" font-size="10" fill="#7f1d1d">洞簫如怨・哀吾生須臾</text>
  <text x="386" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">第四、五段：喜（蘇子答）</text>
  <text x="386" y="110" text-anchor="middle" font-size="10" fill="#14532d">水月不變・枕藉乎舟中</text>
  <g class="svg-anno">
    <rect x="28" y="228" width="424" height="22" rx="4" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="243" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">關鍵結構：客（感性憂患自我）vs. 蘇子（理性達觀自我）＝ 內在靈魂的自我療癒</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈赤壁賦〉開篇寫「壬戌之秋，七月既望」，請問「既望」是指農曆每月的哪一天？"
            },
            standard: {
              focus: "剖析〈師說〉三組正反對比論證的批判鋒芒，以及〈赤壁賦〉「變與不變」、「取與不取」的哲理辯證與駢散文賦特色。",
              keyPoints: [
                {
                  heading: "〈師說〉第二段三組正反對比：層層遞進的批判力道",
                  content:
                    "〈師說〉第二段以「嗟乎！師道之不傳也久矣」總起，展開三組極具震撼力的正反對比，徹底擊潰當時士大夫恥學於師的虛偽心態：(1)「縱向古今對比」——古之聖人出人遠矣猶且從師 vs. 今之眾人下聖人遠矣卻恥學於師（結果：聖益聖，愚益愚）；(2)「自身前後對比」——愛其子則擇師而教之 vs. 於其身則恥師焉（批判：小學而大遺，吾未見其明也）；(3)「橫向階層對比」——巫醫樂師百工之人不恥相師 vs. 士大夫之族聞師則群聚而笑之（痛斥：今其智乃反不能及，其可怪也歟）。",
                  formula: "三組對比：古聖 vs. 今眾（縱比） → 教子 vs. 自身（自比） → 百工 vs. 士大夫（橫比・批判高峰）",
                  svgCaption: "〈師說〉三組正反對比論證結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="師說三組正反對比圖">
  <defs>
    <linearGradient id="zh-zh1-2-u2-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#dcfce7"/>
      <stop offset="100%" stop-color="#fee2e2"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈師說〉三組正反對比（揭露恥師荒謬）</text>
  <rect x="20" y="44" width="206" height="48" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="123" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">1. 古之聖人：出人遠猶從師</text>
  <text x="123" y="82" text-anchor="middle" font-size="10" fill="#14532d">結果：聖益聖</text>
  <rect x="254" y="44" width="206" height="48" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="357" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">今之眾人：下聖遠而恥師</text>
  <text x="357" y="82" text-anchor="middle" font-size="10" fill="#7f1d1d">結果：愚益愚（縱向對比）</text>
  <rect x="20" y="102" width="206" height="48" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="123" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2. 愛其子：擇師教之句讀</text>
  <text x="123" y="140" text-anchor="middle" font-size="10" fill="#14532d">重視「小學」（句讀）</text>
  <rect x="254" y="102" width="206" height="48" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="357" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">於其身：惑而不從師</text>
  <text x="357" y="140" text-anchor="middle" font-size="10" fill="#7f1d1d">遺棄「大遺」（傳道解惑）</text>
  <rect x="20" y="160" width="206" height="48" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="123" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. 巫醫樂師百工：不恥相師</text>
  <text x="123" y="198" text-anchor="middle" font-size="10" fill="#14532d">專精技藝、彼此切磋</text>
  <rect x="254" y="160" width="206" height="48" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="357" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">士大夫之族：群聚而笑之</text>
  <text x="357" y="198" text-anchor="middle" font-size="10" fill="#7f1d1d">智反不及百工（橫向對比）</text>
  <g class="svg-anno">
    <text x="240" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">語氣遞進：由嘆惋（嗟乎）→ 責備（未見其明）→ 強烈嘲諷（其可怪也歟）</text>
  </g>
</svg>`
                },
                {
                  heading: "〈赤壁賦〉水月哲思：「變與不變」與「物各有主」",
                  content:
                    "面對客「哀吾生之須臾，羨長江之無窮」的深沉存在焦慮，蘇軾以眼前江水與明月為喻，展開兩層深刻哲理開解：(1)「變與不變之辨」——逝者如斯而未嘗往也，盈虛者如彼而卒莫消長也。「自其變者而觀之，則天地曾不能以一瞬」；「自其不變者而觀之，則物與我皆無盡也，而又何羨乎？」以莊子齊物般的相對視角，消弭個體短暫與宇宙永恆的對立；(2)「取與不取之辨」——天地之間，物各有主，苟非吾之所有，雖一毫而莫取（不貪戀官祿權勢）；唯江上之清風、山間之明月，耳得之而為聲、目遇之而成色，取之無禁，用之不竭，是造物者之無盡藏也。藉審美共享取代世俗佔有，獲致徹底心靈解放。",
                  formula: "破執雙鑰：時間維度（變者一瞬 vs. 不變無盡）＋ 空間維度（世俗名利莫取 vs. 清風明月無盡藏）",
                  svgCaption: "〈赤壁賦〉水月「變與不變」雙重視角哲思圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="赤壁賦水月變與不變哲思圖">
  <defs>
    <marker id="zh-zh1-2-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈赤壁賦〉蘇子「水月哲思」雙重視角轉換</text>
  <rect x="164" y="42" width="152" height="38" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">客之眼：江水與明月</text>
  <line x1="200" y1="80" x2="124" y2="110" stroke="#0284c7" stroke-width="1.5" marker-end="url(#zh-zh1-2-u2-m3)"/>
  <line x1="280" y1="80" x2="356" y2="110" stroke="#0284c7" stroke-width="1.5" marker-end="url(#zh-zh1-2-u2-m3)"/>
  <rect x="22" y="114" width="206" height="72" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="125" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">自其「變」者觀之</text>
  <text x="125" y="156" text-anchor="middle" font-size="11" fill="#7f1d1d">天地曾不能以一瞬</text>
  <text x="125" y="174" text-anchor="middle" font-size="10" fill="#b91c1c">萬物皆剎那流逝，長江亦非永恆</text>
  <rect x="252" y="114" width="206" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="355" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">自其「不變」者觀之</text>
  <text x="355" y="156" text-anchor="middle" font-size="11" fill="#14532d">物與我皆無盡也</text>
  <text x="355" y="174" text-anchor="middle" font-size="10" fill="#15803d">本體長存不減，生生不息又何羨</text>
  <g class="svg-anno">
    <rect x="28" y="202" width="424" height="40" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">境界昇華：放棄世俗佔有（一毫莫取），轉向審美共享（清風明月無盡藏）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#1e40af">融攝儒家自守、道家齊物與佛家空觀，成就北宋理趣山水巔峰</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈師說〉中「彼童子之師，授之書而習其句讀者也，非吾所謂傳其道解其惑者也」，這句話與「小學而大遺」如何前後呼應？"
            },
            advanced: {
              focus: "[超綱延伸] 梳理中國「賦」體從漢賦、駢賦到宋代「文賦」的演變脈絡，並對讀柳宗元〈答韋中立論師道書〉以還原中唐恥師風氣。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 賦體演變史與〈赤壁賦〉的「宋代文賦」革命",
                  content:
                    "[超綱延伸] 中國「賦」體歷經四大演變：(1)「騷賦」（戰國楚辭至漢初，多用兮字抒情）；(2)「漢賦／大賦」（西漢司馬相如、揚雄，鋪采摛文、體物寫志、多問答誇飾）；(3)「駢賦／律賦」（六朝至唐，嚴格講求四六對仗、平仄聲律與用典）；(4)「文賦」（北宋歐陽脩〈秋聲賦〉、蘇軾〈赤壁賦〉），打破駢律束縛，以流暢散文筆法入賦，保留傳統「主客問答」與隔句押韻（如賦中「風／興／歌／窈窕／屬」隨段換韻），兼具詩之韻味、賦之鋪陳與古文之說理自由。",
                  formula: "賦體四變：騷賦（楚辭） → 漢大賦（鋪張誇飾） → 駢賦／律賦（對仗平仄） → 宋文賦（以文為賦・理趣自由）",
                  svgCaption: "中國歷代賦體演變與宋代「文賦」定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國歷代賦體演變圖">
  <defs>
    <marker id="zh-zh1-2-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 中國「賦」體四大演變與宋代文賦</text>
  <rect x="18" y="54" width="96" height="106" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="66" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1. 騷賦</text>
  <text x="66" y="98" text-anchor="middle" font-size="10" fill="#78350f">漢初・賈誼</text>
  <text x="66" y="118" text-anchor="middle" font-size="10" fill="#78350f">承楚辭兮字</text>
  <text x="66" y="138" text-anchor="middle" font-size="10" fill="#78350f">長於抒情</text>
  <line x1="114" y1="107" x2="132" y2="107" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#zh-zh1-2-u2-m4)"/>
  <rect x="136" y="54" width="96" height="106" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="184" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. 漢大賦</text>
  <text x="184" y="98" text-anchor="middle" font-size="10" fill="#7f1d1d">司馬相如</text>
  <text x="184" y="118" text-anchor="middle" font-size="10" fill="#7f1d1d">鋪張誇飾</text>
  <text x="184" y="138" text-anchor="middle" font-size="10" fill="#7f1d1d">主客問答體</text>
  <line x1="232" y1="107" x2="250" y2="107" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#zh-zh1-2-u2-m4)"/>
  <rect x="254" y="54" width="96" height="106" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="302" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">3. 駢／律賦</text>
  <text x="302" y="98" text-anchor="middle" font-size="10" fill="#1e40af">六朝至唐</text>
  <text x="302" y="118" text-anchor="middle" font-size="10" fill="#1e40af">四六對仗</text>
  <text x="302" y="138" text-anchor="middle" font-size="10" fill="#1e40af">嚴守平仄韻</text>
  <line x1="350" y1="107" x2="368" y2="107" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#zh-zh1-2-u2-m4)"/>
  <rect x="372" y="54" width="90" height="106" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="417" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">4. 文賦</text>
  <text x="417" y="98" text-anchor="middle" font-size="10" fill="#4c1d95">歐陽脩・蘇軾</text>
  <text x="417" y="118" text-anchor="middle" font-size="10" fill="#4c1d95">散文句法</text>
  <text x="417" y="138" text-anchor="middle" font-size="10" fill="#4c1d95">理趣盎然</text>
  <g class="svg-anno">
    <rect x="28" y="182" width="424" height="54" rx="6" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">〈赤壁賦〉特色：既保留「主客問答」與換韻音樂美，又解放句式限制</text>
    <text x="240" y="224" text-anchor="middle" font-size="10" fill="#6d28d9">實踐古文運動「以散為賦」美學，開拓山水抒情與人生哲理交融新境</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 韓愈「抗顏為師」的歷史勇氣（對讀柳宗元）",
                  content:
                    "[超綱延伸] 現代讀者常覺得〈師說〉主張「尊師重道」理所當然，但對讀柳宗元〈答韋中立論師道書〉方知當年阻力何等巨大：中唐世風澆薄，凡敢為人師者皆遭士大夫嘲罵為狂人（「獨韓愈不顧流俗，犯笑侮，收召後學，作〈師說〉，因抗顏而為師……愈以是得狂名」）。韓愈明知提倡師道會招致「群怪聚罵」，仍毅然寫作〈師說〉贈予十七歲的李蟠，這不僅是教育理念的闡發，更是中唐士人對抗門閥僵化、重建儒家道統的文化宣言。",
                  formula: "韓愈（抗顏為師・無懼狂名） ↔ 柳宗元（避師之名・取師之實） → 共同揭露中唐士大夫恥師陋習",
                  svgCaption: "中唐古文雙雄韓愈與柳宗元「師道觀」對讀圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韓愈與柳宗元師道觀對讀圖">
  <defs>
    <linearGradient id="zh-zh1-2-u2-g2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-2-u2-g2)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">中唐師道危機：韓愈 vs. 柳宗元的兩種回應</text>
  <rect x="22" y="48" width="206" height="136" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/>
  <text x="125" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">韓愈〈師說〉</text>
  <text x="34" y="94" font-size="11" fill="#334155">• 姿態：正面衝撞、「抗顏為師」</text>
  <text x="34" y="116" font-size="11" fill="#334155">• 代價：犯笑侮、得「狂名」</text>
  <text x="34" y="138" font-size="11" fill="#334155">• 行動：贈文李蟠、力挽狂瀾</text>
  <text x="34" y="162" font-size="10" font-weight="700" fill="#b45309">（豪邁剛毅・捨我其誰的儒者）</text>
  <rect x="252" y="48" width="206" height="136" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="355" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">柳宗元〈答韋中立論師道書〉</text>
  <text x="264" y="94" font-size="11" fill="#334155">• 姿態：身遭貶謫、避「師」之名</text>
  <text x="264" y="116" font-size="11" fill="#334155">• 實質：坦誠傾囊相授作文之道</text>
  <text x="264" y="138" font-size="11" fill="#334155">• 佐證：盛讚韓愈逆風為師勇氣</text>
  <text x="264" y="162" font-size="10" font-weight="700" fill="#0369a1">（內斂謹慎・名辭而實授的典範）</text>
  <g class="svg-anno">
    <rect x="28" y="198" width="424" height="40" rx="6" fill="#ffffff" stroke="#64748b"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">時代背景：魏晉唐代門第士族重家學血統、輕視向外拜師</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#475569">韓柳並肩推動古文運動與師道復興，開啟唐宋平民知識分子崛起之路</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 蘇軾〈赤壁賦〉雖名為「賦」，為何文學史上將其歸類為「文賦」而非「駢賦」？"
            }
          },
          confusions: [
            {
              title: "〈師說〉虛詞「之」「其」「所以」多義辨析",
              compareTable: {
                headers: ["原文例句", "虛詞精準用法", "易混淆點提醒"],
                rows: [
                  ["師者，「所以」傳道、受業、解惑也", "用來……的（表憑藉、工具）", "切勿誤解為現代因果連詞「因此」"],
                  ["聖人之所以為聖", "……的原因（表原因）", "同一篇「所以」有「用來」與「原因」二義，須依語境判讀"],
                  ["句讀「之」不知，惑「之」不解", "賓語前置的結構助詞（無實義，將受詞提前）", "原序為「不知句讀，不解惑」，非「的」也非代詞"],
                  ["「其」皆出於此乎／「其」可怪也歟", "推測語氣副詞（大概）／反詰驚嘆副詞（難道、真是）", "「其」不僅作代詞，於句首常表推測或反詰語氣"]
                ]
              },
              trapAlert: "「所以」在文言文中幾乎不當「因此」解！在〈師說〉中須精準區分「用來（傳道受業解惑）」與「……的原因（聖人之所以為聖）」。"
            },
            {
              title: "〈赤壁賦〉詞類活用與月相紀日辨析",
              compareTable: {
                headers: ["詞語／例句", "正確釋義與用法", "常見考試陷阱"],
                rows: [
                  ["七月「既望」", "農曆十六日（朔＝初一、望＝十五、既望＝十六、晦＝月末）", "常與「望」（十五）或「晦」（月末）混淆"],
                  ["「舞」幽壑之潛蛟，「泣」孤舟之嫠婦", "使動用法：使潛蛟起舞、使嫠婦哭泣", "極致誇飾洞簫悲涼感染力，非主詞自己在舞泣"],
                  ["「侶」魚蝦而「友」麋鹿", "意動用法：以魚蝦為伴侶、以麋鹿為朋友", "名詞轉動詞意動，與「越國以鄙遠」同類"],
                  ["「東」望武昌／「順流而東」", "前者名詞作副詞（向東）；後者名詞作動詞（向東行進）", "同一方位詞因句法位置不同而活用類型有別"]
                ]
              },
              trapAlert: "「羽化而登仙」是比喻泛舟月下如長出翅膀飛昇仙境般的飄然暢快感，切勿誤解為宗教迷信求長生。"
            }
          ],
          questions: [
            {
              id: "zh-zh1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "虛詞與月相基礎",
              stem: "關於〈師說〉與〈赤壁賦〉的詞語用法與文化常識，下列敘述何者正確？",
              options: [
                { label: "A", text: "「師者，所以傳道、受業、解惑也」中的「所以」意為「用來……的」，表示老師的職責工具" },
                { label: "B", text: "「壬戌之秋，七月既望」中的「既望」是指農曆七月初一" },
                { label: "C", text: "韓愈〈師說〉所稱「古文」是指商周甲骨文與青銅器銘文" },
                { label: "D", text: "蘇軾〈赤壁賦〉作於其擔任宰相、仕途最為得意之時" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對〈師說〉「所以」用法：表工具憑藉「用來……的」。",
                  "排除其餘誤述：既望為農曆十六日；古文指先秦兩漢質樸散文；〈赤壁賦〉作於蘇軾貶謫黃州時期。"
                ],
                conceptBasis: "〈師說〉虛詞用法與〈赤壁賦〉月相紀日、寫作背景。",
                optionAnalysis: {
                  A: "正確：「所以」在文言中表「用來……的」，此處說明教師的功能職責。",
                  B: "錯誤：「朔」為初一，「望」為十五，「既望」為十六日。",
                  C: "錯誤：唐宋古文運動所謂「古文」，指相對於六朝駢文的先秦兩漢散文。",
                  D: "錯誤：蘇軾因烏臺詩案貶官黃州期間寫成〈赤壁賦〉，並非仕途得意時。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "詞類活用基礎",
              stem: "〈赤壁賦〉中「況吾與子漁樵於江渚之上，侶魚蝦而友麋鹿」的「侶」與「友」字，在語法上屬於下列何種詞類活用？",
              options: [
                { label: "A", text: "名詞作狀語，修飾「魚蝦」與「麋鹿」" },
                { label: "B", text: "名詞意動用法，意為「把魚蝦當作伴侶，把麋鹿當作朋友」" },
                { label: "C", text: "形容詞轉名詞，指代江邊的動植物" },
                { label: "D", text: "動詞被動用法，意為「被魚蝦與麋鹿追趕陪伴」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "分析「侶魚蝦而友麋鹿」：「侶」（伴侶）、「友」（朋友）本為名詞，後接賓語「魚蝦」「麋鹿」。",
                  "依語境解為「以……為伴侶、以……為朋友」，屬典型名詞意動用法。"
                ],
                conceptBasis: "文言詞類活用：名詞意動用法。",
                optionAnalysis: {
                  A: "錯誤：此二字在句中充當謂語動詞，並非副詞狀語。",
                  B: "正確：「以魚蝦為侶、以麋鹿為友」，為名詞意動用法。",
                  C: "錯誤：「侶」「友」原為名詞，此處活用為動詞，非形容詞轉名詞。",
                  D: "錯誤：並無被動語氣，表達的是漁樵山林的親近自然之情。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "對比論證賞析",
              passage: {
                title: "韓愈〈師說〉（節錄）",
                meta: "公版古文｜中唐古文運動典範",
                blocks: [
                  {
                    label: "選文",
                    body: "愛其子，擇師而教之；於其身也，則恥師焉，惑矣！彼童子之師，授之書而習其句讀者也，非吾所謂傳其道解其惑者也。句讀之不知，惑之不解，或師焉，或不焉，小學而大遺，吾未見其明也。巫、醫、樂師、百工之人，不恥相師；士大夫之族，曰師、曰弟子云者，則群聚而笑之。問之，則曰：「彼與彼年相若也，道相似也。位卑則足羞，官盛則近諛。」嗚呼！師道之不復可知矣！"
                  }
                ]
              },
              stem: "關於上引〈師說〉選段的論證策略與文句詮釋，下列分析何者最為準確？",
              options: [
                { label: "A", text: "「小學而大遺」中的「小學」指現代國民小學教育，「大遺」指遺忘了大學課程" },
                { label: "B", text: "韓愈列舉「巫、醫、樂師、百工之人」，意在貶低工匠技藝低下，呼籲士大夫切莫向他們學習" },
                { label: "C", text: "「句讀之不知，惑之不解，或師焉，或不焉」運用錯綜修辭（交蹉語次），點出時人只願為句讀從師卻不願為解惑從師的本末倒置" },
                { label: "D", text: "士大夫認為「位卑則足羞，官盛則近諛」，這正是韓愈所大力提倡的擇師原則" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解析交蹉語次：「句讀之不知，或師焉」（不知句讀就拜師）；「惑之不解，或不焉」（不解疑惑反而恥於拜師）。",
                  "對照「小學而大遺」：小處（句讀）肯學，大處（傳道解惑）反而遺漏，深刻諷刺士大夫本末倒置。"
                ],
                conceptBasis: "〈師說〉交蹉語次修辭與「小學而大遺」批判邏輯。",
                optionAnalysis: {
                  A: "錯誤：「小學」指學習句讀等細節知識，「大遺」指遺棄傳道解惑的大道，非現代學制。",
                  B: "錯誤：韓愈引百工不恥相師，旨在正面反襯士大夫自視甚高卻愚昧恥師的可笑。",
                  C: "正確：精準點出錯綜（交蹉語次）結構及其揭示本末倒置的論證效果。",
                  D: "錯誤：「位卑則足羞，官盛則近諛」是韓愈模擬並猛烈抨擊的士大夫荒謬藉口，非其主張。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "哲理辯證賞析",
              passage: {
                title: "蘇軾〈赤壁賦〉（節錄）",
                meta: "公版古文｜北宋文賦巔峰",
                blocks: [
                  {
                    label: "選文",
                    body: "蘇子曰：「客亦知夫水與月乎？逝者如斯，而未嘗往也；盈虛者如彼，而卒莫消長也。蓋將自其變者而觀之，則天地曾不能以一瞬；自其不變者而觀之，則物與我皆無盡也，而又何羨乎？且夫天地之間，物各有主，苟非吾之所有，雖一毫而莫取。惟江上之清風，與山間之明月，耳得之而為聲，目遇之而成色，取之無禁，用之不竭，是造物者之無盡藏也，而吾與子之所共適。」"
                  }
                ]
              },
              stem: "關於上引〈赤壁賦〉蘇子回應之語的哲理內涵與修辭技巧，下列解讀何者錯誤？",
              options: [
                { label: "A", text: "「逝者如斯，而未嘗往也」化用《論語》川上之嘆，指出江水雖奔流不息，但長江本體並未消失" },
                { label: "B", text: "「自其變者而觀之……自其不變者而觀之」透過觀察視角的轉換，化解了客「哀吾生之須臾」的存在焦慮" },
                { label: "C", text: "「清風」「明月」屬「造物者之無盡藏」，展現蘇軾擺脫權勢佔有欲、回歸自然審美共享的曠達心境" },
                { label: "D", text: "「雖一毫而莫取」表示蘇軾主張人類應該徹底遠離自然山水，連清風明月都不可欣賞" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "「雖一毫而莫取」指不屬於自己的世俗名利財富（物各有主），一絲一毫都不貪取；緊接著以「惟江上之清風，與山間之明月……取之無禁，用之不竭」形成轉折，強調自然美景人人皆可自由享用，絕非不可欣賞。"
                ],
                conceptBasis: "〈赤壁賦〉水月「變與不變」及「莫取」與「共適」的對比轉折。",
                optionAnalysis: {
                  A: "不選（敘述正確）：化用孔子「逝者如斯夫」，從現象流動看到本體常存。",
                  B: "不選（敘述正確）：透過相對觀點轉換，跳脫有限生命的悲苦。",
                  C: "不選（敘述正確）：以無盡藏的審美享受取代有限的世俗佔有。",
                  D: "正確（本敘述錯誤）：莫取的是非己所有的世俗私利，對於清風明月則強調「取之無禁、吾與子所共適」。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "聲音意象與誇飾修辭",
              stem: "〈赤壁賦〉形容客吹洞簫之聲：「其聲嗚嗚然，如怨如慕，如泣如訴，餘音嫋嫋，不絕如縷。舞幽壑之潛蛟，泣孤舟之嫠婦。」這段文字主要運用了哪些修辭手法來將抽象樂聲具體化？",
              options: [
                { label: "A", text: "譬喻（如怨如慕、不絕如縷）、排比，以及側面誇飾（潛蛟起舞、嫠婦泣涕）" },
                { label: "B", text: "頂真、回文，以及雙關諧音" },
                { label: "C", text: "借代、鑲嵌，以及反諷倒反" },
                { label: "D", text: "層遞、設問，以及呼告對白" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "拆解修辭：「如怨如慕，如泣如訴」連用四個「如」字，構成譬喻兼排比；「不絕如縷」以細絲喻餘音（化聽覺為視覺之譬喻／移覺）。",
                  "「舞幽壑之潛蛟，泣孤舟之嫠婦」以聽眾（潛蛟、寡婦）的強烈反應側面烘托兼誇飾簫聲的悲涼感染力。"
                ],
                conceptBasis: "〈赤壁賦〉音樂描寫的譬喻、排比與側面誇飾修辭。",
                optionAnalysis: {
                  A: "正確：完整涵蓋譬喻、排比與側面誇飾三大修辭策略。",
                  B: "錯誤：選句中並無頂真、回文或雙關諧音。",
                  C: "錯誤：選句為正面渲染悲涼簫聲，無反諷倒反或鑲嵌。",
                  D: "錯誤：選句並無設問或呼告對白。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "現代素養跨領域閱讀",
              passage: {
                title: "數位時代的「逆向導師制」與知識權威重構",
                meta: "原創現代教育素養文本",
                blocks: [
                  {
                    label: "現代評述",
                    body: "過去企業與校園多半採取單向的「資深帶資淺」師徒模式，年齡與職級往往直接等同於知識權威。然而在生成式人工智慧與跨領域技術飛速迭代的今天，許多跨國組織紛紛導入「逆向導師制」（Reverse Mentoring）：由年輕的數位原生世代工程師，擔任資深高階主管的導師，指導其運用新興工具與理解新世代消費文化。這項制度得以成功的關鍵，在於高階主管必須放下「官位高、年紀長就不該向晚輩請教」的虛榮包袱，承認在快速變動的知識版圖中，專業能力與接觸領域的先後，遠比職銜資歷更值得尊重。"
                  }
                ]
              },
              stem: "若將上述現代企業的「逆向導師制」理念與韓愈〈師說〉對讀，最能呼應〈師說〉中的哪一段核心論點？",
              options: [
                { label: "A", text: "古之聖人，其出人也遠矣，猶且從師而問焉" },
                { label: "B", text: "愛其子，擇師而教之；於其身也，則恥師焉" },
                { label: "C", text: "無貴無賤，無長無少，道之所存，師之所存也；聞道有先後，術業有專攻" },
                { label: "D", text: "六藝經傳，皆通習之，不拘於時，學於余" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "扣緊現代文本關鍵：「放下官位高、年紀長的虛榮包袱（無貴無賤、無長無少）」、「承認專業能力與接觸領域先後比資歷重要（聞道有先後，術業有專攻）」。",
                  "精準對應〈師說〉打破年齡、階級與單向權威的擇師與教學相長觀。"
                ],
                conceptBasis: "跨領域素養閱讀：現代「逆向導師制」與韓愈〈師說〉擇師觀的跨時代共鳴。",
                optionAnalysis: {
                  A: "錯誤：此句強調聖人仍謙虛從師，未直接論及打破年齡與職級的逆向學習。",
                  B: "錯誤：此句批判父母重視子女句讀卻忽視自身解惑，與逆向導師制重點不同。",
                  C: "正確：「無貴無賤，無長無少」與「聞道有先後，術業有專攻」完美呼應現代逆向導師制精神。",
                  D: "錯誤：此句是交代李蟠好古文且向韓愈求學的寫作緣起。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "中唐古文雙雄對讀 [超綱延伸]",
              passage: {
                title: "柳宗元〈答韋中立論師道書〉（節錄）",
                meta: "公版古文｜中唐師道史料對讀",
                blocks: [
                  {
                    label: "選文",
                    body: "孟子稱「人之患在好為人師」。由魏、晉氏以下，人益不事師。今之世，不聞有師；有，輒譁笑之，以為狂人。獨韓愈奮不顧流俗，犯笑侮，收召後學，作〈師說〉，因抗顏而為師。世果群怪聚罵，指目牽引，而增與為言辭。愈以是得狂名。居長安，炊不暇熟，又挈挈而東。如是者數矣。"
                  }
                ]
              },
              stem: "[超綱延伸] 對讀上引柳宗元選文與韓愈〈師說〉，下列歷史推論何者最為準確？",
              options: [
                { label: "A", text: "柳宗元在文中極力嘲笑韓愈是狂人，顯示韓、柳兩人對古文運動理念徹底決裂" },
                { label: "B", text: "上文印證了〈師說〉所批判的「恥學於師」確為魏晉至中唐的真實社會痼疾，而韓愈「抗顏為師」承受巨大輿論代價，反襯其文化擔當" },
                { label: "C", text: "由文可知，中唐長安士大夫因為極度崇拜韓愈，紛紛搶著邀請韓愈擔任國子監祭酒" },
                { label: "D", text: "孟子說「人之患在好為人師」，故柳宗元認為從古至今任何人都不應指導後學" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "解析柳宗元立場：他以「獨韓愈奮不顧流俗……因抗顏而為師」高度推崇韓愈逆風承擔的勇氣，並客觀記錄韓愈因此遭「群怪聚罵」、屢遭貶謫的險境。",
                  "由此互證〈師說〉並非無病呻吟，而是針砭真實社會陋習的戰鬥宣言。"
                ],
                conceptBasis: "[超綱延伸] 韓愈〈師說〉與柳宗元〈答韋中立論師道書〉互文對讀。",
                optionAnalysis: {
                  A: "錯誤：柳宗元是替韓愈抱不平並讚佩其勇氣，韓柳為古文運動並肩盟友。",
                  B: "正確：準確以柳宗元一手見證還原中唐恥師風氣與韓愈的文化勇氣。",
                  C: "錯誤：文中明言「世果群怪聚罵……愈以是得狂名」，絕非受長安士大夫崇拜。",
                  D: "錯誤：柳宗元雖因遭貶而避「師」之名，實際上仍在書信中詳盡指導韋中立作文之道，並非拒絕指導後學。"
                }
              }
            },
            {
              id: "zh-zh1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "賦體演變與主客問答 [超綱延伸]",
              stem: "[超綱延伸] 蘇軾〈赤壁賦〉在中國文學史上被譽為宋代「文賦」的最高傑作。關於此篇在文體繼承與創新上的特點，下列敘述何者最精準？",
              options: [
                { label: "A", text: "完全摒棄押韻與任何對偶句式，與純粹的唐代白話筆記小說毫無分別" },
                { label: "B", text: "嚴格遵守唐代科舉「律賦」的限韻與四六平仄格律，以雕琢華麗詞藻取勝" },
                { label: "C", text: "篇中的「客」是三國時期赤壁之戰的真實將領，蘇軾透過神怪夢境與其對話" },
                { label: "D", text: "繼承漢賦「主客問答」架構與分節換韻的音樂美，同時融入古文運動流暢散句與理趣哲思，突破六朝駢賦僵化格律" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "掌握宋代「文賦」核心定義：繼承賦體傳統（主客問答、隨段換韻、駢句音韻美），同時以古文散行筆法破除駢賦僵硬束縛，注入深刻人生理趣。",
                  "排除極端化誤述（並非完全無韻無偶、非嚴守律賦、客亦非三國將領幽魂）。"
                ],
                conceptBasis: "[超綱延伸] 宋代「文賦」體製特色與〈赤壁賦〉文學史創新。",
                optionAnalysis: {
                  A: "錯誤：〈赤壁賦〉仍保留分節押韻與精妙駢偶（如「白露橫江，水光接天」），極富音韻之美。",
                  B: "錯誤：文賦正是反對律賦僵硬格律束縛的解放產物。",
                  C: "錯誤：客為同遊吹洞簫之友人（史考多指楊世昌），同時也是蘇軾內在悲觀情懷的文學化投射，非三國幽魂。",
                  D: "正確：精準概括〈赤壁賦〉在繼承漢賦結構與開創宋代文賦理趣上的雙重成就。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: zh1-2-u3 (Ch6) ==================== */
        {
          id: "zh1-2-u3",
          gradeId: "zh1",
          gradeLabel: "高一",
          semesterId: "zh1-2",
          semesterLabel: "一下",
          bookLabel: "必修國文",
          track: "必修",
          code: "Ch6",
          title: "現代長文素養閱讀與語文結構",
          subtitle: "跨領域長文閱讀策略、甲乙雙文本對讀、字音字形成語與修辭",
          examTags: ["現代長文閱讀", "甲乙雙文本", "因果推論", "字音字形", "成語辨析", "修辭格"],
          summary:
            "本單元緊扣 108 課綱與最新學測國綜素養趨勢，系統建構現代長文閱讀的「結構拆解、論點定位、甲乙雙文本立場比對」三大實戰策略，並整合高中必考語文基本功——高頻易錯字音字形、成語語境誤用排雷、以及譬喻・轉化・映襯・借代・倒反等核心修辭格精準判讀。",
          lessons: {
            basic: {
              focus: "建立現代長文「抓主旨—辨轉折—找證據」三步驟，並掌握高頻易錯字音字形與成語望文生義陷阱。",
              keyPoints: [
                {
                  heading: "現代長文素養閱讀三步驟（快準定位不迷航）",
                  content:
                    "面對 500～1000 字的科普、社會或人文長文，切忌逐字盲讀。建議採「三步驟結構掃描法」：(1)「抓首尾定主旨」——首段常拋出核心現象或待解問題，末段多收束作者最終主張或展望；(2)「圈轉折見真意」——留意「然而、其實、相較之下、不僅如此、換言之」等關鍵邏輯路標，作者真正想強調的立場往往藏在轉折詞之後；(3)「核細節排干擾」——選項常見四大陷阱為「過度推論（以偏概全）」、「因果倒置」、「無中生有」與「偷換概念（限縮／擴大範圍）」，作答時必回原文比對依據。",
                  formula: "長文三步：首尾定主旨 → 圈轉折（然而／其實）見核心 → 回原文排四陷阱（過推・倒因・無中・偷換）",
                  svgCaption: "現代長文閱讀三步驟與選項排雷流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現代長文閱讀三步驟圖">
  <defs>
    <marker id="zh-zh1-2-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">108 課綱現代長文閱讀「三步快準法」</text>
  <rect x="20" y="48" width="132" height="88" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="86" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">步驟 1：抓首尾</text>
  <text x="86" y="92" text-anchor="middle" font-size="10" fill="#1e40af">首段找核心議題</text>
  <text x="86" y="112" text-anchor="middle" font-size="10" fill="#1e40af">末段鎖最終結論</text>
  <line x1="152" y1="92" x2="170" y2="92" stroke="#0284c7" stroke-width="1.8" marker-end="url(#zh-zh1-2-u3-m1)"/>
  <rect x="174" y="48" width="132" height="88" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">步驟 2：圈轉折</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#78350f">然而・其實・反之</text>
  <text x="240" y="112" text-anchor="middle" font-size="10" fill="#78350f">真意常在轉折後</text>
  <line x1="306" y1="92" x2="324" y2="92" stroke="#0284c7" stroke-width="1.8" marker-end="url(#zh-zh1-2-u3-m1)"/>
  <rect x="328" y="48" width="132" height="88" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="394" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">步驟 3：核證據</text>
  <text x="394" y="92" text-anchor="middle" font-size="10" fill="#14532d">選項逐字對原文</text>
  <text x="394" y="112" text-anchor="middle" font-size="10" fill="#14532d">嚴防主觀腦補</text>
  <g class="svg-anno">
    <rect x="24" y="156" width="432" height="82" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">學測選項四大常見陷阱排雷清單</text>
    <text x="130" y="202" text-anchor="middle" font-size="11" fill="#7f1d1d">① 過度推論（將「部分」改為「全部」）</text>
    <text x="350" y="202" text-anchor="middle" font-size="11" fill="#7f1d1d">② 因果倒置（把結果當成原因）</text>
    <text x="130" y="224" text-anchor="middle" font-size="11" fill="#7f1d1d">③ 無中生有（原文未提及之評價）</text>
    <text x="350" y="224" text-anchor="middle" font-size="11" fill="#7f1d1d">④ 偷換概念（移花接木張冠李戴）</text>
  </g>
</svg>`
                },
                {
                  heading: "高頻易錯字音字形與成語「望文生義」排雷",
                  content:
                    "高中語文基礎測驗最常從「形近字、多音字」與「望文生義、褒貶誤用成語」出題。形近字如「按『部』就班（非步）」、「再接再『厲』（非勵）」、「墨守成『規』（非陳）」、「破『釜』沉舟（非斧）」；多音字如「『雋』永（ㄐㄩㄢˋ）vs. 才『雋』（ㄐㄩㄣˋ）」、「『載』歌載舞（ㄗㄞˋ）vs. 一年半『載』（ㄗㄞˇ）」。成語誤用則須特別留意褒貶與對象：如「差強人意」是「尚能令人滿意」（非非常不滿意）、「首當其衝」指「最先遭受災難衝擊」（非衝鋒陷陣搶第一）、「空穴來風」本義為「消息傳聞必有根據」（非毫無根據）。",
                  formula: "語文排雷：形近依字義辨部首（如釜＝鍋、厲＝磨刀石）；成語防望文生義（差強人意＝尚可／首當其衝＝先受害）",
                  svgCaption: "學測高頻成語「望文生義」與褒貶誤用對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="學測高頻成語誤用對照圖">
  <defs>
    <linearGradient id="zh-zh1-2-u3-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#zh-zh1-2-u3-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">高頻成語「望文生義」精準排雷圖</text>
  <rect x="20" y="44" width="212" height="44" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">常見誤解（望文生義）</text>
  <text x="126" y="79" text-anchor="middle" font-size="10" fill="#7f1d1d">差強人意 → 讓人非常不滿意</text>
  <rect x="248" y="44" width="212" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">正確原義（必考正用）</text>
  <text x="354" y="79" text-anchor="middle" font-size="10" fill="#14532d">差＝尚、略 → 大致尚能令人滿意</text>
  <rect x="20" y="96" width="212" height="44" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">首當其衝 → 勇敢衝在最前面</text>
  <text x="126" y="131" text-anchor="middle" font-size="10" fill="#7f1d1d">（誤作正面衝鋒用）</text>
  <rect x="248" y="96" width="212" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">最先遭受災難、攻擊或壓力衝擊</text>
  <text x="354" y="131" text-anchor="middle" font-size="10" fill="#14532d">（多用於困境、天災、變革衝擊）</text>
  <rect x="20" y="148" width="212" height="44" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">美輪美奐 → 形容飾品服裝華美</text>
  <text x="126" y="183" text-anchor="middle" font-size="10" fill="#7f1d1d">（誤用對象）</text>
  <rect x="248" y="148" width="212" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">專用於形容「高大華美之建築物」</text>
  <text x="354" y="183" text-anchor="middle" font-size="10" fill="#14532d">（輪＝高大、奐＝眾多華麗）</text>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="32" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">檢核三維度：本義字源 ＋ 感情色彩（褒貶中性）＋ 適用對象（人／物／事）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「這場颱風登陸後，沿海鄉鎮『首當其衝』，農漁損失慘重」與「他每次遇到搶購總是『首當其衝』排第一個」，哪一句成語使用才正確？"
            },
            standard: {
              focus: "掌握「甲乙雙文本對讀」四種邏輯關係，並精準辨識高中必考修辭格（譬喻、轉化、借代、映襯、倒反、移覺）。",
              keyPoints: [
                {
                  heading: "學測核心題型：「甲乙雙文本對讀」四大關係模型",
                  content:
                    "108 課綱學測高度重視「多文本整合評量」（甲、乙雙文本甚至搭配圖表）。解題關鍵在於先各自提煉甲、乙兩文的核心主張，再精準定性兩者的四大關係：(1)「立場對立／正反交鋒」（如甲文強調科技效率、乙文警示科技異化）；(2)「觀點互補／視角延伸」（如甲文談歷史背景、乙文從當代心理或科學角度補充詮釋）；(3)「理論印證／古今互文」（如甲文為抽象理論或現代案例、乙文為古典詩文實例）；(4)「層次深化／修正限定」（乙文在承認甲文前提下，指出其適用邊界或盲點）。",
                  formula: "雙文本四關係：對立交鋒（VS）｜互補延伸（＋）｜理論印證（＝）｜修正限定（△）",
                  svgCaption: "甲乙雙文本對讀四大邏輯關係模型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲乙雙文本對讀四大關係圖">
  <defs>
    <marker id="zh-zh1-2-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">甲乙雙文本對讀四大關係判別矩陣</text>
  <rect x="20" y="46" width="212" height="82" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">1. 立場對立（甲 VS 乙）</text>
  <text x="126" y="90" text-anchor="middle" font-size="10" fill="#7f1d1d">同議題持相反價值判斷</text>
  <text x="126" y="110" text-anchor="middle" font-size="10" fill="#b91c1c">考點：找出雙方真正分歧焦點</text>
  <rect x="248" y="46" width="212" height="82" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 視角互補（甲 ＋ 乙）</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" fill="#14532d">從不同學科或面向拼出全貌</text>
  <text x="354" y="110" text-anchor="middle" font-size="10" fill="#15803d">考點：整合雙文推論綜合結論</text>
  <rect x="20" y="140" width="212" height="82" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">3. 理論印證（甲 ⇔ 乙）</text>
  <text x="126" y="184" text-anchor="middle" font-size="10" fill="#1e40af">抽象原理搭配古典或現實案例</text>
  <text x="126" y="204" text-anchor="middle" font-size="10" fill="#1d4ed8">考點：以甲文概念精準解讀乙文</text>
  <rect x="248" y="140" width="212" height="82" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">4. 修正限定（甲 △ 乙）</text>
  <text x="354" y="184" text-anchor="middle" font-size="10" fill="#78350f">承認部分合理但指出適用盲點</text>
  <text x="354" y="204" text-anchor="middle" font-size="10" fill="#b45309">考點：辨識「有條件同意」語氣</text>
  <g class="svg-anno">
    <text x="240" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">黃金原則：切勿只看單篇便下結論，務必確認「共識點」與「差異點」</text>
  </g>
</svg>`
                },
                {
                  heading: "核心修辭格精準辨析：譬喻・借代・轉化・映襯・移覺",
                  content:
                    "修辭測驗重在釐清易混淆修辭的底層機制：(1)「譬喻 vs. 借代」——譬喻著重「兩物有相似點」（如以「刀俎、魚肉」喻強弱處境）；借代著重「兩物有密切相關性（無相似性）」且不出現本體（如以「黃髮垂髫」代老人與孩童、以「布衣」代平民、以「干戈」代戰爭）；(2)「轉化」分擬人（使物具人情）、擬物（使人具物性）、形象化（使抽象概念具體可感，如「將悲傷摺疊收進抽屜」）；(3)「移覺（通感）」則是將視覺、聽覺、嗅覺、味覺、觸覺彼此挪移交融（如「微風過處，送來縷縷清香，彷彿遠處高樓上渺茫的歌聲似的」以聽覺寫嗅覺）。",
                  formula: "譬喻（相似性） vs. 借代（相關性・無本體）；轉化（擬人／擬物／形象化）；移覺（五官感官挪移）",
                  svgCaption: "五大核心修辭格（譬喻・借代・轉化・映襯・移覺）辨析樹",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五大核心修辭格辨析圖">
  <defs>
    <marker id="zh-zh1-2-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">高中核心修辭格快速判別指南</text>
  <rect x="20" y="46" width="212" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">譬喻（看「相似點」）</text>
  <text x="126" y="90" text-anchor="middle" font-size="10" fill="#1e40af">例：人為刀俎，我為魚肉</text>
  <rect x="248" y="46" width="212" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">借代（看「相關性」）</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" fill="#78350f">例：黃髮垂髫（特徵代老幼）</text>
  <rect x="20" y="114" width="140" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="90" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">轉化</text>
  <text x="90" y="156" text-anchor="middle" font-size="10" fill="#14532d">擬人・擬物・形象化</text>
  <text x="90" y="174" text-anchor="middle" font-size="10" fill="#15803d">例：把憂愁鎖進抽屜</text>
  <rect x="170" y="114" width="140" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">移覺（通感）</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#4c1d95">五官感官彼此挪移</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#6d28d9">例：冰冷的音符（觸→聽）</text>
  <rect x="320" y="114" width="140" height="72" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="390" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">映襯</text>
  <text x="390" y="156" text-anchor="middle" font-size="10" fill="#7f1d1d">相反觀念並列對照</text>
  <text x="390" y="174" text-anchor="middle" font-size="10" fill="#b91c1c">例：敗草裡的鮮花</text>
  <g class="svg-anno">
    <rect x="28" y="202" width="424" height="36" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">速判口訣：能補「像」字多為譬喻；以局部特徵／材質直接替代為借代</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「臣本『布衣』，躬耕於南陽」與「哀吾生之須臾，『寄蜉蝣於天地』」分別運用了哪兩種修辭格？如何區分？"
            },
            advanced: {
              focus: "[超綱延伸] 掌握深層批判閱讀（辨識隱含前提、論證謬誤與敘事視角偏差），並實踐高階篇章重組的邏輯銜接法則。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 批判性閱讀：辨識「隱含前提」與論證謬誤",
                  content:
                    "[超綱延伸] 高階素養長文測驗不僅考驗「文章寫了什麼」，更考驗「作者沒明說卻默認了什麼（隱含前提）」以及「論證是否站得住腳」。閱讀議論文與科普報導時，須主動檢驗三大邏輯漏洞：(1)「相關誤作因果」（兩事件同時發生不等於前者導致後者）；(2)「倖存者偏差」（只觀察成功留存的樣本而忽略沉默的失敗樣本）；(3)「滑坡謬誤與稻草人謬誤」（將對立觀點誇張扭曲後再加以攻擊）。具備批判閱讀視角，能在學測混合題與國寫知性題中直指論點核心。",
                  formula: "高階批判閱讀＝顯性論點 ＋ 隱含前提 ＋ 檢驗謬誤（相關≠因果・倖存者偏差・稻草人謬誤）",
                  svgCaption: "高階批判性閱讀：論點拆解與邏輯謬誤檢核圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="批判性閱讀與邏輯謬誤檢核圖">
  <defs>
    <marker id="zh-zh1-2-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 批判性閱讀：三層論證透視</text>
  <rect x="24" y="46" width="132" height="72" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">表層：顯性主張</text>
  <text x="90" y="92" text-anchor="middle" font-size="10" fill="#1e40af">數據・案例・結論</text>
  <line x1="156" y1="82" x2="174" y2="82" stroke="#0f766e" stroke-width="1.6" marker-end="url(#zh-zh1-2-u3-m4)"/>
  <rect x="178" y="46" width="128" height="72" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="242" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">中層：隱含前提</text>
  <text x="242" y="92" text-anchor="middle" font-size="10" fill="#134e4a">未明說之價值預設</text>
  <line x1="306" y1="82" x2="324" y2="82" stroke="#0f766e" stroke-width="1.6" marker-end="url(#zh-zh1-2-u3-m4)"/>
  <rect x="328" y="46" width="128" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">深層：謬誤檢核</text>
  <text x="392" y="92" text-anchor="middle" font-size="10" fill="#4c1d95">邊界條件與反例</text>
  <rect x="24" y="138" width="432" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">高頻論證盲點速查</text>
  <text x="38" y="182" font-size="11" fill="#334155">• 相關≠因果：冰淇淋銷量與溺水數同升，真正共因是「夏季高溫」</text>
  <text x="38" y="202" font-size="11" fill="#334155">• 倖存者偏差：只見中輟創業成功者，忽略數萬沉默失敗者</text>
  <g class="svg-anno">
    <text x="38" y="222" font-size="11" font-weight="700" fill="#b91c1c">• 稻草人謬誤：先扭曲對方立場為極端版本，再輕鬆擊倒假想敵</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 篇章重組與語段銜接四大鎖定法則",
                  content:
                    "[超綱延伸] 語句重組題看似變化多端，實則遵循嚴密的「語言銜接律」(Cohesion)：(1)「代詞回指鎖定」——出現「這、此、其、上述、這種」的句子絕不可能在無先行詞處單獨出現，必緊跟所指對象之後；(2)「頂真詞彙鎖鏈」——前句句尾的新資訊常是後句句首的主題起點（A→B，B→C）；(3)「時空與因果序列」——依時間先後、由遠及近、由現象到成因再到解方排列；(4)「關聯詞配對」——「雖然…但是…」「不僅…更…」「與其…不如…」成對出現，直接鎖定局部順序。",
                  formula: "重組四鎖：代詞回指（這／此）＋ 詞彙頂真鎖鏈（A→B→C）＋ 關聯詞配對 ＋ 現象→成因→解方",
                  svgCaption: "語句重組四大語言銜接鎖定法則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="語句重組四大銜接法則圖">
  <defs>
    <marker id="zh-zh1-2-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">篇章重組「語意鎖鏈」解題模型</text>
  <rect x="24" y="54" width="126" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="87" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">句甲（提出概念 A）</text>
  <text x="87" y="98" text-anchor="middle" font-size="10" fill="#1e40af">……產生「現象 B」</text>
  <line x1="150" y1="85" x2="174" y2="85" stroke="#2563eb" stroke-width="1.8" marker-end="url(#zh-zh1-2-u3-m5)"/>
  <rect x="178" y="54" width="126" height="62" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="241" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">句乙（代詞回指）</text>
  <text x="241" y="98" text-anchor="middle" font-size="10" fill="#78350f">「這種現象 B」導致 C</text>
  <line x1="304" y1="85" x2="328" y2="85" stroke="#2563eb" stroke-width="1.8" marker-end="url(#zh-zh1-2-u3-m5)"/>
  <rect x="332" y="54" width="124" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="394" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">句丙（轉折收束）</text>
  <text x="394" y="98" text-anchor="middle" font-size="10" fill="#14532d">然而，針對 C 應……</text>
  <rect x="28" y="138" width="424" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">實戰步驟：先「捆綁」再「排頭尾」</text>
  <text x="42" y="184" font-size="11" fill="#334155">1. 先找最確定的兩句捆綁（如「不僅…更…」「現象→這項現象」）</text>
  <text x="42" y="204" font-size="11" fill="#334155">2. 立刻刪去未符合捆綁順序的錯誤選項，瞬間縮小範圍</text>
  <g class="svg-anno">
    <text x="42" y="224" font-size="11" font-weight="700" fill="#0f766e">3. 最後通讀首尾銜接與邏輯重心，確認無代詞懸空即可精準得分</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若一篇科普文章指出「常喝咖啡的人罹患某疾病的機率較低，因此喝咖啡能預防該疾病」，這可能犯了什麼論證盲點？"
            }
          },
          confusions: [
            {
              title: "高頻易錯字形部首辨析",
              compareTable: {
                headers: ["正確寫法", "常見錯別字", "字源辨記法"],
                rows: [
                  ["按「部」就班", "誤作「步」", "依門類（部）次序安排，與步伐無關"],
                  ["再接再「厲」", "誤作「勵」", "原指鬥雞磨喙再戰，「厲」通「礪」（磨刀石）"],
                  ["破「釜」沉舟", "誤作「斧」", "「釜」是古代煮飯的鍋子（砸鍋沉船表決心）"],
                  ["「趨」之若鶩", "誤作「驅」", "「趨」指快步奔赴，喻成群爭相追逐如野鴨"]
                ]
              },
              trapAlert: "辨別錯別字切忌死背，回溯字源部首（如「釜」從金為鍋器、「厲」從厂為磨石）即可一次根除混淆！"
            },
            {
              title: "譬喻、借代與轉化修辭速辨表",
              compareTable: {
                headers: ["修辭格", "判定核心特徵", "經典例句"],
                rows: [
                  ["譬喻", "兩物不同類但具「相似點」，常有喻詞或可補「像」", "「人為刀俎，我為魚肉」／「時間是無情的刻刀」"],
                  ["借代", "不說本體，改以「密切相關」的特徵、材質、處所替代", "「黃髮垂髫」（頭髮特徵代老幼）／「布衣」（衣著代平民）"],
                  ["轉化（擬人／形象化）", "改變事物原有屬性，賦予生命動作或具體形貌", "「春風又綠江南岸」／「把孤獨摺進信封裡」"],
                  ["移覺（通感）", "跨越兩種以上感官（視、聽、嗅、味、觸）描寫", "「微風送來清香，像遠處渺茫的歌聲」（嗅覺轉聽覺）"]
                ]
              },
              trapAlert: "遇到「紅顏（借代美女）」、「巾幗（借代女性）」、「桑梓（借代故鄉）」皆屬借代而非譬喻，因為沒有「像」的相似性！"
            }
          ],
          questions: [
            {
              id: "zh-zh1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "字形辨析基礎",
              stem: "下列各組詞語中，字形完全正確無誤的是哪一項？",
              options: [
                { label: "A", text: "按部就班／再接再厲／破釜沉舟" },
                { label: "B", text: "按步就班／墨守陳規／趨之若鶩" },
                { label: "C", text: "破斧沉舟／再接再勵／迫不急待" },
                { label: "D", text: "趨之若鶩／一愁莫展／名列前矛" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "逐組檢核字形：按「部」就班、再接再「厲」、破「釜」沉舟皆完全正確。",
                  "訂正其餘錯別字：按「部」就班、墨守「成」規、破「釜」沉舟、再接再「厲」、迫不「及」待、一「籌」莫展、名列前「茅」。"
                ],
                conceptBasis: "高中高頻易錯字形與字源辨析。",
                optionAnalysis: {
                  A: "正確：三組詞語用字皆精準無誤。",
                  B: "錯誤：「步」應作「部」，「陳」應作「成」。",
                  C: "錯誤：「斧」應作「釜」，「勵」應作「厲」，「急」應作「及」。",
                  D: "錯誤：「愁」應作「籌」，「矛」應作「茅」。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "成語語境運用",
              stem: "下列各句中「」內的成語，何者使用最為恰當？",
              options: [
                { label: "A", text: "他在這次全校演講比賽中表現太過荒腔走板、令人失望，實在「差強人意」" },
                { label: "B", text: "這座剛落成的市立美術館造型宏偉、內部裝潢講究，真是「美輪美奐」" },
                { label: "C", text: "每逢百貨公司週年慶開門，張阿姨總是「首當其衝」衝進搶購人潮第一線" },
                { label: "D", text: "這件珠寶設計精巧細緻、戴在手上光彩奪目，堪稱「美輪美奐」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢核各成語原義與適用對象：「美輪美奐」專用於形容「高大華美的建築物」，用來形容市立美術館完全正確。",
                  "排除誤用：「差強人意」意為大致尚能令人滿意（非令人失望）；「首當其衝」指最先遭受災難衝擊（非搶先購物）；「美輪美奐」不可用於珠寶飾品。"
                ],
                conceptBasis: "高頻易誤用成語之本義、褒貶與適用對象辨析。",
                optionAnalysis: {
                  A: "錯誤：「差強人意」指大致還算能令人滿意，與「荒腔走板、令人失望」語意相反。",
                  B: "正確：「美輪美奐」本義形容建築物高大華美，用於市立美術館極為貼切。",
                  C: "錯誤：「首當其衝」指最先受到災害或壓力的衝擊，非衝鋒搶購之意。",
                  D: "錯誤：「美輪美奐」專指建築物，不可誤用於珠寶首飾。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨領域科普長文閱讀",
              passage: {
                title: "城市裡的「夜空失語」：光害如何重塑生態與人類節律",
                meta: "原創現代科普素養長文",
                blocks: [
                  {
                    label: "選文",
                    body: "在現代都市的夜色裡，閃爍的霓虹燈與徹夜不熄的路燈，長期被視為經濟繁榮與治安良好的象徵。然而，近二十年的生態與醫學研究卻揭露了這片人造繁華背後的隱形代價——「光害」。對夜行性昆蟲與遷徙候鳥而言，高強度的藍白 LED 照明會嚴重干擾其仰賴星光與地磁的導航系統，導致大量候鳥偏離航道、撞擊玻璃帷幕，也使夜間授粉昆蟲的訪花次數驟減，進而連鎖衝擊農作物與野生植物繁殖。對人類自身同樣如此：視網膜上的特殊感光細胞對短波長藍光極為敏感，夜間過度暴露於螢幕與強光下，會抑制大腦松果體分泌褪黑激素，不僅打亂生理時鐘，更與長期失眠及代謝異常高度相關。值得慶幸的是，光害與空氣或塑膠汙染不同，它不會在環境中殘留數百年；只要我們願意調整燈具遮罩角度、改用暖色低藍光光源並落實「按需照明」，熄燈的那一刻，深邃的星空與自然節律便能立即開始修復。"
                  }
                ]
              },
              stem: "細讀上文，關於「光害」的影響與治理特性，下列推論何者最符合文意？",
              options: [
                { label: "A", text: "藍白 LED 照明只會影響遷徙候鳥與夜行性昆蟲，對人類的生理健康並無直接影響" },
                { label: "B", text: "為了徹底消除光害，作者主張現代都市必須全面拆除所有路燈，回歸無電生活" },
                { label: "C", text: "相較於空氣或塑膠汙染，光害具備高度可逆性，透過燈具角度調整、暖色光源與按需照明即可迅速啟動環境修復" },
                { label: "D", text: "褪黑激素分泌過多是導致現代都市人長期失眠與代謝異常的主要原因" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位末段關鍵轉折「值得慶幸的是」：指出光害不會長期殘留，只要調整遮罩、換用暖色低藍光與按需照明，即可立即開始修復（高可逆性）。",
                  "檢核其餘選項：對人類健康無影響（與原文矛盾）、全面拆除路燈（過度推論）、褪黑激素分泌過多（因果／方向顛倒，實為「抑制分泌」）。"
                ],
                conceptBasis: "現代科普長文資訊定位、轉折判讀與選項陷阱排除。",
                optionAnalysis: {
                  A: "錯誤：原文明確指出夜間藍光會抑制人類褪黑激素分泌，導致失眠與代謝異常。",
                  B: "錯誤：過度推論，作者提倡「調整燈具遮罩、暖色低藍光、按需照明」，而非拆除所有路燈。",
                  C: "正確：精準對應末段對光害低殘留性與具體治理解方的論述。",
                  D: "錯誤：原文是「抑制」褪黑激素分泌導致失眠，非分泌過多。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "甲乙雙文本對讀",
              passage: {
                title: "「數位斷捨離」的兩面思辨",
                meta: "原創現代人文甲乙雙文本",
                blocks: [
                  {
                    label: "甲文",
                    body: "智慧型手機將人類的注意力切割成無數支離破碎的十五秒短影音。當每一次無聊都被演算法即時填滿，我們失去的不只是深度閱讀一本書的耐心，更是讓大腦進入「預設模式網路」自由漫遊、孕育原創靈感的留白時刻。因此，刻意安排每日無螢幕時段、關閉非必要推播通知，已成為現代人搶救專注力與心靈自主權的必要自衛手段。"
                  },
                  {
                    label: "乙文",
                    body: "將現代人的焦慮全盤歸咎於「手機與網路成癮」，恐怕是一種過度簡化的道德說教。對許多居住在偏遠地區的學生、行動不便者或高工時上班族而言，數位平台正是他們維繫情感支持、獲取免費優質學習資源與參與公共討論的生命線。問題的核心從來不在於是否徹底遠離螢幕，而在於我們能否辨識演算法的商業誘導，將數位工具從「被動滑屏的消遣」轉化為「主動探索與真實連結的橋梁」。"
                  }
                ]
              },
              stem: "綜合比較甲、乙兩文的論述立場與關係，下列分析何者錯誤？",
              options: [
                { label: "A", text: "甲文著重警示演算法與碎片化推播對深度閱讀與大腦留白創造力的侵蝕" },
                { label: "B", text: "乙文肯定數位平台對偏鄉學生與行動不便者獲取資源與情感支持的正面價值" },
                { label: "C", text: "乙文並非全盤否定演算法風險，而是主張應從「被動消遣」轉向「主動善用工具」" },
                { label: "D", text: "甲、乙兩文皆一致主張現代人應永久丟棄智慧型手機，徹底退出所有數位平台" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "甲文僅主張「每日安排無螢幕時段、關閉非必要推播」，乙文更強調「問題核心不在徹底遠離螢幕，而在主動善用數位工具」。兩文皆未主張永久丟棄手機。"
                ],
                conceptBasis: "甲乙雙文本立場精準對讀與極端化陷阱排雷。",
                optionAnalysis: {
                  A: "不選（敘述正確）：精準概括甲文對注意力碎片化與喪失留白的憂慮。",
                  B: "不選（敘述正確）：符合乙文對數位平權與情感連結功能的肯定。",
                  C: "不選（敘述正確）：乙文仍提醒須「辨識演算法的商業誘導」，屬修正限定型立場。",
                  D: "正確（本敘述錯誤）：兩文皆未主張永久丟棄手機或徹底退出數位平台，此為過度極端化曲解。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "修辭格辨析",
              stem: "下列文句所使用的修辭格，何者與「微風送來一陣桂花香，像是遠處飄來一縷清亮細膩的笛音」（移覺／通感）屬於相同類型？",
              options: [
                { label: "A", text: "大提琴深沉厚實的旋律在音樂廳裡緩緩流淌，像一匹溫暖柔滑的深藍色天鵝絨包裹著聽眾" },
                { label: "B", text: "他一輩子最恨「阿堵物」，寧願清貧度日也不肯為金錢折腰" },
                { label: "C", text: "古之聖人，其出人也遠矣，猶且從師而問焉；今之眾人，其下聖人也亦遠矣，而恥學於師" },
                { label: "D", text: "山桃樹在春風裡伸了個懶腰，笑吟吟地抖落滿身粉紅花瓣" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識題幹修辭：將嗅覺（桂花香）轉化為聽覺（清亮笛音），為「移覺（通感）」。",
                  "分析各選項：大提琴「旋律」（聽覺）轉化為「溫暖柔滑（觸覺）的深藍色（視覺）天鵝絨」，精準呈現聽覺→觸覺與視覺的移覺交融。"
                ],
                conceptBasis: "移覺（通感）與借代、映襯、擬人修辭之精準區辨。",
                optionAnalysis: {
                  A: "正確：將聽覺旋律以觸覺（溫暖柔滑）與視覺（深藍色）呈現，屬典型移覺。",
                  B: "錯誤：「阿堵物」借代「金錢」，屬借代修辭。",
                  C: "錯誤：以古聖與今眾強烈對照，屬映襯（對比）修辭。",
                  D: "錯誤：賦予山桃樹「伸懶腰、笑吟吟」的人類動作神情，屬轉化（擬人）修辭。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "語句重組銜接",
              stem: "閱讀下文，請依語言銜接與邏輯順序，選出最適當的排列組合：\n「一座城市的記憶，往往不只是保存於冰冷的檔案館裡，＿＿＿＿＿＿，＿＿＿＿＿＿，＿＿＿＿＿＿，＿＿＿＿＿＿，最終構成居民最深層的地方認同。」\n甲、而這些看似平凡的日常氣味與聲響\n乙、更藏匿在清晨菜市場的吆喝聲與老騎樓的紅磚縫隙中\n丙、一旦在都市更新中被倉促抹去\n丁、便會讓世代累積的生活紋理出現難以彌補的斷層",
              options: [
                { label: "A", text: "甲丙丁乙" },
                { label: "B", text: "丙丁乙甲" },
                { label: "C", text: "乙甲丙丁" },
                { label: "D", text: "乙丙甲丁" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "先抓關聯詞配對：上文有「不只是保存於……」，必接乙「更藏匿在……」（不僅／不只……更……）。",
                  "再抓代詞回指：乙句尾提出「菜市場的吆喝聲與老騎樓」，緊接甲「而這些看似平凡的日常氣味與聲響」回指。",
                  "最後看條件與結果鎖鏈：丙「一旦……被倉促抹去」接丁「便會讓……出現斷層」（一旦……便……）。故順序必為乙→甲→丙→丁。"
                ],
                conceptBasis: "語句重組四大法則：關聯詞配對與代詞回指鎖定。",
                optionAnalysis: {
                  A: "錯誤：甲句「這些」無先行詞，且割裂了「不只是……更……」的配對。",
                  B: "錯誤：丙句懸空，未能承接上文「不只是……」。",
                  C: "正確：完整符合「不只是…更…（乙）」→「代詞回指（甲）」→「一旦…便…（丙丁）」的嚴密邏輯鏈。",
                  D: "錯誤：乙丙之間缺少主詞過渡，且甲放在丙後使「這些」無法順利接丁的「便會」。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "批判性閱讀謬誤辨析 [超綱延伸]",
              passage: {
                title: "數據背後的沉默樣本：二次大戰戰機裝甲的啟示",
                meta: "原創現代跨領域批判閱讀文本",
                blocks: [
                  {
                    label: "選文",
                    body: "二次世界大戰期間，盟軍為了降低轟炸機被擊落的機率，統計了所有平安返航戰機的彈孔分布，發現機翼與機身中段彈孔最為密集，而引擎與駕駛艙卻幾乎完好無損。軍方高層最初直覺主張：「既然機翼彈孔最多，就應該優先加厚機翼裝甲！」然而，統計學家亞伯拉罕・沃德（Abraham Wald）卻提出截然相反的建議：裝甲最該加厚的位置，恰恰是彈孔最少的「引擎與駕駛艙」。原因在於，軍方統計的對象全都是「幸運飛回來」的戰機——機翼中彈的飛機依然能返航，但引擎或駕駛艙中彈的戰機早已墜毀在敵區，根本沒有機會進入統計清單。在日常生活中，人們也常只盯著媒體大肆報導的少數「大學中輟卻成為億萬富翁」的傳奇案例，便輕率推論「讀大學無用」，殊不知無數因中輟而陷入困境的失敗者，早已被公眾視野默默消音。"
                  }
                ]
              },
              stem: "[超綱延伸] 細讀上文，關於軍方高層最初判斷與「讀大學無用論」共同犯下的邏輯謬誤，下列分析何者最為精準？",
              options: [
                { label: "A", text: "兩者皆犯了「稻草人謬誤」，刻意扭曲對手的論點再加以抨擊" },
                { label: "B", text: "兩者皆犯了「倖存者偏差」，只依據成功留存、容易被看見的樣本做歸納，卻忽略未能進入視野的沉默失敗樣本" },
                { label: "C", text: "沃德的建議證明了統計數據完全不可信，軍事與商業決策應完全仰賴直覺" },
                { label: "D", text: "上文意在證明機翼中彈對戰機完全沒有影響，因此機翼根本不需要任何金屬保護" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "提煉核心邏輯：只看「平安返航的戰機」與「少數中輟致富的傳奇」，忽略「墜毀沒回來的戰機」與「中輟陷入困境的沉默多數」，正是典型的「倖存者偏差」(Survivorship Bias)。",
                  "排除誤判謬誤類型與過度極端化選項。"
                ],
                conceptBasis: "[超綱延伸] 批判性閱讀：辨識「倖存者偏差」與樣本選取盲點。",
                optionAnalysis: {
                  A: "錯誤：稻草人謬誤指曲解他人觀點，與樣本遺漏無關。",
                  B: "正確：精準點出「倖存者偏差」的運作機制與文章類比核心。",
                  C: "錯誤：沃德恰恰是透過更嚴謹的統計思維揪出樣本盲點，而非否定統計。",
                  D: "錯誤：過度推論，沃德是主張資源有限時應優先保護致命部位（引擎與駕駛艙），非否定機翼保護。"
                }
              }
            },
            {
              id: "zh-zh1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "隱含前提與深層推論 [超綱延伸]",
              passage: {
                title: "校園禁用生成式人工智慧？一篇社論的論證拆解",
                meta: "原創現代批判閱讀短文",
                blocks: [
                  {
                    label: "評論節錄",
                    body: "近期多所高中開始討論是否在校園寫作課程中導入生成式人工智慧輔助教學。某報社論對此表達強烈反對，其核心論點如下：「教育界絕不能向科技妥協，我們應該全面禁止校園內使用任何人工智慧寫作輔助工具。因為只要學校允許學生在課堂上接觸這類工具，學生就會立刻放棄自主構思，久而久之必然導致所有學生徹底喪失獨立思考與表達能力；當一整代年輕人都無法獨立思考時，社會創新動能將完全枯竭，最終使國家競爭力徹底崩潰。」然而，教育政策學者指出，該社論完全忽略了課程引導、評量方式改革與分齡規範等中間緩衝機制，直接將開放工具等同於國家崩潰，顯然存在嚴重的推論跳躍。"
                  }
                ]
              },
              stem: "[超綱延伸] 細讀上文評論節錄，若從批判性閱讀角度檢視該報社論「只要允許使用 AI 工具，就必然導致所有學生喪失思考、最終使國家競爭力徹底崩潰」的推論鏈條，它最明顯犯了哪一種邏輯謬誤？",
              options: [
                { label: "A", text: "訴諸權威：盲目引用著名學者頭銜來替代實證證據" },
                { label: "B", text: "循環論證：把結論改寫幾個字後直接當成前提使用" },
                { label: "C", text: "以古非今：盲目崇拜古代聖賢制度而否定現代科技" },
                { label: "D", text: "滑坡謬誤：在缺乏必然因果鏈結下，將「允許使用工具」一路極端推演至「全員喪失思考、國家徹底崩潰」" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "拆解上文社論論證鏈條：允許使用 AI → 必然導致「所有學生」喪失思考 → 必然導致「國家競爭力徹底崩潰」。",
                  "此種忽略中間防範機制（如文末學者指出的課程引導、評量改革）而直接推向災難性極端後果的推論，正是典型「滑坡謬誤」（Slippery Slope Fallacy）。"
                ],
                conceptBasis: "[超綱延伸] 批判性閱讀與高階議論文常見邏輯謬誤判別。",
                optionAnalysis: {
                  A: "錯誤：社論中並未引用任何學者或權威機構名號作為依據。",
                  B: "錯誤：社論是由小事推向災難結局的連鎖誇張，非同義反覆的循環論證。",
                  C: "錯誤：文中未提及古代制度或歷史對照。",
                  D: "正確：精準辨識缺乏必然性、一路滑向極端災難結論的「滑坡謬誤」。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
