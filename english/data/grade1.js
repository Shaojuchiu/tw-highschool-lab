/* 高一必修英文講義與題庫資料 — 108 課綱（五大句型、時態語態、子句基礎＋高密度英文閱讀測驗） */
window.ENGLISH_DATA_G1 = {
  gradeId: "en1",
  gradeLabel: "高一必修英文",
  semesters: [
    {
      semesterId: "en1-1",
      semesterLabel: "一上",
      bookTitle: "必修英文一上：五大句型、時態語態與非限定動詞",
      units: [
        /* ==================== Unit 1: en1-1-u1 (Ch1) ==================== */
        {
          id: "en1-1-u1",
          gradeId: "en1",
          gradeLabel: "高一",
          semesterId: "en1-1",
          semesterLabel: "一上",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch1",
          title: "五大基本句型、詞性結構與閱讀略讀掃讀",
          subtitle: "S+V+O/C 骨幹拆解、詞類功能辨識、Skimming 與 Scanning 閱讀策略",
          examTags: ["五大基本句型", "主詞補語與受詞補語", "詞性辨識", "Skimming略讀", "Scanning掃讀", "主題句定位"],
          summary:
            "本單元建立高中英文句法與閱讀的雙重地基：在文法面，掌握英文五大基本句型（S+V、S+V+SC、S+V+O、S+V+IO+DO、S+V+O+OC）以及名詞、動詞、形容詞、副詞在句中的位置與功能；在閱讀面，訓練略讀（Skimming）抓段落主題句（Topic Sentence）與掃讀（Scanning）定位關鍵細節的學測必備技巧。",
          lessons: {
            basic: {
              focus: "認識英文五大基本句型的動詞分類（不及物、連綴、單及物、授與、不完全及物）與四大實詞功能。",
              keyPoints: [
                {
                  heading: "英文五大基本句型核心骨幹",
                  content:
                    "無論高中英文長難句多複雜，剝除修飾語（介系詞片語、副詞、子句）後，其主幹必歸屬五大基本句型之一。句型的決定關鍵在於「動詞的性質」：完全不及物動詞（Vi）構成 S+V；連綴動詞（Linking Verb，如 be、become、seem、look、feel）需主詞補語（SC）說明主詞狀態，構成 S+V+SC；單及物動詞（Vt）接一個受詞構成 S+V+O；授與動詞（如 give、send、buy、offer）接間接受詞（人）與直接受詞（物）構成 S+V+IO+DO；不完全及物動詞（如 make、keep、find、consider）則需受詞補語（OC）補充受詞狀態，構成 S+V+O+OC。",
                  formula: "1. S+Vi | 2. S+LV+SC | 3. S+Vt+O | 4. S+Vt+IO+DO | 5. S+Vt+O+OC",
                  svgCaption: "英文五大基本句型動詞分類樹狀圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="英文五大基本句型動詞分類樹狀圖">
  <defs>
    <marker id="en-en1-1-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">英文五大基本句型（依動詞性質分類）</text>
  <rect x="20" y="44" width="84" height="72" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <text x="62" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. S + Vi</text>
  <text x="62" y="84" text-anchor="middle" font-size="10" fill="#334155">完全不及物</text>
  <text x="62" y="102" text-anchor="middle" font-size="10" fill="#0369a1">Birds fly.</text>
  <rect x="110" y="44" width="84" height="72" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="152" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. S+V+SC</text>
  <text x="152" y="84" text-anchor="middle" font-size="10" fill="#334155">連綴動詞</text>
  <text x="152" y="102" text-anchor="middle" font-size="10" fill="#92400e">She looks calm.</text>
  <rect x="200" y="44" width="84" height="72" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
  <text x="242" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. S+V+O</text>
  <text x="242" y="84" text-anchor="middle" font-size="10" fill="#334155">單及物動詞</text>
  <text x="242" y="102" text-anchor="middle" font-size="10" fill="#166534">He reads books.</text>
  <rect x="290" y="44" width="84" height="72" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="332" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">4. S+V+IO+DO</text>
  <text x="332" y="84" text-anchor="middle" font-size="10" fill="#334155">授與動詞</text>
  <text x="332" y="102" text-anchor="middle" font-size="10" fill="#5b21b6">give me a pen</text>
  <rect x="380" y="44" width="84" height="72" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="422" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">5. S+V+O+OC</text>
  <text x="422" y="84" text-anchor="middle" font-size="10" fill="#334155">不完全及物</text>
  <text x="422" y="102" text-anchor="middle" font-size="10" fill="#991b1b">keep it clean</text>
  <line x1="62" y1="116" x2="152" y2="146" stroke="#475569" stroke-width="1.3" marker-end="url(#en-en1-1-u1-m1)"/>
  <line x1="152" y1="116" x2="152" y2="146" stroke="#475569" stroke-width="1.3" marker-end="url(#en-en1-1-u1-m1)"/>
  <line x1="242" y1="116" x2="332" y2="146" stroke="#475569" stroke-width="1.3" marker-end="url(#en-en1-1-u1-m1)"/>
  <line x1="332" y1="116" x2="332" y2="146" stroke="#475569" stroke-width="1.3" marker-end="url(#en-en1-1-u1-m1)"/>
  <line x1="422" y1="116" x2="332" y2="146" stroke="#475569" stroke-width="1.3" marker-end="url(#en-en1-1-u1-m1)"/>
  <rect x="36" y="150" width="212" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="142" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">無受詞組（句型 1、2）</text>
  <text x="142" y="186" text-anchor="middle" font-size="10" fill="#475569">不可直接改寫為被動語態</text>
  <rect x="260" y="150" width="196" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="358" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">有受詞組（句型 3、4、5）</text>
  <text x="358" y="186" text-anchor="middle" font-size="10" fill="#475569">及物動詞可轉換為被動語態</text>
  <g class="svg-anno">
    <rect x="36" y="206" width="420" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="246" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">解題關鍵：先找主要動詞，再確認後面是補語（說明狀態）或受詞（承受動作）</text>
  </g>
</svg>`
                },
                {
                  heading: "四大實詞位置與詞綴辨識（N / V / Adj / Adv）",
                  content:
                    "學測詞彙題與文意選填高度仰賴詞性（Part of Speech）判斷。名詞（N）常置於冠詞（a/an/the）、所有格或介系詞之後，常見字尾如 -tion、-ment、-ity、-ness；動詞（V）位於主詞後作核心述語，常見字尾如 -ize、-ify、-ate；形容詞（Adj）修飾名詞或作補語，常見字尾如 -ous、-ful、-al、-ive、-able；副詞（Adv）修飾動詞、形容詞、其他副詞或全句，常由 Adj + -ly 構成（注意 friendly、lovely、costly、likely 為形容詞而非副詞）。",
                  formula: "Adv → 修飾 V / Adj / Adv / 全句；Adj → 修飾 N 或作 SC / OC",
                  svgCaption: "四大實詞句中修飾關係與常見字尾圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大實詞句中修飾關係與常見字尾圖解">
  <defs>
    <marker id="en-en1-1-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">實詞修飾鏈與常見字尾速查</text>
  <rect x="20" y="44" width="102" height="84" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="71" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Noun (N)</text>
  <text x="71" y="86" text-anchor="middle" font-size="10" fill="#1e3a8a">主詞 / 受詞 / 補語</text>
  <text x="71" y="106" text-anchor="middle" font-size="10" fill="#334155">-tion, -ment, -ity</text>
  <rect x="134" y="44" width="102" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="185" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Adjective (Adj)</text>
  <text x="185" y="86" text-anchor="middle" font-size="10" fill="#78350f">修飾名詞 / 作補語</text>
  <text x="185" y="106" text-anchor="middle" font-size="10" fill="#334155">-al, -ous, -ive, -ful</text>
  <rect x="248" y="44" width="102" height="84" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="299" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Adverb (Adv)</text>
  <text x="299" y="86" text-anchor="middle" font-size="10" fill="#14532d">修飾 V / Adj / Adv</text>
  <text x="299" y="106" text-anchor="middle" font-size="10" fill="#334155">Adj + -ly, -ward</text>
  <rect x="362" y="44" width="98" height="84" rx="8" fill="#f3e8ff" stroke="#9333ea"/>
  <text x="411" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#6b21a8">Verb (V)</text>
  <text x="411" y="86" text-anchor="middle" font-size="10" fill="#581c87">核心動作與狀態</text>
  <text x="411" y="106" text-anchor="middle" font-size="10" fill="#334155">-ize, -ify, -ate</text>
  <path d="M 134 74 L 124 74" stroke="#0284c7" stroke-width="1.8" marker-end="url(#en-en1-1-u1-m2)"/>
  <path d="M 248 74 L 238 74" stroke="#0284c7" stroke-width="1.8" marker-end="url(#en-en1-1-u1-m2)"/>
  <path d="M 350 74 L 360 74" stroke="#0284c7" stroke-width="1.8" marker-end="url(#en-en1-1-u1-m2)"/>
  <rect x="26" y="146" width="428" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">例句拆解：The extremely [Adv] diligent [Adj] student [N] writes [V] clearly [Adv].</text>
  <text x="240" y="182" text-anchor="middle" font-size="10" fill="#475569">extremely 修飾 diligent；diligent 修飾 student；clearly 修飾 writes</text>
  <g class="svg-anno">
    <rect x="26" y="204" width="428" height="38" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">常考陷阱：名詞 + -ly = 形容詞（friendly, costly, lively, elderly）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#7f1d1d">修飾動詞須改寫為 in a friendly way，不可直接當副詞用</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請判斷句型：\"The warm sunlight made the garden lively.\" 中 lively 是副詞還是形容詞？在句中擔任什麼成分？"
            },
            standard: {
              focus: "辨別句型四（S+V+IO+DO）與句型五（S+V+O+OC）的本質差異，並熟練運用 Skimming（略讀）與 Scanning（掃讀）閱讀技巧。",
              keyPoints: [
                {
                  heading: "S+V+IO+DO 與 S+V+O+OC 的精準區分",
                  content:
                    "當動詞後出現兩個名詞（或名詞＋形容詞）時，最簡便的檢驗法是「中間插入 be 動詞」：若兩者具主謂邏輯（O = OC），即為句型五（S+V+O+OC），如 \"We elected Maya captain.\"（Maya is captain 成立）；若兩者不存在相等或修飾關係，而是「給予對象＋給予之物」，則為句型四（S+V+IO+DO），如 \"She bought Maya a notebook.\"（Maya is a notebook 不成立）。此外，句型四改寫時須依動詞搭配介系詞 to（give/send/lend/show）或 for（buy/make/cook/find）或 of（ask）。",
                  formula: "O = OC（主謂成立）→ 句型 5；IO ≠ DO（給予關係）→ 句型 4（to / for 改寫）",
                  svgCaption: "句型四與句型五「插入 be 動詞」雙軌鑑別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="句型四與句型五雙軌鑑別圖">
  <defs>
    <marker id="en-en1-1-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">動詞後雙成分鑑別：S+V+IO+DO vs S+V+O+OC</text>
  <rect x="130" y="42" width="220" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">檢驗法：在成分 A 與 B 之間插入 be</text>
  <line x1="185" y1="78" x2="125" y2="108" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en1-1-u1-m3)"/>
  <line x1="295" y1="78" x2="355" y2="108" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en1-1-u1-m3)"/>
  <rect x="20" y="112" width="210" height="84" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="125" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">A ≠ B → 句型 4 (IO + DO)</text>
  <text x="125" y="152" text-anchor="middle" font-size="10" fill="#334155">She made [me] [a cake].</text>
  <text x="125" y="170" text-anchor="middle" font-size="10" fill="#6d28d9">me ≠ a cake（為我做蛋糕）</text>
  <text x="125" y="188" text-anchor="middle" font-size="10" fill="#475569">改寫：made a cake for me</text>
  <rect x="250" y="112" width="210" height="84" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="355" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">A = B → 句型 5 (O + OC)</text>
  <text x="355" y="152" text-anchor="middle" font-size="10" fill="#334155">She made [me] [a better chef].</text>
  <text x="355" y="170" text-anchor="middle" font-size="10" fill="#b91c1c">me = a better chef（使我成為）</text>
  <text x="355" y="188" text-anchor="middle" font-size="10" fill="#475569">不可加介系詞 to / for 倒裝</text>
  <g class="svg-anno">
    <rect x="20" y="208" width="440" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">介系詞口訣：動作指向對方用 to (give/send)；替對方準備用 for (buy/make/cook)</text>
  </g>
</svg>`
                },
                {
                  heading: "閱讀策略：Skimming（略讀）與 Scanning（掃讀）",
                  content:
                    "學測閱讀測驗講求在有限時間內精準解題，須交替使用兩種策略：Skimming（略讀）用於快速掌握全文主旨（Main Idea）與作者態度，做法是優先閱讀標題、首段尾句（Thesis Statement）及各段首句（Topic Sentence），略過舉例與數據細節；Scanning（掃讀）則用於回答細節題，先圈出題幹中的專有名詞、年份、數字或轉折詞（however, instead），讓視線如雷達般掃描文章定位出處，再精讀該句前後兩句確認答案。",
                  formula: "Skimming = 標題 + 各段首尾句（抓主旨）；Scanning = 題幹關鍵詞定位（抓細節）",
                  svgCaption: "學測英文閱讀 Skimming 與 Scanning 雙軌掃描流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skimming 與 Scanning 雙軌閱讀流程圖">
  <defs>
    <marker id="en-en1-1-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">學測英文閱讀：Skimming 與 Scanning 分工策略</text>
  <rect x="24" y="44" width="204" height="146" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">Skimming（略讀抓骨架）</text>
  <rect x="38" y="78" width="176" height="26" rx="5" fill="#ffffff" stroke="#14b8a6"/>
  <text x="126" y="95" text-anchor="middle" font-size="10" fill="#0f172a">1. 讀標題與首段主旨句</text>
  <rect x="38" y="112" width="176" height="26" rx="5" fill="#ffffff" stroke="#14b8a6"/>
  <text x="126" y="129" text-anchor="middle" font-size="10" fill="#0f172a">2. 讀各段 Topic Sentence</text>
  <rect x="38" y="146" width="176" height="32" rx="5" fill="#f0fdfa" stroke="#0d9488"/>
  <text x="126" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#115e59">解題目標：主旨題 / 標題題</text>
  <rect x="252" y="44" width="204" height="146" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Scanning（掃讀抓證據）</text>
  <rect x="266" y="78" width="176" height="26" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="354" y="95" text-anchor="middle" font-size="10" fill="#0f172a">1. 圈題幹人名/年份/關鍵詞</text>
  <rect x="266" y="112" width="176" height="26" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="354" y="129" text-anchor="middle" font-size="10" fill="#0f172a">2. 快速定位並精讀前後句</text>
  <rect x="266" y="146" width="176" height="32" rx="5" fill="#fffbeb" stroke="#d97706"/>
  <text x="354" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">解題目標：細節題 / 推論題</text>
  <line x1="228" y1="118" x2="250" y2="118" stroke="#0f766e" stroke-width="1.8" marker-end="url(#en-en1-1-u1-m4)"/>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">考場實戰提醒：遇轉折詞（however, yet, nevertheless）後必有重要考點</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#1e40af">正確選項常為原文的「同義換句話說（Paraphrasing）」，而非照抄原字</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "閱讀長文時若遇到問 \"What is the best title for the passage?\"，應該優先運用 Skimming 還是 Scanning？為什麼？"
            },
            advanced: {
              focus: "[超綱延伸] 拆解長難句中的複雜補語結構（感官／使役動詞＋分詞／原形、as 補語標記）與修飾語剝離術。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 複雜句型五：感官、使役與認知動詞的受詞補語",
                  content:
                    "進階閱讀與翻譯題常考句型五的變體：(1) 使役動詞 make / have / let 後接主動用原形動詞（VR），被動用過去分詞（p.p.），如 \"She had her bicycle repaired.\"；(2) 感官動詞 see / hear / watch / notice 接 VR（強調完整過程）、V-ing（強調進行中）或 p.p.（強調被動）；(3) 認知與認定動詞 consider / regard / view / perceive 中，consider 可直接接 O + (to be) OC，但 regard / view / see 必須搭配介系詞 as 構成 regard O as OC。",
                  formula: "make/have + O + VR/p.p. | see/hear + O + VR/V-ing/p.p. | regard/view + O + as + OC",
                  svgCaption: "使役、感官與認定動詞受詞補語型態對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="使役感官與認定動詞受詞補語對照圖">
  <defs>
    <marker id="en-en1-1-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 進階 S+V+O+OC 補語型態一覽</text>
  <rect x="20" y="44" width="140" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="90" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">使役動詞</text>
  <text x="90" y="84" text-anchor="middle" font-size="10" fill="#78350f">make / have / let</text>
  <line x1="34" y1="94" x2="146" y2="94" stroke="#f59e0b"/>
  <text x="90" y="114" text-anchor="middle" font-size="10" fill="#0f172a">主動：+ VR</text>
  <text x="90" y="134" text-anchor="middle" font-size="10" fill="#0f172a">被動：+ p.p.</text>
  <text x="90" y="154" text-anchor="middle" font-size="10" fill="#92400e">get + O + to V</text>
  <text x="90" y="174" text-anchor="middle" font-size="10" fill="#92400e">get + O + p.p.</text>
  <rect x="170" y="44" width="140" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">感官動詞</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#1e3a8a">see / hear / watch</text>
  <line x1="184" y1="94" x2="296" y2="94" stroke="#60a5fa"/>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#0f172a">全程：+ VR</text>
  <text x="240" y="134" text-anchor="middle" font-size="10" fill="#0f172a">進行：+ V-ing</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#0f172a">被動：+ p.p.</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#1d4ed8">被動句須還原 to</text>
  <rect x="320" y="44" width="140" height="142" rx="8" fill="#f3e8ff" stroke="#9333ea"/>
  <text x="390" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#6b21a8">認定動詞</text>
  <text x="390" y="84" text-anchor="middle" font-size="10" fill="#581c87">consider / regard</text>
  <line x1="334" y1="94" x2="446" y2="94" stroke="#c084fc"/>
  <text x="390" y="114" text-anchor="middle" font-size="10" fill="#0f172a">consider O (to be) OC</text>
  <text x="390" y="134" text-anchor="middle" font-size="10" fill="#0f172a">regard O as OC</text>
  <text x="390" y="154" text-anchor="middle" font-size="10" fill="#0f172a">view O as OC</text>
  <text x="390" y="174" text-anchor="middle" font-size="10" fill="#6b21a8">think of O as OC</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：make / see 改為被動語態時，原形 VR 必須還原 to</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">He was made to apologize. / She was seen to enter the lab.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 長難句「括號剝離法」與主詞動詞一致性",
                  content:
                    "分科測驗與長篇科普閱讀中，單句常超過 35 字，主詞與主要動詞之間常夾雜介系詞片語、同位語或分詞片語。使用「括號剝離法」將所有修飾成分括起來忽略，即可瞬間定位真正的主詞核心（Head Noun）並檢查主詞動詞單複數一致（Subject-Verb Agreement）。例如：\"The rapid rise (in global temperatures) (recorded by polar stations) has triggered...\" 中真正主詞是單數 rise，而非複數 temperatures 或 stations。",
                  formula: "True S + (Prep Phrase) + (Participial Phrase) + Main V（單複數看 True S）",
                  svgCaption: "長難句括號剝離法與主詞核心定位圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長難句括號剝離法與主詞核心定位圖解">
  <defs>
    <marker id="en-en1-1-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 長難句括號剝離法（定位真主詞）</text>
  <rect x="20" y="46" width="110" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="75" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">The rapid rise</text>
  <text x="75" y="82" text-anchor="middle" font-size="10" fill="#1e40af">真主詞 (單數)</text>
  <rect x="138" y="46" width="118" height="44" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 2"/>
  <text x="197" y="65" text-anchor="middle" font-size="10" fill="#475569">(in global</text>
  <text x="197" y="82" text-anchor="middle" font-size="10" fill="#475569">temperatures)</text>
  <rect x="264" y="46" width="102" height="44" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4 2"/>
  <text x="315" y="65" text-anchor="middle" font-size="10" fill="#475569">(recorded by</text>
  <text x="315" y="82" text-anchor="middle" font-size="10" fill="#475569">stations)</text>
  <rect x="374" y="46" width="88" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="418" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">has caused</text>
  <text x="418" y="82" text-anchor="middle" font-size="10" fill="#14532d">單數動詞</text>
  <path d="M 75 90 Q 246 146 418 92" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en1-1-u1-m6)"/>
  <text x="246" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">跨越修飾語直接對齊單複數：rise → has caused</text>
  <rect x="24" y="152" width="432" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="240" y="170" text-anchor="middle" font-size="10" fill="#334155">常考干擾結構：A as well as B / A along with B / A together with B</text>
  <text x="240" y="186" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">上述結構動詞單複數一律取決於最前面的主詞 A</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">例句驗證：The coach, along with his players, was praised.</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#047857">剝除 along with his players 後，主詞為單數 The coach，故用 was</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請改錯並說明原因：\"The museum's collection of ancient ceramic vases were damaged during the quake.\""
            }
          },
          confusions: [
            {
              title: "連綴動詞（感官狀態）與一般實義動詞辨析",
              compareTable: {
                headers: ["動詞", "作連綴動詞（接 Adj）", "作實義動作動詞（接 Adv）"],
                rows: [
                  ["look", "She looks tired.（看起來累）", "She looked carefully at the map.（仔細看）"],
                  ["feel", "The fabric feels soft.（摸起來柔軟）", "He felt blindly for the light switch.（摸索）"],
                  ["taste", "The soup tastes salty.（嚐起來鹹）", "The chef tasted the soup slowly.（慢慢品嚐）"],
                  ["grow", "The sky grew dark.（變得昏暗）", "Bamboo grows rapidly in spring.（快速生長）"]
                ]
              },
              trapAlert: "常考陷阱：看到 look、smell、taste、feel 別急著全填形容詞！先判斷主詞是「呈現某種特質（連綴＋Adj）」還是「主動執行動作（實義＋Adv）」。"
            },
            {
              title: "及物與不及物高頻易混動詞對照",
              compareTable: {
                headers: ["易混動詞組", "不及物動詞（不直接接 O）", "及物動詞（直接接 O，勿加介系詞）"],
                rows: [
                  ["升起／舉起", "rise (rose, risen) — The sun rises.", "raise (raised, raised) — Raise your hand."],
                  ["躺臥／放置", "lie (lay, lain) — Lie down and rest.", "lay (laid, laid) — Lay the book on the desk."],
                  ["到達／抵達", "arrive at/in — arrive in Taipei", "reach — reach Taipei（禁寫 reach to）"],
                  ["討論／進入", "talk about / go into", "discuss / enter（禁寫 discuss about / enter into 物理空間）"]
                ]
              },
              trapAlert: "特別留意 lie 的過去式 lay 與原形動詞 lay（放置）同形，解題時務必同時檢查時態與後面是否有名詞受詞。"
            }
          ],
          questions: [
            {
              id: "en-en1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "After walking for three hours in the mountain trail, all the hikers looked ______ and needed a break.",
              options: [
                { label: "A", text: "exhausted" },
                { label: "B", text: "exhaustedly" },
                { label: "C", text: "exhaustion" },
                { label: "D", text: "exhausting" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識動詞性質：句中 looked 表示「看起來……」，屬連綴動詞（Linking Verb），後面須接形容詞作主詞補語（SC）。",
                  "區分情緒分詞形容詞：主詞為人（all the hikers），表示「感到筋疲力盡的」須用過去分詞形容詞 exhausted。"
                ],
                conceptBasis: "句型二（S+V+SC）連綴動詞接形容詞與情緒分詞辨析。",
                optionAnalysis: {
                  A: "正確：exhausted 為過去分詞形容詞，表主詞（人）感到精疲力竭，符合連綴動詞 look 的主詞補語結構。",
                  B: "錯誤：exhaustedly 為副詞，連綴動詞後不可接副詞修飾主詞狀態。",
                  C: "錯誤：exhaustion 為名詞，無法直接作為 look 後的狀態補語。",
                  D: "錯誤：exhausting 表「令人精疲力竭的」，通常修飾事物（如 an exhausting hike），不合人作主詞之語意。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "Which of the following sentences follows the pattern S + V + IO + DO (Subject + Verb + Indirect Object + Direct Object)?",
              options: [
                { label: "A", text: "The committee elected Dr. Lin the new director of the lab." },
                { label: "B", text: "My grandmother knitted me a warm woolen sweater for winter." },
                { label: "C", text: "The sudden rain kept the tourists indoors all afternoon." },
                { label: "D", text: "The documentary made the audience aware of ocean pollution." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "運用「插入 be 動詞」鑑別法逐一測試四個句子。",
                  "只有 \"me\" 與 \"a warm woolen sweater\" 之間不存在相等關係，屬「授與動詞 knit + 間接受詞(人) + 直接受詞(物)」。"
                ],
                conceptBasis: "五大句型中句型四（S+V+IO+DO）與句型五（S+V+O+OC）的辨別。",
                optionAnalysis: {
                  A: "錯誤：Dr. Lin = the new director 成立，屬句型五（S+V+O+OC）。",
                  B: "正確：me（間接受詞）≠ a warm woolen sweater（直接受詞），可改寫為 knitted a warm woolen sweater for me，屬句型四。",
                  C: "錯誤：indoors 說明受詞 the tourists 的狀態位置，屬句型五（S+V+O+OC）。",
                  D: "錯誤：aware of ocean pollution 為形容詞片語作受詞補語，說明 the audience 的狀態，屬句型五。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測詞性與動詞題",
              stem: "As the temperature continued to ______ throughout July, local farmers had to ______ their irrigation budgets to protect the crops.",
              options: [
                { label: "A", text: "raise; rise" },
                { label: "B", text: "rise; arise" },
                { label: "C", text: "rise; raise" },
                { label: "D", text: "arouse; rise" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "第一空後方無名詞受詞（throughout July 為介系詞片語），表氣溫「自行上升」，須用不及物動詞 rise。",
                  "第二空後方有名詞受詞 their irrigation budgets，表農民「提高預算」，須用及物動詞 raise。"
                ],
                conceptBasis: "不及物動詞 rise 與及物動詞 raise 的句法結構差異。",
                optionAnalysis: {
                  A: "錯誤：兩者及物性恰好顛倒，raise 為及物動詞後不可無受詞，rise 為不及物動詞後不可直接接名詞。",
                  B: "錯誤：arise 為不及物動詞（表問題或情況出現），後方不可直接接名詞受詞 their irrigation budgets。",
                  C: "正確：第一空用不及物動詞 rise 表氣溫上升，第二空用及物動詞 raise 接名詞受詞表提高預算。",
                  D: "錯誤：arouse 為及物動詞（表喚起情緒或興趣），語意與不及物結構皆不符。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀測驗",
              passage: {
                title: "Why Quiet Carriages Are Winning Over Commuters",
                meta: "原創英文生活素養短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For decades, daily train commuters accepted noise as an unavoidable part of public transit. Ringing phones, loud video calls, and music leaking from headphones often turned a forty-minute ride into an exhausting ordeal. In recent years, however, rail operators across Europe and Asia have introduced designated 'quiet carriages' where passengers agree to silence their devices and keep conversations to a whisper. Initial surveys suggested that travelers might resist such strict rules, yet the opposite proved true. Bookings for quiet zones consistently fill up faster than standard seats, particularly during morning rush hours. Researchers who studied commuter stress found that riders in silent cars arrived at work with noticeably lower heart rates and reported higher focus throughout the morning. Rather than feeling restricted, many passengers describe the shared silence as a rare civic courtesy—a brief daily sanctuary before the demands of the workday begin."
                  }
                ]
              },
              stem: "Using skimming skills, what is the main idea of the passage?",
              options: [
                { label: "A", text: "Train operators plan to ban all mobile phones from public transportation." },
                { label: "B", text: "Commuters in Europe prefer longer train rides than those in Asia." },
                { label: "C", text: "Headphone technology has failed to reduce noise inside modern trains." },
                { label: "D", text: "Designated quiet train carriages have become unexpectedly popular and beneficial for commuters." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "運用略讀（Skimming）檢視標題與轉折句：標題點出 quiet carriages 贏得通勤族青睞，文中 however 與 yet 引出核心論點——寧靜車廂比預期更受歡迎且能降低壓力、提升專注力。",
                  "對照四項敘述，選出最能涵蓋全文主旨的同義改寫句。"
                ],
                conceptBasis: "Skimming 略讀策略與主題句（Topic Sentence）整合。",
                optionAnalysis: {
                  A: "錯誤：文中僅提及設立指定寧靜車廂並請乘客靜音，並未禁止所有大眾運輸使用手機，屬過度推論。",
                  B: "錯誤：文章未比較歐洲與亞洲通勤時間的長短，屬無中生有。",
                  C: "錯誤：耳機漏音只是首段舉例的噪音來源之一，並非全文主旨。",
                  D: "正確：完整涵蓋文章兩大核心——寧靜車廂出乎意料地搶手（fill up faster）且有益身心（lower heart rates and higher focus）。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀測驗",
              passage: {
                title: "Why Quiet Carriages Are Winning Over Commuters",
                meta: "原創英文生活素養短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For decades, daily train commuters accepted noise as an unavoidable part of public transit. Ringing phones, loud video calls, and music leaking from headphones often turned a forty-minute ride into an exhausting ordeal. In recent years, however, rail operators across Europe and Asia have introduced designated 'quiet carriages' where passengers agree to silence their devices and keep conversations to a whisper. Initial surveys suggested that travelers might resist such strict rules, yet the opposite proved true. Bookings for quiet zones consistently fill up faster than standard seats, particularly during morning rush hours. Researchers who studied commuter stress found that riders in silent cars arrived at work with noticeably lower heart rates and reported higher focus throughout the morning. Rather than feeling restricted, many passengers describe the shared silence as a rare civic courtesy—a brief daily sanctuary before the demands of the workday begin."
                  }
                ]
              },
              stem: "According to the passage, which of the following is NOT true about quiet carriages?",
              options: [
                { label: "A", text: "Most passengers complain that the silence rules make them feel overly restricted." },
                { label: "B", text: "Seats in quiet zones tend to be booked more quickly during morning rush hours." },
                { label: "C", text: "Passengers traveling in silent cars showed lower heart rates upon reaching work." },
                { label: "D", text: "Early surveys had predicted that travelers might be reluctant to accept the strict rules." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題目要求選出 NOT true（不符合文意）的敘述。",
                  "以掃讀（Scanning）定位 restricted：末句明確寫道 \"Rather than feeling restricted, many passengers describe the shared silence as a rare civic courtesy\"，與本敘述完全相反。"
                ],
                conceptBasis: "Scanning 掃讀細節定位與反向題（NOT true）驗證。",
                optionAnalysis: {
                  A: "正確（本項敘述錯誤／不符合文意）：原文末句明確指出乘客並未感到受限（Rather than feeling restricted），反而視之為難得的公民禮儀與日常避風港。",
                  B: "不選（本項符合文意）：原文指出 Bookings for quiet zones consistently fill up faster... particularly during morning rush hours。",
                  C: "不選（本項符合文意）：原文研究發現 riders in silent cars arrived at work with noticeably lower heart rates。",
                  D: "不選（本項符合文意）：原文提及 Initial surveys suggested that travelers might resist such strict rules。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀測驗",
              passage: {
                title: "The Forgotten Role of Urban Lichens",
                meta: "原創英文科普短文｜約 190 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Walk past an old brick wall or a city park bench, and you might notice crusty yellow or pale green patches clinging to the surface. Most people dismiss these patches as harmless stains, yet they are actually lichens—remarkable partnerships between fungi and algae. Because lichens lack roots and protective outer skins, they absorb water and nutrients directly from the surrounding air. This biological trait makes them extraordinarily sensitive to sulfur dioxide and other airborne pollutants. Consequently, environmental scientists often treat urban lichens as living air-quality monitors. In heavily polluted industrial districts, only a few hardy, flat species can survive, whereas clean suburban parks host bushy, delicate varieties. By mapping which lichen species thrive on tree trunks across a city, researchers can track pollution patterns at a fraction of the cost of electronic sensors. Far from being mere blemishes on stone, these tiny organisms silently record the health of the air we breathe."
                  }
                ]
              },
              stem: "Why are lichens considered effective natural indicators of urban air quality?",
              options: [
                { label: "A", text: "Their deep roots filter toxic chemicals directly out of city soil." },
                { label: "B", text: "They take in moisture and nutrients straight from the air without protective skins." },
                { label: "C", text: "They grow exclusively on electronic sensors installed in industrial zones." },
                { label: "D", text: "Their yellow color immediately turns dark black when exposed to sunlight." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "以 Scanning 定位 air-quality monitors 與因果連接詞 Because。",
                  "原文第三、四句指出：Because lichens lack roots and protective outer skins, they absorb water and nutrients directly from the surrounding air，因此對空氣污染物極度敏感。"
                ],
                conceptBasis: "因果句型定位與科普文本細節同義改寫。",
                optionAnalysis: {
                  A: "錯誤：原文明確說明地衣沒有根（lack roots），且吸收來源為空氣而非土壤。",
                  B: "正確：精準同義改寫原文 lack... protective outer skins 與 absorb water and nutrients directly from the surrounding air。",
                  C: "錯誤：原文是說地衣監測比電子感測器便宜（at a fraction of the cost of electronic sensors），並非長在感測器上。",
                  D: "錯誤：原文未提及地衣照光會變黑。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階閱讀與句構題",
              passage: {
                title: "The Forgotten Role of Urban Lichens",
                meta: "原創英文科普短文｜約 190 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Walk past an old brick wall or a city park bench, and you might notice crusty yellow or pale green patches clinging to the surface. Most people dismiss these patches as harmless stains, yet they are actually lichens—remarkable partnerships between fungi and algae. Because lichens lack roots and protective outer skins, they absorb water and nutrients directly from the surrounding air. This biological trait makes them extraordinarily sensitive to sulfur dioxide and other airborne pollutants. Consequently, environmental scientists often treat urban lichens as living air-quality monitors. In heavily polluted industrial districts, only a few hardy, flat species can survive, whereas clean suburban parks host bushy, delicate varieties. By mapping which lichen species thrive on tree trunks across a city, researchers can track pollution patterns at a fraction of the cost of electronic sensors. Far from being mere blemishes on stone, these tiny organisms silently record the health of the air we breathe."
                  }
                ]
              },
              stem: "[超綱延伸] In the sentence \"This biological trait makes them extraordinarily sensitive to sulfur dioxide,\" what grammatical role does \"extraordinarily sensitive to sulfur dioxide\" serve, and what does the word \"blemishes\" in the last sentence most closely mean?",
              options: [
                { label: "A", text: "Direct object; valuable scientific instruments" },
                { label: "B", text: "Subject complement; rare botanical discoveries" },
                { label: "C", text: "Object complement; unsightly marks or flaws" },
                { label: "D", text: "Adverbial modifier; protective outer layers" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "拆解句型五：makes (V) + them (O) + extraordinarily sensitive to sulfur dioxide (OC)，說明受詞 them 的狀態，屬受詞補語（Object complement）。",
                  "從上下文語境推敲 blemishes：首段提到多數人將地衣視為無害的污漬（stains），末句 \"Far from being mere blemishes on stone\" 與之呼應，故 blemishes 意指「瑕疵／難看的斑點（unsightly marks or flaws）」。"
                ],
                conceptBasis: "句型五（S+V+O+OC）受詞補語辨析與前後文語境猜字。",
                optionAnalysis: {
                  A: "錯誤：them 才是受詞，後方形容詞片語為受詞補語；且 blemishes 在句中為負面詞，非科學儀器。",
                  B: "錯誤：主詞補語是說明主詞 trait，此處 sensitive 是說明受詞 them（地衣）。",
                  C: "正確：準確指出受詞補語功能，並藉由首段 stains 線索推得 blemishes 意為難看的斑點或瑕疵。",
                  D: "錯誤：該片語由形容詞 sensitive 引導，非副詞修飾語，且字義亦不符。"
                }
              }
            },
            {
              id: "en-en1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科長句主謂一致題",
              stem: "[超綱延伸] The newly published report on coral bleaching, together with several satellite images taken over the past decade, ______ that reef recovery is slower than scientists once believed.",
              options: [
                { label: "A", text: "have been indicated" },
                { label: "B", text: "are indicating" },
                { label: "C", text: "indicate" },
                { label: "D", text: "indicates" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "套用「括號剝離法」：將介系詞片語 (on coral bleaching) 與插入修飾語 (together with several satellite images taken over the past decade) 剝離。",
                  "留下真主詞 The newly published report（單數），且主動「顯示」某項事實，故主要動詞必用第三人稱單數主動式 indicates。"
                ],
                conceptBasis: "長難句括號剝離法與 A together with B 的主詞動詞單複數一致。",
                optionAnalysis: {
                  A: "錯誤：不僅複數動詞 have 與單數主詞 report 不一致，且報告是「主動顯示」，誤用被動語態。",
                  B: "錯誤：複數動詞 are 誤受干擾名詞 images 影響，違反主謂一致。",
                  C: "錯誤：複數原形動詞 indicate 與單數真主詞 report 不符。",
                  D: "正確：真主詞為單數 The newly published report，主動表示客觀研究結果，使用第三人稱單數 indicates。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: en1-1-u2 (Ch2) ==================== */
        {
          id: "en1-1-u2",
          gradeId: "en1",
          gradeLabel: "高一",
          semesterId: "en1-1",
          semesterLabel: "一上",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch2",
          title: "十二大時態系統與被動語態",
          subtitle: "簡單／進行／完成／完成進行時間軸、被動語態轉換與科技報導閱讀",
          examTags: ["十二大時態", "現在完成式與過去式", "過去完成式", "未來完成式", "被動語態", "科技報導閱讀"],
          summary:
            "本單元以「時間軸矩陣」整合英文 3 種時間（現在、過去、未來）× 4 種體貌（簡單、進行、完成、完成進行）共 12 大時態，釐清時間副詞（since, for, by the time, ago）與動詞型態的精準對應，並掌握各時態的被動語態（be + p.p.）及科技／新聞報導中客觀被動句型的閱讀與翻譯。",
          lessons: {
            basic: {
              focus: "建立 3×4 十二大時態時間軸全局觀，並掌握一般現在、過去、未來與進行式的核心用法。",
              keyPoints: [
                {
                  heading: "十二大時態 3×4 時間與體貌矩陣",
                  content:
                    "英文時態由「時間（Tense：Past / Present / Future）」與「體貌（Aspect：Simple / Progressive / Perfect / Perfect Progressive）」交織而成。簡單式（Simple）表事實、習慣或單一過去事件；進行式（be + V-ing）強調某特定時間點正在進行的動作；完成式（have + p.p.）強調「截至某基準點前已完成或持續的經驗與結果」；完成進行式（have been + V-ing）則特別凸顯動作持續至今且仍未停歇的「延續感」。",
                  formula: "Simple (V) | Progressive (be+V-ing) | Perfect (have+p.p.) | Perfect Prog. (have been+V-ing)",
                  svgCaption: "英文十二大時態時間軸與體貌矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="英文十二大時態時間軸與體貌矩陣圖">
  <defs>
    <marker id="en-en1-1-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">英文十二大時態時間軸矩陣 (3 時間 × 4 體貌)</text>
  <line x1="28" y1="48" x2="452" y2="48" stroke="#0f172a" stroke-width="1.8" marker-end="url(#en-en1-1-u2-m1)"/>
  <circle cx="145" cy="48" r="4" fill="#d97706"/>
  <circle cx="275" cy="48" r="4" fill="#0284c7"/>
  <circle cx="400" cy="48" r="4" fill="#7c3aed"/>
  <text x="145" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Past 過去</text>
  <text x="275" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Present 現在</text>
  <text x="400" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Future 未來</text>
  <rect x="20" y="60" width="76" height="32" rx="4" fill="#e2e8f0"/>
  <text x="58" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Simple</text>
  <rect x="102" y="60" width="114" height="32" rx="4" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="159" y="80" text-anchor="middle" font-size="10" fill="#78350f">V-ed (did)</text>
  <rect x="222" y="60" width="114" height="32" rx="4" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="279" y="80" text-anchor="middle" font-size="10" fill="#0369a1">V / V-s (do/does)</text>
  <rect x="342" y="60" width="118" height="32" rx="4" fill="#ede9fe" stroke="#a78bfa"/>
  <text x="401" y="80" text-anchor="middle" font-size="10" fill="#5b21b6">will + V</text>
  <rect x="20" y="98" width="76" height="32" rx="4" fill="#e2e8f0"/>
  <text x="58" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Progressive</text>
  <rect x="102" y="98" width="114" height="32" rx="4" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="159" y="118" text-anchor="middle" font-size="10" fill="#78350f">was/were + V-ing</text>
  <rect x="222" y="98" width="114" height="32" rx="4" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="279" y="118" text-anchor="middle" font-size="10" fill="#0369a1">am/is/are + V-ing</text>
  <rect x="342" y="98" width="118" height="32" rx="4" fill="#ede9fe" stroke="#a78bfa"/>
  <text x="401" y="118" text-anchor="middle" font-size="10" fill="#5b21b6">will be + V-ing</text>
  <rect x="20" y="136" width="76" height="32" rx="4" fill="#e2e8f0"/>
  <text x="58" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Perfect</text>
  <rect x="102" y="136" width="114" height="32" rx="4" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="159" y="156" text-anchor="middle" font-size="10" fill="#78350f">had + p.p.</text>
  <rect x="222" y="136" width="114" height="32" rx="4" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="279" y="156" text-anchor="middle" font-size="10" fill="#0369a1">have/has + p.p.</text>
  <rect x="342" y="136" width="118" height="32" rx="4" fill="#ede9fe" stroke="#a78bfa"/>
  <text x="401" y="156" text-anchor="middle" font-size="10" fill="#5b21b6">will have + p.p.</text>
  <rect x="20" y="174" width="76" height="32" rx="4" fill="#e2e8f0"/>
  <text x="58" y="194" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">Perf. Prog.</text>
  <rect x="102" y="174" width="114" height="32" rx="4" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="159" y="194" text-anchor="middle" font-size="10" fill="#78350f">had been + V-ing</text>
  <rect x="222" y="174" width="114" height="32" rx="4" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="279" y="194" text-anchor="middle" font-size="10" fill="#0369a1">have/has been V-ing</text>
  <rect x="342" y="174" width="118" height="32" rx="4" fill="#ede9fe" stroke="#a78bfa"/>
  <text x="401" y="194" text-anchor="middle" font-size="10" fill="#5b21b6">will have been V-ing</text>
  <g class="svg-anno">
    <rect x="20" y="214" width="440" height="30" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">口訣：進行必含 be + V-ing；完成必含 have + p.p.；兩者疊加即 have been + V-ing</text>
  </g>
</svg>`
                },
                {
                  heading: "被動語態核心公式與主動轉被動步驟",
                  content:
                    "當句子強調「動作的承受者」或「執行者未知／不重要」（特別常見於科普實驗報告與新聞報導）時，使用被動語態。核心萬用公式為「be 動詞（負責呈現時態與單複數）+ 過去分詞 p.p.（固定不變）」。主動轉被動三步驟：(1) 將主動句的受詞（O）移到句首作新主詞；(2) 將動詞改為對應時態的 be + p.p.；(3) 原主詞視需要改為 by + 受格（泛指 people / someone 時常省略）。",
                  formula: "Passive = Be (承載時態/數) + p.p. | 進行被動: be being p.p. | 完成被動: have been p.p.",
                  svgCaption: "主動語態轉被動語態三步驟結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="主動語態轉被動語態三步驟結構圖">
  <defs>
    <marker id="en-en1-1-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="en-en1-1-u2-m2b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">主動語態 → 被動語態轉換流程</text>
  <text x="40" y="54" font-size="11" font-weight="700" fill="#475569">主動：</text>
  <rect x="86" y="38" width="110" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="141" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Engineers (S)</text>
  <rect x="206" y="38" width="106" height="32" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="259" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">tested (Vt)</text>
  <rect x="322" y="38" width="128" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="386" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">the new chip (O)</text>
  <path d="M 386 70 Q 386 104 146 116" fill="none" stroke="#0284c7" stroke-width="1.8" marker-end="url(#en-en1-1-u2-m2)"/>
  <path d="M 141 70 Q 141 102 380 116" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 2" marker-end="url(#en-en1-1-u2-m2b)"/>
  <text x="40" y="138" font-size="11" font-weight="700" fill="#475569">被動：</text>
  <rect x="86" y="120" width="120" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="146" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">The new chip</text>
  <rect x="214" y="120" width="106" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="267" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">was tested</text>
  <rect x="328" y="120" width="122" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="389" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">by engineers.</text>
  <rect x="26" y="164" width="428" height="32" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="184" text-anchor="middle" font-size="10" fill="#334155">現在進行被動：is being tested ｜ 現在完成被動：has been tested ｜ 助動詞被動：must be tested</text>
  <g class="svg-anno">
    <rect x="26" y="206" width="428" height="36" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">禁區：不及物動詞（happen, occur, take place, appear, belong to）絕無被動語態！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為什麼 \"The accident was happened last night.\" 是錯誤句子？應該如何修正？"
            },
            standard: {
              focus: "精準掌握三大完成式（現在完成、過去完成、未來完成）的時間基準點，以及「現在式代替未來式」的副詞子句規則。",
              keyPoints: [
                {
                  heading: "三大完成式時間基準點：have / had / will have + p.p.",
                  content:
                    "完成式永遠需要一個「時間基準點」：現在完成式（have/has + p.p.）以「現在」為基準，搭配 since + 過去時間點、for + 一段時間、so far、recently、in the past five years；過去完成式（had + p.p.）俗稱「過去的過去」，必搭配另一個過去事件（by the time + 過去式 / before + 過去式）；未來完成式（will have + p.p.）以「未來某時點」為基準，常搭配 by next Friday、by 2030、by the time + 現在式。",
                  formula: "since/so far → have p.p. | by the time + V-ed → had p.p. | by + 未來時點 → will have p.p.",
                  svgCaption: "現在、過去、未來三大完成式時間基準點對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三大完成式時間基準點對照圖">
  <defs>
    <marker id="en-en1-1-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">三大完成式時間軸：動作發生在「基準點之前」</text>
  <line x1="36" y1="74" x2="444" y2="74" stroke="#94a3b8" stroke-width="2" marker-end="url(#en-en1-1-u2-m3)"/>
  <circle cx="150" cy="74" r="5" fill="#d97706"/>
  <circle cx="265" cy="74" r="5" fill="#0284c7"/>
  <circle cx="385" cy="74" r="5" fill="#7c3aed"/>
  <text x="150" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">過去基準點</text>
  <text x="265" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">NOW 現在</text>
  <text x="385" y="60" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">未來基準點</text>
  <rect x="46" y="88" width="104" height="22" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="98" y="103" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">had + p.p.</text>
  <rect x="156" y="118" width="109" height="22" rx="4" fill="#dbeafe" stroke="#2563eb"/>
  <text x="210" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">have/has + p.p.</text>
  <rect x="270" y="148" width="115" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="327" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">will have + p.p.</text>
  <rect x="26" y="178" width="428" height="24" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="240" y="194" text-anchor="middle" font-size="10" fill="#334155">訊號詞：had p.p. (by the time + V-ed) ｜ have p.p. (since/so far) ｜ will have p.p. (by 2030)</text>
  <g class="svg-anno">
    <rect x="26" y="210" width="428" height="34" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="231" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">鐵則：明確過去時間（yesterday, in 2020, ago）僅用過去簡單式，禁配 have p.p.</text>
  </g>
</svg>`
                },
                {
                  heading: "時間與條件副詞子句：以現在式代替未來式",
                  content:
                    "當時間連接詞（when, before, after, until, as soon as, by the time）或條件連接詞（if, unless, as long as）引導副詞子句且描述未來事件時，主要子句用未來式（will + V），但「副詞子句內必須用現在簡單式代替未來式」。務必區分名詞子句：若 if（是否）或 when（何時）引導名詞子句作受詞（如 \"I don't know when he will arrive.\"），則必須保留 will。",
                  formula: "時間/條件副詞子句：用現在式代未來式 ｜ 名詞子句（whether/if/when）：保留 will",
                  svgCaption: "副詞子句與名詞子句未來時態判別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="副詞子句與名詞子句未來時態判別圖">
  <defs>
    <marker id="en-en1-1-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">When / If 子句到底要不要用 will？雙軌判別</text>
  <rect x="22" y="46" width="210" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">時間 / 條件副詞子句</text>
  <text x="127" y="88" text-anchor="middle" font-size="10" fill="#14532d">if (如果) / when (當…時)</text>
  <text x="127" y="106" text-anchor="middle" font-size="10" fill="#14532d">unless / until / as soon as</text>
  <rect x="34" y="116" width="186" height="64" rx="6" fill="#ffffff" stroke="#22c55e"/>
  <text x="127" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">現在式代未來式（禁 will）</text>
  <text x="127" y="153" text-anchor="middle" font-size="10" fill="#334155">If it rains tomorrow,</text>
  <text x="127" y="172" text-anchor="middle" font-size="10" fill="#334155">we will stay home.</text>
  <rect x="248" y="46" width="210" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">名詞子句（當動詞受詞）</text>
  <text x="353" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">if (是否) / when (何時)</text>
  <text x="353" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">接在 know / ask / wonder 後</text>
  <rect x="260" y="116" width="186" height="64" rx="6" fill="#ffffff" stroke="#3b82f6"/>
  <text x="353" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">未來事照常保留 will</text>
  <text x="353" y="153" text-anchor="middle" font-size="10" fill="#334155">I wonder if it will rain</text>
  <text x="353" y="172" text-anchor="middle" font-size="10" fill="#334155">tomorrow afternoon.</text>
  <g class="svg-anno">
    <rect x="22" y="202" width="436" height="40" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">一秒快判法：先翻譯成中文——「如果／當」去 will，「是否／何時」留 will</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#78350f">By the time she arrives (V-s), the ceremony will have ended.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "填入正確動詞型態：\"I have no idea when the technician ______ (arrive), but I will call you as soon as he ______ (arrive).\""
            },
            advanced: {
              focus: "[超綱延伸] 掌握新聞與科普報導的「虛主詞被動報導句（It is reported that...）」轉換與「主動表被動」特殊語態。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 報導動詞的雙軌被動句型轉換",
                  content:
                    "科技新聞與學術報導常使用 say, believe, report, estimate, claim 等報導動詞的客觀被動句。結構一為「It is + p.p. + that + S + V」；結構二則將 that 子句主詞提到句首，改為「S + is + p.p. + to V / to be V-ing / to have p.p.」。注意不定詞時態對應：若子句動作發生在報導時間「之前」，須使用完成不定詞 to have p.p.，如 \"The ancient city is believed to have been destroyed by a tsunami.\"。",
                  formula: "It is said that S + V-ed ⇔ S + is said + to have + p.p.",
                  svgCaption: "報導動詞 It is said that 與 S is said to have p.p. 轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="報導動詞雙軌被動句型轉換圖">
  <defs>
    <marker id="en-en1-1-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 科技與新聞報導被動句型轉換</text>
  <rect x="26" y="44" width="428" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">句型 A（虛主詞 It）：It is reported that the comet passed Earth in 1986.</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#1e3a8a">主要動詞 is reported（現在）；子句動詞 passed（發生在報導之前）</text>
  <line x1="240" y1="88" x2="240" y2="112" stroke="#0d9488" stroke-width="2" marker-end="url(#en-en1-1-u2-m5)"/>
  <rect x="26" y="116" width="428" height="72" rx="7" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="240" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">句型 B（主詞提前）：The comet is reported to have passed Earth in 1986.</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#134e4a">• 與報導同時發生 → to + VR（is believed to contain water）</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#134e4a">• 早於報導發生 → to have + p.p.（被動則為 to have been + p.p.）</text>
  <g class="svg-anno">
    <rect x="26" y="200" width="428" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高分關鍵：to have p.p. 與 to have been p.p. 是分科測驗與翻譯高頻殺手題</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">主動過去：to have invented ｜ 被動過去：to have been invented</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 「主動形式表被動語意」高頻結構",
                  content:
                    "英文中有三類高頻「以主動型態表達被動概念」的句構：(1) 表事物內在特質的中動動詞（Middle Verbs），如 sell, wash, read, wear 搭配副詞（\"This novel sells well.\"）；(2) need / require / want + V-ing = need to be + p.p.（\"The sensor needs calibrating.\" = needs to be calibrated）；(3) 形容詞 worth + V-ing 恆用主動表被動（\"The proposal is worth considering.\" 禁寫 being considered）。",
                  formula: "sell/wash + Adv | need/require + V-ing (= to be p.p.) | be worth + V-ing",
                  svgCaption: "三大主動形式表被動語意結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三大主動形式表被動語意結構圖">
  <defs>
    <marker id="en-en1-1-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 主動型態表被動語意三大結構</text>
  <rect x="20" y="46" width="140" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="90" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1. 特質中動動詞</text>
  <text x="90" y="88" text-anchor="middle" font-size="10" fill="#78350f">sell / wash / read</text>
  <text x="90" y="110" text-anchor="middle" font-size="10" fill="#0f172a">The book sells well.</text>
  <text x="90" y="130" text-anchor="middle" font-size="10" fill="#0f172a">Cotton washes easily.</text>
  <text x="90" y="154" text-anchor="middle" font-size="10" fill="#92400e">強調事物本身屬性</text>
  <text x="90" y="170" text-anchor="middle" font-size="10" fill="#92400e">常搭副詞 well/easily</text>
  <rect x="170" y="46" width="140" height="136" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">2. need / require</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">物 + need + V-ing</text>
  <text x="240" y="110" text-anchor="middle" font-size="10" fill="#0f172a">The roof needs</text>
  <text x="240" y="128" text-anchor="middle" font-size="10" fill="#0f172a">repairing.</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" fill="#1d4ed8">= needs to be</text>
  <text x="240" y="168" text-anchor="middle" font-size="10" fill="#1d4ed8">repaired</text>
  <rect x="320" y="46" width="140" height="136" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="390" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">3. be worth + V-ing</text>
  <text x="390" y="88" text-anchor="middle" font-size="10" fill="#5b21b6">值得被……</text>
  <text x="390" y="110" text-anchor="middle" font-size="10" fill="#0f172a">The museum is</text>
  <text x="390" y="128" text-anchor="middle" font-size="10" fill="#0f172a">worth visiting.</text>
  <text x="390" y="152" text-anchor="middle" font-size="10" fill="#6d28d9">對比 worthy of:</text>
  <text x="390" y="168" text-anchor="middle" font-size="10" fill="#6d28d9">worthy of being visited</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">易錯區別：be worth + V-ing（主動）；be worthy of + being p.p. / to be p.p.（被動）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">例：This issue is worth discussing. = This issue is worthy of being discussed.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請將 \"It is estimated that over 500 manuscripts were lost in the fire.\" 改寫為以 Over 500 manuscripts 開頭的句子。"
            }
          },
          confusions: [
            {
              title: "現在完成式（have p.p.）與過去簡單式（V-ed）辨析",
              compareTable: {
                headers: ["比較向度", "現在完成式 (have/has + p.p.)", "過去簡單式 (V-ed)"],
                rows: [
                  ["時間焦點", "強調過去動作對「現在」的影響或持續至今", "純粹敘述「過去某特定時間」發生的事，與現在切割"],
                  ["搭配時間副詞", "since 2018, for 5 years, so far, recently, already", "yesterday, last week, in 2018, three days ago"],
                  ["例句對比", "She has lived in Tainan for ten years.（現在仍住）", "She lived in Tainan for ten years.（現在已不住）"]
                ]
              },
              trapAlert: "看到 since + 過去時間點（如 since 2019）時，主句必用現在完成式；但若只看到 in 2019 沒有 since，則只能用過去簡單式！"
            },
            {
              title: "have been to / have gone to / have been in 辨析",
              compareTable: {
                headers: ["句型", "核心語意與說話時人在哪裡", "典型例句"],
                rows: [
                  ["have been to + 地點", "曾經去過某地（人已經回來了）", "I have been to Kyoto twice."],
                  ["have gone to + 地點", "已經去了某地（人仍在當地或途中，禁配第一、二人稱）", "He has gone to London for a conference."],
                  ["have been in + 地點", "待在某地已經多久（須搭配 for / since）", "They have been in Taipei since March."]
                ]
              },
              trapAlert: "考題若問 \"Where is Jason?\"，答案必用 \"He has gone to...\"（人不在現場）；若接 \"twice / before\" 經驗副詞，必用 \"has been to\"。"
            }
          ],
          questions: [
            {
              id: "en-en1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "By the time the rescue team reached the flooded village, most of the residents ______ to higher ground.",
              options: [
                { label: "A", text: "had moved" },
                { label: "B", text: "have moved" },
                { label: "C", text: "will have moved" },
                { label: "D", text: "are moving" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位基準點：時間子句 \"By the time the rescue team reached...\" 使用過去簡單式 reached，確立基準點在「過去」。",
                  "居民撤離發生在搜救隊抵達「之前」（過去的過去），故主句須用過去完成式 had + p.p.。"
                ],
                conceptBasis: "過去完成式（had + p.p.）搭配 by the time + 過去式。",
                optionAnalysis: {
                  A: "正確：had moved 表在過去基準點（搜救隊抵達）之前即已完成的動作。",
                  B: "錯誤：現在完成式以「現在」為基準，無法與過去基準點 reached 搭配。",
                  C: "錯誤：未來完成式須搭配 by the time + 現在式表未來基準點。",
                  D: "錯誤：現在進行式與整體過去敘事時態衝突。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "The old railway bridge ______ right now, so commuters have to take the shuttle bus instead.",
              options: [
                { label: "A", text: "is repairing" },
                { label: "B", text: "is being repaired" },
                { label: "C", text: "has repaired" },
                { label: "D", text: "was repaired" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "判斷語態：主詞 The old railway bridge（橋樑）無法自己修理，必為被動語態。",
                  "判斷時態：時間副詞 right now（此刻正在）要求使用現在進行式，結合被動即為 is being + p.p.。"
                ],
                conceptBasis: "現在進行被動語態（am/is/are + being + p.p.）。",
                optionAnalysis: {
                  A: "錯誤：主動進行式，橋樑無法主動執行 repair 動作。",
                  B: "正確：is being repaired 同時滿足「現在進行（right now）」與「被動（橋樑被維修）」兩項條件。",
                  C: "錯誤：為主動現在完成式，語態與時態皆不合。",
                  D: "錯誤：過去被動式表示早已修好，與後方「現在必須改搭接駁車」矛盾。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測時態辨析題",
              stem: "Please let me know as soon as the final schedule ______ tomorrow morning; I am not sure yet if our presentation ______ before noon.",
              options: [
                { label: "A", text: "will be posted; begins" },
                { label: "B", text: "is posted; began" },
                { label: "C", text: "is posted; will begin" },
                { label: "D", text: "will post; will begin" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "第一空位於時間副詞子句（as soon as 引導），須以現在式代替未來式，且賽程／時刻表為「被張貼」，故用現在簡單被動 is posted。",
                  "第二空位於名詞子句（if = 是否，接在 not sure 後），表未來事件必須保留 will，故用 will begin。"
                ],
                conceptBasis: "時間副詞子句以現在式代未來式，與名詞子句保留 will 之對照。",
                optionAnalysis: {
                  A: "錯誤：時間副詞子句內不可用 will；且第二空名詞子句表未來應保留 will。",
                  B: "錯誤：第二空為尚未發生的明天行程，不可用過去式 began。",
                  C: "正確：第一空時間副詞子句用現在被動 is posted 代未來，第二空名詞子句保留未來式 will begin。",
                  D: "錯誤：第一空不僅多餘使用 will，且誤用主動語態。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科技報導閱讀",
              passage: {
                title: "Solar Glass: Turning City Skyscrapers into Power Plants",
                meta: "原創英文科技報導短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For years, rooftop solar panels have generated clean electricity for suburban homes, yet dense cities with tall skyscrapers have struggled to find enough roof space. That limitation may soon change thanks to transparent solar glass. Unlike conventional dark silicon panels, this new material lets visible light pass straight through while capturing invisible ultraviolet and infrared rays along the window edges. Tiny solar cells embedded inside the frame then convert those captured rays into usable power. Since 2021, prototypes of solar glass have been tested on office towers in Germany and South Korea. Although the energy conversion rate of transparent glass currently remains lower than that of traditional rooftop panels, engineers point out that a skyscraper's vertical glass surface is often ten times larger than its roof. If costs drop as mass production scales up, entire business districts could produce a significant share of their own daytime electricity. By 2035, analysts predict, energy-harvesting windows will have become a standard feature in green building codes worldwide."
                  }
                ]
              },
              stem: "How does transparent solar glass generate electricity without blocking the view inside a building?",
              options: [
                { label: "A", text: "It reflects all sunlight onto dark silicon panels placed on the roof." },
                { label: "B", text: "It relies on indoor office lighting rather than outdoor sunlight." },
                { label: "C", text: "It uses heavy tinted layers to absorb visible light during rush hours." },
                { label: "D", text: "It allows visible light to pass through while harvesting ultraviolet and infrared rays." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "以 Scanning 定位透明太陽能玻璃的發電原理（第三、四句）。",
                  "原文指出：lets visible light pass straight through while capturing invisible ultraviolet and infrared rays，再由窗框內的微型太陽能電池轉為電力。"
                ],
                conceptBasis: "科技報導機制細節掃讀與同義轉換。",
                optionAnalysis: {
                  A: "錯誤：文中未提及將陽光反射至屋頂矽板，而是直接在窗框電池轉換電力。",
                  B: "錯誤：太陽能玻璃捕捉的是室外紫外線與紅外線，非室內燈光。",
                  C: "錯誤：與原文透明（transparent）且讓可見光穿透（lets visible light pass）完全相反。",
                  D: "正確：精準對應原文讓可見光穿透、同時吸收不可見的紫外線與紅外線之機制。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科技報導閱讀",
              passage: {
                title: "Solar Glass: Turning City Skyscrapers into Power Plants",
                meta: "原創英文科技報導短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For years, rooftop solar panels have generated clean electricity for suburban homes, yet dense cities with tall skyscrapers have struggled to find enough roof space. That limitation may soon change thanks to transparent solar glass. Unlike conventional dark silicon panels, this new material lets visible light pass straight through while capturing invisible ultraviolet and infrared rays along the window edges. Tiny solar cells embedded inside the frame then convert those captured rays into usable power. Since 2021, prototypes of solar glass have been tested on office towers in Germany and South Korea. Although the energy conversion rate of transparent glass currently remains lower than that of traditional rooftop panels, engineers point out that a skyscraper's vertical glass surface is often ten times larger than its roof. If costs drop as mass production scales up, entire business districts could produce a significant share of their own daytime electricity. By 2035, analysts predict, energy-harvesting windows will have become a standard feature in green building codes worldwide."
                  }
                ]
              },
              stem: "Why do engineers remain optimistic about solar glass despite its lower energy conversion rate?",
              options: [
                { label: "A", text: "The vertical window area of tall buildings is far greater than their roof area." },
                { label: "B", text: "Transparent glass is already cheaper to manufacture than traditional silicon panels." },
                { label: "C", text: "Green building codes have already banned rooftop solar panels in Germany." },
                { label: "D", text: "Office towers use much less daytime electricity than suburban homes." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位轉折句 \"Although the energy conversion rate... remains lower\"。",
                  "後方工程師指出關鍵優勢：a skyscraper's vertical glass surface is often ten times larger than its roof（摩天大樓的垂直玻璃面積往往是屋頂的十倍大）。"
                ],
                conceptBasis: "讓步轉折子句（Although）後的重點定位與閱讀推論。",
                optionAnalysis: {
                  A: "正確：直接對應原文摩天大樓垂直玻璃面積遠大於屋頂面積，足以彌補單位轉換率較低的劣勢。",
                  B: "錯誤：原文說 \"If costs drop as mass production scales up\"，可見目前成本尚未比傳統便宜。",
                  C: "錯誤：原文僅說德國正在測試原型，並未提及禁止屋頂太陽能板。",
                  D: "錯誤：原文未比較商辦大樓與郊區住宅的日間用電量。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科技報導閱讀",
              passage: {
                title: "How Acoustic Sensors Protect Endangered Whales",
                meta: "原創英文科技保育短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Every spring, North Atlantic right whales migrate through some of the busiest shipping lanes in the world. Because collisions with cargo vessels have long been a leading cause of whale deaths, marine biologists have searched for faster ways to warn ship captains. Traditionally, spotters in small aircraft had to scan the ocean visually, a method that failed completely in fog or at night. Over the past five years, however, a network of underwater acoustic buoys has been deployed along the coast. Each buoy listens continuously for the distinct low-frequency calls of right whales and transmits instant alerts via satellite to nearby ships. Once an alert is received, vessels are required to slow down to ten knots until the whales have safely passed. Since the acoustic system was launched, fatal ship strikes in the monitored corridors have declined noticeably. Researchers believe the same technology will soon be adapted to safeguard other marine mammals across the Pacific."
                  }
                ]
              },
              stem: "What was a major drawback of the traditional method used to locate migrating whales?",
              options: [
                { label: "A", text: "Small aircraft produced loud noises that frightened the whales away." },
                { label: "B", text: "Visual spotting from planes could not work at night or in foggy weather." },
                { label: "C", text: "Satellite transmissions took several days to reach cargo ship captains." },
                { label: "D", text: "Underwater buoys frequently broke down during spring storms." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "以 Scanning 定位關鍵詞 Traditionally（傳統方法）。",
                  "原文第三句明確寫道：spotters in small aircraft had to scan the ocean visually, a method that failed completely in fog or at night。"
                ],
                conceptBasis: "科技對比文本（傳統 vs 新技術）細節定位。",
                optionAnalysis: {
                  A: "錯誤：文中未提及飛機噪音嚇跑鯨魚。",
                  B: "正確：精準對應原文 failed completely in fog or at night。",
                  C: "錯誤：衛星傳輸是新系統（浮標）的功能，且是即時警示（instant alerts），非傳統方法。",
                  D: "錯誤：水下浮標屬於新技術，且文中未提及其於暴風中損壞。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階科技閱讀與時態題",
              passage: {
                title: "How Acoustic Sensors Protect Endangered Whales",
                meta: "原創英文科技保育短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Every spring, North Atlantic right whales migrate through some of the busiest shipping lanes in the world. Because collisions with cargo vessels have long been a leading cause of whale deaths, marine biologists have searched for faster ways to warn ship captains. Traditionally, spotters in small aircraft had to scan the ocean visually, a method that failed completely in fog or at night. Over the past five years, however, a network of underwater acoustic buoys has been deployed along the coast. Each buoy listens continuously for the distinct low-frequency calls of right whales and transmits instant alerts via satellite to nearby ships. Once an alert is received, vessels are required to slow down to ten knots until the whales have safely passed. Since the acoustic system was launched, fatal ship strikes in the monitored corridors have declined noticeably. Researchers believe the same technology will soon be adapted to safeguard other marine mammals across the Pacific."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the author use the present perfect passive \"has been deployed\" in \"Over the past five years, however, a network of underwater acoustic buoys has been deployed\"?",
              options: [
                { label: "A", text: "To indicate an action that ended completely five years ago with no present effect." },
                { label: "B", text: "To emphasize that the buoy network itself actively built the coastal stations." },
                { label: "C", text: "To highlight a passive action spanning from five years ago up to the present, focusing on the network rather than who installed it." },
                { label: "D", text: "To express a hypothetical event that has not actually taken place yet." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析時間狀語 Over the past five years（過去五年來至今）→ 須搭配現在完成式表從過去延續至今的累積成果。",
                  "分析被動語態 has been deployed → 科技報導聚焦於「浮標網絡被部署」這項客觀事實，無須點出安裝人員。"
                ],
                conceptBasis: "現在完成被動語態（has been + p.p.）在科技報導中的語用功能。",
                optionAnalysis: {
                  A: "錯誤：若與現在完全無關，英文會用過去簡單式（was deployed），而非現在完成式。",
                  B: "錯誤：has been deployed 是被動語態，表示浮標網絡是「被部署」，並非主動建造。",
                  C: "正確：精準說明現在完成式對應「過去五年至今」的時間跨度，且被動語態將焦點置於浮標系統本身。",
                  D: "錯誤：此句陳述的是已經實施的客觀事實，非假設情境。"
                }
              }
            },
            {
              id: "en-en1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科報導被動與主動表被動題",
              stem: "[超綱延伸] The sunken merchant ship ______ over two thousand porcelain bowls before it was discovered by divers last year, and the site is definitely worth ______.",
              options: [
                { label: "A", text: "is believed to carry; being preserved" },
                { label: "B", text: "believes to have carried; preserving" },
                { label: "C", text: "is believed to have been carried; to preserve" },
                { label: "D", text: "is believed to have carried; preserving" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一空為報導被動句「S + is believed + 不定詞」：沉船「載運」瓷碗是主動行為且發生在現在被相信「之前」，故須用完成不定詞主動式 to have carried。",
                  "第二空考 be worth + V-ing（主動形式表被動語意），故用 preserving。"
                ],
                conceptBasis: "報導動詞被動轉換（S is believed to have p.p.）與 be worth + V-ing。",
                optionAnalysis: {
                  A: "錯誤：to carry 未表現出過去已發生的時間差；且 worth 後不可接 being preserved。",
                  B: "錯誤：沉船不會自己「相信」，主要動詞須用被動 is believed。",
                  C: "錯誤：to have been carried 為被動（船被載運），語意錯誤；且 worth 後不接不定詞。",
                  D: "正確：is believed to have carried 精準呈現「據信當時曾載運」，worth preserving 符合主動表被動規則。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: en1-1-u3 (Ch3) ==================== */
        {
          id: "en1-1-u3",
          gradeId: "en1",
          gradeLabel: "高一",
          semesterId: "en1-1",
          semesterLabel: "一上",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch3",
          title: "不定詞、動名詞與連接詞邏輯",
          subtitle: "to V vs V-ing 語意辨析、對等／從屬連接詞與因果轉折閱讀",
          examTags: ["不定詞與動名詞", "remember/stop/try辨析", "介系詞to+V-ing", "對等連接詞", "從屬連接詞", "因果轉折閱讀"],
          summary:
            "本單元聚焦兩大高中核心文法支柱：其一為非限定動詞（不定詞 to V 與動名詞 V-ing）作受詞與主詞時的語意差異及常見片語（如 look forward to V-ing）；其二為對等連接詞（FANBOYS）、從屬連接詞與轉折副詞（however, therefore）的句法區別，培養閱讀長文時追蹤因果與轉折邏輯的能力。",
          lessons: {
            basic: {
              focus: "區分僅接不定詞（to V）與僅接動名詞（V-ing）的高頻動詞，以及對等連接詞的基本規則。",
              keyPoints: [
                {
                  heading: "不定詞（to V）與動名詞（V-ing）的語意直覺",
                  content:
                    "記憶動詞後面要接 to V 還是 V-ing，不需死背，可先抓語意直覺：「to V」常帶「未來、目的、尚未發生」的指向性，故 want, decide, hope, plan, promise, refuse, afford, manage 後面接 to V；「V-ing」常帶「已經發生、正在進行、習慣或經驗」的實感，故 enjoy, finish, avoid, mind, practice, suggest, admit, consider, quit 後面接 V-ing。此外，介系詞後面一律接動名詞（V-ing）。",
                  formula: "未來/意圖動詞 + to V ｜ 享受/完成/避免動詞 + V-ing ｜ 介系詞 + V-ing",
                  svgCaption: "to V 與 V-ing 核心動詞分類與時間指向圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="to V 與 V-ing 核心動詞分類與時間指向圖">
  <defs>
    <marker id="en-en1-1-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">不定詞 (to V) vs 動名詞 (V-ing) 語意指向圖</text>
  <rect x="22" y="46" width="208" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Verb + to V（指向未來／目的）</text>
  <text x="126" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">want / hope / plan / decide</text>
  <text x="126" y="108" text-anchor="middle" font-size="10" fill="#1e3a8a">promise / refuse / expect / fail</text>
  <text x="126" y="126" text-anchor="middle" font-size="10" fill="#1e3a8a">manage / afford / tend / offer</text>
  <rect x="34" y="138" width="184" height="42" rx="5" fill="#ffffff" stroke="#60a5fa"/>
  <text x="126" y="155" text-anchor="middle" font-size="10" fill="#0f172a">She decided to study abroad.</text>
  <text x="126" y="174" text-anchor="middle" font-size="10" fill="#2563eb">（尚未出國，指向未來行動）</text>
  <rect x="250" y="46" width="208" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Verb + V-ing（經驗／持續／避免）</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" fill="#78350f">enjoy / finish / avoid / mind</text>
  <text x="354" y="108" text-anchor="middle" font-size="10" fill="#78350f">practice / suggest / admit / deny</text>
  <text x="354" y="126" text-anchor="middle" font-size="10" fill="#78350f">consider / quit / postpone / risk</text>
  <rect x="262" y="138" width="184" height="42" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="354" y="155" text-anchor="middle" font-size="10" fill="#0f172a">He avoided making the mistake.</text>
  <text x="354" y="174" text-anchor="middle" font-size="10" fill="#b45309">（口訣：M-E-G-A-P-S 動詞）</text>
  <g class="svg-anno">
    <rect x="22" y="202" width="436" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">高頻介系詞 to + V-ing：look forward to / be used to / be devoted to / object to</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#047857">以上片語的 to 皆為介系詞，後方必接名詞或 V-ing，不可接原形動詞！</text>
  </g>
</svg>`
                },
                {
                  heading: "對等連接詞（FANBOYS）與從屬連接詞基本法則",
                  content:
                    "英文句子有一條鐵則：「一個完整子句只能有一個主要動詞，兩個子句之間必須有連接詞銜接（禁以逗點直接連接兩句，即 Comma Splice）」。對等連接詞（For, And, Nor, But, Or, Yet, So，口訣 FANBOYS）連接同等語法單位，且不能與從屬連接詞同時出現——例如「雖然……但是……」在英文中 although 與 but 只能二選一，「因為……所以……」because 與 so 只能二選一。",
                  formula: "Although S+V, S+V.（禁加 but）｜ Because S+V, S+V.（禁加 so）",
                  svgCaption: "中英文連接詞「二選一」鐵則與 FANBOYS 一覽圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中英文連接詞二選一鐵則與 FANBOYS 一覽圖">
  <defs>
    <marker id="en-en1-1-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">英文連接詞黃金法則：一組子句只要一個連接詞</text>
  <rect x="24" y="44" width="432" height="46" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">對等連接詞 FANBOYS</text>
  <text x="240" y="81" text-anchor="middle" font-size="11" fill="#1e3a8a">For (因為) · And (和) · Nor (也不) · But (但是) · Or (或) · Yet (然而) · So (所以)</text>
  <rect x="24" y="102" width="210" height="86" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="129" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">常見中式錯誤 (X)</text>
  <text x="129" y="144" text-anchor="middle" font-size="10" fill="#7f1d1d">Although it rained, but we</text>
  <text x="129" y="160" text-anchor="middle" font-size="10" fill="#7f1d1d">still went hiking.</text>
  <text x="129" y="178" text-anchor="middle" font-size="10" fill="#991b1b">Because he was late, so he ran.</text>
  <rect x="246" y="102" width="210" height="86" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="351" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">道地正確寫法 (O)</text>
  <text x="351" y="144" text-anchor="middle" font-size="10" fill="#14532d">Although it rained, we still</text>
  <text x="351" y="160" text-anchor="middle" font-size="10" fill="#14532d">went hiking. (或刪 Although)</text>
  <text x="351" y="178" text-anchor="middle" font-size="10" fill="#166534">Because he was late, he ran.</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">雙胞胎例外：Although 可與副詞 yet / still 搭配（Although..., yet/still...）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">但絕不可與對等連接詞 but 併用！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請改錯：\"I am looking forward to see you soon, because I missed you, so let's meet.\""
            },
            standard: {
              focus: "精通兩用動詞（stop / remember / forget / regret / try）接 to V 與 V-ing 的語意分野，以及連接詞 vs 介系詞 vs 副詞的三軌辨析。",
              keyPoints: [
                {
                  heading: "兩用動詞（stop / remember / forget / regret / try）語意分岔",
                  content:
                    "五組學測高頻動詞接 to V 與接 V-ing 意思截然不同：(1) stop to V（停下原動作「為了去做」另一件事）vs stop V-ing（停止正在做的動作）；(2) remember/forget to V（記得／忘記「要去做」未發生的事）vs remember/forget V-ing（記得／忘記「曾經做過」的事）；(3) regret to V（遺憾即將宣布壞消息，如 regret to inform you）vs regret V-ing（後悔做過某事）；(4) try to V（努力嘗試做某事）vs try V-ing（試試看某種方法）。",
                  formula: "remember/forget/regret + to V (未做) vs + V-ing (已做) | stop + to V (停下為了) vs + V-ing (戒除停止)",
                  svgCaption: "五大兩用動詞接 to V 與 V-ing 語意分岔圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五大兩用動詞接 to V 與 V-ing 語意分岔圖">
  <defs>
    <marker id="en-en1-1-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">兩用動詞語意分岔：to V vs V-ing</text>
  <rect x="20" y="42" width="110" height="26" rx="4" fill="#1e293b"/>
  <text x="75" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">動詞</text>
  <rect x="136" y="42" width="160" height="26" rx="4" fill="#0284c7"/>
  <text x="216" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">+ to V（目的／未做）</text>
  <rect x="302" y="42" width="158" height="26" rx="4" fill="#d97706"/>
  <text x="381" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">+ V-ing（已做／停止）</text>
  <rect x="20" y="74" width="110" height="30" rx="4" fill="#e2e8f0"/>
  <text x="75" y="93" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">stop</text>
  <rect x="136" y="74" width="160" height="30" rx="4" fill="#e0f2fe"/>
  <text x="216" y="93" text-anchor="middle" font-size="10" fill="#0369a1">停下來為了做 (stop to rest)</text>
  <rect x="302" y="74" width="158" height="30" rx="4" fill="#fef3c7"/>
  <text x="381" y="93" text-anchor="middle" font-size="10" fill="#92400e">停止正在做的 (stop smoking)</text>
  <rect x="20" y="108" width="110" height="30" rx="4" fill="#e2e8f0"/>
  <text x="75" y="127" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">remember/forget</text>
  <rect x="136" y="108" width="160" height="30" rx="4" fill="#e0f2fe"/>
  <text x="216" y="127" text-anchor="middle" font-size="10" fill="#0369a1">記得/忘記「要去做」</text>
  <rect x="302" y="108" width="158" height="30" rx="4" fill="#fef3c7"/>
  <text x="381" y="127" text-anchor="middle" font-size="10" fill="#92400e">記得/忘記「曾做過」</text>
  <rect x="20" y="142" width="110" height="30" rx="4" fill="#e2e8f0"/>
  <text x="75" y="161" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">regret</text>
  <rect x="136" y="142" width="160" height="30" rx="4" fill="#e0f2fe"/>
  <text x="216" y="161" text-anchor="middle" font-size="10" fill="#0369a1">遺憾即將告知 (to tell)</text>
  <rect x="302" y="142" width="158" height="30" rx="4" fill="#fef3c7"/>
  <text x="381" y="161" text-anchor="middle" font-size="10" fill="#92400e">後悔曾經做過 (saying)</text>
  <rect x="20" y="176" width="110" height="30" rx="4" fill="#e2e8f0"/>
  <text x="75" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">try</text>
  <rect x="136" y="176" width="160" height="30" rx="4" fill="#e0f2fe"/>
  <text x="216" y="195" text-anchor="middle" font-size="10" fill="#0369a1">努力設法達成目標</text>
  <rect x="302" y="176" width="158" height="30" rx="4" fill="#fef3c7"/>
  <text x="381" y="195" text-anchor="middle" font-size="10" fill="#92400e">試試看某種方法</text>
  <g class="svg-anno">
    <rect x="20" y="212" width="440" height="32" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實戰例：I forgot to lock the door（忘記鎖門） vs I forgot locking it（忘了曾鎖過）</text>
  </g>
</svg>`
                },
                {
                  heading: "連接詞 vs 介系詞 vs 轉折副詞三軌結構辨析",
                  content:
                    "克漏字與翻譯最愛考中文意思相同但「詞性不同」的三類邏輯詞：(1) 從屬連接詞後接「完整子句（S+V）」，如 although, because, while；(2) 介系詞（片語）後接「名詞或 V-ing」，如 despite, in spite of, because of, due to, owing to；(3) 轉折副詞（Conjunctive Adverbs）如 however, nevertheless, therefore, moreover 不可直接連接兩個子句，前面必須有句點（.）或分號（;），後方加逗點。",
                  formula: "Conj + S+V | Prep + N/V-ing | ; Adv, S+V（分號或句點隔開）",
                  svgCaption: "因果與轉折邏輯詞三軌句法對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="因果與轉折邏輯詞三軌句法對照圖">
  <defs>
    <marker id="en-en1-1-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">克漏字必考：連接詞 vs 介系詞 vs 轉折副詞</text>
  <rect x="20" y="44" width="140" height="146" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">連接詞 (+ S + V)</text>
  <text x="90" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">轉折：although / though</text>
  <text x="90" y="108" text-anchor="middle" font-size="10" fill="#1e3a8a">even though / while</text>
  <line x1="34" y1="120" x2="146" y2="120" stroke="#93c5fd"/>
  <text x="90" y="140" text-anchor="middle" font-size="10" fill="#1e3a8a">因果：because / since</text>
  <text x="90" y="158" text-anchor="middle" font-size="10" fill="#1e3a8a">as / now that</text>
  <text x="90" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">後必接完整子句</text>
  <rect x="170" y="44" width="140" height="146" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">介系詞 (+ N / V-ing)</text>
  <text x="240" y="90" text-anchor="middle" font-size="10" fill="#78350f">轉折：despite</text>
  <text x="240" y="108" text-anchor="middle" font-size="10" fill="#78350f">in spite of / regardless of</text>
  <line x1="184" y1="120" x2="296" y2="120" stroke="#fcd34d"/>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#78350f">因果：because of</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#78350f">due to / owing to</text>
  <text x="240" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">後接名詞片語或 V-ing</text>
  <rect x="320" y="44" width="140" height="146" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="390" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">副詞 (; Adv, S+V)</text>
  <text x="390" y="90" text-anchor="middle" font-size="10" fill="#5b21b6">轉折：however / yet</text>
  <text x="390" y="108" text-anchor="middle" font-size="10" fill="#5b21b6">nevertheless / nonetheless</text>
  <line x1="334" y1="120" x2="446" y2="120" stroke="#c4b5fd"/>
  <text x="390" y="140" text-anchor="middle" font-size="10" fill="#5b21b6">因果：therefore / thus</text>
  <text x="390" y="158" text-anchor="middle" font-size="10" fill="#5b21b6">consequently / hence</text>
  <text x="390" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">無連接兩句之功能</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">一秒秒殺法：看到逗點＋空格＋逗點（, ______,）常選 however / therefore</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#7f1d1d">若 despite 後想接子句，須寫成 despite the fact that + S + V</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "選出正確選項：\"______ the heavy fog, the ferry departed on time.\" (Although / Despite / However)"
            },
            advanced: {
              focus: "[超綱延伸] 掌握動名詞的「邏輯主詞（所有格/受格＋V-ing）」、不定詞完成式與進階讓步倒裝（Adj + as/though + S + V）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 動名詞的邏輯主詞與不定詞的時態／語態變化",
                  content:
                    "當動名詞的動作執行者與主要子句主詞不同時，可在 V-ing 前加上所有格（正式書面）或受格（口語）作為邏輯主詞，例如 \"Do you mind my/me opening the window?\" 或 \"Tom's arriving late delayed the meeting.\"。此外，不定詞亦有被動式（to be p.p.）與完成式（to have p.p.），例如 \"She pretended to have read the book.\" 表示「假裝（之前）已經讀過」，比主句動作更早發生。",
                  formula: "所有格/受格 + V-ing（動名詞邏輯主詞）｜ pretend/seem + to have p.p.（先於主句）",
                  svgCaption: "動名詞邏輯主詞與不定詞四種型態矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動名詞邏輯主詞與不定詞四種型態矩陣圖">
  <defs>
    <marker id="en-en1-1-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 非限定動詞的邏輯主詞與完成／被動型態</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">動名詞邏輯主詞</text>
  <text x="126" y="88" text-anchor="middle" font-size="10" fill="#134e4a">所有格(正式) / 受格(口語) + V-ing</text>
  <rect x="32" y="100" width="188" height="72" rx="6" fill="#ffffff" stroke="#14b8a6"/>
  <text x="126" y="118" text-anchor="middle" font-size="10" fill="#0f172a">I appreciate your helping me.</text>
  <text x="126" y="138" text-anchor="middle" font-size="10" fill="#0f172a">His being absent worried us.</text>
  <text x="126" y="158" text-anchor="middle" font-size="10" fill="#0f766e">（置句首作主詞時必用所有格）</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">不定詞四型態 (時態×語態)</text>
  <rect x="260" y="80" width="188" height="22" rx="4" fill="#ffffff" stroke="#38bdf8"/>
  <text x="354" y="95" text-anchor="middle" font-size="10" fill="#0f172a">一般主動：to do</text>
  <rect x="260" y="106" width="188" height="22" rx="4" fill="#ffffff" stroke="#38bdf8"/>
  <text x="354" y="121" text-anchor="middle" font-size="10" fill="#0f172a">一般被動：to be done</text>
  <rect x="260" y="132" width="188" height="22" rx="4" fill="#ffffff" stroke="#38bdf8"/>
  <text x="354" y="147" text-anchor="middle" font-size="10" fill="#0f172a">完成主動：to have done</text>
  <rect x="260" y="158" width="188" height="22" rx="4" fill="#ffffff" stroke="#38bdf8"/>
  <text x="354" y="173" text-anchor="middle" font-size="10" fill="#0f172a">完成被動：to have been done</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">分科常考：seem / appear / pretend / claim + to have p.p.（表先前已發生）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">He seems to have forgotten our appointment.（他似乎已經忘了我們的約定）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 進階讓步倒裝：Adj / N(去冠詞) + as/though + S + V",
                  content:
                    "高階閱讀與英文作文加分句構常將 although 改寫為讓步倒裝：將表語形容詞、副詞或「去掉冠詞的單數名詞」提到句首，後接 as 或 though（不可用 although）。例如：\"Although he is young, he leads the lab.\" → \"Young as/though he is, he leads the lab.\"；若為名詞則須省略 a/an：\"Child as he is, he speaks three languages.\"（不可寫 A child as he is）。",
                  formula: "Adj / Adv / 單數名詞(去 a/an) + as/though + S + V, Main Clause",
                  svgCaption: "進階讓步倒裝句（as / though）轉換結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="進階讓步倒裝句轉換結構圖">
  <defs>
    <marker id="en-en1-1-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 讓步倒裝句：Adj / N + as / though + S + V</text>
  <rect x="26" y="44" width="428" height="40" rx="7" fill="#f1f5f9" stroke="#64748b"/>
  <text x="240" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">原句：Although the task was difficult, the team finished it.</text>
  <line x1="240" y1="84" x2="240" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en1-1-u3-m6)"/>
  <rect x="26" y="112" width="428" height="74" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">倒裝：Difficult as/though the task was, the team finished it.</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#4c1d95">• 副詞倒裝：Hard as he tried, he could not open the vault.</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#4c1d95">• 名詞倒裝（必去冠詞）：Hero as he was, he remained humble.</text>
  <g class="svg-anno">
    <rect x="26" y="198" width="428" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">兩大禁忌：1. 倒裝句中絕不可用 although ｜ 2. 單數可數名詞移到句首必刪 a/an</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">錯：A scientist as she is... → 正：Scientist as she is...</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請將 \"Although he is a novice, his design won first prize.\" 改寫為以 Novice 開頭的讓步倒裝句。"
            }
          },
          confusions: [
            {
              title: "used to V / be used to V-ing / be used to V 三胞胎辨析",
              compareTable: {
                headers: ["句型", "中文語意", "典型例句"],
                rows: [
                  ["used to + VR", "過去曾經習慣……（現在已不再）", "She used to drink coffee every morning."],
                  ["be/get used to + V-ing/N", "習慣於……（to 為介系詞）", "She is used to waking up at six."],
                  ["be used to + VR", "被用來做……（use 的被動＋目的不定詞）", "Bamboo is used to make musical instruments."]
                ]
              },
              trapAlert: "看到 be used to 時先看主詞：人作主詞多為「習慣於（+ V-ing）」；物作主詞多為「被用來（+ VR）」。"
            },
            {
              title: "連接詞 while 的三大語意功能",
              compareTable: {
                headers: ["語意功能", "中文翻譯", "閱讀與克漏字例句"],
                rows: [
                  ["時間（同時進行）", "當……的時候", "While I was cooking, the phone rang."],
                  ["對比（兩者對照）", "然而；相對地", "Cats are independent, while dogs seek company."],
                  ["讓步（置於句首）", "雖然；儘管", "While I admire his courage, I disagree with his plan."]
                ]
              },
              trapAlert: "高中閱讀測驗中，while 置於句首幾乎九成作「雖然（= Although）」解，千萬別硬翻成「當……時」而誤解作者立場！"
            }
          ],
          questions: [
            {
              id: "en-en1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "After living in northern Taiwan for two winters, Carlos has finally gotten used to ______ an umbrella everywhere he goes.",
              options: [
                { label: "A", text: "carrying" },
                { label: "B", text: "carry" },
                { label: "C", text: "carried" },
                { label: "D", text: "be carried" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識片語結構：get used to（漸漸習慣於）中的 to 是介系詞，而非不定詞標記。",
                  "介系詞後方必接名詞或動名詞（V-ing），故選 carrying。"
                ],
                conceptBasis: "be/get used to + V-ing（習慣於）的介系詞結構。",
                optionAnalysis: {
                  A: "正確：get used to 後接動名詞 carrying，表習慣隨身帶傘。",
                  B: "錯誤：原形動詞 carry 誤將介系詞 to 當作不定詞。",
                  C: "錯誤：過去分詞 carried 無法直接置於介系詞 to 後表主動動作。",
                  D: "錯誤：be carried 為原形被動，語法與語意皆錯。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "I clearly remember ______ the lab door before leaving, so someone else must have unlocked it later.",
              options: [
                { label: "A", text: "to lock" },
                { label: "B", text: "locking" },
                { label: "C", text: "locked" },
                { label: "D", text: "being locked" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依據後半句推論 \"someone else must have unlocked it later\"（一定是別人後來開的鎖），可知說話者清楚記得「曾經鎖過門」。",
                  "remember + V-ing 表「記得曾做過某事」，故選 locking。"
                ],
                conceptBasis: "兩用動詞 remember + to V（記得要去做）vs remember + V-ing（記得曾做過）。",
                optionAnalysis: {
                  A: "錯誤：remember to lock 表「記得要去鎖」，不合 clearly remember 與過去已發生之語境。",
                  B: "正確：remember locking 表清楚記得先前已完成鎖門這個動作。",
                  C: "錯誤：remember 後不可直接接過去分詞 locked 作受詞。",
                  D: "錯誤：being locked 為被動（記得自己被鎖），語意不合。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測連接詞與介系詞題",
              stem: "______ the severe drought that lasted nearly six months, the mountain reservoir still supplied enough drinking water to nearby towns.",
              options: [
                { label: "A", text: "Although" },
                { label: "B", text: "However" },
                { label: "C", text: "Despite" },
                { label: "D", text: "Because of" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視空格後結構：\"the severe drought (that lasted nearly six months)\" 整體為一個名詞片語（含修飾它的關係子句），沒有獨立的主句動詞，故空格須填介系詞。",
                  "檢視前後邏輯：嚴重乾旱 vs 仍供應足夠飲水，屬「讓步轉折」關係，故選介系詞 Despite。"
                ],
                conceptBasis: "介系詞（Despite）與連接詞（Although）、副詞（However）的結構與語意辨析。",
                optionAnalysis: {
                  A: "錯誤：Although 為連接詞，後方須接完整子句，不可只接名詞片語 the severe drought。",
                  B: "錯誤：However 為副詞，無連接名詞片語作讓步狀語的功能。",
                  C: "正確：Despite 為表讓步的介系詞，後方接名詞片語 the severe drought（即使帶有關係子句修飾仍屬名詞片語）。",
                  D: "錯誤：Because of 雖為介系詞，但表「因為」，與前後轉折語意相反。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創因果轉折閱讀",
              passage: {
                title: "The Paradox of Free Public Transit",
                meta: "原創英文社會觀察短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "To cut traffic jams and carbon emissions, several European cities have experimented with making buses and trams completely free for residents. At first glance, removing ticket fares seems like a guaranteed way to persuade drivers to leave their cars at home. Yet transport studies reveal a surprising twist. While fare-free transit sharply increases overall ridership, most of the new passengers are not former car owners; instead, they are people who previously walked or cycled short distances. Car commuters often refuse to switch because convenience and travel time matter far more to them than saving a few euros. Consequently, free transit alone rarely reduces highway congestion as dramatically as politicians hope. Nevertheless, urban planners do not consider these programs failures. Free buses significantly lower daily living costs for students, seniors, and low-income workers, giving them wider access to jobs and healthcare. To truly lure drivers off the road, experts suggest combining affordable fares with faster, more frequent bus routes and stricter downtown parking limits."
                  }
                ]
              },
              stem: "Why does free public transit often fail to significantly reduce car traffic?",
              options: [
                { label: "A", text: "Most drivers cannot figure out how to read urban bus schedules." },
                { label: "B", text: "Buses become too slow because they stop to check every passenger's ticket." },
                { label: "C", text: "Local governments forbid low-income workers from using downtown highways." },
                { label: "D", text: "Drivers value speed and convenience more than ticket savings, so new riders are mainly former walkers and cyclists." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "追蹤文章轉折詞 Yet 與因果詞 because / Consequently。",
                  "原文指出新乘客多為原本走路或騎腳踏車的人，而開車族在意便利性與通勤時間遠勝過省下幾歐元（convenience and travel time matter far more to them than saving a few euros）。"
                ],
                conceptBasis: "追蹤 Yet / instead / because / Consequently 因果轉折邏輯。",
                optionAnalysis: {
                  A: "錯誤：文中未提及開車族看不懂公車時刻表。",
                  B: "錯誤：免費大眾運輸已取消票價，無須驗票。",
                  C: "錯誤：文中未提及禁止低收入勞工使用高速公路。",
                  D: "正確：精準整合原文兩大原因——新乘客主要是原本步行／單車族，且駕駛人更重視便利與時間。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創因果轉折閱讀",
              passage: {
                title: "The Paradox of Free Public Transit",
                meta: "原創英文社會觀察短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "To cut traffic jams and carbon emissions, several European cities have experimented with making buses and trams completely free for residents. At first glance, removing ticket fares seems like a guaranteed way to persuade drivers to leave their cars at home. Yet transport studies reveal a surprising twist. While fare-free transit sharply increases overall ridership, most of the new passengers are not former car owners; instead, they are people who previously walked or cycled short distances. Car commuters often refuse to switch because convenience and travel time matter far more to them than saving a few euros. Consequently, free transit alone rarely reduces highway congestion as dramatically as politicians hope. Nevertheless, urban planners do not consider these programs failures. Free buses significantly lower daily living costs for students, seniors, and low-income workers, giving them wider access to jobs and healthcare. To truly lure drivers off the road, experts suggest combining affordable fares with faster, more frequent bus routes and stricter downtown parking limits."
                  }
                ]
              },
              stem: "What does the word \"While\" mean in the sentence \"While fare-free transit sharply increases overall ridership, most of the new passengers are not former car owners\"?",
              options: [
                { label: "A", text: "Although" },
                { label: "B", text: "Because" },
                { label: "C", text: "During the time that" },
                { label: "D", text: "Unless" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視該句前後語意：前半「免費交通大幅增加總搭乘人次」vs 後半「多數新乘客並非原本的開車族」，兩者為明顯的讓步轉折關係。",
                  "While 置於句首引導讓步子句時，同義於 Although。"
                ],
                conceptBasis: "連接詞 while 在閱讀語境中作「雖然（= Although）」解之辨析。",
                optionAnalysis: {
                  A: "正確：前後形成讓步轉折，while 在此等同 Although。",
                  B: "錯誤：前半與後半並非因果關係。",
                  C: "錯誤：此句非描述兩個同時發生的時間動作。",
                  D: "錯誤：unless 表「除非」，與文意完全不符。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創因果轉折閱讀",
              passage: {
                title: "Why Sleep Helps Us Solve Tough Problems",
                meta: "原創英文腦科學短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Have you ever struggled with a math puzzle all evening, only to wake up the next morning with the answer suddenly clear? Psychologists call this phenomenon the 'incubation effect.' During waking hours, our brains tend to fixate on familiar strategies, even when those methods lead to dead ends. Once we stop consciously forcing a solution and fall asleep, however, the brain enters a very different mode. During rapid eye movement (REM) sleep, neural networks quietly replay recent memories and connect distant ideas that rarely interact when we are awake. In a well-known experiment, participants who took a short nap after studying a tricky number pattern were twice as likely to spot the hidden shortcut as those who stayed awake. Therefore, pulling an all-nighter before an exam often backfires: without adequate rest, the brain loses its chance to reorganize information. Rather than pushing through exhaustion, stepping away to sleep may be the smartest way to work."
                  }
                ]
              },
              stem: "According to the passage, what is the main benefit of taking a break to sleep when facing a difficult problem?",
              options: [
                { label: "A", text: "It allows the brain to permanently erase incorrect memories from the evening." },
                { label: "B", text: "It enables neural networks during REM sleep to reorganize memories and link distant ideas." },
                { label: "C", text: "It helps students memorize twice as many formulas while consciously awake." },
                { label: "D", text: "It prevents the brain from entering rapid eye movement sleep." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "以 Scanning 定位 REM sleep 與實驗結果。",
                  "原文指出快速動眼期睡眠會重播記憶並連結平時罕有互動的遙遠想法（replay recent memories and connect distant ideas），且能重組資訊（reorganize information）。"
                ],
                conceptBasis: "科普閱讀因果鏈整理與細節同義改寫。",
                optionAnalysis: {
                  A: "錯誤：睡眠是「重播並連結」記憶，並非永久抹除錯誤記憶。",
                  B: "正確：精準對應原文 REM 睡眠期間神經網路重組並連結遙遠想法之機制。",
                  C: "錯誤：實驗比較的是午睡組與保持清醒組發現捷徑的機率，並非清醒時背誦公式。",
                  D: "錯誤：快速動眼期睡眠正是促成靈感的關鍵，並非要阻止它。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階閱讀與語法整合題",
              passage: {
                title: "Why Sleep Helps Us Solve Tough Problems",
                meta: "原創英文腦科學短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Have you ever struggled with a math puzzle all evening, only to wake up the next morning with the answer suddenly clear? Psychologists call this phenomenon the 'incubation effect.' During waking hours, our brains tend to fixate on familiar strategies, even when those methods lead to dead ends. Once we stop consciously forcing a solution and fall asleep, however, the brain enters a very different mode. During rapid eye movement (REM) sleep, neural networks quietly replay recent memories and connect distant ideas that rarely interact when we are awake. In a well-known experiment, participants who took a short nap after studying a tricky number pattern were twice as likely to spot the hidden shortcut as those who stayed awake. Therefore, pulling an all-nighter before an exam often backfires: without adequate rest, the brain loses its chance to reorganize information. Rather than pushing through exhaustion, stepping away to sleep may be the smartest way to work."
                  }
                ]
              },
              stem: "[超綱延伸] In the passage, the phrase \"stop consciously forcing a solution\" uses a gerund (forcing), whereas \"only to wake up\" uses an infinitive. Which of the following statements accurately explains both usages?",
              options: [
                { label: "A", text: "\"stop forcing\" means pausing in order to force a solution, and \"only to wake up\" expresses a planned purpose." },
                { label: "B", text: "\"stop forcing\" is grammatically interchangeable with \"stop to force,\" and \"only to\" means \"never.\"" },
                { label: "C", text: "\"stop forcing\" means ceasing the ongoing effort to force an answer, and \"only to wake up\" introduces an unexpected result." },
                { label: "D", text: "\"forcing\" functions as a past participle, and \"to wake up\" acts as the subject of the sentence." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨析 stop + V-ing：表示「停止正在進行的動作」，即停止強行苦思答案。",
                  "辨析 only to + VR：為不定詞表「出乎意料的結果（結果卻……）」之慣用結構。"
                ],
                conceptBasis: "stop + V-ing 與結果不定詞（only to + VR）進階語法解析。",
                optionAnalysis: {
                  A: "錯誤：將 stop + V-ing 與 stop + to V 的意思顛倒，且 only to 表意外結果而非預先計畫。",
                  B: "錯誤：stop forcing 與 stop to force 語意截然不同，不可互換。",
                  C: "正確：準確說明 stop + V-ing 表停止持續中的動作，only to VR 引出意外結果。",
                  D: "錯誤：forcing 為動名詞作受詞，非過去分詞；to wake up 亦非主詞。"
                }
              }
            },
            {
              id: "en-en1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科讓步倒裝與不定詞題",
              stem: "[超綱延伸] ______ the experiment seemed at first, the young chemist pretended ______ the unexpected reaction long before her advisor arrived.",
              options: [
                { label: "A", text: "Although risky; to predict" },
                { label: "B", text: "Risky although; predicting" },
                { label: "C", text: "Risky as; to be predicted" },
                { label: "D", text: "Risky as; to have predicted" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一空句首缺少連接詞且形容詞提前，屬讓步倒裝結構「Adj + as/though + S + V」，不可用 although，故選 Risky as。",
                  "第二空動詞 pretend 後接不定詞；由 long before her advisor arrived 可知「預測」早於「假裝」發生，故須用完成不定詞主動式 to have predicted。"
                ],
                conceptBasis: "讓步倒裝（Adj + as + S + V）與完成不定詞（pretend to have p.p.）。",
                optionAnalysis: {
                  A: "錯誤：Although 後不可直接接形容詞構成倒裝，須為完整子句 Although the experiment seemed risky。",
                  B: "錯誤：讓步倒裝中不可用 although，且 pretend 後不接 V-ing。",
                  C: "錯誤：to be predicted 為被動式，化學家是主動預測反應，非被預測。",
                  D: "正確：Risky as 符合讓步倒裝，to have predicted 精準呈現先於主句的完成動作。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "en1-2",
      semesterLabel: "一下",
      bookTitle: "必修英文一下：關係子句、名詞子句與綜合克漏字",
      units: [
        /* ==================== Unit 4: en1-2-u1 (Ch4) ==================== */
        {
          id: "en1-2-u1",
          gradeId: "en1",
          gradeLabel: "高一",
          semesterId: "en1-2",
          semesterLabel: "一下",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch4",
          title: "形容詞子句：關係代名詞與關係副詞",
          subtitle: "限定 vs 非限定、介系詞＋whom/which、whose/what 辨析與科普長句拆解",
          examTags: ["關係代名詞", "限定與非限定", "介系詞+which", "關係副詞", "whose與what辨析", "科普長句拆解"],
          summary:
            "本單元深入拆解英文長難句最核心的修飾結構——形容詞子句（關係子句）。從關係代名詞（who/whom/whose/which/that）與關係副詞（where/when/why）的「缺不缺主／受詞」判斷術出發，延伸至限定與非限定（逗點禁忌）、介系詞＋which/whom 以及複合關代 what 的精準辨析。",
          lessons: {
            basic: {
              focus: "掌握關係代名詞的格位選擇（主格、受格、所有格）以及「判斷子句是否缺主詞／受詞」的核心檢驗法。",
              keyPoints: [
                {
                  heading: "關係代名詞格位選填與「缺項檢驗法」",
                  content:
                    "形容詞子句（Relative Clause）像大型形容詞一樣置於先行詞（Antecedent）之後進行修飾。選填關係詞時，切忌憑中文直覺翻譯，必須檢查「後方子句缺少什麼成分」：若缺主詞或受詞，必選關係代名詞（人用 who/whom/that，物用 which/that）；若先行詞與後方名詞具所屬關係（如 the author whose novel...），不論人或物皆用所有格 whose；若受格關代前方無逗點且無介系詞，常可省略。",
                  formula: "缺主/受詞 → who/whom/which/that ｜ 缺所有格 → whose + N ｜ 完整不缺 → 關係副詞",
                  svgCaption: "關係代名詞與關係副詞「缺項檢驗」決策樹",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="關係代名詞與關係副詞缺項檢驗決策樹">
  <defs>
    <marker id="en-en1-2-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">關係詞選填第一步：檢查後方子句「缺不缺主／受詞」</text>
  <rect x="140" y="40" width="200" height="34" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">看空格後方子句結構</text>
  <line x1="185" y1="74" x2="90" y2="104" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en1-2-u1-m1)"/>
  <line x1="240" y1="74" x2="240" y2="104" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en1-2-u1-m1)"/>
  <line x1="295" y1="74" x2="390" y2="104" stroke="#475569" stroke-width="1.5" marker-end="url(#en-en1-2-u1-m1)"/>
  <rect x="20" y="108" width="140" height="84" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">缺主詞或受詞</text>
  <text x="90" y="148" text-anchor="middle" font-size="10" fill="#1e3a8a">人：who / whom / that</text>
  <text x="90" y="166" text-anchor="middle" font-size="10" fill="#1e3a8a">物：which / that</text>
  <text x="90" y="184" text-anchor="middle" font-size="10" fill="#334155">the city which I visited</text>
  <rect x="170" y="108" width="140" height="84" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">缺所有格 (的)</text>
  <text x="240" y="148" text-anchor="middle" font-size="10" fill="#78350f">人／物皆用 whose</text>
  <text x="240" y="166" text-anchor="middle" font-size="10" fill="#78350f">whose + 無冠詞名詞</text>
  <text x="240" y="184" text-anchor="middle" font-size="10" fill="#334155">a house whose roof...</text>
  <rect x="320" y="108" width="140" height="84" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">主詞受詞皆完整</text>
  <text x="390" y="148" text-anchor="middle" font-size="10" fill="#14532d">地點：where (=in which)</text>
  <text x="390" y="166" text-anchor="middle" font-size="10" fill="#14532d">時間：when (=on/in which)</text>
  <text x="390" y="184" text-anchor="middle" font-size="10" fill="#334155">原因：why (=for which)</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">經典陷阱：看到「地點名詞」別無腦選 where！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#7f1d1d">the town where I grew up（完整） vs the town which I love（love 缺受詞）</text>
  </g>
</svg>`
                },
                {
                  heading: "限定用法（無逗點）與非限定用法（有逗點）",
                  content:
                    "關係子句依語意功能分為兩種：限定用法（Restrictive，無逗點）用來縮小並界定先行詞範圍，刪掉後句意會改變或不明；非限定用法（Non-restrictive，有逗點）僅對已明確的先行詞（如專有名詞、獨一無二的人事物或整個前句）作補充說明。非限定用法有兩大文法鐵律：(1) 絕對禁用 that；(2) 關代即使當受詞也絕不可省略。此外，「, which」可指代前面一整句話，後方動詞必用單數。",
                  formula: "有逗點（非限定）→ 禁 that、禁省略 ｜ , which + 單數動詞（指代前整句）",
                  svgCaption: "限定與非限定關係子句語意與文法規則對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="限定與非限定關係子句對照圖">
  <defs>
    <marker id="en-en1-2-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">逗點決定命運：限定 vs 非限定關係子句</text>
  <rect x="20" y="44" width="212" height="144" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">限定用法（無逗點）</text>
  <text x="126" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">功能：縮小範圍，不可或缺</text>
  <text x="126" y="108" text-anchor="middle" font-size="10" fill="#0f172a">My sister who lives in</text>
  <text x="126" y="124" text-anchor="middle" font-size="10" fill="#0f172a">Tainan is a doctor.</text>
  <text x="126" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">暗示：我有不只一位姊妹</text>
  <text x="126" y="168" text-anchor="middle" font-size="10" fill="#334155">可用 that / 受格可省略</text>
  <rect x="248" y="44" width="212" height="144" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">非限定用法（有逗點）</text>
  <text x="354" y="88" text-anchor="middle" font-size="10" fill="#78350f">功能：額外補充，刪去不影響指涉</text>
  <text x="354" y="108" text-anchor="middle" font-size="10" fill="#0f172a">My sister, who lives in</text>
  <text x="354" y="124" text-anchor="middle" font-size="10" fill="#0f172a">Tainan, is a doctor.</text>
  <text x="354" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">暗示：我只有一位姊妹</text>
  <text x="354" y="168" text-anchor="middle" font-size="10" fill="#b91c1c">禁用 that / 絕不可省略</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">整句先行詞：He won the medal, which (=and this) surprised everyone.</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">指代前面整件事只能用 , which（不可用 , that），且動詞恆用單數！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請改錯：\"The solar observatory, that stands on the ridge, attracts thousands of visitors every year.\""
            },
            standard: {
              focus: "熟練介系詞＋whom/which 的還原轉換、關係副詞 where/when/why，以及複合關代 what 與 which/that 的分辨。",
              keyPoints: [
                {
                  heading: "介系詞＋whom / which 與關係副詞轉換",
                  content:
                    "當關係子句中的動詞或先行詞需要特定介系詞搭配時，介系詞可移至關代前方，構成「介系詞 + whom（人）/ which（物）」。切記兩大鐵則：介系詞正後方「絕不可接 who 或 that」，只能接 whom 或 which！而介系詞＋which 常可合體為關係副詞：in/at/on which → where（地點）；on/in/at which → when（時間）；for which → why（原因）。解題時可將先行詞放回子句尾端檢驗需要哪個介系詞（如 the method by which we solved it）。",
                  formula: "Prep + whom / which（禁 Prep + that/who）｜ in/on/at which = where / when",
                  svgCaption: "介系詞前置（Prep + which/whom）與關係副詞轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="介系詞前置與關係副詞轉換圖">
  <defs>
    <marker id="en-en1-2-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">介系詞 + whom / which 還原與合體規則</text>
  <rect x="24" y="44" width="432" height="40" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">基本式：This is the laboratory (which/that) she works in.</text>
  <line x1="160" y1="84" x2="130" y2="110" stroke="#0d9488" stroke-width="1.6" marker-end="url(#en-en1-2-u1-m3)"/>
  <line x1="320" y1="84" x2="350" y2="110" stroke="#0d9488" stroke-width="1.6" marker-end="url(#en-en1-2-u1-m3)"/>
  <rect x="24" y="114" width="210" height="72" rx="7" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="129" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">介系詞前置（正式書面）</text>
  <text x="129" y="156" text-anchor="middle" font-size="10" fill="#0f172a">the laboratory in which</text>
  <text x="129" y="172" text-anchor="middle" font-size="10" fill="#0f172a">she works (禁寫 in that)</text>
  <rect x="246" y="114" width="210" height="72" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="351" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">合體為關係副詞</text>
  <text x="351" y="156" text-anchor="middle" font-size="10" fill="#0f172a">the laboratory where</text>
  <text x="351" y="172" text-anchor="middle" font-size="10" fill="#0f172a">she works (後不留 in)</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">注意 the way 專屬規則：the way (in which / that) she speaks（禁寫 the way how）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">固定動詞片語不可拆開：the kid whom she looks after（禁寫 after whom she looks）</text>
  </g>
</svg>`
                },
                {
                  heading: "複合關係代名詞 what（= the thing which）精準辨析",
                  content:
                    "學測克漏字最愛將 what 與 which / that 並列設陷。牢記公式：「what = 先行詞 + 關係代名詞（the thing(s) that/which）」。因此使用 what 必須同時滿足兩個條件：(1) 前面「沒有」名詞先行詞；(2) 後方子句「缺少」主詞或受詞。只要前方已經有名詞先行詞（如 the advice, all, everything），空格就絕不能填 what，必須填 that 或 which。",
                  formula: "無先行詞 + 後方缺主/受詞 → what ｜ 有先行詞 + 後方缺主/受詞 → which / that",
                  svgCaption: "what vs that vs which 三角判別矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="what vs that vs which 三角判別矩陣圖">
  <defs>
    <marker id="en-en1-2-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">克漏字必考三角辨析：what / that / which</text>
  <rect x="20" y="44" width="140" height="142" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="90" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">what</text>
  <text x="90" y="88" text-anchor="middle" font-size="10" fill="#4c1d95">前方：無先行詞</text>
  <text x="90" y="106" text-anchor="middle" font-size="10" fill="#4c1d95">後方：缺主詞或受詞</text>
  <line x1="34" y1="118" x2="146" y2="118" stroke="#c4b5fd"/>
  <text x="90" y="138" text-anchor="middle" font-size="10" fill="#0f172a">Tell me what</text>
  <text x="90" y="156" text-anchor="middle" font-size="10" fill="#0f172a">you saw.</text>
  <text x="90" y="176" text-anchor="middle" font-size="10" fill="#6d28d9">(= the thing which)</text>
  <rect x="170" y="44" width="140" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">which / that (關代)</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">前方：有先行詞</text>
  <text x="240" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">後方：缺主詞或受詞</text>
  <line x1="184" y1="118" x2="296" y2="118" stroke="#93c5fd"/>
  <text x="240" y="138" text-anchor="middle" font-size="10" fill="#0f172a">Tell me the story</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#0f172a">which/that you heard.</text>
  <text x="240" y="176" text-anchor="middle" font-size="10" fill="#1d4ed8">(先行詞 = the story)</text>
  <rect x="320" y="44" width="140" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">that (名詞子句)</text>
  <text x="390" y="88" text-anchor="middle" font-size="10" fill="#14532d">前方：無先行詞(接V後)</text>
  <text x="390" y="106" text-anchor="middle" font-size="10" fill="#14532d">後方：主受詞完整</text>
  <line x1="334" y1="118" x2="446" y2="118" stroke="#86efac"/>
  <text x="390" y="138" text-anchor="middle" font-size="10" fill="#0f172a">I know that</text>
  <text x="390" y="156" text-anchor="middle" font-size="10" fill="#0f172a">he passed the test.</text>
  <text x="390" y="176" text-anchor="middle" font-size="10" fill="#166534">(僅作連接，不當成分)</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">口訣：all that = what（故看到 all ______ 必填 that，絕不可填 what！）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">例：All that matters is honesty. = What matters is honesty.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "選出正確詞彙：\"Everything ______ you need for the chemistry lab is already on the bench.\" (what / that / which)"
            },
            advanced: {
              focus: "[超綱延伸] 掌握數量詞＋of＋whom/which（vs of them 分號陷阱）、關代省略與分詞化簡，以及抽象地點名詞接 where。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 數量詞 + of + whom/which 與標點符號連接陷阱",
                  content:
                    "分科測驗與閱讀長句常見「部分指涉」結構：some / most / half / two / none + of + whom（人）/ which（物）。解題關鍵在於「看標點與有無對等連接詞 and」：若兩句之間只有逗點（,）且沒有 and，必須用關代 whom / which 才能承擔連接功能（\"She wrote five novels, two of which became bestsellers.\"）；若前面有分號（;）或對等連接詞 and，則不可再用關代，須改回一般代名詞 them（\"..., and two of them became bestsellers.\"）。",
                  formula: ", + 數量詞 of whom/which（無 and）｜ ; / , and + 數量詞 of them（已有連接詞）",
                  svgCaption: "數量詞 of which 與 of them 標點連接判別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數量詞 of which 與 of them 標點連接判別圖">
  <defs>
    <marker id="en-en1-2-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 數量詞 + of + whom/which vs of them</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">僅有逗點 (無 and / 分號)</text>
  <text x="126" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">需要關代兼負連接兩句之責</text>
  <rect x="32" y="102" width="188" height="68" rx="5" fill="#ffffff" stroke="#60a5fa"/>
  <text x="126" y="122" text-anchor="middle" font-size="10" fill="#0f172a">He interviewed 20 nurses,</text>
  <text x="126" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">most of whom</text>
  <text x="126" y="158" text-anchor="middle" font-size="10" fill="#0f172a">worked night shifts.</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">已有 and / but / 分號 (;)</text>
  <text x="354" y="88" text-anchor="middle" font-size="10" fill="#78350f">已有連接功能，改用受格代名詞</text>
  <rect x="260" y="102" width="188" height="68" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="354" y="122" text-anchor="middle" font-size="10" fill="#0f172a">He interviewed 20 nurses,</text>
  <text x="354" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">and most of them</text>
  <text x="354" y="158" text-anchor="middle" font-size="10" fill="#0f172a">worked night shifts.</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">延伸變體：若無逗點且為分詞片語（無第二動詞），則用獨立分詞結構</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">He interviewed 20 nurses, most of them working night shifts.（working 非動詞）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 抽象「空間／情境」先行詞搭配 where",
                  content:
                    "高階閱讀中，關係副詞 where 的先行詞不限於實體地理名詞（city, park），常擴展至抽象的「情境、階段、系統、點」等名詞，如 situation, case, point, stage, system, atmosphere, environment。例如：\"We have reached a stage where AI can draft legal contracts.\"（我們已進入人工智慧能草擬法律合約的階段），此處 where 等同 in which（在該階段中）。",
                  formula: "situation / case / point / stage / system + where (= in which) + 完整子句",
                  svgCaption: "抽象先行詞搭配關係副詞 where 結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="抽象先行詞搭配關係副詞 where 結構圖">
  <defs>
    <marker id="en-en1-2-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 抽象「情境／階段」先行詞 + where</text>
  <rect x="24" y="46" width="156" height="136" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="102" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">高頻抽象先行詞</text>
  <text x="102" y="92" text-anchor="middle" font-size="11" fill="#134e4a">situation（情境）</text>
  <text x="102" y="112" text-anchor="middle" font-size="11" fill="#134e4a">case（案例／情況）</text>
  <text x="102" y="132" text-anchor="middle" font-size="11" fill="#134e4a">point / stage（階段）</text>
  <text x="102" y="152" text-anchor="middle" font-size="11" fill="#134e4a">system / society</text>
  <text x="102" y="172" text-anchor="middle" font-size="11" fill="#134e4a">atmosphere（氛圍）</text>
  <line x1="180" y1="114" x2="218" y2="114" stroke="#0d9488" stroke-width="2" marker-end="url(#en-en1-2-u1-m6)"/>
  <rect x="224" y="46" width="232" height="136" rx="8" fill="#ffffff" stroke="#0284c7"/>
  <text x="340" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">+ where (= in which) + 完整子句</text>
  <text x="340" y="96" text-anchor="middle" font-size="10" fill="#0f172a">1. a situation where both sides win</text>
  <text x="340" y="114" text-anchor="middle" font-size="10" fill="#475569">（雙方都能獲勝的情境）</text>
  <text x="340" y="140" text-anchor="middle" font-size="10" fill="#0f172a">2. a point where costs exceed gains</text>
  <text x="340" y="158" text-anchor="middle" font-size="10" fill="#475569">（成本超過收益的臨界點）</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">雙重確認：仍須檢驗後方子句是否完整！若缺受詞則改回 which / that</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">對比：a situation that we must avoid（avoid 缺受詞，故不用 where）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請選填正確詞彙：\"The museum acquired thirty rare maps, half of ______ date back to the seventeenth century.\" (them / which / that)"
            }
          },
          confusions: [
            {
              title: "限定關代只用 that（避免 which）的四大高頻情境",
              compareTable: {
                headers: ["先行詞特徵", "典型例句", "說明"],
                rows: [
                  ["人與動物／事物並列", "the hikers and their dogs that were rescued", "who 無法指動物，which 無法指人，統一用 that"],
                  ["含最高級或序數修飾", "the finest poem that I have ever read", "the first / the best / the only 等後慣用 that"],
                  ["不定代名詞先行詞", "all / everything / nothing / little that matters", "不定代名詞後幾乎固定搭配 that"],
                  ["疑問詞 who / which 開頭", "Who that knows him would doubt his honesty?", "避免 who who 或 which which 重複拗口"]
                ]
              },
              trapAlert: "但切記「有逗點（非限定）」與「介系詞正後方」兩大場合絕對禁用 that，優先級高於上述習慣！"
            },
            {
              title: "whose + N 與 of which 的互換關係",
              compareTable: {
                headers: ["結構", "例句（指物所有格）", "語序注意"],
                rows: [
                  ["whose + N", "a startup whose founder won an award", "whose 後直接接無冠詞名詞（禁寫 whose the founder）"],
                  ["the N + of which", "a startup the founder of which won an award", "of which 前方的名詞必須加上定冠詞 the"],
                  ["of which + the N", "a startup of which the founder won an award", "屬於正式學術與科普報導常見寫法"]
                ]
              },
              trapAlert: "whose 可同時指人與指物（如 a tree whose branches...），是最精簡安全的選擇；看到空格後方緊接無冠詞名詞時，優先檢查 whose！"
            }
          ],
          questions: [
            {
              id: "en-en1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "The coastal village ______ my grandparents grew up has now turned into a lively harbor town.",
              options: [
                { label: "A", text: "where" },
                { label: "B", text: "which" },
                { label: "C", text: "whom" },
                { label: "D", text: "what" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢查後方子句 \"my grandparents grew up\"：主詞 my grandparents，不及物動詞片語 grew up，結構完整不缺主詞或受詞。",
                  "先行詞為地點 The coastal village，表「在該村莊長大（in which）」，故選關係副詞 where。"
                ],
                conceptBasis: "關係副詞 where（= in which）與關係代名詞 which 的缺項檢驗。",
                optionAnalysis: {
                  A: "正確：後方子句主述完整，先行詞為地點，用 where 等同 in which。",
                  B: "錯誤：若選 which，子句尾端須保留介系詞 in（which my grandparents grew up in）。",
                  C: "錯誤：whom 僅能指人，不可指地點。",
                  D: "錯誤：前方已有先行詞 The coastal village，不可用複合關代 what。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "We visited an eco-friendly library ______ roof is completely covered with native wildflowers to cool the building.",
              options: [
                { label: "A", text: "which" },
                { label: "B", text: "whose" },
                { label: "C", text: "that" },
                { label: "D", text: "where" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "觀察先行詞 an eco-friendly library 與後方無冠詞名詞 roof 的關係：圖書館「的」屋頂（its roof）。",
                  "表示所有格關係，不論人或物皆使用 whose。"
                ],
                conceptBasis: "所有格關係代名詞 whose（可指人或物）的句法結構。",
                optionAnalysis: {
                  A: "錯誤：which 無法直接置於無冠詞名詞 roof 前表示所有格。",
                  B: "正確：whose roof = the library's roof，精準銜接所有格關係。",
                  C: "錯誤：that 無所有格功能。",
                  D: "錯誤：where 為副詞，後方 roof 缺少限定詞（the/its）會導致文法錯誤。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測非限定關代題",
              stem: "The research team completed the clinical trial two months ahead of schedule, ______ greatly boosted investor confidence.",
              options: [
                { label: "A", text: "that" },
                { label: "B", text: "what" },
                { label: "C", text: "which" },
                { label: "D", text: "it" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識結構：前方有完整句子與逗點（,），後方為動詞片語 greatly boosted...，缺主詞且需要一個能連接兩句的關係代名詞。",
                  "逗點後指代前面整件事（非限定用法）只能用 which，禁用 that。"
                ],
                conceptBasis: "非限定關係代名詞 , which 指代前面整句話。",
                optionAnalysis: {
                  A: "錯誤：非限定用法（逗點後）絕對禁止使用 that。",
                  B: "錯誤：what 不可置於逗點後當非限定關代指代前句。",
                  C: "正確：, which 指代前面整個事件「團隊提前兩個月完成臨床試驗」，並兼負主詞與連接功能。",
                  D: "錯誤：it 為一般代名詞，沒有連接詞功能，會造成逗點拼接錯誤（Comma Splice）。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長句閱讀",
              passage: {
                title: "The Underground Internet of Forests",
                meta: "原創英文生態科普短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Beneath the quiet floor of an old-growth forest lies a vast communication network that scientists affectionately call the 'Wood Wide Web.' This underground grid is formed by mycorrhizal fungi, microscopic threads of which wrap around and penetrate the roots of neighboring trees. The relationship is a classic biological bargain: trees, which manufacture sugars through photosynthesis, send up to thirty percent of their carbon down to the fungi, while the fungi deliver scarce minerals like phosphorus and nitrogen back to the trees. Even more remarkably, ecologists have discovered that older 'mother trees,' whose deep roots connect to hundreds of seedlings, can channel extra nutrients to shaded saplings struggling to survive. When insects attack a pine tree, chemical warning signals travel through the fungal threads to nearby trees, prompting them to produce defensive enzymes before the pests arrive. Although some researchers caution against exaggerating how 'generous' trees are—noting that fungi act mainly in their own interest—few dispute that forests operate as interconnected communities rather than collections of isolated rivals."
                  }
                ]
              },
              stem: "How do trees and mycorrhizal fungi benefit each other in the underground network?",
              options: [
                { label: "A", text: "Trees shield the fungi from hungry insects, while fungi perform photosynthesis for the trees." },
                { label: "B", text: "Fungi cut off shaded saplings so that mother trees can absorb more sunlight." },
                { label: "C", text: "Trees supply minerals like phosphorus, while fungi manufacture sugars underground." },
                { label: "D", text: "Trees share carbon-rich sugars with the fungi in exchange for scarce minerals such as phosphorus and nitrogen." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "以 Scanning 定位 biological bargain（生物交易）。",
                  "原文第三句拆解：trees... send up to thirty percent of their carbon (sugars) down to the fungi, while the fungi deliver scarce minerals like phosphorus and nitrogen back to the trees。"
                ],
                conceptBasis: "科普長句（含非限定關係子句）主幹剝離與細節對應。",
                optionAnalysis: {
                  A: "錯誤：行光合作用的是樹木，並非真菌。",
                  B: "錯誤：母樹是輸送額外養分給陰影下的幼苗，而非切斷它們。",
                  C: "錯誤：將樹木與真菌提供的物質恰好顛倒。",
                  D: "正確：精準對應樹木提供光合作用產生的碳／糖分，真菌回報磷與氮等稀缺礦物質。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長句閱讀",
              passage: {
                title: "The Underground Internet of Forests",
                meta: "原創英文生態科普短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Beneath the quiet floor of an old-growth forest lies a vast communication network that scientists affectionately call the 'Wood Wide Web.' This underground grid is formed by mycorrhizal fungi, microscopic threads of which wrap around and penetrate the roots of neighboring trees. The relationship is a classic biological bargain: trees, which manufacture sugars through photosynthesis, send up to thirty percent of their carbon down to the fungi, while the fungi deliver scarce minerals like phosphorus and nitrogen back to the trees. Even more remarkably, ecologists have discovered that older 'mother trees,' whose deep roots connect to hundreds of seedlings, can channel extra nutrients to shaded saplings struggling to survive. When insects attack a pine tree, chemical warning signals travel through the fungal threads to nearby trees, prompting them to produce defensive enzymes before the pests arrive. Although some researchers caution against exaggerating how 'generous' trees are—noting that fungi act mainly in their own interest—few dispute that forests operate as interconnected communities rather than collections of isolated rivals."
                  }
                ]
              },
              stem: "What happens when a pine tree is attacked by insects, according to the passage?",
              options: [
                { label: "A", text: "Chemical warning signals move through the fungal network, triggering nearby trees to produce defensive enzymes." },
                { label: "B", text: "The attacked pine tree immediately cuts off its fungal threads to trap the pests." },
                { label: "C", text: "Mother trees stop sending carbon underground until the insects leave." },
                { label: "D", text: "Nearby trees drop all their needles to avoid being noticed by the insects." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "以 Scanning 定位 insects attack a pine tree。",
                  "原文第五句明確指出：chemical warning signals travel through the fungal threads to nearby trees, prompting them to produce defensive enzymes before the pests arrive。"
                ],
                conceptBasis: "科普機制事件鏈細節定位。",
                optionAnalysis: {
                  A: "正確：精準對應化學警訊透過菌絲傳遞，促使鄰近樹木提前產生防禦酵素。",
                  B: "錯誤：原文未提及切斷菌絲來困住害蟲。",
                  C: "錯誤：文中未提及母樹因蟲害停止輸送碳。",
                  D: "錯誤：文中未提及落葉行為。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長句閱讀",
              passage: {
                title: "The Revival of Hand-Drawn Maps in the GPS Era",
                meta: "原創英文文化科技短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "In an age where smartphone navigation can guide us to any coffee shop within seconds, printed maps might seem like relics of the past. Yet over the past decade, independent illustrators and neighborhood groups have sparked a surprising revival of hand-drawn maps. Unlike digital screens, which automatically center on the user's blue dot and hide surrounding landmarks, an illustrated map invites readers to see an entire district at a single glance. Local artists often highlight details that standard algorithms ignore—the bakery whose cinnamon rolls sell out by nine, the quiet alley where stray cats nap, or the historic fountain around which residents gather in summer. Urban historians point out that such maps preserve collective memory in rapidly changing cities. Furthermore, cognitive studies show that people who navigate with paper maps build stronger mental layouts of their surroundings than those who blindly follow turn-by-turn voice prompts. Far from competing with GPS, hand-drawn maps restore a sense of curiosity and belonging to everyday exploration."
                  }
                ]
              },
              stem: "Which of the following is NOT mentioned as an advantage of hand-drawn or paper maps in the passage?",
              options: [
                { label: "A", text: "They allow readers to view an entire neighborhood at once." },
                { label: "B", text: "They update real-time traffic jams faster than smartphone algorithms." },
                { label: "C", text: "They help preserve local collective memory in fast-changing cities." },
                { label: "D", text: "They help users form stronger mental maps of their surroundings." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要求選出 NOT mentioned（文中未提及）的優點。",
                  "逐項核對原文：一覽整區、保存集體記憶、建立更強心理地圖皆有明確出處；唯有即時交通壅塞更新未提及，且紙本地圖不可能比手機更快更新即時路況。"
                ],
                conceptBasis: "反向細節題（NOT mentioned）逐項回文驗證。",
                optionAnalysis: {
                  A: "不選（本項符合文意）：原文明確指出 invites readers to see an entire district at a single glance。",
                  B: "正確（本項敘述錯誤／不符合文意）：原文從未宣稱手繪或紙本地圖能比手機演算法更快更新即時路況。",
                  C: "不選（本項符合文意）：原文都市史學者指出 such maps preserve collective memory in rapidly changing cities。",
                  D: "不選（本項符合文意）：原文認知研究顯示紙本地圖使用者能建立更強的 mental layouts of their surroundings。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階閱讀與關係子句分析題",
              passage: {
                title: "The Revival of Hand-Drawn Maps in the GPS Era",
                meta: "原創英文文化科技短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "In an age where smartphone navigation can guide us to any coffee shop within seconds, printed maps might seem like relics of the past. Yet over the past decade, independent illustrators and neighborhood groups have sparked a surprising revival of hand-drawn maps. Unlike digital screens, which automatically center on the user's blue dot and hide surrounding landmarks, an illustrated map invites readers to see an entire district at a single glance. Local artists often highlight details that standard algorithms ignore—the bakery whose cinnamon rolls sell out by nine, the quiet alley where stray cats nap, or the historic fountain around which residents gather in summer. Urban historians point out that such maps preserve collective memory in rapidly changing cities. Furthermore, cognitive studies show that people who navigate with paper maps build stronger mental layouts of their surroundings than those who blindly follow turn-by-turn voice prompts. Far from competing with GPS, hand-drawn maps restore a sense of curiosity and belonging to everyday exploration."
                  }
                ]
              },
              stem: "[超綱延伸] In the passage, why is \"where\" used after \"In an age\" in the opening sentence, and why is \"around which\" used before \"residents gather\"?",
              options: [
                { label: "A", text: "\"where\" acts as a direct object of \"guide,\" and \"around which\" can be replaced by \"around that.\"" },
                { label: "B", text: "\"where\" refers strictly to a physical coffee shop, and \"around which\" is a non-restrictive clause." },
                { label: "C", text: "\"where\" treats \"age\" as an abstract environment (= in which), and \"around which\" fronts the preposition from \"gather around the fountain.\"" },
                { label: "D", text: "Both \"where\" and \"around which\" introduce noun clauses functioning as subjects." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析 \"In an age where...\"：age（時代）被視為抽象的環境／情境，故可用關係副詞 where (= in which) 引導完整子句。",
                  "分析 \"the historic fountain around which residents gather\"：還原為 residents gather around the historic fountain，介系詞 around 前置後必接 which（禁接 that）。"
                ],
                conceptBasis: "抽象情境先行詞＋where 與介系詞前置（Prep + which）結構分析。",
                optionAnalysis: {
                  A: "錯誤：where 為副詞不當受詞，且介系詞正後方絕對禁用 that。",
                  B: "錯誤：where 的先行詞是 an age，非 coffee shop；且 around which 前無逗點，屬限定用法。",
                  C: "正確：準確解釋抽象環境先行詞＋where，以及 gather around 的介系詞前置規則。",
                  D: "錯誤：兩者皆為修飾名詞的形容詞（關係）子句，非名詞子句。"
                }
              }
            },
            {
              id: "en-en1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科數量詞關代與標點題",
              stem: "[超綱延伸] The archaeologist cataloged over forty bronze coins from the shipwreck, nearly a quarter of ______ bore inscriptions never seen before; however, only three of ______ survived without corrosion.",
              options: [
                { label: "A", text: "them; which" },
                { label: "B", text: "that; them" },
                { label: "C", text: "which; which" },
                { label: "D", text: "which; them" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一空前僅有逗點（,），無對等連接詞，後方又有動詞 bore，必須使用關係代名詞 which 承擔連接功能（nearly a quarter of which）。",
                  "第二空前有分號（;）與 however，已另起獨立子句，不可再用關代，須用一般受格代名詞 them（only three of them）。"
                ],
                conceptBasis: "數量詞 + of + which（逗點連接）vs 數量詞 + of + them（分號獨立句）。",
                optionAnalysis: {
                  A: "錯誤：第一空缺連接詞用 them 會造成逗點拼接錯誤；第二空已有分號不可用關代 which。",
                  B: "錯誤：介系詞 of 正後方禁用 that。",
                  C: "錯誤：第二空位於分號後之獨立子句，不可再放關係代名詞 which。",
                  D: "正確：第一空以 of which 連接非限定子句，第二空於分號後以 of them 構成獨立子句。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: en1-2-u2 (Ch5) ==================== */
        {
          id: "en1-2-u2",
          gradeId: "en1",
          gradeLabel: "高一",
          semesterId: "en1-2",
          semesterLabel: "一下",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch5",
          title: "名詞子句與虛主詞 It 強調句構",
          subtitle: "that / whether / wh- 名詞子句、同位語子句與 It is...that 分裂強調句",
          examTags: ["名詞子句", "whether與if辨析", "間接問句語序", "同位語子句", "虛主詞It", "分裂強調句"],
          summary:
            "本單元系統整合英文三大名詞子句（that 事實子句、whether/if 是否子句、wh- 間接問句）在句中作主詞、受詞、補語與同位語的規則，並深入剖析學測翻譯與克漏字高頻必考的「虛主詞 It（It is Adj to V / that...）」與「分裂強調句（It is... that/who...）」的結構區別。",
          lessons: {
            basic: {
              focus: "掌握名詞子句作主詞恆配單數動詞、間接問句「主詞在動詞前」的直述語序，以及 whether 與 if 的使用限制。",
              keyPoints: [
                {
                  heading: "三大名詞子句類型與間接問句直述語序",
                  content:
                    "名詞子句將整個子句打包成一個「名詞」，可置於主詞、受詞或補語位置，置於主詞位置時後方主要動詞「一律視為單數」（如 \"That she passed the exam surprised us.\"）。三大引導詞分工明確：(1) that 引導「既定事實」（後方子句完整）；(2) whether / if 引導「是否（Yes/No 疑問轉述）」；(3) wh- 疑問詞（what, where, when, why, how）引導間接問句——切記間接問句一律改為「直述語序（wh- + S + V）」，絕不可保留助動詞倒裝！",
                  formula: "That + 完整句 | whether/if + 完整句 | Wh- + S + V（直述語序，禁倒裝）",
                  svgCaption: "三大名詞子句類型與間接問句語序轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三大名詞子句類型與間接問句語序轉換圖">
  <defs>
    <marker id="en-en1-2-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">名詞子句三大引導詞與直述語序鐵則</text>
  <rect x="20" y="44" width="140" height="106" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. that 子句</text>
  <text x="90" y="86" text-anchor="middle" font-size="10" fill="#1e3a8a">表「確定事實」</text>
  <text x="90" y="106" text-anchor="middle" font-size="10" fill="#0f172a">I believe (that)</text>
  <text x="90" y="124" text-anchor="middle" font-size="10" fill="#0f172a">he is honest.</text>
  <text x="90" y="142" text-anchor="middle" font-size="10" fill="#1d4ed8">當主詞時不可省 that</text>
  <rect x="170" y="44" width="140" height="106" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. whether / if</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" fill="#78350f">表「是否（不確定）」</text>
  <text x="240" y="106" text-anchor="middle" font-size="10" fill="#0f172a">Ask whether/if</text>
  <text x="240" y="124" text-anchor="middle" font-size="10" fill="#0f172a">she will join us.</text>
  <text x="240" y="142" text-anchor="middle" font-size="10" fill="#92400e">句首/介系詞後限 whether</text>
  <rect x="320" y="44" width="140" height="106" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. Wh- 間接問句</text>
  <text x="390" y="86" text-anchor="middle" font-size="10" fill="#14532d">必用 Wh- + S + V</text>
  <text x="390" y="106" text-anchor="middle" font-size="10" fill="#0f172a">Tell me where</text>
  <text x="390" y="124" text-anchor="middle" font-size="10" fill="#0f172a">the station is.</text>
  <text x="390" y="142" text-anchor="middle" font-size="10" fill="#b91c1c">禁：where is the station</text>
  <rect x="20" y="162" width="440" height="32" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">單數主詞鐵則：[What we need most] is (單數) patience, not panic.</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">四大「只能用 whether、禁用 if」場合：句首主詞、介系詞後、緊接 or not、後接 to V</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#7f1d1d">正：Whether he comes or not doesn't matter. / I don't know whether to go.</text>
  </g>
</svg>`
                },
                {
                  heading: "虛主詞 It 與虛受詞 It（防頭重腳輕結構）",
                  content:
                    "英文講求「尾重原則（End-weight Principle）」，當不定詞片語（to V）或名詞子句（that S+V）作主詞過長時，習慣將虛主詞 It 放句首佔位，把真主詞移到句尾，構成「It is + Adj/N + (for/of sb) to V」或「It is + Adj/N + that S+V」。同樣地，在句型五（find / make / think / consider + O + OC）中，若受詞為 to V 或 that 子句，必用虛受詞 it 佔位：\"She found it difficult to memorize all the dates.\"。",
                  formula: "It is Adj + to V / that S+V（虛主詞）｜ find/make/think + it + Adj + to V / that S+V（虛受詞）",
                  svgCaption: "虛主詞 It 與虛受詞 it 結構平衡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虛主詞 It 與虛受詞 it 結構平衡圖">
  <defs>
    <marker id="en-en1-2-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">英文尾重原則：虛主詞 It 與虛受詞 it</text>
  <rect x="24" y="44" width="432" height="64" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">虛主詞 It（取代句首過長的 to V / that 子句）</text>
  <text x="240" y="84" text-anchor="middle" font-size="11" fill="#0f172a">It is essential [that everyone wear a seatbelt].</text>
  <text x="240" y="100" text-anchor="middle" font-size="10" fill="#1e3a8a">It = 形式佔位 ｜ [that everyone wear...] = 真正主詞</text>
  <rect x="24" y="120" width="432" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">虛受詞 it（學測翻譯與克漏字超高頻考點！）</text>
  <text x="240" y="160" text-anchor="middle" font-size="11" fill="#0f172a">S + find / make / think / consider + it + Adj/N + to V / that S+V</text>
  <text x="240" y="178" text-anchor="middle" font-size="10" fill="#4c1d95">例：Online maps make it convenient to explore unfamiliar cities.</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">for vs of 辨析：形容事物難度用 for (It is hard for me to...)；</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">形容人品特質用 of (It is kind / generous / foolish of you to...)</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請改錯：\"The noisy construction outside made that impossible for us to concentrate on the lecture.\""
            },
            standard: {
              focus: "精準辨別「同位語 that 子句」與「關係代名詞 that 子句」，並徹底掌握「分裂強調句（It is...that...）」的還原測試法。",
              keyPoints: [
                {
                  heading: "同位語 that 子句 vs 關係代名詞 that 子句",
                  content:
                    "當抽象名詞（如 fact, news, belief, idea, rumor, evidence, possibility）後方緊接 that 子句時，該如何判斷它是「同位語名詞子句」還是「關係子句」？唯一標準看「後方子句是否完整」：(1) 若 that 後方子句主詞、受詞完整不缺，則為同位語子句，用來解釋該抽象名詞的具體內容，且此 that 絕不可換成 which，亦不可省略；(2) 若後方子句缺主詞或受詞，則為關係子句，that 可換成 which。",
                  formula: "抽象名詞 + that + 完整句（同位語，禁 which）｜ 名詞 + that/which + 缺項句（關代）",
                  svgCaption: "同位語 that 子句與關係代名詞 that 子句鑑別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同位語子句與關係子句鑑別圖">
  <defs>
    <marker id="en-en1-2-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">同樣是 the news that...：同位語 vs 關係子句鑑別</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">同位語名詞子句</text>
  <text x="126" y="86" text-anchor="middle" font-size="10" fill="#134e4a">功能：說明名詞的「具體內容」</text>
  <rect x="32" y="98" width="188" height="44" rx="5" fill="#ffffff" stroke="#14b8a6"/>
  <text x="126" y="116" text-anchor="middle" font-size="10" fill="#0f172a">The news that [our team</text>
  <text x="126" y="132" text-anchor="middle" font-size="10" fill="#0f172a">won the cup] thrilled us.</text>
  <text x="126" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">後方子句完整不缺成分</text>
  <text x="126" y="176" text-anchor="middle" font-size="10" fill="#b91c1c">不可換 which / 不可省略</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">形容詞（關係）子句</text>
  <text x="354" y="86" text-anchor="middle" font-size="10" fill="#78350f">功能：修飾限定「哪一則」消息</text>
  <rect x="260" y="98" width="188" height="44" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="354" y="116" text-anchor="middle" font-size="10" fill="#0f172a">The news that/which [he</text>
  <text x="354" y="132" text-anchor="middle" font-size="10" fill="#0f172a">shared ___] thrilled us.</text>
  <text x="354" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">後方 shared 缺少受詞</text>
  <text x="354" y="176" text-anchor="middle" font-size="10" fill="#166534">可換 which / 受格可省略</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">高頻同位語名詞清單：fact, news, belief, idea, hope, doubt, evidence, rumor</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#1e40af">例：There is no doubt that... / Despite the fact that...</text>
  </g>
</svg>`
                },
                {
                  heading: "分裂強調句（It is/was + 焦點 + that/who...）還原測試法",
                  content:
                    "分裂句（Cleft Sentence）用來將句中主詞、受詞、時間或地點片語拉出來特別強調，公式為「It is/was + 被強調部分 + that/who + 剩餘原句」。要快速區分「分裂強調句」與「虛主詞 It 句型」，只要執行「去殼還原測試」：將 It is/was 與 that 同時刪去，若剩餘字詞能直接拼成一句文法完整的英文句，就是分裂強調句；若拼不成完整句，則是虛主詞 It。注意：即使強調時間或地點（如 in 1969, in this lab），後方連接詞仍必用 that，不可誤用 when 或 where！",
                  formula: "It is/was + [強調焦點] + that/who + [其餘部分]（刪去 It is...that 仍為完整句）",
                  svgCaption: "分裂強調句「去殼還原測試」與常考陷阱圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分裂強調句去殼還原測試圖">
  <defs>
    <marker id="en-en1-2-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">分裂強調句：一秒「去殼還原」測試法</text>
  <rect x="24" y="44" width="432" height="44" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">[It was] in this tiny garage [that] they built the first prototype.</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#4c1d95">刪去外殼 [It was] 與 [that] ↓</text>
  <line x1="240" y1="88" x2="240" y2="112" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en1-2-u2-m4)"/>
  <rect x="24" y="116" width="432" height="40" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">還原結果：In this tiny garage, they built the first prototype.（完整句子！）</text>
  <text x="240" y="150" text-anchor="middle" font-size="10" fill="#14532d">→ 確認為分裂強調句！強調地點片語 in this tiny garage，連接詞必用 that（禁 where）</text>
  <rect x="24" y="166" width="432" height="26" rx="5" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="183" text-anchor="middle" font-size="10" fill="#334155">對照虛主詞：It was surprising that he quit.（刪殼剩 surprising he quit → 不完整，故為虛主詞）</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻變化：It was not until + 時間 + that + S + V（直到……才……）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">例：It was not until midnight that the power was restored.（that 後用肯定句）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "選出正確連接詞：\"It was in 1928 ______ Alexander Fleming accidentally discovered penicillin.\" (when / where / that)"
            },
            advanced: {
              focus: "[超綱延伸] 掌握要求／建議類動詞與形容詞的「假設語氣名詞子句（(should) + VR）」以及複合疑問詞 whoever / whatever / whichever。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 建議、要求、必要類名詞子句：(should) + 原形動詞",
                  content:
                    "當主要子句出現表達「建議（suggest, recommend, advise, propose）」、「要求（demand, insist, require, urge）」或「必要／重要（essential, vital, imperative, crucial）」等動詞、名詞或形容詞時，其後所接的 that 名詞子句須使用「假設語氣（Subjunctive Mood）」，亦即「(should) + 原形動詞 VR」（美式英文常省略 should，故即使主詞是第三人稱單數或過去時態，動詞仍維持原形，被動則為 (should) be + p.p.）。注意：suggest 作「暗示、顯示」解或 insist 作「堅稱某過去事實」解時，不套用此規則，須依正常時態變化。",
                  formula: "suggest / demand / insist / It is vital + that + S + (should) + VR / be p.p.",
                  svgCaption: "要求與建議類名詞子句假設語氣（(should)+VR）圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="要求與建議類名詞子句假設語氣圖解">
  <defs>
    <marker id="en-en1-2-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 建議／要求／必要類名詞子句：(should) + VR</text>
  <rect x="20" y="44" width="176" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="108" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">觸發詞（意志與必要）</text>
  <text x="108" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">V：suggest, recommend,</text>
  <text x="108" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">insist, demand, require</text>
  <text x="108" y="128" text-anchor="middle" font-size="10" fill="#1e3a8a">Adj：essential, vital,</text>
  <text x="108" y="146" text-anchor="middle" font-size="10" fill="#1e3a8a">crucial, urgent, necessary</text>
  <text x="108" y="168" text-anchor="middle" font-size="10" fill="#1e3a8a">N：proposal, suggestion</text>
  <line x1="196" y1="114" x2="226" y2="114" stroke="#0d9488" stroke-width="2" marker-end="url(#en-en1-2-u2-m5)"/>
  <rect x="230" y="44" width="230" height="142" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="345" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">that + S + (should) + VR</text>
  <text x="345" y="90" text-anchor="middle" font-size="10" fill="#0f172a">主動：The doctor suggested that</text>
  <text x="345" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">he take (非 takes/took) a rest.</text>
  <text x="345" y="134" text-anchor="middle" font-size="10" fill="#0f172a">被動：It is vital that the data</text>
  <text x="345" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">be verified (非 is verified).</text>
  <text x="345" y="174" text-anchor="middle" font-size="10" fill="#134e4a">否定：not + VR（not be late）</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">大考陷阱：suggest 作「暗示／證據顯示」時，不用原形動詞！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">例：Her pale face suggested that she was (非 be) exhausted.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 複合疑問詞 whoever / whatever / whichever 雙重角色",
                  content:
                    "字尾加 -ever 的詞彙在高中英文中兼具兩種截然不同的子句功能：(1) 引導「名詞子句」（= anyone who / anything that / any one that），不可換成 no matter who/what，常作主詞或受詞，如 \"Whoever finishes first will receive a badge.\"；(2) 引導「讓步副詞子句」（= no matter who / what / which，無論……），置於逗點前修飾主句，如 \"Whatever happens, stay calm.\"。",
                  formula: "名詞子句：Whoever = anyone who（禁 no matter）｜ 讓步副詞子句：Whatever = no matter what",
                  svgCaption: "whoever / whatever 名詞子句與讓步副詞子句雙軌圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="whoever 與 whatever 雙軌功能對照圖">
  <defs>
    <marker id="en-en1-2-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] Whoever / Whatever 雙重身分判別</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">身分 A：名詞子句（主／受詞）</text>
  <text x="126" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">whoever = anyone who</text>
  <text x="126" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">whatever = anything that</text>
  <rect x="32" y="114" width="188" height="64" rx="5" fill="#ffffff" stroke="#60a5fa"/>
  <text x="126" y="132" text-anchor="middle" font-size="10" fill="#0f172a">Give the ticket to whoever</text>
  <text x="126" y="151" text-anchor="middle" font-size="10" fill="#0f172a">arrives at the gate first.</text>
  <text x="126" y="170" text-anchor="middle" font-size="10" fill="#b91c1c">（不可代換 no matter who）</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">身分 B：讓步副詞子句（有逗點）</text>
  <text x="354" y="88" text-anchor="middle" font-size="10" fill="#78350f">whoever = no matter who</text>
  <text x="354" y="106" text-anchor="middle" font-size="10" fill="#78350f">whatever = no matter what</text>
  <rect x="260" y="114" width="188" height="64" rx="5" fill="#ffffff" stroke="#f59e0b"/>
  <text x="354" y="132" text-anchor="middle" font-size="10" fill="#0f172a">Whoever knocks on the door,</text>
  <text x="354" y="151" text-anchor="middle" font-size="10" fill="#0f172a">do not open it tonight.</text>
  <text x="354" y="170" text-anchor="middle" font-size="10" fill="#166534">（可與 no matter who 互換）</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">速判技巧：把子句整段遮住，若主句變得「缺主詞或受詞」，必為名詞子句（禁 no matter）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">註：however / whenever / wherever 只能當副詞子句，不可當名詞子句主詞</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 選出正確選項：\"______ breaks the safety rule will be suspended from the laboratory.\" (No matter who / Whoever / Whomever)"
            }
          },
          confusions: [
            {
              title: "whether 與 if 引導名詞子句的使用界線",
              compareTable: {
                headers: ["句法位置", "whether", "if"],
                rows: [
                  ["動詞受詞（無 or not 緊鄰）", "可用（I wonder whether he agrees.）", "可用（I wonder if he agrees.）"],
                  ["句首主詞或主詞補語", "必用（Whether he agrees is unclear.）", "禁用"],
                  ["介系詞後方", "必用（It depends on whether it rains.）", "禁用"],
                  ["緊接 or not 或不定詞 to V", "必用（whether or not / whether to stay）", "禁用（if...or not 須分開）"]
                ]
              },
              trapAlert: "實戰策略：克漏字或作文中若兩者皆在選項內且不確定能否用 if，選 whether 幾乎永遠是更安全且正式的答案。"
            },
            {
              title: "間接問句遇到 do you think 的「疑問詞提前」變體",
              compareTable: {
                headers: ["主句動詞類型", "疑問詞位置與語序", "典型例句"],
                rows: [
                  ["一般詢問（know / ask / tell）", "疑問詞留在句中＋直述語序", "Do you know where she lives?"],
                  ["推測意見（think / believe / suppose / guess）", "疑問詞必須提到最句首，後方維持直述語序", "Where do you think she lives?（禁寫 Do you think where...）"]
                ]
              },
              trapAlert: "只要看到 do you think / do you suppose / do you believe，切記把 what/where/who 搬到句首，後面絕不再倒裝！"
            }
          ],
          questions: [
            {
              id: "en-en1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "Could you please tell me ______ so I can arrange the airport pickup in advance?",
              options: [
                { label: "A", text: "when the flight will land" },
                { label: "B", text: "when will the flight land" },
                { label: "C", text: "when does the flight land" },
                { label: "D", text: "that when the flight lands" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識句構：tell me 後方須接名詞子句（間接問句），一律採「疑問詞 + 主詞 + 動詞」的直述語序。",
                  "班機降落為未來尚未發生事件，名詞子句中須保留助動詞 will。"
                ],
                conceptBasis: "間接問句直述語序（Wh- + S + V）與未來時態保留。",
                optionAnalysis: {
                  A: "正確：when + the flight (S) + will land (V)，完全符合直述語序與未來語意。",
                  B: "錯誤：將助動詞 will 移至主詞前形成倒裝，違反間接問句語序。",
                  C: "錯誤：多餘使用疑問助動詞 does 並倒裝。",
                  D: "錯誤：that 與疑問詞 when 不可同時並用引導同一名詞子句。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "______ the outdoor concert will be postponed depends entirely on the typhoon's path tonight.",
              options: [
                { label: "A", text: "If" },
                { label: "B", text: "Whether" },
                { label: "C", text: "That" },
                { label: "D", text: "What" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依據語意 \"depends entirely on the typhoon's path\"（完全取決於颱風路徑），可知主詞子句表「是否延期」，屬不確定事件。",
                  "置於句首當主詞表「是否」時，只能用 Whether，絕對禁用 If。"
                ],
                conceptBasis: "whether 與 if 在句首名詞子句主詞位置的限制。",
                optionAnalysis: {
                  A: "錯誤：if 不可置於句首引導名詞子句作主詞。",
                  B: "正確：Whether 可置於句首引導「是否」名詞子句作單數主詞，搭配單數動詞 depends。",
                  C: "錯誤：That 表已確定的事實，與 depends on（取決於……）之不確定語意矛盾。",
                  D: "錯誤：後方子句 the outdoor concert will be postponed 主述完整，不缺主／受詞，不可用 What。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測強調句與虛受詞題",
              stem: "It was not until she reviewed the security footage twice ______ she realized someone had tampered with the sensor.",
              options: [
                { label: "A", text: "when" },
                { label: "B", text: "which" },
                { label: "C", text: "that" },
                { label: "D", text: "where" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識高頻分裂強調句型：It was not until + [時間子句/片語] + that + [主句]（直到……才……）。",
                  "分裂強調句強調時間狀語時，後方連接詞一律用 that，不可誤填 when。"
                ],
                conceptBasis: "It was not until... that... 分裂強調句結構。",
                optionAnalysis: {
                  A: "錯誤：強調時間時仍須用 that，不可受時間語意干擾而誤選 when。",
                  B: "錯誤：which 不可作為分裂強調句的固定搭配詞。",
                  C: "正確：完整對應 It was not until... that... 強調句構。",
                  D: "錯誤：where 既非強調句連接詞，亦不合時間語意。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養閱讀測驗",
              passage: {
                title: "The Science Behind 'Earworms'—Songs Stuck in Your Head",
                meta: "原創英文心理科普短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Almost everyone has experienced the strange annoyance of having a catchy chorus replay endlessly in their mind. Psychologists refer to this involuntary musical imagery as an 'earworm,' and studies estimate that over ninety percent of people catch one at least once a week. What triggers an earworm is rarely a complex symphony; instead, it is usually a song with a fast tempo, a simple melody, and one unusual rhythmic twist that makes it easy for the brain to loop. Interestingly, researchers find it common for earworms to strike when the brain is doing low-effort routine tasks—such as washing dishes, walking, or waiting for a bus—because our working memory has spare capacity to wander. Whether an earworm fades quickly depends largely on how we respond to it. Trying forcefully to suppress the tune often backfires, making the loop even louder. Cognitive scientists suggest a counterintuitive cure: chew a piece of gum or solve a quick word puzzle. Because both activities occupy the brain's verbal and motor rehearsal circuits, they interrupt the mental playback far more effectively than sheer willpower."
                  }
                ]
              },
              stem: "Why do earworms frequently appear during routine activities like washing dishes or walking?",
              options: [
                { label: "A", text: "Complex symphonies are usually played on the radio during household chores." },
                { label: "B", text: "Physical exercise permanently damages the brain's verbal rehearsal circuits." },
                { label: "C", text: "Forcefully suppressing thoughts works best while waiting for a bus." },
                { label: "D", text: "Low-effort tasks leave spare capacity in working memory, allowing musical loops to surface." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "以 Scanning 定位 washing dishes, walking。",
                  "原文第四句明確說明原因：because our working memory has spare capacity to wander。"
                ],
                conceptBasis: "科普閱讀因果句（because）精準定位。",
                optionAnalysis: {
                  A: "錯誤：原文說耳蟲很少由複雜交響曲引發（rarely a complex symphony）。",
                  B: "錯誤：文中未提及運動傷害大腦迴路。",
                  C: "錯誤：原文指出強行壓抑反而會適得其反（often backfires）。",
                  D: "正確：精準對應低耗能例行事務讓工作記憶留有多餘容量（spare capacity），使旋律循環浮現。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養閱讀測驗",
              passage: {
                title: "The Science Behind 'Earworms'—Songs Stuck in Your Head",
                meta: "原創英文心理科普短文｜約 195 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Almost everyone has experienced the strange annoyance of having a catchy chorus replay endlessly in their mind. Psychologists refer to this involuntary musical imagery as an 'earworm,' and studies estimate that over ninety percent of people catch one at least once a week. What triggers an earworm is rarely a complex symphony; instead, it is usually a song with a fast tempo, a simple melody, and one unusual rhythmic twist that makes it easy for the brain to loop. Interestingly, researchers find it common for earworms to strike when the brain is doing low-effort routine tasks—such as washing dishes, walking, or waiting for a bus—because our working memory has spare capacity to wander. Whether an earworm fades quickly depends largely on how we respond to it. Trying forcefully to suppress the tune often backfires, making the loop even louder. Cognitive scientists suggest a counterintuitive cure: chew a piece of gum or solve a quick word puzzle. Because both activities occupy the brain's verbal and motor rehearsal circuits, they interrupt the mental playback far more effectively than sheer willpower."
                  }
                ]
              },
              stem: "How does chewing gum help stop an earworm, according to cognitive scientists?",
              options: [
                { label: "A", text: "It occupies the brain's verbal and motor rehearsal circuits, disrupting the mental replay." },
                { label: "B", text: "The sweet flavor boosts willpower enough to suppress any unwanted melody." },
                { label: "C", text: "It forces the listener to recall the entire lyrics of the song from start to finish." },
                { label: "D", text: "It slows down the tempo of the music until the brain forgets the chorus." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "以 Scanning 定位 chew a piece of gum。",
                  "原文末句解釋機制：Because both activities occupy the brain's verbal and motor rehearsal circuits, they interrupt the mental playback。"
                ],
                conceptBasis: "科普解方機制細節掃讀。",
                optionAnalysis: {
                  A: "正確：精準對應佔用大腦語言與動作複誦迴路，進而中斷腦內重播。",
                  B: "錯誤：原文強調比單靠意志力（sheer willpower）有效，且未提及甜味。",
                  C: "錯誤：文中未提及背誦完整歌詞。",
                  D: "錯誤：文中未提及放慢音樂節奏。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養閱讀測驗",
              passage: {
                title: "Why Ancient Roman Concrete Outlasts Modern Walls",
                meta: "原創英文歷史材料科普短文｜約 190 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Modern steel-reinforced concrete buildings typically begin to crack and weaken within a century, especially near salty ocean air. Yet harbors and domes built by ancient Roman engineers two thousand years ago still stand remarkably intact. For decades, materials scientists wondered how Roman concrete survived relentless sea waves without crumbling. Recent laboratory analysis finally confirmed the belief that the secret lay not just in volcanic ash, but in tiny white mineral chunks called 'lime clasts' scattered throughout the mixture. Engineers once dismissed these chunks as signs of sloppy mixing. However, it was precisely those neglected lime pockets that gave the concrete a built-in self-healing power. Whenever microscopic cracks form and rainwater seeps inside, the water dissolves the lime clasts into a calcium-rich solution that rapidly recrystallizes, sealing the gap before it can spread. Inspired by this ancient chemistry, civil engineers today are testing self-healing concrete formulas that could double the lifespan of bridges and sharply cut carbon emissions from frequent reconstruction."
                  }
                ]
              },
              stem: "What did engineers previously believe about the white 'lime clasts' found inside Roman concrete?",
              options: [
                { label: "A", text: "They were added deliberately to make harbors look brighter in sunlight." },
                { label: "B", text: "They were merely accidental mistakes caused by careless mixing." },
                { label: "C", text: "They were pieces of modern steel reinforcement left behind by repairs." },
                { label: "D", text: "They were toxic minerals that accelerated cracking near ocean waves." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "以 Scanning 定位 lime clasts 與過去的誤解（once dismissed）。",
                  "原文第五句寫道：Engineers once dismissed these chunks as signs of sloppy mixing（工程師過去曾將這些礦物塊當成攪拌草率的瑕疵）。"
                ],
                conceptBasis: "過去誤解 vs 最新發現對比細節定位。",
                optionAnalysis: {
                  A: "錯誤：文中未提及美觀或反光用途。",
                  B: "正確：careless mixing 精準同義改寫原文的 sloppy mixing。",
                  C: "錯誤：鋼筋是現代混凝土的特徵，羅馬混凝土無鋼筋。",
                  D: "錯誤：石灰塊是「自我修復裂縫」的關鍵，並非加速龜裂。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階閱讀與名詞子句分析題",
              passage: {
                title: "Why Ancient Roman Concrete Outlasts Modern Walls",
                meta: "原創英文歷史材料科普短文｜約 190 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "Modern steel-reinforced concrete buildings typically begin to crack and weaken within a century, especially near salty ocean air. Yet harbors and domes built by ancient Roman engineers two thousand years ago still stand remarkably intact. For decades, materials scientists wondered how Roman concrete survived relentless sea waves without crumbling. Recent laboratory analysis finally confirmed the belief that the secret lay not just in volcanic ash, but in tiny white mineral chunks called 'lime clasts' scattered throughout the mixture. Engineers once dismissed these chunks as signs of sloppy mixing. However, it was precisely those neglected lime pockets that gave the concrete a built-in self-healing power. Whenever microscopic cracks form and rainwater seeps inside, the water dissolves the lime clasts into a calcium-rich solution that rapidly recrystallizes, sealing the gap before it can spread. Inspired by this ancient chemistry, civil engineers today are testing self-healing concrete formulas that could double the lifespan of bridges and sharply cut carbon emissions from frequent reconstruction."
                  }
                ]
              },
              stem: "[超綱延伸] Compare the two \"that\" structures in the passage: (1) \"the belief that the secret lay...\" and (2) \"it was precisely those neglected lime pockets that gave...\". Which grammatical description is accurate?",
              options: [
                { label: "A", text: "(1) is a relative clause where \"that\" can be replaced by \"which\"; (2) uses a dummy subject \"it.\"" },
                { label: "B", text: "(1) is an adverbial clause of result; (2) is a passive reporting clause." },
                { label: "C", text: "(1) is an appositive noun clause explaining \"the belief\"; (2) is a cleft sentence emphasizing \"those neglected lime pockets.\"" },
                { label: "D", text: "Both (1) and (2) are non-restrictive relative clauses modifying \"mixture.\"" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢驗 (1) \"the belief that the secret lay...\"：後方子句結構完整不缺主受詞，解釋抽象名詞 belief 的具體內容，屬同位語名詞子句（Appositive noun clause），不可換成 which。",
                  "檢驗 (2) \"it was precisely those neglected lime pockets that gave...\"：刪去 It was 與 that 後剩下 \"Precisely those neglected lime pockets gave...\" 為完整句子，故屬分裂強調句（Cleft sentence）。"
                ],
                conceptBasis: "同位語名詞子句與分裂強調句的結構鑑別。",
                optionAnalysis: {
                  A: "錯誤：(1) 後方完整非關代，不可換成 which；(2) 去殼後為完整句，是分裂強調句而非虛主詞。",
                  B: "錯誤：兩者皆非結果副詞子句或報導被動句。",
                  C: "正確：精準辨識 (1) 為解釋 belief 的同位語名詞子句，(2) 為強調那些被忽視石灰囊袋的分裂強調句。",
                  D: "錯誤：兩者皆無逗點且非修飾 mixture 的關係子句。"
                }
              }
            },
            {
              id: "en-en1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科假設語氣名詞子句題",
              stem: "[超綱延伸] The safety inspector insisted that every emergency exit ______ unlocked during business hours, although the store manager insisted that the back door ______ stuck only because of rust.",
              options: [
                { label: "A", text: "is kept; be" },
                { label: "B", text: "was kept; was" },
                { label: "C", text: "be kept; be" },
                { label: "D", text: "be kept; was" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一空 insisted 表「堅持要求（某事應該被執行）」，後方 that 名詞子句須用假設語氣 (should) + VR，且緊急出口是「被保持未上鎖」，故用被動原形 be kept。",
                  "第二空 insisted 表「堅稱（某個過去客觀事實：後門卡住只是因為生鏽）」，非要求或建議，故依正常過去時態用 was。"
                ],
                conceptBasis: "insist 表「堅持要求（+ (should) VR）」vs「堅稱事實（正常時態）」的高階對照。",
                optionAnalysis: {
                  A: "錯誤：兩空規則恰好顛倒。",
                  B: "錯誤：第一空表強制要求，須用原形 be kept 而非過去式 was kept。",
                  C: "錯誤：第二空為店長堅稱過去發生的事實，不套用假設語氣原形 be。",
                  D: "正確：第一空要求用 be kept，第二空陳述過去事實用 was，精準區分 insist 雙重語意。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: en1-2-u3 (Ch6) ==================== */
        {
          id: "en1-2-u3",
          gradeId: "en1",
          gradeLabel: "高一",
          semesterId: "en1-2",
          semesterLabel: "一下",
          bookLabel: "必修英文",
          track: "必修",
          code: "Ch6",
          title: "情態助動詞、比較級與學測克漏字實戰",
          subtitle: "must/might/should have p.p.、倍數比較、the more...the more 與綜合測驗上下文閱讀",
          examTags: ["情態助動詞+have p.p.", "比較級修飾語", "倍數比較句型", "越…越…句型", "學測克漏字技巧", "上下文線索"],
          summary:
            "本單元聚焦高一最後兩大高頻文法模組與學測綜合測驗（克漏字）實戰：第一，掌握情態助動詞搭配 have + p.p. 對過去事件進行推測（must/can't/might have p.p.）或表達遺憾責備（should/needn't have p.p.）；第二，熟練比較級修飾語、倍數比較與 the more..., the more... 結構，並整合全文上下文線索攻克克漏字題組。",
          lessons: {
            basic: {
              focus: "區分情態助動詞＋原形（現在／未來推測或義務）與情態助動詞＋have p.p.（對過去的推測與懊悔），並掌握基本比較級規則。",
              keyPoints: [
                {
                  heading: "情態助動詞＋have p.p.：對過去的推測 vs 懊悔",
                  content:
                    "情態助動詞（Modal Verbs）加上 have + p.p. 後，時間指向「過去」，分為兩大陣營：(1)「邏輯推測組」：must have p.p.（過去一定……）、can't / couldn't have p.p.（過去絕不可能……，注意不可用 mustn't 表推測！）、may / might / could have p.p.（過去可能……）；(2)「事後懊悔／責備組（與過去事實相反）」：should / ought to have p.p.（當時本應該做卻沒做）、shouldn't have p.p.（當時本不該做卻做了）、needn't have p.p.（當時本不必做卻做了）。",
                  formula: "推測：must / can't / might + have p.p. ｜ 懊悔：should / shouldn't / needn't + have p.p.",
                  svgCaption: "情態助動詞＋have p.p. 雙軌語意光譜圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="情態助動詞加 have p.p. 雙軌語意光譜圖">
  <defs>
    <marker id="en-en1-2-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">情態助動詞 + have p.p.（指向過去事件）</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">軌道 A：對過去的「推測」</text>
  <text x="126" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">must have p.p. (99% 一定)</text>
  <text x="126" y="106" text-anchor="middle" font-size="10" fill="#334155">The ground is wet; it must have rained.</text>
  <text x="126" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">may/might have p.p. (50% 可能)</text>
  <text x="126" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">can't have p.p. (0% 絕不可能)</text>
  <text x="126" y="170" text-anchor="middle" font-size="10" fill="#b91c1c">（否定推測禁用 mustn't！）</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">軌道 B：與過去相反的「懊悔」</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">should have p.p. (本該做卻沒做)</text>
  <text x="354" y="106" text-anchor="middle" font-size="10" fill="#334155">You should have backed up the file.</text>
  <text x="354" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">shouldn't have p.p. (本不該做卻做)</text>
  <text x="354" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">needn't have p.p. (本不必做卻做)</text>
  <text x="354" y="170" text-anchor="middle" font-size="10" fill="#334155">We needn't have hurried; it's delayed.</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">秒殺口訣：看到證據推論過去 → must / can't have p.p.；看到責備遺憾 → should have p.p.</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">對比：didn't need to V（當時不必做，通常也沒做） vs needn't have p.p.（已白做了）</text>
  </g>
</svg>`
                },
                {
                  heading: "比較級修飾語與「比較對象對等」鐵則",
                  content:
                    "修飾比較級（表「……得多」）不可使用 very / so / too，必須使用專用修飾副詞：much, far, a lot, even, still, a little, slightly（如 much faster, far more accurate）。此外，英文比較句最常考「比較對象必須對等（Parallel Comparison）」：不可將「台北的天氣」直接拿去跟「高雄（城市本身）」比較，須以單數 that 或複數 those 替代前面提過的不可數／單數或複數名詞，如 \"The climate of Taipei is wetter than that of Kaohsiung.\"。",
                  formula: "much / far / even / a lot + 比較級（禁 very）｜ that (單/不可數) / those (複數) 替代比較對象",
                  svgCaption: "比較級修飾語與 that / those 比較對象對等圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較級修飾語與比較對象對等圖">
  <defs>
    <marker id="en-en1-2-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">比較級兩大鐵則：專用修飾副詞 ＆ 對象對等</text>
  <rect x="22" y="44" width="210" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1. 修飾比較級專用副詞</text>
  <text x="127" y="90" text-anchor="middle" font-size="10" fill="#14532d">可用：much / far / a lot /</text>
  <text x="127" y="108" text-anchor="middle" font-size="10" fill="#14532d">even / still / slightly / a bit</text>
  <rect x="34" y="122" width="186" height="50" rx="5" fill="#ffffff" stroke="#22c55e"/>
  <text x="127" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">O: far more efficient</text>
  <text x="127" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">X: very more efficient</text>
  <rect x="248" y="44" width="210" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">2. 比較對象對等 (that/those)</text>
  <text x="353" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">單數/不可數名詞 → 用 that</text>
  <text x="353" y="108" text-anchor="middle" font-size="10" fill="#1e3a8a">複數名詞 → 用 those</text>
  <rect x="260" y="122" width="186" height="50" rx="5" fill="#ffffff" stroke="#60a5fa"/>
  <text x="353" y="140" text-anchor="middle" font-size="10" fill="#0f172a">The price here is lower than</text>
  <text x="353" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">that (=the price) in Tokyo.</text>
  <g class="svg-anno">
    <rect x="22" y="200" width="436" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：兩者之中較……者，比較級前必須加定冠詞 the！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">例：Maya is the taller of the two sisters.（看到 of the two 必加 the）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請改錯：\"The population of Japan is very larger than Taiwan.\""
            },
            standard: {
              focus: "精通倍數比較三大句型、The + 比較級..., the + 比較級...（越……越……），以及學測綜合測驗（克漏字）上下文解題流程。",
              keyPoints: [
                {
                  heading: "倍數比較三大句型與 The + 比較級..., the + 比較級...",
                  content:
                    "表達「A 是 B 的 N 倍大／重／貴」有三種等價句型，務必記住「倍數詞永遠放最前面」：(1) 倍數 + as + 原級 + as（three times as large as）；(2) 倍數 + 比較級 + than（three times larger than，註：英文口語與學測皆常解為「三倍大」）；(3) 倍數 + the + 名詞（size/length/weight/price）+ of（three times the size of）。另一學測翻譯必考句型為「The + 比較級 (+ S + V), the + 比較級 (+ S + V)」（越……就越……），注意兩個 the 後方皆緊接比較級。",
                  formula: "倍數 + as 原級 as = 倍數 + the N of ｜ The + 比較級 + S + V, the + 比較級 + S + V",
                  svgCaption: "倍數比較三句型與「越…越…」句構拆解圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="倍數比較三句型與越越句構拆解圖">
  <defs>
    <marker id="en-en1-2-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">高頻比較句型：倍數比較 ＆ The + 比較級..., the + 比較級...</text>
  <rect x="22" y="44" width="436" height="74" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">倍數比較（倍數詞 twice / three times / half 永遠置最前）</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#0f172a">句型 1：This stadium is twice as large as that one.</text>
  <text x="240" y="102" text-anchor="middle" font-size="10" fill="#0f172a">句型 2：This stadium is twice the size of that one. (size/weight/height/cost)</text>
  <rect x="22" y="124" width="436" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">越……越……（前表條件，後表結果）</text>
  <text x="240" y="163" text-anchor="middle" font-size="10" fill="#0f172a">The earlier you start (現在式代未來), the sooner you will finish.</text>
  <text x="240" y="183" text-anchor="middle" font-size="10" fill="#4c1d95">注意：比較級若修飾名詞，須連同名詞一起往前搬（The more books you read...）</text>
  <g class="svg-anno">
    <rect x="22" y="200" width="436" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">比較級表最高級：No other river in Taiwan is longer than the Zhuoshui River.</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">= It is longer than any other river (單數) in Taiwan.（any other + 單數名詞）</text>
  </g>
</svg>`
                },
                {
                  heading: "學測克漏字（綜合測驗）四步上下文解題法",
                  content:
                    "學測綜合測驗（Cloze Test）並非孤立單句文法題，而是「文法＋詞彙＋語篇連貫」的綜合考驗。四步解題流程：(1) 先略讀首尾句掌握全文主題與時態基準；(2) 看空格前後三字判詞性與搭配詞（Collocation，如 take advantage of, result in）；(3) 若四個選項皆為同詞性單字或轉折詞，必往前後兩句找邏輯線索（因果、轉折、同義重複或反義對比）；(4) 填完後通讀該句確認語氣與文法零破綻。",
                  formula: "1. 抓主旨時態 → 2. 判詞性搭配 → 3. 找前後句邏輯 → 4. 代入通讀驗收",
                  svgCaption: "學測克漏字四步上下文線索追蹤流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="學測克漏字四步解題流程圖">
  <defs>
    <marker id="en-en1-2-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">學測綜合測驗（克漏字）四步實戰流程</text>
  <rect x="20" y="48" width="96" height="86" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="68" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Step 1</text>
  <text x="68" y="90" text-anchor="middle" font-size="10" fill="#0f172a">略讀首尾句</text>
  <text x="68" y="108" text-anchor="middle" font-size="10" fill="#475569">定主題與時態</text>
  <line x1="116" y1="91" x2="132" y2="91" stroke="#0284c7" stroke-width="1.6" marker-end="url(#en-en1-2-u3-m4)"/>
  <rect x="136" y="48" width="96" height="86" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="184" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Step 2</text>
  <text x="184" y="90" text-anchor="middle" font-size="10" fill="#0f172a">判空格結構</text>
  <text x="184" y="108" text-anchor="middle" font-size="10" fill="#475569">詞性/固定搭配</text>
  <line x1="232" y1="91" x2="248" y2="91" stroke="#0284c7" stroke-width="1.6" marker-end="url(#en-en1-2-u3-m4)"/>
  <rect x="252" y="48" width="96" height="86" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="300" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Step 3</text>
  <text x="300" y="90" text-anchor="middle" font-size="10" fill="#0f172a">跨句找線索</text>
  <text x="300" y="108" text-anchor="middle" font-size="10" fill="#475569">因果/轉折/呼應</text>
  <line x1="348" y1="91" x2="364" y2="91" stroke="#0284c7" stroke-width="1.6" marker-end="url(#en-en1-2-u3-m4)"/>
  <rect x="368" y="48" width="92" height="86" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="414" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">Step 4</text>
  <text x="414" y="90" text-anchor="middle" font-size="10" fill="#0f172a">代入通讀</text>
  <text x="414" y="108" text-anchor="middle" font-size="10" fill="#475569">檢查語氣一致性</text>
  <rect x="20" y="148" width="440" height="40" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">三大考點分布：詞彙語境與搭配 (50%) ｜ 轉折連接詞 (25%) ｜ 句法結構 (25%)</text>
  <text x="240" y="182" text-anchor="middle" font-size="10" fill="#475569">切忌只看單一空格所在分句就下筆，超過半數答案線索藏在「下一句」</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">解題金律：若某選項意思正確但後方介系詞對不上（如 lack of vs lack），果斷刪去！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">搭配詞（Collocation）與介系詞是篩掉誘答選項的最快利器</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將句子改寫為「越……越……」句型：\"If you practice speaking more frequently, you will become more confident.\""
            },
            advanced: {
              focus: "[超綱延伸] 掌握拉丁字源比較級（superior/inferior/prior + to）、no more...than 與 not more...than 辨析，以及高階情態語用。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 拉丁比較級（to 代 than）與 no more...than 精準語意",
                  content:
                    "來自拉丁語源的比較詞 superior（較優）、inferior（較差）、senior（較年長／資深）、junior（較年幼）、prior（較早）本身已含比較概念，前方不加 more，後方「以介系詞 to 取代 than」（如 \"This battery is superior to older models.\"）。另一分科超綱殺手為 no more...than（兩者皆不，等同 neither...nor）與 not more...than（前者不如後者，頂多一樣）：\"A whale is no more a fish than a horse is.\" 意為「鯨魚和馬一樣，都不是魚」。",
                  formula: "superior / inferior / prior + to（禁 than）｜ A is no more X than B is（A 與 B 皆非 X）",
                  svgCaption: "拉丁比較級與 no more...than vs not more...than 對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉丁比較級與 no more than 對照圖">
  <defs>
    <marker id="en-en1-2-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 拉丁比較級 ＆ no more...than 深度辨析</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">拉丁比較級（必配 to）</text>
  <text x="126" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">superior to（優於）</text>
  <text x="126" y="108" text-anchor="middle" font-size="10" fill="#1e3a8a">inferior to（劣於）</text>
  <text x="126" y="126" text-anchor="middle" font-size="10" fill="#1e3a8a">senior / junior to（資深/淺於）</text>
  <text x="126" y="144" text-anchor="middle" font-size="10" fill="#1e3a8a">prior to（在……之前）</text>
  <text x="126" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">禁加 more，禁用 than！</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">no more...than vs not more</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">no more...than（兩者皆非）</text>
  <text x="354" y="108" text-anchor="middle" font-size="10" fill="#334155">He is no more a poet than I am.</text>
  <text x="354" y="124" text-anchor="middle" font-size="10" fill="#92400e">（他和我一樣都不是詩人）</text>
  <text x="354" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">not more...than（不如／至多）</text>
  <text x="354" y="166" text-anchor="middle" font-size="10" fill="#334155">He is not richer than I am.</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">數字辨析：no more than 50 = only 50（僅）；not more than 50 = at most 50（至多）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#047857">no less than 50 = as many as 50（多達）；not less than 50 = at least 50（至少）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] cannot...too... 與 may well / may as well 高階情態慣用語",
                  content:
                    "高階閱讀與作文常出現三組極具表現力的情態慣用語：(1) cannot / can never... too + Adj/Adv（再怎麼……也不為過，例：\"We cannot be too careful when handling chemicals.\"）；(2) may/might well + VR（很有理由／極可能……，例：\"You may well feel proud of your progress.\"）；(3) may/might as well + VR（不妨／乾脆……，例：\"Since the train is delayed, we might as well grab a coffee.\"）。",
                  formula: "cannot...too Adj (再…也不為過) | may well V (極可能) | may as well V (不妨/乾脆)",
                  svgCaption: "高階情態助動詞慣用語三組對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高階情態助動詞慣用語三組對照圖">
  <defs>
    <marker id="en-en1-2-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 三大高階情態慣用語辨析</text>
  <rect x="20" y="44" width="140" height="142" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="90" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">cannot... too</text>
  <text x="90" y="88" text-anchor="middle" font-size="10" fill="#7f1d1d">再……也不為過</text>
  <text x="90" y="106" text-anchor="middle" font-size="10" fill="#7f1d1d">（強烈肯定！）</text>
  <line x1="34" y1="118" x2="146" y2="118" stroke="#fca5a5"/>
  <text x="90" y="138" text-anchor="middle" font-size="10" fill="#0f172a">You cannot be too</text>
  <text x="90" y="156" text-anchor="middle" font-size="10" fill="#0f172a">cautious online.</text>
  <text x="90" y="174" text-anchor="middle" font-size="10" fill="#991b1b">= 務必極度小心</text>
  <rect x="170" y="44" width="140" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">may well + VR</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">極可能；很有理由</text>
  <text x="240" y="106" text-anchor="middle" font-size="10" fill="#1e3a8a">(= very likely)</text>
  <line x1="184" y1="118" x2="296" y2="118" stroke="#93c5fd"/>
  <text x="240" y="138" text-anchor="middle" font-size="10" fill="#0f172a">The rumor may well</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#0f172a">turn out to be true.</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#1d4ed8">= 極可能成真</text>
  <rect x="320" y="44" width="140" height="142" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="390" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">may as well + VR</text>
  <text x="390" y="88" text-anchor="middle" font-size="10" fill="#4c1d95">不妨；乾脆就……</text>
  <text x="390" y="106" text-anchor="middle" font-size="10" fill="#4c1d95">（無更好選擇時）</text>
  <line x1="334" y1="118" x2="446" y2="118" stroke="#c4b5fd"/>
  <text x="390" y="138" text-anchor="middle" font-size="10" fill="#0f172a">It's raining; we may</text>
  <text x="390" y="156" text-anchor="middle" font-size="10" fill="#0f172a">as well take a taxi.</text>
  <text x="390" y="174" text-anchor="middle" font-size="10" fill="#5b21b6">= 乾脆搭計程車</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">注意 cannot...too 與 cannot...enough 等價：I cannot thank you enough.（感激不盡）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">切勿直譯成「不能太小心」而完全反解作者語意！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 翻譯並說明語意：\"We cannot emphasize too strongly the importance of data privacy.\""
            }
          },
          confusions: [
            {
              title: "mustn't vs don't have to vs can't（否定情態大不同）",
              compareTable: {
                headers: ["助動詞否定式", "核心語意", "典型例句"],
                rows: [
                  ["mustn't", "禁止、絕不可以（強硬禁令）", "You mustn't touch the exposed wires."],
                  ["don't have to / needn't", "不必、不需要（無義務）", "You don't have to wear a tie to the picnic."],
                  ["can't (be / have p.p.)", "絕不可能（否定邏輯推測）", "That can't be Daniel—he is in Tokyo."]
                ]
              },
              trapAlert: "問句 \"Must I hand in the report today?\" 的否定回答必用 \"No, you don't have to / needn't.\"，絕不可答 \"No, you mustn't.\"（變成禁止交報告）！"
            },
            {
              title: "more than / less than / other than / rather than 辨析",
              compareTable: {
                headers: ["片語", "中文語意", "克漏字例句"],
                rows: [
                  ["more than", "超過；不只是（非常）", "She is more than happy to mentor freshmen."],
                  ["less than", "少於；一點也不", "The result was less than satisfactory."],
                  ["other than", "除了……以外（= except）", "No one other than the manager has the key."],
                  ["rather than", "而不是（連接對等成分）", "He chose to walk rather than wait for the bus."]
                ]
              },
              trapAlert: "克漏字常把 rather than（而不是）與 other than（除了……之外）混考，先判前後是「二選一取捨（rather than）」還是「排除範圍（other than）」。"
            }
          ],
          questions: [
            {
              id: "en-en1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "The classroom lights are off and the door is locked from the outside; the students ______ home already.",
              options: [
                { label: "A", text: "must have gone" },
                { label: "B", text: "should have gone" },
                { label: "C", text: "needn't have gone" },
                { label: "D", text: "mustn't have gone" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依據明確客觀證據（燈關了、門從外面鎖上），說話者對過去發生的事做出高度肯定的邏輯推測。",
                  "對過去的肯定推測（一定已經……）須用 must have + p.p.。"
                ],
                conceptBasis: "情態助動詞 must have p.p. 表對過去事件的肯定推測。",
                optionAnalysis: {
                  A: "正確：must have gone 表根據現場證據推斷學生「一定已經回家了」。",
                  B: "錯誤：should have gone 表「當時本該回家卻沒回」，與燈關門鎖之證據不符。",
                  C: "錯誤：needn't have gone 表「當時本不必回家卻回了」，不合文意。",
                  D: "錯誤：英文中沒有 mustn't have p.p. 表否定推測的用法（否定推測須用 can't have p.p.）。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "The newly redesigned electric ferry is ______ quieter than the diesel vessel it replaced.",
              options: [
                { label: "A", text: "very" },
                { label: "B", text: "far" },
                { label: "C", text: "too" },
                { label: "D", text: "so" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "空格後方為比較級 quieter，須填入能修飾比較級的程度副詞。",
                  "very, too, so 僅能修飾原級形容詞，不可修飾比較級；far（遠為……）為比較級專用修飾副詞。"
                ],
                conceptBasis: "比較級專用修飾副詞（much / far / even / a lot / slightly）。",
                optionAnalysis: {
                  A: "錯誤：very 只能修飾原級（very quiet），不可修飾比較級 quieter。",
                  B: "正確：far quieter 意為「安靜得多」，符合比較級修飾規則。",
                  C: "錯誤：too 僅修飾原級形容詞或副詞，不可直接置於比較級前。",
                  D: "錯誤：so 僅修飾原級，不可修飾比較級。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測比較級句型題",
              stem: "The more carefully you verify the lab measurements, ______ the final report will be.",
              options: [
                { label: "A", text: "more reliable" },
                { label: "B", text: "the most reliable" },
                { label: "C", text: "the more reliable" },
                { label: "D", text: "as reliable as" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識「越……越……」平行句型：The + 比較級 + S + V, the + 比較級 + S + V。",
                  "後半句主詞為 the final report，動詞為 will be，其補語比較級須保留定冠詞 the，故為 the more reliable。"
                ],
                conceptBasis: "The + 比較級..., the + 比較級... 平行結構。",
                optionAnalysis: {
                  A: "錯誤：漏掉必要定冠詞 the。",
                  B: "錯誤：本句型前後皆須使用比較級，不可誤用最高級 the most reliable。",
                  C: "正確：the more reliable 與前半句 The more carefully 精準對稱。",
                  D: "錯誤：as...as 為原級比較結構，不合本句型。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創學測克漏字實戰",
              passage: {
                title: "Cloze Practice: The Surprising Math of Traffic Waves",
                meta: "原創英文綜合測驗短文｜約 185 字",
                blocks: [
                  {
                    label: "Cloze Passage",
                    body: "Have you ever been stuck in a highway traffic jam only to find no accident, no roadwork, and no broken-down car ahead? Traffic physicists call this frustrating mystery a 'phantom jam.' In a famous Japanese experiment, twenty-two drivers were asked to cruise smoothly around a circular track at thirty kilometers per hour. At first, traffic flowed evenly. __(1)__, within less than a minute, tiny variations in how fast each driver reacted created a ripple effect. When one car tapped its brakes for even a second, the driver behind braked slightly harder, and the slowdown traveled backward like a shockwave until cars came to a complete halt. The __(2)__ cars packed onto the road, the faster such phantom waves form. Researchers point out that drivers __(3)__ have avoided many of these jams simply by leaving larger gaps and accelerating gently. Interestingly, computer simulations show that just five percent of self-driving cars maintaining steady speeds could stabilize traffic flow for everyone else."
                  }
                ]
              },
              stem: "Based on the context of the cloze passage, which transition word best fits blank (1)?",
              options: [
                { label: "A", text: "Therefore" },
                { label: "B", text: "Similarly" },
                { label: "C", text: "Meanwhile" },
                { label: "D", text: "However" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "追蹤空白 (1) 前後句邏輯：前句說「起初車流順暢均勻（At first, traffic flowed evenly）」；後句說「不到一分鐘內，微小的反應差異就製造出連鎖漣漪效應（造成幽靈塞車）」。",
                  "前後為明確的語意轉折，且空白置於句首並接逗點，應選轉折副詞 However。"
                ],
                conceptBasis: "克漏字上下文轉折邏輯（At first... However...）。",
                optionAnalysis: {
                  A: "錯誤：Therefore 表因果推論，與前後順暢轉為塞車的對比不符。",
                  B: "錯誤：Similarly 表類比相似，不合轉折語境。",
                  C: "錯誤：Meanwhile 表同時發生的另一事件，無法呈現時間前後反差。",
                  D: "正確：However 精準銜接「起初順暢」與「隨即產生塞車波」之間的轉折。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創學測克漏字實戰",
              passage: {
                title: "Cloze Practice: The Surprising Math of Traffic Waves",
                meta: "原創英文綜合測驗短文｜約 185 字",
                blocks: [
                  {
                    label: "Cloze Passage",
                    body: "Have you ever been stuck in a highway traffic jam only to find no accident, no roadwork, and no broken-down car ahead? Traffic physicists call this frustrating mystery a 'phantom jam.' In a famous Japanese experiment, twenty-two drivers were asked to cruise smoothly around a circular track at thirty kilometers per hour. At first, traffic flowed evenly. __(1)__, within less than a minute, tiny variations in how fast each driver reacted created a ripple effect. When one car tapped its brakes for even a second, the driver behind braked slightly harder, and the slowdown traveled backward like a shockwave until cars came to a complete halt. The __(2)__ cars packed onto the road, the faster such phantom waves form. Researchers point out that drivers __(3)__ have avoided many of these jams simply by leaving larger gaps and accelerating gently. Interestingly, computer simulations show that just five percent of self-driving cars maintaining steady speeds could stabilize traffic flow for everyone else."
                  }
                ]
              },
              stem: "Which pair of words best completes blanks (2) and (3) in the cloze passage?",
              options: [
                { label: "A", text: "more; could" },
                { label: "B", text: "most; must" },
                { label: "C", text: "much; should not" },
                { label: "D", text: "less; cannot" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "空白 (2) 位於 \"The __(2)__ cars packed onto the road, the faster such phantom waves form\"，屬「The + 比較級..., the + 比較級...」句型，修飾可數複數名詞 cars 須用比較級 more。",
                  "空白 (3) 位於 \"drivers __(3)__ have avoided many of these jams simply by...\"，表「原本可以透過保持車距來避免這些塞車」，故用 could（could have p.p. 表過去本可做到）。"
                ],
                conceptBasis: "The more..., the faster... 比較結構與 could have p.p. 過去可能性。",
                optionAnalysis: {
                  A: "正確：more 搭配可數複數 cars 構成「越……越……」，could have avoided 表「原本能夠避免」。",
                  B: "錯誤：most 為最高級不合句型，且 must have avoided 表「一定已經避免了」，與實驗發生塞車的事實矛盾。",
                  C: "錯誤：much 不可修飾可數複數 cars 且非比較級；should not 語意相反。",
                  D: "錯誤：less 修飾不可數名詞（可數應用 fewer），且語意與塞車成因相反。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀與倍數比較題",
              passage: {
                title: "Why Bamboo Is Rewriting Modern Architecture",
                meta: "原創英文綠建築科普短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For centuries, builders across Asia valued bamboo for simple scaffolding and rural cottages, yet Western architects rarely regarded it as a serious structural material. That perception is changing rapidly as engineers search for low-carbon alternatives to steel and concrete. Remarkably, certain giant bamboo species possess a tensile strength—resistance to being pulled apart—that rivals mild steel, while weighing less than one-third the weight of steel per unit volume. Equally impressive is bamboo's growth rate: whereas oak trees require thirty to fifty years to mature for timber, giant bamboo reaches full harvestable height in just three to five years, absorbing nearly twice as much carbon dioxide per hectare as comparable hardwood forests. Of course, untreated bamboo can decay in damp climates or attract insects, which long limited its use in permanent skyscrapers. Today, however, laminated bamboo beams—pressed with eco-friendly resins under high heat—overcome these weaknesses, allowing architects to design sleek, earthquake-resistant public halls that store carbon rather than emit it."
                  }
                ]
              },
              stem: "According to the passage, how does giant bamboo compare with oak trees and comparable hardwood forests?",
              options: [
                { label: "A", text: "Oak trees mature ten times faster than giant bamboo and store more carbon." },
                { label: "B", text: "Giant bamboo grows to harvestable size far faster than oak trees and absorbs nearly twice as much CO2 per hectare." },
                { label: "C", text: "Giant bamboo weighs three times as much as steel, making it harder to transport than oak." },
                { label: "D", text: "Untreated bamboo naturally resists all insects and moisture better than hardwood." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "以 Scanning 定位 oak trees 與 twice as much carbon dioxide。",
                  "原文指出橡樹需 30–50 年成熟，巨竹僅需 3–5 年，且每公頃吸收的二氧化碳幾乎是同類硬木林的兩倍（nearly twice as much carbon dioxide per hectare）。"
                ],
                conceptBasis: "倍數比較句型（twice as much...as）與科普數據精準判讀。",
                optionAnalysis: {
                  A: "錯誤：將橡樹與巨竹的生長速度與吸碳能力完全顛倒。",
                  B: "正確：精準對應巨竹 3–5 年成熟遠快於橡樹，且單位面積吸碳量接近硬木林兩倍。",
                  C: "錯誤：原文說竹子重量「不到鋼鐵的三分之一（less than one-third the weight of steel）」，非三倍重。",
                  D: "錯誤：原文指出未處理的竹子在潮濕氣候會腐朽或招蟲（can decay... or attract insects）。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階閱讀與推論題",
              passage: {
                title: "Why Bamboo Is Rewriting Modern Architecture",
                meta: "原創英文綠建築科普短文｜約 185 字",
                blocks: [
                  {
                    label: "Passage",
                    body: "For centuries, builders across Asia valued bamboo for simple scaffolding and rural cottages, yet Western architects rarely regarded it as a serious structural material. That perception is changing rapidly as engineers search for low-carbon alternatives to steel and concrete. Remarkably, certain giant bamboo species possess a tensile strength—resistance to being pulled apart—that rivals mild steel, while weighing less than one-third the weight of steel per unit volume. Equally impressive is bamboo's growth rate: whereas oak trees require thirty to fifty years to mature for timber, giant bamboo reaches full harvestable height in just three to five years, absorbing nearly twice as much carbon dioxide per hectare as comparable hardwood forests. Of course, untreated bamboo can decay in damp climates or attract insects, which long limited its use in permanent skyscrapers. Today, however, laminated bamboo beams—pressed with eco-friendly resins under high heat—overcome these weaknesses, allowing architects to design sleek, earthquake-resistant public halls that store carbon rather than emit it."
                  }
                ]
              },
              stem: "[超綱延伸] What can be inferred about laminated bamboo beams from the final two sentences of the passage?",
              options: [
                { label: "A", text: "They emit significantly more carbon dioxide during production than steel beams." },
                { label: "B", text: "They can only be used for temporary scaffolding in dry desert regions." },
                { label: "C", text: "Modern heat-and-resin processing solved bamboo's durability issues, enabling its use in permanent, seismic-resistant buildings." },
                { label: "D", text: "They are inferior to untreated bamboo in resisting moisture and insect damage." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "精讀末兩句：先提未處理竹子易腐朽與招蟲限制其用於永久建築；接著轉折 Today, however, laminated bamboo beams... overcome these weaknesses，使建築師能建造抗震公共大廳。",
                  "推論：現代高溫與環保樹脂層壓加工克服了耐久性缺陷，使竹材得以進軍永久與抗震建築。"
                ],
                conceptBasis: "科普文本轉折推論（overcome these weaknesses）與專業詞彙 seismic-resistant = earthquake-resistant。",
                optionAnalysis: {
                  A: "錯誤：末句明確說這些大廳 store carbon rather than emit it（固碳而非排碳）。",
                  B: "錯誤：層壓竹樑正是為了克服限制、用於永久性公共大廳，非臨時鷹架。",
                  C: "正確：seismic-resistant 精準同義改寫 earthquake-resistant，完整概括技術突破的意義。",
                  D: "錯誤：與 overcome these weaknesses 完全相反。"
                }
              }
            },
            {
              id: "en-en1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科拉丁比較級與情態慣用語題",
              stem: "[超綱延伸] Because the new diagnostic chip is far superior ______ previous models in accuracy, doctors cannot be ______ grateful for its role in early cancer detection.",
              options: [
                { label: "A", text: "than; very" },
                { label: "B", text: "to; enough" },
                { label: "C", text: "than; too" },
                { label: "D", text: "to; too" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一空考拉丁比較級 superior，固定搭配介系詞 to（禁配 than）。",
                  "第二空考高階情態慣用語「cannot be too + Adj」（再怎麼……也不為過），意指醫師對其貢獻「再感激也不為過（感激不盡）」。"
                ],
                conceptBasis: "拉丁比較級 superior to 與 cannot be too + Adj 慣用語。",
                optionAnalysis: {
                  A: "錯誤：superior 不可接 than，且 cannot be very grateful 變成「不太感激」，語意相反。",
                  B: "錯誤：enough 修飾形容詞須置於形容詞「後方」（grateful enough），不可置於前方。",
                  C: "錯誤：superior 須配介系詞 to 而非 than。",
                  D: "正確：superior to 符合拉丁比較級規則，cannot be too grateful 精準表達極度感激。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
