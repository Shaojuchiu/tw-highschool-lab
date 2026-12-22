/* ==========================================================================
   台灣高中 108 課綱互動學習網 — 英文科高二必修資料（上、下學期共 6 單元）
   掛載全域變數：window.ENGLISH_DATA_G2
   版權聲明：所有英文閱讀文本、例句、題目、詳解與 SVG 句構圖解皆為 100% 原創撰寫與繪製。
   ========================================================================== */
window.ENGLISH_DATA_G2 = {
  gradeId: "en2",
  gradeLabel: "高二必修英文",
  semesters: [
    {
      semesterId: "en2-1",
      semesterLabel: "二上",
      bookTitle: "必修英文二上：分詞構句、假設語氣與篇章銜接",
      units: [
        /* ================================================================
           二上 Ch1：分詞、分詞構句與獨立分詞結構
           ================================================================ */
        {
          id: "en2-1-u1",
          gradeId: "en2",
          gradeLabel: "高二",
          semesterId: "en2-1",
          semesterLabel: "二上",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch1",
          title: "分詞、分詞構句與獨立分詞結構",
          subtitle: "主動 V-ing vs 被動 V-pp、完成分詞 Having p.p.、with+O+OC 與懸垂修飾語避坑",
          examTags: ["分詞構句", "主動被動分詞", "Having p.p.", "with+O+OC", "獨立分詞", "懸垂修飾語"],
          summary: "分詞構句是高二英文與學測閱讀最核心的精簡句法：透過省略副詞子句的連接詞與重複主詞，將動詞轉化為 V-ing 或 V-pp，精準表達時間、原因、條件與伴隨狀態。",
          lessons: {
            basic: {
              focus: "掌握現在分詞（V-ing，主動／進行）與過去分詞（V-pp，被動／完成）的核心差異，以及副詞子句簡化為分詞構句的三步驟。",
              keyPoints: [
                {
                  heading: "分詞構句三步驟：去連、去主、動變分",
                  content: "當副詞子句與主要子句「主詞相同」時，可將副詞子句簡化為分詞構句：(1) 省略從屬連接詞（When/Because/As 等，必要時可保留以維持語意清晰）；(2) 省略與主要子句相同的主詞；(3) 將動詞改為分詞：主動語態改為 V-ing，被動語態保留 V-pp（省略 be 動詞）。",
                  formula: "Conj. + S + V, S + V2  ==>  V-ing / V-pp ..., S + V2",
                  svgCaption: "副詞子句簡化為分詞構句三步驟流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分詞構句三步驟轉換圖">
  <defs>
    <marker id="en-en2-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">分詞構句三步驟：副詞子句簡化</text>
  <rect x="24" y="48" width="432" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Because she felt exhausted, Maya went to bed early.</text>
  <line x1="120" y1="92" x2="120" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-b1-arr)"/>
  <line x1="240" y1="92" x2="240" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-b1-arr)"/>
  <line x1="360" y1="92" x2="360" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-b1-arr)"/>
  <rect x="24" y="122" width="136" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="92" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Step 1 去連接詞</text>
  <text x="92" y="162" text-anchor="middle" font-size="11" fill="#334155">刪除 Because</text>
  <rect x="172" y="122" width="136" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Step 2 去同主詞</text>
  <text x="240" y="162" text-anchor="middle" font-size="11" fill="#334155">刪除 she (= Maya)</text>
  <rect x="320" y="122" width="136" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="388" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Step 3 動詞改分詞</text>
  <text x="388" y="162" text-anchor="middle" font-size="11" fill="#334155">felt → Feeling</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="240" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">Feeling exhausted, Maya went to bed early.</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#334155">否定形式只需在分詞前加 Not：Not knowing the way, he asked a local.</text>
  </g>
</svg>`
                },
                {
                  heading: "主動 V-ing 與被動 V-pp 的語態判定",
                  content: "判斷句首該填 V-ing 或 V-pp，關鍵不在於中文語感，而是檢驗「主要子句主詞」與「該動詞」之間是主動執行還是被動承受。例如：Seen from the hilltop, the town looks tiny.（小鎮是「被看」，故用 Seen）；Looking down from the hilltop, we saw a tiny town.（我們「主動往下看」，故用 Looking）。",
                  formula: "S 主動執行 → V-ing  |  S 被動承受 → (Being) + V-pp",
                  svgCaption: "主動分詞與被動分詞對照判斷圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="主動與被動分詞對照圖">
  <defs>
    <marker id="en-en2-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">主詞語態決定 V-ing 或 V-pp</text>
  <rect x="24" y="52" width="206" height="122" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">主動語態：V-ing</text>
  <text x="127" y="100" text-anchor="middle" font-size="11" fill="#1e293b">主詞是動作的「發出者」</text>
  <text x="127" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Seeing the storm,</text>
  <text x="127" y="144" text-anchor="middle" font-size="11" fill="#334155">the hikers turned back.</text>
  <text x="127" y="164" text-anchor="middle" font-size="10" fill="#2563eb">(hikers 主動看到風暴)</text>
  <rect x="250" y="52" width="206" height="122" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="353" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#be123c">被動語態：V-pp</text>
  <text x="353" y="100" text-anchor="middle" font-size="11" fill="#1e293b">主詞是動作的「承受者」</text>
  <text x="353" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Built in 1920,</text>
  <text x="353" y="144" text-anchor="middle" font-size="11" fill="#334155">the bridge still stands.</text>
  <text x="353" y="164" text-anchor="middle" font-size="10" fill="#be123c">(bridge 被建造，省 Being)</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">解題口訣：先找逗點後的「主要子句主詞」，再代回句首測主被動</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">情緒動詞（surprised / surprising）同理：人感到驚訝用 V-pp，事物令人驚訝用 V-ing</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 'When the book is translated into English, it will reach more readers.' 簡化為分詞構句。"
            },
            standard: {
              focus: "區分完成分詞（Having p.p. / Having been p.p.）的時間先後，並熟練掌握附帶狀況句型 with + O + OC。",
              keyPoints: [
                {
                  heading: "完成分詞構句：Having + p.p. 表達先發動作",
                  content: "當分詞子句的動作明顯「發生在主要子句動作之前」或已持續一段時間時，須改用完成分詞：主動用 Having + V-pp，被動用 Having been + V-pp（可精簡為 V-pp，但若強調時間先後或已歷時，保留 Having been + V-pp 更精準）。例：Having finished her thesis, Clara took a week off.",
                  formula: "Active: Having + p.p., S + V  |  Passive: Having been + p.p., S + V",
                  svgCaption: "一般分詞與完成分詞時間軸對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="完成分詞時間軸圖">
  <defs>
    <marker id="en-en2-1-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">完成分詞（Having p.p.）時間先後軸</text>
  <line x1="40" y1="106" x2="436" y2="106" stroke="#0284c7" stroke-width="2.5" marker-end="url(#en-en2-1-u1-s1-arr)"/>
  <circle cx="130" cy="106" r="7" fill="#d97706"/>
  <circle cx="330" cy="106" r="7" fill="#16a34a"/>
  <rect x="34" y="48" width="192" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="130" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">T1（較早完成）</text>
  <text x="130" y="84" text-anchor="middle" font-size="11" fill="#334155">Having lived in Kyoto for years,</text>
  <rect x="242" y="48" width="198" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="341" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">T2（主要子句動作）</text>
  <text x="341" y="84" text-anchor="middle" font-size="11" fill="#334155">Ken speaks fluent Japanese.</text>
  <rect x="34" y="132" width="412" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">被動完成分詞：Having been warned twice, he drove carefully.</text>
  <text x="240" y="170" text-anchor="middle" font-size="11" fill="#334155">「被警告過兩次」發生在「小心駕駛」之前</text>
  <g class="svg-anno">
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">對比：動作幾乎同時發生 → 用一般 V-ing（Walking down the street, I met Leo.）</text>
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#475569">有明確先後或持續時間（for years / twice / already）→ 用 Having (been) p.p.</text>
  </g>
</svg>`
                },
                {
                  heading: "附帶狀況結構：with + O + OC（V-ing / V-pp / Adj / Prep）",
                  content: "介系詞 with 後方接「受詞（O）＋受詞補語（OC）」可作為副詞片語，描述伴隨狀態或背景條件。OC 的型態取決於 O 與補語的語意關係：O 主動進行動作填 V-ing（with tears streaming down）；O 被動承受填 V-pp（with her arms crossed）；靜態狀態則可接形容詞、副詞或介系詞片語（with the window open / with the lights on）。",
                  formula: "with + O + { V-ing (主動) / V-pp (被動) / Adj. / Adv. / Prep. Phrase }",
                  svgCaption: "with + O + OC 四種受詞補語分支結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="with+O+OC結構圖">
  <defs>
    <marker id="en-en2-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">with + O + OC 附帶狀況結構樹</text>
  <rect x="20" y="96" width="118" height="54" rx="8" fill="#0f172a"/>
  <text x="79" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">with + O</text>
  <text x="79" y="138" text-anchor="middle" font-size="10" fill="#cbd5e1">（受詞＝邏輯主詞）</text>
  <line x1="138" y1="108" x2="184" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-s2-arr)"/>
  <line x1="138" y1="118" x2="184" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-s2-arr)"/>
  <line x1="138" y1="128" x2="184" y2="158" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-s2-arr)"/>
  <line x1="138" y1="138" x2="184" y2="204" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u1-s2-arr)"/>
  <rect x="190" y="46" width="268" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="202" y="68" font-size="11" font-weight="700" fill="#1d4ed8">V-ing (主動)：with the wind blowing hard</text>
  <rect x="190" y="92" width="268" height="36" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
  <text x="202" y="114" font-size="11" font-weight="700" fill="#be123c">V-pp (被動)：with her eyes closed tightly</text>
  <rect x="190" y="138" width="268" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="202" y="160" font-size="11" font-weight="700" fill="#b45309">Adj. / Adv.：with the door wide open / on</text>
  <rect x="190" y="184" width="268" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="202" y="206" font-size="11" font-weight="700" fill="#15803d">Prep.：with a notebook in his hand</text>
  <g class="svg-anno">
    <text x="240" y="244" text-anchor="middle" font-size="11" fill="#334155">常考陷阱：with 後方絕不可接定式動詞（× with her legs crossed were）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何 'With the project completing, the team celebrated.' 是錯句？應如何修正？"
            },
            advanced: {
              focus: "掌握獨立分詞構句（Absolute Construction）、慣用獨立分詞片語，以及學測與寫作高頻扣分點「懸垂修飾語（Dangling Modifier）」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 獨立分詞構句（Absolute Construction）",
                  content: "當副詞子句的主詞與主要子句「不同」時，不可直接省略副詞子句的主詞，必須將其保留在分詞之前，形成「S1 + V-ing / V-pp, S2 + V2」的獨立分詞構句。例如：Weather permitting, the concert will be held outdoors. 或 All things considered, the proposal is feasible. 這類結構常見於正式學術與新聞英文。",
                  formula: "S1 (不同於 S2) + V-ing / V-pp, S2 + V2",
                  svgCaption: "主詞相同分詞構句與主詞相異獨立分詞結構對比",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="獨立分詞構句結構圖">
  <defs>
    <marker id="en-en2-1-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">獨立分詞構句（S1 ≠ S2 保留主詞）</text>
  <rect x="24" y="46" width="432" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">Because the last train had left, we took a taxi.</text>
  <text x="240" y="90" text-anchor="middle" font-size="11" fill="#334155">S1 = the last train  ≠  S2 = we（不可省略 S1！）</text>
  <line x1="240" y1="104" x2="240" y2="128" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en2-1-u1-a1-arr)"/>
  <rect x="24" y="132" width="432" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">The last train having left, we took a taxi.</text>
  <text x="240" y="172" text-anchor="middle" font-size="11" fill="#334155">保留 S1 + 分詞，構成獨立分詞片語</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">慣用無主詞獨立片語（例外，視同副詞修飾全句）：</text>
    <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">Generally speaking / Judging from / Considering / Provided that</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 懸垂修飾語（Dangling Modifier）偵錯與修正",
                  content: "若句首分詞片語省略了主詞，但逗點後的主要子句主詞卻無法合理執行該動作，便形成「懸垂修飾語」病句。例如：× Walking through the park, the trees looked magnificent.（樹不可能在公園散步）。修正方法有二：(1) 調整主要子句主詞，使之與分詞邏輯一致（Walking through the park, we admired the magnificent trees.）；(2) 將分詞還原為完整副詞子句（As we walked through the park, the trees looked magnificent.）。",
                  formula: "× V-ing ..., [不合理主詞 S2]  ==>  ✓ V-ing ..., [合理主詞 S1]",
                  svgCaption: "懸垂修飾語病句與雙軌修正策略圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="懸垂修飾語修正圖">
  <defs>
    <marker id="en-en2-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">懸垂修飾語（Dangling Modifier）避坑</text>
  <rect x="24" y="46" width="432" height="52" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">× Reading the report, several errors appeared.</text>
  <text x="240" y="88" text-anchor="middle" font-size="11" fill="#475569">邏輯錯位：several errors 無法主動「閱讀報告」</text>
  <line x1="140" y1="98" x2="140" y2="124" stroke="#0f172a" stroke-width="1.5" marker-end="url(#en-en2-1-u1-a2-arr)"/>
  <line x1="340" y1="98" x2="340" y2="124" stroke="#0f172a" stroke-width="1.5" marker-end="url(#en-en2-1-u1-a2-arr)"/>
  <rect x="24" y="128" width="208" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="128" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">修法一：換主詞</text>
  <text x="128" y="170" text-anchor="middle" font-size="11" fill="#1e293b">Reading the report,</text>
  <text x="128" y="186" text-anchor="middle" font-size="11" fill="#1e293b">I found several errors.</text>
  <rect x="248" y="128" width="208" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="352" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">修法二：還原子句</text>
  <text x="352" y="170" text-anchor="middle" font-size="11" fill="#1e293b">While I was reading it,</text>
  <text x="352" y="186" text-anchor="middle" font-size="11" fill="#1e293b">several errors appeared.</text>
  <g class="svg-anno">
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">寫作檢核：每寫完一個分詞開頭句子，立刻把逗點後的主詞塞回句首試讀！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請指出 'Driving along the coastal highway, the ocean stretched endlessly.' 的文法錯誤並改寫。"
            }
          },
          confusions: [
            {
              title: "Being + V-pp 與 Having been + V-pp 省略時機",
              compareTable: {
                headers: ["構式", "核心語意", "是否可省略助動詞", "例句"],
                rows: [
                  ["(Being) + V-pp", "被動＋同時發生／一般狀態", "多數情況直接省略 Being，僅留 V-pp", "Shocked by the news, he fell silent."],
                  ["Having been + V-pp", "被動＋明顯先於主句完成", "強調「已經／多次」時保留，否則可縮為 V-pp", "Having been rejected twice, she revised her plan."],
                  ["Being + 名詞／形容詞", "因身為…／處於…狀態", "名詞前 Being 不可省；形容詞前常可省", "Being a novice, he asked for advice."]
                ]
              },
              trapAlert: "在分詞構句中，名詞補語前的 Being（如 Being a doctor）不可任意刪除，否則句首會只剩孤立名詞而破壞結構；但 V-pp 前的 Being 通常省略以求精煉。"
            },
            {
              title: "分詞構句 vs 動名詞當主詞（V-ing 開頭辨別）",
              compareTable: {
                headers: ["結構特徵", "標點與主詞配置", "文法功能", "範例"],
                rows: [
                  ["分詞構句", "V-ing 片語＋逗點＋S＋V", "修飾主要子句（副詞功能）", "Studying late, Mia drank black coffee."],
                  ["動名詞主詞", "V-ing 片語＋單數動詞（無逗點）", "整個片語當主詞（名詞功能）", "Studying late affects sleep quality."]
                ]
              },
              trapAlert: "看到句首 V-ing 先掃描句中是否有「逗點＋完整主詞動詞」：若無逗點且緊接動詞，則該 V-ing 是動名詞主詞，須配單數動詞。"
            }
          ],
          questions: [
            {
              id: "en-en2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎文法",
              stem: "______ from the observatory at dusk, the entire harbor glows with amber light.",
              options: [
                { label: "A", text: "Viewing" },
                { label: "B", text: "Viewed" },
                { label: "C", text: "To view" },
                { label: "D", text: "Having viewed" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先定位逗點後的主要子句主詞：the entire harbor（整座港口）。",
                  "檢驗 the entire harbor 與動詞 view（觀看）的語態關係：港口是「被從觀景台觀看」，屬被動語態。",
                  "副詞子句原句為 When it is viewed from the observatory...，省略連接詞、主詞與 be 動詞後，保留過去分詞 Viewed。"
                ],
                conceptBasis: "分詞構句主動 V-ing 與被動 V-pp 的語態判定。",
                optionAnalysis: {
                  A: "錯誤：Viewing 表主動，意指「港口主動觀看」，語意不合。",
                  B: "正確：港口是被觀看的對象，使用過去分詞 Viewed 表被動。",
                  C: "錯誤：To view 表目的（「為了觀看」），無法合理搭配後句主詞 the entire harbor。",
                  D: "錯誤：Having viewed 為完成主動分詞，仍誤將港口當成主動觀看者。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎文法",
              stem: "______ what to say at the farewell dinner, Daniel simply raised his glass and smiled.",
              options: [
                { label: "A", text: "Not knowing" },
                { label: "B", text: "Knowing not" },
                { label: "C", text: "Not known" },
                { label: "D", text: "Didn't know" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "逗點後主詞為 Daniel，與動詞 know 為主動關係（Daniel 不知道要說什麼）。",
                  "分詞構句的否定形式須將 not 置於分詞正前方，即 Not + V-ing。"
                ],
                conceptBasis: "否定分詞構句語序：Not + V-ing / V-pp。",
                optionAnalysis: {
                  A: "正確：主動關係用 knowing，否定詞 Not 置於分詞前。",
                  B: "錯誤：否定詞不可置於分詞之後。",
                  C: "錯誤：Not known 為被動，變成「不為人所知」，與句意不符。",
                  D: "錯誤：Didn't know 為定式動詞，缺乏連接詞與主詞，無法與後句以逗點連接。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "Restoring an Old Timber Bridge",
                meta: "原創短篇｜約 135 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Constructed in 1934 to link two mountain farming villages, the Cedar Creek Bridge had long been neglected after a modern highway opened nearby. Having weathered decades of typhoons without proper maintenance, its wooden deck began to rot. In 2022, local carpenters launched a restoration campaign. Working side by side with structural engineers, they replaced damaged beams using sustainably harvested cedar. With the railings reinforced and new drainage channels installed, the bridge reopened last spring as a pedestrian trail, drawing hikers eager to experience rural heritage."
                  }
                ]
              },
              stem: "Why did the wooden deck of the Cedar Creek Bridge start to decay according to the passage?",
              options: [
                { label: "A", text: "It was damaged by heavy trucks from the new highway." },
                { label: "B", text: "The original cedar timber was too soft for mountain weather." },
                { label: "C", text: "It endured years of severe storms without regular upkeep." },
                { label: "D", text: "Local carpenters removed its drainage channels during construction." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位原文第二句：Having weathered decades of typhoons without proper maintenance, its wooden deck began to rot.",
                  "完成分詞構句 Having weathered（歷經了數十年颱風）搭配 without proper maintenance（缺乏適當維護）說明腐朽原因。",
                  "對照選項，只有「多年承受劇烈風暴且缺乏定期維護」與原文一致。"
                ],
                conceptBasis: "完成分詞構句 Having + p.p. 在篇章中表達「先發原因」的語意解析。",
                optionAnalysis: {
                  A: "錯誤：新公路開通後該橋反而被冷落，並非被重型卡車壓壞。",
                  B: "錯誤：原文未提及原始杉木材質過軟。",
                  C: "正確：weathered decades of typhoons 對應 endured years of severe storms，without proper maintenance 對應 without regular upkeep。",
                  D: "錯誤：排水道是 2022 年修復時新安裝的，並非被移除。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "Restoring an Old Timber Bridge",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Constructed in 1934 to link two mountain farming villages, the Cedar Creek Bridge had long been neglected after a modern highway opened nearby. Having weathered decades of typhoons without proper maintenance, its wooden deck began to rot. In 2022, local carpenters launched a restoration campaign. Working side by side with structural engineers, they replaced damaged beams using sustainably harvested cedar. With the railings reinforced and new drainage channels installed, the bridge reopened last spring as a pedestrian trail, drawing hikers eager to experience rural heritage."
                  }
                ]
              },
              stem: "In the final sentence, what does the phrase 'With the railings reinforced and new drainage channels installed' indicate?",
              options: [
                { label: "A", text: "The safety upgrades that were completed before the bridge reopened." },
                { label: "B", text: "The reasons why structural engineers opposed the pedestrian trail." },
                { label: "C", text: "The temporary barriers placed while the highway was built." },
                { label: "D", text: "The conditions required before hikers may pay an entrance fee." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分析結構：With + O (the railings / new drainage channels) + V-pp (reinforced / installed)，表被動完成的伴隨條件。",
                  "語意為「在護欄已加固、新排水道已安裝的情況下，木橋於去年春天重新開放為步道」。"
                ],
                conceptBasis: "with + O + V-pp 在閱讀中表示已完成之伴隨條件。",
                optionAnalysis: {
                  A: "正確：精準對應護欄加固與排水道安裝皆為重新開放前完成的安全升級。",
                  B: "錯誤：工程師是與木匠並肩合作，並未反對步道。",
                  C: "錯誤：並非建公路時的臨時圍欄。",
                  D: "錯誤：原文完全未提收費或門票。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻句型",
              stem: "During the intense debate, the speaker stood calmly on stage with his hands ______ behind his back and his voice ______ steady.",
              options: [
                { label: "A", text: "folding; remained" },
                { label: "B", text: "folding; remaining" },
                { label: "C", text: "folded; remained" },
                { label: "D", text: "folded; remaining" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "兩處皆受 with + O + OC 結構支配。",
                  "第一空：his hands（雙手）是被交叉／背在身後的，屬被動狀態，須用過去分詞 folded。",
                  "第二空：his voice（聲音）持續保持平穩，remain 為不及物連綴動詞，無被動語態，須用現在分詞 remaining。"
                ],
                conceptBasis: "with + O + OC 中被動過去分詞與不及物連綴動詞現在分詞的搭配。",
                optionAnalysis: {
                  A: "錯誤：雙手不會主動折疊其他東西，且 remained 誤將不及物動詞用於被動形態。",
                  B: "錯誤：第一空 hands 與 fold 為被動關係，應填 folded。",
                  C: "錯誤：第二空 remain 為不及物動詞，不可用過去分詞 remained 當補語。",
                  D: "正確：hands 被背在身後用 folded，voice 保持平穩（不及物動詞）用 remaining。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "Night Markets After Midnight",
                meta: "原創短篇｜約 130 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Most visitors know Taiwan's night markets for their sizzling woks and neon crowds, yet a quieter choreography unfolds after midnight. The last customers having departed, vendors lower their metal shutters and wheel carts toward narrow side alleys. Sorting recyclables into color-coded bins, municipal crews sweep the pavement before dawn. Exhausted yet satisfied, stall owners count daily receipts under dim streetlamps while delivery vans already arrive with fresh produce for the morning market. Seen from an upper apartment window, the avenue transforms completely within three hours."
                  }
                ]
              },
              stem: "Which statement is NOT true according to the passage?",
              options: [
                { label: "A", text: "Municipal workers sort recyclables and clean the street before sunrise." },
                { label: "B", text: "Fresh produce for the morning market starts arriving while vendors wrap up." },
                { label: "C", text: "The avenue takes more than half a day to shift from night market to morning street." },
                { label: "D", text: "Vendors close their shutters after the final customers have left." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "本題為反向題（NOT true），須找出與原文矛盾的敘述。",
                  "末句明言：the avenue transforms completely within three hours（街道在三小時內徹底轉變），而非超過半天（more than half a day）。"
                ],
                conceptBasis: "細節核對與獨立分詞構句（The last customers having departed）語意理解。",
                optionAnalysis: {
                  A: "不選（本項符合文意）：對應 Sorting recyclables... municipal crews sweep the pavement before dawn。",
                  B: "不選（本項符合文意）：對應 delivery vans already arrive with fresh produce for the morning market。",
                  C: "正確（本項敘述錯誤／不符合文意）：原文指出街道在三小時內即完成轉換，並非超過半天。",
                  D: "不選（本項符合文意）：對應 The last customers having departed, vendors lower their metal shutters。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "學測／分科寫作偵錯",
              stem: "[超綱延伸] Which of the following sentences is grammatically CORRECT and free of a dangling modifier?",
              options: [
                { label: "A", text: "Hoping to catch the early ferry, our luggage was packed the night before." },
                { label: "B", text: "Having been repaired twice, the mechanic still doubted the engine's reliability." },
                { label: "C", text: "Walking across the campus courtyard, a rare blue magpie caught Leo's attention." },
                { label: "D", text: "Weather permitting, the astronomical club will host a stargazing session on the roof." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "逐句檢驗逗點後主詞是否與分詞片語邏輯相符。",
                  "若主詞不同，必須保留獨立主詞形成獨立分詞構句（如 Weather permitting）。",
                  "其餘三句皆出現主詞錯位：行李不能 hope、技師不是被修理兩次的對象、藍鵲不是在走過中庭（句意指 Leo 走過中庭）。"
                ],
                conceptBasis: "懸垂修飾語（Dangling Modifier）辨識與獨立分詞構句（Absolute Construction）。",
                optionAnalysis: {
                  A: "錯誤：our luggage（行李）無法主動 Hoping to catch the ferry，屬懸垂修飾語。",
                  B: "錯誤：Having been repaired twice 修飾的是引擎，但主詞卻寫成 the mechanic（技師），邏輯錯位。",
                  C: "錯誤：語意是 Leo 走過中庭，但主詞誤寫為 a rare blue magpie。",
                  D: "正確：Weather permitting 為合法獨立分詞構句，保留自身主詞 Weather，無懸垂問題。"
                }
              }
            },
            {
              id: "en-en2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "原創進階閱讀＋獨立分詞",
              passage: {
                title: "Night Markets After Midnight",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Most visitors know Taiwan's night markets for their sizzling woks and neon crowds, yet a quieter choreography unfolds after midnight. The last customers having departed, vendors lower their metal shutters and wheel carts toward narrow side alleys. Sorting recyclables into color-coded bins, municipal crews sweep the pavement before dawn. Exhausted yet satisfied, stall owners count daily receipts under dim streetlamps while delivery vans already arrive with fresh produce for the morning market. Seen from an upper apartment window, the avenue transforms completely within three hours."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the author retain the noun phrase 'The last customers' before 'having departed' in the second sentence?",
              options: [
                { label: "A", text: "Because 'the last customers' is the subject of 'lower their metal shutters'." },
                { label: "B", text: "Because the participial clause and the main clause have different subjects." },
                { label: "C", text: "Because 'depart' is a transitive verb that requires a preceding object." },
                { label: "D", text: "Because omitting 'The last customers' would turn the sentence into passive voice." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "分析句構：The last customers having departed, vendors lower their metal shutters...",
                  "前面分詞動作（depart）的主詞是 The last customers，後面主要子句主詞是 vendors，兩者不同。",
                  "當兩子句主詞不同時，不可省略分詞主詞，必須保留以構成獨立分詞構句（Absolute Construction）。"
                ],
                conceptBasis: "獨立分詞構句（S1 + Having p.p., S2 + V2）之語法成因。",
                optionAnalysis: {
                  A: "錯誤：lower their metal shutters 的主詞是 vendors，並非 customers。",
                  B: "正確：分詞子句與主要子句主詞相異，因此必須保留 The last customers 作為獨立主詞。",
                  C: "錯誤：depart 為不及物動詞，且 The last customers 是邏輯主詞而非受詞。",
                  D: "錯誤：省略主詞不會變成被動語態，而是會造成懸垂修飾語（變成攤販自己先離開）。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二上 Ch2：假設語氣、條件句與虛擬現在式
           ================================================================ */
        {
          id: "en2-1-u2",
          gradeId: "en2",
          gradeLabel: "高二",
          semesterId: "en2-1",
          semesterLabel: "二上",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch2",
          title: "假設語氣、條件句與虛擬現在式",
          subtitle: "Type 0–3 條件句、混合假設、Were/Had/Should 倒裝與建議要求動詞虛擬式",
          examTags: ["假設語氣", "混合假設", "省略if倒裝", "虛擬現在式", "wish/as if"],
          summary: "假設語氣的核心在於「時態退一步表示與事實相反」。熟練掌握四大條件句、跨時間軸的混合假設、正式英文的省略 if 倒裝，以及 insist/suggest 類的虛擬現在式，能大幅提升語意精準度。",
          lessons: {
            basic: {
              focus: "建立條件句 Type 0（真理）、Type 1（未來可能）、Type 2（與現在事實相反）與 Type 3（與過去事實相反）的四象限時態配對。",
              keyPoints: [
                {
                  heading: "四大條件句（Type 0–3）時態退位原則",
                  content: "英文用「動詞時態往過去退一步」標記非真實假設：Type 0 描述科學真理（現在式配現在式）；Type 1 描述未來可能發生的條件（if 子句用現在式代替未來式）；Type 2 與現在事實相反（if 用過去式 / were，主句用 would/could + V）；Type 3 與過去事實相反（if 用 had + p.p.，主句用 would/could have + p.p.）。",
                  formula: "T2: If S + V-ed/were, S + would V  |  T3: If S + had p.p., S + would have p.p.",
                  svgCaption: "條件句 Type 0 至 Type 3 真實度與時態四象限圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大條件句對照圖">
  <defs>
    <marker id="en-en2-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">條件句 Type 0–3 時態配對總覽</text>
  <rect x="20" y="44" width="212" height="82" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="126" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">Type 0：科學真理（真實）</text>
  <text x="126" y="86" text-anchor="middle" font-size="11" fill="#1e293b">If + 現在式 , 現在式</text>
  <text x="126" y="108" text-anchor="middle" font-size="10" fill="#475569">If water reaches 100°C, it boils.</text>
  <rect x="248" y="44" width="212" height="82" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="354" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Type 1：未來可能（真實）</text>
  <text x="354" y="86" text-anchor="middle" font-size="11" fill="#1e293b">If + 現在式 , will + V</text>
  <text x="354" y="108" text-anchor="middle" font-size="10" fill="#475569">If it rains, we will stay inside.</text>
  <rect x="20" y="138" width="212" height="82" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="126" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Type 2：與現在事實相反</text>
  <text x="126" y="180" text-anchor="middle" font-size="11" fill="#1e293b">If + V-ed/were , would + V</text>
  <text x="126" y="202" text-anchor="middle" font-size="10" fill="#475569">If I were you, I would accept it.</text>
  <rect x="248" y="138" width="212" height="82" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="354" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">Type 3：與過去事實相反</text>
  <text x="354" y="180" text-anchor="middle" font-size="11" fill="#1e293b">If + had p.p. , would have p.p.</text>
  <text x="354" y="202" text-anchor="middle" font-size="10" fill="#475569">If he had left earlier, he would have...</text>
  <g class="svg-anno">
    <text x="240" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">口訣：現在相反退「過去」，過去相反退「過去完成（had p.p.）」</text>
  </g>
</svg>`
                },
                {
                  heading: "wish 與 as if / as though 的假設用法",
                  content: "wish（但願）後接名詞子句表示難以實現的願望，時態同樣遵循「退一步」原則：與現在相反用過去式／were（I wish I knew the answer.）；與過去相反用 had + p.p.（She wishes she had studied medicine.）。as if / as though（彷彿）若描述非真實情境也採相同退位規則。",
                  formula: "S + wish + S2 + V-ed/were (現在)  |  had + p.p. (過去)",
                  svgCaption: "wish 願望假設三種時間軸對應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="wish假設用法圖">
  <defs>
    <marker id="en-en2-1-u2-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">wish 後接子句的時態退位規則</text>
  <rect x="24" y="50" width="136" height="120" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="92" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">遺憾過去</text>
  <text x="92" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">had + p.p.</text>
  <text x="92" y="122" text-anchor="middle" font-size="10" fill="#334155">I wish I had</text>
  <text x="92" y="140" text-anchor="middle" font-size="10" fill="#334155">brought a coat.</text>
  <rect x="172" y="50" width="136" height="120" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">不滿現在</text>
  <text x="240" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">V-ed / were</text>
  <text x="240" y="122" text-anchor="middle" font-size="10" fill="#334155">I wish I were</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#334155">taller now.</text>
  <rect x="320" y="50" width="136" height="120" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="388" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">期盼未來改變</text>
  <text x="388" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">would / could + V</text>
  <text x="388" y="122" text-anchor="middle" font-size="10" fill="#334155">I wish it would</text>
  <text x="388" y="140" text-anchor="middle" font-size="10" fill="#334155">stop raining soon.</text>
  <g class="svg-anno">
    <rect x="24" y="190" width="432" height="50" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">注意：It is (high) time + S + V-ed 也採過去式表假設</text>
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#475569">例：It is high time we took action against plastic waste.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 'Because I didn't set an alarm, I missed the bus.' 改寫為與過去事實相反的 If 假設句。"
            },
            standard: {
              focus: "熟練跨時間軸的混合假設（Mixed Conditional）與省略 if 的三種倒裝形式（Were / Had / Should）。",
              keyPoints: [
                {
                  heading: "混合假設（Mixed Conditional）：過去因 × 現在果",
                  content: "學測最常考的進階假設是「過去沒做某事（Type 3 條件），導致現在處於某種狀態（Type 2 結果）」。辨識線索為主要子句常出現 now、today、still 等現在時間副詞。例：If she had taken that scholarship ten years ago, she would be a professor now.",
                  formula: "If + S + had p.p. (過去因), S + would/could + V ... now (現在果)",
                  svgCaption: "混合假設跨時間軸因果連結圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="混合假設時間軸圖">
  <defs>
    <marker id="en-en2-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">混合假設：過去條件 → 現在結果</text>
  <rect x="22" y="54" width="194" height="106" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="119" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">If 子句（Type 3：過去）</text>
  <text x="119" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">had + V-pp</text>
  <text x="119" y="124" text-anchor="middle" font-size="10" fill="#334155">If we had invested</text>
  <text x="119" y="142" text-anchor="middle" font-size="10" fill="#334155">in solar power earlier,</text>
  <line x1="216" y1="107" x2="260" y2="107" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#en-en2-1-u2-s1-arr)"/>
  <rect x="264" y="54" width="194" height="106" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="361" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">主要子句（Type 2：現在）</text>
  <text x="361" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">would / could + V</text>
  <text x="361" y="124" text-anchor="middle" font-size="10" fill="#334155">our energy bills would</text>
  <text x="361" y="142" text-anchor="middle" font-size="10" fill="#334155">be much lower today.</text>
  <g class="svg-anno">
    <rect x="24" y="182" width="432" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">反向混合（現在性格／狀態 → 過去結果）也成立：</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#475569">If he were not so stubborn, he would have apologized yesterday.</text>
  </g>
</svg>`
                },
                {
                  heading: "省略 if 的三種倒裝：Were / Had / Should",
                  content: "在正式寫作與閱讀中，若 if 子句內含有 were、had（過去完成式助動詞）或 should（表「萬一」），可將 if 省略，並直接把該詞移至句首倒裝。注意：只有這三個字可直接省略 if 倒裝，一般過去式動詞（如 knew）不可寫成 × Knew I the truth。",
                  formula: "Were S ...  |  Had S + p.p. ...  |  Should S + V ...",
                  svgCaption: "省略 if 倒裝三軌變換規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="省略if倒裝圖">
  <defs>
    <marker id="en-en2-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">省略 If 的三大倒裝句型</text>
  <rect x="24" y="46" width="432" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="36" y="64" font-size="11" font-weight="700" fill="#1d4ed8">1. Were 倒裝（現在相反 / 未來極不可能）：</text>
  <text x="36" y="82" font-size="11" fill="#1e293b">Were I in your shoes, I would reconsider. (= If I were...)</text>
  <rect x="24" y="102" width="432" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="36" y="120" font-size="11" font-weight="700" fill="#be123c">2. Had 倒裝（過去相反）：</text>
  <text x="36" y="138" font-size="11" fill="#1e293b">Had they checked the data, the error wouldn't have occurred.</text>
  <rect x="24" y="158" width="432" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="36" y="176" font-size="11" font-weight="700" fill="#15803d">3. Should 倒裝（未來萬一）：</text>
  <text x="36" y="194" font-size="11" fill="#1e293b">Should any issue arise, please contact support immediately.</text>
  <g class="svg-anno">
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">否定倒裝不可縮寫：Had he not helped us（× Hadn't he helped us）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 'If it had not been for your guidance, I would have failed.' 改寫為省略 if 的倒裝句。"
            },
            advanced: {
              focus: "掌握虛擬現在式（Mandative Subjunctive）的動詞與形容詞觸發詞，以及無 if 隱含條件句（But for / Without / Otherwise）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 虛擬現在式（建議、要求、命令、必要）",
                  content: "在表達「建議（suggest / recommend / propose）」、「要求（demand / require / request / insist）」、「命令（order / command）」或「重要／必要（essential / vital / imperative / necessary）」的 that 子句中，無論主詞是第三人稱單數或過去時態，子句動詞一律用「(should) + 原形動詞 V」（被動為 (should) be + p.p.，否定為 not + V）。例：The committee recommended that the policy be revised immediately.",
                  formula: "suggest / insist / vital + that + S + (should) + V / be p.p.",
                  svgCaption: "虛擬現在式觸發詞與 that 子句原形動詞規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虛擬現在式結構圖">
  <defs>
    <marker id="en-en2-1-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">虛擬現在式（Mandative Subjunctive）</text>
  <rect x="20" y="50" width="170" height="122" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="105" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">四大類觸發詞</text>
  <text x="105" y="94" text-anchor="middle" font-size="11" fill="#334155">建議：suggest, recommend</text>
  <text x="105" y="114" text-anchor="middle" font-size="11" fill="#334155">要求：insist, demand, urge</text>
  <text x="105" y="134" text-anchor="middle" font-size="11" fill="#334155">命令：order, command</text>
  <text x="105" y="154" text-anchor="middle" font-size="11" fill="#334155">必要：vital, imperative</text>
  <line x1="190" y1="111" x2="226" y2="111" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en2-1-u2-a1-arr)"/>
  <rect x="230" y="50" width="230" height="122" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="345" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">that + S + (should) + 原形 V</text>
  <text x="345" y="96" text-anchor="middle" font-size="11" fill="#1e293b">主動：...that he attend on time.</text>
  <text x="345" y="118" text-anchor="middle" font-size="11" fill="#1e293b">被動：...that data be verified.</text>
  <text x="345" y="140" text-anchor="middle" font-size="11" fill="#1e293b">否定：...that she not leave early.</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">高階陷阱：suggest =「暗示」、insist =「堅持某事實」時不用虛擬式！</text>
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#334155">例：The footprint suggested that someone had entered the room.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 隱含假設：But for / Without / Otherwise",
                  content: "假設語氣不一定出現 if！介系詞片語 But for + N（若非…）與 Without + N（若沒有…）可直接取代 If it were not for...（現在相反）或 If it had not been for...（過去相反）；副詞 otherwise（否則）則常承接前句事實，引導後方與事實相反的假設結果。",
                  formula: "But for / Without + N, S + would V / would have p.p.",
                  svgCaption: "隱含假設轉換對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="隱含假設結構圖">
  <defs>
    <marker id="en-en2-1-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">無 If 隱含假設：看主句助動詞判別時態</text>
  <rect x="24" y="48" width="144" height="114" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="96" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">But for + N</text>
  <text x="96" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Without + N</text>
  <text x="96" y="126" text-anchor="middle" font-size="10" fill="#334155">本身無時態標記</text>
  <text x="96" y="144" text-anchor="middle" font-size="10" fill="#334155">須看主句決定</text>
  <line x1="168" y1="84" x2="212" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u2-a2-arr)"/>
  <line x1="168" y1="126" x2="212" y2="136" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-1-u2-a2-arr)"/>
  <rect x="218" y="48" width="238" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="337" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">現在相反：would + V</text>
  <text x="337" y="88" text-anchor="middle" font-size="10" fill="#334155">Without sunlight, plants would die.</text>
  <rect x="218" y="110" width="238" height="52" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="337" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">過去相反：would have p.p.</text>
  <text x="337" y="150" text-anchor="middle" font-size="10" fill="#334155">But for the helmet, he would have...</text>
  <g class="svg-anno">
    <rect x="24" y="182" width="432" height="56" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">otherwise 隱含假設例句：</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#1e293b">We left early; otherwise, we would have been stuck in traffic.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "比較 'The witness insisted that the driver had run the red light.' 與 'The judge insisted that the driver pay a fine.' 為何時態不同？"
            }
          },
          confusions: [
            {
              title: "suggest / insist 的「建議要求」vs「暗示堅持事實」",
              compareTable: {
                headers: ["動詞語意", "是否為虛擬現在式", "that 子句動詞型態", "例句"],
                rows: [
                  ["suggest = 建議", "是（虛擬式）", "(should) + 原形 V", "She suggested that he take a break."],
                  ["suggest = 暗示／顯示", "否（陳述事實）", "依實際時態變化", "His pale face suggested that he was ill."],
                  ["insist = 堅持要求（做某事）", "是（虛擬式）", "(should) + 原形 V", "They insisted that the contract be signed."],
                  ["insist = 堅稱（某事實為真）", "否（陳述事實）", "依實際時態變化", "He insisted that he had never met her."]
                ]
              },
              trapAlert: "看到 suggest 或 insist 切勿反射性填原形動詞！務必先判斷句意是「要求／建議未來行為」還是「陳述／暗示既成事實」。"
            },
            {
              title: "If only 與 Only if 的結構差異",
              compareTable: {
                headers: ["片語", "語意功能", "句法特徵", "例句"],
                rows: [
                  ["If only...", "要是…就好了（＝wish）", "引導感嘆假設句，常單獨成句，不倒裝", "If only I had listened to your advice!"],
                  ["Only if...", "唯有在…的情況下", "置句首時，主要子句須倒裝", "Only if you pass the test will you qualify."]
                ]
              },
              trapAlert: "If only 表達強烈願望（同 wish）；Only if 表達唯一條件，放句首會觸發主要子句部分倒裝。"
            }
          ],
          questions: [
            {
              id: "en-en2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎文法",
              stem: "If the museum ______ open on Mondays, we would visit the calligraphy exhibition this afternoon.",
              options: [
                { label: "A", text: "were" },
                { label: "B", text: "is" },
                { label: "C", text: "had been" },
                { label: "D", text: "would be" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "觀察主要子句：we would visit ... this afternoon，屬於與現在事實相反的 Type 2 假設。",
                  "Type 2 假設的 if 子句須用過去式，be 動詞在正式假設語氣中一律用 were。"
                ],
                conceptBasis: "Type 2 假設語氣（If + S + were, S + would + V）。",
                optionAnalysis: {
                  A: "正確：與現在事實相反（博物館週一休館），be 動詞用 were。",
                  B: "錯誤：現在式 is 用於 Type 1 真實條件，與後句 would visit 衝突。",
                  C: "錯誤：had been 用於與過去事實相反的 Type 3。",
                  D: "錯誤：if 條件子句內不可直接用 would 表假設結果。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎文法",
              stem: "Marcus regrets turning down the internship in Osaka. He wishes he ______ the offer last summer.",
              options: [
                { label: "A", text: "accepted" },
                { label: "B", text: "would accept" },
                { label: "C", text: "accepts" },
                { label: "D", text: "had accepted" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "時間副詞 last summer 明確指向「過去」。",
                  "wish 表達對過去已發生之事的遺憾，子句動詞須退位為過去完成式 had + p.p.。"
                ],
                conceptBasis: "wish + S + had + p.p. 表與過去事實相反之願望。",
                optionAnalysis: {
                  A: "錯誤：過去式 accepted 用於與「現在」事實相反的 wish 子句。",
                  B: "錯誤：would accept 用於對未來的期盼，無法搭配 last summer。",
                  C: "錯誤：wish 後不接現在式陳述假設。",
                  D: "正確：對去年夏天拒絕實習感到後悔，與過去相反用 had accepted。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻句型",
              stem: "If the coastal town ______ stronger seawalls twenty years ago, residents ______ facing severe flooding today.",
              options: [
                { label: "A", text: "built; would not have been" },
                { label: "B", text: "had built; would not be" },
                { label: "C", text: "had built; would not have been" },
                { label: "D", text: "would build; are not" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "條件子句時間為 twenty years ago（過去），與過去相反須用 Type 3 的 had built。",
                  "主要子句時間為 today（現在），與現在相反須用 Type 2 的 would not be (+ V-ing)。",
                  "此為「過去因 × 現在果」的混合假設。"
                ],
                conceptBasis: "混合假設（Mixed Conditional）：If + had p.p., S + would + V (now/today)。",
                optionAnalysis: {
                  A: "錯誤：前後時態顛倒，twenty years ago 須用 had built，today 須用 would not be。",
                  B: "正確：精準配合過去條件（had built）與現在進行結果（would not be facing）。",
                  C: "錯誤：後句 would not have been 用於過去結果，與時間副詞 today 衝突。",
                  D: "錯誤：if 子句不可用 would build，且後句未用假設語氣。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "What If Antibiotics Had Never Been Discovered?",
                meta: "原創短篇｜約 140 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Before Alexander Fleming noticed a mold inhibiting bacteria in 1928, even a minor scratch could turn fatal. Had penicillin not been mass-produced in the 1940s, modern surgery, organ transplants, and chemotherapy would be far too risky to perform today. Yet medical historians warn that we should not take this triumph for granted. Because antibiotics have been overprescribed for decades, drug-resistant bacteria are spreading rapidly. Public health experts now urge that hospitals restrict unnecessary prescriptions and that farmers reduce routine antibiotic use in livestock. Without coordinated global action, humanity could drift back toward a pre-antibiotic era."
                  }
                ]
              },
              stem: "What does the sentence 'Had penicillin not been mass-produced in the 1940s, modern surgery... would be far too risky to perform today' imply?",
              options: [
                { label: "A", text: "Penicillin was never mass-produced until recent decades." },
                { label: "B", text: "Modern surgery is currently impossible to perform safely." },
                { label: "C", text: "The 1940s mass production of penicillin made today's complex surgeries feasible." },
                { label: "D", text: "Alexander Fleming opposed the use of penicillin in chemotherapy." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "拆解省略 if 的混合假設：Had penicillin not been mass-produced in the 1940s (= If penicillin had not been...)。",
                  "反推事實：盤尼西林在 1940 年代確實量產了，因此今日的現代手術與化療才得以安全進行。"
                ],
                conceptBasis: "省略 if 倒裝與混合假設之事實反推能力。",
                optionAnalysis: {
                  A: "錯誤：假設與事實相反，事實是盤尼西林在 1940 年代即已量產。",
                  B: "錯誤：原文說「若無盤尼西林，今日手術才會太危險」，實則今日手術是可行的。",
                  C: "正確：精準反推出 1940 年代盤尼西林量產使今日複雜手術成為可能。",
                  D: "錯誤：原文完全未提 Fleming 反對化療。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "What If Antibiotics Had Never Been Discovered?",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Before Alexander Fleming noticed a mold inhibiting bacteria in 1928, even a minor scratch could turn fatal. Had penicillin not been mass-produced in the 1940s, modern surgery, organ transplants, and chemotherapy would be far too risky to perform today. Yet medical historians warn that we should not take this triumph for granted. Because antibiotics have been overprescribed for decades, drug-resistant bacteria are spreading rapidly. Public health experts now urge that hospitals restrict unnecessary prescriptions and that farmers reduce routine antibiotic use in livestock. Without coordinated global action, humanity could drift back toward a pre-antibiotic era."
                  }
                ]
              },
              stem: "Why does the author use the base verb 'restrict' and 'reduce' after 'experts now urge that'?",
              options: [
                { label: "A", text: "To express a strong recommendation using the subjunctive mood." },
                { label: "B", text: "To report a historical event that ended in the 1940s." },
                { label: "C", text: "To show that hospitals have already eliminated all prescriptions." },
                { label: "D", text: "To introduce a passive voice construction without an auxiliary verb." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "動詞 urge（力促、敦促）屬於「建議／要求」類動詞，後方 that 子句採用虛擬現在式 (should) + 原形動詞。",
                  "此用法表達專家強烈建議採取的行動，並非陳述已完成的事實。"
                ],
                conceptBasis: "虛擬現在式（urge that S + (should) + V）之語用功能。",
                optionAnalysis: {
                  A: "正確：urge 引導虛擬現在式，以原形動詞表達強烈呼籲與建議。",
                  B: "錯誤：並非報導 1940 年代的歷史事件。",
                  C: "錯誤：虛擬式表達「應該要做」，不代表醫院已經消除所有處方。",
                  D: "錯誤：restrict 與 reduce 皆為主動語態，並非被動。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "Designing Resilient Power Grids",
                meta: "原創短篇｜約 130 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "When an ice storm severed high-voltage lines across the northern valley last winter, most towns went dark for three days. However, one hillside community kept its clinic and grocery store running smoothly. Its secret was a neighborhood microgrid powered by rooftop solar panels and shared batteries. Should a regional blackout occur again, the system automatically disconnects from the main grid and operates as an energy island. But for that early investment approved by local voters five years ago, elderly residents in the valley would have faced dangerous freezing temperatures."
                  }
                ]
              },
              stem: "According to the passage, what happens if a regional power outage strikes the hillside community again?",
              options: [
                { label: "A", text: "The community must wait three days for utility crews to repair the main lines." },
                { label: "B", text: "Local voters will have to approve an emergency battery purchase." },
                { label: "C", text: "Its microgrid separates from the main grid and runs independently." },
                { label: "D", text: "Only the grocery store receives electricity while the clinic shuts down." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位省略 if 的未來假設句：Should a regional blackout occur again, the system automatically disconnects from the main grid and operates as an energy island.",
                  "Should 置句首相當於 If a regional blackout should occur again（萬一區域停電再度發生），系統會自動脫離主電網並獨立運作。"
                ],
                conceptBasis: "省略 if 之 Should 倒裝句構閱讀理解。",
                optionAnalysis: {
                  A: "錯誤：停電三天的是其他城鎮，而非這座山坡社區。",
                  B: "錯誤：選民五年前就已核准該投資，不需重新表決。",
                  C: "正確：對應 disconnects from the main grid and operates as an energy island。",
                  D: "錯誤：診所與雜貨店皆順利維持供電。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階虛擬式辨析",
              stem: "[超綱延伸] The laboratory report suggested that the water sample ______ heavy metals, so the city council demanded that the factory ______ its discharge immediately.",
              options: [
                { label: "A", text: "contain; halt" },
                { label: "B", text: "contained; halted" },
                { label: "C", text: "contain; halted" },
                { label: "D", text: "contained; halt" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一空：The laboratory report suggested（實驗室報告「顯示／暗示」）水樣本含有重金屬，此處 suggest 為「顯示事實」而非建議，故依主要子句過去式時態一致填 contained。",
                  "第二空：the city council demanded（市議會「要求」）工廠立即停止排放，此處為強制要求，須用虛擬現在式原形動詞 halt。"
                ],
                conceptBasis: "suggest（暗示事實 vs 建議）與 demand（要求虛擬式）之雙重語意辨析。",
                optionAnalysis: {
                  A: "錯誤：第一空報告只是顯示事實，不可誤用虛擬原形 contain。",
                  B: "錯誤：第二空 demand 表要求，子句須用虛擬原形 halt 而非過去式 halted。",
                  C: "錯誤：兩空規則完全寫反。",
                  D: "正確：第一空陳述事實用 contained，第二空虛擬要求用 halt。"
                }
              }
            },
            {
              id: "en-en2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "原創進階閱讀＋隱含假設",
              passage: {
                title: "Designing Resilient Power Grids",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "When an ice storm severed high-voltage lines across the northern valley last winter, most towns went dark for three days. However, one hillside community kept its clinic and grocery store running smoothly. Its secret was a neighborhood microgrid powered by rooftop solar panels and shared batteries. Should a regional blackout occur again, the system automatically disconnects from the main grid and operates as an energy island. But for that early investment approved by local voters five years ago, elderly residents in the valley would have faced dangerous freezing temperatures."
                  }
                ]
              },
              stem: "[超綱延伸] Which clause can accurately replace 'But for that early investment' in the last sentence without changing the grammar or meaning?",
              options: [
                { label: "A", text: "If it were not for that early investment" },
                { label: "B", text: "Had it not been for that early investment" },
                { label: "C", text: "Should it not be for that early investment" },
                { label: "D", text: "Unless there was that early investment" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視末句主要子句時態：would have faced（Type 3，與過去事實相反）。",
                  "因此 But for that early investment 相當於 If it had not been for that early investment，省略 if 倒裝即為 Had it not been for that early investment。"
                ],
                conceptBasis: "But for + N 與 Had it not been for + N 之等價轉換。",
                optionAnalysis: {
                  A: "錯誤：If it were not for 用於與現在事實相反，與後句 would have faced 時態不合。",
                  B: "正確：Had it not been for 對應過去相反假設，與 would have faced 完美匹配。",
                  C: "錯誤：Should 用於未來萬一假設，與去年冬天的過去事件不符。",
                  D: "錯誤：Unless + 過去式無法正確構成與過去相反的 Type 3 假設句。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二上 Ch3：轉承語、指代銜接與文意選填／篇章結構
           ================================================================ */
        {
          id: "en2-1-u3",
          gradeId: "en2",
          gradeLabel: "高二",
          semesterId: "en2-1",
          semesterLabel: "二上",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch3",
          title: "轉承語、指代銜接與文意選填／篇章結構",
          subtitle: "Cohesion & Coherence、轉折讓步訊號詞、代名詞回指與 5 選 4 段落邏輯",
          examTags: ["轉承語", "連接詞與介系詞", "篇章結構", "指代銜接", "文意選填"],
          summary: "篇章結構與文意選填不是靠「順不順」猜答案，而是透過轉承語（邏輯方向）、代名詞與定冠詞 the（回指線索）以及同義替換（詞彙鏈）鎖定唯一合理的句子位置。",
          lessons: {
            basic: {
              focus: "熟記四大邏輯轉承語家族（轉折讓步、因果推論、遞進舉例、對比條件），並嚴格區分「連接詞、連接副詞、介系詞」的句法位置。",
              keyPoints: [
                {
                  heading: "三大詞性壁壘：連接詞 vs 連接副詞 vs 介系詞",
                  content: "學測綜合測驗最愛考「語意相同但詞性不同」的轉承詞：(1) 從屬連接詞（Although / Because）直接接完整子句（S+V）；(2) 介系詞（Despite / Due to）只能接名詞或 V-ing；(3) 連接副詞（However / Therefore / Nevertheless）不能單靠逗點連接兩句，前面須有句點或分號（; however,）。",
                  formula: "Conj. + S V  |  Prep. + N/V-ing  |  S V; Adv., S V",
                  svgCaption: "轉折與因果三大詞性句法位置對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="轉承詞三大詞性對照圖">
  <defs>
    <marker id="en-en2-1-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">同義轉承詞的三大詞性壁壘</text>
  <rect x="20" y="46" width="138" height="132" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="89" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">連接詞 Conj.</text>
  <text x="89" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">+ 完整子句 S+V</text>
  <text x="89" y="114" text-anchor="middle" font-size="10" fill="#334155">Although / Though</text>
  <text x="89" y="134" text-anchor="middle" font-size="10" fill="#334155">Because / Since</text>
  <text x="89" y="154" text-anchor="middle" font-size="10" fill="#334155">While / Whereas</text>
  <rect x="171" y="46" width="138" height="132" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">介系詞 Prep.</text>
  <text x="240" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">+ 名詞 / V-ing</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#334155">Despite / In spite of</text>
  <text x="240" y="134" text-anchor="middle" font-size="10" fill="#334155">Due to / Because of</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#334155">Instead of / Unlike</text>
  <rect x="322" y="46" width="138" height="132" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="391" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">連接副詞 Adv.</text>
  <text x="391" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">獨立句 / 分號後</text>
  <text x="391" y="114" text-anchor="middle" font-size="10" fill="#334155">However / Yet</text>
  <text x="391" y="134" text-anchor="middle" font-size="10" fill="#334155">Therefore / Thus</text>
  <text x="391" y="154" text-anchor="middle" font-size="10" fill="#334155">Moreover / Instead</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="48" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">致命錯誤：× It rained, however, we went out.（逗點不能連兩句）</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#334155">正確寫法：It rained; however, we went out. / Despite the rain, we went out.</text>
  </g>
</svg>`
                },
                {
                  heading: "四大邏輯訊號詞地圖（同向 vs 反向）",
                  content: "閱讀長文時，轉承語是文章的路標：同向遞進（Furthermore / In addition / Likewise）代表論點延續；因果結果（Consequently / As a result / Hence）代表前因後果；反向轉折（Nevertheless / On the contrary / Conversely）代表觀點翻轉，常是學測主旨與態度題的出題熱區。",
                  formula: "同向(+)：Moreover / Thus  |  反向(-)：However / Conversely",
                  svgCaption: "篇章邏輯訊號詞四象限導航圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大邏輯訊號詞圖">
  <defs>
    <marker id="en-en2-1-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">篇章邏輯路標：判斷前後句方向</text>
  <rect x="24" y="46" width="208" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="128" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">遞進／補充（＋）</text>
  <text x="128" y="90" text-anchor="middle" font-size="11" fill="#1e293b">Furthermore / Moreover</text>
  <text x="128" y="110" text-anchor="middle" font-size="11" fill="#1e293b">In addition / Likewise</text>
  <rect x="248" y="46" width="208" height="84" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="352" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">因果／推論（→）</text>
  <text x="352" y="90" text-anchor="middle" font-size="11" fill="#1e293b">Consequently / Therefore</text>
  <text x="352" y="110" text-anchor="middle" font-size="11" fill="#1e293b">As a result / Hence</text>
  <rect x="24" y="142" width="208" height="84" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="128" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">轉折／讓步（↔）</text>
  <text x="128" y="186" text-anchor="middle" font-size="11" fill="#1e293b">However / Nevertheless</text>
  <text x="128" y="206" text-anchor="middle" font-size="11" fill="#1e293b">Nonetheless / Still</text>
  <rect x="248" y="142" width="208" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="352" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">對比／舉例（≠ / e.g.）</text>
  <text x="352" y="186" text-anchor="middle" font-size="11" fill="#1e293b">In contrast / Conversely</text>
  <text x="352" y="206" text-anchor="middle" font-size="11" fill="#1e293b">For instance / Namely</text>
  <g class="svg-anno">
    <text x="240" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">速讀技巧：轉折詞（However / Yet）後的句子往往才是作者真正立場</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何 'Despite she trained hard, she lost the match.' 是錯句？請用兩種方式改寫正確。"
            },
            standard: {
              focus: "掌握篇章結構 5 選 4 的三大解題錨點：代名詞回指（this/these/such）、冠詞推進（a → the）與詞彙同義鏈（Lexical Chain）。",
              keyPoints: [
                {
                  heading: "篇章結構三錨點：指代、冠詞與同義詞彙鏈",
                  content: "解篇章結構題時，先劃出選項中的「指代錨點」：若選項出現 This phenomenon、Such measures 或 They，其正前方必有對應的單數現象、複數措施或人物；若選項首次介紹某概念用 a new sensor，後續段落再提時會轉為 the sensor。同時追蹤同義改寫（如 urban heat → rising city temperatures）即可精準定位。",
                  formula: "先行詞 (a N / 概念)  ===>  回指錨點 (the N / this + 抽象名詞 / They)",
                  svgCaption: "篇章銜接指代與詞彙鏈對應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="篇章指代銜接圖">
  <defs>
    <marker id="en-en2-1-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">篇章結構解題：三層銜接錨點</text>
  <rect x="24" y="48" width="432" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="36" y="66" font-size="11" font-weight="700" fill="#0369a1">前句（先行詞）：</text>
  <text x="36" y="84" font-size="11" fill="#1e293b">Cities are replacing dark asphalt with reflective coatings.</text>
  <line x1="240" y1="92" x2="240" y2="116" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en2-1-u3-s1-arr)"/>
  <rect x="24" y="120" width="432" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="36" y="140" font-size="11" font-weight="700" fill="#15803d">目標句（回指＋推進）：</text>
  <text x="36" y="160" font-size="11" fill="#1e293b">This simple shift (= replacing...) lowers street heat by 3°C.</text>
  <g class="svg-anno">
    <rect x="24" y="190" width="136" height="52" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="92" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">1. 指示代名詞</text>
    <text x="92" y="229" text-anchor="middle" font-size="10" fill="#334155">This shift / These</text>
    <rect x="172" y="190" width="136" height="52" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">2. 冠詞推進</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#334155">a coating → the</text>
    <rect x="320" y="190" width="136" height="52" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
    <text x="388" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">3. 同義替換鏈</text>
    <text x="388" y="229" text-anchor="middle" font-size="10" fill="#334155">asphalt → street</text>
  </g>
</svg>`
                },
                {
                  heading: "文意選填兩階段秒殺法：先判詞性、再對語意",
                  content: "面對學測 10 選 10 文意選填，切忌從頭硬塞！先將選項依字尾與功能分群（名詞、動詞原型/過去式/分詞、形容詞、副詞），再檢視空格前後的句法位置（如 the ___ of 必為名詞；be ___ to 可能是形容詞或被動分詞），瞬間將候選數從 10 個縮減至 2–3 個，最後再依上下文語意精準決選。",
                  formula: "Step 1 空格詞性定位 (POS)  →  Step 2 搭配詞與語意收斂 (Collocation)",
                  svgCaption: "文意選填詞性篩選與語意收斂漏斗圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文意選填兩階段策略圖">
  <defs>
    <marker id="en-en2-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文意選填兩階段漏斗解題法</text>
  <rect x="34" y="46" width="412" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Stage 1：10 個選項先分詞性（N / V / Adj / Adv / V-ing / V-pp）</text>
  <text x="240" y="83" text-anchor="middle" font-size="10" fill="#334155">特別留意兼跨兩詞性的字（如 decline 可為 N/V；present 可為 N/V/Adj）</text>
  <line x1="240" y1="90" x2="240" y2="112" stroke="#475569" stroke-width="2" marker-end="url(#en-en2-1-u3-s2-arr)"/>
  <rect x="74" y="116" width="332" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Stage 2：看空格前後標記鎖定詞性（候選 10 → 2~3）</text>
  <text x="240" y="153" text-anchor="middle" font-size="10" fill="#334155">a/the + [Adj] + N  |  Adv + Adj/V  |  Prep + N/V-ing</text>
  <line x1="240" y1="160" x2="240" y2="182" stroke="#475569" stroke-width="2" marker-end="url(#en-en2-1-u3-s2-arr)"/>
  <g class="svg-anno">
    <rect x="114" y="186" width="252" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="240" y="207" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">Stage 3：搭配詞＋語意正負向決選</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#334155">檢核介系詞搭配（contribute to / rely on）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在篇章結構題中，若某選項開頭為 'Such skepticism, however, faded once the clinical trials succeeded.'，其前一句最可能包含什麼內容？"
            },
            advanced: {
              focus: "剖析段落宏觀結構（問題—解決、主張—反駁、時間演進）與「語篇外殼名詞（Shell Nouns）」在跨段銜接中的高階功能。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 語篇外殼名詞（Shell Nouns）的跨句打包力",
                  content: "學術與報刊文章常用「this/these + 抽象名詞」（如 this dilemma, this breakthrough, such oversight, this paradox）把前文一整句甚至一整段複雜敘述「打包」成單一名詞主詞，藉此流暢過渡到下一論點。辨識外殼名詞的情感色彩（正面 breakthrough vs 負面 flaw vs 中性 phenomenon）能快速排除篇章干擾選項。",
                  formula: "[前段複雜敘述]  ===>  This + Shell Noun (dilemma / shift / paradox) + V",
                  svgCaption: "語篇外殼名詞跨句打包與情感篩選圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="語篇外殼名詞圖">
  <defs>
    <marker id="en-en2-1-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">語篇外殼名詞（Shell Nouns）打包銜接</text>
  <rect x="24" y="46" width="432" height="52" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="240" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">前文：AI speeds up medical scans, yet raises privacy risks.</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" fill="#475569">（同時存在利益與風險 → 構成「兩難」局面）</text>
  <line x1="240" y1="98" x2="240" y2="122" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en2-1-u3-a1-arr)"/>
  <rect x="24" y="126" width="432" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">To resolve this dilemma, hospitals adopt local encryption.</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="136" height="54" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
    <text x="92" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">正向外殼詞</text>
    <text x="92" y="226" text-anchor="middle" font-size="10" fill="#334155">breakthrough / asset</text>
    <rect x="172" y="186" width="136" height="54" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
    <text x="240" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">負向／衝突詞</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#334155">dilemma / drawback</text>
    <rect x="320" y="186" width="136" height="54" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
    <text x="388" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">中性歸納詞</text>
    <text x="388" y="226" text-anchor="middle" font-size="10" fill="#334155">trend / approach</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 段落宏觀脈絡：舊資訊→新資訊（Given-New Principle）",
                  content: "連貫的英文段落多遵守「舊資訊在前、新資訊在後」原則：前一句尾端拋出的新概念（New），常成為下一句開頭的主詞或話題（Given），形成鋸齒狀的資訊推進鏈。當某個候選句突然跳到未鋪陳的新名詞，或把後句才首次定義的概念提前寫出，即可判定位置錯誤。",
                  formula: "S1: [Given A] → [New B]  |  S2: [Given B] → [New C]",
                  svgCaption: "Given-New 資訊鏈鋸齒推進示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Given-New資訊鏈圖">
  <defs>
    <marker id="en-en2-1-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Given → New 段落資訊推進鏈</text>
  <rect x="30" y="48" width="170" height="38" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <text x="115" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">S1 句首：Urban sprawl</text>
  <line x1="200" y1="67" x2="262" y2="67" stroke="#0284c7" stroke-width="1.5" marker-end="url(#en-en2-1-u3-a2-arr)"/>
  <rect x="268" y="48" width="182" height="38" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="359" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">S1 句尾：fragments habitats</text>
  <line x1="340" y1="86" x2="140" y2="118" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#en-en2-1-u3-a2-arr)"/>
  <rect x="30" y="122" width="170" height="38" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="115" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">S2 句首：Such fragmentation</text>
  <line x1="200" y1="141" x2="262" y2="141" stroke="#0284c7" stroke-width="1.5" marker-end="url(#en-en2-1-u3-a2-arr)"/>
  <rect x="268" y="122" width="182" height="38" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>
  <text x="359" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">S2 句尾：blocks wildlife routes</text>
  <g class="svg-anno">
    <rect x="24" y="182" width="432" height="58" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">實戰檢核：空格「前一句的尾巴」＋「後一句的開頭」雙向夾擊</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#475569">只要候選句能同時接住前尾（Given）又鋪墊後頭（New），即是唯一正解</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "如何區分篇章結構中兩個都看似談同主題的選項？請舉出兩項結構驗證線索。"
            }
          },
          confusions: [
            {
              title: "In contrast 與 On the contrary 的細微差異",
              compareTable: {
                headers: ["片語", "邏輯功能", "使用前提", "例句"],
                rows: [
                  ["In contrast / By contrast", "比較兩者不同（對比）", "前後皆為事實，並列比較 A 與 B 的差異", "Northern regions are dry; in contrast, southern valleys receive heavy rain."],
                  ["On the contrary", "反駁前文誤解（恰恰相反）", "前句通常為否定或錯誤假設，後句提出相反事實反駁", "The project did not fail; on the contrary, it exceeded every goal."]
                ]
              },
              trapAlert: "兩者中文常都翻成「相反地」，但 On the contrary 專用於「推翻前句說法」，並列對比兩組資料時應選 In contrast。"
            },
            {
              title: "besides vs except / apart from 的包含關係",
              compareTable: {
                headers: ["詞彙", "邏輯意義", "是否包含該項", "例句"],
                rows: [
                  ["besides (+ N / 句首副詞)", "除…之外（還有）", "包含（加法 ＋）", "Besides French, she speaks fluent Spanish."],
                  ["except (+ N)", "除…之外（不包括）", "排除（減法 －）", "Everyone attended the meeting except Tom."],
                  ["instead of (+ N/V-ing)", "取代／而不是", "二選一替代", "We walked instead of taking a cab."]
                ]
              },
              trapAlert: "besides 當副詞放句首（Besides, ...）表「此外（＝Moreover）」；不可與 beside（在…旁邊）混淆。"
            }
          ],
          questions: [
            {
              id: "en-en2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎轉承語",
              stem: "______ the steep ticket prices, the weekend symphony concert sold out within twenty minutes.",
              options: [
                { label: "A", text: "Although" },
                { label: "B", text: "However" },
                { label: "C", text: "Despite" },
                { label: "D", text: "Because of" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "先判邏輯：票價昂貴 vs 二十分鐘完售，屬「讓步／轉折」關係，先排除因果類。",
                  "再判詞性：空格後為名詞片語 the steep ticket prices（無動詞），須填介系詞 Despite。"
                ],
                conceptBasis: "讓步介系詞 Despite + 名詞片語。",
                optionAnalysis: {
                  A: "錯誤：Although 為從屬連接詞，後方須接完整主詞與動詞。",
                  B: "錯誤：However 為副詞，無法直接支配名詞片語當受詞。",
                  C: "正確：Despite 為介系詞，表「儘管」，後方接名詞片語完全合乎語法與語意。",
                  D: "錯誤：Because of 表因果（「因為票價貴而賣光」），邏輯相反。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎轉承語",
              stem: "The new ferry route cuts commuting time in half; ______, it reduces carbon emissions along the coast.",
              options: [
                { label: "A", text: "nevertheless" },
                { label: "B", text: "furthermore" },
                { label: "C", text: "otherwise" },
                { label: "D", text: "on the contrary" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "前句陳述優點一（通勤時間減半），後句補充優點二（減少沿岸碳排）。",
                  "兩句皆為正向優點，屬同向遞進關係，須選 furthermore（此外／再者）。"
                ],
                conceptBasis: "同向遞進連接副詞之語意判別。",
                optionAnalysis: {
                  A: "錯誤：nevertheless 表轉折（「然而」），與兩項並列優點不符。",
                  B: "正確：furthermore 表同向遞進補充另一項好處。",
                  C: "錯誤：otherwise 表「否則」，用於提出反面後果。",
                  D: "錯誤：on the contrary 用於反駁前句，此處無反駁關係。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創篇章結構微測驗",
              passage: {
                title: "Why Quiet Carriages Work",
                meta: "原創短篇｜約 135 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Commuter trains in several European countries designate specific coaches as 'quiet zones' where phone calls and loud conversations are discouraged. [  BLANK  ] Passengers who accidentally speak above a whisper rarely need a conductor to intervene; a polite glance from fellow riders usually restores silence. Researchers studying public transit behavior note that clear visual signs reduce social awkwardness by making expectations explicit. Consequently, travelers who wish to read or rest gravitate toward these carriages, while those wanting to chat choose regular seats, minimizing friction for everyone."
                  }
                ]
              },
              stem: "Which sentence best fits the [ BLANK ] in the passage?",
              options: [
                { label: "A", text: "Interestingly, these zones rely more on social norms than on strict fines." },
                { label: "B", text: "Ticket inspectors issue heavy penalties to anyone carrying a smartphone." },
                { label: "C", text: "High-speed rail construction costs have doubled over the past decade." },
                { label: "D", text: "Therefore, most commuters have abandoned trains in favor of private cars." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "看前句尾巴：介紹 quiet zones（靜音車廂）。",
                  "看後句開頭：很少需要列車長介入，乘客彼此禮貌的一瞥就能恢復安靜（social norms 社會規範）。",
                  "唯一同時承接 these zones（回指 quiet zones）並鋪墊「靠社會規範而非嚴格罰款」的選項為第一項。"
                ],
                conceptBasis: "篇章結構之指示詞回指（these zones）與前後句因果邏輯夾擊。",
                optionAnalysis: {
                  A: "正確：these zones 回指前句 quiet zones，且 social norms 精準引出後句「乘客互相提醒而非列車長開罰」。",
                  B: "錯誤：與後句「很少需要列車長介入」直接矛盾。",
                  C: "錯誤：高鐵造價與靜音車廂運作機制完全離題。",
                  D: "錯誤：原文探討靜音車廂如何成功減少摩擦，並非通勤族棄搭火車。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創篇章指代理解",
              passage: {
                title: "Why Quiet Carriages Work",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Commuter trains in several European countries designate specific coaches as 'quiet zones' where phone calls and loud conversations are discouraged. Passengers who accidentally speak above a whisper rarely need a conductor to intervene; a polite glance from fellow riders usually restores silence. Researchers studying public transit behavior note that clear visual signs reduce social awkwardness by making expectations explicit. Consequently, travelers who wish to read or rest gravitate toward these carriages, while those wanting to chat choose regular seats, minimizing friction for everyone."
                  }
                ]
              },
              stem: "In the last sentence, what does the word 'those' refer to?",
              options: [
                { label: "A", text: "Clear visual signs" },
                { label: "B", text: "Public transit researchers" },
                { label: "C", text: "Quiet carriages" },
                { label: "D", text: "Travelers" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "觀察平行對比結構：travelers who wish to read or rest ... while those wanting to chat ...。",
                  "代名詞 those 替代前文複數名詞 travelers，避免重複，意指「想要聊天的旅客」。"
                ],
                conceptBasis: "對比句中複數指代詞 those 的回指對象判斷。",
                optionAnalysis: {
                  A: "錯誤：標誌不會「想要聊天」。",
                  B: "錯誤：與前分句主詞 travelers 形成對比，並非指研究者。",
                  C: "錯誤：車廂無法主動聊天或選座位。",
                  D: "正確：those wanting to chat 與 travelers who wish to read 平行對照，指代旅客。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻辨析",
              stem: "The pilot program did not slow down hospital check-ins; ______, average waiting times dropped by nearly 30 percent.",
              options: [
                { label: "A", text: "on the contrary" },
                { label: "B", text: "for instance" },
                { label: "C", text: "as a consequence" },
                { label: "D", text: "in addition" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "前句為否定陳述（並未拖慢醫院報到速度），後句提出完全相反的正向數據（等待時間反而下降近三成）。",
                  "「否定前說＋相反事實反駁」的精準轉承語為 on the contrary（恰恰相反）。"
                ],
                conceptBasis: "反駁型轉承語 on the contrary 之語境適用條件。",
                optionAnalysis: {
                  A: "正確：前句否定「變慢」，後句以「縮短 30%」強力反駁，完美契合 on the contrary。",
                  B: "錯誤：for instance 用於舉例說明前句，此處為反轉而非舉例。",
                  C: "錯誤：as a consequence 表「結果因此」，語意邏輯不通。",
                  D: "錯誤：in addition 表補充同向資訊，無法表現語氣反轉。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創文意選填微測驗",
              passage: {
                title: "Seed Banks and Crop Diversity",
                meta: "原創短篇｜約 130 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Over the past century, industrial agriculture has focused heavily on a handful of high-yield crop varieties. While this specialization boosted global food output, it also left farms vulnerable to sudden pests and extreme weather. To guard against such risks, scientists maintain underground seed vaults that preserve thousands of traditional plant strains. These forgotten varieties may produce smaller harvests today, yet many carry rare genetic traits that resist drought or heat. In an era of shifting climates, preserving biodiversity is not nostalgia; it is an insurance policy."
                  }
                ]
              },
              stem: "In the passage, what does the phrase 'this specialization' in the second sentence refer to?",
              options: [
                { label: "A", text: "Building underground vaults in polar regions." },
                { label: "B", text: "Testing rare genetic traits against extreme heat." },
                { label: "C", text: "Buying financial insurance for small farms." },
                { label: "D", text: "Relying heavily on only a few high-yield crop varieties." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "往回檢索前一句核心動作：industrial agriculture has focused heavily on a handful of high-yield crop varieties（工業農業高度集中於少數高產作物品種）。",
                  "外殼名詞 this specialization（這種單一化／專業集中）正是打包前句內容。"
                ],
                conceptBasis: "外殼名詞（this + 抽象名詞）對前句整段語意的回指打包。",
                optionAnalysis: {
                  A: "錯誤：種子庫是在第三句才首次出現，不可能被第二句回指。",
                  B: "錯誤：耐熱基因在第四句才提及。",
                  C: "錯誤：保險是末句的比喻，非第二句所指。",
                  D: "正確：精準打包第一句「高度集中少數高產作物品種」。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階篇章外殼名詞",
              passage: {
                title: "Seed Banks and Crop Diversity",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Over the past century, industrial agriculture has focused heavily on a handful of high-yield crop varieties. While this specialization boosted global food output, it also left farms vulnerable to sudden pests and extreme weather. To guard against such risks, scientists maintain underground seed vaults that preserve thousands of traditional plant strains. These forgotten varieties may produce smaller harvests today, yet many carry rare genetic traits that resist drought or heat. In an era of shifting climates, preserving biodiversity is not nostalgia; it is an insurance policy."
                  }
                ]
              },
              stem: "[超綱延伸] Which sentence could most smoothly follow the final sentence of the passage?",
              options: [
                { label: "A", text: "However, industrial agriculture has never increased global food production." },
                { label: "B", text: "For that reason, funding these vaults should be treated as a priority for future food security." },
                { label: "C", text: "First, let us define what a high-yield crop variety means in modern farming." },
                { label: "D", text: "In contrast, traditional farmers rarely knew how to harvest grain." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "末句提出總結論點：保存生物多樣性不是懷舊，而是面對氣候變遷的保險單（insurance policy）。",
                  "接續句應順著「保險單」的邏輯推展出政策或行動結論（For that reason, funding these vaults...）。"
                ],
                conceptBasis: "段落尾句邏輯推展與 Given-New 資訊延續原則。",
                optionAnalysis: {
                  A: "錯誤：直接與第二句 boosted global food output 矛盾。",
                  B: "正確：For that reason 承接「保險單」論點，these vaults 回指種子庫，順勢收束至糧食安全優先政策。",
                  C: "錯誤：在結尾處才回頭定義第一句名詞，違反篇章推進順序。",
                  D: "錯誤：原文並未貶低傳統農夫的收割能力，且語意斷裂。"
                }
              }
            },
            {
              id: "en-en2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階句法與標點辨析",
              stem: "[超綱延伸] Which of the following sentences uses a transitional expression with completely CORRECT punctuation and grammar?",
              options: [
                { label: "A", text: "The battery charges quickly, however, its lifespan remains limited." },
                { label: "B", text: "Although the battery charges quickly, yet its lifespan remains limited." },
                { label: "C", text: "The battery charges quickly; nevertheless, its lifespan remains limited." },
                { label: "D", text: "Despite the battery charges quickly, its lifespan remains limited." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項檢查英文句法與標點規則：",
                  "連接副詞（however / nevertheless）前須用分號或句點，不可僅用逗點連接兩獨立子句。",
                  "Although 與 but/yet 不可同時連用；Despite 為介系詞，不可直接接完整子句。"
                ],
                conceptBasis: "連接副詞分號規則、雙連接詞禁忌與介系詞語法壁壘。",
                optionAnalysis: {
                  A: "錯誤：逗點拼接錯誤（comma splice），however 前應改為分號或句點。",
                  B: "錯誤：Although 與 yet 不可同時用於同一主從句中。",
                  C: "正確：分號後接連接副詞 nevertheless 再加逗點，標點與語法完全正確。",
                  D: "錯誤：Despite 後方誤接完整子句 the battery charges quickly。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "en2-2",
      semesterLabel: "二下",
      bookTitle: "必修英文二下：倒裝強調、長難句剖析與素養閱讀",
      units: [
        /* ================================================================
           二下 Ch4：否定／地方副詞倒裝與強調句構
           ================================================================ */
        {
          id: "en2-2-u1",
          gradeId: "en2",
          gradeLabel: "高二",
          semesterId: "en2-2",
          semesterLabel: "二下",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch4",
          title: "否定／地方副詞倒裝與強調句構",
          subtitle: "Never/Seldom/Hardly...when/Not only...but also/Not until 倒裝、Only+副詞片語倒裝與 So/Such...that 倒裝",
          examTags: ["否定副詞倒裝", "Not until倒裝", "Only倒裝", "地方副詞倒裝", "So/Such倒裝"],
          summary: "倒裝句是高中英文最具表現力的強調句法。掌握「部分倒裝（助動詞移到主詞前）」與「完全倒裝（整個動詞移到主詞前）」的分界，就能快速看穿正式閱讀與學測文法高分題。",
          lessons: {
            basic: {
              focus: "建立「否定副詞置句首 → 部分倒裝（Aux + S + V）」的核心操作，並區分地方副詞置句首的完全倒裝條件。",
              keyPoints: [
                {
                  heading: "否定副詞置句首：部分倒裝（疑問句語序）",
                  content: "當 Never、Seldom、Rarely、Little、Nowhere 等否定或半否定副詞移到句首強調時，後方須採「部分倒裝」，將助動詞（do/does/did/have/has/had/will/can）或 be 動詞移到主詞之前，結構完全等同一般疑問句。例：Never have I seen such a vivid aurora. / Little did she know about the surprise.",
                  formula: "Neg. Adv. (Never/Seldom/Little) + Aux / Be + S + V",
                  svgCaption: "否定副詞前置觸發部分倒裝移位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="否定副詞部分倒裝圖">
  <defs>
    <marker id="en-en2-2-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">否定副詞置句首 → 部分倒裝（Aux + S + V）</text>
  <rect x="24" y="48" width="432" height="44" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="240" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">原句：He rarely misses a morning rehearsal.</text>
  <line x1="240" y1="92" x2="240" y2="118" stroke="#e11d48" stroke-width="2" marker-end="url(#en-en2-2-u1-b1-arr)"/>
  <rect x="24" y="122" width="96" height="48" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="72" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">Rarely</text>
  <text x="72" y="161" text-anchor="middle" font-size="10" fill="#475569">否定副詞</text>
  <rect x="130" y="122" width="92" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="176" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">does</text>
  <text x="176" y="161" text-anchor="middle" font-size="10" fill="#475569">助動詞提前</text>
  <rect x="232" y="122" width="70" height="48" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="267" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">he</text>
  <text x="267" y="161" text-anchor="middle" font-size="10" fill="#475569">主詞</text>
  <rect x="312" y="122" width="144" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="384" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">miss a rehearsal.</text>
  <text x="384" y="161" text-anchor="middle" font-size="10" fill="#475569">原形動詞（去 -es）</text>
  <g class="svg-anno">
    <rect x="24" y="188" width="432" height="52" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="209" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">常見否定副詞：Never / Seldom / Rarely / Little / Nowhere / By no means</text>
    <text x="240" y="228" text-anchor="middle" font-size="11" fill="#475569">補出 do/does/did 後，後方主要動詞務必還原為原形！</text>
  </g>
</svg>`
                },
                {
                  heading: "地方副詞片語置句首：完全倒裝與代名詞例外",
                  content: "當地方副詞（Here/There）或地方介系詞片語（On the hill / Behind the gate）移至句首，且動詞為 be 動詞或不及物狀態／移動動詞（stand, lie, sit, live, come, rush）時，採「完全倒裝（地方副詞 + V + S）」。但若主詞為「人稱代名詞（he/she/it/they）」，則不可倒裝（Here it comes.）。",
                  formula: "Place Phrase + V + N-Subject  |  Place Phrase + Pronoun-S + V (不倒裝)",
                  svgCaption: "地方副詞完全倒裝與人稱代名詞不倒裝對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地方副詞完全倒裝圖">
  <defs>
    <marker id="en-en2-2-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">地方副詞置句首：看主詞詞性決定是否倒裝</text>
  <rect x="24" y="50" width="208" height="118" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="128" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">主詞為「名詞」→ 完全倒裝</text>
  <text x="128" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Place + V + S(名詞)</text>
  <text x="128" y="122" text-anchor="middle" font-size="10" fill="#334155">At the foot of the hill</text>
  <text x="128" y="140" text-anchor="middle" font-size="10" fill="#334155">stands an ancient temple.</text>
  <rect x="248" y="50" width="208" height="118" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="352" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">主詞為「代名詞」→ 不倒裝</text>
  <text x="352" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Place + S(代名詞) + V</text>
  <text x="352" y="122" text-anchor="middle" font-size="10" fill="#334155">Here comes the bus. (名詞)</text>
  <text x="352" y="140" text-anchor="middle" font-size="10" fill="#334155">Here it comes. (代名詞)</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="432" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
    <text x="240" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">單複數一致性陷阱：動詞須與「後方的真正主詞」一致！</text>
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#334155">On the table lie two letters.（主詞是複數 two letters，故用 lie）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 'I have never heard such a compelling argument.' 改寫為 Never 開頭的倒裝句。"
            },
            standard: {
              focus: "精通段考與學測三大複合倒裝：Not only...but also、Hardly/Scarcely...when / No sooner...than 與 Not until 倒裝。",
              keyPoints: [
                {
                  heading: "Not only...but also 與 Hardly...when / No sooner...than 倒裝",
                  content: "此類雙子句結構「只倒裝前面那一個子句」，後方子句維持正常語序：(1) Not only + Aux + S + V, but S also V...；(2) Hardly / Scarcely + had + S + p.p. when + S + V-ed（＝No sooner + had + S + p.p. than + S + V-ed，表「一…就…」）。務必記牢配對：Hardly/Scarcely 配 when，No sooner 配 than。",
                  formula: "Not only Aux S V, but S also V  |  No sooner had S p.p. than S V-ed",
                  svgCaption: "複合倒裝「前倒後不倒」結構對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="複合倒裝前倒後不倒圖">
  <defs>
    <marker id="en-en2-2-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙子句倒裝口訣：前倒、後不倒</text>
  <rect x="20" y="48" width="214" height="62" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="127" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">前子句（倒裝！）</text>
  <text x="127" y="92" text-anchor="middle" font-size="11" fill="#0f172a">Not only did she win,</text>
  <rect x="246" y="48" width="214" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="353" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">後子句（正常語序）</text>
  <text x="353" y="92" text-anchor="middle" font-size="11" fill="#0f172a">but she also set a record.</text>
  <rect x="20" y="124" width="214" height="62" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="127" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">前子句（had + S + p.p.）</text>
  <text x="127" y="168" text-anchor="middle" font-size="11" fill="#0f172a">Hardly had we landed</text>
  <rect x="246" y="124" width="214" height="62" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="353" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">後子句（when/than + V-ed）</text>
  <text x="353" y="168" text-anchor="middle" font-size="11" fill="#0f172a">when the storm broke out.</text>
  <g class="svg-anno">
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">固定搭配防呆：Hardly / Scarcely ... when  ≠  No sooner ... than</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">No sooner 內含比較級 sooner，故必配 than！</text>
  </g>
</svg>`
                },
                {
                  heading: "Not until 倒裝與強調句（It was not until...that）雙軌變換",
                  content: "Not until + [時間片語或子句] 置於句首時，與前例相反——採「前不倒、後倒裝」！亦即 until 引導的時間子句維持正常語序，倒裝發生在後方的「主要子句」。例：Not until the bell rang did the students stop writing. 若改寫為分裂強調句則不倒裝：It was not until the bell rang that the students stopped writing.",
                  formula: "Not until + Time/Clause + Aux + S + V  <==>  It was not until ... that S + V",
                  svgCaption: "Not until 倒裝（主句倒裝）與分裂強調句對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Not until倒裝與強調句對照圖">
  <defs>
    <marker id="en-en2-2-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Not until 雙軌改寫：主句倒裝 vs 分裂強調</text>
  <rect x="24" y="46" width="432" height="38" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="240" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">原句：He did not realize the truth until he read the letter.</text>
  <line x1="140" y1="84" x2="140" y2="108" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#en-en2-2-u1-s2-arr)"/>
  <line x1="340" y1="84" x2="340" y2="108" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#en-en2-2-u1-s2-arr)"/>
  <rect x="20" y="112" width="214" height="78" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="127" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">軌一：Not until 句首倒裝</text>
  <text x="127" y="154" text-anchor="middle" font-size="10" fill="#1e293b">Not until he read the letter</text>
  <text x="127" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">did he realize the truth.</text>
  <rect x="246" y="112" width="214" height="78" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="353" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">軌二：It was not until...that</text>
  <text x="353" y="154" text-anchor="middle" font-size="10" fill="#1e293b">It was not until he read it</text>
  <text x="353" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">that he realized the truth.</text>
  <g class="svg-anno">
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">切記：Not until 倒裝「前不倒（從屬子句）、後倒裝（主要子句）」</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">It was not until...that 分裂句則完全「不倒裝」，且用 that 連接</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 'The crowd did not cheer until the referee blew the final whistle.' 改寫為 Not until 開頭的倒裝句。"
            },
            advanced: {
              focus: "精熟 Only + 副詞片語/子句倒裝、So/Such...that 句首倒裝，以及「Only + 主詞不倒裝」的經典陷阱。",
              keyPoints: [
                {
                  heading: "[超綱延伸] Only + 副詞置句首倒裝 vs Only + 主詞不倒裝",
                  content: "當 Only 後接「副詞、介系詞片語或副詞子句」（如 Only then / Only in this way / Only when he arrived）並置於句首時，主要子句須採部分倒裝（Aux + S + V）。但若 Only 直接修飾「句首主詞」（如 Only a few students passed the exam），則絕不可倒裝！",
                  formula: "Only + Adv./Prep./Clause + Aux + S + V  |  Only + Subject + V (不倒裝)",
                  svgCaption: "Only 置句首倒裝與不倒裝判別樹",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Only句首倒裝判別圖">
  <defs>
    <marker id="en-en2-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Only 置句首：修飾副詞才倒裝，修飾主詞不倒裝</text>
  <rect x="176" y="46" width="128" height="36" rx="8" fill="#0f172a"/>
  <text x="240" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">句首出現 Only</text>
  <line x1="205" y1="82" x2="132" y2="114" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-2-u1-a1-arr)"/>
  <line x1="275" y1="82" x2="348" y2="114" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en2-2-u1-a1-arr)"/>
  <rect x="20" y="118" width="214" height="80" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="127" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">Only + 副詞/介系詞/子句</text>
  <text x="127" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">→ 主句部分倒裝</text>
  <text x="127" y="182" text-anchor="middle" font-size="10" fill="#334155">Only by practicing can you win.</text>
  <rect x="246" y="118" width="214" height="80" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="353" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">Only + 名詞主詞</text>
  <text x="353" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">→ 正常語序（不倒裝）</text>
  <text x="353" y="182" text-anchor="middle" font-size="10" fill="#334155">Only two members attended.</text>
  <g class="svg-anno">
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#475569">例：Only when the fog lifted did the pilots see the runway.（從屬子句不倒，主句倒）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] So / Such ... that 句首強調倒裝",
                  content: "為了強調程度，可將 So + Adj./Adv. 或 Such + Be/N 片語提前至句首，觸發前句倒裝，而 that 後方的結果子句維持正常語序。例：So fierce was the wind that several trees were uprooted.（＝The wind was so fierce that...）或 Such was her determination that nothing could stop her.",
                  formula: "So + Adj./Adv. + Aux/Be + S + (V) + that ...  |  Such + Be + S + that ...",
                  svgCaption: "So...that 與 Such...that 強調倒裝轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="So/Such倒裝結構圖">
  <defs>
    <marker id="en-en2-2-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">So / Such ... that 強調倒裝句構</text>
  <rect x="24" y="48" width="432" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="38" y="70" font-size="11" font-weight="700" fill="#6d28d9">1. So + Adj. + Be + S + that ...</text>
  <text x="38" y="92" font-size="11" fill="#1e293b">So complex was the puzzle that nobody solved it in an hour.</text>
  <rect x="24" y="118" width="432" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="38" y="140" font-size="11" font-weight="700" fill="#1d4ed8">2. So + Adv. + Aux + S + V + that ...</text>
  <text x="38" y="162" font-size="11" fill="#1e293b">So rapidly did the virus spread that schools closed within days.</text>
  <g class="svg-anno">
    <rect x="24" y="188" width="432" height="50" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="240" y="209" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">3. Such + Be + N-Subject + that ...</text>
    <text x="240" y="228" text-anchor="middle" font-size="11" fill="#334155">Such was the impact of the storm that roads remained flooded.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 'The noise was so deafening that we could barely hear each other.' 改寫為 So 開頭的倒裝句。"
            }
          },
          confusions: [
            {
              title: "Not only...but also 與 Not until 倒裝位置相反",
              compareTable: {
                headers: ["句型", "前子句是否倒裝", "後子句是否倒裝", "例句"],
                rows: [
                  ["Not only..., but also...", "是（前倒）", "否（後不倒）", "Not only did he apologize, but he also offered to pay."],
                  ["Hardly...when / No sooner...than", "是（前倒）", "否（後不倒）", "No sooner had I sat down than the phone rang."],
                  ["Not until [Clause] + [Main]", "否（前不倒）", "是（後倒）", "Not until I saw the photo did I believe the story."]
                ]
              },
              trapAlert: "Not until 後方緊接的通常是一個「時間從屬子句」，從屬子句不可倒裝，必須等到真正的主要子句才倒裝！"
            },
            {
              title: "So + Aux + S（也一樣）vs So + S + Aux（的確如此）",
              compareTable: {
                headers: ["結構", "語意功能", "主詞是否與前句相同", "例句"],
                rows: [
                  ["So + Aux/Be + S2（倒裝）", "S2 也一樣（附和）", "不同（換新主詞）", "Mia loves jazz, and so does Leo."],
                  ["So + S1 + Aux/Be（不倒裝）", "S1 的確如此（贊同）", "相同（指同一主詞）", "—Mia works very hard. —So she does."]
                ]
              },
              trapAlert: "看主詞是否換人：換新主詞表「也一樣」要倒裝（so does Leo）；同一個主詞表「的確如此」不倒裝（So she does）。否定句「也不」用 Neither / Nor + Aux + S2。"
            }
          ],
          questions: [
            {
              id: "en-en2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎倒裝",
              stem: "Seldom ______ such a peaceful sunrise over the Pacific coast.",
              options: [
                { label: "A", text: "have I witnessed" },
                { label: "B", text: "I have witnessed" },
                { label: "C", text: "did I witnessed" },
                { label: "D", text: "I witnessed" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "句首出現否定副詞 Seldom（很少），觸發部分倒裝（Aux + S + V）。",
                  "排除未倒裝語序，並確認助動詞與動詞型態搭配（have + S + V-pp）。"
                ],
                conceptBasis: "否定副詞 Seldom 置句首觸發部分倒裝。",
                optionAnalysis: {
                  A: "正確：助動詞 have 移至主詞 I 之前，配過去分詞 witnessed。",
                  B: "錯誤：未倒裝。",
                  C: "錯誤：did 後方動詞須用原形 witness，不可接過去式 witnessed。",
                  D: "錯誤：未倒裝且缺乏助動詞。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎倒裝",
              stem: "At the center of the botanical conservatory ______ a glass dome housing rare orchids.",
              options: [
                { label: "A", text: "stand" },
                { label: "B", text: "stands" },
                { label: "C", text: "does stand" },
                { label: "D", text: "standing" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "地方介系詞片語 At the center of the botanical conservatory 置於句首，後方主詞為名詞片語 a glass dome（單數），故採完全倒裝（Place + V + S）。",
                  "主詞 a glass dome 為第三人稱單數，動詞須用單數 stands。"
                ],
                conceptBasis: "地方副詞片語完全倒裝與主詞動詞單複數一致。",
                optionAnalysis: {
                  A: "錯誤：複數動詞 stand 與單數主詞 a glass dome 不一致。",
                  B: "正確：完全倒裝且單數動詞 stands 配合單數主詞 a glass dome。",
                  C: "錯誤：地方副詞倒裝不加助動詞 does。",
                  D: "錯誤：standing 為分詞，全句將缺少主要動詞。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻句型",
              stem: "No sooner ______ the laboratory doors ______ the backup generator kicked in automatically.",
              options: [
                { label: "A", text: "had the storm hit; when" },
                { label: "B", text: "the storm had hit; than" },
                { label: "C", text: "had the storm hit; than" },
                { label: "D", text: "did the storm hit; when" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "No sooner 置句首須採「過去完成式部分倒裝（had + S + p.p.）」。",
                  "No sooner 內含比較級 sooner，固定搭配 than（不可混用 when）。"
                ],
                conceptBasis: "No sooner + had + S + p.p. + than + S + V-ed 固定倒裝句型。",
                optionAnalysis: {
                  A: "錯誤：No sooner 不可搭配 when（when 應搭配 Hardly / Scarcely）。",
                  B: "錯誤：前子句未倒裝。",
                  C: "正確：前子句採 had + S + hit 倒裝，後子句搭配 than。",
                  D: "錯誤：No sooner 標準搭配過去完成式 had p.p. 且須配 than。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "The Revival of Analog Photography",
                meta: "原創短篇｜約 135 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Twenty years ago, industry analysts predicted that digital sensors would wipe out film cameras forever. Little did they anticipate that a generation raised on smartphones would embrace 35mm rolls with renewed passion. Not only does analog photography slow down the act of framing a scene, but it also introduces an element of uncertainty that digital previews erase. On the shelves of downtown camera shops sit refurbished mechanical bodies from the 1970s, often priced higher than entry-level digital models. Not until beginners develop their first roll in a darkroom do they truly appreciate the craft behind every exposure."
                  }
                ]
              },
              stem: "According to the passage, why are younger photographers drawn to analog film cameras?",
              options: [
                { label: "A", text: "Refurbished 1970s film cameras are always cheaper than digital models." },
                { label: "B", text: "Film cameras allow users to preview every photo instantly on a screen." },
                { label: "C", text: "Smartphone manufacturers stopped producing digital sensors." },
                { label: "D", text: "Shooting on film slows the process and preserves a sense of unpredictability." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "定位第三句倒裝句：Not only does analog photography slow down the act of framing a scene, but it also introduces an element of uncertainty that digital previews erase.",
                  "句意指出底片攝影既放慢取景節奏，又保留數位預覽所抹除的不確定感。"
                ],
                conceptBasis: "Not only...but also 倒裝句於閱讀文本中的核心因果理解。",
                optionAnalysis: {
                  A: "錯誤：原文指出 1970 年代翻新機械相機往往比入門數位機更貴（priced higher）。",
                  B: "錯誤：即時預覽是數位相機特徵，底片相機反而沒有即時預覽。",
                  C: "錯誤：原文未提及手機商停產感光元件。",
                  D: "正確：對應 slow down the act of framing 與 introduces an element of uncertainty。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "The Revival of Analog Photography",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Twenty years ago, industry analysts predicted that digital sensors would wipe out film cameras forever. Little did they anticipate that a generation raised on smartphones would embrace 35mm rolls with renewed passion. Not only does analog photography slow down the act of framing a scene, but it also introduces an element of uncertainty that digital previews erase. On the shelves of downtown camera shops sit refurbished mechanical bodies from the 1970s, often priced higher than entry-level digital models. Not until beginners develop their first roll in a darkroom do they truly appreciate the craft behind every exposure."
                  }
                ]
              },
              stem: "In the fourth sentence ('On the shelves of downtown camera shops sit refurbished mechanical bodies...'), what is the grammatical subject of the verb 'sit'?",
              options: [
                { label: "A", text: "the shelves" },
                { label: "B", text: "downtown camera shops" },
                { label: "C", text: "refurbished mechanical bodies from the 1970s" },
                { label: "D", text: "entry-level digital models" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "該句為地方介系詞片語置句首的完全倒裝句（Place Phrase + V + S）。",
                  "On the shelves of downtown camera shops 為地方副詞片語，真正的主詞位於動詞 sit 之後，即複數名詞片語 refurbished mechanical bodies from the 1970s。"
                ],
                conceptBasis: "地方副詞完全倒裝句之真正主詞辨識。",
                optionAnalysis: {
                  A: "錯誤：the shelves 是介系詞 On 的受詞，不能當主詞。",
                  B: "錯誤：downtown camera shops 是介系詞 of 的受詞。",
                  C: "正確：位於動詞 sit 後方的複數名詞片語才是真正主詞，故動詞用複數 sit。",
                  D: "錯誤：entry-level digital models 屬於後方比較片語中的受詞。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養短篇閱讀",
              passage: {
                title: "Decoding Deep-Ocean Currents",
                meta: "原創短篇｜約 130 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Far beneath the sunlit surface of the Atlantic moves a slow conveyor belt of cold, salty water that regulates global climate. For decades, oceanographers lacked instruments tough enough to survive crushing abyssal pressures. Only after engineers developed autonomous diving floats in the early 2000s could scientists track temperature shifts two kilometers below the waves. So sensitive is this deep circulation to melting polar ice that even small drops in salinity can alter European winters. Rarely has a single monitoring network reshaped climate modeling so dramatically."
                  }
                ]
              },
              stem: "According to the passage, when were scientists finally able to track temperature changes two kilometers underwater?",
              options: [
                { label: "A", text: "After autonomous diving floats were created in the early 2000s." },
                { label: "B", text: "Before oceanographers studied the sunlit surface of the Atlantic." },
                { label: "C", text: "Whenever polar ice stopped melting in European winters." },
                { label: "D", text: "As soon as salinity dropped to zero in the deep Atlantic." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位第三句 Only after 倒裝句：Only after engineers developed autonomous diving floats in the early 2000s could scientists track temperature shifts two kilometers below the waves.",
                  "句意明確指出直到 2000 年代初期工程師開發出自主潛水浮標後，科學家才能追蹤海面下兩公里的溫度變化。"
                ],
                conceptBasis: "Only after + 副詞子句觸發主要子句倒裝之句意解析。",
                optionAnalysis: {
                  A: "正確：精準對應 Only after engineers developed autonomous diving floats in the early 2000s。",
                  B: "錯誤：與原文時間順序相反。",
                  C: "錯誤：原文未說極地冰層停止融化。",
                  D: "錯誤：原文是說鹽度微小下降就會影響氣候，而非鹽度降到零。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階倒裝辨析",
              stem: "[超綱延伸] Which of the following sentences is grammatically CORRECT?",
              options: [
                { label: "A", text: "Not until did the rain stop the rescue helicopter took off." },
                { label: "B", text: "Only through transparent auditing can public trust be restored." },
                { label: "C", text: "Only three finalists did complete the coding challenge within the time limit." },
                { label: "D", text: "So loud the thunder was that every car alarm on the block went off." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視各句倒裝條件：",
                  "Not until 應「前不倒、後倒裝」（Not until the rain stopped did the helicopter take off）。",
                  "Only + 介系詞片語（Only through transparent auditing）置句首時，主句採部分倒裝（can public trust be restored），完全正確。",
                  "Only + 主詞（Only three finalists）不可倒裝；So loud 置句首須倒裝為 So loud was the thunder。"
                ],
                conceptBasis: "Not until、Only + 副詞 vs 主詞、So...that 倒裝綜合偵錯。",
                optionAnalysis: {
                  A: "錯誤：Not until 後的從屬子句誤倒裝，而主要子句反而沒倒裝。",
                  B: "正確：Only + 介系詞片語置句首，主句正確採 can + S + be restored 部分倒裝。",
                  C: "錯誤：Only 直接修飾主詞 three finalists 時不可倒裝。",
                  D: "錯誤：So loud 置句首後未倒裝，應改為 So loud was the thunder。"
                }
              }
            },
            {
              id: "en-en2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "原創進階閱讀＋So倒裝",
              passage: {
                title: "Decoding Deep-Ocean Currents",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Far beneath the sunlit surface of the Atlantic moves a slow conveyor belt of cold, salty water that regulates global climate. For decades, oceanographers lacked instruments tough enough to survive crushing abyssal pressures. Only after engineers developed autonomous diving floats in the early 2000s could scientists track temperature shifts two kilometers below the waves. So sensitive is this deep circulation to melting polar ice that even small drops in salinity can alter European winters. Rarely has a single monitoring network reshaped climate modeling so dramatically."
                  }
                ]
              },
              stem: "[超綱延伸] What is the main rhetorical effect of inverting 'So sensitive is this deep circulation...' and 'Rarely has a single monitoring network...'?",
              options: [
                { label: "A", text: "To express doubt about whether deep-ocean currents actually exist." },
                { label: "B", text: "To turn factual scientific statements into direct questions for readers." },
                { label: "C", text: "To simplify complex sentences by omitting auxiliary verbs." },
                { label: "D", text: "To emphasize the fragility of ocean circulation and the exceptional impact of the monitoring network." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "將 So sensitive 與 Rarely 移至句首並倒裝，是英文正式學術與科普寫作常見的「前移強調（fronting for emphasis）」修辭。",
                  "So sensitive 突出深海環流對融冰的高度脆弱／敏感性；Rarely 突出該監測網絡對氣候模型的罕見重大影響。"
                ],
                conceptBasis: "倒裝句於正式英文閱讀中的修辭強調功能。",
                optionAnalysis: {
                  A: "錯誤：作者並非質疑深海環流是否存在。",
                  B: "錯誤：倒裝句雖借用疑問句語序，但仍為陳述句，並非向讀者提問。",
                  C: "錯誤：倒裝反而需要保留或補出助動詞（is / has），並非省略助動詞。",
                  D: "正確：透過前移 So sensitive 與 Rarely，強調環流的高度敏感性與監測網的非凡影響力。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二下 Ch5：進階複合句、同位語與長難句結構剖析
           ================================================================ */
        {
          id: "en2-2-u2",
          gradeId: "en2",
          gradeLabel: "高二",
          semesterId: "en2-2",
          semesterLabel: "二下",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch5",
          title: "進階複合句、同位語與長難句結構剖析",
          subtitle: "多層嵌套子句拆解、同位語子句 vs 關代、插入語破折號與學術長難句主幹抽取",
          examTags: ["長難句拆解", "同位語子句", "插入語與破折號", "主詞動詞一致", "複合句主幹"],
          summary: "面對學測動輒 40–60 字的學術科普長難句，死背單字無法解決理解卡關。學會用「括號法」先剝離介系詞片語、分詞片語、破折號插入語與修飾子句，3 秒直抓主句 S + V + O 核心主幹。",
          lessons: {
            basic: {
              focus: "學會「剝洋蔥主幹抽取法」：忽略主詞與動詞之間的修飾語干擾，確保主詞與動詞單複數精準一致。",
              keyPoints: [
                {
                  heading: "長難句主幹抽取：剝離「主詞—動詞」間的干擾修飾",
                  content: "學術英文常在核心主詞與主要動詞之間塞入長串介系詞片語（of/in/with...）、分詞片語（collected from...）或關係子句，導致讀者誤把緊鄰動詞的名詞當成主詞。解讀步驟：(1) 找出第一個無介系詞引導的核心名詞作主詞 S；(2) 用括號框起所有介系詞與分詞修飾；(3) 跨越括號直連主要動詞 V。",
                  formula: "Core S  [Prep. Phrase / Participle / Relative Clause]  +  Main V",
                  svgCaption: "長難句剝離修飾語直抓核心主幹圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長難句主幹抽取圖">
  <defs>
    <marker id="en-en2-2-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">剝洋蔥法：跨越修飾語直抓核心 S + V</text>
  <rect x="20" y="54" width="112" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="76" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">核心主詞 S (單數)</text>
  <text x="76" y="90" text-anchor="middle" font-size="11" fill="#0f172a">The collection</text>
  <rect x="142" y="54" width="212" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <text x="248" y="73" text-anchor="middle" font-size="10" fill="#64748b">[of rare fossils discovered in cliffs]</text>
  <text x="248" y="90" text-anchor="middle" font-size="10" fill="#64748b">（介系詞＋分詞修飾語，先忽略）</text>
  <rect x="364" y="54" width="96" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="412" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">主要動詞 V</text>
  <text x="412" y="90" text-anchor="middle" font-size="11" fill="#0f172a">attracts ...</text>
  <path d="M 76 100 Q 244 152 412 102" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#en-en2-2-u2-b1-arr)"/>
  <g class="svg-anno">
    <rect x="24" y="156" width="432" height="82" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
    <text x="240" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">高頻單複數干擾陷阱：A along with / as well as / including B</text>
    <text x="240" y="200" text-anchor="middle" font-size="11" fill="#1e293b">動詞永遠只跟隨前方主詞 A！</text>
    <text x="240" y="220" text-anchor="middle" font-size="11" fill="#334155">例：The director, along with five interns, is attending the forum.</text>
  </g>
</svg>`
                },
                {
                  heading: "插入語與雙破折號（— ... —）的速讀策略",
                  content: "英文長句常利用「雙逗點（, ... ,）」或「雙破折號（— ... —）」在句中插入補充說明、同位語或舉例。閱讀時先將雙符號之間的內容視為括號註解暫時跳過，把前後主幹拼在一起讀完，就能瞬間掌握句意骨架，再回頭吸收細節。",
                  formula: "S  — [補充／同位語插入] —  V + O  ==>  先讀 S + V + O",
                  svgCaption: "雙破折號與雙逗點插入語跳讀法示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="插入語雙破折號拆解圖">
  <defs>
    <marker id="en-en2-2-u2-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙破折號／雙逗點插入語：先跳讀、再回補</text>
  <rect x="24" y="48" width="432" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Coral reefs — often called the rainforests of the sea —</text>
  <text x="240" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">shelter nearly a quarter of all marine species.</text>
  <line x1="240" y1="106" x2="240" y2="128" stroke="#2563eb" stroke-width="2" marker-end="url(#en-en2-2-u2-b2-arr)"/>
  <rect x="24" y="132" width="206" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="127" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">主幹（先讀）</text>
  <text x="127" y="172" text-anchor="middle" font-size="10" fill="#1e293b">Coral reefs shelter 25% species.</text>
  <rect x="250" y="132" width="206" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="353" y="153" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">插入語（後補）</text>
  <text x="353" y="172" text-anchor="middle" font-size="10" fill="#1e293b">often called rainforests of sea</text>
  <g class="svg-anno">
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">閱讀提示：雙破折號內常暗藏「生字定義」，正是詞義推論題線索！</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">單破折號（句尾 — ...）則常用於總結、舉例或語氣轉折強調</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "找出句中核心主詞與主要動詞：'The rapid expansion of urban bike lanes, combined with subsidized transit passes, has lowered commuter car use.'"
            },
            standard: {
              focus: "徹底區分「同位語子句（that）」與「關係子句（that/which）」，並辨識同位語名詞的語意解說功能。",
              keyPoints: [
                {
                  heading: "同位語子句（Appositive Clause）vs 關係子句",
                  content: "兩者都緊跟在名詞後方並由 that 引導，但語法結構截然不同：(1) 同位語子句接在抽象名詞（fact, idea, belief, evidence, rumor, news, theory）後，that「只作連接詞、不在子句中當成分」，後方必為「完整子句」且不可換成 which；(2) 關係子句的 that/which 在子句中充當主詞或受詞，後方子句「缺少成分」。",
                  formula: "同位語：Abstract N + that + [完整句 S+V+O]  ≠  關代：N + that/which + [缺 S/O]",
                  svgCaption: "同位語子句與關係子句完整性檢核對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同位語子句與關係子句對照圖">
  <defs>
    <marker id="en-en2-2-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">一眼分辨：同位語子句 vs 關係子句</text>
  <rect x="20" y="48" width="214" height="126" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">同位語子句（說明內容）</text>
  <text x="127" y="92" text-anchor="middle" font-size="10" fill="#1e293b">The news that he won spread.</text>
  <text x="127" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">✓ 後句 he won 語意完整</text>
  <text x="127" y="134" text-anchor="middle" font-size="10" fill="#be123c">× 不可用 which 替換</text>
  <text x="127" y="154" text-anchor="middle" font-size="10" fill="#475569">× that 通常不可省略</text>
  <rect x="246" y="48" width="214" height="126" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">關係子句（限定修飾）</text>
  <text x="353" y="92" text-anchor="middle" font-size="10" fill="#1e293b">The news that he told us spread.</text>
  <text x="353" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">! 後句 told us 缺少受詞</text>
  <text x="353" y="134" text-anchor="middle" font-size="10" fill="#15803d">✓ 可用 which 替換</text>
  <text x="353" y="154" text-anchor="middle" font-size="10" fill="#475569">✓ 當受詞時可省略</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="50" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">秒殺檢驗法：把 that 後的子句獨立念出，若「不缺主詞也不缺受詞」→ 必為同位語！</text>
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#475569">常見抽象先行詞：fact / belief / theory / claim / evidence / possibility / doubt</text>
  </g>
</svg>`
                },
                {
                  heading: "分隔式同位語與分隔式修飾（防頭重腳輕）",
                  content: "英文講究「尾重原則（End-weight）」：當同位語子句或關係子句太長，放在主詞與短動詞之間會顯得頭重腳輕，作者會將該子句「後移至動詞之後」。例：Word came from the coast that the typhoon had weakened.（that 子句其實是主詞 Word 的同位語，說明消息的內容）。",
                  formula: "Abstract S + Short V + [that-Appositive Clause (後移)]",
                  svgCaption: "分隔式同位語後移還原結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分隔式同位語結構圖">
  <defs>
    <marker id="en-en2-2-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">尾重原則：分隔式同位語子句後移</text>
  <rect x="24" y="54" width="110" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="79" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Evidence (S)</text>
  <rect x="148" y="54" width="118" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="207" y="81" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">is mounting (V)</text>
  <rect x="280" y="54" width="176" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="368" y="73" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">that sleep loss harms</text>
  <text x="368" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">long-term memory.</text>
  <path d="M 368 100 Q 224 152 84 102" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#en-en2-2-u2-s2-arr)"/>
  <g class="svg-anno">
    <rect x="24" y="156" width="432" height="82" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">語意還原：Evidence [that sleep loss harms memory] is mounting.</text>
    <text x="240" y="200" text-anchor="middle" font-size="11" fill="#475569">常見短動詞：came / emerged / remains / is growing / was confirmed</text>
    <text x="240" y="220" text-anchor="middle" font-size="11" fill="#475569">看到短動詞後突接 that 完整句，立刻往前找抽象主詞連線！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "判斷下列兩句空格應填 that 或 which：(1) The theory ___ dark matter shapes galaxies is widely accepted. (2) The theory ___ the professor proposed yesterday sparked debate."
            },
            advanced: {
              focus: "拆解多層嵌套學術長難句（從屬子句＋分詞＋非限定關代＋介系詞+which），精準鎖定高階閱讀考點。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 多層嵌套長難句三層剖析法",
                  content: "遇到包含 3 個以上子句的科普或人文長句，按三步驟拆解：(1) 標記所有從屬連接詞（although, while, because）、關係詞（which, where, in which）與分詞，切分出子句邊界；(2) 找出「沒有任何連接詞引導」的唯一主要子句（Main S + Main V）；(3) 依邏輯關係（讓步、條件、因果、補充）重組全句核心命題。",
                  formula: "[Sub-Clause 1] + Main S [Rel-Clause 2] + Main V + O [Participle 3]",
                  svgCaption: "多層嵌套學術長難句層級拆解樹",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多層嵌套長難句拆解圖">
  <defs>
    <marker id="en-en2-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">學術長難句三層架構拆解</text>
  <rect x="24" y="44" width="432" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="36" y="62" font-size="10" font-weight="700" fill="#b45309">Layer 1 讓步背景（While 子句）：</text>
  <text x="36" y="80" font-size="10" fill="#1e293b">While early satellites captured only coarse images,</text>
  <rect x="24" y="100" width="432" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="36" y="119" font-size="11" font-weight="700" fill="#15803d">Layer 2 核心主幹（無連接詞！最關鍵）：</text>
  <text x="36" y="139" font-size="11" font-weight="700" fill="#0f172a">modern sensors [equipped with radar] map canopy height,</text>
  <rect x="24" y="162" width="432" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="36" y="180" font-size="10" font-weight="700" fill="#6d28d9">Layer 3 結果延伸（非限定關代 / 分詞）：</text>
  <text x="36" y="198" font-size="10" fill="#1e293b">enabling ecologists to estimate carbon storage accurately.</text>
  <g class="svg-anno">
    <text x="240" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">鐵則：一個完整英文句子若有 N 個定式動詞，必有 N-1 個連接詞／關係詞！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 非限定關代（, which / , most of whom）與全句回指",
                  content: "逗點後的 which 可指代「前面整個子句所陳述的事件」，動詞一律用單數（例：The ferry was delayed, which upset every passenger.）。此外，數詞或量詞搭配介系詞加關代（many of which / half of whom / a process by which）常用於學術文章銜接統計數據，切忌誤用逗點加代名詞（× , many of them were... 缺連接詞）。",
                  formula: "Clause, which + V(單數)  |  N, Quantifier + of + which/whom + V",
                  svgCaption: "逗點+量詞+of+which/whom 合法句構與病句對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="量詞加關代句構對照圖">
  <defs>
    <marker id="en-en2-2-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">量詞 + of + which / whom vs 代名詞拼接陷阱</text>
  <rect x="24" y="48" width="432" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="38" y="69" font-size="11" font-weight="700" fill="#15803d">✓ 合法一（關代自帶連接功能）：</text>
  <text x="38" y="89" font-size="11" fill="#1e293b">They surveyed 400 nurses, most of whom worked night shifts.</text>
  <rect x="24" y="112" width="432" height="52" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="38" y="133" font-size="11" font-weight="700" fill="#1d4ed8">✓ 合法二（加對等連接詞 and + 代名詞）：</text>
  <text x="38" y="153" font-size="11" fill="#1e293b">They surveyed 400 nurses, and most of them worked night shifts.</text>
  <g class="svg-anno">
    <rect x="24" y="178" width="432" height="60" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
    <text x="38" y="199" font-size="11" font-weight="700" fill="#be123c">× 常見病句（缺連接詞，逗點拼接兩句）：</text>
    <text x="38" y="219" font-size="11" fill="#1e293b">× They surveyed 400 nurses, most of them worked night shifts.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何 'The museum owns fifty paintings, half of them are portraits.' 是錯誤句子？請提供兩種修正方式。"
            }
          },
          confusions: [
            {
              title: "the fact that 與 because of 的結構混用",
              compareTable: {
                headers: ["片語", "後方接續成分", "文法功能", "例句"],
                rows: [
                  ["due to / despite + the fact that...", "完整子句（S + V）", "用 the fact 當介系詞受詞，再接同位語子句", "Despite the fact that it rained, we hiked."],
                  ["because / although + S + V", "完整子句（S + V）", "直接由從屬連接詞引導，更精簡", "Although it rained, we hiked."],
                  ["× despite that + S + V", "不合法！", "despite 不可直接接 that 子句", "須改為 despite the fact that..."]
                ]
              },
              trapAlert: "介系詞（in spite of / despite / because of）不能直接接 that 子句，必須補上 the fact 作為介系詞受詞，後方再由 that 引導同位語子句。"
            },
            {
              title: "數量詞 + of + which/whom vs 獨立分詞構句（most of them + V-ing/V-pp）",
              compareTable: {
                headers: ["結構", "後方動詞型態", "是否需要連接詞", "例句"],
                rows: [
                  [", most of whom + V", "定式動詞（were / worked）", "whom 自帶連接功能，直接接動詞", "He met ten interns, most of whom were engineers."],
                  [", most of them + V-ing/V-pp/Adj", "非定式分詞或形容詞（無定式動詞）", "構成獨立分詞構句，不需連接詞", "He met ten interns, most of them trained in Taipei."]
                ]
              },
              trapAlert: "這也是高階選擇題最隱蔽的考點：若空格後方是定式動詞（are/were），必選 whom/which；若後方是非定式過去分詞或介系詞片語（無定式動詞），則選 them！"
            }
          ],
          questions: [
            {
              id: "en-en2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎長難句",
              stem: "A comprehensive analysis of soil samples gathered from six alpine valleys ______ that microplastics have reached remote glaciers.",
              options: [
                { label: "A", text: "reveal" },
                { label: "B", text: "reveals" },
                { label: "C", text: "are revealing" },
                { label: "D", text: "have revealed" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "剝離介系詞片語（of soil samples）與分詞片語（gathered from six alpine valleys）。",
                  "真正的核心主詞為單數名詞 A comprehensive analysis，故主要動詞須採第三人稱單數 reveals。"
                ],
                conceptBasis: "剝離介系詞與分詞修飾語後的主詞動詞一致性。",
                optionAnalysis: {
                  A: "錯誤：複數動詞 reveal 誤把 valleys 或 samples 當主詞。",
                  B: "正確：配合核心單數主詞 A comprehensive analysis。",
                  C: "錯誤：複數助動詞 are 與單數主詞不合。",
                  D: "錯誤：複數助動詞 have 與單數主詞不合。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二基礎同位語",
              stem: "The archaeologist rejected the rumor ______ the newly unearthed bronze vessel was a modern forgery.",
              options: [
                { label: "A", text: "that" },
                { label: "B", text: "which" },
                { label: "C", text: "what" },
                { label: "D", text: "where" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視空格後子句：the newly unearthed bronze vessel was a modern forgery，主詞、be 動詞、主詞補語皆完整無缺。",
                  "該子句說明抽象名詞 the rumor（謠言）的具體內容，屬同位語子句，僅能由 that 引導。"
                ],
                conceptBasis: "同位語子句（抽象名詞 + that + 完整句）。",
                optionAnalysis: {
                  A: "正確：引導同位語子句說明 the rumor 的內容。",
                  B: "錯誤：which 為關係代名詞，後方須缺主詞或受詞，不可引導同位語子句。",
                  C: "錯誤：what 不可接在先行詞 rumor 後引導同位語子句。",
                  D: "錯誤：where 用於地點副詞修飾，與 rumor 內容無關。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻辨析",
              stem: "The regional clinic treats over two thousand patients each month, nearly a third of ______ travel from neighboring mountain townships.",
              options: [
                { label: "A", text: "them" },
                { label: "B", text: "which" },
                { label: "C", text: "who" },
                { label: "D", text: "whom" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "前後各有定式動詞 treats 與 travel，逗點本身無連接兩句的功能，故須選具備連接功能的關係代名詞。",
                  "先行詞為人（patients）且位於介系詞 of 之後，須用受格關係代名詞 whom。"
                ],
                conceptBasis: "量詞 + of + whom 連接非限定關係子句。",
                optionAnalysis: {
                  A: "錯誤：them 為一般人稱代名詞，無法連接兩個獨立子句（除非逗點後補上 and）。",
                  B: "錯誤：which 指物，先行詞 patients 為人。",
                  C: "錯誤：介系詞 of 之後不可接主格 who，須用受格 whom。",
                  D: "正確：whom 同時具備連接功能、指人且符合介系詞受格。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長難句閱讀",
              passage: {
                title: "How Woodpeckers Protect Their Brains",
                meta: "原創短篇｜約 135 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For decades, biologists assumed that woodpeckers avoid concussions while hammering tree trunks because their spongy skull bones act as shock absorbers. However, a 2022 biomechanical study — based on high-speed videos of three woodpecker species — challenged this long-held belief. Analyzing frame-by-frame head trajectories, the researchers found that a woodpecker's skull actually behaves like a stiff hammer rather than a soft cushion; absorbing energy inside the head would waste striking power. Instead, what protects the bird's brain is its extraordinarily small size and narrow orientation, which together keep internal pressure well below the threshold that would injure a human brain."
                  }
                ]
              },
              stem: "According to the 2022 biomechanical study, why does a woodpecker's skull NOT act like a soft shock absorber?",
              options: [
                { label: "A", text: "Softening the impact inside the skull would reduce the force needed to drill wood." },
                { label: "B", text: "Woodpeckers rarely strike tree trunks hard enough to cause pressure." },
                { label: "C", text: "High-speed videos showed that woodpeckers have no bones around their brains." },
                { label: "D", text: "Their brains are larger than human brains and therefore resist injury." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位第三句分號後：absorbing energy inside the head would waste striking power（在頭部吸收能量反而會浪費敲擊力道）。",
                  "因此啄木鳥頭骨更像堅硬的鐵鎚（stiff hammer），而非軟墊。"
                ],
                conceptBasis: "透過分號前後因果關係與雙破折號插入語抽離，精準讀取科普長句。",
                optionAnalysis: {
                  A: "正確：精準改寫 absorbing energy inside the head would waste striking power。",
                  B: "錯誤：啄木鳥敲擊樹幹力道極大，並非力道不足。",
                  C: "錯誤：原文未說啄木鳥大腦周圍沒有骨頭。",
                  D: "錯誤：末句明確指出啄木鳥大腦極小（extraordinarily small size）。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長難句閱讀",
              passage: {
                title: "How Woodpeckers Protect Their Brains",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "For decades, biologists assumed that woodpeckers avoid concussions while hammering tree trunks because their spongy skull bones act as shock absorbers. However, a 2022 biomechanical study — based on high-speed videos of three woodpecker species — challenged this long-held belief. Analyzing frame-by-frame head trajectories, the researchers found that a woodpecker's skull actually behaves like a stiff hammer rather than a soft cushion; absorbing energy inside the head would waste striking power. Instead, what protects the bird's brain is its extraordinarily small size and narrow orientation, which together keep internal pressure well below the threshold that would injure a human brain."
                  }
                ]
              },
              stem: "In the final sentence, what does the pronoun 'which' refer to?",
              options: [
                { label: "A", text: "A human brain." },
                { label: "B", text: "The striking power wasted during drilling." },
                { label: "C", text: "The brain's tiny size combined with its narrow orientation." },
                { label: "D", text: "The three woodpecker species filmed in 2022." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "觀察末句結構：its extraordinarily small size and narrow orientation, which together keep internal pressure...",
                  "關鍵字 together（共同）與複數動詞 keep 指向前面並列的兩個名詞片語：極小的體積與狹長的排列方向。"
                ],
                conceptBasis: "非限定關係代名詞 which 結合複數動詞與 together 判斷先行詞。",
                optionAnalysis: {
                  A: "錯誤：human brain 出現在後方的比較結構中，非 which 的先行詞。",
                  B: "錯誤：敲擊力道在前一句，且不會「共同降低腦內壓」。",
                  C: "正確：which together keep 明確回指 small size and narrow orientation。",
                  D: "錯誤：三種啄木鳥在第二句，距離過遠且語意不符。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創人文長難句閱讀",
              passage: {
                title: "The Forgotten Mapmakers of the Pacific",
                meta: "原創短篇｜約 135 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Long before magnetic compasses reached the Pacific, Micronesian navigators crossed thousands of kilometers of open ocean using stick charts — intricate lattices of coconut palm ribs and cowrie shells. Contrary to the misconception that these objects were carried aboard canoes like modern atlases, stick charts served primarily as memory aids studied on land prior to departure. Each curved rib represented the direction of ocean swells refracting around distant atolls, while individual shells marked island positions. Evidence continues to emerge that these master wayfinders detected subtle wave interference patterns simply by feeling the pitch of their hulls."
                  }
                ]
              },
              stem: "Which statement about Micronesian stick charts is NOT true according to the passage?",
              options: [
                { label: "A", text: "They were constructed from coconut palm ribs and cowrie shells." },
                { label: "B", text: "Navigators routinely took them onto canoes to consult during storms." },
                { label: "C", text: "The curved ribs indicated how ocean swells bent around faraway islands." },
                { label: "D", text: "They functioned mainly as land-based training tools for memorizing sea patterns." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "本題為反向題（NOT true）。",
                  "定位第二句：Contrary to the misconception that these objects were carried aboard canoes like modern atlases, stick charts served primarily as memory aids studied on land prior to departure.",
                  "「把棒圖帶上獨木舟使用」其實是常見誤解（misconception），實際上棒圖主要是在陸地上背誦的記憶輔助工具。"
                ],
                conceptBasis: "Contrary to the misconception that... 同位語子句之否定反轉理解。",
                optionAnalysis: {
                  A: "不選（本項符合文意）：首句破折號後明言由椰子葉梗與貝殼製成。",
                  B: "正確（本項敘述錯誤／不符合文意）：原文明確駁斥「帶上獨木舟查閱」為誤解，棒圖是在出發前於陸地研讀。",
                  C: "不選（本項符合文意）：對應 Each curved rib represented the direction of ocean swells refracting around distant atolls。",
                  D: "不選（本項符合文意）：對應 served primarily as memory aids studied on land prior to departure。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "原創進階閱讀＋分隔同位語",
              passage: {
                title: "The Forgotten Mapmakers of the Pacific",
                meta: "原創短篇｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Long before magnetic compasses reached the Pacific, Micronesian navigators crossed thousands of kilometers of open ocean using stick charts — intricate lattices of coconut palm ribs and cowrie shells. Contrary to the misconception that these objects were carried aboard canoes like modern atlases, stick charts served primarily as memory aids studied on land prior to departure. Each curved rib represented the direction of ocean swells refracting around distant atolls, while individual shells marked island positions. Evidence continues to emerge that these master wayfinders detected subtle wave interference patterns simply by feeling the pitch of their hulls."
                  }
                ]
              },
              stem: "[超綱延伸] In the last sentence ('Evidence continues to emerge that these master wayfinders...'), what is the grammatical role of the clause beginning with 'that'?",
              options: [
                { label: "A", text: "A direct object clause governed by the transitive verb 'emerge'." },
                { label: "B", text: "A relative clause modifying the verb 'emerge'." },
                { label: "C", text: "An adverbial clause of result paired with 'so' or 'such'." },
                { label: "D", text: "An appositive clause separated from and explaining the subject 'Evidence'." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "emerge（浮現）為不及物動詞，不可接直接受詞子句。",
                  "that 後方為完整子句，說明句首抽象名詞 Evidence 的具體內容，因尾重原則而後移至動詞之後，屬分隔式同位語子句。"
                ],
                conceptBasis: "分隔式同位語子句（Abstract S + Intransitive V + that-Clause）語法分析。",
                optionAnalysis: {
                  A: "錯誤：emerge 為不及物動詞，無法支配受詞子句。",
                  B: "錯誤：關係子句修飾名詞而非動詞，且後方子句不缺成分。",
                  C: "錯誤：句中並無 so / such 結果結構。",
                  D: "正確：that 子句說明 Evidence 的內容，因長度較長而與主詞分隔後移。"
                }
              }
            },
            {
              id: "en-en2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階獨立分詞與關代辨析",
              stem: "[超綱延伸] The archive preserves 120 handwritten diaries from the 1890s, over half of ______ written in faded ink that requires infrared scanning to read.",
              options: [
                { label: "A", text: "which" },
                { label: "B", text: "whom" },
                { label: "C", text: "them" },
                { label: "D", text: "that" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "極關鍵檢核：觀察空格後方是否有「定式動詞」！",
                  "空格後是 written in faded ink...（過去分詞片語，並非定式動詞 were written），因此後半段不是完整子句，而是「獨立分詞構句（S + V-pp）」。",
                  "獨立分詞構句不需連接詞／關代，須用一般代名詞 them（若填 which 則關係子句將缺少定式動詞而成為殘句）。"
                ],
                conceptBasis: "量詞 + of + them + V-pp（獨立分詞）與量詞 + of + which + V（關係子句）的精微判別。",
                optionAnalysis: {
                  A: "錯誤：若選 which，關係子句 over half of which written... 將缺少主要動詞（應為 were written 才可選 which）。",
                  B: "錯誤：diaries 為無生命物品，不可用 whom，且同樣缺定式動詞。",
                  C: "正確：後方 written 為過去分詞，構成獨立分詞構句 over half of them written...，故選代名詞 them。",
                  D: "錯誤：介系詞 of 之後不可接關係代名詞 that，且無定式動詞。"
                }
              }
            }
          ]
        },

        /* ================================================================
           二下 Ch6：學測長篇素養閱讀：推論、作者態度與圖表混合題
           ================================================================ */
        {
          id: "en2-2-u3",
          gradeId: "en2",
          gradeLabel: "高二",
          semesterId: "en2-2",
          semesterLabel: "二下",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch6",
          title: "學測長篇素養閱讀：推論、作者態度與圖表混合題",
          subtitle: "Inference、Author's Tone & Purpose、Vocabulary in Context 與跨文本圖表資訊比對",
          examTags: ["推論題", "作者態度", "語境猜字", "主旨目的", "圖表混合題"],
          summary: "高二下學期正式接軌學測長篇閱讀與混合題。掌握「證據優先、拒絕過度推論」、「從修飾詞鎖定作者語氣」、「利用結構線索反推生字詞義」以及「文字×數據交叉比對」，全面突破閱讀瓶頸。",
          lessons: {
            basic: {
              focus: "建立語境猜字（Vocabulary in Context）四大線索，以及作者態度詞彙光譜（正面、中性客觀、謹慎保留、批評諷刺）。",
              keyPoints: [
                {
                  heading: "語境猜字（Vocabulary in Context）四大線索",
                  content: "學測詞義題從不考冷僻孤立單字，生字周圍必定埋有四大解碼線索：(1) 定義／同位語（or, — ... —, defined as）；(2) 對比反義（unlike, whereas, yet, instead）；(3) 舉例歸納（such as, including, for example）；(4) 因果推演（so...that, therefore, because）。切忌只憑熟悉字面意思硬選，須代回原句驗證語氣一致。",
                  formula: "Unknown Word  <==  Definition / Contrast / Example / Cause-Effect",
                  svgCaption: "語境推論生字詞義四大線索雷達圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="語境猜字四大線索圖">
  <defs>
    <marker id="en-en2-2-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Vocabulary in Context：四大語境解碼線索</text>
  <rect x="24" y="46" width="206" height="84" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. 定義／同位語</text>
  <text x="127" y="90" text-anchor="middle" font-size="10" fill="#1e293b">標記：— ... — / or / namely</text>
  <text x="127" y="110" text-anchor="middle" font-size="10" fill="#475569">破折號或逗點內直接解釋</text>
  <rect x="250" y="46" width="206" height="84" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">2. 對比／反義</text>
  <text x="353" y="90" text-anchor="middle" font-size="10" fill="#1e293b">標記：unlike / whereas / yet</text>
  <text x="353" y="110" text-anchor="middle" font-size="10" fill="#475569">由已知反義詞反向推導</text>
  <rect x="24" y="142" width="206" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="127" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">3. 舉例歸納</text>
  <text x="127" y="186" text-anchor="middle" font-size="10" fill="#1e293b">標記：such as / for instance</text>
  <text x="127" y="206" text-anchor="middle" font-size="10" fill="#475569">從具體例子歸納上位概念</text>
  <rect x="250" y="142" width="206" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="353" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">4. 因果邏輯</text>
  <text x="353" y="186" text-anchor="middle" font-size="10" fill="#1e293b">標記：because / thus / so...that</text>
  <text x="353" y="206" text-anchor="middle" font-size="10" fill="#475569">依前後因果合理性鎖定詞性</text>
  <g class="svg-anno">
    <text x="240" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">一字多義防呆：熟悉字（如 address, harbor, weather）在語境中常考動詞引申義！</text>
  </g>
</svg>`
                },
                {
                  heading: "作者態度（Author's Tone）五大光譜詞庫",
                  content: "判斷作者態度切勿憑感覺，應掃描文中的評價性形容詞、副詞與情態助動詞（might, arguably, remarkably, flawed）：純粹陳述數據與正反觀點為 objective / neutral；肯定潛力但指出限制為 cautiously optimistic；質疑主張為 skeptical；嘲諷反話為 sarcastic / ironic；熱情讚揚為 enthusiastic / appreciative。",
                  formula: "Scan Modifiers (adjectives / adverbs / hedging)  →  Map to Tone Spectrum",
                  svgCaption: "作者態度五大語氣光譜定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="作者態度五大光譜圖">
  <defs>
    <marker id="en-en2-2-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">作者態度光譜（Author's Tone Spectrum）</text>
  <line x1="36" y1="88" x2="444" y2="88" stroke="#94a3b8" stroke-width="3"/>
  <circle cx="64" cy="88" r="8" fill="#e11d48"/>
  <circle cx="152" cy="88" r="8" fill="#d97706"/>
  <circle cx="240" cy="88" r="8" fill="#64748b"/>
  <circle cx="328" cy="88" r="8" fill="#0284c7"/>
  <circle cx="416" cy="88" r="8" fill="#16a34a"/>
  <text x="64" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">批判／諷刺</text>
  <text x="64" y="114" text-anchor="middle" font-size="10" fill="#334155">critical</text>
  <text x="64" y="130" text-anchor="middle" font-size="10" fill="#334155">sarcastic</text>
  <text x="152" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">懷疑／保留</text>
  <text x="152" y="114" text-anchor="middle" font-size="10" fill="#334155">skeptical</text>
  <text x="152" y="130" text-anchor="middle" font-size="10" fill="#334155">doubtful</text>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">客觀／中立</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#334155">objective</text>
  <text x="240" y="130" text-anchor="middle" font-size="10" fill="#334155">informative</text>
  <text x="328" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">審慎樂觀</text>
  <text x="328" y="114" text-anchor="middle" font-size="10" fill="#334155">cautiously</text>
  <text x="328" y="130" text-anchor="middle" font-size="10" fill="#334155">optimistic</text>
  <text x="416" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">讚賞／熱情</text>
  <text x="416" y="114" text-anchor="middle" font-size="10" fill="#334155">enthusiastic</text>
  <text x="416" y="130" text-anchor="middle" font-size="10" fill="#334155">supportive</text>
  <g class="svg-anno">
    <rect x="24" y="160" width="432" height="76" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">學測高頻陷阱：別把「客觀報導某項爭議」誤判為 indifferent（冷漠）！</text>
    <text x="240" y="204" text-anchor="middle" font-size="11" fill="#475569">indifferent 帶有負面「毫不在乎」含義；不偏袒的中立報導應選 objective / neutral</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#475569">同時呈現優點與挑戰 → cautiously optimistic 或 balanced</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "如果一篇文章前半段讚揚太陽能技術進步，後半段提醒儲能成本與回收難題，作者態度最可能是 indifferent 還是 cautiously optimistic？"
            },
            standard: {
              focus: "掌握推論題（Inference）的「一步推論紅線」與四大常見干擾選項類型，並學會閱讀文字＋數據表的交叉核對法。",
              keyPoints: [
                {
                  heading: "推論題（Inference）黃金鐵則：合法一步推論 vs 過度延伸",
                  content: "學測推論題問的是 'What can be inferred from the passage?'，正確答案必須是「原文未逐字寫明，但依原文證據必然成立的一步邏輯推導」。常見錯誤干擾項有四大類：(1) 極端詞過度推論（all / never / only / completely）；(2) 偷換概念或因果倒置；(3) 常識正確但原文沒提（無中生有）；(4) 局部事實誇大為全體。",
                  formula: "Valid Inference = Text Evidence + 1 Logical Step (No Extreme Words)",
                  svgCaption: "合法一步推論與四大干擾選項過濾圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="推論題四大干擾選項過濾圖">
  <defs>
    <marker id="en-en2-2-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">推論題避坑：守住「一步推論」邊界</text>
  <rect x="24" y="48" width="432" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">✓ 正解特徵：原文證據的同義改寫、合理對偶推論或克制語氣（may / tend to）</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#334155">例：原文說「A 方案比 B 省水 40%」→ 可推論「B 方案耗水量高於 A」</text>
  <rect x="24" y="114" width="206" height="54" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
  <text x="127" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">× 干擾 1：極端詞彙</text>
  <text x="127" y="154" text-anchor="middle" font-size="10" fill="#475569">only / always / completely / never</text>
  <rect x="250" y="114" width="206" height="54" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.2"/>
  <text x="353" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">× 干擾 2：無中生有</text>
  <text x="353" y="154" text-anchor="middle" font-size="10" fill="#475569">看似合常理，但文本零證據</text>
  <rect x="24" y="174" width="206" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="127" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">× 干擾 3：因果倒置</text>
  <text x="127" y="214" text-anchor="middle" font-size="10" fill="#475569">把相關性誤寫為唯一因果</text>
  <rect x="250" y="174" width="206" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="353" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">× 干擾 4：偷換範圍</text>
  <text x="353" y="214" text-anchor="middle" font-size="10" fill="#475569">將「某城市試辦」放大成「全球」</text>
  <g class="svg-anno">
    <text x="240" y="244" text-anchor="middle" font-size="10" fill="#475569">原則：若選項需要自行腦補兩步以上假設，立刻淘汰！</text>
  </g>
</svg>`
                },
                {
                  heading: "跨文本與圖表混合題：三步驟精準比對",
                  content: "108 課綱學測新增「混合題」與雙文本／圖表閱讀，常考「依據圖表數據驗證文字敘述」或「找出 Text A 與 Text B 的共識與分歧」。解題三步驟：(1) 先讀表格標題、欄位單位（% vs 絕對數值）；(2) 圈出極值（最高／最低）與趨勢轉折點；(3) 將表格數字回扣文章因果解釋，慎防「比例上升不等於總量上升」的數據陷阱。",
                  formula: "Check Units (%)  →  Locate Extremes & Trends  →  Cross-Verify with Text",
                  svgCaption: "雙文本與圖表混合題交叉比對流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="跨文本與圖表比對圖">
  <defs>
    <marker id="en-en2-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙文本與圖表混合題：交叉比對三步驟</text>
  <rect x="24" y="50" width="132" height="114" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="90" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Text A / 主文</text>
  <text x="90" y="98" text-anchor="middle" font-size="10" fill="#334155">抓核心論點</text>
  <text x="90" y="118" text-anchor="middle" font-size="10" fill="#334155">標記因果原因</text>
  <text x="90" y="138" text-anchor="middle" font-size="10" fill="#334155">記錄立場態度</text>
  <rect x="174" y="50" width="132" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Text B / 圖表</text>
  <text x="240" y="98" text-anchor="middle" font-size="10" fill="#334155">核對單位與年份</text>
  <text x="240" y="118" text-anchor="middle" font-size="10" fill="#334155">抓極值與增減率</text>
  <text x="240" y="138" text-anchor="middle" font-size="10" fill="#334155">比對反例或補充</text>
  <line x1="306" y1="107" x2="338" y2="107" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en2-2-u3-s2-arr)"/>
  <rect x="342" y="50" width="114" height="114" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="399" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">整合輸出</text>
  <text x="399" y="98" text-anchor="middle" font-size="10" fill="#334155">共識 vs 分歧</text>
  <text x="399" y="118" text-anchor="middle" font-size="10" fill="#334155">數據佐證文字</text>
  <text x="399" y="138" text-anchor="middle" font-size="10" fill="#334155">精準篩選條件</text>
  <g class="svg-anno">
    <rect x="24" y="184" width="432" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">圖表常見陷阱：混淆「成長率（%）」與「總量（Absolute Value）」</text>
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#475569">例：成長最快（+45%）的項目，其絕對總量未必是最高！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在比較 Text A 與 Text B 的雙文本題中，若選項同時提到兩篇文章，必須先確認什麼條件才不會掉入陷阱？"
            },
            advanced: {
              focus: "剖析作者修辭目的（Rhetorical Purpose）與雙文本論點交鋒（共識、讓步與隱含前提）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 修辭目的題（Why does the author mention X?）",
                  content: "當題目問「作者為何在第二段提到某個例子／數據／比喻？」時，答案絕不在該例子本身，而在它「正前方或正後方的主題句／論點」。作答時先辨識該例子與主旨的關係：是為了舉證支持（illustrate）、提出反例削弱舊說（refute / challenge）、澄清常見誤解（clarify a misconception），還是引出轉折限制（highlight a limitation）。",
                  formula: "Example / Anecdote  <==  Serves the Topic Sentence (Support / Refute / Clarify)",
                  svgCaption: "修辭目的題「以例找論點」回溯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="修辭目的題解題圖">
  <defs>
    <marker id="en-en2-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">修辭目的題：別只看例子，回找「上位論點」</text>
  <rect x="24" y="48" width="432" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">段落上位論點（Topic Sentence / Claim）</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" fill="#334155">← 正解動詞：to illustrate / to challenge / to qualify / to underscore</text>
  <line x1="240" y1="126" x2="240" y2="98" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en2-2-u3-a1-arr)"/>
  <rect x="74" y="130" width="332" height="46" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">題幹鎖定的細節 X（例子、引用、比喻、數據）</text>
  <text x="240" y="168" text-anchor="middle" font-size="10" fill="#334155">往上 1–2 句看主張，往下 1 句看總結</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">高階修辭動詞辨識：qualify = 限制／保留條件（非「取得資格」）</text>
    <text x="240" y="231" text-anchor="middle" font-size="11" fill="#475569">corroborate = 佐證 ｜ undermine = 削弱 ｜ concede = 讓步承認</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 雙文本對讀（Paired Passages）：立場矩陣分析",
                  content: "在雙文本（Text A vs Text B）對讀中，兩位作者往往不是「100% 全面對立」，而是「共享某項前提，但在解方或優先順序上分歧」。閱讀時快速建立兩欄心智矩陣：記下 A 與 B 的「共同承認點（Shared Ground）」與「核心爭議點（Core Disagreement）」，即可秒解「兩位作者都會同意何者？」這類高鑑別度考題。",
                  formula: "Paired Passages  ==>  Shared Ground (共識)  +  Core Divergence (分歧)",
                  svgCaption: "雙文本對讀共識與分歧交集圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙文本對讀交集圖">
  <defs>
    <marker id="en-en2-2-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" rx="12" fill="#f8fafc"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙文本對讀：鎖定共識交集與核心分歧</text>
  <circle cx="176" cy="120" r="72" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.8"/>
  <circle cx="304" cy="120" r="72" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="1.8"/>
  <text x="142" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Text A 立場</text>
  <text x="142" y="126" text-anchor="middle" font-size="10" fill="#334155">獨特主張／解方</text>
  <text x="142" y="144" text-anchor="middle" font-size="10" fill="#334155">偏好證據類型</text>
  <text x="338" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Text B 立場</text>
  <text x="338" y="126" text-anchor="middle" font-size="10" fill="#334155">反駁或替代解方</text>
  <text x="338" y="144" text-anchor="middle" font-size="10" fill="#334155">指出 A 的盲點</text>
  <text x="240" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">共同前提</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#15803d">Shared Ground</text>
  <g class="svg-anno">
    <text x="240" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">解題心法：問「兩者皆同意」看交集；問「B 如何回應 A」看 A 的前提與 B 的轉折詞</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">警惕只符合單一文本的半對選項！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在修辭目的題選項中，動詞 'qualify'（如 to qualify an earlier claim）與 'undermine' 分別代表什麼意思？"
            }
          },
          confusions: [
            {
              title: "態度詞高頻誤判：objective vs indifferent / skeptical vs cynical",
              compareTable: {
                headers: ["易混詞對", "核心差異", "適用情境"],
                rows: [
                  ["objective vs indifferent", "objective＝客觀中立（正向專業）；indifferent＝冷漠不在乎（負向）", "報導正反研究數據選 objective，不選 indifferent"],
                  ["skeptical vs cynical", "skeptical＝理性懷疑、要求證據；cynical＝憤世嫉俗、認定人心自私", "科學家質疑某實驗結果選 skeptical"],
                  ["cautious vs fearful", "cautious＝審慎評估風險；fearful＝恐懼驚慌", "提醒新科技潛在隱憂選 cautious"]
                ]
              },
              trapAlert: "學測態度題極少出現極端情緒詞（如 furious, indifferent, biased），大多數科普與社論文章的作者態度落在 objective、cautiously optimistic、skeptical 或 appreciative。"
            },
            {
              title: "主旨題（Main Idea）vs 細節題（Detail）選項範圍",
              compareTable: {
                headers: ["選項類型", "特徵", "主旨題應否選用"],
                rows: [
                  ["過窄（Too Narrow）", "只涵蓋某一段落或單一舉例", "否（屬局部細節）"],
                  ["過寬（Too Broad）", "涵蓋全文未討論的龐大領域", "否（超出文本範圍）"],
                  ["精準主旨（Just Right）", "貫穿首尾段落，整合核心現象與作者觀點", "是（唯一正解）"]
                ]
              },
              trapAlert: "即使某選項敘述 100% 符合原文第三段，只要無法概括全篇核心，在 Main Idea 題中就必須淘汰！"
            }
          ],
          questions: [
            {
              id: "en-en2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二閱讀語境猜字",
              stem: "Unlike the noisy expressways nearby, the riverside trail offers a tranquil retreat where cyclists hear only wind and water. The word 'tranquil' is closest in meaning to ______.",
              options: [
                { label: "A", text: "crowded" },
                { label: "B", text: "peaceful" },
                { label: "C", text: "temporary" },
                { label: "D", text: "hazardous" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "抓住對比訊號詞 Unlike the noisy expressways（不同於吵雜的快速道路）。",
                  "搭配後方只聽見風聲與水聲的線索，推知 tranquil 與 noisy 相反，意為「寧靜祥和的（peaceful）」。"
                ],
                conceptBasis: "利用對比線索（Unlike）推論生字詞義。",
                optionAnalysis: {
                  A: "錯誤：crowded（擁擠的）與安靜休憩處相反。",
                  B: "正確：peaceful 與 noisy 形成精準對比。",
                  C: "錯誤：temporary（暫時的）與文意無關。",
                  D: "錯誤：hazardous（危險的）不符合休憩場所描述。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高二閱讀作者態度",
              stem: "A journalist writes: 'While the new hydrogen bus fleet promises zero tailpipe emissions, high refueling costs and limited station coverage mean cities must wait years before replacing diesel buses.' Which best describes the journalist's tone?",
              options: [
                { label: "A", text: "Sarcastic and mocking" },
                { label: "B", text: "Indifferent and bored" },
                { label: "C", text: "Furious and accusatory" },
                { label: "D", text: "Balanced and cautious" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "前分句肯定氫能公車「零尾氣排放」的潛力，後分句冷靜點出高加氫成本與場站不足的現實限制。",
                  "兼顧優勢與現實門檻、語氣克制，屬於「平衡且審慎（balanced and cautious）」。"
                ],
                conceptBasis: "從讓步結構（While...）與雙面陳述判斷作者態度。",
                optionAnalysis: {
                  A: "錯誤：文中沒有反諷或嘲笑。",
                  B: "錯誤：客觀分析挑戰並非冷漠無聊。",
                  C: "錯誤：並無憤怒指控的字眼。",
                  D: "正確：同時呈現零排放優點與成本／場站限制，展現平衡審慎的態度。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創圖表混合閱讀",
              passage: {
                title: "Commuter Mode Share in Harbor City (2018 vs. 2024)",
                meta: "原創圖表混合文本｜約 150 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Following the completion of two light-rail lines in 2021, Harbor City surveyed 12,000 daily commuters to track shifts in travel habits. Officials had hoped that rail expansion would cut private car usage in half; however, car commuting fell more modestly than projected. Analysts attribute this slower decline to suburban neighborhoods that still lack frequent feeder buses to rail stations. By contrast, e-bike adoption surged after the city built shaded cycling corridors and installed charging lockers at every rail hub."
                  },
                  {
                    label: "Survey Data Summary (% of Daily Commuters)",
                    body: "Mode | 2018 | 2024 | Change\nPrivate Car | 54% | 42% | -12 pts\nBus | 24% | 18% | -6 pts\nLight Rail | 10% | 23% | +13 pts\nE-Bike / Bicycle | 6% | 12% | +6 pts\nWalking | 6% | 5% | -1 pt"
                  }
                ]
              },
              stem: "Based on both the passage and the survey table, which statement is TRUE?",
              options: [
                { label: "A", text: "Private car usage fell by more than half between 2018 and 2024." },
                { label: "B", text: "E-bike and bicycle commuting doubled its share from 2018 to 2024." },
                { label: "C", text: "Light rail overtook private cars as the most popular commuting mode in 2024." },
                { label: "D", text: "Bus ridership increased because suburban feeder buses became more frequent." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "核對表格數據：E-Bike / Bicycle 從 2018 年的 6% 上升至 2024 年的 12%，正好翻倍（doubled its share）。",
                  "檢驗其他選項：私家車從 54% 降至 42%（未減半）；輕軌 23% 仍低於私家車 42%；公車從 24% 降至 18% 且文章指出郊區仍缺接駁公車。"
                ],
                conceptBasis: "圖表百分比變化核對與文字因果交叉驗證。",
                optionAnalysis: {
                  A: "錯誤：54% 降至 42% 僅減少 12 個百分點，遠未減半（原文亦言 fell more modestly than projected）。",
                  B: "正確：由 6% 增至 12%，佔比精準翻倍。",
                  C: "錯誤：2024 年私家車仍佔 42%，高於輕軌的 23%。",
                  D: "錯誤：公車佔比下降 6 個百分點，且郊區缺乏高頻接駁公車。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創圖表混合閱讀",
              passage: {
                title: "Commuter Mode Share in Harbor City (2018 vs. 2024)",
                meta: "原創圖表混合文本｜同上篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Following the completion of two light-rail lines in 2021, Harbor City surveyed 12,000 daily commuters to track shifts in travel habits. Officials had hoped that rail expansion would cut private car usage in half; however, car commuting fell more modestly than projected. Analysts attribute this slower decline to suburban neighborhoods that still lack frequent feeder buses to rail stations. By contrast, e-bike adoption surged after the city built shaded cycling corridors and installed charging lockers at every rail hub."
                  },
                  {
                    label: "Survey Data Summary (% of Daily Commuters)",
                    body: "Mode | 2018 | 2024 | Change\nPrivate Car | 54% | 42% | -12 pts\nBus | 24% | 18% | -6 pts\nLight Rail | 10% | 23% | +13 pts\nE-Bike / Bicycle | 6% | 12% | +6 pts\nWalking | 6% | 5% | -1 pt"
                  }
                ]
              },
              stem: "What policy step would analysts most likely recommend to further reduce private car commuting in Harbor City?",
              options: [
                { label: "A", text: "Expanding frequent feeder bus connections between suburbs and rail stations." },
                { label: "B", text: "Removing charging lockers from rail hubs to save electricity." },
                { label: "C", text: "Closing the two light-rail lines built in 2021." },
                { label: "D", text: "Banning walking along shaded cycling corridors." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位分析師指出的瓶頸：suburban neighborhoods that still lack frequent feeder buses to rail stations（郊區仍缺乏往返輕軌站的高頻率接駁公車）。",
                  "一步推論：針對該瓶頸，分析師最可能建議加強郊區與輕軌站之間的接駁公車服務。"
                ],
                conceptBasis: "依文中歸因進行合法一步政策推論。",
                optionAnalysis: {
                  A: "正確：直接解決文中指出的「郊區缺乏高頻接駁公車」瓶頸。",
                  B: "錯誤：充電置物櫃是電動自行車成長的推手，移除反而適得其反。",
                  C: "錯誤：輕軌已成功讓搭乘率從 10% 升至 23%，關閉輕軌違背減車目標。",
                  D: "錯誤：原文未提禁止步行，且無助於減少私家車。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創雙文本對讀",
              passage: {
                title: "Should Schools Ban Smartphones Completely?",
                meta: "原創雙文本｜約 165 字",
                blocks: [
                  {
                    label: "Text A",
                    body: "Locking smartphones in magnetic pouches during school hours is the simplest way to restore classroom focus. Even a silenced phone sitting face-down on a desk drains working memory because students continuously resist the urge to check alerts. At schools that adopted bell-to-bell bans, teachers reported fewer behavioral disruptions and livelier lunchtime conversations."
                  },
                  {
                    label: "Text B",
                    body: "While constant notifications undeniably fracture adolescent attention, blanket bans miss a crucial educational opportunity. Teenagers will soon enter universities and workplaces where nobody confiscates their devices. Rather than relying solely on locked pouches, schools should enforce strict phone-free class periods while teaching digital self-regulation during supervised study hours."
                  }
                ]
              },
              stem: "On which point do the authors of Text A and Text B clearly AGREE?",
              options: [
                { label: "A", text: "Magnetic pouches should be mandatory during lunchtime and study hours." },
                { label: "B", text: "Universities should confiscate students' smartphones during lectures." },
                { label: "C", text: "Smartphone distractions negatively affect students' ability to concentrate." },
                { label: "D", text: "Blanket bans are the only effective method to teach digital self-regulation." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "找 Text A 與 Text B 的交集（Shared Ground）：",
                  "Text A 說手機耗損工作記憶（drains working memory），妨礙專注；Text B 開頭讓步承認 constant notifications undeniably fracture adolescent attention（持續通知無疑會打碎青少年專注力）。",
                  "因此兩位作者明確同意：手機干擾對學生的專注力有負面影響。"
                ],
                conceptBasis: "雙文本對讀之共識交集（Shared Ground）定位。",
                optionAnalysis: {
                  A: "錯誤：Text B 反對單靠上鎖收納袋的全面禁令。",
                  B: "錯誤：Text B 是指出大學「不會」沒收手機，而非主張大學該沒收。",
                  C: "正確：兩文皆明確認同手機干擾損害專注力。",
                  D: "錯誤：Text B 認為全面禁令反而錯失培養自律的機會。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創雙文本對讀",
              passage: {
                title: "Should Schools Ban Smartphones Completely?",
                meta: "原創雙文本｜同上篇",
                blocks: [
                  {
                    label: "Text A",
                    body: "Locking smartphones in magnetic pouches during school hours is the simplest way to restore classroom focus. Even a silenced phone sitting face-down on a desk drains working memory because students continuously resist the urge to check alerts. At schools that adopted bell-to-bell bans, teachers reported fewer behavioral disruptions and livelier lunchtime conversations."
                  },
                  {
                    label: "Text B",
                    body: "While constant notifications undeniably fracture adolescent attention, blanket bans miss a crucial educational opportunity. Teenagers will soon enter universities and workplaces where nobody confiscates their devices. Rather than relying solely on locked pouches, schools should enforce strict phone-free class periods while teaching digital self-regulation during supervised study hours."
                  }
                ]
              },
              stem: "How does Text B mainly respond to the solution proposed in Text A?",
              options: [
                { label: "A", text: "By arguing that it fails to prepare students for environments without strict enforcement." },
                { label: "B", text: "By proving that magnetic pouches damage smartphone batteries." },
                { label: "C", text: "By claiming that smartphones actually improve working memory during exams." },
                { label: "D", text: "By insisting that teachers should allow unrestricted phone use during every lecture." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視 Text B 對全面禁令（blanket bans / locked pouches）的回應：青少年很快會進入「沒人沒收手機」的大學與職場，全面禁令錯失了訓練數位自律的教育機會。",
                  "因此 Text B 主張該做法無法讓學生為未來缺乏強制控管的環境做好準備。"
                ],
                conceptBasis: "雙文本互動關係（B 如何回應 A 之解方）。",
                optionAnalysis: {
                  A: "正確：對應 enter universities and workplaces where nobody confiscates their devices。",
                  B: "錯誤：原文未提及電池受損。",
                  C: "錯誤：Text B 反而承認通知會打碎專注力。",
                  D: "錯誤：Text B 仍主張課堂時間應嚴格禁止使用手機（strict phone-free class periods）。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階修辭目的分析",
              passage: {
                title: "Should Schools Ban Smartphones Completely?",
                meta: "原創雙文本｜同上篇",
                blocks: [
                  {
                    label: "Text A",
                    body: "Locking smartphones in magnetic pouches during school hours is the simplest way to restore classroom focus. Even a silenced phone sitting face-down on a desk drains working memory because students continuously resist the urge to check alerts. At schools that adopted bell-to-bell bans, teachers reported fewer behavioral disruptions and livelier lunchtime conversations."
                  },
                  {
                    label: "Text B",
                    body: "While constant notifications undeniably fracture adolescent attention, blanket bans miss a crucial educational opportunity. Teenagers will soon enter universities and workplaces where nobody confiscates their devices. Rather than relying solely on locked pouches, schools should enforce strict phone-free class periods while teaching digital self-regulation during supervised study hours."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the author of Text A mention 'a silenced phone sitting face-down on a desk'?",
              options: [
                { label: "A", text: "To suggest that switching phones to silent mode solves classroom distraction." },
                { label: "B", text: "To criticize teachers who forget to silence their own devices." },
                { label: "C", text: "To illustrate why merely muting phones is insufficient compared with locking them away." },
                { label: "D", text: "To prove that lunchtime conversations are louder when phones are visible." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "回溯上位論點（Text A 第一句）：把手機鎖進磁扣袋是恢復專注最簡單的方式。",
                  "接著舉「即使關靜音、正面朝下放在桌上仍會耗損工作記憶」為例，目的正是說明「光是關靜音還不夠」，藉此強化必須把手機鎖起來的立場。"
                ],
                conceptBasis: "修辭目的題（Why does the author mention X?）回溯段落核心主張。",
                optionAnalysis: {
                  A: "錯誤：與作者本意相反，作者意在說明關靜音仍會分心。",
                  B: "錯誤：討論對象是學生而非老師。",
                  C: "正確：透過靜音朝下仍耗損記憶力，論證僅關靜音不足以解決分心，須採鎖袋措施。",
                  D: "錯誤：午餐對話熱絡是實施全天禁令後的結果，與此例目的不同。"
                }
              }
            },
            {
              id: "en-en2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階推論防錯",
              passage: {
                title: "Commuter Mode Share in Harbor City (2018 vs. 2024)",
                meta: "原創圖表混合文本｜同前篇",
                blocks: [
                  {
                    label: "Passage",
                    body: "Following the completion of two light-rail lines in 2021, Harbor City surveyed 12,000 daily commuters to track shifts in travel habits. Officials had hoped that rail expansion would cut private car usage in half; however, car commuting fell more modestly than projected. Analysts attribute this slower decline to suburban neighborhoods that still lack frequent feeder buses to rail stations. By contrast, e-bike adoption surged after the city built shaded cycling corridors and installed charging lockers at every rail hub."
                  },
                  {
                    label: "Survey Data Summary (% of Daily Commuters)",
                    body: "Mode | 2018 | 2024 | Change\nPrivate Car | 54% | 42% | -12 pts\nBus | 24% | 18% | -6 pts\nLight Rail | 10% | 23% | +13 pts\nE-Bike / Bicycle | 6% | 12% | +6 pts\nWalking | 6% | 5% | -1 pt"
                  }
                ]
              },
              stem: "[超綱延伸] Which conclusion would be an UNSUPPORTED overgeneralization based on the Harbor City report?",
              options: [
                { label: "A", text: "Shaded bike corridors and charging lockers coincided with a rise in cycling." },
                { label: "B", text: "Building rail infrastructure alone may not rapidly eliminate suburban car dependence." },
                { label: "C", text: "Light rail experienced the largest percentage-point gain among all listed modes." },
                { label: "D", text: "Expanding public transit never reduces private vehicle traffic in any major city." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "尋找帶有極端詞（never / any major city）且違背文本證據的過度推論（overgeneralization）。",
                  "Harbor City 的私家車比例確實從 54% 降到了 42%（有減少，只是未達減半預期），且單一城市經驗無法推論到「任何大城市從未減少」。"
                ],
                conceptBasis: "辨識推論題中之極端詞過度推論（Overgeneralization）錯誤。",
                optionAnalysis: {
                  A: "錯誤：本項有原文明確支持，屬於合理陳述。",
                  B: "錯誤：本項為克制語氣（may not rapidly eliminate）的合理一步推論。",
                  C: "錯誤：核對表格輕軌 +13 pts 確為增幅最高項目。",
                  D: "正確：never 與 in any major city 為典型極端過度推論，且與 Harbor City 私家車實際減少 12 個百分點矛盾。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
