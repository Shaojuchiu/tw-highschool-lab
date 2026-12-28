/* 國中英文八年級講義與題庫資料 — 108 課綱（會考精熟與高中先修・八上＋八下） */
window.JH_ENGLISH_DATA_G8 = {
  gradeId: "jh8",
  gradeLabel: "八年級英文",
  semesters: [
    {
      semesterId: "jh8-1",
      semesterLabel: "八上",
      bookTitle: "國中英文八上：過去進行式、不定詞動名詞與未來式",
      units: [
        /* ==================== Unit 1: jh8-1-u1 (Ch1) ==================== */
        {
          id: "jh8-1-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch1",
          title: "過去進行式與 when / while 時間子句",
          subtitle: "瞬間動作與持續背景對照、was/were + V-ing 句型與新聞短訊閱讀",
          examTags: ["過去進行式", "when與while辨析", "瞬間與持續動作", "時間副詞子句", "新聞短訊閱讀", "時態一致性"],
          summary:
            "本單元聚焦八年級上學期核心時態「過去進行式（was/were + V-ing）」，學習如何精準描繪過去特定時間點正在進行的動作，並透過 when 與 while 連接「持續背景動作」與「突然插入的瞬間動作」，同時培養解讀英文突發事件報導與校園新聞短訊的閱讀力。",
          seniorBridge: {
            title: "高中銜接：時態語態整合與分詞構句簡化",
            desc: "本單元建立的「背景進行＋瞬間打斷」時間軸觀念，直接銜接高中英文的過去完成進行式、時態一致性，以及 While walking... 時間分詞構句的簡化技巧。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "認識過去進行式的基本構造（was/were + V-ing）及肯定、否定、疑問句變化，並辨識過去特定時間點提示字。",
              quickCheck: "將句子「Tina studied math at 8:00 last night.」改寫為強調當時正在進行的過去進行式，並寫出其否定句與疑問句。",
              keyPoints: [
                {
                  heading: "過去進行式的構造與時間軸定位",
                  content:
                    "過去進行式用來表示「過去某個明確時間點」或「過去某段期間」正在持續進行的動作。公式為「主詞 + was / were + V-ing」：第一、三人稱單數（I / he / she / it / 單數名詞）配 was；第二人稱與複數（you / we / they / 複數名詞）配 were。常見時間提示包含 at eight last night、at that time、then、all afternoon yesterday 等。",
                  formula: "S + was / were + V-ing（否定加 not；疑問將 Was / Were 移至句首）",
                  svgCaption: "過去進行式時間軸與 be 動詞搭配圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="過去進行式時間軸與be動詞搭配圖解">
  <defs>
    <marker id="jhe8-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">過去進行式：was / were + V-ing</text>
  <line x1="36" y1="88" x2="438" y2="88" stroke="#64748b" stroke-width="2" marker-end="url(#jhe8-u1-m1)"/>
  <circle cx="370" cy="88" r="6" fill="#0f172a"/>
  <text x="370" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Now</text>
  <rect x="82" y="64" width="166" height="20" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <text x="165" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">was / were + V-ing（持續中）</text>
  <circle cx="165" cy="88" r="5" fill="#dc2626"/>
  <text x="165" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">at 8:00 last night</text>
  <rect x="24" y="128" width="206" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">單數主詞 + was + V-ing</text>
  <text x="127" y="168" text-anchor="middle" font-size="11" fill="#334155">I / He / She / It / Tom</text>
  <text x="127" y="185" text-anchor="middle" font-size="10" fill="#0c4a6e">She was reading at 8 p.m.</text>
  <rect x="250" y="128" width="206" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">複數主詞 / You + were + V-ing</text>
  <text x="353" y="168" text-anchor="middle" font-size="11" fill="#334155">You / We / They / The boys</text>
  <text x="353" y="185" text-anchor="middle" font-size="10" fill="#14532d">They were jogging then.</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">抽考要點：看到 at + 過去時間點 / at that time，優先檢驗過去進行式！</text>
  </g>
</svg>`
                },
                {
                  heading: "V-ing 拼字規則與不可用於進行式的狀態動詞",
                  content:
                    "構成過去進行式時須注意 V-ing 變化：(1) 字尾不發音 e 去 e 加 -ing（write → writing）；(2) 短母音＋單子音重複字尾加 -ing（run → running, shop → shopping）；(3) ie 結尾改 y 加 -ing（lie → lying, die → dying）。此外，表示心理狀態或擁有的動詞（如 know, like, love, want, need, believe, have 表擁有）通常不寫進行式，應回歸過去簡單式。",
                  formula: "去 e + ing | 短母音單子音雙寫 + ing | ie → y + ing | 狀態動詞不用進行式",
                  svgCaption: "V-ing 拼字四大規則與狀態動詞禁區圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="V-ing拼字規則與狀態動詞圖解">
  <defs>
    <marker id="jhe8-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">V-ing 拼字變化與狀態動詞避雷</text>
  <rect x="20" y="44" width="136" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. 字尾不發音 e</text>
  <text x="88" y="84" text-anchor="middle" font-size="10" fill="#334155">make → making</text>
  <text x="88" y="100" text-anchor="middle" font-size="10" fill="#334155">take → taking</text>
  <rect x="172" y="44" width="136" height="68" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2. 短母音＋單子音</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#334155">sit → sitting</text>
  <text x="240" y="100" text-anchor="middle" font-size="10" fill="#334155">swim → swimming</text>
  <rect x="324" y="44" width="136" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="392" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">3. 字尾 ie 改 y</text>
  <text x="392" y="84" text-anchor="middle" font-size="10" fill="#334155">lie → lying</text>
  <text x="392" y="100" text-anchor="middle" font-size="10" fill="#334155">tie → tying</text>
  <rect x="20" y="128" width="440" height="62" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">狀態動詞禁區（通常不用 was/were + V-ing）</text>
  <text x="240" y="168" text-anchor="middle" font-size="11" fill="#7f1d1d">know / like / love / hate / want / need / understand / own</text>
  <text x="240" y="184" text-anchor="middle" font-size="10" fill="#991b1b">例：I knew the answer then.（不可寫 was knowing）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">例外注意：have 表「吃、開派對」屬動作，可用 was having dinner！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精準區分 when 與 while 連接「瞬間動作（過去簡單式）」與「持續動作（過去進行式）」的搭配規則。",
              quickCheck: "填入正確動詞形式：While Mia ______ (walk) home, a stray puppy suddenly ______ (follow) her.",
              keyPoints: [
                {
                  heading: "when 與 while 引導時間子句的核心分工",
                  content:
                    "當「一個長動作正在進行」卻被「另一個短瞬間動作打斷」時：長動作（背景）用過去進行式（was/were + V-ing），短動作（打斷事件）用過去簡單式（V-ed）。連接詞分工上，when 彈性較高，後面常接瞬間動作（過去簡單式），亦可接進行式；while 強調「在……期間」，後面通常接持續動作（過去進行式）。若兩個長動作同時進行，常用「過去進行式 + while + 過去進行式」。",
                  formula: "長動作 (was/were V-ing) + when + 短動作 (V-ed) ｜ 短動作 (V-ed) + while + 長動作 (was/were V-ing)",
                  svgCaption: "when 與 while 瞬間打斷與平行進行對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="when與while時間子句對照圖">
  <defs>
    <marker id="jhe8-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">when / while 雙動作關係圖解</text>
  <rect x="22" y="42" width="436" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="36" y="62" font-size="12" font-weight="700" fill="#0369a1">模式 A：長動作進行中 ＋ 短動作突然打斷</text>
  <rect x="38" y="74" width="210" height="24" rx="5" fill="#bae6fd" stroke="#0284c7"/>
  <text x="143" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">I was cooking dinner (持續背景)</text>
  <line x1="274" y1="64" x2="274" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#jhe8-u1-m3)"/>
  <rect x="290" y="74" width="154" height="24" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="367" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">when the phone rang</text>
  <rect x="22" y="126" width="436" height="66" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="36" y="146" font-size="12" font-weight="700" fill="#166534">模式 B：兩個持續動作同時平行進行（常配 while）</text>
  <rect x="38" y="156" width="180" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="128" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Dad was washing dishes</text>
  <text x="240" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">while</text>
  <rect x="262" y="156" width="182" height="24" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Mom was folding clothes.</text>
  <g class="svg-anno">
    <rect x="22" y="204" width="436" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">口訣：while 專接「正在進行的長動作」；when 放在句首時，子句後必加逗點！</text>
  </g>
</svg>`
                },
                {
                  heading: "新聞短訊與突發事件敘事的時態線索",
                  content:
                    "會考閱讀測驗常以地震、停電、校園失竊案或目擊訪談（eyewitness report）作為情境。閱讀這類短訊時，過去進行式負責描繪「事發當下的場景背景」（如 Shoppers were lining up at the counter），過去簡單式則推動「一連串依序發生的主要事件」（如 Suddenly, the lights went out and an alarm sounded）。透過時態切換即可快速還原事件先後順序。",
                  formula: "背景描寫 (was/were V-ing) → 突發轉折 (Suddenly / Just then + V-ed) → 後續結果 (V-ed)",
                  svgCaption: "英文突發新聞敘事時態與事件還原圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="新聞敘事時態與事件還原圖">
  <defs>
    <marker id="jhe8-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">目擊報導與新聞短訊三段式時態結構</text>
  <rect x="20" y="50" width="134" height="122" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="87" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 場景背景</text>
  <text x="87" y="92" text-anchor="middle" font-size="10" fill="#334155">過去進行式</text>
  <text x="87" y="114" text-anchor="middle" font-size="10" fill="#0c4a6e">Students were</text>
  <text x="87" y="130" text-anchor="middle" font-size="10" fill="#0c4a6e">practicing choir</text>
  <text x="87" y="146" text-anchor="middle" font-size="10" fill="#0c4a6e">in the hall.</text>
  <line x1="154" y1="110" x2="170" y2="110" stroke="#475569" stroke-width="1.8" marker-end="url(#jhe8-u1-m4)"/>
  <rect x="174" y="50" width="134" height="122" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="241" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. 突發事件</text>
  <text x="241" y="92" text-anchor="middle" font-size="10" fill="#334155">過去簡單式</text>
  <text x="241" y="114" text-anchor="middle" font-size="10" fill="#7f1d1d">Suddenly, a mild</text>
  <text x="241" y="130" text-anchor="middle" font-size="10" fill="#7f1d1d">earthquake shook</text>
  <text x="241" y="146" text-anchor="middle" font-size="10" fill="#7f1d1d">the building.</text>
  <line x1="308" y1="110" x2="324" y2="110" stroke="#475569" stroke-width="1.8" marker-end="url(#jhe8-u1-m4)"/>
  <rect x="328" y="50" width="132" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="394" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 應變行動</text>
  <text x="394" y="92" text-anchor="middle" font-size="10" fill="#334155">過去簡單式連貫</text>
  <text x="394" y="114" text-anchor="middle" font-size="10" fill="#14532d">Everyone stayed</text>
  <text x="394" y="130" text-anchor="middle" font-size="10" fill="#14532d">calm and walked</text>
  <text x="394" y="146" text-anchor="middle" font-size="10" fill="#14532d">out safely.</text>
  <g class="svg-anno">
    <rect x="20" y="192" width="440" height="48" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">閱讀策略：題目問「地震發生時學生在做什麼？」→ 立刻回文定位 was/were + V-ing</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#6d28d9">題目問「之後發生了什麼事？」→ 追蹤後續過去簡單式動詞鏈</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文：while 兼表「對比（然而）」之用法、時間副詞子句簡化為分詞片語（While V-ing），以及 was/were always + V-ing 的語氣色彩。",
              quickCheck: "[超綱延伸] 判斷以下兩句中 while 的語意差異：(1) While waiting for the bus, Leo read a comic. (2) Leo loves spicy food, while his twin brother hates it.",
              keyPoints: [
                {
                  heading: "[超綱延伸] While + V-ing 子句簡化與「對比」語意",
                  content:
                    "高中閱讀與會考拔尖題常見兩種 while 進階用法：(1) 當主句與 while 子句主詞相同且子句為進行式時，可省略「主詞 + be 動詞」，簡化為「While + V-ing, S + V」（如 While walking to school, I saw a rainbow = While I was walking...）；(2) while 置於句中逗點後，常不表時間，而表兩者「對比、然而」（相當於 whereas），如 Amy prefers hiking, while Ben enjoys swimming。",
                  formula: "While (S + was/were) V-ing, S + V ｜ Clause A, while Clause B（對比：然而）",
                  svgCaption: "While 簡化分詞片語與對比用法雙軌圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="While簡化與對比用法圖解">
  <defs>
    <marker id="jhe8-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] While 的兩大高中高頻變體</text>
  <rect x="20" y="44" width="440" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#5b21b6">1. 同主詞省略簡化（時間分詞片語）</text>
  <text x="36" y="84" font-size="11" fill="#334155">原句：While <tspan fill="#dc2626" font-weight="700">she was</tspan> jogging in the park, she found a key.</text>
  <text x="36" y="104" font-size="11" font-weight="700" fill="#4c1d95">簡化：While jogging in the park, she found a key.</text>
  <rect x="20" y="128" width="440" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="36" y="148" font-size="12" font-weight="700" fill="#0369a1">2. 對比連接詞（譯作「然而」，非時間）</text>
  <text x="36" y="168" font-size="11" fill="#334155">例句：Northern Taiwan is rainy, <tspan fill="#0284c7" font-weight="700">while</tspan> southern Taiwan is sunny.</text>
  <text x="36" y="186" font-size="10" fill="#0c4a6e">提示：前後常出現相反特質（rainy vs. sunny / cheap vs. costly）</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="36" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防雷：簡化時前後主詞必須一致，否則會產生「懸垂修飾語」語病！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 過去進行式搭配 always 與過去完成式先後區辨",
                  content:
                    "在高中敘事與進階閱讀中，「was/were always + V-ing」不只表動作進行，更帶有說話者「抱怨或讚嘆某人過去老是做某事」的情緒色彩（如 My brother was always borrowing my earphones without asking）。此外，若要強調「A 動作在 B 動作發生之前就已經完成」，高中會使用過去完成式（had + p.p.），與過去進行式「當時正在進行中」形成明確對比。",
                  formula: "was/were + always + V-ing（帶情緒抱怨） ｜ had + p.p.（更早已完成） vs. was + V-ing（當時進行中）",
                  svgCaption: "過去進行式 vs. 過去完成式與 always 情緒語氣對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="過去進行式與過去完成式比較圖">
  <defs>
    <marker id="jhe8-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 過去三大時態細微語意辨析</text>
  <rect x="20" y="44" width="214" height="84" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">過去進行式 (was V-ing)</text>
  <text x="127" y="84" text-anchor="middle" font-size="10" fill="#334155">When I arrived, he was leaving.</text>
  <text x="127" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">→ 我到時，他「正要離開」</text>
  <text x="127" y="118" text-anchor="middle" font-size="10" fill="#15803d">（兩人在現場有碰到面）</text>
  <rect x="246" y="44" width="214" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">過去完成式 (had + p.p.)</text>
  <text x="353" y="84" text-anchor="middle" font-size="10" fill="#334155">When I arrived, he had left.</text>
  <text x="353" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">→ 我到時，他「早已離開」</text>
  <text x="353" y="118" text-anchor="middle" font-size="10" fill="#b45309">（兩人在現場沒碰到面）</text>
  <rect x="20" y="142" width="440" height="50" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">情緒語氣：He was always losing his umbrella.</text>
  <text x="240" y="180" text-anchor="middle" font-size="10" fill="#0c4a6e">（表達說話者覺得他「老是弄丟傘」的無奈或抱怨，非僅指某瞬間）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">高中銜接鍵：解讀故事推理題時，was leaving 與 had left 決定主角有沒有碰面！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "when 與 while 引導子句的時態與語意辨析",
              subtitle: "瞬間動作 vs. 持續動作的連接詞選用規則",
              headers: ["比較項目", "when", "while"],
              rows: [
                ["後方常接時態", "過去簡單式（瞬間動作）為主，也可接過去進行式", "過去進行式（持續動作）為主"],
                ["核心語意", "當……那一刻（強調時間點）", "在……的整段期間（強調持續）或「然而」（對比）"],
                ["正確例句", "I was reading when the bell rang.", "The bell rang while I was reading."],
                ["常見錯誤", "誤把兩個同時進行的長動作硬塞入錯誤時態", "誤接瞬間動詞：while the glass broke（應改 when）"]
              ],
              tip: "解題時先判斷子句動詞是「一瞬間完成」（ring, break, arrive, drop）還是「可持續一段時間」（sleep, drive, cook, study），再對應 when 或 while。"
            },
            {
              title: "過去簡單式 vs. 過去進行式使用時機對照",
              subtitle: "避免看到昨天（yesterday）就一律套過去進行式",
              headers: ["比較面向", "過去簡單式 (V-ed)", "過去進行式 (was/were + V-ing)"],
              rows: [
                ["時間提示", "yesterday, last week, two days ago", "at 9 p.m. yesterday, at that moment, then"],
                ["動作性質", "強調「已完成的事實」或「連續發生的動作」", "強調「特定時間點當下正在進行」"],
                ["狀態動詞", "適用（knew, liked, wanted, owned）", "通常不適用（禁寫 was knowing）"],
                ["例句對照", "I watched a movie last night.", "I was watching a movie at 9 last night."]
              ],
              tip: "若句子只有大範圍過去時間（如 yesterday）且無其他事件打斷，選過去簡單式；有「精確時刻」或「另一動作插入」時才選過去進行式。"
            }
          ],
          questions: [
            {
              id: "jh-jh8-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎文法",
              stem: "At 8:30 last night, my parents ______ dinner in the kitchen while my sister was setting the table.",
              options: [
                { label: "A", text: "were cooking" },
                { label: "B", text: "was cooking" },
                { label: "C", text: "cook" },
                { label: "D", text: "are cooking" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識時間提示：句首有明確過去時間點 At 8:30 last night，且後句搭配 while + was setting，表示兩動作在過去同時進行。",
                  "核對主詞單複數：my parents 為複數主詞，過去進行式須搭配 were cooking。"
                ],
                conceptBasis: "過去進行式複數主詞（were + V-ing）與 while 平行進行結構。",
                optionAnalysis: {
                  A: "正確：my parents 為複數，配合過去時間點與 while 進行子句，用 were cooking。",
                  B: "錯誤：was 用於單數主詞，與複數主詞 my parents 不一致。",
                  C: "錯誤：cook 為現在簡單式，不符合 last night 的過去時間背景。",
                  D: "錯誤：are cooking 為現在進行式，時態與 last night 衝突。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創校園短訊閱讀",
              passage: {
                title: "Campus Radio Notice: Lost Violin Case",
                meta: "Original Reading | ~175 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Good afternoon, students of Maple Junior High. This is a quick notice from the Student Affairs Office. Around 12:20 p.m. today, during the lunch break, a ninth-grade student left a dark blue violin case near the west gate. At that time, several classes were walking back from the playground, and some club members were putting up posters on the bulletin board. When the bell rang at 12:30, a teacher noticed the case standing alone beside a bench and brought it to our office for safekeeping. The case has a small silver star sticker on the handle and a name tag inside, though the ink on the tag is partly faded. If you were practicing music near the west gate at noon and realize your instrument is missing, please come to Room 104 before 4:30 p.m. with your student ID card. Thank you for helping keep our campus honest and caring."
                  }
                ]
              },
              stem: "According to the notice, what were some club members doing around 12:20 p.m.?",
              options: [
                { label: "A", text: "They were practicing violin near the bench." },
                { label: "B", text: "They were putting up posters on the bulletin board." },
                { label: "C", text: "They were carrying the violin case to Room 104." },
                { label: "D", text: "They were checking student ID cards at the west gate." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依題幹關鍵詞 club members 與 12:20 p.m. 回原文掃讀。",
                  "原文明確指出：At that time... some club members were putting up posters on the bulletin board。"
                ],
                conceptBasis: "利用過去進行式定位事件發生當下的背景動作。",
                optionAnalysis: {
                  A: "錯誤：文中未提及社團成員在長椅旁練小提琴。",
                  B: "正確：與原文 some club members were putting up posters on the bulletin board 完全相符。",
                  C: "錯誤：將琴盒送到 104 室的是一位老師，並非社團成員。",
                  D: "錯誤：學生證是失主領取琴盒時須攜帶的證件，社團成員並未在西門查驗。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟文法",
              stem: "Eric ______ a model airplane in his room when his cat suddenly ______ onto the desk and knocked over the glue.",
              options: [
                { label: "A", text: "built; was jumping" },
                { label: "B", text: "was building; jumped" },
                { label: "C", text: "builds; jumps" },
                { label: "D", text: "was building; was jumping" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "判斷動作長短：組裝模型飛機（build a model airplane）為持續背景動作，用過去進行式 was building。",
                  "貓突然跳上書桌（suddenly jump）為瞬間打斷動作，且後方以 and 連接過去式 knocked，故填過去簡單式 jumped。"
                ],
                conceptBasis: "過去進行式（持續背景）＋ when ＋ 過去簡單式（瞬間打斷）與平行動詞時態一致。",
                optionAnalysis: {
                  A: "錯誤：將持續背景與瞬間動作的時態顛倒。",
                  B: "正確：was building 表持續背景，jumped 與 knocked 平行表示瞬間打斷事件。",
                  C: "錯誤：現在簡單式與後方過去式動詞 knocked 時態不一致。",
                  D: "錯誤：jump 搭配 suddenly 表瞬間動作，且須與 knocked 維持過去簡單式對等。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創突發新聞閱讀",
              passage: {
                title: "Brief Power Outage Hits Harbor Night Market",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Visitors at Harbor Night Market experienced an unexpected fifteen-minute blackout on Saturday evening. At 7:40 p.m., hundreds of people were strolling between food stalls, and vendors were frying scallion pancakes and grilling squid under bright string lights. Just as a local band was tuning its guitars on the small square, a loud pop echoed from a power pole near the south entrance, and the entire market went dark. Instead of panicking, shop owners quickly turned on battery-powered lanterns, while teenage volunteers guided families with phone flashlights so nobody would trip over cables. One visitor, Ms. Chen, said she was paying for bubble tea when the lights went out, and the stall owner laughed and handed her the drink anyway, saying she could pay once the power returned. Technicians from the power company arrived within ten minutes and discovered that a stray kite string had tangled around a wire. Electricity came back on at 7:55 p.m. to loud cheers from the crowd."
                  }
                ]
              },
              stem: "What caused the power outage at Harbor Night Market?",
              options: [
                { label: "A", text: "The local band plugged too many guitars into one outlet." },
                { label: "B", text: "A kite string got caught on a power wire." },
                { label: "C", text: "Too many vendors turned on bright string lights at once." },
                { label: "D", text: "A visitor accidentally tripped over a cable near the south entrance." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目詢問停電原因（caused the power outage），掃讀文章後段電力公司技師的調查結果。",
                  "原文說明：Technicians... discovered that a stray kite string had tangled around a wire。"
                ],
                conceptBasis: "新聞短訊因果細節定位與動詞片語理解（tangle around = get caught on）。",
                optionAnalysis: {
                  A: "錯誤：樂團當時只是在調音，並非停電主因。",
                  B: "正確：對應原文 a stray kite string had tangled around a wire（一條飄落的風箏線纏住電線）。",
                  C: "錯誤：文中僅提及攤販在燈串下料理食物，未歸因於用電過載。",
                  D: "錯誤：志工用手電筒引導是為了「避免」有人絆倒，並非停電原因。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Dual Reports: The Morning Fog Incident at Lakeview Station",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (Station Announcement Log)",
                    body: "At 6:50 a.m. on Tuesday, heavy fog rolled across Lakeview Station. Train 204 was approaching Platform 2 when the automatic signal light switched to yellow for safety checks. While the engineer was slowing the train down, station staff guided waiting commuters behind the yellow safety line. The delay lasted only six minutes, and normal service resumed at 6:56 a.m."
                  },
                  {
                    label: "Text B (Commuter's Diary Entry)",
                    body: "What a tense morning! While waiting on Platform 2 with my coffee, I could barely see the tracks through the thick mist. My classmate Kevin was always complaining about late trains, so he immediately started grumbling when Train 204 slowed down. Interestingly, when I finally reached Platform 1 to transfer, the express shuttle had already left, whereas Kevin caught a later bus and somehow arrived at school before me."
                  }
                ]
              },
              stem: "[超綱延伸] Based on Text B, which of the following is TRUE about the writer and the express shuttle?",
              options: [
                { label: "A", text: "The writer jumped onto the express shuttle just as it was leaving." },
                { label: "B", text: "The writer missed the express shuttle because it departed before the writer got to Platform 1." },
                { label: "C", text: "The writer and Kevin rode the express shuttle together to school." },
                { label: "D", text: "The express shuttle was delayed for six minutes because of Kevin's complaint." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位 Text B 關鍵句：when I finally reached Platform 1 to transfer, the express shuttle had already left。",
                  "運用過去完成式（had already left）的語意判斷：接駁車在作者抵達第一月台「之前就已經離開」，故作者錯過了該班車。"
                ],
                conceptBasis: "[超綱延伸] 過去進行式與過去完成式（had + p.p.）在事件先後推理上的差異。",
                optionAnalysis: {
                  A: "錯誤：若為 was leaving 才表示正要開走；原文是 had already left（早已開走）。",
                  B: "正確：had already left 明確指出接駁車在作者到達前就發車了，因此作者沒搭上。",
                  C: "錯誤：Kevin 是搭了較晚的公車（a later bus），兩人並未同搭接駁車。",
                  D: "錯誤：延誤六分鐘的是 Train 204（因濃霧安全檢查），與 Kevin 的抱怨無關。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接語法",
              passage: {
                title: "Two Siblings, Two Study Styles",
                meta: "Original Reading | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Although Leo and Claire are twins, their habits could not be more different. Leo enjoys studying in a lively café with soft jazz playing, while Claire needs complete silence in her bedroom to focus. Last Friday evening, while preparing for their history quiz, Leo was drawing colorful timelines on large sheets of paper. Across town, Claire was reviewing flashcards in the library. When a sudden thunderstorm rattled the library windows, Claire hardly looked up; she was so focused that she didn't even hear the thunder. Leo, on the other hand, loved watching rainstorms. While listening to the rain tap against the café glass, he came up with a clever song to remember the dates of key dynasties. Both twins scored over ninety on Monday's test, proving that there is no single 'right' way to learn."
                  }
                ]
              },
              stem: "[超綱延伸] In the sentence 'Leo enjoys studying in a lively café..., while Claire needs complete silence...', what is the function of the word 'while'?",
              options: [
                { label: "A", text: "It shows that two past actions were interrupted by a thunderstorm." },
                { label: "B", text: "It contrasts two opposite habits of the twins, similar to 'whereas'." },
                { label: "C", text: "It explains the reason why Leo likes listening to jazz music." },
                { label: "D", text: "It shortens a past progressive clause with the same subject." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視該句前後語意：Leo 喜歡熱鬧咖啡廳（lively café），Claire 需要完全安靜（complete silence）。",
                  "此處 while 連接兩個對立習慣，意為「然而（whereas）」，不表時間持續。"
                ],
                conceptBasis: "[超綱延伸] while 作為對比連接詞（whereas）與時間連接詞的語用區辨。",
                optionAnalysis: {
                  A: "錯誤：該句為現在簡單式陳述雙胞胎平日習慣，與暴風雨打斷無關。",
                  B: "正確：前後形成 lively café vs. complete silence 的鮮明對比，while 等同 whereas。",
                  C: "錯誤：while 並不表因果理由（reason）。",
                  D: "錯誤：前後主詞不同（Leo 與 Claire），且該句未作分詞簡化（文中簡化的是 while preparing / while listening）。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch2",
          title: "不定詞 (to V)、動名詞 (V-ing) 與虛主詞 It",
          subtitle: "動詞後接 to V / V-ing 分類、stop/remember 語意差異與 It takes/costs/spends",
          examTags: ["不定詞to V", "動名詞V-ing", "兩用動詞語意差", "虛主詞It", "花費動詞辨析", "介系詞後接V-ing"],
          summary:
            "本單元系統整理八上最高頻文法「不定詞（to V）」與「動名詞（V-ing）」作受詞與主詞的用法，精準剖析 enjoy / practice 與 decide / plan 的動詞搭配、stop / remember / forget 接 to V 或 V-ing 的語意分水嶺，以及虛主詞 It 句型與花費四動詞（spend / take / cost / pay）的轉換規則。",
          seniorBridge: {
            title: "高中銜接：非限定動詞（不定詞、動名詞與分詞）完整體系",
            desc: "本單元的不定詞與動名詞分類是高中英文「非限定動詞」與「介系詞 to + V-ing（如 look forward to V-ing）」的核心前導，能有效預防中翻英結構錯誤。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記常見專接 to V 與專接 V-ing 的核心動詞清單，並掌握動名詞與不定詞作主詞（配單數動詞）的規則。",
              quickCheck: "選出正確動詞形式：(1) Ken enjoys ______ (bake) cookies. (2) She decided ______ (join) the science club.",
              keyPoints: [
                {
                  heading: "動詞受詞二分法：專接 to V vs. 專接 V-ing",
                  content:
                    "英文一個簡單句不能同時出現兩個原形動詞當述語，第二個動詞須視第一個動詞性質轉為不定詞（to V）或動名詞（V-ing）。(1) 專接 to V（多含「未來意願、計畫、決定」）：want, plan, decide, hope, need, agree, refuse, promise；(2) 專接 V-ing（多含「享受、持續、完成、避免」）：enjoy, practice, finish, keep, avoid, mind, quit；此外，所有介系詞（in, on, at, about, for, of, without, by）後方一律接 V-ing。",
                  formula: "未來意願動詞 + to V ｜ 經驗習慣動詞 / 介系詞 + V-ing",
                  svgCaption: "專接不定詞與專接動名詞動詞分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="專接to V與專接V-ing動詞分類圖">
  <defs>
    <marker id="jhe8-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙動詞連用：接 to V 還是接 V-ing？</text>
  <rect x="20" y="44" width="212" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">專接不定詞 (to + V)</text>
  <text x="126" y="86" text-anchor="middle" font-size="10" fill="#0c4a6e">語感：尚未發生的意願與計畫</text>
  <text x="34" y="110" font-size="11" fill="#334155">• want / need / hope</text>
  <text x="34" y="130" font-size="11" fill="#334155">• plan / decide / choose</text>
  <text x="34" y="150" font-size="11" fill="#334155">• promise / agree / refuse</text>
  <text x="34" y="174" font-size="10" font-weight="700" fill="#0369a1">例：I plan to visit Tainan.</text>
  <rect x="248" y="44" width="212" height="146" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">專接動名詞 (V-ing)</text>
  <text x="354" y="86" text-anchor="middle" font-size="10" fill="#14532d">語感：正在做、完成或避免的活動</text>
  <text x="262" y="110" font-size="11" fill="#334155">• enjoy / practice / finish</text>
  <text x="262" y="130" font-size="11" fill="#334155">• keep / mind / avoid / quit</text>
  <text x="262" y="150" font-size="11" fill="#334155">• 介系詞 (in/at/for/of/by) 後</text>
  <text x="262" y="174" font-size="10" font-weight="700" fill="#166534">例：She enjoys swimming.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">必考鐵律：good at / thank you for / without 等介系詞後面 100% 接 V-ing！</text>
  </g>
</svg>`
                },
                {
                  heading: "動名詞當主詞與虛主詞 It 句型轉換",
                  content:
                    "當「做某件事」成為句子的主詞時，可用動名詞片語（如 Reading comic books is fun），且不論片語內名詞是否複數，整體視為單一事件，一律搭配「單數動詞」。若用不定詞當主詞（To learn a new language takes patience），英文習慣避免「頭重腳輕」，會用虛主詞 It 代替，將真正主詞 to V 移至句尾：It is + Adj + (for 人) + to V。",
                  formula: "V-ing + 單數 V ｜ It is + Adj + (for + 人) + to V",
                  svgCaption: "頭重腳輕改寫為虛主詞 It 句型結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虛主詞It句型轉換圖解">
  <defs>
    <marker id="jhe8-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">動名詞主詞與虛主詞 It 轉換</text>
  <rect x="24" y="44" width="432" height="56" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="40" y="64" font-size="11" font-weight="700" fill="#0369a1">1. 動名詞當主詞（視為單數事件）</text>
  <text x="40" y="86" font-size="11" fill="#334155"><tspan fill="#0284c7" font-weight="700">Drinking enough water</tspan> <tspan fill="#dc2626" font-weight="700">is</tspan> good for your health.</text>
  <line x1="240" y1="100" x2="240" y2="122" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhe8-u2-m2)"/>
  <rect x="24" y="126" width="432" height="66" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="40" y="146" font-size="11" font-weight="700" fill="#5b21b6">2. 虛主詞 It 取代長主詞（避免頭重腳輕）</text>
  <text x="40" y="166" font-size="11" fill="#334155"><tspan fill="#7c3aed" font-weight="700">It</tspan> is important <tspan fill="#059669" font-weight="700">(for students)</tspan> <tspan fill="#0284c7" font-weight="700">to get enough sleep</tspan>.</text>
  <text x="40" y="184" font-size="10" fill="#6d28d9">（虛主詞 It）　　　　（對象）　　　　（真正主詞 to V）</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：Playing video games <tspan text-decoration="underline">is</tspan> fun（不可因 games 而誤填 are！）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握兩用動詞（stop, remember, forget, try）接 to V 與 V-ing 的語意分歧，以及花費四動詞（spend / take / cost / pay）的主詞與介系詞搭配。",
              quickCheck: "翻譯辨析：I stopped to talk to Sam. 與 I stopped talking to Sam. 意思有什麼不同？",
              keyPoints: [
                {
                  heading: "兩用動詞語意分水嶺：stop / remember / forget",
                  content:
                    "部分動詞可接 to V 亦可接 V-ing，但語意完全不同，是會考最愛考點：(1) stop to V＝停下手邊的事「為了去做」另一件事；stop V-ing＝「停止正在做」的事（戒除）。(2) remember / forget + to V＝記得／忘記「還沒做、應該去做」的事；remember / forget + V-ing＝記得／忘記「曾經做過」的事。核心口訣：to V 指向「未來還沒做」，V-ing 指向「已發生或正在做」。",
                  formula: "stop to V（停下來去做） vs. stop V-ing（停止做某事）",
                  svgCaption: "stop / remember / forget 接 to V 與 V-ing 語意對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩用動詞接to V與V-ing語意對照圖">
  <defs>
    <marker id="jhe8-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">兩用動詞語意大不同：to V vs. V-ing</text>
  <rect x="20" y="42" width="214" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">+ to V（未來／還沒做）</text>
  <text x="32" y="88" font-size="10" font-weight="700" fill="#0c4a6e">stop to rest</text>
  <text x="32" y="104" font-size="10" fill="#334155">停下腳步「為了去休息」</text>
  <text x="32" y="128" font-size="10" font-weight="700" fill="#0c4a6e">remember to lock</text>
  <text x="32" y="144" font-size="10" fill="#334155">記得等一下「要去鎖門」</text>
  <text x="32" y="168" font-size="10" font-weight="700" fill="#0c4a6e">forget to bring</text>
  <text x="32" y="184" font-size="10" fill="#334155">忘記「要帶」（沒帶到）</text>
  <rect x="246" y="42" width="214" height="148" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">+ V-ing（正在做／已做過）</text>
  <text x="258" y="88" font-size="10" font-weight="700" fill="#14532d">stop talking</text>
  <text x="258" y="104" font-size="10" fill="#334155">停止「正在講話」的動作</text>
  <text x="258" y="128" font-size="10" font-weight="700" fill="#14532d">remember locking</text>
  <text x="258" y="144" font-size="10" fill="#334155">記得剛剛「已經鎖過門」</text>
  <text x="258" y="168" font-size="10" font-weight="700" fill="#14532d">forget meeting</text>
  <text x="258" y="184" font-size="10" fill="#334155">忘記曾經「見過某人」</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">記憶秒殺技：to 像箭頭指向「未來要做的事」；V-ing 像錄影帶記錄「已做／正在做的事」</text>
  </g>
</svg>`
                },
                {
                  heading: "花費四大動詞：spend / take / cost / pay 黃金公式",
                  content:
                    "國中會考必考「花費時間與金錢」四動詞轉換，先看「主詞是人還是物（It）」再決定動詞：(1) 人 + spend + 時間/金錢 + (in) V-ing / on N；(2) It / 事物 + take + (人) + 時間 + to V；(3) It / 事物 + cost + (人) + 金錢 + (to V)；(4) 人 + pay + 金錢 + for + 物品。注意 spend 兼花時間與金錢，take 專花時間，cost 與 pay 專花金錢。",
                  formula: "人 spend 時/錢 V-ing ｜ 事/It take 人 時 to V ｜ 事/It cost 人 錢 ｜ 人 pay 錢 for 物",
                  svgCaption: "花費四動詞主詞、受詞與介系詞矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="花費四動詞黃金公式圖解">
  <defs>
    <marker id="jhe8-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">花費四動詞：先看主詞是「人」還是「It / 物」</text>
  <rect x="20" y="42" width="214" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">人 + spend（時／錢）</text>
  <text x="127" y="82" text-anchor="middle" font-size="10" fill="#334155">+ on N / + (in) V-ing</text>
  <text x="127" y="99" text-anchor="middle" font-size="10" fill="#0c4a6e">I spent 2 hours reading.</text>
  <rect x="246" y="42" width="214" height="68" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">It / 事 + take（專花時間）</text>
  <text x="353" y="82" text-anchor="middle" font-size="10" fill="#334155">+ (人) + 時間 + to V</text>
  <text x="353" y="99" text-anchor="middle" font-size="10" fill="#14532d">It took me 10 min to walk.</text>
  <rect x="20" y="122" width="214" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">It / 物 + cost（專花金錢）</text>
  <text x="127" y="162" text-anchor="middle" font-size="10" fill="#334155">+ (人) + 金錢 (+ to V)</text>
  <text x="127" y="179" text-anchor="middle" font-size="10" fill="#78350f">The bike cost me $3,000.</text>
  <rect x="246" y="122" width="214" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">人 + pay（專付金錢）</text>
  <text x="353" y="162" text-anchor="middle" font-size="10" fill="#334155">+ 金錢 + for + 物品</text>
  <text x="353" y="179" text-anchor="middle" font-size="10" fill="#4c1d95">He paid $200 for the bag.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防雷：cost 過去式仍是 cost（非 costed）；人不可當 cost / take 的主詞！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文：It is + Adj + of 人 vs. for 人（人格特質 vs. 事物性質）、介系詞 to + V-ing 片語，以及虛受詞 find/make it + Adj + to V。",
              quickCheck: "[超綱延伸] 判斷填 of 還是 for：(1) It is kind ______ you to help me. (2) It is difficult ______ me to solve this puzzle.",
              keyPoints: [
                {
                  heading: "[超綱延伸] It is + Adj + of 人 vs. for 人與虛受詞 it",
                  content:
                    "虛主詞句型中，介系詞選 for 或 of 取決於形容詞修飾誰：(1) 若形容詞描述「事情的難易或重要性」（easy, hard, important, necessary, dangerous），用 for + 人；(2) 若形容詞評價「人的個性或品格」（kind, nice, polite, wise, foolish, brave, careless），必用 of + 人（如 It was careless of him to leave his wallet on the bus）。此外，高中常見虛受詞句型「S + find / think / make + it + Adj + to V」，如 I find it helpful to take notes。",
                  formula: "It is + 事性Adj + for 人 + to V ｜ It is + 人格Adj + of 人 + to V ｜ find it + Adj + to V",
                  svgCaption: "虛主詞 of / for 判別與虛受詞 it 結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虛主詞of與for辨析及虛受詞圖解">
  <defs>
    <marker id="jhe8-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] of vs. for 與虛受詞 it 句型</text>
  <rect x="20" y="44" width="214" height="84" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">for + 人（描述事情性質）</text>
  <text x="127" y="84" text-anchor="middle" font-size="10" fill="#334155">easy / hard / important / safe</text>
  <text x="127" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">It is easy for her to swim.</text>
  <text x="127" y="120" text-anchor="middle" font-size="10" fill="#475569">（不能說 She is easy）</text>
  <rect x="246" y="44" width="214" height="84" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">of + 人（描述人格特質）</text>
  <text x="353" y="84" text-anchor="middle" font-size="10" fill="#334155">kind / wise / polite / careless</text>
  <text x="353" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">It is kind of you to help.</text>
  <text x="353" y="120" text-anchor="middle" font-size="10" fill="#475569">（可改寫為 You are kind）</text>
  <rect x="20" y="142" width="440" height="50" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">高中高頻虛受詞：S + find / make / think + it + Adj + to V</text>
  <text x="240" y="180" text-anchor="middle" font-size="10" fill="#4c1d95">例：Many students find it useful to review notes before bed.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">秒判法：把「人 + be + Adj」唸出來若合邏輯（You are wise）→ 填 of！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 介系詞 to + V-ing 與「動名詞複合片語」",
                  content:
                    "看到 to 千萬別反射性填原形動詞！在高中與會考拔尖題中，有一群固定片語的 to 是「介系詞」，後面必須接名詞或 V-ing：look forward to V-ing（期待）、be used to V-ing（習慣於，區分於 used to + V 過去常常）、be devoted to V-ing（奉獻於）。此外，have trouble / difficulty / fun + (in) V-ing 以及 be worth + V-ing（值得……）也是極常出現的動名詞片語。",
                  formula: "look forward to / be used to + V-ing ｜ have trouble + V-ing ｜ be worth + V-ing",
                  svgCaption: "介系詞 to + V-ing 與必考動名詞片語總覽圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="介系詞to加V-ing與動名詞片語圖解">
  <defs>
    <marker id="jhe8-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#be185d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 隱藏版「介系詞 to」＋ V-ing 陷阱</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">to 為介系詞 → 必接 V-ing</text>
  <text x="32" y="92" font-size="10" font-weight="700" fill="#831843">• look forward to V-ing</text>
  <text x="42" y="108" font-size="10" fill="#475569">（期待做某事）</text>
  <text x="32" y="132" font-size="10" font-weight="700" fill="#831843">• be used to V-ing</text>
  <text x="42" y="148" font-size="10" fill="#475569">（習慣於做某事）</text>
  <text x="32" y="172" font-size="10" font-weight="700" fill="#831843">• pay attention to V-ing</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">其他高頻 V-ing 句型</text>
  <text x="258" y="92" font-size="10" font-weight="700" fill="#0c4a6e">• have trouble / fun + V-ing</text>
  <text x="268" y="108" font-size="10" fill="#475569">（做某事有困難／很開心）</text>
  <text x="258" y="132" font-size="10" font-weight="700" fill="#0c4a6e">• be busy + V-ing</text>
  <text x="268" y="148" font-size="10" fill="#475569">（忙於做某事）</text>
  <text x="258" y="172" font-size="10" font-weight="700" fill="#0c4a6e">• be worth + V-ing（值得）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">區別：used to + V（過去常常） vs. be used to + V-ing（現在習慣於）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "spend / take / cost / pay 四大花費動詞易錯對照",
              subtitle: "主詞人與物互換時的動詞與後續型態連動",
              headers: ["動詞", "主詞", "花費項目", "後續搭配與例句"],
              rows: [
                ["spend", "人", "時間／金錢", "on N / (in) V-ing — Amy spent NT$500 buying the book."],
                ["take", "It / 事物", "時間", "(人) + 時間 + to V — It took Amy an hour to finish it."],
                ["cost", "It / 事物", "金錢", "(人) + 金錢 (+ to V) — The book cost Amy NT$500."],
                ["pay", "人", "金錢", "金錢 + for + 物品 — Amy paid NT$500 for the book."]
              ],
              tip: "考題若同時挖空「動詞」與「後面動詞形式」，看到 V-ing 立刻鎖定人主詞＋spend；看到 to V 且主詞為 It 則鎖定 take（花時間）或 cost（花金錢）。"
            },
            {
              title: "used to V vs. be used to V-ing vs. be used to V",
              subtitle: "長相幾乎一模一樣的三大 used to 結構排雷",
              headers: ["句型", "中文意義", "主詞與結構例句"],
              rows: [
                ["used to + V", "過去常常……（現在沒有了）", "I used to live in Chiayi."],
                ["be / get used to + N / V-ing", "習慣於……（to 為介系詞）", "I am used to getting up early."],
                ["be used to + V", "被用來做……（被動語態＋目的）", "This app is used to track daily steps."]
              ],
              tip: "先看前面有沒有 be 動詞：沒 be 動詞直接選 used to + V；有 be 動詞再看主詞是「人（習慣於 + V-ing）」還是「物（被用來 + V）」。"
            }
          ],
          questions: [
            {
              id: "jh-jh8-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎文法",
              stem: "Collecting old stamps and postcards ______ my grandfather's favorite hobby for thirty years.",
              options: [
                { label: "A", text: "is" },
                { label: "B", text: "are" },
                { label: "C", text: "were" },
                { label: "D", text: "to be" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識主詞結構：Collecting old stamps and postcards 為單一動名詞片語作主詞（指「收集舊郵票與明信片這件事」）。",
                  "動名詞片語當主詞一律視為單數，搭配單數動詞 is。"
                ],
                conceptBasis: "動名詞片語作主詞視為單數，動詞須用單數形式。",
                optionAnalysis: {
                  A: "正確：單一動名詞片語當主詞，搭配單數動詞 is。",
                  B: "錯誤：不可被片語中的複數名詞 stamps and postcards 誤導而選複數動詞。",
                  C: "錯誤：were 為複數過去式，主詞單複數不合。",
                  D: "錯誤：to be 為不定詞，不能充當句子的主要述語動詞。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創生活習慣閱讀",
              passage: {
                title: "A Simple Habit That Saves Your Eyes",
                meta: "Original Reading | ~180 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Many junior high students spend hours reading textbooks, doing online homework, and watching short videos every evening. Because our eyes stay fixed on nearby screens for so long, they easily become dry and tired. Eye doctors suggest practicing a simple routine called the 20-20-20 rule. Every twenty minutes, stop looking at your screen and look at something at least twenty feet away for twenty seconds. It takes less than half a minute, yet it lets your eye muscles relax completely. Some students complain that they often forget to take breaks once they start playing games. To solve this problem, try setting a gentle timer on your desk or placing a sticky note on the corner of your monitor. Remember to blink often, too, because staring at bright screens reduces blinking by nearly half. Building this small habit costs nothing, and it can protect your eyesight for a lifetime."
                  }
                ]
              },
              stem: "According to the passage, what should students do every twenty minutes under the 20-20-20 rule?",
              options: [
                { label: "A", text: "Close their eyes and sleep for twenty minutes." },
                { label: "B", text: "Stop looking at their screens and look at a distant object for twenty seconds." },
                { label: "C", text: "Turn off all lights in the room and wash their eyes with cold water." },
                { label: "D", text: "Write twenty notes on the corner of their computer monitor." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位原文 20-20-20 rule 的說明句。",
                  "原文指出：Every twenty minutes, stop looking at your screen and look at something at least twenty feet away for twenty seconds。"
                ],
                conceptBasis: "細節閱讀定位與 stop + V-ing（停止看螢幕）語意理解。",
                optionAnalysis: {
                  A: "錯誤：文中是看遠方 20 秒，並非閉眼睡覺 20 分鐘。",
                  B: "正確：a distant object 對應 something at least twenty feet away，與原文完全一致。",
                  C: "錯誤：文中未提及關燈或用冷水洗眼。",
                  D: "錯誤：文中建議貼一張便利貼提醒休息，非寫二十張紙條。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考花費動詞題",
              stem: "It ______ Kevin almost three weeks ______ the wooden birdhouse for his school art project.",
              options: [
                { label: "A", text: "spent; making" },
                { label: "B", text: "cost; to make" },
                { label: "C", text: "took; to make" },
                { label: "D", text: "paid; making" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視主詞與花費項目：主詞為虛主詞 It，花費項目為時間（almost three weeks）。",
                  "套用公式「It + takes/took + 人 + 時間 + to V」，故選 took; to make。"
                ],
                conceptBasis: "虛主詞 It 搭配花費時間動詞 take + to V 的固定句型。",
                optionAnalysis: {
                  A: "錯誤：spend 的主詞須為「人」，不可用虛主詞 It。",
                  B: "錯誤：cost 專指花費「金錢」，不能搭配時間 three weeks。",
                  C: "正確：It took + 人 + 時間 + to V 完全符合文法與語意。",
                  D: "錯誤：pay 的主詞須為「人」且專指付金錢，後搭 for + 物品。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創校園社團閱讀",
              passage: {
                title: "Why Joining a Repair Club Changed My Weekends",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Last semester, I decided to join our school's weekend Repair Club after my favorite desk lamp stopped working. At first, I expected to spend only one Saturday fixing the lamp and then quit. However, I soon realized how exciting it was to open broken gadgets and understand how they work inside. Our club advisor, Mr. Wu, taught us to check loose wires safely before throwing anything away. Last month, a neighbor brought in an old rice cooker that she refused to replace because her mother had given it to her. It took three of us nearly two hours to clean the switch and test the heat plate, and when the little red light finally turned on, everyone cheered. Since then, I have stopped buying cheap plastic items whenever something breaks. Instead, I enjoy bringing classmates' broken umbrellas and headphones back to life. Fixing things is not just about saving money; it is also about learning patience and cutting down waste."
                  }
                ]
              },
              stem: "Why did the neighbor refuse to replace her old rice cooker?",
              options: [
                { label: "A", text: "Because a new rice cooker cost too much money at the local store." },
                { label: "B", text: "Because her mother had given it to her as a gift." },
                { label: "C", text: "Because Mr. Wu asked her to donate it to the school club." },
                { label: "D", text: "Because she wanted to learn how to fix loose wires by herself." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "回原文搜尋 rice cooker 與 refused to replace。",
                  "原文明確寫道：she refused to replace [it] because her mother had given it to her。"
                ],
                conceptBasis: "細節因果定位與 refuse to V 句意解讀。",
                optionAnalysis: {
                  A: "錯誤：文中未提及新電鍋價格過高。",
                  B: "正確：直接對應原文 because her mother had given it to her（具有情感紀念價值）。",
                  C: "錯誤：鄰居是拿來請社團修理，並非捐贈給社團。",
                  D: "錯誤：是作者與三位社員花兩小時修好的，並非鄰居想自己學修電線。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Dual Texts: Should Students Get Paid for Good Grades?",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (Parent's View)",
                    body: "Some families find it effective to offer small cash rewards when children improve their test scores. Supporters argue that adults receive bonuses for meeting work goals, so rewarding students teaches them that steady effort pays off. For teens who have trouble staying motivated in tough subjects like math, a modest prize can encourage them to stop putting off homework and start reviewing earlier."
                  },
                  {
                    label: "Text B (Educator's View)",
                    body: "Although cash rewards may lift scores briefly, psychologists warn that they often harm long-term curiosity. Once students get used to studying only for money, they may quit trying the moment the payments stop. It is wiser of parents to praise specific strategies—such as taking neat notes or asking thoughtful questions—than to attach a price tag to every exam. Learning is worth pursuing for its own joy."
                  }
                ]
              },
              stem: "[超綱延伸] What is the main concern raised in Text B about paying students for good grades?",
              options: [
                { label: "A", text: "Parents might spend too much time checking their children's math homework." },
                { label: "B", text: "Students might lose motivation to learn once the financial rewards disappear." },
                { label: "C", text: "Cash rewards never improve test scores even in the short term." },
                { label: "D", text: "Teachers will stop praising students who ask thoughtful questions in class." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "聚焦 Text B 的核心反對論點：psychologists warn that they often harm long-term curiosity. Once students get used to studying only for money, they may quit trying the moment the payments stop。",
                  "歸納出核心擔憂：一旦金錢獎勵停止，學生便可能失去學習動機。"
                ],
                conceptBasis: "[超綱延伸] 雙文本立場對比，及 get used to + V-ing、find it + Adj + to V、be worth + V-ing 之綜合理解。",
                optionAnalysis: {
                  A: "錯誤：Text B 並未討論家長批改作業的時間成本。",
                  B: "正確：精準概括 quit trying the moment the payments stop 的核心顧慮。",
                  C: "錯誤：Text B 開頭承認 cash rewards may lift scores briefly（短期可能有效）。",
                  D: "錯誤：文中是建議家長稱讚學習策略，並未說老師會停止稱讚學生。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接語法閱讀",
              passage: {
                title: "Postcard from the Coastal Science Camp",
                meta: "Original Reading | ~170 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Dear Class 805,\nWe just finished day two of our coastal science camp in Keelung, and everyone is having a blast! Yesterday afternoon, sudden rain poured down while we were studying tide pools near the rocks. Luckily, our team leader Mia had packed six folding umbrellas in her bag. Our teacher said it was very thoughtful of Mia to prepare extra umbrellas for everyone, and nobody caught a cold. Tonight we are busy sorting shell photos and practicing our short group presentation. At first, I had trouble speaking in front of a microphone, but now I am getting used to sharing ideas clearly. All of us look forward to working with Mia again on the spring field trip. See you back at school on Monday!\n— Warmly, Eric"
                  }
                ]
              },
              stem: "[超綱延伸] Based on the grammar used in Eric's postcard, which pair correctly completes: 'It was very thoughtful ______ Mia to bring extra umbrellas, and all of us look forward to ______ with her again'?",
              options: [
                { label: "A", text: "for; work" },
                { label: "B", text: "of; working" },
                { label: "C", text: "of; work" },
                { label: "D", text: "for; working" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "第一空：thoughtful（體貼的）描述 Mia 的人格特質（可說 Mia is thoughtful），故虛主詞句型須填 of。",
                  "第二空：look forward to 的 to 為介系詞，後方必接動名詞 working。"
                ],
                conceptBasis: "[超綱延伸] It is + 人格形容詞 + of 人 + to V 與介系詞片語 look forward to + V-ing。",
                optionAnalysis: {
                  A: "錯誤：thoughtful 評價人格應用 of，且 look forward to 後須接 V-ing。",
                  B: "正確：of 配人格形容詞 thoughtful，working 配介系詞片語 look forward to。",
                  C: "錯誤：第二空誤將介系詞 to 當作不定詞而填原形 work。",
                  D: "錯誤：第一空誤填 for，for 用於描述事情難易或重要性（如 easy, important）。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch3",
          title: "未來式（will vs. be going to）與授與／連綴動詞",
          subtitle: "未來計畫與臨場決定、雙賓語介系詞 to/for/of 轉換與感官連綴動詞",
          examTags: ["will與be going to", "授與動詞雙賓轉換", "連綴動詞加形容詞", "look like與名詞", "未來時間副詞", "雙賓代名詞限制"],
          summary:
            "本單元整合八上三大句型核心：(1) 未來式 will 與 be going to 的語氣與語境差異；(2) 授與動詞（give, send, buy, make, ask）雙賓語「人＋物」轉換為「物＋介系詞＋人」的規則與代名詞限制；(3) 五官連綴動詞（look, sound, smell, taste, feel）接形容詞或 like + 名詞的精準用法。",
          seniorBridge: {
            title: "高中銜接：五大基本句型（句型二與句型四）與未來完成式",
            desc: "連綴動詞（S+V+SC）與授與動詞（S+V+IO+DO）正是高中英文五大基本句型的核心骨幹；未來式亦延伸至高中「未來進行式」與「未來完成式（will have + p.p.）」。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握未來式兩種基本句型（will + V / be going to + V）及授與動詞「S + V + 人 + 物」的雙賓語結構。",
              quickCheck: "將句子「Mom bought me a new backpack.」改寫為「物在人前」的介系詞句型。",
              keyPoints: [
                {
                  heading: "未來式雙軌：will + V vs. be going to + V",
                  content:
                    "表達未來動作或狀態有兩種核心寫法：(1) will + 原形動詞（縮寫 'll，否定 won't），常用於「說話當下臨時決定」（如 The phone is ringing. I'll get it）、承諾（I'll help you）或主觀預測；(2) am/is/are going to + 原形動詞，常用於「事先已計畫好的安排」（We are going to visit Hualien next weekend）或「眼前已有明顯徵兆的預測」（Look at the dark clouds. It is going to rain）。",
                  formula: "S + will (not) + V ｜ S + am/is/are (not) going to + V",
                  svgCaption: "will 與 be going to 使用語境對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="will與be going to對照圖">
  <defs>
    <marker id="jhe8-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">未來式雙軌：will + V vs. be going to + V</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">will + 原形 V</text>
  <text x="34" y="92" font-size="11" fill="#334155">• 當下臨時決定 / 幫忙承諾</text>
  <text x="34" y="114" font-size="11" fill="#334155">• 主觀推測 (I think / maybe)</text>
  <text x="34" y="136" font-size="11" fill="#334155">• 否定縮寫：won't + V</text>
  <text x="34" y="164" font-size="10" font-weight="700" fill="#0c4a6e">It's cold. I'll close the window.</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">be going to + 原形 V</text>
  <text x="260" y="92" font-size="11" fill="#334155">• 事先已決定好的計畫</text>
  <text x="260" y="114" font-size="11" fill="#334155">• 眼前有徵兆的預測</text>
  <text x="260" y="136" font-size="11" fill="#334155">• 依主詞配 am / is / are</text>
  <text x="260" y="164" font-size="10" font-weight="700" fill="#14532d">Look at the clouds! It's going to rain.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">注意：There will be... / There is going to be... 表「將會有」，禁寫 There will have！</text>
  </g>
</svg>`
                },
                {
                  heading: "授與動詞雙賓語轉換（to / for / of）",
                  content:
                    "授與動詞表示「把某物給某人」，基本語序為「S + V + 人 (IO) + 物 (DO)」。若將「物」移到「人」前面，中間必補介系詞：(1) 配 to（強調傳遞方向）：give, send, show, write, lend, teach, pass, tell；(2) 配 for（強調為某人製作或購買）：buy, make, cook, get, find；(3) 配 of：ask（ask a question of someone）。特別注意：當「物」是代名詞（it / them）時，強制採「物＋介系詞＋人」（如 Give it to me，不可寫 Give me it）。",
                  formula: "V + 人 + 物 ＝ V + 物 + to / for / of + 人（物為 it/them 時必放前面）",
                  svgCaption: "授與動詞雙賓轉換與介系詞分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="授與動詞雙賓語轉換圖">
  <defs>
    <marker id="jhe8-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">授與動詞：V + 人 + 物  ⇄  V + 物 + 介系詞 + 人</text>
  <rect x="20" y="44" width="136" height="104" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">搭配 to（傳遞）</text>
  <text x="88" y="86" text-anchor="middle" font-size="10" fill="#334155">give / send / show</text>
  <text x="88" y="104" text-anchor="middle" font-size="10" fill="#334155">write / lend / teach</text>
  <text x="88" y="122" text-anchor="middle" font-size="10" fill="#334155">pass / tell / bring</text>
  <text x="88" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">give a pen to me</text>
  <rect x="172" y="44" width="136" height="104" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">搭配 for（代勞）</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" fill="#334155">buy / make / cook</text>
  <text x="240" y="104" text-anchor="middle" font-size="10" fill="#334155">get / find / choose</text>
  <text x="240" y="122" text-anchor="middle" font-size="10" fill="#334155">build / order</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">buy a gift for her</text>
  <rect x="324" y="44" width="136" height="104" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="392" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">搭配 of（詢問）</text>
  <text x="392" y="88" text-anchor="middle" font-size="10" fill="#334155">ask</text>
  <text x="392" y="112" text-anchor="middle" font-size="10" fill="#334155">ask a favor of him</text>
  <text x="392" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">ask a question of me</text>
  <rect x="20" y="160" width="440" height="32" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="180" text-anchor="middle" font-size="11" fill="#0f172a">代名詞強制規則：Please pass <tspan fill="#059669" font-weight="700">it to me</tspan>.（❌ 禁寫 pass me it）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">常考陷阱：bring（帶來）常配 to；buy（買）與 make（做）一律配 for！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精熟五官連綴動詞（look, sound, smell, taste, feel）與狀態變化連綴動詞（become, get, turn）後接形容詞或 like + 名詞的結構。",
              quickCheck: "比較兩句並判斷詞性：(1) The soup smells delicious. (2) The soup smells like fresh ginger.",
              keyPoints: [
                {
                  heading: "五官連綴動詞：+ 形容詞 vs. + like + 名詞",
                  content:
                    "連綴動詞（Linking Verbs）如同「等號」，連接主詞與描述主詞狀態的補語。五官連綴動詞包含 look（看起來）、sound（聽起來）、smell（聞起來）、taste（嚐起來）、feel（摸／感覺起來）。(1) 後方直接接「形容詞」（絕不接副詞 -ly）：That plan sounds great! (2) 若後方要接「名詞」，必須加上介系詞 like：Your voice sounds like your sister's / The cloud looks like a rabbit。",
                  formula: "S + look/sound/smell/taste/feel + Adj ｜ S + 連綴動詞 + like + N",
                  svgCaption: "五官連綴動詞接形容詞與 like 名詞雙軌圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五官連綴動詞結構圖解">
  <defs>
    <marker id="jhe8-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">五官連綴動詞（＝ 主詞狀態等號）</text>
  <rect x="20" y="76" width="136" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="88" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">五官連綴動詞</text>
  <text x="88" y="116" text-anchor="middle" font-size="10" fill="#78350f">look / sound</text>
  <text x="88" y="132" text-anchor="middle" font-size="10" fill="#78350f">smell / taste / feel</text>
  <text x="88" y="150" text-anchor="middle" font-size="10" fill="#b45309">（不用進行式）</text>
  <line x1="156" y1="100" x2="210" y2="76" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jhe8-u3-m3)"/>
  <line x1="156" y1="136" x2="210" y2="156" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jhe8-u3-m3)"/>
  <rect x="216" y="46" width="244" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="338" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">軌 1：直接 ＋ 形容詞 (Adj)</text>
  <text x="338" y="88" text-anchor="middle" font-size="10" fill="#14532d">The cake tastes sweet.（❌ sweetly）</text>
  <text x="338" y="103" text-anchor="middle" font-size="10" fill="#15803d">She looks tired today.</text>
  <rect x="216" y="124" width="244" height="64" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="338" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">軌 2：＋ like ＋ 名詞 (N)</text>
  <text x="338" y="166" text-anchor="middle" font-size="10" fill="#0c4a6e">It sounds like a great idea.</text>
  <text x="338" y="181" text-anchor="middle" font-size="10" fill="#0369a1">This silk feels like water.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">問句配對：How does it taste?（答形容詞）｜ What does it taste like?（答 like + 名詞）</text>
  </g>
</svg>`
                },
                {
                  heading: "狀態變化連綴動詞與未來式時間副詞配合",
                  content:
                    "除了五官連綴動詞外，become、get、turn、grow 也常作連綴動詞表示「變得……」，後方接形容詞（如 The leaves will turn yellow in autumn / It is getting darker）。搭配未來式時，常出現 tomorrow、next week、in two days（兩天後）、soon 等未來時間副詞。特別留意「in + 一段時間」在未來式中表「……之後」，問句以 How soon 開頭。",
                  formula: "become / get / turn + Adj ｜ How soon...? → In + 一段時間（將來……之後）",
                  svgCaption: "狀態變化連綴動詞與未來時間副詞 in 搭配圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="狀態變化連綴動詞與未來時間副詞圖解">
  <defs>
    <marker id="jhe8-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">狀態變化連綴動詞 ＋ 未來時間提示</text>
  <rect x="20" y="44" width="440" height="68" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#0369a1">1. 狀態變化（表「變得……」，後接 Adj）</text>
  <text x="36" y="84" font-size="10" fill="#334155">• get + Adj（日常最廣）：The weather will get cooler tonight.</text>
  <text x="36" y="102" font-size="10" fill="#334155">• turn + 顏色 / 狀態：Her face turned red. / The milk turned sour.</text>
  <rect x="20" y="124" width="440" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="36" y="144" font-size="12" font-weight="700" fill="#92400e">2. 未來式必考問答：How soon ⇄ in + 一段時間</text>
  <text x="36" y="164" font-size="10" fill="#78350f">Q: How soon will the ferry arrive?（渡輪多久後會到？）</text>
  <text x="36" y="182" font-size="10" font-weight="700" fill="#92400e">A: It will arrive in fifteen minutes.（十五分鐘後會到，非 after！）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">對照記憶：How long 問「持續多久」(for 15 min)｜How soon 問「多久後」(in 15 min)</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文：來去動詞（come, go, leave, arrive）用現在進行式表近期未來、未來完成式（will have + p.p.）初探，以及動作動詞 vs. 連綴動詞雙重詞性辨析。",
              quickCheck: "[超綱延伸] 判斷兩句劃線詞應用形容詞或副詞：(1) The chef tasted the soup ______ (careful). (2) The soup tasted ______ (wonderful).",
              keyPoints: [
                {
                  heading: "[超綱延伸] 同形異性：動作動詞 (+ Adv) vs. 連綴動詞 (+ Adj)",
                  content:
                    "look、smell、taste、feel 同時可以是「動作動詞」與「連綴動詞」，這是高中與會考拔尖最愛的詞性陷阱：(1) 作「連綴動詞」表狀態（聞起來、嚐起來、看起來）時，後接「形容詞」（The soup tastes salty）；(2) 作「一般動作動詞」表人主動執行動作（仔細看、聞一聞、品嚐）時，須用「副詞」修飾該動作（The chef tasted the soup carefully / She looked at me angrily）。",
                  formula: "連綴動詞（表狀態）+ Adj ｜ 動作動詞（表主動動作）+ Adv",
                  svgCaption: "感官詞彙動作動詞與連綴動詞雙重用法對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動作動詞與連綴動詞雙重詞性對照圖">
  <defs>
    <marker id="jhe8-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] look / taste / smell 的雙重身分</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">連綴動詞 → 接 Adj</text>
  <text x="127" y="86" text-anchor="middle" font-size="10" fill="#14532d">（主詞的狀態，可替換為 be）</text>
  <text x="32" y="112" font-size="10" fill="#334155">• She looks <tspan fill="#166534" font-weight="700">angry</tspan>.</text>
  <text x="32" y="130" font-size="10" fill="#475569">  （她看起來生氣＝She is angry）</text>
  <text x="32" y="156" font-size="10" fill="#334155">• The tea tastes <tspan fill="#166534" font-weight="700">bitter</tspan>.</text>
  <text x="32" y="174" font-size="10" fill="#475569">  （茶嚐起來苦＝The tea is bitter）</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">動作動詞 → 接 Adv</text>
  <text x="353" y="86" text-anchor="middle" font-size="10" fill="#7f1d1d">（人主動做動作，常有受詞）</text>
  <text x="258" y="112" font-size="10" fill="#334155">• She looked at him <tspan fill="#dc2626" font-weight="700">angrily</tspan>.</text>
  <text x="258" y="130" font-size="10" fill="#475569">  （她生氣地「盯著」他看）</text>
  <text x="258" y="156" font-size="10" fill="#334155">• He tasted it <tspan fill="#dc2626" font-weight="700">carefully</tspan>.</text>
  <text x="258" y="174" font-size="10" fill="#475569">  （他仔細地「品嚐」它）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">檢驗公式：把動詞換成 is/was 若句意通順 → 連綴動詞 (+ Adj)；不通 → 動作動詞 (+ Adv)！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 進行式表確定未來與未來完成式初探",
                  content:
                    "高中與進階閱讀中，表達未來不只用 will / be going to：(1) 來去動詞（leave, arrive, come, go, fly）與已排定行程常直接用「現在進行式」表近期確定的未來（如 The train is leaving in ten minutes / We are flying to Tokyo tomorrow）；(2) 「未來完成式（will have + p.p.）」搭配「by + 未來時間點」，表示在未來某刻之前「就將已經完成」某事（如 By next June, she will have finished junior high）。",
                  formula: "am/is/are + V-ing（近期確定行程） ｜ by + 未來時間, S + will have + p.p.",
                  svgCaption: "進階未來表達：現在進行式表未來與未來完成式時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在進行式表未來與未來完成式時間軸">
  <defs>
    <marker id="jhe8-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 未來表達的兩大進階形式</text>
  <rect x="20" y="44" width="440" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#0369a1">1. 現在進行式表「已排定之近期未來」</text>
  <text x="36" y="84" font-size="11" fill="#334155">Our flight <tspan fill="#0284c7" font-weight="700">is leaving</tspan> for Osaka at 7:00 tomorrow morning.</text>
  <text x="36" y="101" font-size="10" fill="#0c4a6e">（機票與時刻表皆已敲定，比 will 更具確定感）</text>
  <rect x="20" y="122" width="440" height="70" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="36" y="142" font-size="12" font-weight="700" fill="#5b21b6">2. 未來完成式（by + 未來時間點 ＋ will have + p.p.）</text>
  <text x="36" y="162" font-size="11" fill="#334155"><tspan fill="#7c3aed" font-weight="700">By 9:00 tonight</tspan>, I <tspan fill="#7c3aed" font-weight="700">will have finished</tspan> all my math exercises.</text>
  <text x="36" y="180" font-size="10" fill="#4c1d95">（強調在今晚九點「之前」就已經完工）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">高中銜接提示：看到「by + 未來時間點（by next Friday / by 2030）」優先聯想未來完成式！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "There will be vs. There will have 經典中式英文陷阱",
              subtitle: "「將會有」的正確英文表達方式",
              headers: ["中文句意", "錯誤寫法（中式直譯）", "正確英文句型"],
              rows: [
                ["明天將會有場音樂會", "There will have a concert tomorrow.", "There will be a concert tomorrow."],
                ["下週將會有兩場考試", "There are going to have two tests.", "There are going to be two tests."],
                ["我們將會有場會議", "We will be a meeting.", "We will have a meeting."]
              ],
              tip: "There be 句型的核心動詞永遠是 be，加了助動詞 will 或 be going to 後必須保留原形 be；只有當主詞是人或團體（We / Our school）時才用 will have。"
            },
            {
              title: "授與動詞介系詞 to 與 for 易混清冊",
              subtitle: "依動作語感區分「方向傳遞 (to)」與「代勞製作 (for)」",
              headers: ["介系詞", "常見授與動詞", "正確例句"],
              rows: [
                ["to（傳給某人）", "give, send, show, write, lend, pass, teach, bring", "Please send the photo to me."],
                ["for（為某人做／買）", "buy, make, cook, get, find, choose, order", "Dad made a wooden chair for me."],
                ["of（向某人詢問）", "ask", "May I ask a small favor of you?"]
              ],
              tip: "記憶捷徑：若受詞沒收到東西，原本那東西還存在（如買禮物、做蛋糕 → for）；若動作本身就是把東西交到對方手上（給、寄、借、遞 → to）。"
            }
          ],
          questions: [
            {
              id: "jh-jh8-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎文法",
              stem: "There ______ a lantern festival in our town square next Saturday evening.",
              options: [
                { label: "A", text: "will have" },
                { label: "B", text: "will be" },
                { label: "C", text: "is going to have" },
                { label: "D", text: "are going to be" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識句型與時間：There... 搭配 next Saturday evening 表「將會有」，主詞為單數 a lantern festival。",
                  "There be 句型的未來式須為 There will be 或 There is going to be，絕不可用 have。"
                ],
                conceptBasis: "There will be / There is going to be 未來存在句型。",
                optionAnalysis: {
                  A: "錯誤：There be 句型不可與 have 混用。",
                  B: "正確：There will be 適用單複數名詞，精準表達「將會有」。",
                  C: "錯誤：同樣誤用 have 取代 be。",
                  D: "錯誤：主詞 a lantern festival 為單數，be 動詞不可用複數 are。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創活動海報閱讀",
              passage: {
                title: "Sunnybrook Youth Bakery: Weekend Tasting Event",
                meta: "Original Reading | ~180 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Are you going to stay home this Sunday afternoon? Come visit Sunnybrook Youth Bakery instead! Starting at 2:00 p.m., our teenage bakers will offer free samples of three brand-new treats. First, try our honey-lemon roll—it smells fresh and tastes lightly sweet, not heavy at all. Second, our crispy cheese bread feels warm straight from the oven and looks like a little golden crown. Finally, our iced oolong milk tea sounds like a classic drink, but we add a hint of roasted brown sugar to make it extra smooth. If you bring a reusable cup, we will give a free cinnamon cookie to you! In addition, Chef Lin is going to teach a thirty-minute cookie-decorating mini-class at 3:30 p.m. All money from Sunday's sales will go toward buying picture books for rural elementary schools. Bring your friends and family—it is going to be a delicious afternoon for a great cause!"
                  }
                ]
              },
              stem: "How can a visitor get a free cinnamon cookie at the event?",
              options: [
                { label: "A", text: "By arriving at the bakery before 2:00 p.m." },
                { label: "B", text: "By joining Chef Lin's mini-class at 3:30 p.m." },
                { label: "C", text: "By bringing their own reusable cup." },
                { label: "D", text: "By donating picture books to rural schools." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依題幹 free cinnamon cookie 回海報內文掃讀。",
                  "原文說明：If you bring a reusable cup, we will give a free cinnamon cookie to you!"
                ],
                conceptBasis: "活動海報細節定位與授與動詞 give... to you 語意理解。",
                optionAnalysis: {
                  A: "錯誤：2:00 p.m. 是活動開始時間，並非領取免費餅乾的條件。",
                  B: "錯誤：3:30 p.m. 是林主廚的餅乾裝飾小教室，未提及參加即贈肉桂餅乾。",
                  C: "正確：與原文 If you bring a reusable cup 完全相符。",
                  D: "錯誤：主辦方會將當天營業額拿去買繪本捐給偏鄉小學，非要求訪客自帶繪本。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟文法",
              stem: "That handmade strawberry jam tastes ______, and my aunt promised to make two jars ______ my family next week.",
              options: [
                { label: "A", text: "wonderfully; to" },
                { label: "B", text: "wonderful; for" },
                { label: "C", text: "like wonderful; for" },
                { label: "D", text: "wonderfully; for" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "第一空：tastes 為五官連綴動詞，後方直接接形容詞 wonderful（不可加 like 或用副詞 wonderfully）。",
                  "第二空：授與動詞 make（製作）屬代勞類，將物（two jars）置於人（my family）之前須搭配介系詞 for。"
                ],
                conceptBasis: "連綴動詞接形容詞與授與動詞 make + 物 + for + 人。",
                optionAnalysis: {
                  A: "錯誤：tastes 後應接形容詞 wonderful，且 make 搭配介系詞 for 而非 to。",
                  B: "正確：wonderful 為形容詞補語，make... for... 表「為家人製作」。",
                  C: "錯誤：like 後須接名詞，不可直接接形容詞 wonderful。",
                  D: "錯誤：第一空誤填副詞 wonderfully。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創家庭對話閱讀",
              passage: {
                title: "Planning Grandpa's Seventieth Birthday Surprise",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Next Friday is Grandpa's seventieth birthday, and our whole family is secretly preparing a dinner party for him. Yesterday evening, Mom and I sat down to divide the tasks. 'Dad is going to order a roasted duck from Grandpa's favorite restaurant,' Mom said. 'What about the cake?' I asked. 'Your cousin Hana is going to bake a taro sponge cake for him. You know Grandpa thinks store-bought cakes taste too sweet, so Hana will use less sugar.' I offered to design a photo album and send invitations to all of Grandpa's old hiking friends. Mom smiled and said, 'That sounds like a touching gift! Just remember not to leave the album on the dining table, or Grandpa will spot it right away.' Later, my little brother Leo walked in holding a bright yellow scarf. 'I bought it for Grandpa with my allowance,' he whispered proudly. The scarf felt super soft, and we all agreed Grandpa would love it. In five days, everything will be ready for the big surprise."
                  }
                ]
              },
              stem: "Why is Hana going to bake the birthday cake herself instead of buying one?",
              options: [
                { label: "A", text: "Because the local bakery will be closed next Friday." },
                { label: "B", text: "Because Grandpa finds cakes from stores too sweet." },
                { label: "C", text: "Because Hana wants to save money to buy a yellow scarf." },
                { label: "D", text: "Because Grandpa asked her to teach him how to bake." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位原文 Hana 與 cake 相關段落。",
                  "媽媽說明：You know Grandpa thinks store-bought cakes taste too sweet, so Hana will use less sugar。"
                ],
                conceptBasis: "因果細節閱讀與連綴動詞 taste + Adj（taste too sweet）理解。",
                optionAnalysis: {
                  A: "錯誤：文中未提及麵包店公休。",
                  B: "正確：store-bought cakes 對應 cakes from stores，因爺爺覺得市售蛋糕太甜，故由 Hana 減糖自製。",
                  C: "錯誤：買黃色圍巾的是弟弟 Leo，與 Hana 無關。",
                  D: "錯誤：這是秘密驚喜派對，爺爺並不知情。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Dual Texts: Inside a Sensory Food Lab",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (Lab Tour Guide)",
                    body: "Welcome to the Sensory Food Lab! This afternoon, our researchers are testing a new plant-based cheese. Notice how carefully Dr. Lin smells each sample before recording her notes. To most visitors, the sample smells mild and feels remarkably smooth, almost like real cream cheese. By the end of this year, our team will have tested more than two hundred natural recipes to create a dairy-free product that tastes genuinely rich."
                  },
                  {
                    label: "Text B (Student Visitor's Reflection)",
                    body: "During our science field trip, I thought food scientists only worked with test tubes. Watching Dr. Lin work changed my mind completely! She looked closely at the texture under a bright lamp and tasted every batch slowly to check for any bitter aftertaste. When she gave a tiny spoonful to us, it tasted unexpectedly delicious. I'm going to read more about food chemistry when I get home."
                  }
                ]
              },
              stem: "[超綱延伸] According to Text A, what will the research team have achieved by the end of this year?",
              options: [
                { label: "A", text: "They will have opened two hundred vegan cheese shops across the city." },
                { label: "B", text: "They will have tested over two hundred natural recipes for dairy-free cheese." },
                { label: "C", text: "They will have invited two hundred junior high students to visit the lab." },
                { label: "D", text: "They will have replaced all cream cheese in local supermarkets." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位 Text A 最後一句未來完成式：By the end of this year, our team will have tested more than two hundred natural recipes...。",
                  "對應選項 B 的 over two hundred natural recipes。"
                ],
                conceptBasis: "[超綱延伸] 未來完成式（by + 未來時間, will have + p.p.）的閱讀時間資訊擷取。",
                optionAnalysis: {
                  A: "錯誤：兩百個指的是天然食譜（recipes），非開設店面數。",
                  B: "正確：over 等同 more than，與原文完全一致。",
                  C: "錯誤：文中未提及邀請兩百位國中生。",
                  D: "錯誤：文中並未宣稱年底前將全面取代超市起司。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接語法閱讀",
              passage: {
                title: "A Careful Judge at the Tea Contest",
                meta: "Original Reading | ~175 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Every spring, tea farmers from Nantou gather in a quiet hall for the annual oolong tea contest. Long tables are lined with white porcelain cups, and the judges never know which farmer grew which batch. Senior judge Mr. Tsai walks down the row, lifts each spoon, and smells the wet tea leaves deeply. Next, he sips a small amount and holds it in his mouth for three seconds. A top-grade oolong smells fragrant like orchid blossoms and tastes clean and sweet without any harsh dryness. Although Mr. Tsai looks serious while scoring, he smiles warmly once the winners are announced. 'Judging tea is both science and art,' he says. 'Tomorrow we are presenting the gold medals to the best growers, and their families will be proud of a whole year's hard work.'"
                  }
                ]
              },
              stem: "[超綱延伸] In the passage, why does the writer use the adverb 'deeply' in 'smells the wet tea leaves deeply' but the adjective 'fragrant' in 'smells fragrant'?",
              options: [
                { label: "A", text: "Because 'deeply' describes an active action by Mr. Tsai, while 'fragrant' describes the state of the tea." },
                { label: "B", text: "Because 'smell' can never be followed by an adjective when the subject is a person." },
                { label: "C", text: "Because 'fragrant' is an irregular adverb that does not take an '-ly' ending." },
                { label: "D", text: "Because 'smells the wet tea leaves' is in the future tense." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分析第一句：Mr. Tsai smells the wet tea leaves deeply — 主詞為人且有受詞 tea leaves，smells 為「動作動詞」（主動聞），須用副詞 deeply 修飾動作。",
                  "分析第二句：A top-grade oolong smells fragrant — 主詞為茶且無受詞，smells 為「連綴動詞」（聞起來……），須用形容詞 fragrant 作主詞補語。"
                ],
                conceptBasis: "[超綱延伸] smell 作為動作動詞（+ 副詞）與連綴動詞（+ 形容詞）之句法辨析。",
                optionAnalysis: {
                  A: "正確：精準區分動作動詞（Mr. Tsai 主動聞 → 配副詞）與連綴動詞（茶聞起來 → 配形容詞）。",
                  B: "錯誤：人作主詞也可接連綴動詞 smell + Adj（如 You smell great after a shower）。",
                  C: "錯誤：fragrant 是標準形容詞，並非不規則副詞。",
                  D: "錯誤：smells 為現在簡單式，與未來式無關。"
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
      bookTitle: "國中英文八下：比較級最高級、感官使役動詞與從屬連接詞",
      units: [
        /* ==================== Unit 4: jh8-2-u1 (Ch4) ==================== */
        {
          id: "jh8-2-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch4",
          title: "形容詞與副詞的比較級、最高級與原級比較",
          subtitle: "-er/more 與 -est/most 變化、as...as 原級比較與商品規格表閱讀",
          examTags: ["比較級-er與more", "最高級-est與most", "as...as原級比較", "修飾比較級副詞", "不規則變化", "商品規格表閱讀"],
          summary:
            "本單元涵蓋八下最重要且會考圖表題必出的「比較級、最高級與原級比較」。學習短／長音節與不規則變化（good/bad/many/little/far）、比較級修飾語（much / far / a lot / even）、最高級搭配範圍（in + 地方 / of + 複數群體），並訓練快速解讀英文商品規格表、價格評比表與旅遊行程比較圖表。",
          seniorBridge: {
            title: "高中銜接：越來越……（the + 比較級, the + 比較級）與倍數比較句型",
            desc: "本單元進階篇直接導入高中高頻句型「The more..., the more...」、倍數比較（twice as large as）與最高級的比較級改寫（than any other + 單數名詞），無縫接軌高一閱讀與翻譯。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練形容詞與副詞的規則／不規則比較級與最高級拼字變化，以及原級比較 as...as 的基本句型。",
              quickCheck: "寫出下列詞彙的比較級與最高級：heavy, careful, good, bad, fast。",
              keyPoints: [
                {
                  heading: "比較級與最高級拼字變化及五大不規則詞",
                  content:
                    "形容詞與副詞的三級變化依音節長度區分：(1) 單音節直接加 -er / -est（tall → taller → tallest；字尾 e 加 -r/-st；短母音＋單子音雙寫字尾：big → bigger → biggest）；(2) 子音 + y 結尾去 y 改 -ier / -iest（happy → happier → happiest）；(3) 多音節與 -ly 副詞前面加 more / most（expensive → more expensive → most expensive；slowly → more slowly）。五大必背不規則：good/well → better → best；bad/badly → worse → worst；many/much → more → most；little → less → least；far → farther/further → farthest/furthest。",
                  formula: "短字：-er / -est ｜ 長字與 -ly 副詞：more / most ｜ 嚴禁 more + -er 雙重比較！",
                  svgCaption: "比較級與最高級拼字變化與不規則速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較級與最高級變化速查圖">
  <defs>
    <marker id="jhe8-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">比較級 (-er / more) 與最高級 (-est / most)</text>
  <rect x="20" y="44" width="136" height="90" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">單音節 / -y 字尾</text>
  <text x="88" y="84" text-anchor="middle" font-size="10" fill="#334155">fast → faster → fastest</text>
  <text x="88" y="102" text-anchor="middle" font-size="10" fill="#334155">big → bigger → biggest</text>
  <text x="88" y="120" text-anchor="middle" font-size="10" fill="#334155">easy → easier → easiest</text>
  <rect x="172" y="44" width="136" height="90" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">多音節 / -ly 副詞</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#334155">useful → more useful</text>
  <text x="240" y="102" text-anchor="middle" font-size="10" fill="#334155">→ most useful</text>
  <text x="240" y="120" text-anchor="middle" font-size="10" fill="#334155">quickly → more quickly</text>
  <rect x="324" y="44" width="136" height="90" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="392" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">五大不規則必背</text>
  <text x="392" y="84" text-anchor="middle" font-size="10" fill="#334155">good/well → better/best</text>
  <text x="392" y="102" text-anchor="middle" font-size="10" fill="#334155">bad/badly → worse/worst</text>
  <text x="392" y="120" text-anchor="middle" font-size="10" fill="#334155">little → less → least</text>
  <rect x="20" y="148" width="440" height="44" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">原級比較：A + V + as + 原級 Adj/Adv + as + B（與……一樣……）</text>
  <text x="240" y="184" text-anchor="middle" font-size="10" fill="#475569">否定：not as / so + 原級 + as（不如……）｜例：This bag is not as heavy as that one.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">絕對禁區：不可寫 more faster 或 most happiest；as...as 中間必放原級！</text>
  </g>
</svg>`
                },
                {
                  heading: "兩者比較（than）vs. 三者以上最高級（the + 最高級）",
                  content:
                    "解題時務必先數清楚「比較的對象有幾個」：(1) 兩者相比用「比較級 + than」（注意：出現 of the two 特指兩者中較……的那一個時，須加 the，寫作 the + 比較級 + of the two，如 Mia is the taller of the two sisters）；(2) 三者或三者以上相比用「(the) + 最高級」，後方常搭配範圍片語：in + 單數地點／團體（in our class / in Taiwan）或 of + 複數對象／all（of the three / of all the students）。",
                  formula: "兩者：比較級 + than（特指：the 比較級 of the two）｜ 三者以上：the 最高級 + in 地方 / of 複數",
                  svgCaption: "比較級與最高級對象數量及範圍介系詞圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩者比較與三者以上最高級對照圖">
  <defs>
    <marker id="jhe8-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">先數比較對象：兩者用比較級，三者以上用最高級</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">兩者比較（n = 2）</text>
  <text x="32" y="90" font-size="10" fill="#334155">• 基本：A is taller than B.</text>
  <text x="32" y="112" font-size="10" fill="#334155">• 問句：Which is cheaper, A or B?</text>
  <text x="32" y="136" font-size="10" font-weight="700" fill="#0c4a6e">• 必考特例：of the two</text>
  <text x="32" y="154" font-size="10" fill="#0369a1">  He is <tspan font-weight="700">the older</tspan> of the two.</text>
  <text x="32" y="174" font-size="10" fill="#475569">  （兩者中較年長的那位）</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">三者以上最高級（n ≥ 3）</text>
  <text x="258" y="90" font-size="10" fill="#334155">• 形容詞前通常加 the</text>
  <text x="258" y="112" font-size="10" fill="#334155">• 副詞最高級 the 可省略</text>
  <text x="258" y="136" font-size="10" font-weight="700" fill="#14532d">• 範圍介系詞分工：</text>
  <text x="258" y="154" font-size="10" fill="#166534">  in + 單數場所 (in the world)</text>
  <text x="258" y="174" font-size="10" fill="#166534">  of + 複數群體 (of the three)</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">注意：最高級前若已有所有格（my / his / Taiwan's），則不可再加 the！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握修飾比較級的程度副詞（much / far / a lot / even / a little）、比較對象對等原則（that / those），以及商品規格表閱讀解題技巧。",
              quickCheck: "找出錯誤並修正：The weather in Taipei is much more wetter than Kaohsiung.",
              keyPoints: [
                {
                  heading: "比較級修飾語與「比較對象必須對等」原則",
                  content:
                    "表達「……得多／稍微……一點」時，只能用特定副詞修飾比較級：much、a lot、far、even（甚至更）、a little / a bit（稍微），嚴禁用 very 或 so 修飾比較級（❌ very taller → ✅ much taller）。此外，比較雙方必須是「同類事物」：不可拿「台北的天氣」去比「高雄（城市）」，須寫作 The weather in Taipei is wetter than that in Kaohsiung（單數用 that 代替，複數用 those 代替）。",
                  formula: "much / far / a lot / even / a little + 比較級 ｜ that (單) / those (複) 維持對等",
                  svgCaption: "比較級修飾副詞與對等代名詞 that/those 圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較級修飾副詞與對等比較圖解">
  <defs>
    <marker id="jhe8-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">比較級兩大會考必殺考點</text>
  <rect x="20" y="44" width="440" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#166534">1. 程度副詞修飾比較級（絕對禁填 very / so！）</text>
  <text x="36" y="84" font-size="11" fill="#14532d">✅ <tspan font-weight="700">much / far / a lot / even / a little</tspan> + faster / more useful</text>
  <text x="36" y="102" font-size="10" fill="#991b1b">❌ very faster / so more useful（very 與 so 只能修飾原級！）</text>
  <rect x="20" y="124" width="440" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="36" y="144" font-size="12" font-weight="700" fill="#0369a1">2. 比較對象對等原則（單數用 that，複數用 those）</text>
  <text x="36" y="164" font-size="10" fill="#0c4a6e">• The battery life of Phone A is longer than <tspan font-weight="700" fill="#0284c7">that</tspan> of Phone B.</text>
  <text x="36" y="182" font-size="10" fill="#0c4a6e">• The apples here are sweeter than <tspan font-weight="700" fill="#0284c7">those</tspan> at the supermarket.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">口訣：原級配 very，比較級配 much；單數名詞用 that 代，複數名詞用 those 代！</text>
  </g>
</svg>`
                },
                {
                  heading: "商品規格表與數據比較閱讀策略",
                  content:
                    "會考閱讀題組極愛出「3C 產品規格表、飯店方案表、交通票價表」，題目常結合比較級、最高級與預算條件（如 lightest, most affordable, lasts longer than, costs less than）。解題三步驟：(1) 先圈出消費者的硬性條件（預算上限、重量或容量下限）；(2) 用刪去法排除不符條件的品項；(3) 核對負向指標（如 cheaper = 價格數字較小，lighter = 重量數字較小），避免把數值最大誤當成最好。",
                  formula: "步驟 1 圈條件 → 步驟 2 刪不符品項 → 步驟 3 核對正負向比較詞（cheaper / lighter / fewer）",
                  svgCaption: "英文商品規格表三步篩選解題流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="商品規格表閱讀三步驟圖解">
  <defs>
    <marker id="jhe8-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">商品規格表閱讀：比較級與最高級實戰掃讀</text>
  <rect x="20" y="48" width="132" height="126" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="86" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 鎖定需求</text>
  <text x="86" y="94" text-anchor="middle" font-size="10" fill="#334155">under NT$2,000</text>
  <text x="86" y="114" text-anchor="middle" font-size="10" fill="#334155">at least 10 hrs</text>
  <text x="86" y="134" text-anchor="middle" font-size="10" fill="#334155">as light as possible</text>
  <line x1="152" y1="110" x2="168" y2="110" stroke="#475569" stroke-width="1.8" marker-end="url(#jhe8-u4-m4)"/>
  <rect x="172" y="48" width="136" height="126" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 轉換反向詞</text>
  <text x="240" y="94" text-anchor="middle" font-size="10" fill="#78350f">cheaper → 數字小</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#78350f">lighter → 重量輕</text>
  <text x="240" y="134" text-anchor="middle" font-size="10" fill="#78350f">faster → 耗時短</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#78350f">less expensive → 便宜</text>
  <line x1="308" y1="110" x2="324" y2="110" stroke="#475569" stroke-width="1.8" marker-end="url(#jhe8-u4-m4)"/>
  <rect x="328" y="48" width="132" height="126" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="394" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 交叉核對</text>
  <text x="394" y="94" text-anchor="middle" font-size="10" fill="#14532d">逐項劃掉超預算</text>
  <text x="394" y="114" text-anchor="middle" font-size="10" fill="#14532d">確認單位是否一致</text>
  <text x="394" y="134" text-anchor="middle" font-size="10" fill="#14532d">（g vs kg / min vs hr）</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="46" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">會考高頻陷阱：less + 形容詞 = 「較不……」（less noisy ＝ 較安靜，非較吵！）</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#6d28d9">解題時先將 less noisy 在心裡轉譯成 quieter 再去對照表格！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文：The + 比較級, the + 比較級（越……越……）、比較級表達最高級（than any other + 單數名詞）與倍數比較（twice as...as）。",
              quickCheck: "[超綱延伸] 改寫句子：「Mt. Jade is the highest mountain in Taiwan.」→ 用比較級 than any other 改寫。",
              keyPoints: [
                {
                  heading: "[超綱延伸] The + 比較級..., the + 比較級...（越……越……）",
                  content:
                    "這是高中英文與會考 A++ 拔尖閱讀最高頻的進階比較句型：「The + 比較級 (+ S + V), the + 比較級 (+ S + V)」，表示兩件事情成正比或反比變化。例如：The harder you practice, the better you will play.（你練得越努力，就會表現得越好）；The more carefully you read, the fewer mistakes you will make.（你讀得越仔細，犯的錯就越少）。注意前面子句若表未來條件，一樣以現在簡單式代替未來式。",
                  formula: "The + 比較級 + S1 + V1, the + 比較級 + S2 + V2",
                  svgCaption: "The + 比較級, the + 比較級雙子句連動結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The比較級the比較級結構圖">
  <defs>
    <marker id="jhe8-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] The + 比較級, the + 比較級</text>
  <rect x="20" y="48" width="200" height="86" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="120" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">條件子句（越……）</text>
  <text x="120" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">The earlier you leave,</text>
  <text x="120" y="114" text-anchor="middle" font-size="10" fill="#6d28d9">（現在式代未來，不加 will）</text>
  <line x1="220" y1="91" x2="256" y2="91" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhe8-u4-m5)"/>
  <rect x="260" y="48" width="200" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="360" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">結果主句（就越……）</text>
  <text x="360" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">the sooner you will arrive.</text>
  <text x="360" y="114" text-anchor="middle" font-size="10" fill="#15803d">（主句可用未來式 will）</text>
  <rect x="20" y="148" width="440" height="44" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">簡短諺語型：The sooner, the better.（越早越好）</text>
  <text x="240" y="184" text-anchor="middle" font-size="10" fill="#475569">例：The more books she reads, the wider her vocabulary becomes.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">結構秘訣：被比較的名詞要跟著比較級一起提前（The fewer mistakes you make...）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 比較級表最高級（than any other + 單數 N）與倍數比較",
                  content:
                    "不用最高級也能表達「全體第一」：同範圍內比較時須加 other 排除自己，寫作「比較級 + than any other + 單數名詞」（或 than all the other + 複數名詞），如 Taipei 101 is taller than any other building in Taipei。此外，表達「A 是 B 的幾倍大／貴」須用「倍數 + as + 原級 + as」（如 This room is twice as large as mine，兩倍用 twice，三倍以上用 three times）。",
                  formula: "比較級 + than any other + 單數 N ｜ 倍數 (twice / three times) + as + 原級 + as",
                  svgCaption: "比較級代最高級與倍數比較句型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較級表最高級與倍數比較圖解">
  <defs>
    <marker id="jhe8-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 比較級表最高級 ＆ 倍數比較</text>
  <rect x="20" y="44" width="440" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#0369a1">1. 比較級＝最高級（同範圍必加 other 排除自己）</text>
  <text x="36" y="84" font-size="10" fill="#0c4a6e">• Tim runs faster than <tspan font-weight="700" fill="#dc2626">any other student</tspan> (單數) in his class.</text>
  <text x="36" y="102" font-size="10" fill="#0c4a6e">• Tim runs faster than <tspan font-weight="700" fill="#0284c7">all the other students</tspan> (複數) in his class.</text>
  <rect x="20" y="128" width="440" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="36" y="148" font-size="12" font-weight="700" fill="#166534">2. 倍數比較公式：倍數 + as + 原級 + as</text>
  <text x="36" y="168" font-size="10" fill="#14532d">• The new library is <tspan font-weight="700">three times as big as</tspan> the old one.</text>
  <text x="36" y="184" font-size="10" fill="#15803d">（一半用 half：half as expensive as；兩倍用 twice）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">考場鐵律：any other 後接「單數名詞」；若跨範圍比較（如台灣 vs 日本）則不加 other！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "形容詞比較級 vs. 副詞比較級的動詞搭配判斷",
              subtitle: "看到 be 動詞／連綴動詞 vs. 一般動詞時如何選詞性",
              headers: ["主要動詞類型", "應搭配詞性", "正確比較級／最高級例句"],
              rows: [
                ["be 動詞 / 連綴動詞 (look, feel)", "形容詞 (Adj)", "Grace is more careful than her brother."],
                ["一般動作動詞 (run, speak, work)", "副詞 (Adv)", "Grace writes more carefully than her brother."],
                ["同形詞 (fast, hard, early, late)", "形／副同形", "He runs faster (Adv). / He is a faster (Adj) runner."]
              ],
              tip: "先圈出句子的主要動詞！只要是一般動作動詞（speak, sing, drive, study），後面就必須用「副詞」的比較級或最高級（more clearly / most fluently）。"
            },
            {
              title: "fewer vs. less 比較級「較少」的數量區分",
              subtitle: "可數複數名詞與不可數名詞的絕對分界",
              headers: ["比較級／最高級", "搭配名詞性質", "正確例句"],
              rows: [
                ["fewer / fewest", "可數複數名詞（few 的變化）", "There are fewer cars on this street today."],
                ["less / least", "不可數名詞（little 的變化）", "Please put less sugar in my iced tea."],
                ["less + 原級 Adj", "「較不……」（修飾形容詞）", "This route is less crowded than the main road."]
              ],
              tip: "看到名詞結尾有 -s（students, mistakes, plastic bags）一律填 fewer；看到不可數名詞（water, time, money, noise）一律填 less。"
            }
          ],
          questions: [
            {
              id: "jh-jh8-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎文法",
              stem: "Among all the runners in the relay race, Jason ran ______ and helped his class win first place.",
              options: [
                { label: "A", text: "fast" },
                { label: "B", text: "faster" },
                { label: "C", text: "the fastest" },
                { label: "D", text: "more fast" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識比較範圍：Among all the runners（在所有跑者當中）屬於三者以上範圍，須用最高級。",
                  "fast 為單音節形副同形詞，最高級為 (the) fastest。"
                ],
                conceptBasis: "三者以上範圍（among all...）使用最高級與單音節副詞最高級變化。",
                optionAnalysis: {
                  A: "錯誤：fast 為原級，未呈現「全體之中最……」的最高級語意。",
                  B: "錯誤：faster 為比較級，用於兩者比較。",
                  C: "正確：the fastest 精準搭配 Among all the runners。",
                  D: "錯誤：fast 為單音節詞，不可加 more 構成比較級。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創商品規格表閱讀",
              passage: {
                title: "Student Desk Lamp Comparison Guide",
                meta: "Original Reading & Spec Table | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Choosing a good desk lamp helps protect your eyes during evening study sessions. Below is a quick comparison of three popular student models available at BrightHome Store:\n\n• Model A (LiteBeam): Price NT$890 | Weight 450g | Battery Life 6 hours | Brightness Levels: 3.\n• Model B (StudyPro): Price NT$1,450 | Weight 720g | Battery Life 12 hours | Brightness Levels: 5.\n• Model C (EcoGlow): Price NT$1,180 | Weight 510g | Battery Life 10 hours | Brightness Levels: 4.\n\nLiteBeam is the lightest and cheapest option, making it easy to carry to the library, though its battery runs out faster than the other two. StudyPro is the heaviest and most expensive, yet it offers the brightest light and lasts twice as long as LiteBeam on a single charge. EcoGlow sits right in the middle: it costs less than StudyPro, weighs much less, and still gives students ten full hours of steady light."
                  }
                ]
              },
              stem: "Which desk lamp is the lightest among the three models?",
              options: [
                { label: "A", text: "LiteBeam (Model A)" },
                { label: "B", text: "StudyPro (Model B)" },
                { label: "C", text: "EcoGlow (Model C)" },
                { label: "D", text: "LiteBeam and EcoGlow weigh the same." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對三款檯燈重量數據：LiteBeam 450g、StudyPro 720g、EcoGlow 510g。",
                  "450g 最輕，且內文亦明確寫出 LiteBeam is the lightest and cheapest option。"
                ],
                conceptBasis: "商品規格表數據掃讀與最高級 the lightest 語意核對。",
                optionAnalysis: {
                  A: "正確：450g 為三者中最輕。",
                  B: "錯誤：StudyPro 重 720g，是三者中最重的（the heaviest）。",
                  C: "錯誤：EcoGlow 重 510g，介於兩者之間。",
                  D: "錯誤：450g 與 510g 並不相同。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟文法",
              stem: "With the new electric buses, the ride to school is ______ quieter and cleaner than ______ on the old diesel buses.",
              options: [
                { label: "A", text: "very; those" },
                { label: "B", text: "much; that" },
                { label: "C", text: "more; it" },
                { label: "D", text: "so; one" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "第一空：修飾比較級 quieter and cleaner，須選程度副詞 much（不可選 very、so 或重複加 more）。",
                  "第二空：對等比較單數名詞 the ride，後方代名詞須用 that（代替 the ride）。"
                ],
                conceptBasis: "比較級修飾語（much）與比較對象對等代名詞（單數 that）。",
                optionAnalysis: {
                  A: "錯誤：very 不可修飾比較級，且 the ride 為單數不可用複數 those。",
                  B: "正確：much 修飾比較級，that 精準替代單數名詞 the ride。",
                  C: "錯誤：quieter 已是比較級不可再加 more，且比較對象替代詞用 that 而非 it。",
                  D: "錯誤：so 不可修飾比較級，且特指「舊公車上的那趟車程」須用 that。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創交通方案比較閱讀",
              passage: {
                title: "Getting from Taipei to Hualien: Three Travel Options",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Before planning a weekend trip from Taipei to Hualien, travelers usually compare three main ways to get there: the express train, the highway bus, and the domestic flight. The flight takes only about fifty minutes in the air, making it the fastest way in terms of travel time; however, tickets are much more expensive than train or bus tickets, and passengers must arrive at the airport early for security checks. The express train is the most popular choice among students and families. It takes roughly two to two and a half hours, runs steadily even in rainy weather, and costs far less than flying. Finally, the highway bus is the cheapest option of all, though the journey takes around three and a half hours and can become even longer during holiday traffic jams. For travelers who want a comfortable balance between cost and speed, the express train is generally considered the most practical pick."
                  }
                ]
              },
              stem: "Based on the passage, which statement about the three travel options is TRUE?",
              options: [
                { label: "A", text: "The highway bus is faster than the express train during holidays." },
                { label: "B", text: "The domestic flight is the cheapest way to travel from Taipei to Hualien." },
                { label: "C", text: "The express train costs much less than the flight and is less affected by traffic jams than the bus." },
                { label: "D", text: "Passengers taking the express train must arrive earlier for airport security checks." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項比對三種交通工具的價格、時間與穩定度。",
                  "原文指出火車 costs far less than flying（比飛機便宜得多）且 runs steadily（穩定行駛），不像公路客運會遇上假期塞車。"
                ],
                conceptBasis: "多選項比較資訊整合與比較級語意推理。",
                optionAnalysis: {
                  A: "錯誤：公路客運原本就要 3.5 小時，假期塞車會更久（even longer），遠慢於火車。",
                  B: "錯誤：最便宜的是公路客運（the cheapest option of all），飛機最貴。",
                  C: "正確：綜合比對費用與路況穩定度，完全符合原文敘述。",
                  D: "錯誤：需要提早過安檢的是搭飛機（flight），並非搭火車。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Dual Texts: Does a Bigger Backpack Mean Better Preparation?",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (Hiking Coach's Advice)",
                    body: "Beginners often assume that carrying extra gear makes a day hike safer. In reality, the heavier your backpack is, the faster your knees get tired on steep stone steps. A well-packed 20-liter pack is usually lighter than any other setup for a one-day trail, yet it still holds two liters of water, a rain jacket, and a first-aid kit. Remember: the less unnecessary weight you carry, the more enjoyable the climb becomes."
                  },
                  {
                    label: "Text B (Equipment Reviewer's Note)",
                    body: "When comparing ultralight backpacks with traditional canvas models, price is not the only factor. Modern nylon packs are often half as heavy as older canvas ones, and they dry twice as fast after a sudden mountain shower. However, ultralight fabric is less durable against sharp rocks. For students who hike only twice a semester, a mid-weight nylon pack offers a smarter balance than the priciest ultralight gear."
                  }
                ]
              },
              stem: "[超綱延伸] According to Text B, what is one disadvantage of ultralight backpacks compared with heavier models?",
              options: [
                { label: "A", text: "They take twice as long to dry after a mountain shower." },
                { label: "B", text: "They cannot hold two liters of water or a rain jacket." },
                { label: "C", text: "Their fabric is less resistant to damage from sharp rocks." },
                { label: "D", text: "They are twice as heavy as traditional canvas backpacks." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位 Text B 轉折詞 However 之後的缺點描述。",
                  "原文說明：However, ultralight fabric is less durable against sharp rocks（超輕布料面對尖銳岩石較不耐用）。"
                ],
                conceptBasis: "[超綱延伸] 倍數比較（half as heavy as / twice as fast）與負向比較（less durable）之精準判讀。",
                optionAnalysis: {
                  A: "錯誤：原文說現代尼龍包乾得「快兩倍（dry twice as fast）」，非慢兩倍。",
                  B: "錯誤：Text A 明確說 20 公升輕裝包即可裝兩公升水與雨衣。",
                  C: "正確：less resistant to damage 精準改寫 less durable against sharp rocks。",
                  D: "錯誤：原文說尼龍包只有舊帆布包的「一半重（half as heavy as）」。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接語法閱讀",
              passage: {
                title: "Why Quiet Practice Beats Rushed Cramming",
                meta: "Original Reading | ~175 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Before midterm week, many students try to read every chapter twice in a single night. Learning scientists, however, point out a surprising pattern: the more rushed your study session is, the fewer details your brain actually stores. In one school survey, Group A reviewed vocabulary for twenty minutes each evening over five days, while Group B studied the exact same list for two hours straight on Sunday night. Even though Group B spent slightly more total time, Group A remembered nearly twice as many words a week later. One teacher summarized the lesson simply: 'Steady daily review is more effective than any other exam trick.' Rather than staying up late until your eyes hurt, spacing out your practice lets your memory grow stronger overnight."
                  }
                ]
              },
              stem: "[超綱延伸] Which sentence below has the SAME grammar structure and meaning as 'Steady daily review is more effective than any other exam trick'?",
              options: [
                { label: "A", text: "Steady daily review is the most effective of all exam tricks." },
                { label: "B", text: "Steady daily review is less effective than any other exam tricks." },
                { label: "C", text: "Steady daily review is as effective as the other exam tricks." },
                { label: "D", text: "No other exam tricks are less effective than steady daily review." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分析原句：「比較級 + than any other + 單數名詞」用來表達「同範圍內的最高級」。",
                  "因此「比其他任何考試技巧都有效」＝「所有考試技巧中最有效的（the most effective of all exam tricks）」。"
                ],
                conceptBasis: "[超綱延伸] 比較級表達最高級（more effective than any other + 單數 N ⇄ the most effective）。",
                optionAnalysis: {
                  A: "正確：語意與最高級換算完全等價。",
                  B: "錯誤：less effective 語意相反，且 any other 後應接單數名詞。",
                  C: "錯誤：as effective as 表「一樣有效」，並非「最有效」。",
                  D: "錯誤：No other... are less effective 意指「沒有比它更無效的（即它最差）」，語意完全相反。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch5",
          title: "感官動詞、使役動詞與反身代名詞",
          subtitle: "see/hear + O + V/V-ing、make/have/let + O + V 與 by oneself 慣用語",
          examTags: ["感官動詞V與V-ing", "使役動詞make/have/let", "help與get特殊規則", "反身代名詞", "by oneself片語", "受詞補語結構"],
          summary:
            "本單元精讀八下最核心的「句型五（S + V + O + OC）」兩大動詞家族：感官動詞（see, watch, look at, hear, listen to, feel, notice）與使役動詞（make, have, let），徹底釐清「原形動詞 V」與「現在分詞 V-ing」的語意差異，並掌握反身代名詞（myself～themselves）與 by oneself、enjoy oneself 等高頻會考慣用語。",
          seniorBridge: {
            title: "高中銜接：感官與使役動詞的被動補語（+ p.p.）與被動還原 to V",
            desc: "八下熟練主動受詞補語（V / V-ing）後，進階篇直接銜接高中必考的「have/get + 物 + p.p.（請人處理……）」及感官／使役改被動時「be seen to V / be made to V」還原 to 規則。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記感官動詞後接「原形 V / V-ing」與使役動詞（make, have, let）後接「原形 V」的基本句型。",
              quickCheck: "選出正確動詞形式：(1) I saw a boy ______ (cross / to cross) the street. (2) Mom made me ______ (clean / cleaning) my desk.",
              keyPoints: [
                {
                  heading: "感官動詞：+ O + 原形 V（全程）vs. V-ing（正在進行）",
                  content:
                    "感官動詞包含視覺（see, watch, look at, notice）、聽覺（hear, listen to）與觸覺（feel）。當受詞主動執行動作時，受詞補語可接「原形動詞 V」或「現在分詞 V-ing」，絕不可加 to：(1) 接原形 V 強調看到／聽到「動作的完整過程或事實」（I heard her sing a song＝聽完整首歌）；(2) 接 V-ing 強調看到／聽到「動作正在進行的那一瞬間」（I saw him running across the yard＝看到他正跑過去）。",
                  formula: "S + see / watch / hear / listen to / feel + O + V（全程）／ V-ing（正在進行）",
                  svgCaption: "感官動詞接原形 V 與 V-ing 語意對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="感官動詞接原形V與V-ing對照圖">
  <defs>
    <marker id="jhe8-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">感官動詞：S + 感官動詞 + O + V / V-ing</text>
  <rect x="20" y="72" width="136" height="90" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="88" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">常見感官動詞</text>
  <text x="88" y="114" text-anchor="middle" font-size="10" fill="#334155">see / watch / look at</text>
  <text x="88" y="132" text-anchor="middle" font-size="10" fill="#334155">hear / listen to</text>
  <text x="88" y="150" text-anchor="middle" font-size="10" fill="#334155">feel / notice</text>
  <line x1="156" y1="98" x2="206" y2="76" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe8-u5-m1)"/>
  <line x1="156" y1="136" x2="206" y2="154" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe8-u5-m1)"/>
  <rect x="212" y="46" width="248" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="336" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">+ 原形 V（完整過程／事實）</text>
  <text x="336" y="88" text-anchor="middle" font-size="10" fill="#14532d">We watched the sun rise slowly.</text>
  <text x="336" y="103" text-anchor="middle" font-size="10" fill="#15803d">（從頭到尾看完太陽升起）</text>
  <rect x="212" y="124" width="248" height="64" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="336" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">+ V-ing（當下正在進行中）</text>
  <text x="336" y="166" text-anchor="middle" font-size="10" fill="#4c1d95">I heard someone knocking at the door.</text>
  <text x="336" y="181" text-anchor="middle" font-size="10" fill="#6d28d9">（聽到有人「正在」敲門）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">絕對禁區：主動感官動詞後方「絕不可」加 to V（❌ I saw him to run）！</text>
  </g>
</svg>`
                },
                {
                  heading: "三大使役動詞（make / have / let）＋ 原形 V",
                  content:
                    "使役動詞表「使、叫、讓某人做某事」，語氣由強至弱為 make（強迫、使）＞ have（請、指示）＞ let（允許、讓）。當受詞為主動執行者時，三者後面一律直接接「原形動詞 V」（不可加 to，也不可加 -s/-ed）：Mom made me wash the dishes / The teacher had us write a summary / Dad let me borrow his camera。另注意 make 還常接形容詞（make me happy）。",
                  formula: "S + make / have / let + O + 原形 V（make + O + Adj）",
                  svgCaption: "使役動詞 make / have / let 語氣與句型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="使役動詞make have let句型圖">
  <defs>
    <marker id="jhe8-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">三大使役動詞（主動語態）：後面一律接原形 V</text>
  <rect x="20" y="46" width="136" height="106" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="88" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">make（最強）</text>
  <text x="88" y="88" text-anchor="middle" font-size="10" fill="#7f1d1d">強迫／促使</text>
  <text x="88" y="110" text-anchor="middle" font-size="10" fill="#334155">made him apologize</text>
  <text x="88" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">可接 Adj：</text>
  <text x="88" y="146" text-anchor="middle" font-size="10" fill="#7f1d1d">make us proud</text>
  <rect x="172" y="46" width="136" height="106" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">have（中等）</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#78350f">指派／請人做</text>
  <text x="240" y="110" text-anchor="middle" font-size="10" fill="#334155">had Mia carry it</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#b45309">常用於師長、老闆</text>
  <text x="240" y="146" text-anchor="middle" font-size="10" fill="#b45309">交代任務</text>
  <rect x="324" y="46" width="136" height="106" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">let（最柔）</text>
  <text x="392" y="88" text-anchor="middle" font-size="10" fill="#14532d">允許／放行</text>
  <text x="392" y="110" text-anchor="middle" font-size="10" fill="#334155">let me stay late</text>
  <text x="392" y="132" text-anchor="middle" font-size="10" fill="#15803d">過去式仍是 let</text>
  <text x="392" y="146" text-anchor="middle" font-size="10" fill="#15803d">（非 letted）</text>
  <rect x="20" y="164" width="440" height="28" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="182" text-anchor="middle" font-size="11" fill="#0f172a">類使役必考比較：<tspan fill="#0284c7" font-weight="700">help + O + (to) V</tspan> ｜ <tspan fill="#7c3aed" font-weight="700">get / ask / tell + O + to V</tspan></text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">考場秒殺：make / have / let 不加 to；get / ask / tell / want 一定要加 to！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精熟反身代名詞（-self / -selves）的單複數拼寫、與主詞一致規則，以及五大高頻反身代名詞慣用語。",
              quickCheck: "填入正確反身代名詞：(1) Help ______ to some fruit, everyone! (2) Amy fixed the flat tire by ______.",
              keyPoints: [
                {
                  heading: "反身代名詞單複數變化與主詞一致規則",
                  content:
                    "當句子的「受詞」與「主詞」指向同一個人或事物時，受詞必須使用反身代名詞（-self 單數 / -selves 複數）：I → myself、you → yourself（你）/ yourselves（你們）、he → himself、she → herself、it → itself、we → ourselves、they → themselves。特別注意拼字陷阱：himself（非 hisself）、themselves（非 theirselves）、ourselves（非 ourself）。此外，反身代名詞也可放句尾或主詞後加強語氣（I baked the cake myself＝我「親自」烤的）。",
                  formula: "單數 -self（my/your/him/her/it） ｜ 複數 -selves（our/your/them）",
                  svgCaption: "反身代名詞人稱對應與拼字防雷圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="反身代名詞人稱對應與拼字防雷圖">
  <defs>
    <marker id="jhe8-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">反身代名詞：單數 -self vs. 複數 -selves</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">單數（-self）</text>
  <text x="36" y="90" font-size="11" fill="#334155">I   → myself</text>
  <text x="36" y="112" font-size="11" fill="#334155">you (你) → yourself</text>
  <text x="36" y="134" font-size="11" fill="#334155">he  → <tspan fill="#dc2626" font-weight="700">himself</tspan>（受格+self）</text>
  <text x="36" y="156" font-size="11" fill="#334155">she → herself</text>
  <text x="36" y="178" font-size="11" fill="#334155">it  → itself</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">複數（-selves）</text>
  <text x="262" y="96" font-size="11" fill="#334155">we  → ourselves</text>
  <text x="262" y="122" font-size="11" fill="#334155">you (你們) → yourselves</text>
  <text x="262" y="148" font-size="11" fill="#334155">they → <tspan fill="#dc2626" font-weight="700">themselves</tspan></text>
  <text x="262" y="174" font-size="10" fill="#15803d">（祈使句對多人說必用 yourselves！）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">拼字警訊：第一、二人稱用所有格 (my/our/your)；第三人稱用受格 (him/them)！</text>
  </g>
</svg>`
                },
                {
                  heading: "五大必考反身代名詞慣用語",
                  content:
                    "會考閱讀與文法極常直接測驗反身代名詞固定片語：(1) by oneself ＝ alone / on one's own（獨自、靠自己）；(2) enjoy oneself ＝ have a good time（玩得開心）；(3) help oneself to + 食物／飲料（請自行取用……）；(4) make oneself at home（請別拘束，當作自己家）；(5) take care of oneself / hurt oneself（照顧自己／傷到自己）。祈使句（省略主詞 you）須從呼語判斷單複數（如 Kids, help yourselves! vs. Tom, help yourself!）。",
                  formula: "by oneself（獨自）｜ enjoy oneself（玩得開心）｜ help oneself to（自行取用）",
                  svgCaption: "五大高頻反身代名詞慣用語速記圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五大反身代名詞慣用語圖解">
  <defs>
    <marker id="jhe8-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考必背：五大反身代名詞慣用語</text>
  <rect x="20" y="44" width="214" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">by oneself（獨自／靠自己）</text>
  <text x="127" y="80" text-anchor="middle" font-size="10" fill="#334155">She learned guitar by herself.</text>
  <rect x="246" y="44" width="214" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">enjoy oneself（玩得盡興）</text>
  <text x="353" y="80" text-anchor="middle" font-size="10" fill="#334155">We enjoyed ourselves at camp.</text>
  <rect x="20" y="98" width="214" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">help oneself to + 食物</text>
  <text x="127" y="134" text-anchor="middle" font-size="10" fill="#334155">Help yourself to some tea.</text>
  <rect x="246" y="98" width="214" height="44" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">make oneself at home</text>
  <text x="353" y="134" text-anchor="middle" font-size="10" fill="#334155">請放輕鬆、別客氣</text>
  <rect x="20" y="152" width="440" height="40" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="176" text-anchor="middle" font-size="11" fill="#0f172a">呼語決定單複數：Boys, enjoy <tspan fill="#dc2626" font-weight="700">yourselves</tspan>! ｜ Amy, take care of <tspan fill="#0284c7" font-weight="700">yourself</tspan>!</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">同義替換：by oneself ＝ on one's own（介系詞不同：by 搭 oneself，on 搭所有格+own）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文：使役動詞與感官動詞的「被動受詞補語（+ p.p.）」以及改寫為被動語態時的「還原 to V」規則。",
              quickCheck: "[超綱延伸] 填入正確動詞形式：(1) Dad had his car ______ (wash) yesterday. (2) He was made ______ (rewrite) the report.",
              keyPoints: [
                {
                  heading: "[超綱延伸] 被動受詞補語：have / get / see + 受詞 + p.p.",
                  content:
                    "當使役動詞（have / get / make）或感官動詞（see / hear / feel）後方的受詞是「承受動作（被動）」時，受詞補語必須改用「過去分詞 p.p.」！最常見於「請專業人士代為處理某事」：have / get + 事物 + p.p.（如 I had my hair cut 剪了頭髮、She got her bike repaired 請人修了腳踏車），以及感官被動（I heard my name called 聽到自己的名字被叫到）。",
                  formula: "have / get + 物 + p.p.（請人處理……） ｜ see / hear + O + p.p.（看到／聽到 O 被……）",
                  svgCaption: "感官與使役動詞主被動受詞補語對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="使役與感官動詞被動補語p.p.圖解">
  <defs>
    <marker id="jhe8-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 受詞是「主動」還是「被動」？</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">O 主動做動作 → V / V-ing</text>
  <text x="32" y="92" font-size="10" fill="#334155">• I had Tom <tspan fill="#166534" font-weight="700">fix</tspan> my bike.</text>
  <text x="32" y="110" font-size="10" fill="#475569">  （Tom 主動修車）</text>
  <text x="32" y="136" font-size="10" fill="#334155">• I got Tom <tspan fill="#166534" font-weight="700">to fix</tspan> my bike.</text>
  <text x="32" y="154" font-size="10" fill="#475569">  （get + 人 + to V）</text>
  <text x="32" y="176" font-size="10" fill="#334155">• I heard him <tspan fill="#166534" font-weight="700">call</tspan> my name.</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">O 被動承受 → 過去分詞 p.p.</text>
  <text x="258" y="92" font-size="10" fill="#334155">• I had my bike <tspan fill="#dc2626" font-weight="700">fixed</tspan>.</text>
  <text x="258" y="110" font-size="10" fill="#475569">  （腳踏車被修好）</text>
  <text x="258" y="136" font-size="10" fill="#334155">• I got my bike <tspan fill="#dc2626" font-weight="700">fixed</tspan>.</text>
  <text x="258" y="154" font-size="10" fill="#475569">  （get + 物 + p.p. 不加 to）</text>
  <text x="258" y="176" font-size="10" fill="#334155">• I heard my name <tspan fill="#dc2626" font-weight="700">called</tspan>.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">延伸高頻句：make oneself understood / heard（讓別人聽懂／聽見自己）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 感官與使役動詞改被動語態時「還原 to V」",
                  content:
                    "主動句中，感官動詞與使役動詞 make 後方原本省略的 to，一旦整句改寫為「被動語態（be seen / be heard / be made）」，為了避免兩個動詞直接相撞，必須將「to」還原回來！例：The coach made us run five laps → We were made to run five laps；Someone saw him enter the lab → He was seen to enter the lab。（若是 V-ing 則保留：He was seen entering the lab）。",
                  formula: "主動：make/see + O + V  ⇄  被動：be made / be seen + to V",
                  svgCaption: "感官與使役動詞被動語態還原 to 結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="感官使役動詞被動還原to圖解">
  <defs>
    <marker id="jhe8-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 主動省 to，被動還原 to！</text>
  <rect x="24" y="46" width="432" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="40" y="66" font-size="11" font-weight="700" fill="#0369a1">主動句（原形 V，不加 to）</text>
  <text x="40" y="88" font-size="11" fill="#0c4a6e">The teacher <tspan font-weight="700">made</tspan> the students <tspan fill="#dc2626" font-weight="700">clean</tspan> the classroom.</text>
  <line x1="240" y1="104" x2="240" y2="128" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhe8-u5-m6)"/>
  <rect x="24" y="132" width="432" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="40" y="152" font-size="11" font-weight="700" fill="#5b21b6">被動句（be + p.p. 後必還原 to V）</text>
  <text x="40" y="174" font-size="11" fill="#4c1d95">The students <tspan font-weight="700">were made</tspan> <tspan fill="#dc2626" font-weight="700">to clean</tspan> the classroom.</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">口訣：主動「眼見為實省 to」，被動「還原 to 才不撞車」；V-ing 則維持 V-ing！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "make / have / let vs. get / ask / tell / help 受詞補語對照",
              subtitle: "避免把所有「叫／讓某人做某事」的動詞都混在一起",
              headers: ["動詞群組", "受詞主動做動作", "正確例句"],
              rows: [
                ["使役動詞：make / have / let", "+ O + 原形 V（不加 to）", "Mom let me stay up until ten."],
                ["半使役：help", "+ O + (to) V（to 可留可省）", "She helped me (to) carry the box."],
                ["一般動詞：get / ask / tell / want", "+ O + to V（必加 to）", "I got my brother to lend me his bike."]
              ],
              tip: "只有 make / have / let 三大純正使役動詞強制省略 to；看到 get、ask、tell、want、order、allow 時，後面一定都要補上 to！"
            },
            {
              title: "by oneself vs. for oneself vs. of oneself 語意辨析",
              subtitle: "同為介系詞＋反身代名詞，中文意思卻大不相同",
              headers: ["片語", "核心意義", "例句"],
              rows: [
                ["by oneself", "獨自一人／不靠他人幫忙", "Kevin painted the whole wall by himself."],
                ["for oneself", "為了自己／親自替自己", "She baked a small pie just for herself."],
                ["of oneself", "自動地（常指無生命物）", "The old wooden door opened of itself."]
              ],
              tip: "國中會考 90% 考的是「by oneself（獨自、靠自己）」與「enjoy oneself / help oneself to」，看到「沒有人幫忙、獨自完成」直接選 by + 反身代名詞。"
            }
          ],
          questions: [
            {
              id: "jh-jh8-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎文法",
              stem: "When I passed the music room, I heard someone ______ a gentle melody on the piano.",
              options: [
                { label: "A", text: "to play" },
                { label: "B", text: "playing" },
                { label: "C", text: "played" },
                { label: "D", text: "plays" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識動詞與語境：heard 為感官動詞，句首 When I passed... 強調經過教室那一瞬間聽到有人「正在」彈鋼琴。",
                  "感官動詞 + 受詞（主動執行）須接原形 V 或 V-ing，絕不加 to 或變化單複數／過去式。"
                ],
                conceptBasis: "感官動詞 hear + O + V-ing（正在進行之動作）。",
                optionAnalysis: {
                  A: "錯誤：主動感官動詞後方不可接不定詞 to play。",
                  B: "正確：playing 精準呈現經過教室當下「正在彈奏」的情境。",
                  C: "錯誤：someone 是主動彈鋼琴，非被動，不可填過去分詞 played。",
                  D: "錯誤：受詞補語不可加第三人稱單數 -s。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創家庭生活閱讀",
              passage: {
                title: "A Surprise Dinner Made by Ourselves",
                meta: "Original Reading | ~180 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Last Sunday was Mother's Day, and my younger brother Danny and I decided to cook dinner all by ourselves so Mom could finally rest. Dad helped us buy fresh tomatoes, eggs, and noodles at the morning market, and then he let us take over the kitchen at four o'clock. At first, Danny felt nervous because he had never cracked eggs into a hot pan before. I had him wash the green onions and set the bowls while I watched the soup boil on the stove. Suddenly, we smelled garlic sizzling in the pan and heard the water bubbling loudly—it really felt like a professional restaurant! When Mom walked into the dining room at six, she saw two big bowls of tomato-egg noodles steaming on the table. 'Help yourself to dinner, Mom!' Danny shouted proudly. Although the noodles were slightly soft, Mom smiled from ear to ear and said it was the warmest meal she had ever tasted."
                  }
                ]
              },
              stem: "Why did the writer and Danny decide to cook dinner by themselves?",
              options: [
                { label: "A", text: "Because Dad was too busy to go to the morning market." },
                { label: "B", text: "Because they wanted to let Mom take a rest on Mother's Day." },
                { label: "C", text: "Because Danny wanted to become a professional restaurant chef." },
                { label: "D", text: "Because Mom asked them to practice making tomato-egg noodles." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位原文第一句：my younger brother Danny and I decided to cook dinner all by ourselves so Mom could finally rest。",
                  "對應選項 B：讓媽媽在母親節好好休息。"
                ],
                conceptBasis: "細節因果定位與 by ourselves（靠我們自己）語意理解。",
                optionAnalysis: {
                  A: "錯誤：爸爸有陪他們去早市買菜（Dad helped us buy...）。",
                  B: "正確：與原文 so Mom could finally rest 完全吻合。",
                  C: "錯誤：文中只是比喻廚房聲音像餐廳，非 Danny 想當廚師。",
                  D: "錯誤：這是兄妹倆主動給媽媽的驚喜，非媽媽要求。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟文法",
              stem: "Our coach never lets us ______ onto the wet court without warming up, and he always asks us ______ care of ourselves.",
              options: [
                { label: "A", text: "run; to take" },
                { label: "B", text: "to run; take" },
                { label: "C", text: "running; to take" },
                { label: "D", text: "run; taking" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "第一空：lets 為使役動詞，後方接「受詞 + 原形動詞」，故填 run。",
                  "第二空：asks 為一般動詞，句型為「ask + 人 + to V」，故填 to take。"
                ],
                conceptBasis: "使役動詞 let + O + V 與一般動詞 ask + O + to V 之對照辨析。",
                optionAnalysis: {
                  A: "正確：let us run 與 asks us to take 雙重符合句法規範。",
                  B: "錯誤：兩者是否加 to 恰好完全顛倒。",
                  C: "錯誤：使役動詞 let 後不接現在分詞 running。",
                  D: "錯誤：ask + 人後面須接不定詞 to take，不可接動名詞 taking。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創校園活動閱讀",
              passage: {
                title: "Welcome to the School Night Market!",
                meta: "Original Reading | ~190 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Every November, our school holds a charity night market on the basketball court, and students run every single booth by themselves. Last Friday evening, as soon as the gates opened, visitors could smell sweet waffles baking near the entrance and hear the guitar club playing lively folk songs on the small stage. Our class teacher, Ms. Lin, had us design eco-friendly signs using old cardboard boxes instead of buying plastic posters. She also let us choose what snacks to sell, so we voted for iced lemon tea and handmade rice balls. Whenever guests stopped by our booth, we smiled and said, 'Please help yourselves to a free lemon sample!' Halfway through the night, I accidentally cut my finger on a paper box, so my teammate Grace immediately took me to the nurse's desk while the others kept the booth running smoothly. By nine o'clock, we had sold out everything and raised NT$6,500 for an animal shelter. Exhausted as we were, everyone truly enjoyed themselves."
                  }
                ]
              },
              stem: "What did Ms. Lin have the writer's class do for the charity night market?",
              options: [
                { label: "A", text: "Buy colorful plastic posters for the stage." },
                { label: "B", text: "Play lively folk songs with the guitar club." },
                { label: "C", text: "Make eco-friendly signs out of old cardboard boxes." },
                { label: "D", text: "Give away free waffles near the school entrance." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位原文 Ms. Lin 相關句：Our class teacher, Ms. Lin, had us design eco-friendly signs using old cardboard boxes instead of buying plastic posters。",
                  "對應選項 C：用舊紙箱製作環保招牌。"
                ],
                conceptBasis: "使役動詞 have + 人 + V 細節擷取與資訊對照。",
                optionAnalysis: {
                  A: "錯誤：原文為 instead of buying plastic posters（而非購買塑膠海報）。",
                  B: "錯誤：彈吉他唱歌的是吉他社（the guitar club），非老師指派該班的任務。",
                  C: "正確：與原文 design eco-friendly signs using old cardboard boxes 一致。",
                  D: "錯誤：該班賣的是檸檬茶與飯糰，且免費試喝的是檸檬茶而非鬆餅。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Dual Texts: Should Teens Fix Bikes Themselves or Visit a Shop?",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (Community Mechanic)",
                    body: "Every week, students come to my shop to have their bicycle chains oiled or get flat tires replaced. While I am always glad to help, basic bike care is something teens can easily learn to do by themselves. Knowing how to pump a tire or tighten a loose brake lever not only saves money, it also prevents accidents when you are riding far from home. Of course, complex gear problems should still be left to trained mechanics."
                  },
                  {
                    label: "Text B (Eighth-Grade Cyclist)",
                    body: "Last month, my rear brake started squeaking loudly on my way to school. Instead of trying to fix it blindly and making the problem worse, I had the brake pads replaced at Uncle Chen's shop. Watching him work was eye-opening—he even let me hold the flashlight and explained each step. Next time my tire goes flat, I won't be made to wait for a ride; I'll patch the tube myself!"
                  }
                ]
              },
              stem: "[超綱延伸] What do both Text A and Text B agree on?",
              options: [
                { label: "A", text: "Teenagers should never visit a professional bike shop for any repair." },
                { label: "B", text: "Learning basic bike maintenance skills is useful for teenage riders." },
                { label: "C", text: "Replacing brake pads is much easier than pumping a bicycle tire." },
                { label: "D", text: "Students should fix complex gear problems by themselves first." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "歸納 Text A 立場：建議青少年學會基本保養（pumping tires, tightening brakes），複雜變速問題再交給技師。",
                  "歸納 Text B 立場：雖然這次煞車交給陳伯伯換，但作者學到很多並決定下次爆胎自己補胎（patch the tube myself）。兩者皆認同學習基本修車技能很有幫助。"
                ],
                conceptBasis: "[超綱延伸] 雙文本共識整合，及 have/get + 物 + p.p. 與 be made to V 之閱讀解讀。",
                optionAnalysis: {
                  A: "錯誤：兩篇都認同複雜問題（變速器、煞車皮）交給專業車行處理。",
                  B: "正確：兩者共同肯定青少年學習基礎腳踏車保養與簡易維修的價值。",
                  C: "錯誤：兩篇均未比較換煞車皮與打氣何者較容易。",
                  D: "錯誤：Text A 明確指出 complex gear problems should still be left to trained mechanics。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接語法閱讀",
              passage: {
                title: "A Noisy Morning at the Dental Clinic",
                meta: "Original Reading | ~170 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Before summer camp started, my mother insisted that I get my teeth checked at the neighborhood clinic. In the waiting room, I saw a little boy nervously clutching his mother's hand while his older sister tried to make him laugh with funny faces. Soon, I heard my name called by the nurse and walked into the examination room. The dentist was friendly and gentle, so I quickly felt calm. After checking my molars, she noticed a tiny cavity and had it filled right away without any pain. When I stepped out, the little boy was still waiting—he had been made to promise not to eat candy for a week before his checkup! Walking home in the sunshine, I felt proud that I had gone through the whole visit calmly by myself."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the passage use 'called' in 'heard my name called' and 'to promise' in 'had been made to promise'?",
              options: [
                { label: "A", text: "'My name' receives the action passively (p.p.), while passive 'be made' requires restoring 'to' before the verb." },
                { label: "B", text: "'Heard' is in the past tense, so every verb after it must also take '-ed'." },
                { label: "C", text: "'Make' always requires 'to V' in both active and passive sentences." },
                { label: "D", text: "'Called' means the writer actively shouted their own name in the clinic." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "解析 heard my name called：名字（my name）是「被護理師叫到」，與 call 呈被動關係，故受詞補語用過去分詞 called。",
                  "解析 had been made to promise：使役動詞 make 改為被動語態（be made）時，原本省略的 to 必須還原，故寫作 to promise。"
                ],
                conceptBasis: "[超綱延伸] 感官動詞被動受詞補語（+ p.p.）與使役動詞被動還原 to（be made to V）。",
                optionAnalysis: {
                  A: "正確：精準說明「受詞被動用 p.p.」與「使役被動還原 to V」兩大高中銜接規則。",
                  B: "錯誤：感官動詞後受詞補語的形式取決於主被動，而非跟隨主要動詞變過去式。",
                  C: "錯誤：make 主動句嚴禁加 to（made him promise），僅被動句才還原 to。",
                  D: "錯誤：是護理師呼叫作者名字（called by the nurse），並非作者自己大喊。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch6",
          title: "從屬連接詞（if / although / because）與不定代名詞",
          subtitle: "if 條件句現在代未來、although 不搭 but 與 one/the other/another 數量配對",
          examTags: ["if條件句現在代未來", "although不搭but", "because不搭so", "不定代名詞數量配對", "one與the other", "both與all辨析"],
          summary:
            "本單元總結八下最後兩大會考常勝軍：(1) 從屬連接詞（if / although / though / because）的邏輯關係與台灣學生最易犯的三大禁區（if 子句不可用 will、although 不可與 but 連用、because 不可與 so 連用）；(2) 不定代名詞家族（one / the other / another / others / some / both / all / most）依「總數與特定範圍」精準選字與單複數動詞搭配。",
          seniorBridge: {
            title: "高中銜接：despite / in spite of 讓步介系詞與假設語氣初探",
            desc: "本單元進階篇銜接高中必考的「連接詞 (although/because) vs. 介系詞 (despite/because of)」詞性互換，並預告與現在事實相反的「if 假設語氣（If I were you, I would...）」。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "牢記「although 不搭 but」、「because 不搭 so」的單一連接詞原則，以及 if 條件句「現在簡單式代替未來式」鐵律。",
              quickCheck: "找出錯誤並修正：(1) Although it rained heavily, but we still went hiking. (2) If it will be sunny tomorrow, we will go cycling.",
              keyPoints: [
                {
                  heading: "從屬連接詞鐵律：單一連接詞原則（although ✕ but／because ✕ so）",
                  content:
                    "中文習慣成對說「雖然……但是……」、「因為……所以……」，但英文邏輯中，兩個子句之間「只需要一個連接詞」！因此：(1) Although / Though（雖然）與 but（但是）只能二選一（✅ Although he was tired, he finished his report. 或 ✅ He was tired, but he finished his report.）；(2) Because（因為）與 so（所以）也只能二選一。此外，從屬連接詞若放句首，兩個子句中間必須加「逗點」；放句中則通常不加逗點。",
                  formula: "Although S1+V1, S2+V2（禁加 but） ｜ Because S1+V1, S2+V2（禁加 so）",
                  svgCaption: "英文單一連接詞原則與逗點位置圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="although不搭but與because不搭so圖解">
  <defs>
    <marker id="jhe8-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">英文鐵律：兩子句之間「只能用一個連接詞」</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">讓步：Although ✕ but</text>
  <text x="32" y="90" font-size="10" fill="#166534">✅ Although it is cold, I go out.</text>
  <text x="32" y="112" font-size="10" fill="#166534">✅ It is cold, but I go out.</text>
  <text x="32" y="138" font-size="10" font-weight="700" fill="#dc2626">❌ Although it is cold, but...</text>
  <text x="32" y="164" font-size="10" fill="#475569">（Though 與 Although 用法相同）</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">因果：Because ✕ so</text>
  <text x="258" y="90" font-size="10" fill="#166534">✅ Because I was late, I ran.</text>
  <text x="258" y="112" font-size="10" fill="#166534">✅ I was late, so I ran.</text>
  <text x="258" y="138" font-size="10" font-weight="700" fill="#dc2626">❌ Because I was late, so I ran.</text>
  <text x="258" y="164" font-size="10" fill="#475569">（置句中：I ran because I was late.）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">必考例外：Although 可與副詞 still / yet 並用（Although it rained, we still went. ✅）</text>
  </g>
</svg>`
                },
                {
                  heading: "if 條件子句：「現在簡單式代替未來式」黃金法則",
                  content:
                    "當 if（如果）引導「可能發生的未來條件子句」時，主要子句使用未來式（will + V）或祈使句，但 if 子句內「必須用現在簡單式代替未來式」，絕對不可出現 will！例：If it rains tomorrow, we will cancel the picnic（不可寫 If it will rain）。注意：第三人稱單數主詞（he / she / it）仍要記得加 -s / -es（If she comes...）。時間副詞子句（when / before / after / as soon as）亦適用相同規則。",
                  formula: "If + S + 現在簡單式 (V / V-s), S + will + 原形 V（或祈使句）",
                  svgCaption: "if 條件子句現在代未來雙子句時態鎖定圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="if條件句現在代未來圖解">
  <defs>
    <marker id="jhe8-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">if 條件子句：現在簡單式代替未來式</text>
  <rect x="20" y="48" width="200" height="86" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="120" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">If 條件子句（禁放 will）</text>
  <text x="120" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">If it rains tomorrow,</text>
  <text x="120" y="116" text-anchor="middle" font-size="10" fill="#dc2626">用現在簡單式（三單加 -s）</text>
  <line x1="220" y1="91" x2="256" y2="91" stroke="#0284c7" stroke-width="2" marker-end="url(#jhe8-u6-m2)"/>
  <rect x="260" y="48" width="200" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="360" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">主要子句（可用未來式）</text>
  <text x="360" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">we will stay indoors.</text>
  <text x="360" y="116" text-anchor="middle" font-size="10" fill="#15803d">（或祈使句 / can / should）</text>
  <rect x="20" y="148" width="440" height="42" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">祈使句主句：If you feel tired, take a short break.</text>
  <text x="240" y="182" text-anchor="middle" font-size="10" fill="#475569">同規則家族：when / before / after / until 引導未來時間子句亦用現在代未來</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">秒殺口訣：「如果（if）有未來，will 留給主句，if 子句只寫現在式！」</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精熟不定代名詞依「總數」配對（one... the other / one... another... the other / some... others）及「不定代名詞 + of + 名詞」的主詞動詞一致性。",
              quickCheck: "填空：(1) I have two pens. One is blue, and ______ is red. (2) Most of the water ______ (is / are) clean.",
              keyPoints: [
                {
                  heading: "不定代名詞數量配對圖譜（2 個 / 3 個 / 多數）",
                  content:
                    "選擇 other 家族的唯一秘訣是「畫圈圈數總數」與「有沒有剩餘」：(1) 總共 2 個：One..., and the other...（一個……，另一個……）；(2) 總共 3 個：One..., another..., and the other...（一個……，另一個……，最後一個……）；(3) 多數中分兩群（無剩餘）：Some..., and the others...（一些……，其餘全部……）；(4) 多數中舉部分（仍有剩餘）：Some..., and others...（一些……，另一些……）。記住：加上 the 代表「剩下的全部指定完畢」！",
                  formula: "2個：One / the other ｜ 3個：One / another / the other ｜ 有剩：Some / others ｜ 無剩：Some / the others",
                  svgCaption: "不定代名詞 one / another / the other / others 數量配對圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="不定代名詞數量配對圖解">
  <defs>
    <marker id="jhe8-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">不定代名詞配對：看「總數」與「有沒有剩餘」</text>
  <rect x="20" y="44" width="214" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">總數 = 2（無剩餘）</text>
  <circle cx="88" cy="88" r="10" fill="#0284c7"/>
  <text x="88" y="92" text-anchor="middle" font-size="9" fill="#ffffff">1</text>
  <circle cx="166" cy="88" r="10" fill="#0369a1"/>
  <text x="166" y="92" text-anchor="middle" font-size="9" fill="#ffffff">2</text>
  <text x="127" y="106" text-anchor="middle" font-size="10" fill="#0c4a6e">One ... , the other ...</text>
  <rect x="246" y="44" width="214" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">總數 = 3（依序指定）</text>
  <circle cx="295" cy="86" r="9" fill="#16a34a"/>
  <circle cx="353" cy="86" r="9" fill="#22c55e"/>
  <circle cx="411" cy="86" r="9" fill="#15803d"/>
  <text x="353" y="106" text-anchor="middle" font-size="10" fill="#14532d">One ... , another ... , the other</text>
  <rect x="20" y="124" width="214" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">多數分兩群（有剩餘）</text>
  <text x="127" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Some ... , and others ...</text>
  <text x="127" y="182" text-anchor="middle" font-size="10" fill="#b45309">（不加 the：只提其中一部分）</text>
  <rect x="246" y="124" width="214" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">多數分兩群（全部分完）</text>
  <text x="353" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">Some ... , and the others ...</text>
  <text x="353" y="182" text-anchor="middle" font-size="10" fill="#6d28d9">（加 the：其餘全部）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="227" text-anchor="middle" font-size="9.6" font-weight="700" fill="#065f46">黃金法則：有 the ＝ 剩下全部；無 the ＝ 還有其他未點到；another ＝ 不特定另一個（單數）</text>
  </g>
</svg>`
                },
                {
                  heading: "不定代名詞 + of + 名詞：單複數動詞一致規則",
                  content:
                    "會考極常考「數量不定代名詞 + of + the/所有格 + 名詞」當主詞時，後面動詞該用單數還是複數：(1) 永遠單數：One of / Each of + 複數名詞 → 必接「單數動詞」（One of the boys is my cousin）；(2) 永遠複數：Both of / Two of / Many of / Several of + 複數名詞 → 必接「複數動詞」；(3) 視 of 後名詞決定：All / Most / Some / Half of + 可數複數名詞配複數動詞，+ 不可數名詞配單數動詞（Most of the juice is sweet vs. Most of the apples are sweet）。",
                  formula: "One / Each of + 複數N → 單數V ｜ Both / Many of → 複數V ｜ All / Most / Some of → 看名詞",
                  svgCaption: "不定代名詞 of 結構主詞動詞單複數判斷樹",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="不定代名詞of結構主詞動詞一致圖解">
  <defs>
    <marker id="jhe8-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">不定代名詞 + of + 限定詞 + 名詞：動詞單複數</text>
  <rect x="20" y="46" width="136" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">固定接「單數 V」</text>
  <text x="88" y="92" text-anchor="middle" font-size="10" fill="#334155">One of the + 複數N</text>
  <text x="88" y="112" text-anchor="middle" font-size="10" fill="#334155">Each of the + 複數N</text>
  <text x="88" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">One of my friends</text>
  <text x="88" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">lives in Tainan.</text>
  <rect x="172" y="46" width="136" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">固定接「複數 V」</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#334155">Both of (兩者都)</text>
  <text x="240" y="112" text-anchor="middle" font-size="10" fill="#334155">Many / Few / Two of</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Both of the bags</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">are on sale.</text>
  <rect x="324" y="46" width="136" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">看 of 後名詞決定</text>
  <text x="392" y="92" text-anchor="middle" font-size="10" fill="#334155">All / Most / Some of</text>
  <text x="392" y="114" text-anchor="middle" font-size="10" fill="#78350f">• 不可數N → 單數V</text>
  <text x="392" y="132" text-anchor="middle" font-size="10" fill="#0c4a6e">  Most of the milk is</text>
  <text x="392" y="154" text-anchor="middle" font-size="10" fill="#78350f">• 複數N → 複數V</text>
  <text x="392" y="172" text-anchor="middle" font-size="10" fill="#0c4a6e">  Most of the kids are</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">注意：of 後方必有限定詞（the / my / these / 受格 them），禁寫 One of students！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文：連接詞（although / because）vs. 介系詞（despite / in spite of / because of）轉換，以及與現在事實相反的 if 假設語氣初探。",
              quickCheck: "[超綱延伸] 判斷填 Although 或 Despite：(1) ______ the heavy rain, the match continued. (2) ______ it rained heavily, the match continued.",
              keyPoints: [
                {
                  heading: "[超綱延伸] 讓步與因果轉換：連接詞 (+ S+V) vs. 介系詞 (+ N/V-ing)",
                  content:
                    "高中英文與會考 A++ 拔尖題常測驗「同義邏輯但詞性不同」的替換：(1) 讓步「雖然／儘管」：連接詞 although / though / even though 後接「完整子句 (S + V)」，而介系詞 despite / in spite of 後接「名詞片語或 V-ing」（❌ Despite it rained → ✅ Despite the rain）；(2) 因果「因為」：連接詞 because (+ S + V) vs. 介系詞片語 because of / due to (+ N / V-ing)。",
                  formula: "Although / Because + S + V  ⇄  Despite / In spite of / Because of + N / V-ing",
                  svgCaption: "連接詞與介系詞讓步因果雙軌對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="despite與although連接詞介系詞對照圖">
  <defs>
    <marker id="jhe8-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 連接詞 (+ S+V) vs. 介系詞 (+ N/V-ing)</text>
  <rect x="20" y="44" width="214" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">從屬連接詞 ＋ 完整子句</text>
  <text x="32" y="92" font-size="10" font-weight="700" fill="#0c4a6e">• Although / Though + S + V</text>
  <text x="32" y="110" font-size="10" fill="#334155">  Although <tspan font-weight="700">he was tired</tspan>, ...</text>
  <text x="32" y="140" font-size="10" font-weight="700" fill="#0c4a6e">• Because + S + V</text>
  <text x="32" y="158" font-size="10" fill="#334155">  Because <tspan font-weight="700">the road was icy</tspan>, ...</text>
  <rect x="246" y="44" width="214" height="146" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">介系詞 ＋ 名詞 / V-ing</text>
  <text x="258" y="92" font-size="10" font-weight="700" fill="#4c1d95">• Despite / In spite of + N</text>
  <text x="258" y="110" font-size="10" fill="#334155">  Despite <tspan font-weight="700">his tiredness</tspan>, ...</text>
  <text x="258" y="140" font-size="10" font-weight="700" fill="#4c1d95">• Because of / Due to + N</text>
  <text x="258" y="158" font-size="10" fill="#334155">  Because of <tspan font-weight="700">the icy road</tspan>, ...</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻地雷：Despite 後面不可加 of（❌ despite of）！in spite of 才加 of！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 假設語氣初探：真實條件（if 現在式）vs. 非真實假設（if 過去式）",
                  content:
                    "除了表「未來有可能發生」的真實條件句（If I have time tomorrow, I will visit you），高中英文更常考「與現在事實相反的假設語氣（Second Conditional）」：If 子句動詞退一格用過去式（be 動詞不論人稱一律用 were），主句用「would / could + 原形 V」。例：If I were a bird, I would fly across the ocean（事實上我不是鳥）；If I had more free time now, I would learn Japanese。",
                  formula: "真實條件：If + 現在式, S + will V ｜ 與現在事實相反：If + 過去式 (were), S + would/could + V",
                  svgCaption: "真實條件句與現在事實相反假設語氣對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真實條件句與假設語氣對照圖">
  <defs>
    <marker id="jhe8-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] If 真實條件 vs. 與現在事實相反假設</text>
  <rect x="20" y="44" width="440" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#166534">1. 真實未來條件（可能發生）</text>
  <text x="36" y="84" font-size="11" fill="#14532d">If I <tspan font-weight="700" fill="#0284c7">win</tspan> the ticket tomorrow, I <tspan font-weight="700" fill="#166534">will go</tspan> to the concert.</text>
  <text x="36" y="102" font-size="10" fill="#15803d">（結構：If + 現在簡單式, S + will + V）</text>
  <rect x="20" y="124" width="440" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="36" y="144" font-size="12" font-weight="700" fill="#5b21b6">2. 與現在事實相反（純屬想像／建議）</text>
  <text x="36" y="164" font-size="11" fill="#4c1d95">If I <tspan font-weight="700" fill="#dc2626">were</tspan> you, I <tspan font-weight="700" fill="#7c3aed">would accept</tspan> the invitation.</text>
  <text x="36" y="182" font-size="10" fill="#6d28d9">（結構：If + 過去式 / were, S + would / could + V）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">高中銜接亮點：與現在事實相反時，If I were / If he were 正式文法一律用 were！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "another vs. the other vs. others vs. the others 四兄弟速判",
              subtitle: "單複數與是否加 the 的完整矩陣",
              headers: ["代名詞", "單／複數", "是否指定剩餘全部", "典型語境例句"],
              rows: [
                ["another", "單數", "否（三者以上任一個）", "This shirt is too tight. Show me another."],
                ["the other", "單數", "是（兩者或三者中最後一個）", "I have two cats. One is white; the other is black."],
                ["others", "複數", "否（多數中另一些，仍有剩）", "Some students like math, and others like art."],
                ["the others", "複數", "是（其餘全部）", "Five boys are here; the others are still on the bus."]
              ],
              tip: "考題若先給明確總數（two, three, ten）且剩下全算完，一定選有「the」的 the other (單) 或 the others (複)！"
            },
            {
              title: "if 表「如果（條件）」vs. if 表「是否（名詞子句）」時態差異",
              subtitle: "為什麼有時 if 後面竟然可以加 will？",
              headers: ["if 的功能", "中文翻譯", "後方能否用 will", "例句對照"],
              rows: [
                ["副詞子句（條件）", "如果……", "❌ 不可（現在代未來）", "We will stay home if it rains tomorrow."],
                ["名詞子句（受詞）", "是否……（＝whether）", "✅ 可以（依實際時間）", "I don't know if it will rain tomorrow."]
              ],
              tip: "看到 I don't know if... / Ask him if... 時，if 當「是否」引導名詞子句，後面要照真實時間寫 will；當「如果」引導條件時才用現在代未來！"
            }
          ],
          questions: [
            {
              id: "jh-jh8-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎文法",
              stem: "If the typhoon ______ closer to Taiwan tomorrow, our school will announce a day off.",
              options: [
                { label: "A", text: "will move" },
                { label: "B", text: "moves" },
                { label: "C", text: "moved" },
                { label: "D", text: "moving" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識句型：If 引導表「如果」的未來條件子句，主句為未來式 will announce。",
                  "套用「現在簡單式代替未來式」規則，主詞 the typhoon 為第三人稱單數，故選 moves。"
                ],
                conceptBasis: "if 條件副詞子句以現在簡單式代替未來式。",
                optionAnalysis: {
                  A: "錯誤：if 條件子句內不可使用未來式 will move。",
                  B: "正確：moves 為現在簡單式第三人稱單數，完全符合條件句規則。",
                  C: "錯誤：moved 為過去式，與未來時間 tomorrow 及主句 will announce 不符。",
                  D: "錯誤：moving 為分詞，缺少 be 動詞無法獨立作述語。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創校園社團閱讀",
              passage: {
                title: "Two Volunteer Paths at Green Valley Park",
                meta: "Original Reading | ~180 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Every Saturday morning, thirty students from our junior high school volunteer at Green Valley Park. Although the work starts at seven o'clock, almost everyone arrives with a bright smile. The park manager usually divides us into two main teams. One team walks along the riverside trail to pick up plastic bottles and sort recyclables; the other team stays near the visitor center to water young trees and pull weeds around the flower beds. Some students prefer the riverside team because they love spotting white egrets near the water, while others enjoy gardening and learning plant names from the park rangers. If it rains heavily on Saturday morning, the outdoor work is canceled, and all of the volunteers meet inside the visitor center to make recycled paper bookmarks for tourists instead. Most of the students say that although their shoes get muddy, volunteering makes their weekends meaningful."
                  }
                ]
              },
              stem: "What happens if it rains heavily on Saturday morning?",
              options: [
                { label: "A", text: "Both teams still walk along the riverside trail with umbrellas." },
                { label: "B", text: "The volunteers stay home and cancel the activity completely." },
                { label: "C", text: "All of the volunteers gather indoors to make recycled paper bookmarks." },
                { label: "D", text: "Only the gardening team works inside the visitor center." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依題幹 if it rains heavily 回原文掃讀。",
                  "原文說明：If it rains heavily on Saturday morning, the outdoor work is canceled, and all of the volunteers meet inside the visitor center to make recycled paper bookmarks for tourists instead。"
                ],
                conceptBasis: "if 條件句細節定位與不定代名詞 all of the volunteers 資訊核對。",
                optionAnalysis: {
                  A: "錯誤：大雨時戶外工作取消（outdoor work is canceled）。",
                  B: "錯誤：並未叫志工待在家，而是改為室內活動。",
                  C: "正確：與原文 meet inside the visitor center to make recycled paper bookmarks 完全一致。",
                  D: "錯誤：是全部志工（all of the volunteers），非僅園藝組。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟文法",
              stem: "My uncle owns three bicycles. One is a racing bike, ______ is a folding bike, and ______ is an electric bike.",
              options: [
                { label: "A", text: "the other; another" },
                { label: "B", text: "another; the other" },
                { label: "C", text: "other; the others" },
                { label: "D", text: "another; others" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "確認總數為 3（three bicycles），且依序介紹每一台（單數動詞 is）。",
                  "三者依序介紹固定公式為「One..., another..., and the other...」。"
                ],
                conceptBasis: "三者不定代名詞配對（One / another / the other）。",
                optionAnalysis: {
                  A: "錯誤：第二個尚未指定完畢應用 another，最後一個（第三台）才加 the 寫作 the other。",
                  B: "正確：One..., another..., and the other... 精準對應總數三台的單數指稱。",
                  C: "錯誤：other 不可單獨作代名詞，且第三台為單數不可用複數 the others。",
                  D: "錯誤：第三台為單數且已指定最後一台，應選 the other 而非複數 others。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創生活科普閱讀",
              passage: {
                title: "Why Some People Never Leave Home Without a Reusable Bottle",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Walk into almost any Taiwanese junior high classroom today, and you will notice that most of the students keep a reusable water bottle on their desks. Although carrying a full bottle adds a little weight to a backpack, students say the benefits easily outweigh the trouble. First, Taiwan has thousands of free water refill stations in schools, MRT stations, and public libraries, so refilling a bottle costs nothing. One of the biggest reasons teens prefer insulated steel bottles is that they keep water ice-cold during humid summer afternoons. In a recent campus poll of two hundred eighth graders, half of the students said they chose their bottles mainly to save money on convenience-store drinks, while the others cared most about cutting down single-use plastic waste. Because every bottled drink skipped prevents another piece of plastic from reaching the ocean, even a small daily habit makes a real difference. If you still buy bottled water every day, why not try bringing your own bottle for just one week?"
                  }
                ]
              },
              stem: "In the campus poll of two hundred eighth graders, what did the two groups of students care most about?",
              options: [
                { label: "A", text: "One half wanted to save money, and the other half cared most about reducing plastic waste." },
                { label: "B", text: "Most of them only cared about making their backpacks lighter." },
                { label: "C", text: "All of them wanted free drinks from convenience stores." },
                { label: "D", text: "Half of them preferred buying plastic bottles in humid summer afternoons." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位原文 campus poll 句子：half of the students said they chose their bottles mainly to save money..., while the others cared most about cutting down single-use plastic waste。",
                  "the others 在「總數分一半（half）」之後，即指「另一半（the other half）」。"
                ],
                conceptBasis: "不定代名詞 half of... / the others 群體指涉精準理解。",
                optionAnalysis: {
                  A: "正確：完整對應「一半為省錢、另一半為減塑」的民調結果。",
                  B: "錯誤：原文說帶水壺反而會增加一點書包重量（adds a little weight）。",
                  C: "錯誤：免費裝水的是學校、捷運站與圖書館的飲水機，非超商免費飲料。",
                  D: "錯誤：民調問的是「帶環保水壺」的理由，非買塑膠瓶水。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Dual Texts: Should Homework Be Banned on Weekends?",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (Student Council Representative)",
                    body: "Despite having five full school days, many junior high students still spend most of Saturday finishing worksheets. If I were the school principal, I would declare one 'homework-free weekend' every month. Because teenagers need rest, family time, and outdoor exercise to stay healthy, giving them a true break would actually help them return to class on Monday with sharper focus."
                  },
                  {
                    label: "Text B (Math Teacher's Perspective)",
                    body: "Although I sympathize with tired students, banning all weekend homework could hurt learners who need steady practice. In subjects like math and English, skipping two full days often makes students forget formulas they just learned on Friday. However, instead of assigning piles of repetitive drills, teachers could give one short, creative task—such as measuring room angles at home or reading one fun news article."
                  }
                ]
              },
              stem: "[超綱延伸] What solution does the math teacher in Text B suggest?",
              options: [
                { label: "A", text: "Canceling all math classes on Fridays so students have less to review." },
                { label: "B", text: "Replacing heavy repetitive drills with one short, creative weekend task." },
                { label: "C", text: "Declaring two homework-free weekends every single month." },
                { label: "D", text: "Giving students extra worksheets on Saturdays so they never forget formulas." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位 Text B 轉折詞 However 之後的建議句：instead of assigning piles of repetitive drills, teachers could give one short, creative task...。",
                  "對應選項 B：以一份簡短且具創意的任務取代大量重複練習題。"
                ],
                conceptBasis: "[超綱延伸] 雙文本觀點對照，及 Despite + V-ing、If I were..., I would... 假設語氣解讀。",
                optionAnalysis: {
                  A: "錯誤：Text B 未提議取消週五數學課。",
                  B: "正確：精準概括 instead of assigning piles of repetitive drills, teachers could give one short, creative task。",
                  C: "錯誤：提出每月一次無作業週末的是 Text A 的學生會代表，且為每月一次。",
                  D: "錯誤：數學老師明確反對大量重複練習（piles of repetitive drills）。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接語法閱讀",
              passage: {
                title: "A Bold Decision Before the Rainy Marathon",
                meta: "Original Reading | ~175 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Last Sunday morning, our city held its annual five-kilometer youth fun run along the riverbank. Despite the chilly wind and steady drizzle, more than six hundred junior high runners showed up at the starting line wearing bright rain ponchos. One of the race organizers told us before the whistle blew, 'Because of the slippery bridges, please slow down whenever you turn a corner.' I didn't know if my knee would hold up through the cold weather, so I decided to run at a steady, gentle pace instead of chasing a personal record. Halfway through the course, a younger runner slipped near a puddle; although I was aiming to finish under thirty minutes, I stopped to help him up. If I were given the same choice again, I would still stop without hesitation—crossing the finish line together felt far better than any medal."
                  }
                ]
              },
              stem: "[超綱延伸] Which grammatical explanation about the sentences in the passage is CORRECT?",
              options: [
                { label: "A", text: "'Despite' is followed by a noun phrase ('the chilly wind...'), whereas 'although' is followed by a full clause ('I was aiming...')." },
                { label: "B", text: "'Because of' can be directly replaced by 'Because' without changing 'the slippery bridges'." },
                { label: "C", text: "'If I were given...' describes a real plan that is definitely happening next Sunday." },
                { label: "D", text: "'One of the race organizers' is plural, so it must take a plural verb in the present tense." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視選項 A：Despite 為介系詞，後接名詞片語 the chilly wind and steady drizzle；although 為連接詞，後接完整子句 I was aiming...，完全正確。",
                  "檢驗其他選項：Because 後須接子句不可接名詞片語；If I were given... 為假設語氣；One of... 動詞永遠用單數。"
                ],
                conceptBasis: "[超綱延伸] Despite (+ N) vs. Although (+ S+V)、假設語氣與 One of + 複數N 配單數動詞總檢核。",
                optionAnalysis: {
                  A: "正確：精準辨析介系詞 Despite 與從屬連接詞 although 的詞性與後續結構差異。",
                  B: "錯誤：the slippery bridges 是名詞片語，只能配介系詞片語 Because of，不能直接換成連接詞 Because。",
                  C: "錯誤：If I were given... I would... 是與事實相反的假設語氣，非確定發生的真實計畫。",
                  D: "錯誤：One of + 複數名詞的核心主詞是 One（單數），動詞必用單數。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
