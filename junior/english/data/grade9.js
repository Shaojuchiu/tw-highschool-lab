/* 台灣國中英文九年級（九上＋九下・108 課綱會考精熟與高中先修銜接）完整講義與題庫資料 */
window.JH_ENGLISH_DATA_G9 = {
  gradeId: "jh9",
  gradeLabel: "九年級英文",
  semesters: [
    {
      semesterId: "jh9-1",
      semesterLabel: "九上",
      bookTitle: "國中英文九上：現在完成式、被動語態與名詞子句",
      units: [
        /* ==================== Unit 1: jh9-1-u1 (Ch1) ==================== */
        {
          id: "jh9-1-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch1",
          title: "現在完成式（have/has + p.p.）與 since / for",
          subtitle: "經驗、持續、完成三大語意、have been to vs. have gone to 與過去完成式先修",
          examTags: ["現在完成式", "since與for", "have been to", "have gone to", "過去分詞p.p.", "過去完成式先修"],
          summary:
            "現在完成式（have / has + p.p.）是九年級開學首個跨時態大魔王，核心在於「連結過去與現在」。本單元從動詞三態與三大語意（經驗、持續、完成）切入，精準區分 since（接過去時間點或過去式子句）與 for（接一段時間）、have been to 與 have gone to 的語境差異，並在拔尖模式延伸銜接高中的過去完成式（had + p.p.）與現在完成進行式。",
          seniorBridge: {
            title: "銜接高中英文核心：完成式家族與時態時間軸整合",
            desc: "將國中現在完成式（have/has + p.p.）的過去與現在連結概念，延伸至高中英文的過去完成式（had + p.p.）、現在完成進行式（have been V-ing）與未來完成式，強化學測克漏字時態判斷力。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握現在完成式基本句型（have/has + p.p.）、肯定／否定／疑問句轉換與三大核心語意。",
              keyPoints: [
                {
                  heading: "現在完成式結構與三大核心語意（經驗・持續・完成）",
                  content:
                    "現在完成式由助動詞「have / has + 過去分詞（p.p.）」構成，第三人稱單數主詞（he / she / it / 單數名詞）用 has，其餘用 have。其核心功能是把「過去發生的事」與「現在的狀態或結果」串連起來，可歸納為三大語意：(1) 經驗（曾經做過：ever / never / once / twice / before）；(2) 持續（從過去一直持續到現在：for + 一段時間 / since + 過去時間點）；(3) 完成（已經／剛剛／尚未完成：already / just / yet）。否定句在 have/has 後加 not（haven't / hasn't），疑問句將 Have/Has 移至句首。",
                  formula: "S + have / has + p.p. （否定：haven't / hasn't + p.p.；疑問：Have / Has + S + p.p.?）",
                  svgCaption: "現在完成式時間軸與三大語意定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在完成式時間軸與三大語意定位圖">
  <defs>
    <marker id="jhe9-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">現在完成式：連結「過去」與「現在」的橋樑</text>
  <line x1="40" y1="84" x2="436" y2="84" stroke="#94a3b8" stroke-width="2" marker-end="url(#jhe9-u1-m1)"/>
  <circle cx="120" cy="84" r="6" fill="#64748b"/>
  <text x="120" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">PAST (過去起點)</text>
  <circle cx="310" cy="84" r="7" fill="#0284c7"/>
  <text x="310" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">NOW (現在)</text>
  <text x="415" y="104" text-anchor="middle" font-size="10" fill="#64748b">FUTURE</text>
  <path d="M 120 76 Q 215 36 306 74" fill="none" stroke="#0284c7" stroke-width="2.5" marker-end="url(#jhe9-u1-m1)"/>
  <text x="215" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">have / has + p.p.</text>
  <rect x="20" y="120" width="138" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="89" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. 經驗 (Experience)</text>
  <text x="89" y="158" text-anchor="middle" font-size="10" fill="#334155">ever / never / twice</text>
  <text x="89" y="176" text-anchor="middle" font-size="10" fill="#0c4a6e">Have you ever tried it?</text>
  <rect x="171" y="120" width="138" height="68" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2. 持續 (Duration)</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#334155">since / for + 時間</text>
  <text x="240" y="176" text-anchor="middle" font-size="10" fill="#14532d">lived here for 5 years</text>
  <rect x="322" y="120" width="138" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="391" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. 完成 (Completion)</text>
  <text x="391" y="158" text-anchor="middle" font-size="10" fill="#334155">already / just / yet</text>
  <text x="391" y="176" text-anchor="middle" font-size="10" fill="#78350f">has already finished</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">紅線鐵律：有明確過去時間（yesterday, last week, in 2020）必用過去簡單式</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#7f1d1d">絕不可寫 I have seen him yesterday. → 應改為 I saw him yesterday.</text>
  </g>
</svg>`
                },
                {
                  heading: "already / yet / just 與 ever / never 的句中位置",
                  content:
                    "副詞位置是段考與會考改錯常客：already（已經）多用於肯定句，放在 have/has 與 p.p. 之間或句尾；yet（尚未／已經了嗎）用於否定句與疑問句的句尾；just（剛剛）置於 have/has 與 p.p. 之間；ever（曾經）多用於疑問句或最高級句中；never（從未）置於 have/has 之後且本身具否定意，不可再與 not 連用。",
                  formula: "have + already/just/ever/never + p.p. ｜ haven't + p.p. ... yet / Have you + p.p. ... yet?",
                  svgCaption: "現在完成式高頻副詞位置與句型配對圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在完成式高頻副詞位置與句型配對圖">
  <defs>
    <linearGradient id="jhe9-u1-m2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#ede9fe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">現在完成式副詞位置速查表</text>
  <rect x="22" y="44" width="436" height="44" rx="8" fill="url(#jhe9-u1-m2)" stroke="#38bdf8"/>
  <text x="240" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">句中夾心位：S + have/has + [ already / just / never ] + p.p.</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#334155">She has just arrived. / I have never visited Hualien.</text>
  <rect x="22" y="98" width="212" height="86" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="128" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">疑問句：ever / yet</text>
  <text x="128" y="138" text-anchor="middle" font-size="10" fill="#14532d">Have you ever eaten stinky tofu?</text>
  <text x="128" y="156" text-anchor="middle" font-size="10" fill="#14532d">Has he called you yet?</text>
  <text x="128" y="174" text-anchor="middle" font-size="10" fill="#166534">(ever 放主詞後；yet 放句尾)</text>
  <rect x="246" y="98" width="212" height="86" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="352" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">否定句：yet / never</text>
  <text x="352" y="138" text-anchor="middle" font-size="10" fill="#7f1d1d">We haven't packed yet.</text>
  <text x="352" y="156" text-anchor="middle" font-size="10" fill="#7f1d1d">He has never been late.</text>
  <text x="352" y="174" text-anchor="middle" font-size="10" fill="#991b1b">(不可寫 hasn't never)</text>
  <g class="svg-anno">
    <rect x="22" y="198" width="436" height="44" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">問句簡答必背：Has Lisa read the novel yet?</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">Yes, she has. (不可縮寫為 Yes, she's.) ｜ No, she hasn't. / Not yet.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請將「他已經看完這本漫畫了嗎？」翻譯為英文，並寫出肯定與否定簡答。"
            },
            standard: {
              focus: "精準辨析 since 與 for 的結構差異、have been to / have gone to / have been in，以及瞬間動詞與延續性動詞轉換。",
              keyPoints: [
                {
                  heading: "since（過去起點／子句）與 for（一段時間）雙軌判別",
                  content:
                    "表達動作「持續至今」時，for 後方必接「一段時間」（如 for three days, for two hours, for a long time）；since 後方必接「過去某時間點」（如 since 2021, since last Monday, since 8:00 a.m.）或「過去簡單式子句」（如 since he moved to Tainan, since she was ten）。特別注意：since 引導的子句動詞必用「過去簡單式」，而主要子句動詞用「現在完成式」。提問持續多久一律用 How long + have/has + S + p.p.?。",
                  formula: "現在完成式 + since + 過去時間點 / (S + V-ed) ｜ 現在完成式 + for + 時間長度",
                  svgCaption: "since 與 for 結構對照與子句時態搭配圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="since與for結構對照與子句時態搭配圖">
  <defs>
    <marker id="jhe9-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">since vs. for：時間起點與時間長度的精準切割</text>
  <rect x="20" y="44" width="214" height="136" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">since（自從……以來）</text>
  <line x1="34" y1="76" x2="220" y2="76" stroke="#7dd3fc"/>
  <text x="127" y="96" text-anchor="middle" font-size="10" fill="#0f172a">1. + 過去時間點</text>
  <text x="127" y="114" text-anchor="middle" font-size="10" fill="#0369a1">since 2022 / since last June</text>
  <text x="127" y="136" text-anchor="middle" font-size="10" fill="#0f172a">2. + 過去簡單式子句</text>
  <text x="127" y="154" text-anchor="middle" font-size="10" fill="#0369a1">since he graduated</text>
  <text x="127" y="172" text-anchor="middle" font-size="10" fill="#334155">3. since ten years ago</text>
  <rect x="246" y="44" width="214" height="136" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">for（長達……時間）</text>
  <line x1="260" y1="76" x2="446" y2="76" stroke="#86efac"/>
  <text x="353" y="96" text-anchor="middle" font-size="10" fill="#0f172a">1. + 數字與時間單位</text>
  <text x="353" y="114" text-anchor="middle" font-size="10" fill="#166534">for 3 weeks / for half an hour</text>
  <text x="353" y="136" text-anchor="middle" font-size="10" fill="#0f172a">2. + 模糊時段片語</text>
  <text x="353" y="154" text-anchor="middle" font-size="10" fill="#166534">for a long time / for ages</text>
  <text x="353" y="172" text-anchor="middle" font-size="10" fill="#991b1b">不可接子句或 ago！</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="48" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">黃金句型公式：主句 (have/has + p.p.) + since + 子句 (過去式 V-ed)</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">Mia has played the violin since she entered junior high school.</text>
  </g>
</svg>`
                },
                {
                  heading: "have been to / have gone to / have been in 與瞬間動詞陷阱",
                  content:
                    "會考情境題常靠三組片語測驗語意推論：(1) have been to + 地點：曾經去過（人現在已回來，可接 once/twice/never）；(2) have gone to + 地點：已經去了（人目前不在現場，通常不用第一、二人稱 I/you）；(3) have been in + 地點 + for/since：已經待在某地多久。此外，buy、die、arrive、leave、borrow 等「瞬間動作動詞」不可直接與 for/since 連用，須改為延續性狀態（has had / has been dead / has been here / has been away / has kept）。",
                  formula: "been to（去過已回） vs. gone to（去了未回） vs. been in（待在某地＋時段）",
                  svgCaption: "have been to / gone to / been in 人員位置狀態圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="have been to與gone to與been in人員位置狀態圖">
  <defs>
    <marker id="jhe9-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">三大位置完成式：人現在到底在哪裡？</text>
  <rect x="20" y="44" width="138" height="126" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="89" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">have been to</text>
  <text x="89" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">去過（已回來）</text>
  <text x="89" y="110" text-anchor="middle" font-size="10" fill="#334155">家 ⇄ 日本（回台灣）</text>
  <text x="89" y="132" text-anchor="middle" font-size="10" fill="#1d4ed8">I've been to Japan</text>
  <text x="89" y="150" text-anchor="middle" font-size="10" fill="#1d4ed8">twice.</text>
  <rect x="171" y="44" width="138" height="126" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">have gone to</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#7f1d1d">去了（不在現場）</text>
  <text x="240" y="110" text-anchor="middle" font-size="10" fill="#334155">家 → 日本（尚未回）</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#991b1b">Ken has gone to</text>
  <text x="240" y="150" text-anchor="middle" font-size="10" fill="#991b1b">Japan. (Not here)</text>
  <rect x="322" y="44" width="138" height="126" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="391" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">have been in</text>
  <text x="391" y="88" text-anchor="middle" font-size="10" fill="#14532d">一直待在（＋時段）</text>
  <text x="391" y="110" text-anchor="middle" font-size="10" fill="#334155">停留於當地持續至今</text>
  <text x="391" y="132" text-anchor="middle" font-size="10" fill="#166534">She has been in</text>
  <text x="391" y="150" text-anchor="middle" font-size="10" fill="#166534">Japan for 3 years.</text>
  <g class="svg-anno">
    <rect x="20" y="186" width="440" height="56" rx="6" fill="#f3e8ff" stroke="#9333ea"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#6b21a8">瞬間動詞改寫秘訣（搭配 for / since 時）</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#581c87">buy → have had ｜ die → have been dead ｜ leave → have been away</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "對話填空：A: Where is Amy? B: She ______ the library to return her books. 應填 has been to 還是 has gone to？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文時態：認識「過去完成式（had + p.p.）」的「過去的過去」概念，以及「現在完成進行式（have/has been + V-ing）」的強調持續性。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 過去完成式（had + p.p.）：過去的過去",
                  content:
                    "高中英文與會考 A++ 長文常出現兩個過去事件的先後對照。當事件 A 發生在「過去某個時間點或過去事件 B」之前，較早發生的事件 A 使用過去完成式「had + p.p.」，較晚發生的事件 B 則使用過去簡單式（V-ed）。常見搭配時間連接詞包括 by the time + 過去式子句、before + 過去式子句、when + 過去式子句。例如：By the time we reached the station, the train had already left.（等我們抵達車站時，火車早就開走了。）",
                  formula: "事件 A（較早：had + p.p.） → 事件 B（較晚：過去簡單式 V-ed） → NOW",
                  svgCaption: "過去完成式與過去簡單式雙過去時間軸圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="過去完成式與過去簡單式雙過去時間軸圖解">
  <defs>
    <marker id="jhe9-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 過去完成式：過去的過去 (had + p.p.)</text>
  <line x1="36" y1="92" x2="444" y2="92" stroke="#94a3b8" stroke-width="2" marker-end="url(#jhe9-u1-m5)"/>
  <circle cx="110" cy="92" r="8" fill="#7c3aed"/>
  <text x="110" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">事件 A (先發生)</text>
  <text x="110" y="114" text-anchor="middle" font-size="10" fill="#6b21a8">had + p.p.</text>
  <text x="110" y="130" text-anchor="middle" font-size="10" fill="#475569">train had left</text>
  <circle cx="265" cy="92" r="8" fill="#0284c7"/>
  <text x="265" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">事件 B (後發生)</text>
  <text x="265" y="114" text-anchor="middle" font-size="10" fill="#0369a1">過去簡單式 V-ed</text>
  <text x="265" y="130" text-anchor="middle" font-size="10" fill="#475569">we reached station</text>
  <circle cx="400" cy="92" r="6" fill="#16a34a"/>
  <text x="400" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">NOW</text>
  <path d="M 118 92 L 253 92" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#jhe9-u1-m5)"/>
  <rect x="24" y="148" width="432" height="40" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="240" y="165" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">By the time we arrived at the theater, the movie had already begun.</text>
  <text x="240" y="181" text-anchor="middle" font-size="10" fill="#475569">「電影開始」早於「我們抵達」，故前者用 had begun，後者用 arrived</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">高中先修口訣：沒有過去參照點，就不用 had + p.p.！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">若句子只講一件過去的事，單純用過去簡單式即可</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 現在完成式 vs. 現在完成進行式（have/has been + V-ing）",
                  content:
                    "當動作從過去開始、一直持續到現在「而且此刻仍在進行或剛剛停止且留下明顯痕跡」時，高中英文常使用現在完成進行式「have/has been + V-ing」。兩者核心差別在於：現在完成式（have + p.p.）強調「完成結果與累計次數」（如 I have read three chapters.）；現在完成進行式（have been + V-ing）強調「動作持續不間斷的過程」（如 I have been reading for two hours.）。注意狀態動詞（know, own, believe）通常不用進行式。",
                  formula: "強調結果／次數 → have/has + p.p. ｜ 強調動作持續進行不間斷 → have/has been + V-ing",
                  svgCaption: "現在完成式與現在完成進行式焦點比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在完成式與現在完成進行式焦點比較圖">
  <defs>
    <marker id="jhe9-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 完成式（重結果） vs. 完成進行式（重過程）</text>
  <rect x="20" y="46" width="214" height="128" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">現在完成式 have + p.p.</text>
  <text x="127" y="90" text-anchor="middle" font-size="10" fill="#0f172a">焦點：已完成結果、次數</text>
  <text x="127" y="112" text-anchor="middle" font-size="10" fill="#0369a1">She has painted two walls.</text>
  <text x="127" y="130" text-anchor="middle" font-size="10" fill="#475569">（兩面牆都已經漆好了）</text>
  <text x="127" y="156" text-anchor="middle" font-size="10" fill="#0c4a6e">狀態動詞 know/have 限用此式</text>
  <rect x="246" y="46" width="214" height="128" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="353" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">完成進行式 have been V-ing</text>
  <text x="353" y="90" text-anchor="middle" font-size="10" fill="#0f172a">焦點：動作持續進行中</text>
  <text x="353" y="112" text-anchor="middle" font-size="10" fill="#5b21b6">She has been painting all day.</text>
  <text x="353" y="130" text-anchor="middle" font-size="10" fill="#475569">（漆了一整天，可能還在漆）</text>
  <text x="353" y="156" text-anchor="middle" font-size="10" fill="#6b21a8">常解釋眼前痕跡（手沾油漆）</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="52" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">視覺線索判斷：The ground is wet. It has been raining for hours.</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#78350f">但若要表達「認識他十年」：I have known him for ten years.（不可用 been knowing）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 判斷填空：When the rescue team finally reached the mountain hut, the hikers ______ (wait) in the cold for six hours."
            }
          },
          confusions: [
            {
              title: "現在完成式 vs. 過去簡單式核心分辨",
              subtitle: "看清「有沒有明確過去時間點」決定時態",
              headers: ["比較項目", "現在完成式 (have/has + p.p.)", "過去簡單式 (V-ed)"],
              rows: [
                ["時間焦點", "過去發生但「與現在有關聯／持續至今」", "動作完全結束於過去，與現在無關"],
                ["常見時間詞", "since, for, already, yet, ever, never, recently", "yesterday, last week, two days ago, in 2019"],
                ["例句對照", "I have lost my keys.（現在仍找不到）", "I lost my keys yesterday.（只交代昨天掉了）"],
                ["疑問詞禁忌", "可用 How long...?（不可配 When...?）", "可用 When...? / What time...?"]
              ],
              tip: "會考超高頻陷阱：只要疑問詞是 When，就絕不可用現在完成式（禁寫 When have you arrived?，必寫 When did you arrive?）。"
            },
            {
              title: "since 與 for 暨瞬間動詞替換對照",
              subtitle: "避免把一段時間接在 since 後，或把瞬間動詞配 for",
              headers: ["錯誤寫法（段考常見地雷）", "正確改寫", "文法關鍵原因"],
              rows: [
                ["for three years ago", "since three years ago / for three years", "ago 表過去時間點，須配 since；for 只接時間長度"],
                ["since five hours", "for five hours", "five hours 是一段時間，須用 for"],
                ["He has bought this bike for a year.", "He has had this bike for a year.", "buy 為瞬間動作，持續擁有須改用 have (p.p. had)"],
                ["His dog has died since 2022.", "His dog has been dead since 2022.", "die 為瞬間動作，持續狀態須改用 be dead"]
              ],
              tip: "看到 for + 一段時間或 since + 起點，先檢查動詞能不能「持續做這麼久」，不能就換成狀態動詞（had / kept / been dead / been away）。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "My cousin ______ in Kaohsiung since he started his first job in 2021.",
              options: [
                { label: "A", text: "has lived" },
                { label: "B", text: "lived" },
                { label: "C", text: "lives" },
                { label: "D", text: "is living" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識時間訊號詞：句中出現 since + 過去簡單式子句（since he started...），表示動作從 2021 年一路持續至今。",
                  "套用時態規則：主句須用現在完成式 have/has + p.p.，主詞 My cousin 為單數，故選 has lived。"
                ],
                conceptBasis: "現在完成式搭配 since 引導過去式子句表持續。",
                optionAnalysis: {
                  A: "正確：主詞單數配 has lived，完整呼應 since 引導的過去起點子句。",
                  B: "錯誤：lived 為過去簡單式，無法表達「從過去持續到現在」的語意。",
                  C: "錯誤：lives 為現在簡單式，不與 since 子句搭配。",
                  D: "錯誤：is living 為現在進行式，不能與 since 連用表長期持續。"
                }
              }
            },
            {
              id: "jh9-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創情境短文",
              passage: {
                title: "A Quick Note on the Kitchen Table",
                meta: "Original Note | ~110 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Hi Dad, I have just finished my math homework and cleaned my desk. Mom isn't home right now—she has gone to the night market to buy fruit and dumplings for dinner. She said she will be back in twenty minutes. By the way, Uncle Kevin called twice this afternoon. He has been to Tainan many times, so he wants to recommend a great beef soup shop for our weekend trip. Have you packed your backpack yet? Don't forget your rain jacket! — Leo"
                  }
                ]
              },
              stem: "Based on Leo's note, where is Leo's mom right now?",
              options: [
                { label: "A", text: "She has already returned home with dinner." },
                { label: "B", text: "She is currently at the night market and hasn't come back yet." },
                { label: "C", text: "She is visiting Uncle Kevin in Tainan." },
                { label: "D", text: "She is helping Leo pack his backpack in the bedroom." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位原文關鍵句：「Mom isn't home right now—she has gone to the night market to buy fruit and dumplings for dinner.」",
                  "解析片語語意：has gone to 表示「已經去了某地（人目前尚未回來）」，且下文提到她二十分鐘後才會回來。"
                ],
                conceptBasis: "have gone to（去了尚未回來）與閱讀細節定位。",
                optionAnalysis: {
                  A: "錯誤：原文說她還沒回來（will be back in twenty minutes）。",
                  B: "正確：has gone to the night market 正表示她目前人在夜市還沒回家。",
                  C: "錯誤：去過台南很多次的是 Uncle Kevin，不是媽媽。",
                  D: "錯誤：紙條最後是 Leo 問爸爸整理好背包了沒，與媽媽無關。"
                }
              }
            },
            {
              id: "jh9-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟閱讀",
              passage: {
                title: "Ten Years of Community Book Boxes",
                meta: "Original Reading | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "In 2016, a retired carpenter named Mr. Wu built a small wooden box on a pole outside his apartment in Hsinchu. Inside, he placed twenty storybooks and painted a simple sign: 'Take a book, leave a book.' Since that rainy Saturday, the idea has spread across fourteen neighborhoods in the city. Local residents have kept the boxes filled with novels, cookbooks, and even comic books for children. Some people worried at first that the books would disappear within a week, yet the opposite has happened. Over the past ten years, thousands of readers have exchanged stories without spending a single dollar. Nine-year-old Mei-Ling visits the box near her elementary school every Friday. 'I have never owned so many mystery books before,' she smiled. For Mr. Wu, the project has done more than share paper pages—it has turned quiet sidewalks into warm meeting places where neighbors actually know each other's names."
                  }
                ]
              },
              stem: "What can we learn about Mr. Wu's book box project from the passage?",
              options: [
                { label: "A", text: "People have to pay a small fee whenever they borrow a novel." },
                { label: "B", text: "All the books disappeared within the first week just as people feared." },
                { label: "C", text: "It has grown to many neighborhoods and helped neighbors connect." },
                { label: "D", text: "Only comic books for young children are allowed inside the boxes." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "掃讀關鍵資訊：原文提到「Since that rainy Saturday, the idea has spread across fourteen neighborhoods...」以及末句「turned quiet sidewalks into warm meeting places where neighbors actually know each other's names」。",
                  "核對各選項是否與原文一致，排除無中生有與相反敘述。"
                ],
                conceptBasis: "現在完成式語篇理解與段落主旨整合。",
                optionAnalysis: {
                  A: "錯誤：原文明確提到 without spending a single dollar（完全免費）。",
                  B: "錯誤：原文說 yet the opposite has happened（情況正好相反，書並未在一週內消失）。",
                  C: "正確：計畫已擴展至十四個社區，並讓鄰居互相認識連結。",
                  D: "錯誤：箱子裡有小說、食譜與童書漫畫，不限於漫畫。"
                }
              }
            },
            {
              id: "jh9-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "A: How long ______ your sister ______ that second-hand camera?\nB: For almost two years. She takes it on every hiking trip.",
              options: [
                { label: "A", text: "has; bought" },
                { label: "B", text: "did; buy" },
                { label: "C", text: "has; had" },
                { label: "D", text: "does; have" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "根據答句「For almost two years」與問句「How long」，確認時態須用現在完成式表「持續至今」。",
                  "排除瞬間動詞陷阱：buy（買）是瞬間動作，不可與 How long / for two years 連用，須改為延續性動詞 have 的過去分詞 had。"
                ],
                conceptBasis: "How long 搭配現在完成式與瞬間動詞（buy → have had）轉換。",
                optionAnalysis: {
                  A: "錯誤：buy 為瞬間動作動詞，無法表達「買了長達兩年」。",
                  B: "錯誤：did...buy 為過去簡單式，無法搭配 How long 問持續至今的狀態。",
                  C: "正確：has...had 表「已經擁有這台相機多久了」，文法與語意皆精準。",
                  D: "錯誤：does...have 為現在簡單式，不能搭配持續至今的 How long / for two years。"
                }
              }
            },
            {
              id: "jh9-1-u1-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "The Night the Observatory Power Went Out",
                meta: "Original Reading | ~200 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "For three weeks, the astronomy club had been preparing for the Perseid meteor shower. By the time the students reached the mountain observatory at 9:00 p.m., Mr. Lin had already set up four telescopes on the open roof. Everything seemed perfect until a sudden thunderstorm struck the ridge and cut off the electricity. Instead of giving up, the students wrapped themselves in warm jackets and waited patiently. After forty minutes, the clouds drifted away, revealing a sky far darker and clearer than usual—because the power outage had turned off every streetlight in the valley below! Since that unforgettable night, the club members have organized two more stargazing camps without relying on electric lamps. 'We used to think we needed bright screens and fancy machines,' said club president Jason. 'That night taught us that sometimes losing power is the only way to truly see the stars.'"
                  }
                ]
              },
              stem: "[超綱延伸] Why does the passage use 'had already set up' in the second sentence?",
              options: [
                { label: "A", text: "Because Mr. Lin is still setting up the telescopes right now." },
                { label: "B", text: "Because setting up the telescopes happened before the students reached the observatory." },
                { label: "C", text: "Because the storm prevented Mr. Lin from ever setting up the telescopes." },
                { label: "D", text: "Because the action happens every single evening at 9:00 p.m." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視句構：「By the time the students reached the mountain observatory at 9:00 p.m., Mr. Lin had already set up four telescopes...」。",
                  "套用過去完成式規則：had + p.p. 表示「過去的過去」，即林老師架好望遠鏡的動作發生在學生九點抵達之前。"
                ],
                conceptBasis: "[超綱延伸] 過去完成式（had + p.p.）與 by the time 過去時間參照點。",
                optionAnalysis: {
                  A: "錯誤：現在仍進行中應使用現在進行式或現在完成進行式，而非 had + p.p.。",
                  B: "正確：學生抵達（reached）已是過去，架設望遠鏡更早完成，故用過去完成式 had already set up。",
                  C: "錯誤：暴風雨發生在架好之後，並非阻止架設。",
                  D: "錯誤：每日例行習慣應使用現在簡單式，與本文敘事時態不符。"
                }
              }
            },
            {
              id: "jh9-1-u1-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接雙文本",
              passage: {
                title: "Two Voices on Digital Detox Weeks",
                meta: "Original Dual Texts | ~215 words",
                blocks: [
                  {
                    label: "Text A (Student Diary)",
                    body: "I have been trying a 'no-phone-after-9-p.m.' challenge for two weeks now. During the first three nights, I felt restless and kept reaching for my nightstand. However, since I replaced scrolling with reading paper comics, my sleep quality has improved noticeably. I have even finished three books that had been sitting on my shelf since seventh grade!"
                  },
                  {
                    label: "Text B (School Counselor's Note)",
                    body: "Several ninth graders have asked whether quitting smartphones completely before the big exam is the best strategy. In my experience, sudden total bans rarely last beyond a weekend. Students who have succeeded over the long term usually set clear, realistic boundaries—such as keeping phones outside the bedroom—rather than attempting an extreme all-or-nothing rule."
                  }
                ]
              },
              stem: "[超綱延伸] How does Text A's experience connect to the counselor's advice in Text B?",
              options: [
                { label: "A", text: "Text A proves that quitting smartphones completely for a whole month is effortless." },
                { label: "B", text: "Text A contradicts Text B because the student failed after three nights." },
                { label: "C", text: "Text A illustrates the kind of realistic boundary that Text B recommends." },
                { label: "D", text: "Both texts argue that reading paper comics hurts students' exam scores." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "歸納 Text A 做法：學生並未完全停用手機，而是設定「晚上九點後不用手機」的具體界線，且持續兩週見效。",
                  "對照 Text B 論點：輔導老師認為極端全禁很難持久，長期成功者多採用「明確且可行的界線（realistic boundaries）」。兩者立場高度呼應。"
                ],
                conceptBasis: "雙文本跨篇論點對照與現在完成進行式語篇理解。",
                optionAnalysis: {
                  A: "錯誤：Text A 並非完全停用一整個月，且前三天其實感到坐立難安（restless）。",
                  B: "錯誤：Text A 並未失敗，反而持續了兩週並改善睡眠，與 Text B 相符而非矛盾。",
                  C: "正確：Text A 的九點停用手機正呼應 Text B 所推薦的「務實界線策略」。",
                  D: "錯誤：兩文本完全沒有批評看紙本漫畫會影響考試成績。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch2",
          title: "被動語態（各時態與助動詞）與情緒分詞 (V-ing vs. V-ed)",
          subtitle: "be + p.p. 各時態轉換、感官使役被動還原 to、V-ing / V-ed 形容詞與分詞構句先修",
          examTags: ["被動語態", "助動詞被動", "感官使役還原to", "情緒分詞", "be interested in", "分詞構句先修"],
          summary:
            "本單元整合九上最核心的語態與分詞兩大考點：在被動語態方面，熟練「be + p.p.」於現在、過去、未來、現在完成與助動詞（can/must/should）的完整變化，並破解 make / see / hear 改被動時必須還原 to 的會考陷阱；在情緒分詞方面，徹底區分「令人……（V-ing）」與「感到……（V-ed）」暨專屬介系詞搭配（in / with / at / about），最後在拔尖模式銜接高中分詞構句與報導被動句。",
          seniorBridge: {
            title: "銜接高中英文核心：分詞構句與學術科普被動語態",
            desc: "將國中被動語態與情緒分詞基礎，推進至高中英文的「被動分詞構句（Built in 1920, ...）」與「報導動詞被動轉換（It is believed that... / S is believed to...）」，直接對接學測科普長文句構。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練被動語態基本結構「be + p.p.」在各時態與助動詞中的公式，並判斷何時須用被動。",
              keyPoints: [
                {
                  heading: "被動語態核心公式（be + p.p.）與五大時態變化",
                  content:
                    "當句子的主詞是動作的「承受者」而非執行者時，動詞須改為被動語態「be + 過去分詞（p.p.）」。時態與人稱單複數全部由「be 動詞」負責呈現，後面的 p.p. 永遠不變：(1) 現在簡單：am/is/are + p.p.；(2) 過去簡單：was/were + p.p.；(3) 未來式：will be + p.p.；(4) 助動詞：can/must/should + be + p.p.；(5) 現在完成：have/has been + p.p.。若需交代執行者則在句尾加 by + 受詞，不明顯或人人皆知時（如 by people）通常省略。",
                  formula: "主動：S + V + O  ⇄  被動：O(新主詞) + be(依時態人稱變化) + p.p. (+ by S)",
                  svgCaption: "主動改被動移位軌道與五大時態公式圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="主動改被動移位軌道與五大時態公式圖">
  <defs>
    <marker id="jhe9-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">主動 ↔ 被動語態核心轉換（be + p.p.）</text>
  <rect x="30" y="42" width="110" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="85" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">主動 S: Edison</text>
  <rect x="176" y="42" width="128" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">V: invented</text>
  <rect x="340" y="42" width="110" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="395" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">O: the bulb</text>
  <path d="M 395 74 Q 240 102 85 112" fill="none" stroke="#16a34a" stroke-width="1.8" marker-end="url(#jhe9-u2-m1)"/>
  <path d="M 85 74 Q 240 102 395 112" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#jhe9-u2-m1)"/>
  <rect x="30" y="116" width="110" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="85" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">新 S: The bulb</text>
  <rect x="176" y="116" width="128" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">was invented</text>
  <rect x="340" y="116" width="110" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="395" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">by Edison.</text>
  <rect x="20" y="160" width="440" height="36" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">現在 am/is/are+p.p. ｜ 過去 was/were+p.p. ｜ 助動詞 will/can be+p.p. ｜ 完成 have/has been+p.p.</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="38" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">鐵律：不及物動詞（happen, take place, appear, belong to）絕無被動語態！</text>
  </g>
</svg>`
                },
                {
                  heading: "情緒分詞形容詞：V-ing（令人……）vs. V-ed（感到……）",
                  content:
                    "由情緒動詞（excite, bore, interest, surprise, tire, worry, scare）演變而來的分詞形容詞，會考幾乎年年入題：字尾 -ing 表「令人感到……的（具主動引發特質）」，通常用來形容事物或事件（如 an exciting game, a boring speech）；字尾 -ed 表「（人）感到……的（承受情緒影響）」，通常用來形容人的感受（如 I am excited, She looks bored）。注意：若人本身「令人覺得無聊／有趣」，也可用 V-ing（如 He is an interesting speaker.）。",
                  formula: "事物／原因 → V-ing（令人……） ｜ 人的內心感受 → be / feel + V-ed（感到……）",
                  svgCaption: "情緒分詞 V-ing 與 V-ed 雙向對應圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="情緒分詞V-ing與V-ed雙向對應圖解">
  <defs>
    <marker id="jhe9-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">情緒分詞辨析：引發情緒（V-ing）vs. 感受情緒（V-ed）</text>
  <rect x="20" y="46" width="194" height="126" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="117" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">V-ing（令人……的）</text>
  <text x="117" y="90" text-anchor="middle" font-size="10" fill="#78350f">發出情緒來源（多指事物）</text>
  <text x="117" y="114" text-anchor="middle" font-size="10" fill="#0f172a">The movie is exciting.</text>
  <text x="117" y="134" text-anchor="middle" font-size="10" fill="#0f172a">a surprising ending</text>
  <text x="117" y="154" text-anchor="middle" font-size="10" fill="#92400e">（連人也可以：boring guy）</text>
  <line x1="214" y1="108" x2="262" y2="108" stroke="#475569" stroke-width="2" marker-end="url(#jhe9-u2-m2)"/>
  <text x="238" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">影響</text>
  <rect x="266" y="46" width="194" height="126" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="363" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">V-ed（感到……的）</text>
  <text x="363" y="90" text-anchor="middle" font-size="10" fill="#0c4a6e">承受情緒狀態（必指人）</text>
  <text x="363" y="114" text-anchor="middle" font-size="10" fill="#0f172a">We are excited about it.</text>
  <text x="363" y="134" text-anchor="middle" font-size="10" fill="#0f172a">She looked surprised.</text>
  <text x="363" y="154" text-anchor="middle" font-size="10" fill="#0369a1">（常接專屬介系詞）</text>
  <g class="svg-anno">
    <rect x="20" y="188" width="440" height="54" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">情緒分詞專屬介系詞（不用 by！）：</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#14532d">interested in ｜ bored/satisfied with ｜ surprised at ｜ excited/worried about ｜ tired of</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請填入正確詞形：The science experiment was so ______ (amaze) that all the students felt ______ (amaze)."
            },
            standard: {
              focus: "攻克感官動詞與使役動詞改被動語態時「還原 to」的高頻考點，以及授與動詞雙受詞被動轉換。",
              keyPoints: [
                {
                  heading: "感官動詞與使役動詞改被動：原形 VR 必須還原 to",
                  content:
                    "主動語態中，使役動詞（make）與感官動詞（see, watch, hear, notice, feel）後方接「受詞 + 原形動詞（VR）」，省略了不定詞符號 to。但只要整句改寫為「被動語態」，原本省略的 to 就必須「還原」回來，形成「be made to V」或「be seen / heard to V」。注意：若主動句的感官動詞後原本接的是強調進行中的 V-ing（如 saw him running），改為被動時保留 V-ing（He was seen running.），不加 to。",
                  formula: "主動：make / see + O + VR  →  被動：S + be made / seen + to VR",
                  svgCaption: "使役與感官動詞改被動還原 to 結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="使役與感官動詞改被動還原to結構圖">
  <defs>
    <marker id="jhe9-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考必殺陷阱：使役 / 感官動詞被動還原 to</text>
  <rect x="20" y="44" width="440" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">主動語態（省略 to，直接接原形 VR）</text>
  <text x="240" y="86" text-anchor="middle" font-size="11" fill="#0f172a">The coach made Tim run ten laps. / We saw her enter the lab.</text>
  <line x1="240" y1="102" x2="240" y2="124" stroke="#dc2626" stroke-width="2" marker-end="url(#jhe9-u2-m3)"/>
  <rect x="20" y="128" width="440" height="60" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">被動語態（務必還原 to + VR！）</text>
  <text x="240" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Tim was made to run ten laps. / She was seen to enter the lab.</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">例外對照：主動用 V-ing（進行中），被動直接保留 V-ing</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#047857">We heard the birds singing. → The birds were heard singing. (不加 to)</text>
  </g>
</svg>`
                },
                {
                  heading: "授與動詞（give / buy / send）與片語動詞被動語態",
                  content:
                    "授與動詞有「人（間接受詞）」與「物（直接受詞）」兩個受詞，改被動時有兩種寫法：以「人」當主詞直接接物（I was given a watch.）；以「物」當主詞時須補回介系詞 to（give/send/show/lend）或 for（buy/make/cook）（A watch was given to me. / A cake was made for her.）。此外，片語動詞（如 take care of, look after, laugh at, turn off）改被動時，後方的介系詞或副詞絕對不可漏掉（The puppy is taken good care of.）。",
                  formula: "物 + be + given/sent + to 人 ｜ 物 + be + bought/made + for 人 ｜ be taken care of",
                  svgCaption: "授與動詞雙軌道被動與片語動詞介系詞保留圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="授與動詞雙軌道被動與片語動詞介系詞保留圖">
  <defs>
    <linearGradient id="jhe9-u2-m4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">授與動詞與片語動詞被動轉換檢核</text>
  <rect x="20" y="42" width="440" height="36" rx="6" fill="url(#jhe9-u2-m4)" stroke="#38bdf8"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">主動句：Mom bought Leo a new jacket. (雙受詞：人 + 物)</text>
  <rect x="20" y="90" width="212" height="82" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">軌道一：物作主詞（常考）</text>
  <text x="126" y="132" text-anchor="middle" font-size="10" fill="#0f172a">A new jacket was bought</text>
  <text x="126" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">for Leo by Mom.</text>
  <rect x="248" y="90" width="212" height="82" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">軌道二：片語動詞不可漏介詞</text>
  <text x="354" y="132" text-anchor="middle" font-size="10" fill="#0f172a">The stray cat is well</text>
  <text x="354" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">taken care of by Amy.</text>
  <g class="svg-anno">
    <rect x="20" y="186" width="440" height="56" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">介系詞口訣：方向給予用 to（give, send, show, write）</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#78350f">花錢費力用 for（buy, make, cook, choose）；提問用 of（ask）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請改寫為被動語態：The teacher made all the students rewrite the report."
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文核心句構：從副詞子句簡化為「分詞構句（V-ing / p.p.）」，以及科普文章常見的「報導動詞被動句（It is said that...）」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 分詞構句簡化：主動留 V-ing，被動留 p.p.",
                  content:
                    "高中英文與會考 A++ 科普長文常將「連接詞 + 主詞 + 動詞」的副詞子句簡化為分詞構句，使句子更精練。當副詞子句與主要子句「主詞相同」時：步驟一、省略連接詞（必要時可保留 when/while）；步驟二、省略子句主詞；步驟三、看主詞與動詞關係——主動關係改為 V-ing，被動關係（原本為 be + p.p.）省去 be 動詞直接保留 p.p.。例如：Because it was built in 1912, the station is now a historic site. → Built in 1912, the station is now a historic site.",
                  formula: "主詞主動 → V-ing ..., S + V ｜ 主詞被動 → p.p. ..., S + V（兩子句主詞須一致！）",
                  svgCaption: "副詞子句簡化為分詞構句三步驟圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="副詞子句簡化為分詞構句三步驟圖解">
  <defs>
    <marker id="jhe9-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 分詞構句：看主句主詞決定 V-ing 或 p.p.</text>
  <rect x="20" y="44" width="440" height="44" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="240" y="63" text-anchor="middle" font-size="10" fill="#475569">原句：When the tower is seen from the hill, the tower looks tiny.</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">刪連接詞 When ＋ 刪重複主詞 the tower ＋ 刪 be 動詞 is</text>
  <line x1="240" y1="88" x2="240" y2="108" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhe9-u2-m5)"/>
  <rect x="20" y="112" width="212" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="126" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">被動簡化：p.p. 開頭</text>
  <text x="126" y="152" text-anchor="middle" font-size="10" fill="#0f172a">Seen from the hill,</text>
  <text x="126" y="170" text-anchor="middle" font-size="10" fill="#5b21b6">the tower looks tiny.</text>
  <rect x="248" y="112" width="212" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="354" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">主動簡化：V-ing 開頭</text>
  <text x="354" y="152" text-anchor="middle" font-size="10" fill="#0f172a">Seeing the heavy rain,</text>
  <text x="354" y="170" text-anchor="middle" font-size="10" fill="#0369a1">we canceled the hike.</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">秒殺解題法：直接看「逗點後面主詞」是主動做還是被做！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">tower 是「被看」→ Seen；we 是「主動看見」→ Seeing</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 科普新聞高頻句型：It is said / believed that...",
                  content:
                    "英文新聞與科普文章極常用客觀被動句引述大眾觀點或研究推測，核心結構為「It is + said / believed / reported / thought + that 子句」（據說／一般認為／據報導……）。進階寫法可將 that 子句中的主詞移至句首，轉化為「S + is said / believed + to VR」（若動作早於報導時間則用 to have + p.p.）。例如：It is believed that green tea helps reduce stress. = Green tea is believed to help reduce stress.",
                  formula: "It is said/believed/reported that S + V  ⇄  S + is said/believed/reported + to V",
                  svgCaption: "報導動詞被動句雙向轉換圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="報導動詞被動句雙向轉換圖解">
  <defs>
    <marker id="jhe9-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 報導動詞被動轉換（新聞科普必讀）</text>
  <rect x="24" y="46" width="432" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">句型一：虛主詞 It 開頭</text>
  <text x="240" y="82" text-anchor="middle" font-size="10" fill="#0f172a">It is reported that this island holds over 200 bird species.</text>
  <line x1="240" y1="90" x2="240" y2="112" stroke="#0284c7" stroke-width="2" marker-end="url(#jhe9-u2-m6)"/>
  <rect x="24" y="116" width="432" height="58" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">句型二：子句主詞移至句首 + to V</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">This island is reported to hold over 200 bird species.</text>
  <g class="svg-anno">
    <rect x="24" y="188" width="432" height="54" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">常見報導動詞：say / believe / think / report / expect / know</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#78350f">高中進階：若事件發生在過去，用 to have + p.p.（is said to have lived here）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請選填正確分詞：______ (Write) in simple English, the handbook is easy for beginners to follow."
            }
          },
          confusions: [
            {
              title: "情緒分詞 V-ing 與 V-ed 暨介系詞搭配",
              subtitle: "看清修飾對象與專屬介系詞，不要全用 by",
              headers: ["情緒動詞", "令人…… (V-ing)", "感到…… (V-ed) ＋ 專屬介系詞"],
              rows: [
                ["interest", "interesting（有趣的）", "be interested in（對……有興趣）"],
                ["bore", "boring（無聊的）", "be bored with（對……感到厭煩）"],
                ["surprise", "surprising（令人驚訝的）", "be surprised at（對……感到驚訝）"],
                ["excite / worry", "exciting / worrying", "be excited about / be worried about"]
              ],
              tip: "切記：情緒分詞片語如 be interested in、be tired of、be satisfied with 屬於「形容詞狀態」，後面多接特定介系詞而非 by！"
            },
            {
              title: "真被動（be + p.p.）vs. 絕對沒有被動語態的動詞",
              subtitle: "看到中文「被發生／被出現」千萬別直譯成被動",
              headers: ["易錯動詞", "錯誤被動寫法", "正確主動寫法"],
              rows: [
                ["happen（發生）", "The accident was happened.", "The accident happened yesterday."],
                ["take place（舉行）", "The race will be taken place.", "The race will take place on Sunday."],
                ["belong to（屬於）", "This bag is belonged to me.", "This bag belongs to me."],
                ["appear（出現）", "A rainbow was appeared.", "A rainbow appeared after the rain."]
              ],
              tip: "不及物動詞沒有受詞，因此完全無法形成被動語態！遇到 happen / occur / take place / appear / disappear / belong to 一律用主動。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "The old train station in our town ______ into a public art museum last year.",
              options: [
                { label: "A", text: "turned" },
                { label: "B", text: "was turned" },
                { label: "C", text: "is turning" },
                { label: "D", text: "has turned" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "判斷語態：主詞 The old train station（老火車站）是「被改造成」美術館，須用被動語態 be + p.p.。",
                  "判斷時態：句尾有明確過去時間 last year，且主詞為單數，故選過去簡單被動 was turned。"
                ],
                conceptBasis: "過去簡單式被動語態（was/were + p.p.）。",
                optionAnalysis: {
                  A: "錯誤：turned 為過去主動式，車站無法自己主動改造別物。",
                  B: "正確：was turned 符合單數主詞、過去時間與被動語意。",
                  C: "錯誤：is turning 為現在進行主動式，時態與語態皆誤。",
                  D: "錯誤：has turned 為現在完成主動式，且不可與 last year 連用。"
                }
              }
            },
            {
              id: "jh9-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎閱讀",
              passage: {
                title: "How Recycled Plastic Bottles Become School Jerseys",
                meta: "Original Science Reading | ~175 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Every year, millions of clear plastic bottles are collected from recycling bins across Taiwan. Many students are surprised at what happens next: those empty bottles can be turned into lightweight sports jerseys! First, the bottles are washed carefully, and their caps and paper labels are removed. Next, clean bottles are chopped into tiny plastic flakes by large machines. These flakes are heated until they melt into thin threads, which are then spun into soft polyester yarn. Finally, the yarn is woven into breathable fabric and dyed in bright team colors. Compared with making brand-new plastic fabric from oil, recycled fabric uses much less energy and keeps mountains of waste out of landfills. The next time you put on a cool jersey for PE class, take a closer look at the tag—your shirt might have started its life as five bottles of green tea!"
                  }
                ]
              },
              stem: "According to the passage, what is done to the clean plastic bottles right before they are heated?",
              options: [
                { label: "A", text: "They are dyed in bright team colors." },
                { label: "B", text: "They are chopped into tiny plastic flakes." },
                { label: "C", text: "They are woven directly into breathable fabric." },
                { label: "D", text: "They are filled with green tea again." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "掃讀製程順序關鍵詞 First / Next / Finally：原文寫道「Next, clean bottles are chopped into tiny plastic flakes by large machines. These flakes are heated until they melt...」。",
                  "確認「加熱之前（right before they are heated）」的步驟即為切成塑膠碎片（chopped into tiny plastic flakes）。"
                ],
                conceptBasis: "科普流程被動語態閱讀與步驟順序定位。",
                optionAnalysis: {
                  A: "錯誤：染色（dyed）是最後織成布料之後的步驟。",
                  B: "正確：原文明確指出洗淨的瓶子會先被機器切成細小塑膠碎片，接著才加熱融化。",
                  C: "錯誤：織成布料（woven）是在抽絲紡紗之後，位於加熱之後。",
                  D: "錯誤：末句只是幽默比喻這件球衣原本可能是五個綠茶瓶，並非重新裝茶。"
                }
              }
            },
            {
              id: "jh9-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "During the fire drill, all students were made ______ the classroom in a single line without carrying their heavy bags.",
              options: [
                { label: "A", text: "leave" },
                { label: "B", text: "leaving" },
                { label: "C", text: "to leave" },
                { label: "D", text: "left" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識句型：句中動詞為使役動詞 make 的被動語態 were made。",
                  "套用規則：使役動詞 make 主動接原形 VR，但改為被動語態（be made）時，必須還原不定詞 to，故選 to leave。"
                ],
                conceptBasis: "使役動詞被動語態還原不定詞（be made to V）。",
                optionAnalysis: {
                  A: "錯誤：原形 leave 僅用於主動語態（made students leave），被動語態須還原 to。",
                  B: "錯誤：be made 後不接 V-ing 表被迫做某事。",
                  C: "正確：be made to V 為標準被動結構，意為「被要求離開教室」。",
                  D: "錯誤：left 為過去式／過去分詞，不合被動不定詞結構。"
                }
              }
            },
            {
              id: "jh9-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟閱讀",
              passage: {
                title: "Why Museums Are Banning Flash Photography",
                meta: "Original Reading | ~190 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Many visitors feel disappointed when they see 'No Flash' signs inside art museums. After all, taking photos in dim rooms can be frustrating, and people are naturally excited about sharing famous paintings with their friends online. However, museum scientists explain that camera flashes are not banned simply to annoy tourists. Over decades, thousands of bright flashes can slowly fade delicate paints, old ink, and silk fabrics. Even though one single flash causes almost invisible damage, a popular painting may be photographed ten thousand times in a single month! In addition, sudden bursts of light make the viewing experience tiring and distracting for other guests. Today, many modern museums offer free high-resolution photos on their websites so visitors can enjoy the artwork quietly with their own eyes instead of through a phone screen."
                  }
                ]
              },
              stem: "Which statement best explains why museums ban flash photography?",
              options: [
                { label: "A", text: "One single camera flash will immediately burn a hole in a painting." },
                { label: "B", text: "Repeated flashes over time fade delicate artworks and disturb other visitors." },
                { label: "C", text: "Museums want visitors to pay extra money for every photo they download." },
                { label: "D", text: "Museum scientists believe smartphones do not work properly in dim rooms." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "整合兩項原因：(1) thousands of bright flashes can slowly fade delicate paints...（長期累積的閃光會讓脆弱顏料與絲織品褪色）；(2) sudden bursts of light make the viewing experience tiring and distracting for other guests（干擾其他觀眾）。",
                  "核對選項，排除誇大（immediately burn a hole）與與文意相反（pay extra money，原文是 free）的選項。"
                ],
                conceptBasis: "情緒分詞與被動語態科普閱讀推論。",
                optionAnalysis: {
                  A: "錯誤：原文明確說單次閃光的傷害幾乎看不見（almost invisible），是長期累積才造成褪色。",
                  B: "正確：精準涵蓋保護脆弱展品與維護其他訪客觀展體驗兩大主因。",
                  C: "錯誤：原文提到官網提供免費（free）高解析度照片，並非收費。",
                  D: "錯誤：原文只說在昏暗房間拍照令人挫折，並非禁用閃光燈的理由。"
                }
              }
            },
            {
              id: "jh9-1-u2-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接題",
              passage: {
                title: "A Floating Library on the River",
                meta: "Original Reading | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Built on a wooden boat powered by solar panels, the floating library in northern Bangladesh brings books to villages that are cut off during the monsoon season. Every morning, the boat is guided along narrow rivers until it reaches a small riverbank dock. Once anchored, its side panels are lifted open to form a bright classroom for thirty students. Equipped with two thousand books and five laptops, the library lets children keep studying even when heavy floods close their regular schools for months. Local parents are deeply impressed by how eager their children are to climb aboard each week. Today, this creative design is widely regarded as a practical model for coastal communities facing climate change around the world."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the first sentence begin with 'Built on a wooden boat' instead of 'Building on a wooden boat'?",
              options: [
                { label: "A", text: "Because the floating library was passively constructed on a boat rather than building something itself." },
                { label: "B", text: "Because 'Built' is the only word in English that can start a sentence." },
                { label: "C", text: "Because the boat is currently being built by the students on the river." },
                { label: "D", text: "Because 'Built' acts as the main finite verb of the entire sentence." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "還原分詞構句：Built on a wooden boat... ← (Because it was) built on a wooden boat..., the floating library brings books...。",
                  "判斷主詞與動詞關係：主句主詞 the floating library（水上圖書館）是「被建造在木船上」，屬被動關係，故分詞構句須用過去分詞 Built。"
                ],
                conceptBasis: "[超綱延伸] 被動分詞構句（p.p. 開頭）與主詞邏輯關係判斷。",
                optionAnalysis: {
                  A: "正確：圖書館是「被建造」，與 build 呈被動關係，故以過去分詞 Built 引導分詞構句。",
                  B: "錯誤：V-ing 亦可置於句首引導主動分詞構句，端看主詞語態。",
                  C: "錯誤：圖書館已經完工並每日航行提供服務，非正在建造中。",
                  D: "錯誤：全句的主要限定動詞是 brings，Built 是分詞構句而非主要動詞。"
                }
              }
            },
            {
              id: "jh9-1-u2-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "The Mystery of Singing Sand Dunes",
                meta: "Original Science Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "In over thirty deserts around the globe, travelers have heard a low humming sound rising from giant sand dunes—so loud that it can be heard miles away. For centuries, this strange phenomenon was thought to be caused by underground spirits. Modern physicists, however, have discovered a far more fascinating explanation. When dry sand grains slide down a steep dune slope together, millions of tiny grains rub against one another at the same rhythm, turning the entire dune into a natural musical instrument. Surprisingly, not every desert can sing. The sand grains must be dry, round, and nearly identical in size; if the sand is damp or mixed with dust, the humming stops completely. Today, singing dunes are studied not only by geologists but also by acoustic engineers who hope to learn how simple natural materials produce powerful sound waves."
                  }
                ]
              },
              stem: "[超綱延伸] According to the passage, under what condition will a sand dune STOP producing its humming sound?",
              options: [
                { label: "A", text: "When the sand grains are dry and nearly identical in size." },
                { label: "B", text: "When travelers walk miles away from the desert." },
                { label: "C", text: "When the sand becomes wet or gets mixed with dust." },
                { label: "D", text: "When acoustic engineers record the sound waves." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位原文條件句：「if the sand is damp or mixed with dust, the humming stops completely.」。",
                  "同義替換辨識：damp = wet（潮濕的），故選 C。"
                ],
                conceptBasis: "科普被動語態（was thought to be / can be heard / are studied）與細節同義轉換。",
                optionAnalysis: {
                  A: "錯誤：乾燥且大小一致反而是沙丘「能唱歌」的必要條件。",
                  B: "錯誤：原文說數英里外仍聽得見，並未說旅人離開就會停止發聲。",
                  C: "正確：精準對應原文 if the sand is damp or mixed with dust, the humming stops completely。",
                  D: "錯誤：聲學工程師研究沙丘發聲原理，不會導致聲音停止。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch3",
          title: "名詞子句（that / whether / if / Wh- 間接問句）",
          subtitle: "直述語序鐵律、if「是否」vs.「如果」時態辨析與 what／同位語子句先修",
          examTags: ["名詞子句", "間接問句語序", "whether與if", "if是否與如果", "that子句", "複合關代what先修"],
          summary:
            "本單元破解九年級最常考的「名詞子句」三大類型：陳述事實的 that 子句、表「是否」的 whether / if 子句，以及 Wh- 間接問句。核心在於牢記間接問句必改為「直述語序（疑問詞 + 主詞 + 動詞）」、釐清 if 作「是否（名詞子句，可用未來式）」與「如果（條件副詞子句，現在代替未來）」的重大時態差異，並在拔尖模式先修高中必考的複合關代 what 與同位語子句。",
          seniorBridge: {
            title: "銜接高中英文核心：複合關代 what 與同位語名詞子句",
            desc: "從國中 that / whether / Wh- 名詞子句，進階銜接高中學測高頻的「What 引導主詞／受詞子句」與「抽象名詞（the fact / news / belief）+ that 同位語子句」，大幅提升長難句切分力。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握 that 名詞子句與 Wh- 間接問句的「直述語序（Wh- + S + V）」轉換規則。",
              keyPoints: [
                {
                  heading: "Wh- 間接問句核心鐵律：疑問詞 + 主詞 + 動詞（不倒裝）",
                  content:
                    "當一個疑問句被放進另一個句子中（例如接在 I don't know / Tell me / Do you know / Please ask 之後）作受詞時，稱為「間接問句（名詞子句）」。此時必須取消疑問句的倒裝語序，還原為「疑問詞 + 主詞 + 動詞」的直述語序，且原本的助動詞 do / does / did 須刪除並將時態與單複數還原到動詞上！例如：Where does he live? → I don't know where he lives.（絕不可寫 where does he live）。若疑問詞本身就是主詞（如 Who broke the cup?），語序本來就是 S + V，直接保留即可。",
                  formula: "主句 + Wh- 疑問詞 + S + V（刪 do/does/did，動詞還原時態與三單 -s）",
                  svgCaption: "直接問句改寫為間接問句語序還原圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直接問句改寫為間接問句語序還原圖解">
  <defs>
    <marker id="jhe9-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">間接問句黃金公式：Wh- + S + V（取消倒裝！）</text>
  <rect x="22" y="44" width="436" height="44" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">直接問句（倒裝語序）：Where did Mia buy the bag?</text>
  <text x="240" y="79" text-anchor="middle" font-size="10" fill="#7f1d1d">刪除助動詞 did，把「過去式」還給動詞 buy → bought</text>
  <line x1="240" y1="88" x2="240" y2="110" stroke="#0284c7" stroke-width="2" marker-end="url(#jhe9-u3-m1)"/>
  <rect x="22" y="114" width="436" height="62" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="240" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">間接問句（直述語序）：</text>
  <text x="240" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Do you know [ where + Mia + bought + the bag ]?</text>
  <g class="svg-anno">
    <rect x="22" y="190" width="436" height="52" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">特例檢核：疑問詞本身即主詞時，語序維持不變！</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#0c4a6e">Who won the game? → Tell me who won the game. / What happened?</text>
  </g>
</svg>`
                },
                {
                  heading: "that 名詞子句與「疑問詞 + to V」不定詞片語簡化",
                  content:
                    "表達陳述事實（某件事）時，用 that 引導完整子句作受詞（如 I believe (that) honesty matters.，此時 that 常可省略）或置於虛主詞 It 之後（如 It is true that she speaks three languages.）。當間接問句的主詞與主要子句主詞（或受詞）相同且含 should / can 語意時，可精簡為「疑問詞 + to VR」（如 I don't know what I should do → I don't know what to do. / Show me how to fix it.），但注意 why 後方不可接 to V。",
                  formula: "S + V + (that) + S + V ｜ 簡化：what / where / when / how / whether + to VR（禁 why to V）",
                  svgCaption: "that 子句與疑問詞 + to V 簡化對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="that子句與疑問詞加to V簡化對照圖">
  <defs>
    <linearGradient id="jhe9-u3-m2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">that 名詞子句與 Wh- + to V 簡化公式</text>
  <rect x="20" y="44" width="214" height="128" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">that 名詞子句（陳述事實）</text>
  <text x="127" y="88" text-anchor="middle" font-size="10" fill="#0f172a">1. 作受詞（that 可省）</text>
  <text x="127" y="106" text-anchor="middle" font-size="10" fill="#0369a1">He said (that) he was tired.</text>
  <text x="127" y="128" text-anchor="middle" font-size="10" fill="#0f172a">2. 虛主詞 It 開頭</text>
  <text x="127" y="146" text-anchor="middle" font-size="10" fill="#0369a1">It is clear that he tried.</text>
  <text x="127" y="164" text-anchor="middle" font-size="10" fill="#475569">（後方子句主述須完整）</text>
  <rect x="246" y="44" width="214" height="128" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Wh- + to VR（精簡片語）</text>
  <text x="353" y="88" text-anchor="middle" font-size="10" fill="#0f172a">what to buy（要買什麼）</text>
  <text x="353" y="106" text-anchor="middle" font-size="10" fill="#0f172a">where to go（要去哪裡）</text>
  <text x="353" y="124" text-anchor="middle" font-size="10" fill="#0f172a">how to use it（怎麼用）</text>
  <text x="353" y="142" text-anchor="middle" font-size="10" fill="#166534">whether to stay（是否留下）</text>
  <text x="353" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">絕不可寫 if to V / why to V</text>
  <g class="svg-anno">
    <rect x="20" y="188" width="440" height="54" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">必考辨析：what to do (do 缺受詞用 what) vs. how to do it (有 it 用 how)</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#78350f">絕不可寫 how to do（漏掉受詞）或 what to do it（多出受詞）！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請改寫為間接問句：When will the museum open? → Could you tell me ______?"
            },
            standard: {
              focus: "徹底攻克 whether / if 位置限制，以及會考第一大魔王：if「是否（名詞子句）」vs. if「如果（條件副詞子句）」的時態差異。",
              keyPoints: [
                {
                  heading: "if「是否（名詞子句）」vs. if「如果（副詞子句）」時態黃金決戰",
                  content:
                    "會考閱讀與單題最常在同一句同時考兩個 if！(1) 當 if 接在 know / ask / wonder / tell / not sure 之後，意為「是否」（引導名詞子句），此時「時間若是未來，就直接用未來式 will + V」（如 I don't know if it will rain tomorrow.）；(2) 當 if 引導條件副詞子句，意為「如果……」，則須遵守「現在簡單式代替未來式」（如 If it rains tomorrow, we will stay home.）。雙 if 合併句：I wonder if he will come tomorrow. If he comes, let me know!",
                  formula: "動詞 + if(是否) + S + will V ｜ If(如果) + S + 現在簡單式, S + will V",
                  svgCaption: "if「是否」與「如果」雙軌時態判別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="if是否與如果雙軌時態判別圖">
  <defs>
    <marker id="jhe9-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考頭號陷阱：if「是否」vs. if「如果」時態完全不同！</text>
  <rect x="20" y="46" width="214" height="128" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">名詞子句：if = 是否</text>
  <text x="127" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">位在 know / ask / wonder 後</text>
  <text x="127" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">未來時間 → 直接用 will V</text>
  <text x="127" y="136" text-anchor="middle" font-size="10" fill="#0f172a">I don't know if it</text>
  <text x="127" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">will rain tomorrow.</text>
  <rect x="246" y="46" width="214" height="128" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">副詞子句：if = 如果</text>
  <text x="353" y="90" text-anchor="middle" font-size="10" fill="#78350f">表條件假設（常有逗點隔開）</text>
  <text x="353" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">未來時間 → 現在式代未來</text>
  <text x="353" y="136" text-anchor="middle" font-size="10" fill="#0f172a">If it rains tomorrow,</text>
  <text x="353" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">we will cancel the picnic.</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="52" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">一句秒懂雙 if 考題：Ask him if he will join us. If he joins us, I'll be glad.</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#047857">前 if =「是否」（可替換成 whether，用 will）；後 if =「如果」（用現在式 joins）</text>
  </g>
</svg>`
                },
                {
                  heading: "whether 與 if 的四大禁用界線（何時只能用 whether）",
                  content:
                    "當間接問句改寫自 Yes/No 問句時，用 whether 或 if（是否）引導。當作一般動詞受詞時兩者多可互換，但遇到以下四大情境「只能用 whether，絕對禁用 if」：(1) 緊接 or not（whether or not ...，若 or not 在句尾則兩者皆可）；(2) 置於句首當主詞（Whether he agrees matters.）；(3) 置於介系詞之後（It depends on whether it rains.）；(4) 緊接不定詞 to V（whether to leave）。",
                  formula: "只能用 whether：1. whether or not ｜ 2. 句首主詞 ｜ 3. 介系詞後 ｜ 4. whether to V",
                  svgCaption: "whether 專屬四大禁區檢核圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="whether專屬四大禁區檢核圖">
  <defs>
    <marker id="jhe9-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">只能用 whether（絕對禁用 if）的四大情境</text>
  <rect x="20" y="44" width="212" height="64" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. 緊接 or not</text>
  <text x="126" y="88" text-anchor="middle" font-size="10" fill="#0f172a">whether or not he comes</text>
  <rect x="248" y="44" width="212" height="64" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">2. 句首作主詞</text>
  <text x="354" y="88" text-anchor="middle" font-size="10" fill="#0f172a">Whether we win is unclear.</text>
  <rect x="20" y="120" width="212" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. 介系詞之後</text>
  <text x="126" y="164" text-anchor="middle" font-size="10" fill="#0f172a">depends on whether it's open</text>
  <rect x="248" y="120" width="212" height="64" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">4. 緊接不定詞 to V</text>
  <text x="354" y="164" text-anchor="middle" font-size="10" fill="#0f172a">decide whether to stay</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">考場保命原則：表「是否」且不確定能否用 if 時，選 whether 幾乎百發百中！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">名詞子句當主詞時，後方主要動詞一律配單數（is / matters / depends）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請填入正確時態：I am not sure if Tina ______ (come) tomorrow. If she ______ (come), please tell me."
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文高頻名詞子句：複合關代 what（= the thing(s) that）與抽象名詞後方的同位語子句（the fact/news that...）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 複合關代 what vs. 連接詞 that 核心決戰",
                  content:
                    "高中英文最常在克漏字讓 what 與 that 正面對決！秒殺判斷法只有一步——檢查空格後方的子句「缺不缺名詞（主詞或受詞）」：(1) 若後方子句「主詞與受詞都完整」，選純連接詞 that（本身不當主受詞，僅引導事實）；(2) 若後方子句「缺少主詞或受詞」且前方沒有先行詞，選複合關代 what（= the thing(s) that，自帶先行詞＋關代）。例如：What surprised me was his calm voice.（缺主詞→What）vs. That he stayed calm surprised me.（結構完整→That）。",
                  formula: "後方缺主詞／受詞（無先行詞）→ what ｜ 後方主述完全完整 → that",
                  svgCaption: "複合關代 what 與連接詞 that 完整性判別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="複合關代what與連接詞that完整性判別圖">
  <defs>
    <marker id="jhe9-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] what vs. that：看後面子句「缺不缺成分」</text>
  <rect x="20" y="46" width="214" height="128" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">what (= the thing that)</text>
  <text x="127" y="90" text-anchor="middle" font-size="10" fill="#6b21a8">後方子句「缺主詞或受詞」</text>
  <text x="127" y="114" text-anchor="middle" font-size="10" fill="#0f172a">Tell me what [you saw ___].</text>
  <text x="127" y="132" text-anchor="middle" font-size="10" fill="#5b21b6">（saw 缺受詞）</text>
  <text x="127" y="156" text-anchor="middle" font-size="10" fill="#0f172a">What [___ matters] is effort.</text>
  <rect x="246" y="46" width="214" height="128" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">that（純名詞子句連接詞）</text>
  <text x="353" y="90" text-anchor="middle" font-size="10" fill="#0c4a6e">後方子句「結構完全完整」</text>
  <text x="353" y="114" text-anchor="middle" font-size="10" fill="#0f172a">I know that [she won it].</text>
  <text x="353" y="132" text-anchor="middle" font-size="10" fill="#0369a1">（主詞 she + 受詞 it 齊全）</text>
  <text x="353" y="156" text-anchor="middle" font-size="10" fill="#0f172a">That [he lied] upset us.</text>
  <g class="svg-anno">
    <rect x="20" y="190" width="440" height="52" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">兩者作句首主詞時，主要動詞多採單數（is / was / amazes）</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#14532d">但若 What 子句後方接複數補語（What we need are books.），動詞可用複數</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 同位語名詞子句（the news / fact / idea that...）",
                  content:
                    "在長篇新聞與閱讀測驗中，常見「抽象名詞（fact, news, rumor, belief, idea, hope, doubt）+ that + 完整子句」結構，稱為「同位語子句」，用來具體說明該抽象名詞的內容。它長得很像關係子句，但關鍵差異在於：同位語子句的 that 後方是「完整不缺主受詞的句子」，且絕不可替換為 which、通常也不可省略！例如：The news that our team won the cup spread fast.（that 後方 our team won the cup 結構完整，補充說明 news 的內容）。",
                  formula: "抽象名詞（fact / news / idea / hope）+ that + 完整子句（禁改 which！）",
                  svgCaption: "同位語子句與關係子句核心差異對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同位語子句與關係子句核心差異對照圖">
  <defs>
    <marker id="jhe9-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 同位語子句 vs. 關係子句（別再誤填 which）</text>
  <rect x="20" y="46" width="440" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">同位語子句（說明內容，後方完整，必用 that）</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#0f172a">The news [that Amy won first prize] cheered everyone up.</text>
  <rect x="20" y="120" width="440" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">關係子句（修飾名詞，後方缺受詞，可用 which / that）</text>
  <text x="240" y="162" text-anchor="middle" font-size="10" fill="#0f172a">The news [which/that Amy told us ___] cheered everyone up.</text>
  <g class="svg-anno">
    <rect x="20" y="196" width="440" height="46" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">判別口訣：在名詞與子句間放進「＝（也就是）」</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#78350f">news ＝ Amy won first prize（通順→同位語用 that）；told us 缺受詞→關係子句</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請選填 that 或 what：______ makes this night market special is ______ every stall uses reusable bowls."
            }
          },
          confusions: [
            {
              title: "間接問句語序與 Do you think 插入句陷阱",
              subtitle: "看到 Do you know 與 Do you think，疑問詞的位置完全不同",
              headers: ["句型類型", "正確例句", "常見錯誤寫法"],
              rows: [
                ["一般間接問句", "Do you know where she lives?", "Do you know where does she live?"],
                ["含 be 動詞間接問句", "Tell me what his name is.", "Tell me what is his name."],
                ["Do you think 句型", "Where do you think she lives?", "Do you think where she lives?"],
                ["疑問詞為主詞", "I wonder who broke the glass.", "I wonder who did break the glass."]
              ],
              tip: "特別注意 think / believe / guess / suppose 接疑問句時，疑問詞必須拉到全句最前面（Who do you think will win?），且後半部仍維持直述語序！"
            },
            {
              title: "if 兩大詞性與 whether 替換總表",
              subtitle: "先翻譯成「是否」還是「如果」，再決定時態與能否換 whether",
              headers: ["比較維度", "if = 是否（名詞子句）", "if = 如果（條件副詞子句）"],
              rows: [
                ["能否換成 whether", "可以（且介系詞後／句首／or not 前只能用 whether）", "絕對不行（whether 不表「如果」）"],
                ["未來時間的動詞", "正常使用未來式（will + V）", "現在簡單式代替未來式（V / V-s）"],
                ["句子位置", "多在 know / ask / wonder / tell 之後", "可放句首（加逗點）或句尾"],
                ["代表例句", "Ask him if he will join the club.", "If he joins the club, we'll have ten members."]
              ],
              tip: "遇到兩個空格同時出現的 if 題，先判斷哪一個可以換成「是否」，那個空格遇到 tomorrow 就要大膽選 will + V！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "Excuse me, could you tell me ______? I am new to this neighborhood.",
              options: [
                { label: "A", text: "where is the nearest post office" },
                { label: "B", text: "where the nearest post office is" },
                { label: "C", text: "where does the nearest post office" },
                { label: "D", text: "the nearest post office is where" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識句型：could you tell me 後方須接間接問句（名詞子句）作受詞。",
                  "檢查語序：間接問句須遵守「疑問詞 + 主詞 + 動詞」的直述語序，即 where + the nearest post office + is。"
                ],
                conceptBasis: "Wh- 間接問句直述語序規則。",
                optionAnalysis: {
                  A: "錯誤：where is... 仍保留直接問句的倒裝語序。",
                  B: "正確：完全符合「疑問詞 where + 主詞 + 動詞 is」直述語序。",
                  C: "錯誤：does 不可出現於間接問句中，且缺少實義動詞。",
                  D: "錯誤：疑問詞 where 必須置於名詞子句句首引導子句。"
                }
              }
            },
            {
              id: "jh9-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創對話閱讀",
              passage: {
                title: "Planning the Class Farewell Party",
                meta: "Original Dialogue | ~150 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Maya: Hey Ben, do you know when our teacher will announce the date of the farewell party?\nBen: Not yet. She just told us that it depends on whether the school gym is free next Friday.\nMaya: Oh, I really hope we can use the gym! By the way, have you decided what to prepare for the talent show?\nBen: Honestly, I still have no idea how to play the new guitar song smoothly. Maybe I'll team up with Kevin and do a short comedy skit instead.\nMaya: That sounds awesome! Let me know if you need anyone to help make the stage props."
                  }
                ]
              },
              stem: "Why hasn't the teacher announced the exact date of the farewell party yet?",
              options: [
                { label: "A", text: "Because Ben hasn't finished practicing his guitar song." },
                { label: "B", text: "Because she is checking whether the school gym is available next Friday." },
                { label: "C", text: "Because Maya forgot to make the stage props for the talent show." },
                { label: "D", text: "Because Kevin canceled the comedy skit at the last minute." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位對話關鍵句：Ben 回答「She just told us that it depends on whether the school gym is free next Friday.」。",
                  "同義轉換：is free = is available（可使用、有空檔），故選 B。"
                ],
                conceptBasis: "that / whether 名詞子句與對話細節理解。",
                optionAnalysis: {
                  A: "錯誤：吉他練習是 Ben 個人的才藝表演煩惱，不是老師未公布日期的原因。",
                  B: "正確：老師正在確認下週五體育館是否有空檔。",
                  C: "錯誤：Maya 是主動提議幫忙做道具，並未忘記。",
                  D: "錯誤：對話中完全沒提到 Kevin 取消短劇。"
                }
              }
            },
            {
              id: "jh9-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "We are not sure if the typhoon ______ Taiwan this weekend. If it ______, the outdoor music festival will be postponed.",
              options: [
                { label: "A", text: "hits; will hit" },
                { label: "B", text: "will hit; will hit" },
                { label: "C", text: "will hit; hits" },
                { label: "D", text: "hit; hits" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析第一格：not sure if 意為「不確定是否」，引導名詞子句，配 this weekend（未來時間）直接用未來式 will hit。",
                  "分析第二格：If it ______, 意為「如果它侵襲」，引導條件副詞子句，須以現在簡單式代替未來式，主詞單數 it 配 hits。"
                ],
                conceptBasis: "if「是否（名詞子句）」vs. if「如果（條件副詞子句）」雙軌時態。",
                optionAnalysis: {
                  A: "錯誤：前後兩格的時態規則剛好顛倒。",
                  B: "錯誤：第二格條件副詞子句不可用未來式 will hit。",
                  C: "正確：名詞子句用未來式 will hit，條件副詞子句用現在簡單式 hits。",
                  D: "錯誤：第一格 this weekend 表未來，不適用過去式 hit。"
                }
              }
            },
            {
              id: "jh9-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟雙文本",
              passage: {
                title: "Two Views on School Uniform Rules",
                meta: "Original Dual Texts | ~200 words",
                blocks: [
                  {
                    label: "Text A (Parent's Letter)",
                    body: "Many students wonder why schools still require uniforms every day. As a parent, I believe that uniforms save families both time and money. Mornings are much calmer when teenagers do not have to decide what to wear before catching the bus. More importantly, uniforms reduce pressure on students who cannot afford expensive brand-name clothes."
                  },
                  {
                    label: "Text B (Student Council Proposal)",
                    body: "We understand why many parents support uniforms, and we are not asking to ban them completely. However, we want the school to consider whether students can wear casual clothes on Fridays. Allowing one free-dress day each week gives teenagers a healthy way to express their personality while keeping regular school days simple and equal."
                  }
                ]
              },
              stem: "What do Text A and Text B agree on?",
              options: [
                { label: "A", text: "School uniforms should be banned five days a week immediately." },
                { label: "B", text: "Uniforms bring certain practical benefits during regular school days." },
                { label: "C", text: "Students should buy expensive brand-name clothes for Friday." },
                { label: "D", text: "Parents never care about whether students feel comfortable at school." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "提取 Text A 立場：制服省時省錢並減少攀比壓力。",
                  "提取 Text B 立場：「We understand why many parents support uniforms, and we are not asking to ban them completely... while keeping regular school days simple and equal.」可見學生會同樣肯定平日穿制服的簡便與平等優點，僅建議週五便服日。"
                ],
                conceptBasis: "名詞子句閱讀與雙文本共識推論。",
                optionAnalysis: {
                  A: "錯誤：兩者皆未主張全面廢除制服（Text B 明確說 not asking to ban them completely）。",
                  B: "正確：雙方都認同制服在平日能帶來簡便與減少差異等實際好處。",
                  C: "錯誤：兩文皆未鼓勵購買名牌，Text A 甚至反對名牌壓力。",
                  D: "錯誤：屬無根據推論，兩文均未如此批評家長。"
                }
              }
            },
            {
              id: "jh9-1-u3-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接題",
              passage: {
                title: "The Science Behind 'Aha!' Moments",
                meta: "Original Reading | ~190 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Have you ever struggled with a tough math puzzle for an hour, given up, and suddenly figured out the answer while taking a shower? Psychologists call this sudden flash of understanding an 'insight moment.' What surprises most students is that the brain does not actually stop working when we step away from our desk. Instead, the mind quietly rearranges stored clues in the background until a hidden pattern clicks into place. The belief that staring harder at a textbook always produces faster answers is often wrong. Research shows that taking a short walk or switching to a simple physical chore allows fresh mental connections to form. Next time you get stuck on a problem, remember that stepping back for ten minutes might be exactly what your brain needs."
                  }
                ]
              },
              stem: "[超綱延伸] In the sentence 'The belief that staring harder at a textbook always produces faster answers is often wrong,' what is the grammatical role of the 'that' clause?",
              options: [
                { label: "A", text: "It explains the exact content of 'The belief' as an appositive noun clause." },
                { label: "B", text: "It acts as a conditional adverb clause meaning 'if you stare harder.'" },
                { label: "C", text: "It is a relative clause where 'that' can freely be replaced by 'which.'" },
                { label: "D", text: "It functions as the main verb of the whole sentence." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢查 that 後方子句：「staring harder at a textbook（主詞）always produces（動詞）faster answers（受詞）」，主述完全完整，不缺主受詞。",
                  "判斷功能：此為接在抽象名詞 The belief 後的「同位語名詞子句」，用來具體解釋該信念的內容，且不可替換為 which。"
                ],
                conceptBasis: "[超綱延伸] 同位語名詞子句（the belief that...）與關係子句辨析。",
                optionAnalysis: {
                  A: "正確：完整子句補充說明抽象名詞 The belief 的具體內容，屬同位語名詞子句。",
                  B: "錯誤：that 不具「如果」的條件副詞功能。",
                  C: "錯誤：因為後方子句不缺受詞，此處並非關係子句，絕不可將 that 換成 which。",
                  D: "錯誤：全句主要動詞為句尾的 is。"
                }
              }
            },
            {
              id: "jh9-1-u3-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "What Makes a Bridge Strong Without Glue?",
                meta: "Original Science Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Five hundred years ago, Leonardo da Vinci sketched a portable wooden bridge that required no nails, no ropes, and no glue. What fascinated engineers about his design was how simple the assembly looked: short wooden beams were layered over and under one another in a repeating pattern. Gravity and friction did all the work—the heavier the load pressing down from above, the tighter the beams locked together! Today, middle school science teachers often challenge students to rebuild da Vinci's bridge using nothing more than ice-cream sticks. Students quickly discover that patience matters just as much as balance, because one shaky hand can send the whole frame flying apart. Yet once the final stick slides into place, the tiny bridge can hold a stack of heavy dictionaries, proving that clever geometry can beat brute force."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the author say 'clever geometry can beat brute force' at the end of the passage?",
              options: [
                { label: "A", text: "Because students must use nails and strong glue to hold dictionaries." },
                { label: "B", text: "Because smart interlocking shapes allow thin sticks to support heavy weight without fasteners." },
                { label: "C", text: "Because Leonardo da Vinci invented ice-cream sticks five hundred years ago." },
                { label: "D", text: "Because heavy dictionaries are always stronger than wooden bridges." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "連結前文證據：達文西橋不用釘子、繩子或膠水，僅靠木條交錯排列（repeating pattern）、重力與摩擦力互相咬合，連冰棒棍都能撐起一疊厚字典。",
                  "推論句意：clever geometry 指精巧的交錯幾何結構，beat brute force 指勝過單純靠蠻力或大量金屬固定件。"
                ],
                conceptBasis: "what 名詞子句與科普長文核心隱喻推論。",
                optionAnalysis: {
                  A: "錯誤：與原文相反，此橋完全不用釘子與膠水（no nails, no ropes, and no glue）。",
                  B: "正確：精準點出藉由巧妙幾何交錯結構，細小木棒無須扣件即可承重。",
                  C: "錯誤：冰棒棍是現代老師用來重現實驗的教具，非達文西所發明。",
                  D: "錯誤：字典只是測試橋樑承重力的重物，文意並非比較誰更強壯。"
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
      bookTitle: "國中英文九下：關係子句、附加問句與會考長文總複習",
      units: [
        /* ==================== Unit 4: jh9-2-u1 (Ch4) ==================== */
        {
          id: "jh9-2-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch4",
          title: "形容詞子句（關代 who / which / that / whose）與介系詞片語後位修飾",
          subtitle: "主格受格關代與省略規則、限定用 that、介系詞片語修飾與非限定關代先修",
          examTags: ["關係代名詞", "主格與受格關代", "限定用that", "所有格whose", "介系詞片語修飾", "非限定關代先修"],
          summary:
            "形容詞子句（關係子句）與介系詞片語後位修飾是會考九年級閱讀長難句的靈魂！本單元系統拆解先行詞與關代（who / which / that / whose）的對應、主格關代後的動詞單複數一致、受格關代可省略原則、必用 that 的五大情境，並將「the girl in red / the boy with glasses」等後位修飾與關係子句並排對照，最後於拔尖模式銜接高中非限定關係子句（, which）與「介系詞 + whom/which」。",
          seniorBridge: {
            title: "銜接高中英文核心：非限定關係子句（, which）與關係副詞",
            desc: "將國中限定關係子句（who / which / that / whose）進階延伸至高中必考的「逗點非限定補述（, which 指代整句）」、「介系詞 + whom/which」與關係副詞 where / when，無縫閱讀學測長難句。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握先行詞與關代 who / which / that 的配對、主格關代動詞單複數，以及介系詞片語後位修飾。",
              keyPoints: [
                {
                  heading: "關係代名詞基本配對（who / which / that）與主格動詞一致",
                  content:
                    "英文中想用一整句話來修飾前面的名詞（稱為「先行詞」），會將修飾句放在名詞「後面」，並用關係代名詞連接：先行詞是「人」用 who / that；先行詞是「事物／動物」用 which / that。當關代在子句中當「主詞（主格關代）」時，後面緊接動詞，且該動詞的單複數必須「完全跟隨先行詞」決定！例如：I know a girl who speaks Japanese.（a girl 單數 → speaks）vs. I know two girls who speak Japanese.（two girls 複數 → speak）。",
                  formula: "人(先行詞) + who / that + V ｜ 物(先行詞) + which / that + V（動詞單複數看先行詞！）",
                  svgCaption: "關係代名詞先行詞配對與主格動詞一致圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="關係代名詞先行詞配對與主格動詞一致圖">
  <defs>
    <marker id="jhe9-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">關係子句核心結構：先行詞決定「關代」與「動詞單複數」</text>
  <rect x="20" y="46" width="116" height="44" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="78" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">先行詞 (人)</text>
  <text x="78" y="82" text-anchor="middle" font-size="10" fill="#1e3a8a">The student</text>
  <line x1="136" y1="68" x2="162" y2="68" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe9-u4-m1)"/>
  <rect x="166" y="46" width="90" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="211" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">who / that</text>
  <text x="211" y="82" text-anchor="middle" font-size="10" fill="#78350f">主格關代</text>
  <line x1="256" y1="68" x2="282" y2="68" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe9-u4-m1)"/>
  <rect x="286" y="46" width="174" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="373" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">sits next to me</text>
  <text x="373" y="82" text-anchor="middle" font-size="10" fill="#14532d">單數動詞 (對齊 student)</text>
  <rect x="20" y="106" width="116" height="44" rx="7" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="78" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">先行詞 (物)</text>
  <text x="78" y="142" text-anchor="middle" font-size="10" fill="#6b21a8">The books</text>
  <line x1="136" y1="128" x2="162" y2="128" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe9-u4-m1)"/>
  <rect x="166" y="106" width="90" height="44" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="211" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">which / that</text>
  <text x="211" y="142" text-anchor="middle" font-size="10" fill="#78350f">主格關代</text>
  <line x1="256" y1="128" x2="282" y2="128" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe9-u4-m1)"/>
  <rect x="286" y="106" width="174" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="373" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">are on the desk</text>
  <text x="373" y="142" text-anchor="middle" font-size="10" fill="#14532d">複數動詞 (對齊 books)</text>
  <g class="svg-anno">
    <rect x="20" y="168" width="440" height="74" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">長句雙動詞對齊：The boy [who wears glasses] IS my brother.</text>
    <text x="240" y="210" text-anchor="middle" font-size="10" fill="#78350f">先把 [關係子句] 括號起來！wears 屬於子句；IS 才是全句主要動詞</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#991b1b">主格關代（後方直接接動詞）絕對不可單獨省略！</text>
  </g>
</svg>`
                },
                {
                  heading: "介系詞片語後位修飾（in / with / on / near）精準辨析",
                  content:
                    "除了關係子句，英文極常用「介系詞片語」放在名詞後面修飾人或物，這是會考圖片配對題與閱讀細節題的核心語法：(1) in + 衣服／顏色（穿著……：the girl in a blue dress / in red）；(2) with + 身體特徵／配飾／攜帶物（有著／戴著……：the man with long hair / with glasses / with a big bag）；(3) on / at / in / under / near + 地點（在某處的……：the cat under the bench）。解題時同樣記得把介系詞片語括號起來，主詞單複數看最前面的核心名詞！",
                  formula: "穿著顏色衣物 → in + 衣物/顏色 ｜ 身體特徵／眼鏡／提包 → with + 特徵 ｜ 位置 → on/in/at/near + 地點",
                  svgCaption: "介系詞片語後位修飾與穿著特徵分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="介系詞片語後位修飾與穿著特徵分類圖">
  <defs>
    <linearGradient id="jhe9-u4-m2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#fef3c7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">名詞後位修飾：介系詞片語三大家族</text>
  <rect x="20" y="46" width="138" height="122" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="89" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">in（穿著／顏色）</text>
  <text x="89" y="92" text-anchor="middle" font-size="10" fill="#0f172a">the woman in white</text>
  <text x="89" y="112" text-anchor="middle" font-size="10" fill="#0f172a">the boy in a cap</text>
  <text x="89" y="132" text-anchor="middle" font-size="10" fill="#0f172a">a man in jeans</text>
  <text x="89" y="156" text-anchor="middle" font-size="10" fill="#1d4ed8">= who is wearing...</text>
  <rect x="171" y="46" width="138" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">with（特徵／配件）</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#0f172a">the girl with glasses</text>
  <text x="240" y="112" text-anchor="middle" font-size="10" fill="#0f172a">a dog with big ears</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#0f172a">the man with a map</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#166534">= who has / carries...</text>
  <rect x="322" y="46" width="138" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="391" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">地點介詞（位置）</text>
  <text x="391" y="92" text-anchor="middle" font-size="10" fill="#0f172a">the shop on the corner</text>
  <text x="391" y="112" text-anchor="middle" font-size="10" fill="#0f172a">the boy by the door</text>
  <text x="391" y="132" text-anchor="middle" font-size="10" fill="#0f172a">the book in my bag</text>
  <text x="391" y="156" text-anchor="middle" font-size="10" fill="#92400e">= which is at/on...</text>
  <g class="svg-anno">
    <rect x="20" y="184" width="440" height="58" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">主詞單複數陷阱：The girl (with two big dogs) IS my neighbor.</text>
    <text x="240" y="224" text-anchor="middle" font-size="10" fill="#7f1d1d">括號去除 (with two big dogs) 後，真主詞是單數 The girl，不可受 dogs 干擾選 are！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請填入正確動詞單複數：The girl with two backpacks ______ (stand) at the bus stop, and the boys who ______ (wear) green jackets are her classmates."
            },
            standard: {
              focus: "精通受格關代省略原則、所有格關代 whose，以及「只能用 that（禁用 who/which）」的五大會考必考條件。",
              keyPoints: [
                {
                  heading: "受格關代可省略原則與所有格關代 whose",
                  content:
                    "當關係代名詞在子句中擔任「受詞」（判斷訣竅：關代後面已經有「另一個主詞 + 及物動詞」，如 the song (which/that) she sang ___），此受格關代可以省略！形成「名詞 + 主詞 + 動詞」的緊密連接（如 The cake Mom baked is delicious.）。另外，當先行詞與後方名詞具「所屬關係（……的）」時，不論先行詞是人或物，一律用所有格關代「whose + 名詞」（如 The boy whose bike was stolen called the police.）。",
                  formula: "受格省略：先行詞 + (who/which/that) + S + Vt ｜ 所有格：先行詞(人/物) + whose + N + V",
                  svgCaption: "主格不可省 vs. 受格可省略與 whose 結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="主格不可省與受格可省略與whose結構圖">
  <defs>
    <marker id="jhe9-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">受格關代省略條件與所有格 whose 辨識</text>
  <rect x="20" y="44" width="214" height="122" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="127" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">受格關代（後方有 S+V → 可省）</text>
  <text x="127" y="90" text-anchor="middle" font-size="10" fill="#0f172a">The movie (which) we saw</text>
  <text x="127" y="108" text-anchor="middle" font-size="10" fill="#0f172a">last night was touching.</text>
  <text x="127" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">注意：子句尾不可多寫 it！</text>
  <text x="127" y="150" text-anchor="middle" font-size="10" fill="#475569">(禁寫 we saw it last night)</text>
  <rect x="246" y="44" width="214" height="122" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="353" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">所有格 whose（人／物皆可用）</text>
  <text x="353" y="90" text-anchor="middle" font-size="10" fill="#0f172a">I met a writer whose books</text>
  <text x="353" y="108" text-anchor="middle" font-size="10" fill="#0f172a">are read worldwide.</text>
  <text x="353" y="132" text-anchor="middle" font-size="10" fill="#5b21b6">a house whose roof is red</text>
  <text x="353" y="150" text-anchor="middle" font-size="10" fill="#475569">(whose 後必緊接名詞！)</text>
  <g class="svg-anno">
    <rect x="20" y="182" width="440" height="60" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">閱讀拆句心法：看到「名詞 1 + 名詞 2 + 動詞」連在一起？</text>
    <text x="240" y="222" text-anchor="middle" font-size="10" fill="#0c4a6e">中間必省略了受格關代！例：The letter [ (that) Amy wrote ] arrived today.</text>
  </g>
</svg>`
                },
                {
                  heading: "限定只能用 that（禁用 who / which）的五大必考情境",
                  content:
                    "雖然一般情況下 that 可與 who / which 互換，但在以下五大會考常見情境中，關代「只能用 that」：(1) 先行詞同時包含「人與物／動物」（如 the boy and his dog that...）；(2) 先行詞前有「最高級」（the best / the tallest... that）；(3) 先行詞前有序數或唯一限定詞（the first / the only / the very / the same... that）；(4) 先行詞為 all / everything / nothing / anything 等不定代名詞；(5) 疑問句開頭已出現 Who 或 Which，為避免重複改用 that（Who is the man that...）。",
                  formula: "必用 that：1. 人+物 ｜ 2. 最高級 ｜ 3. the first/only/same ｜ 4. all/everything/nothing ｜ 5. Who/Which 問句",
                  svgCaption: "關係代名詞限定使用 that 五大口訣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="關係代名詞限定使用that五大口訣圖">
  <defs>
    <marker id="jhe9-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">關係代名詞「必用 that」五大黃金條件</text>
  <rect x="20" y="44" width="138" height="62" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="89" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1. 人 ＋ 物/動物</text>
  <text x="89" y="84" text-anchor="middle" font-size="10" fill="#78350f">the girl and her cat</text>
  <text x="89" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">that walked by</text>
  <rect x="171" y="44" width="138" height="62" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. 最高級修飾</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#78350f">the best book</text>
  <text x="240" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">that I've ever read</text>
  <rect x="322" y="44" width="138" height="62" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="391" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. 序數 / only / same</text>
  <text x="391" y="84" text-anchor="middle" font-size="10" fill="#78350f">the only person</text>
  <text x="391" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">that knows the truth</text>
  <rect x="64" y="118" width="166" height="58" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="147" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">4. all / nothing / everything</text>
  <text x="147" y="158" text-anchor="middle" font-size="10" fill="#0c4a6e">All that glitters is not gold.</text>
  <rect x="250" y="118" width="166" height="58" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="333" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">5. Who / Which 開頭問句</text>
  <text x="333" y="158" text-anchor="middle" font-size="10" fill="#0c4a6e">Who is the boy that called?</text>
  <g class="svg-anno">
    <rect x="20" y="192" width="440" height="50" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">反之「絕對禁用 that」的兩大紅線（高中必考）：</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#7f1d1d">1. 逗點後面（非限定：, who / , which） ｜ 2. 介系詞緊接其後（in which / with whom）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請判斷空格應填 who / which / that / whose：Look at the farmer and his horse ______ are resting under the tree."
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文兩大關係子句進階考點：逗點「非限定關係子句（, which 指代整句）」與「介系詞 + whom/which」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 非限定關係子句（, who / , which）與補述整句",
                  content:
                    "當先行詞本身已經是獨一無二的專有名詞（如 Taipei 101, my mother, Sun Moon Lake）時，後方的關係子句只是「額外補充說明」，須用逗點隔開，稱為「非限定關係子句」。規則鐵律：逗點後「絕對不可用 that」，且「不可省略關代」！高中更常考「, which」指代「前面整個主句的事實」，此時後方動詞一律用單數（如 He won the scholarship, which made his parents proud.＝這件事讓父母很驕傲）。",
                  formula: "專有名詞 + , who / , which + V（禁 that、禁省略） ｜ 整句事實 + , which + 單數 V",
                  svgCaption: "非限定關係子句逗點補述與指代整句圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非限定關係子句逗點補述與指代整句圖解">
  <defs>
    <marker id="jhe9-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 非限定關係子句：逗點後絕不用 that！</text>
  <rect x="20" y="46" width="440" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">類型一：補述專有名詞／唯一對象</text>
  <text x="240" y="88" text-anchor="middle" font-size="10" fill="#0f172a">Tainan, which is famous for its street food, attracts millions.</text>
  <rect x="20" y="116" width="440" height="66" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">類型二：, which 指代前面「整個子句」（後方動詞必單數！）</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#0f172a">The bus broke down on the bridge, which delayed everyone.</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#6b21a8">(, which ＝ 公車在橋上拋錨「這件事」，絕不可換成 that)</text>
  <g class="svg-anno">
    <rect x="20" y="196" width="440" height="46" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">語意對比：I have a sister who lives in Rome.（不只一個姊妹）</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#78350f">I have a sister, who lives in Rome.（只有一個姊妹，順便補充她住羅馬）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 「介系詞 + whom / which」與關係副詞 where / when",
                  content:
                    "當關係子句動詞搭配介系詞（如 live in, talk to, depend on）時，正式英文常將介系詞搬到關代前面，形成「介系詞 + whom（指人）/ which（指物）」。此時「絕對不可用 that，也不可用 who，且不可省略」！更進一步，當「介系詞 + which」表地點（in/at/on which）時可合體為關係副詞 where；表時間（in/on/at which）時可合體為 when。例：the town in which I grew up = the town where I grew up。",
                  formula: "介系詞 + whom(人) / which(物)（禁 that / who） ｜ in/on/at which ＝ where(地點) / when(時間)",
                  svgCaption: "介系詞提前與關係副詞 where / when 轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="介系詞提前與關係副詞where與when轉換圖">
  <defs>
    <marker id="jhe9-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 介系詞提前（Prep + whom/which）→ where / when</text>
  <rect x="24" y="46" width="432" height="40" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="240" y="70" text-anchor="middle" font-size="11" fill="#334155">1. 一般口語：the cafe (which/that) we met AT</text>
  <line x1="240" y1="86" x2="240" y2="104" stroke="#16a34a" stroke-width="1.8" marker-end="url(#jhe9-u4-m6)"/>
  <rect x="24" y="108" width="432" height="40" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">2. 介系詞提前：the cafe AT WHICH we met (禁 at that!)</text>
  <line x1="240" y1="148" x2="240" y2="166" stroke="#16a34a" stroke-width="1.8" marker-end="url(#jhe9-u4-m6)"/>
  <rect x="24" y="170" width="432" height="40" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. 關係副詞合體：the cafe WHERE we met (後方完整無 at)</text>
  <g class="svg-anno">
    <rect x="24" y="218" width="432" height="28" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">小心！若子句缺受詞（the cafe ___ we visited），仍須用 which/that，不可用 where！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請選填 which 或 where：(1) This is the library ______ we borrowed the atlas. (2) This is the library ______ we visited yesterday."
            }
          },
          confusions: [
            {
              title: "主格關代 vs. 受格關代省略與冗詞陷阱",
              subtitle: "不要在關係子句尾多寫一個 it / him / them",
              headers: ["檢核項目", "主格關係代名詞", "受格關係代名詞"],
              rows: [
                ["後方緊接成分", "直接接動詞（who sits / which costs）", "接「主詞 + 動詞」（who I met / which he bought）"],
                ["能否省略", "絕對不可省略（除非連 be 動詞一起化簡）", "在限定關係子句中可以省略"],
                ["常見致命錯句", "The boy sits there is Tim.（缺 who）", "The pen which I lost it was blue.（多出 it）"],
                ["正確寫法", "The boy who sits there is Tim.", "The pen (which) I lost was blue."]
              ],
              tip: "中式英文最愛寫「the book which I bought it yesterday」——既然 which 已經代表 book 當 bought 的受詞，後面絕對不可再重複寫 it！"
            },
            {
              title: "in / with 後位修飾與關係子句轉換",
              subtitle: "看清「穿衣物顏色」用 in、「身體特徵或攜帶物」用 with",
              headers: ["修飾語意", "介系詞片語後位修飾", "等價關係子句寫法"],
              rows: [
                ["穿著衣服／顏色", "the lady in a yellow coat / in black", "the lady who is wearing a yellow coat"],
                ["配戴眼鏡／特徵", "the student with glasses / with curly hair", "the student who wears glasses / has curly hair"],
                ["手提／攜帶物品", "the traveler with a red suitcase", "the traveler who is carrying a red suitcase"],
                ["所在空間位置", "the bakery across from the park", "the bakery which is across from the park"]
              ],
              tip: "會考聽力與閱讀圖片題常混用 in 與 with：記得「衣服套在身上（人在衣服裡面）」用 in，「眼鏡、長髮、雨傘、寵物帶在身邊」用 with！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "The volunteers ______ clean the beach every Saturday morning come from three local junior high schools.",
              options: [
                { label: "A", text: "which" },
                { label: "B", text: "who" },
                { label: "C", text: "whose" },
                { label: "D", text: "whom" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "確認先行詞：空格前的 The volunteers（志工們）為「人」。",
                  "確認空格成分：後方直接接動詞 clean，空格缺少主詞，故須選指人的主格關代 who（或 that）。"
                ],
                conceptBasis: "主格關係代名詞（who 指人作主詞）。",
                optionAnalysis: {
                  A: "錯誤：which 僅用於指稱事物或動物，不可指人。",
                  B: "正確：who 可指人並在關係子句中作主詞，接複數動詞 clean。",
                  C: "錯誤：whose 為所有格，後方必須緊接名詞而非動詞。",
                  D: "錯誤：whom 為受格，不可作關係子句的主詞。"
                }
              }
            },
            {
              id: "jh9-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創情境閱讀",
              passage: {
                title: "Lost & Found Notice at Maple Library",
                meta: "Original Notice | ~135 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Attention, students! After yesterday's reading club meeting, a canvas backpack was left near the second-floor window. The backpack has a green frog keychain that hangs from the front zipper. Inside, our librarian found a blue pencil case, a water bottle with soccer stickers on it, and a notebook whose cover shows a hand-drawn map of Taipei MRT stations. Please note that the umbrella which was found by the front door belongs to Ms. Chen and has already been returned. If the backpack belongs to you, please come to the service desk in the main lobby before 5:00 p.m. and tell the staff what color the zipper inside the pencil case is."
                  }
                ]
              },
              stem: "Which item is inside the lost canvas backpack?",
              options: [
                { label: "A", text: "An umbrella that belongs to Ms. Chen." },
                { label: "B", text: "A notebook with a hand-drawn MRT map on its cover." },
                { label: "C", text: "A red pencil case with basketball stickers." },
                { label: "D", text: "A frog toy that was left at the main lobby desk." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "掃讀背包內物品清單（Inside, our librarian found...）：藍色鉛筆盒、貼有足球貼紙的水壺，以及封面畫有台北捷運手繪地圖的筆記本（a notebook whose cover shows a hand-drawn map of Taipei MRT stations）。",
                  "逐項核對排除干擾資訊（雨傘是陳老師的且不在背包內）。"
                ],
                conceptBasis: "關係子句（that / whose / which）與介系詞片語細節定位。",
                optionAnalysis: {
                  A: "錯誤：雨傘是在大門旁找到的，屬於陳老師且已領回。",
                  B: "正確：精準對應原文 a notebook whose cover shows a hand-drawn map of Taipei MRT stations。",
                  C: "錯誤：鉛筆盒是藍色的，且貼紙是足球貼紙貼在水壺上。",
                  D: "錯誤：青蛙鑰匙圈掛在背包前拉鍊上，並非留在服務台的玩具。"
                }
              }
            },
            {
              id: "jh9-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "The bakery ______ freshly baked pineapple cakes smells wonderful, and the woman ______ the green apron is the owner.",
              options: [
                { label: "A", text: "with; in" },
                { label: "B", text: "in; with" },
                { label: "C", text: "which; who" },
                { label: "D", text: "whose; on" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分析第一格：The bakery ______ freshly baked pineapple cakes（有著現烤鳳梨酥的麵包店），後方為名詞片語而非動詞，用表「擁有、附帶」的介系詞 with。",
                  "分析第二格：the woman ______ the green apron（穿著綠色圍裙的女士），表「穿著衣物／圍裙」用介系詞 in。"
                ],
                conceptBasis: "介系詞片語後位修飾（with 表擁有特徵；in 表穿著衣物）。",
                optionAnalysis: {
                  A: "正確：with 表示麵包店內「有」鳳梨酥，in 表示「穿著」綠色圍裙。",
                  B: "錯誤：in 與 with 語意對調，麵包店不可用 in 接鳳梨酥。",
                  C: "錯誤：which / who 後方須接動詞或子句，但兩格後方皆僅為名詞片語。",
                  D: "錯誤：whose 後接名詞須構成完整子句，且穿著圍裙不用 on。"
                }
              }
            },
            {
              id: "jh9-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟閱讀",
              passage: {
                title: "The Repair Cafe That Brings Broken Things Back to Life",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Every second Sunday afternoon, a small community center in Taichung turns into a lively Repair Cafe. Instead of throwing away a toaster that stops heating or a jacket whose zipper is stuck, residents bring their broken items to volunteers who know how to fix them. The repairers are retired electricians, seamstresses, and even high school students who love taking machines apart. There is only one rule that everyone must follow: you cannot just drop off your broken fan and leave. Visitors sit right beside the volunteers, watch how each part works, and learn basic repair skills for themselves. The service is completely free, though many people leave a small donation to buy spare screws and glue. Over the past three years, the volunteers have saved more than six hundred household items from ending up in garbage trucks. As one visitor said, 'The best thing that I took home today wasn't my working lamp—it was the confidence to fix things myself.'"
                  }
                ]
              },
              stem: "What is the ONE rule that visitors must follow at the Repair Cafe?",
              options: [
                { label: "A", text: "They must pay a fixed fee before any volunteer looks at their item." },
                { label: "B", text: "They have to stay beside the volunteers and learn how to fix the item." },
                { label: "C", text: "They are only allowed to bring broken kitchen toasters and lamps." },
                { label: "D", text: "They must donate spare screws and glue every second Sunday." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位關鍵句：「There is only one rule that everyone must follow: you cannot just drop off your broken fan and leave. Visitors sit right beside the volunteers, watch how each part works, and learn basic repair skills...」。",
                  "核對選項，排除強制收費、限修電器與強制捐零件等錯誤敘述。"
                ],
                conceptBasis: "限定用 that 關係子句（the only rule that / the best thing that）與細節理解。",
                optionAnalysis: {
                  A: "錯誤：原文說服務完全免費（completely free），捐款是自願的。",
                  B: "正確：訪客不可放下物品就走，必須坐在一旁觀察並學習基礎維修技巧。",
                  C: "錯誤：原文也提到拉鍊卡住的外套（jacket）和電風扇（fan），不限烤麵包機與檯燈。",
                  D: "錯誤：捐款是自由樂捐，並非強制規定。"
                }
              }
            },
            {
              id: "jh9-2-u1-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接題",
              passage: {
                title: "A Street Musician Who Changed Commuters' Mornings",
                meta: "Original Reading | ~190 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Every weekday at 7:45 a.m., a retired cellist named Mr. Ho plays soft classical melodies outside Exit 3 of the subway station, which has turned a rushed corner into the calmest spot in the district. Unlike performers who collect tips in open cases, Mr. Ho keeps his cello case closed. He explains that playing for thirty minutes each morning keeps his fingers nimble and reminds busy commuters to breathe. Last winter, when a cold wave hit the city, a group of regular listeners brought him a thermos of hot ginger tea and a knitted scarf. The warm friendship that grew between the musician and strangers proved that even a brief daily routine can build a real sense of community."
                  }
                ]
              },
              stem: "[超綱延伸] In the first sentence, what does ', which' refer to?",
              options: [
                { label: "A", text: "Only Exit 3 of the subway station." },
                { label: "B", text: "The fact that Mr. Ho plays soft classical melodies outside the exit every weekday." },
                { label: "C", text: "The retired cellist Mr. Ho himself." },
                { label: "D", text: "The commuters who rush past the corner." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視非限定關係子句：「...a retired cellist named Mr. Ho plays soft classical melodies outside Exit 3 of the subway station, which has turned a rushed corner into the calmest spot...」。",
                  "判斷指代對象：讓倉促街角變得平靜的，不是三號出口本身，而是「何先生每天早上在出口演奏輕柔古典樂這整件事」，故 , which 指代前面整個主句且配單數動詞 has turned。"
                ],
                conceptBasis: "[超綱延伸] 非限定關係子句（, which 指代整個子句事實）。",
                optionAnalysis: {
                  A: "錯誤：單純的捷運出口本身不會把街角變平靜，是演奏音樂的行為。",
                  B: "正確：, which 補述前面整件事實，並以單數動詞 has turned 呼應。",
                  C: "錯誤：若指代何先生本人（人），關代須用 , who 而非 , which。",
                  D: "錯誤：通勤者是人且為複數，既不可用 which 也不合單數動詞 has turned。"
                }
              }
            },
            {
              id: "jh9-2-u1-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "The Island Village Where Bicycles Rule",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Off the eastern coast sits a tiny fishing island where private cars have been banned since 1998. Instead of noisy highways, narrow stone lanes wind past whitewashed cottages and small harbors in which colorful wooden boats bob gently on the tide. Visitors who arrive by ferry immediately rent bicycles or walk, discovering that the entire island can be crossed in twenty-five minutes. At first, several shopkeepers worried that banning cars would drive tourists away. To their surprise, the quiet, smoke-free air became the very reason that families from big cities began booking weekend stays. Today, local students ride to school safely without traffic lights, and elderly neighbors chat freely in the middle of the road—a peaceful scene that feels miles away from modern rush-hour stress."
                  }
                ]
              },
              stem: "[超綱延伸] Which phrase could grammatically replace 'in which' in 'small harbors in which colorful wooden boats bob gently'?",
              options: [
                { label: "A", text: "where" },
                { label: "B", text: "which" },
                { label: "C", text: "that" },
                { label: "D", text: "whose" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "拆解結構：in which colorful wooden boats bob gently（在港口裡面，彩色木船輕輕晃動），先行詞 small harbors 為地點，且後方子句主述完整（boats bob，不及物動詞無受詞）。",
                  "套用轉換公式：in which（表地點介系詞＋關代）可直接等價替換為關係副詞 where。"
                ],
                conceptBasis: "[超綱延伸] 「介系詞 + which」與關係副詞 where 的等價轉換。",
                optionAnalysis: {
                  A: "正確：where ＝ in which，可直接引導完整地點描述子句。",
                  B: "錯誤：若只留 which 而刪去 in，後方 bob 為不及物動詞，句子缺少地點介系詞，文法錯誤。",
                  C: "錯誤：同理，單獨用 that 無法取代「介系詞 in + which」的地點副詞功能。",
                  D: "錯誤：whose 表所有格，後方須緊接無冠詞名詞且與 harbors 具所屬關係，語意結構不合。"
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
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch5",
          title: "對等連接詞（both/either/neither/not only）、倒裝附和與附加問句",
          subtitle: "就近原則、so / neither 倒裝附和、否定字附加問句與分裂強調句／否定倒裝先修",
          examTags: ["對等連接詞", "就近原則", "so與neither倒裝", "附加問句", "否定副詞陷阱", "分裂強調句先修"],
          summary:
            "本單元匯整九下段考與會考最高頻的三大句法機關：(1) 成對對等連接詞（both...and 永遠複數；either...or / neither...nor / not only...but also 動詞採就近原則）；(2) 附和句（肯定用 too / so + 助動詞 + S；否定用 either / neither + 助動詞 + S）；(3) 附加問句（前肯後否、前否後肯，以及 never / seldom / little / few 視為否定的高頻陷阱）。拔尖模式更先修高中必考的「It is...that 分裂強調句」與「否定副詞置句首倒裝」。",
          seniorBridge: {
            title: "銜接高中英文核心：It is...that 分裂強調句與否定副詞倒裝",
            desc: "從國中 not only...but also 與 so/neither 倒裝附和，順暢進階至高中學測作文與閱讀必考的「Not only does... 句首否定倒裝」與「It is ... that ... 分裂強調句」。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練四大成對對等連接詞的主詞動詞一致性（複數 vs. 就近原則）與基本附加問句。",
              keyPoints: [
                {
                  heading: "四大成對對等連接詞：both...and 必複數 vs. 其餘三組就近原則",
                  content:
                    "當兩組名詞主詞由成對連接詞連接時，動詞單複數看兩種規則：(1) 「both A and B（A 和 B 兩者都）」永遠視為複數，後方動詞一律用複數（如 Both Leo and Mia are ready.）；(2) 「either A or B（不是 A 就是 B）」、「neither A nor B（既非 A 也非 B，本身含否定意，不可再加 not）」、「not only A but also B（不僅 A 而且 B）」三組的動詞單複數一律遵守「就近原則」——緊貼動詞的主詞 B 是單數就用單數動詞，是複數就用複數動詞！",
                  formula: "Both A and B + 複數 V ｜ Either A or B / Neither A nor B / Not only A but also B + 動詞看 B（就近）",
                  svgCaption: "四大對等連接詞動詞單複數判別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大對等連接詞動詞單複數判別圖">
  <defs>
    <marker id="jhe9-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">成對對等連接詞：複數規則 vs. 就近原則</text>
  <rect x="20" y="44" width="194" height="128" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="117" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">永遠用複數動詞</text>
  <text x="117" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Both A and B + 複數 V</text>
  <text x="117" y="118" text-anchor="middle" font-size="10" fill="#1e3a8a">Both Tom and Amy ARE</text>
  <text x="117" y="136" text-anchor="middle" font-size="10" fill="#1e3a8a">in the science club.</text>
  <text x="117" y="160" text-anchor="middle" font-size="10" fill="#334155">(A+B=兩人，必複數)</text>
  <rect x="226" y="44" width="234" height="128" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="343" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">就近原則（動詞只看 B！）</text>
  <text x="343" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">1. Either A or [B] + V(看B)</text>
  <text x="343" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">2. Neither A nor [B] + V(看B)</text>
  <text x="343" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">3. Not only A but also [B] + V</text>
  <text x="343" y="154" text-anchor="middle" font-size="10" fill="#92400e">Neither the kids nor Mom IS home.</text>
  <g class="svg-anno">
    <rect x="20" y="188" width="440" height="54" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：neither...nor 本身已含否定意，動詞不可再加 not！</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#7f1d1d">禁寫 Neither he nor I don't like it. → 正確：Neither he nor I like it.</text>
  </g>
</svg>`
                },
                {
                  heading: "倒裝附和句：so + 助動詞 + S（也是）vs. neither + 助動詞 + S（也不）",
                  content:
                    "表達「某人也是／某人也不」時，會考常考倒裝附和句：(1) 附和「肯定句」：用「..., and + S + 助動詞/be + too」或倒裝為「..., and so + 助動詞/be + S」；(2) 附和「否定句」：用「..., and + S + 否定助動詞/be + either」或倒裝為「..., and neither + 肯定助動詞/be + S」。切記三大檢查點：① 助動詞／be 動詞種類與時態須呼應前句（一般動詞用 do/does/did，完成式用 have/has，be 動詞用 be）；② neither 本身已否定，後方助動詞必用肯定；③ 單複數看新主詞 S。",
                  formula: "前句肯定 → and so + be/助動詞 + S ｜ 前句否定 → and neither + be/助動詞(肯定) + S",
                  svgCaption: "so 與 neither 倒裝附和句對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="so與neither倒裝附和句對照圖">
  <defs>
    <marker id="jhe9-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">倒裝附和句：so（也是）vs. neither（也不）</text>
  <rect x="20" y="44" width="214" height="128" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="127" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">肯定附和：so + 助動詞 + S</text>
  <text x="127" y="88" text-anchor="middle" font-size="10" fill="#0f172a">Amy likes jazz, and</text>
  <text x="127" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">so does Ben.</text>
  <text x="127" y="130" text-anchor="middle" font-size="10" fill="#0f172a">I have been to Kenting,</text>
  <text x="127" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">and so has my sister.</text>
  <rect x="246" y="44" width="214" height="128" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="353" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">否定附和：neither + 助動詞 + S</text>
  <text x="353" y="88" text-anchor="middle" font-size="10" fill="#0f172a">Amy didn't go, and</text>
  <text x="353" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">neither did Ben.</text>
  <text x="353" y="130" text-anchor="middle" font-size="10" fill="#0f172a">I can't swim well,</text>
  <text x="353" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">and neither can Tom.</text>
  <g class="svg-anno">
    <rect x="20" y="186" width="440" height="56" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">超易混辨析：so does he（他也是：不同人）vs. so he does（他的確如此：同一人）</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#0c4a6e">附和不同主詞必倒裝（so + 助 + S）；強調同主詞「的確如此」不倒裝（so + S + 助）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請填入正確動詞：Neither the teacher nor the students ______ (know) the surprise, and neither ______ (do) the principal."
            },
            standard: {
              focus: "全面掌握附加問句（Tag Questions）基本規則、否定字眼陷阱（never/seldom/little/few）與祈使句／Let's 特殊附加問句。",
              keyPoints: [
                {
                  heading: "附加問句四大核心原則與「隱形否定字」陷阱",
                  content:
                    "附加問句用來向對方求證（「……對吧？」），遵守四大鐵律：(1) 前肯後否、前否後肯；(2) 時態與動詞類別對齊（be 動詞配 be、一般動詞配 do/does/did、完成式配 have/has、助動詞配原助動詞）；(3) 主詞一律改為「人稱代名詞（he/she/it/they/there）」；(4) 否定附加問句一律縮寫（isn't / doesn't / hasn't / won't）。會考最愛考「隱形否定字」：只要前句出現 never, seldom, rarely, hardly, little, few, nothing, nobody，前句即視為「否定句」，後方附加問句必須用「肯定」！",
                  formula: "前肯, 否定助/be + 代名詞? ｜ 前否(含 never/seldom/little/few), 肯定助/be + 代名詞?",
                  svgCaption: "附加問句正反配對與隱形否定字檢核圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="附加問句正反配對與隱形否定字檢核圖">
  <defs>
    <marker id="jhe9-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">附加問句（Tag Questions）：前肯後否、前否後肯</text>
  <rect x="20" y="44" width="214" height="62" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="127" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">前肯 → 後否（必縮寫）</text>
  <text x="127" y="86" text-anchor="middle" font-size="10" fill="#0f172a">Kevin has left, hasn't he?</text>
  <rect x="246" y="44" width="214" height="62" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">前否 → 後肯</text>
  <text x="353" y="86" text-anchor="middle" font-size="10" fill="#0f172a">Mia won't be late, will she?</text>
  <rect x="20" y="118" width="440" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">會考頭號陷阱：隱形否定字（視為前否 → 後方必用肯定！）</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#7f1d1d">never / seldom / rarely / hardly / little / few / nothing / nobody</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">例：He seldom eats fast food, DOES he? ｜ There is little milk, IS there?</text>
  <g class="svg-anno">
    <rect x="20" y="192" width="440" height="50" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">小心區分：little / few（幾乎沒有＝否定→後肯）vs. a little / a few（有一些＝肯定→後否）</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">He has a few friends here, doesn't he? ｜ He has few friends here, does he?</text>
  </g>
</svg>`
                },
                {
                  heading: "特殊附加問句速查（祈使句、Let's、There is、I am、have 詞性）",
                  content:
                    "除了一般規則，九下段考與會考常考六組特殊附加問句：(1) 肯定／否定祈使句：..., will you?（肯定祈使句亦可用 won't you?）；(2) Let's 開頭（包含聽者）：..., shall we?（若是 Let us 表請求允許則用 will you?）；(3) There is/are...：..., isn't/aren't there?；(4) I am...（肯定）：..., aren't I?；(5) this/that 作主詞用 it，these/those 作主詞用 they；(6) 辨別 have 是「實義動詞（擁有／吃→用 don't/doesn't/didn't）」還是「完成式助動詞（+ p.p. → 用 haven't/hasn't）」！",
                  formula: "Let's..., shall we? ｜ 祈使句..., will you? ｜ I am..., aren't I? ｜ have+N → don't; have+p.p. → haven't",
                  svgCaption: "六大特殊附加問句與 have 詞性判別圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="六大特殊附加問句與have詞性判別圖">
  <defs>
    <linearGradient id="jhe9-u5-m4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#ede9fe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">特殊附加問句六大必背公式</text>
  <rect x="20" y="44" width="138" height="60" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="89" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Let's + V</text>
  <text x="89" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">..., shall we?</text>
  <rect x="171" y="44" width="138" height="60" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">祈使句 (Don't) V</text>
  <text x="240" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">..., will you?</text>
  <rect x="322" y="44" width="138" height="60" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="391" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">I am ... (肯定)</text>
  <text x="391" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">..., aren't I?</text>
  <rect x="20" y="116" width="214" height="62" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">have 作一般動詞（擁有/吃）</text>
  <text x="127" y="158" text-anchor="middle" font-size="10" fill="#0f172a">He has a dog, DOESN'T he?</text>
  <rect x="246" y="116" width="214" height="62" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">have 作完成式助動詞 (+ p.p.)</text>
  <text x="353" y="158" text-anchor="middle" font-size="10" fill="#0f172a">He has left, HASN'T he?</text>
  <g class="svg-anno">
    <rect x="20" y="192" width="440" height="50" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">答句鐵律：不論問句肯定或否定，事實是「有/是」就答 Yes，事實是「沒有/不是」就答 No！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#047857">You didn't break it, did you? — No, I didn't.（對，我沒打破）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "請完成附加問句：(1) She rarely drinks coffee, ______? (2) Let's take the subway to the museum, ______?"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中英文高階句構：分裂強調句「It is/was ... that ...」與否定副詞置句首倒裝（Not only / Never / Seldom）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 分裂強調句：It is / was + 強調焦點 + that + 剩餘句",
                  content:
                    "在高中英文閱讀與寫作中，想特別強調句子中的「主詞、受詞、時間或地點」時，會把該成分放進「It is / was ______ that ...」框架中（強調人時 that 亦可換成 who）。檢驗某句是否為分裂強調句的必殺技：把「It is/was」與「that」同時拿掉，剩下的字仍可拼成一個完全合法的完整英文句子！例如：It was in Tainan that my grandparents first met.（拿掉 It was 與 that → My grandparents first met in Tainan. 完全成立！）。",
                  formula: "It is / was + [被強調的主詞 / 受詞 / 時間 / 地點] + that (who) + 句子其餘部分",
                  svgCaption: "It is...that 分裂強調句還原檢驗圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="It is that分裂強調句還原檢驗圖">
  <defs>
    <marker id="jhe9-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 分裂強調句：It is / was + 焦點 + that ...</text>
  <rect x="20" y="46" width="440" height="44" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="240" y="72" text-anchor="middle" font-size="11" fill="#0f172a">原句：Leo found the lost puppy at the park yesterday.</text>
  <line x1="240" y1="90" x2="240" y2="110" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhe9-u5-m5)"/>
  <rect x="20" y="114" width="212" height="66" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="126" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">強調地點（禁改 where！）</text>
  <text x="126" y="154" text-anchor="middle" font-size="10" fill="#0f172a">It was AT THE PARK that</text>
  <text x="126" y="170" text-anchor="middle" font-size="10" fill="#5b21b6">Leo found the puppy.</text>
  <rect x="248" y="114" width="212" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="354" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">強調主詞（可用 that/who）</text>
  <text x="354" y="154" text-anchor="middle" font-size="10" fill="#0f172a">It was LEO that / who</text>
  <text x="354" y="170" text-anchor="middle" font-size="10" fill="#0369a1">found the puppy.</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="48" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高中必考陷阱：強調地點或時間時，連接詞仍須用 that，絕不可填 where / when！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#7f1d1d">檢驗法：刪掉 It was 與 that，剩下的字若能組成完整句，就是分裂強調句</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 否定副詞置句首倒裝（Not only / Never / Seldom）",
                  content:
                    "為了強化語氣，高中英文常把帶有否定意味的副詞片語（Not only, Never, Seldom, Rarely, Little）搬到「句首」。一旦否定詞移至句首，緊接其後的子句必須立刻「比照疑問句倒裝」，將助動詞或 be 動詞提前到主詞之前！特別留意 Not only...but also...：只有 Not only 引導的前半句需要倒裝，but also 後半句維持正常主詞＋動詞語序。例：Not only did she finish first, but she also broke the school record.",
                  formula: "Not only / Never / Seldom + 助動詞 (do/does/did/have/can) / be + S + V",
                  svgCaption: "否定副詞置句首倒裝結構圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="否定副詞置句首倒裝結構圖解">
  <defs>
    <marker id="jhe9-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 否定副詞置句首 → 助動詞提前倒裝！</text>
  <rect x="20" y="46" width="118" height="54" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="79" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">句首否定詞</text>
  <text x="79" y="88" text-anchor="middle" font-size="10" fill="#7f1d1d">Not only / Never</text>
  <line x1="138" y1="73" x2="162" y2="73" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhe9-u5-m6)"/>
  <rect x="166" y="46" width="102" height="54" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="217" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">助動詞 / be</text>
  <text x="217" y="88" text-anchor="middle" font-size="10" fill="#78350f">did / has / can</text>
  <line x1="268" y1="73" x2="292" y2="73" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhe9-u5-m6)"/>
  <rect x="296" y="46" width="164" height="54" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="378" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">主詞 S + 原形/p.p.</text>
  <text x="378" y="88" text-anchor="middle" font-size="10" fill="#14532d">he win / I seen</text>
  <rect x="20" y="114" width="440" height="64" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">例 1：Never have I seen such a clear starry sky.</text>
  <text x="240" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">例 2：Not only does Mia sing well, but she also writes songs.</text>
  <g class="svg-anno">
    <rect x="20" y="192" width="440" height="50" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">記憶口訣：否定放句首，只倒前不倒後（but also 子句維持正常語序）！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#0c4a6e">注意：若 Not only 連接兩個主詞（Not only A but also B + V），則不倒裝！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請改寫為句首否定倒裝：She has never missed a single basketball practice. → Never ______."
            }
          },
          confusions: [
            {
              title: "附加問句中「否定回答」中英文思維大反轉",
              subtitle: "英文回答只看「客觀事實有沒有發生」，絕不順著中文講「對，我沒有」",
              headers: ["附加問句", "客觀事實", "英文正確回答（中譯）"],
              rows: [
                ["You didn't break the vase, did you?", "我沒有打破", "No, I didn't.（對，我沒有打破）"],
                ["You didn't break the vase, did you?", "其實是我打破的", "Yes, I did.（不，是我打破的）"],
                ["She hasn't arrived yet, has she?", "她還沒到", "No, she hasn't.（沒錯，她還沒到）"],
                ["He never tells lies, does he?", "他從不說謊", "No, he doesn't.（對，他從不說謊）"]
              ],
              tip: "考場 1 秒不失誤秘訣：先看回答後半句！若是 ...I did（肯定事實）前面必寫 Yes；若是 ...I didn't（否定事實）前面必寫 No，絕不存在 Yes, I didn't 或 No, I did！"
            },
            {
              title: "too / either / so / neither 四軌附和句比較",
              subtitle: "看清前句肯定或否定，以及是否倒裝",
              headers: ["前句性質", "直述句尾附和（不倒裝）", "倒裝附和（必倒裝）"],
              rows: [
                ["肯定（be 動詞）", "Tom is tall, and Amy is, too.", "Tom is tall, and so is Amy."],
                ["肯定（一般動詞）", "Tom ran fast, and Amy did, too.", "Tom ran fast, and so did Amy."],
                ["否定（be 動詞）", "Tom isn't tall, and Amy isn't, either.", "Tom isn't tall, and neither is Amy."],
                ["否定（一般動詞）", "Tom didn't run, and Amy didn't, either.", "Tom didn't run, and neither did Amy."]
              ],
              tip: "超級陷阱：either 用於否定句尾（前面必有 not）；neither 用於倒裝句首且「本身已否定」，後方助動詞絕對不可加 not（禁寫 neither didn't Amy）！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "Not only my little brothers but also my dad ______ excited about watching the baseball finals tonight.",
              options: [
                { label: "A", text: "are" },
                { label: "B", text: "is" },
                { label: "C", text: "were" },
                { label: "D", text: "have been" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "套用對等連接詞就近原則：Not only A but also B 連接兩主詞時，動詞單複數取決於較靠近動詞的 B（my dad，單數）。",
                  "核對時間副詞 tonight，語意為現在對今晚球賽感到興奮，故選現在單數 be 動詞 is。"
                ],
                conceptBasis: "Not only...but also... 動詞單複數就近原則。",
                optionAnalysis: {
                  A: "錯誤：are 受前面的複數 my little brothers 干擾，違反就近原則。",
                  B: "正確：緊鄰動詞的主詞 my dad 為單數，配現在式 is。",
                  C: "錯誤：were 為過去複數，時態與單複數皆不合。",
                  D: "錯誤：have been 為複數完成式，不合單數主詞 my dad。"
                }
              }
            },
            {
              id: "jh9-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創對話閱讀",
              passage: {
                title: "Choosing a Weekend Class Outing",
                meta: "Original Dialogue | ~140 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Nina: Look at the weather report! Neither Saturday nor Sunday looks sunny, so we can't hike up Yangmingshan.\nRyan: Oh no! I haven't finished preparing my rain boots, and neither has Leo. What about visiting the National Taiwan Science Education Center instead?\nNina: Great idea! Both my cousin and I have been there before, and the new space exhibition is amazing.\nRyan: Let's ask Ms. Wang if we can book group tickets tomorrow, shall we?\nNina: Sure! Everyone will love it, won't they?"
                  }
                ]
              },
              stem: "Why do Nina and Ryan decide NOT to hike up Yangmingshan this weekend?",
              options: [
                { label: "A", text: "Because the science center is closed on Saturday and Sunday." },
                { label: "B", text: "Because Ms. Wang refused to book group tickets for the class." },
                { label: "C", text: "Because neither day of the weekend is expected to be sunny." },
                { label: "D", text: "Because Leo has already hiked Yangmingshan twice this month." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位首句：「Neither Saturday nor Sunday looks sunny, so we can't hike up Yangmingshan.」。",
                  "解析語意：neither...nor... 表「兩者皆非」，亦即週末兩天看來都不會晴朗。"
                ],
                conceptBasis: "neither...nor... 否定語意與對話細節理解。",
                optionAnalysis: {
                  A: "錯誤：他們反而是改去科教館，並未說科教館休館。",
                  B: "錯誤：他們明天才要問王老師能否訂團體票，老師尚未拒絕。",
                  C: "正確：週六和週日天氣都不晴朗，因此無法去陽明山健行。",
                  D: "錯誤：Leo 是還沒準備好雨鞋，與去過陽明山兩次無關。"
                }
              }
            },
            {
              id: "jh9-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "Your grandfather rarely uses smartphones to send text messages, ______?",
              options: [
                { label: "A", text: "doesn't he" },
                { label: "B", text: "does he" },
                { label: "C", text: "is he" },
                { label: "D", text: "isn't he" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "偵測隱形否定字：前句出現 rarely（很少、幾乎不），整句視為否定句，故附加問句必須用「肯定」。",
                  "對齊動詞與主詞：前句動詞為現在簡單式一般動詞 uses，主詞 grandfather 改為代名詞 he，故選 does he。"
                ],
                conceptBasis: "隱形否定副詞（rarely / seldom / never）之附加問句。",
                optionAnalysis: {
                  A: "錯誤：忽略了 rarely 的否定含義，誤用否定附加問句 doesn't he。",
                  B: "正確：前句含 rarely 視為否定，一般動詞 uses 配肯定助動詞 does he。",
                  C: "錯誤：前句主要動詞為一般動詞 uses 而非 be 動詞，不可用 is。",
                  D: "錯誤：既錯用 be 動詞又誤用否定形式。"
                }
              }
            },
            {
              id: "jh9-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟閱讀",
              passage: {
                title: "Why Quiet Study Cafes Are Booming Among Teens",
                meta: "Original Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Walk near any junior high school in Taiwan after 5:00 p.m., and you will likely spot bright 'self-study cafes' filled with teenagers. Neither noisy coffee chains nor crowded fast-food shops give students enough desk space or quiet focus before big exams. In contrast, self-study cafes offer individual booths, bright reading lamps, and lockers—and so do several newly renovated public libraries. However, students say study cafes provide something extra: a shared atmosphere of gentle accountability. When you sit surrounded by twenty other focused learners, you rarely check social media, do you? Both ninth graders preparing for the CAP exam and college students writing reports rent seats by the hour. Still, educators remind teens that fancy booths alone cannot guarantee high scores; consistent daily habits and enough sleep matter just as much."
                  }
                ]
              },
              stem: "According to the passage, what extra advantage do students say self-study cafes have over studying alone at home?",
              options: [
                { label: "A", text: "They are completely free and never charge by the hour." },
                { label: "B", text: "They guarantee high exam scores even if students skip sleep." },
                { label: "C", text: "Sitting around other focused learners helps students stay off social media." },
                { label: "D", text: "They allow loud group chats like fast-food shops do." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位關鍵段落：「students say study cafes provide something extra: a shared atmosphere of gentle accountability. When you sit surrounded by twenty other focused learners, you rarely check social media, do you?」。",
                  "核對選項，排除與文意矛盾的免費、保證高分與允許大聲聊天。"
                ],
                conceptBasis: "neither...nor / so do / rarely 附加問句於閱讀文章中的語意整合。",
                optionAnalysis: {
                  A: "錯誤：原文說 rent seats by the hour（按小時租座位），並非免費。",
                  B: "錯誤：末句明確說 fancy booths alone cannot guarantee high scores，且強調睡眠重要。",
                  C: "正確：與其他專注讀書的人同處一室，能產生溫和的互相督促氛圍，減少滑社群媒體。",
                  D: "錯誤：原文強調安靜獨立座位，反對速食店的吵雜環境。"
                }
              }
            },
            {
              id: "jh9-2-u2-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接題",
              passage: {
                title: "The Coach Who Never Gave Up on a Small-Town Team",
                meta: "Original Reading | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Five years ago, almost no one believed that a small rural school with only twelve players could reach the national volleyball finals. Not only did the team lack an indoor gym, but they also practiced with patched-up balls on an uneven cement court. Yet it was Coach Lin's stubborn optimism that kept the players showing up at 6:00 a.m. every morning. Whenever rain flooded the court, he turned hallways into footwork drills and used cardboard boxes to practice accurate serving. Seldom have sports fans seen a squad play with such calm teamwork under pressure. Even though the team finished second in the championship match, the cheering crowd stood and applauded for five straight minutes."
                  }
                ]
              },
              stem: "[超綱延伸] Why is the word order 'Not only did the team lack' used in the second sentence?",
              options: [
                { label: "A", text: "Because the sentence is asking the reader a direct Yes/No question." },
                { label: "B", text: "Because placing the negative phrase 'Not only' at the beginning triggers auxiliary inversion." },
                { label: "C", text: "Because 'did' is always required before 'lack' in every past-tense sentence." },
                { label: "D", text: "Because the second half of the sentence after 'but also' is also inverted." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識句構：否定副詞片語 Not only 置於句首時，緊接的子句必須進行「助動詞提前倒裝」（did + the team + lack）。",
                  "核對後半句：but they also practiced... 維持正常直述語序，並未倒裝。"
                ],
                conceptBasis: "[超綱延伸] 否定副詞片語（Not only / Seldom）置句首倒裝規則。",
                optionAnalysis: {
                  A: "錯誤：該句為句點結尾的強調陳述句，並非問句。",
                  B: "正確：Not only 置於句首會觸發助動詞提前倒裝，強化語氣。",
                  C: "錯誤：一般過去式肯定直述句直接用 lacked，只有在倒裝或強調時才加 did + VR。",
                  D: "錯誤：Not only...but also... 句首倒裝時，只有前半句倒裝，but also 後半句不倒裝。"
                }
              }
            },
            {
              id: "jh9-2-u2-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "It Was Curiosity, Not Luck, That Sparked the Discovery",
                meta: "Original Science Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "People often say that Alexander Fleming discovered penicillin purely by accident when mold drifted onto a messy lab dish in 1928. While chance played a part, historians point out that thousands of earlier scientists had seen mold ruin their dishes—and simply washed them away! It was Fleming's sharp curiosity that made him pause and ask why bacteria refused to grow near that particular blue-green spot. Similarly, it was in a quiet workshop in 1941 that Swiss engineer George de Mestral examined sticky burrs from his dog's fur under a microscope and invented Velcro. Neither Fleming nor de Mestral waited for a giant breakthrough to fall into their laps; both paid close attention to tiny oddities that everyone else ignored."
                  }
                ]
              },
              stem: "[超綱延伸] What is the main point the author emphasizes by using the 'It was ... that ...' sentences?",
              options: [
                { label: "A", text: "Scientific breakthroughs happen only when labs are kept messy." },
                { label: "B", text: "Careful observation and curiosity—not mere luck—turn small accidents into great discoveries." },
                { label: "C", text: "George de Mestral discovered penicillin before Alexander Fleming did." },
                { label: "D", text: "Both scientists gave up whenever mold or burrs ruined their work." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "追蹤兩處分裂強調句與結論句：「It was Fleming's sharp curiosity that made him pause...」與末句「both paid close attention to tiny oddities that everyone else ignored」。",
                  "歸納主旨：作者反駁「純屬運氣」的說法，強調細心觀察與好奇心才是將小意外化為大發明的關鍵。"
                ],
                conceptBasis: "[超綱延伸] 分裂強調句（It was...that...）的修辭焦點與主旨推論。",
                optionAnalysis: {
                  A: "錯誤：作者並非鼓吹實驗室保持凌亂，而是強調對異常現象的好奇觀察。",
                  B: "正確：精準抓住兩處分裂強調句與末段歸納的論點核心。",
                  C: "錯誤：de Mestral 發明的是魔鬼氈（Velcro），非盤尼西林，且時間在 1941 年晚於 1928 年。",
                  D: "錯誤：兩位科學家正因為沒有直接放棄或洗掉，才促成重大發現。"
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
          bookLabel: "國中英文",
          track: "會考總複習",
          code: "Ch6",
          title: "會考克漏字、圖表資訊整合與 Text A/B 雙文本高階閱讀總複習",
          subtitle: "轉折語意訊號、語境猜字策略、票價／時程圖表掃讀與高中學術雙文本推論先修",
          examTags: ["會考克漏字", "圖表資訊整合", "語境猜字", "轉折訊號詞", "雙文本對讀", "作者態度推論"],
          summary:
            "會考英文閱讀測驗與題組占分極重，決定能否從 B++ 躍升 A++！本總複習單元系統歸納三大實戰武器：(1) 克漏字「前後句邏輯訊號詞（轉折 However / 因果 Therefore / 舉例 For instance）」與跨句時態一致性；(2) 圖表、時刻表、海報與票價優惠條件的 30 秒精準掃讀（Scanning）與數字陷阱排除；(3) 語境猜生字（Context Clues）與 Text A/B 雙文本立場交集比較，並在拔尖模式銜接高中學測的作者語氣（Tone）與論證削弱／強化題型。",
          seniorBridge: {
            title: "銜接高中英文核心：學測長篇素養閱讀、篇章結構與雙文本思辨",
            desc: "將國中會考克漏字、圖表掃讀與雙文本對讀策略，直接升級為高中英文的「長篇科普論證分析、作者語氣判讀（Tone & Attitude）與代名詞跨段指代追蹤」。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "建立會考圖表／海報／時刻表掃讀（Scanning）與克漏字基礎語意訊號詞判別能力。",
              keyPoints: [
                {
                  heading: "圖表、海報與票價優惠題 30 秒掃讀（Scanning）三步驟",
                  content:
                    "會考閱讀前半段常出現博物館海報、火車時刻表、折價券或活動行事曆。切忌從第一個字逐字慢讀！實戰三步驟：(1) 先讀題幹圈出「檢索關鍵詞（數字、人名、星期、折扣條件）」；(2) 回圖表鎖定對應欄位，並「特別盯緊星號（*）與底部小字附註（Note / Notice）」——會考高達七成的數字陷阱藏在附註（例如「週末不適用」、「未滿 12 歲免費」、「團體須滿 10 人」）；(3) 若涉及時間與票價計算，務必列簡易算式核對。",
                  formula: "Step 1 讀題圈關鍵詞 → Step 2 掃欄位＋盯緊 * 小字附註 → Step 3 核對條件與加減算式",
                  svgCaption: "會考圖表與海報掃讀三步驟與陷阱位置圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考圖表與海報掃讀三步驟與陷阱位置圖">
  <defs>
    <marker id="jhe9-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考圖表／海報題 30 秒精準掃讀流程</text>
  <rect x="20" y="46" width="130" height="78" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="85" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Step 1 先讀題幹</text>
  <text x="85" y="88" text-anchor="middle" font-size="10" fill="#0f172a">圈出對象、日期、</text>
  <text x="85" y="106" text-anchor="middle" font-size="10" fill="#0f172a">人數與金額目標</text>
  <line x1="150" y1="85" x2="172" y2="85" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe9-u6-m1)"/>
  <rect x="176" y="46" width="130" height="78" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="241" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Step 2 盯緊附註</text>
  <text x="241" y="88" text-anchor="middle" font-size="10" fill="#0f172a">優先檢查 * 星號、</text>
  <text x="241" y="106" text-anchor="middle" font-size="10" fill="#92400e">Note、例外限制！</text>
  <line x1="306" y1="85" x2="328" y2="85" stroke="#0284c7" stroke-width="1.8" marker-end="url(#jhe9-u6-m1)"/>
  <rect x="332" y="46" width="128" height="78" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="396" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Step 3 交叉驗算</text>
  <text x="396" y="88" text-anchor="middle" font-size="10" fill="#0f172a">逐一核對折扣資格</text>
  <text x="396" y="106" text-anchor="middle" font-size="10" fill="#166534">與總價／截止時間</text>
  <rect x="20" y="138" width="440" height="44" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="157" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">高頻例外字眼：except（除了）｜ valid only on weekdays（限平日）</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#475569">under 12（未滿 12 歲）｜ at least 10 people（至少 10 人）｜ closed on Mon.</text>
  <g class="svg-anno">
    <rect x="20" y="194" width="440" height="48" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防呆提醒：看到「20% off」是打八折（付 80%），不是打二折！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#7f1d1d">Buy 2, Get 1 Free ＝ 買二送一（付 2 件的錢，拿回 3 件商品）</text>
  </g>
</svg>`
                },
                {
                  heading: "會考克漏字核心：邏輯轉折訊號詞與前後句時態線索",
                  content:
                    "會考克漏字題組（通常 3–5 題）絕不靠單看空格那一句瞎猜，必須「往上看一句、往下看一句」抓兩大線索：(1) 邏輯訊號詞：表轉折（However, Yet, Instead, Although）、表因果（Therefore, So, Because, As a result）、表遞進（Besides, Moreover, In addition）、表舉例（For example, Such as）；(2) 動詞時態線索：先看整篇故事敘事基準時態（例如過去歷史故事多為過去式，但若出現 since / in recent years / now 則切換為現在完成式或現在式）。",
                  formula: "克漏字鐵律：句內看文法搭配（介系詞/子句/詞性），句間看邏輯訊號（轉折/因果/時態切換）",
                  svgCaption: "會考克漏字四大邏輯訊號詞矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考克漏字四大邏輯訊號詞矩陣圖">
  <defs>
    <linearGradient id="jhe9-u6-m2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">克漏字必殺訊號詞：一眼看穿前後句關係</text>
  <rect x="20" y="44" width="212" height="66" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1. 轉折對比（語意反轉）</text>
  <text x="126" y="84" text-anchor="middle" font-size="10" fill="#0f172a">However / Yet / Instead</text>
  <text x="126" y="100" text-anchor="middle" font-size="10" fill="#7f1d1d">Although / Even though</text>
  <rect x="248" y="44" width="212" height="66" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="354" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">2. 因果推論（前因後果）</text>
  <text x="354" y="84" text-anchor="middle" font-size="10" fill="#0f172a">Therefore / As a result</text>
  <text x="354" y="100" text-anchor="middle" font-size="10" fill="#1e3a8a">So / Because / Since</text>
  <rect x="20" y="120" width="212" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. 補充遞進（同向加碼）</text>
  <text x="126" y="160" text-anchor="middle" font-size="10" fill="#0f172a">Besides / In addition</text>
  <text x="126" y="176" text-anchor="middle" font-size="10" fill="#14532d">What's more / Also</text>
  <rect x="248" y="120" width="212" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">4. 舉例說明（具體化）</text>
  <text x="354" y="160" text-anchor="middle" font-size="10" fill="#0f172a">For example / For instance</text>
  <text x="354" y="176" text-anchor="middle" font-size="10" fill="#78350f">Such as / Including</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">解題金律：看到 Instead（反而）時，前面必有否定動作，後面是替代方案！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#6b21a8">例：He didn't take a taxi. Instead, he walked home in the rain.</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若某商品原價 NT$500，海報標示「20% off on weekdays only」，週三購買實付多少元？"
            },
            standard: {
              focus: "掌握會考長篇閱讀必勝兩大技巧：「語境猜生字（Context Clues）」與「Text A/B 雙文本立場交集比較」。",
              keyPoints: [
                {
                  heading: "語境猜生字（Context Clues）四大線索：不背過單字也能答對",
                  content:
                    "會考閱讀故意放入超出 1200 字範圍的生字（或加底線片語），測驗你是否會用「上下文語境」推敲詞義！四大必殺線索：(1) 破折號／括號／同位語直接定義（如 — ... — 或 , which means ...）；(2) 反義對比線索（看到 unlike / but / whereas / instead of，生字意思與另一側剛好相反）；(3) 舉例歸納線索（such as / like 後方列舉的具體例子即生字類別）；(4) 因果與情緒正負向線索（先判斷生字是正面還是負面，立刻刪去兩三個選項！）。",
                  formula: "語境猜字四招：1. 破折號定義 ｜ 2. 反義詞對照 ｜ 3. 舉例歸類 ｜ 4. 情緒正負向刪去法",
                  svgCaption: "語境猜生字四大線索定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="語境猜生字四大線索定位圖">
  <defs>
    <marker id="jhe9-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">不認識單字免慌！語境猜字（Context Clues）四招</text>
  <rect x="20" y="44" width="212" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. 定義標點線索</text>
  <text x="126" y="84" text-anchor="middle" font-size="10" fill="#0f172a">破折號 (—)、逗點同位語、</text>
  <text x="126" y="100" text-anchor="middle" font-size="10" fill="#0369a1">or / that is 直接給解釋</text>
  <rect x="248" y="44" width="212" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. 反義轉折線索</text>
  <text x="354" y="84" text-anchor="middle" font-size="10" fill="#0f172a">unlike / but / however</text>
  <text x="354" y="100" text-anchor="middle" font-size="10" fill="#92400e">推導與已知詞「相反」的字義</text>
  <rect x="20" y="120" width="212" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">3. 舉例歸類線索</text>
  <text x="126" y="160" text-anchor="middle" font-size="10" fill="#0f172a">such as / like / including</text>
  <text x="126" y="176" text-anchor="middle" font-size="10" fill="#166534">從例子反推上位類別詞義</text>
  <rect x="248" y="120" width="212" height="66" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">4. 情緒正負刪去法</text>
  <text x="354" y="160" text-anchor="middle" font-size="10" fill="#0f172a">先判句意是褒(+)或貶(-)</text>
  <text x="354" y="176" text-anchor="middle" font-size="10" fill="#5b21b6">瞬間刪除方向相反的選項</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實戰示範：Unlike his noisy brother, Leo is very reticent.</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">由 Unlike + noisy（吵鬧的）反推，reticent 必指「安靜寡言的」！</text>
  </g>
</svg>`
                },
                {
                  heading: "Text A / Text B 雙文本對讀：抓共同議題、分歧焦點與共識",
                  content:
                    "最新會考與高中學測最愛出「雙文本（Text A & Text B）」跨篇閱讀，常以正反意見書、留言板、新聞報導＋讀者投書呈現。作答心法為「十字對照法」：(1) 共同核心議題（兩篇都在討論什麼？）；(2) Text A 主張＋理由；(3) Text B 主張＋理由（或補充面向）；(4) 雙方交集共識（What do both writers agree on?）與最大分歧點（How does Text B respond to Text A?）。切忌把只出現在 A 的細節誤當成兩者共識！",
                  formula: "雙文本十字定位：共同議題 ＋ A 主張/證據 ＋ B 主張/證據 ＋ 交集共識 / 分歧點",
                  svgCaption: "Text A 與 Text B 雙文本立場交集維恩圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Text A與Text B雙文本立場交集維恩圖">
  <defs>
    <linearGradient id="jhe9-u6-m4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#bae6fd"/>
      <stop offset="100%" stop-color="#c7d2fe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">Text A / Text B 雙文本對讀策略圖</text>
  <circle cx="170" cy="116" r="70" fill="#e0f2fe" fill-opacity="0.75" stroke="#0284c7" stroke-width="1.8"/>
  <circle cx="310" cy="116" r="70" fill="#ede9fe" fill-opacity="0.75" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="132" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">Text A</text>
  <text x="132" y="116" text-anchor="middle" font-size="10" fill="#0c4a6e">觀點 A 與</text>
  <text x="132" y="132" text-anchor="middle" font-size="10" fill="#0c4a6e">專屬論據</text>
  <text x="348" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">Text B</text>
  <text x="348" y="116" text-anchor="middle" font-size="10" fill="#6b21a8">觀點 B 或</text>
  <text x="348" y="132" text-anchor="middle" font-size="10" fill="#6b21a8">反駁／補充</text>
  <text x="240" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">交集共識</text>
  <text x="240" y="124" text-anchor="middle" font-size="10" fill="#334155">共同議題</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#334155">雙方認同點</text>
  <g class="svg-anno">
    <rect x="20" y="196" width="440" height="46" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">必考陷阱：選項出現 all / never / completely 等極端字眼，九成是錯誤干擾項！</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#78350f">正解多採溫和精準表述（may, partly, some, suggests, both recognize...）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "讀到句子「The old bridge looked fragile, so the town replaced it with a strong steel one.」，你會用哪個線索猜出 fragile 的意思？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中學測高階閱讀素養：作者態度與語氣判讀（Author's Tone）、主旨標題（Best Title）黃金法則，以及代名詞跨段指代追蹤。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 作者態度語氣判讀（Tone）與最佳標題（Best Title）防雷",
                  content:
                    "會考 A++ 壓軸題與高中學測常問「What is the author's attitude toward...?」或「What is the best title?」。(1) 判讀作者語氣不憑感覺，專盯「形容詞、副詞與轉折詞後方的結論句」：常見四大語氣字群為 supportive / positive（支持肯定）、critical / skeptical（批評懷疑）、concerned / cautious（擔憂謹慎）、objective / neutral（客觀中立，科普介紹文最常見）；(2) 選最佳標題時遵守「不以偏概全、不過度擴大」原則——涵蓋首段引子＋中段發展＋末段總結的才是正解！",
                  formula: "Tone 看形容詞與轉折後結論句 ｜ Best Title ＝ 涵蓋全篇主軸（排除單段細節與過度延伸）",
                  svgCaption: "作者態度四大光譜與最佳標題篩選圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="作者態度四大光譜與最佳標題篩選圖">
  <defs>
    <marker id="jhe9-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 作者語氣（Tone）四大高頻考字與標題判準</text>
  <rect x="20" y="46" width="104" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="72" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">正面支持</text>
  <text x="72" y="88" text-anchor="middle" font-size="10" fill="#0f172a">supportive</text>
  <text x="72" y="106" text-anchor="middle" font-size="10" fill="#14532d">hopeful</text>
  <rect x="132" y="46" width="104" height="72" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="184" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">客觀中立</text>
  <text x="184" y="88" text-anchor="middle" font-size="10" fill="#0f172a">objective</text>
  <text x="184" y="106" text-anchor="middle" font-size="10" fill="#0c4a6e">informative</text>
  <rect x="244" y="46" width="104" height="72" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="296" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">擔憂謹慎</text>
  <text x="296" y="88" text-anchor="middle" font-size="10" fill="#0f172a">cautious</text>
  <text x="296" y="106" text-anchor="middle" font-size="10" fill="#78350f">concerned</text>
  <rect x="356" y="46" width="104" height="72" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="408" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">批評懷疑</text>
  <text x="408" y="88" text-anchor="middle" font-size="10" fill="#0f172a">critical</text>
  <text x="408" y="106" text-anchor="middle" font-size="10" fill="#7f1d1d">doubtful</text>
  <rect x="20" y="132" width="440" height="48" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">最佳標題（Best Title）兩大淘汰線：</text>
  <text x="240" y="170" text-anchor="middle" font-size="10" fill="#475569">太窄（只講某一段例子）✕ ｜ 太寬（超出文章範圍）✕ ｜ 涵蓋首尾核心 ✓</text>
  <g class="svg-anno">
    <rect x="20" y="192" width="440" height="50" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">高中先修訣竅：文章若同時寫出「優點＋限制」，作者態度通常是 balanced / cautious！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#6b21a8">切勿誤選極端情緒詞（angry / indifferent / humorous）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 跨段指代追蹤（it / this / such）與推論題（Inference）邊界",
                  content:
                    "長文閱讀常考「What does 'this change' / 'it' refer to?」與「What can be inferred from the passage?」。(1) 指代追蹤法：代名詞（it, they, this + N, such + N）95% 指代「前一句或前一段剛提到的核心名詞或事件」，務必把候選選項代回原句讀一遍確認邏輯通順；(2) 推論題邊界：正確推論必須是「原文證據的合理延伸（1+1=2）」，絕不可憑個人生活常識腦補原文未提的因果，也不可選與原文過度武斷相反的選項。",
                  formula: "指代題：往前找最近名詞/事件並代回驗讀 ｜ 推論題：緊扣原文證據（禁腦補、禁極端詞）",
                  svgCaption: "指代追蹤與合法推論邊界檢核圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="指代追蹤與合法推論邊界檢核圖">
  <defs>
    <marker id="jhe9-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 指代追蹤與推論題（Inference）黃金邊界</text>
  <rect x="20" y="46" width="212" height="122" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">指代題（Reference）</text>
  <text x="126" y="90" text-anchor="middle" font-size="10" fill="#0f172a">1. 先判單複數 (it vs. they)</text>
  <text x="126" y="110" text-anchor="middle" font-size="10" fill="#0f172a">2. 往前一句找最近對象</text>
  <text x="126" y="130" text-anchor="middle" font-size="10" fill="#0f172a">3. 代回原句測試語意通順</text>
  <text x="126" y="152" text-anchor="middle" font-size="10" fill="#0369a1">this + 抽象詞常指整件事</text>
  <rect x="248" y="46" width="212" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">推論題（Inference）</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" fill="#0f172a">✓ 原文兩句合併的必然結論</text>
  <text x="354" y="110" text-anchor="middle" font-size="10" fill="#0f172a">✓ 同義改寫（Paraphrase）</text>
  <text x="354" y="130" text-anchor="middle" font-size="10" fill="#dc2626">✕ 原文未提的生活常識腦補</text>
  <text x="354" y="152" text-anchor="middle" font-size="10" fill="#dc2626">✕ only / must / never 武斷詞</text>
  <g class="svg-anno">
    <rect x="20" y="184" width="440" height="58" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">高中學測預備心法：正解往往是原文關鍵句的「同義換句話說（Paraphrase）」</text>
    <text x="240" y="224" text-anchor="middle" font-size="10" fill="#78350f">反而是照抄原文單字卻偷換主詞或否定詞的選項，最常是致命誘答！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若一篇科普文章先介紹太陽能板的節能優點，末段再提醒陰雨地區仍須搭配儲能電池，作者態度最可能是 critical 還是 objective / balanced？"
            }
          },
          confusions: [
            {
              title: "會考閱讀四大誘答選項類型與反制策略",
              subtitle: "出題老師最愛設計的四種錯誤選項模型",
              headers: ["誘答類型", "選項特徵", "反制檢查方式"],
              rows: [
                ["偷換主詞／對象", "字詞都出自原文，但把 A 做的事安在 B 頭上", "核對動作執行者與時間點是否一致"],
                ["過度極端化", "加入 all, never, only, always, completely", "檢查原文是否只說 some / many / often"],
                ["以偏概全（標題題）", "只描述文章某一段的小例子", "確認標題是否涵蓋首段＋尾段核心主題"],
                ["無視附註限制（圖表題）", "套用原價或忽略「限平日／未滿歲數」附註", "先看 * 星號與 Note 再開始算數"]
              ],
              tip: "遇到兩選項猶豫不決時，把兩個選項同時放回原文比對「哪一個完全找不到反證」——會考正解必定零破綻！"
            },
            {
              title: "克漏字常考易混轉折與連接詞組",
              subtitle: "除了語意，還要檢查標點符號與詞性",
              headers: ["語意類別", "連接詞（接完整子句）", "副詞（前後常有句點/分號/逗點）"],
              rows: [
                ["然而／雖然", "although / though / but", "however / yet / still（例：; however,）"],
                ["因為／因此", "because / since / so", "therefore / as a result（例：. Therefore,）"],
                ["反而／取代", "rather than（接片語/動詞）", "instead（獨立放句首或句尾）"],
                ["儘管（介系詞）", "despite / in spite of（接名詞片語！）", "不可接完整子句，易與 although 混淆"]
              ],
              tip: "克漏字看到「句點/分號 + 空格 + 逗點（. ______,）」時，直接鎖定轉折副詞（However / Therefore / Besides / Instead），直接淘汰 although 與 because！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考圖表資訊題",
              passage: {
                title: "Green Harbor Aquarium — Ticket & Show Info",
                meta: "Original Chart & Notice | ~140 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Opening Hours: Tue.–Sun. 09:00–17:30 (Closed on Mondays)\nTicket Prices:\n- Adult (18+): NT$300\n- Student (with valid school ID): NT$200\n- Child (under 6): Free\nSpecial Offers:\n* Weekday Early Bird: 20% off all tickets bought before 10:30 a.m. (Tue.–Fri. only).\n* Family Bundle: 2 Adults + 2 Students = NT$850 (Available every open day).\nNotes: Outside food is not allowed inside the exhibition halls, but visitors may bring refillable water bottles. The penguin feeding show starts at 11:00 a.m. and 3:00 p.m."
                  }
                ]
              },
              stem: "Mr. and Mrs. Chen want to visit the aquarium on Saturday with their 14-year-old son (with his student ID) and their 4-year-old daughter. What is the lowest total price they need to pay?",
              options: [
                { label: "A", text: "NT$640" },
                { label: "B", text: "NT$800" },
                { label: "C", text: "NT$850" },
                { label: "D", text: "NT$900" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先盯附註排除不適用優惠：他們在週六（Saturday）造訪，故 Weekday Early Bird（限週二至週五）不適用！",
                  "逐人計算原價：2 位成人 = 300 × 2 = 600 元；14 歲兒子持學生證 = 200 元；4 歲女兒未滿 6 歲 = 免費（0 元）。合計 600 + 200 + 0 = NT$800。",
                  "比較套票：Family Bundle 要價 NT$850，比單買還貴 50 元，故最低總價為 NT$800。"
                ],
                conceptBasis: "會考票價圖表掃讀、附註例外條件排除與價格比較。",
                optionAnalysis: {
                  A: "錯誤：誤把限平日（Tue.–Fri.）的 20% off 早鳥優惠套用到週六（800 × 0.8 = 640）。",
                  B: "正確：2 成人 (600) + 1 學生 (200) + 1 幼童免費 (0) = NT$800，比家庭套票便宜。",
                  C: "錯誤：家庭套票為 2 成人＋2 學生 NT$850，此家僅有 1 名學生，買套票反而多付 50 元。",
                  D: "錯誤：計算錯誤（誤將 14 歲兒子算成人票或 4 歲女兒算半票）。"
                }
              }
            },
            {
              id: "jh9-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考克漏字實戰",
              passage: {
                title: "A Tiny Library Inside a Phone Booth",
                meta: "Original Cloze Reading | ~145 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Years ago, red public phone booths stood on almost every corner in small British towns. When smartphones became common, fewer people used pay phones, and many booths sat empty and rusty. Some towns planned to tear them down. (1)______, a group of villagers in Westbury came up with a clever plan: they bought their village's old phone booth for just one pound and turned it into the smallest library in the country! Today, wooden shelves line the glass walls, holding over one hundred books. Anyone can borrow a novel at any hour of the day. The booth is never locked, and visitors simply return books when they finish."
                  }
                ]
              },
              stem: "Which word best fits blank (1) in the passage?",
              options: [
                { label: "A", text: "Therefore" },
                { label: "B", text: "However" },
                { label: "C", text: "For example" },
                { label: "D", text: "Besides" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "比對前後句邏輯：前句說「有些城鎮打算把舊電話亭拆掉（tear them down）」；後句說「Westbury 的村民反而以一英鎊買下並改造成迷你圖書館」。",
                  "確認邏輯關係：前後為明顯「轉折對比」，且空格位於句首接逗點，故選 However。"
                ],
                conceptBasis: "克漏字前後句轉折訊號詞（However）判別。",
                optionAnalysis: {
                  A: "錯誤：Therefore 表因果「因此」，但保留改建並非拆除計畫的因果結果。",
                  B: "正確：However 表轉折「然而」，精準銜接拆除與改造的對比。",
                  C: "錯誤：For example 表舉例，後句並非「拆除電話亭」的例子。",
                  D: "錯誤：Besides 表同向補充「此外」，不合反轉語氣。"
                }
              }
            },
            {
              id: "jh9-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考語境猜字",
              passage: {
                title: "How Bees Cool Down Their Hives",
                meta: "Original Science Reading | ~175 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Inside a honeybee hive, temperature control is a matter of survival. Baby bees can only develop properly when the nursery stays close to 35°C. During scorching summer afternoons, when the outside air climbs above 40°C, worker bees launch an amazing natural air-conditioning system. First, dozens of bees fly out to collect tiny drops of water from ponds or wet leaves and spread them across the wax cells. Next, another team lines up at the hive entrance and fans their wings rapidly, pushing warm air out while pulling cooler air across the wet wax. As the water evaporates, the hive cools down within minutes—proving that tiny insects mastered climate engineering long before humans invented electric fans."
                  }
                ]
              },
              stem: "In the third sentence, what does the word 'scorching' most likely mean?",
              options: [
                { label: "A", text: "Extremely hot" },
                { label: "B", text: "Freezing cold" },
                { label: "C", text: "Quiet and peaceful" },
                { label: "D", text: "Rainy and foggy" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位上下文語境線索：scorching 修飾 summer afternoons，緊接著的同位時間子句寫道「when the outside air climbs above 40°C」，且後文蜜蜂啟動「降溫空調系統（air-conditioning system）」。",
                  "推斷詞義：氣溫飆破 40°C 且需降溫，故 scorching 意為「酷熱的（extremely hot）」。"
                ],
                conceptBasis: "語境猜字（Context Clues）數據與因果線索推論。",
                optionAnalysis: {
                  A: "正確：由氣溫超過 40°C 與蜜蜂降溫行為明確推知為「極度炎熱的」。",
                  B: "錯誤：與 40°C 酷暑語意完全相反。",
                  C: "錯誤：原文未提及安靜祥和，焦點在高溫環境。",
                  D: "錯誤：蜜蜂還要飛去池塘取水，顯見天氣並非下雨起霧。"
                }
              }
            },
            {
              id: "jh9-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考雙文本對讀",
              passage: {
                title: "Dual Texts: Should Public Parks Play Background Music?",
                meta: "Original Dual Texts | ~210 words",
                blocks: [
                  {
                    label: "Text A (City Park Committee)",
                    body: "Installing soft speakers along park walking trails has received warm feedback from many elderly visitors who exercise at dawn. Gentle instrumental music helps create a cheerful atmosphere and masks loud traffic noise from nearby roads. Because volume levels are kept low and speakers turn off automatically at 8:00 p.m., the system supports community enjoyment without disturbing nearby apartments."
                  },
                  {
                    label: "Text B (Local Birdwatcher's Blog)",
                    body: "While I appreciate the committee's effort to block highway noise, playing constant music in our riverside park misses the true value of green space. People visit parks to hear wind rustling through bamboo and birds calling from treetops. Worse still, wildlife biologists warn that continuous artificial sound forces songbirds to sing louder or leave the area altogether. Silence itself is a rare gift in a crowded city."
                  }
                ]
              },
              stem: "How does the writer of Text B respond to the argument in Text A?",
              options: [
                { label: "A", text: "By agreeing that speakers should stay on all night to help elderly visitors." },
                { label: "B", text: "By arguing that park music harms the natural soundscape and disturbs birds." },
                { label: "C", text: "By claiming that traffic noise from nearby roads does not exist." },
                { label: "D", text: "By suggesting that parks should replace bamboo trees with louder speakers." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "追蹤 Text B 轉折句：「While I appreciate the committee's effort to block highway noise, playing constant music... misses the true value of green space. ... continuous artificial sound forces songbirds to sing louder or leave the area altogether.」。",
                  "歸納反駁核心：Text B 雖肯定阻隔車聲的好意，但主張持續播放音樂破壞自然聲景且干擾鳥類。"
                ],
                conceptBasis: "Text A / Text B 雙文本立場交鋒與論點回應辨識。",
                optionAnalysis: {
                  A: "錯誤：Text B 反對在公園播放音樂，並非贊成徹夜開喇叭。",
                  B: "正確：精準對應 Text B 認為音樂剝奪自然風聲鳥鳴並迫使鳴禽離開的核心論點。",
                  C: "錯誤：Text B 開頭即肯定「阻隔公路噪音的用心」，並未否認車聲存在。",
                  D: "錯誤：與 Text B 保護自然生態的立場完全相反。"
                }
              }
            },
            {
              id: "jh9-2-u3-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Why 'Zero-Waste' Grocery Stores Face Mixed Results",
                meta: "Original Reading | ~220 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Over the past five years, packaging-free grocery stores—where shoppers bring their own jars to buy rice, beans, and soap by weight—have opened in major cities worldwide. Supporters praise these shops for slashing single-use plastic waste and encouraging customers to buy only the exact amount of food they need. In fact, several European chains reported cutting packaging waste by nearly sixty percent in their refill aisles. Nevertheless, operating a zero-waste store is far trickier than it looks. Without sealed factory wrappers, nuts and dried fruit spoil faster in humid climates, leading to unexpected food waste. Cleaning bulk bins daily also raises labor costs, which often makes loose products more expensive than packaged ones at regular supermarkets. For busy families on tight budgets, remembering to carry glass jars and paying extra can quickly become tiring. Therefore, retail experts suggest that zero-waste shopping works best not as an all-or-nothing lifestyle, but as a practical option alongside better recyclable packaging."
                  }
                ]
              },
              stem: "[超綱延伸] What is the author's overall attitude toward zero-waste grocery stores?",
              options: [
                { label: "A", text: "Completely angry because they charge too much money." },
                { label: "B", text: "Blindly enthusiastic, claiming they have already solved all plastic problems." },
                { label: "C", text: "Balanced and realistic, recognizing both their environmental benefits and practical limits." },
                { label: "D", text: "Indifferent, showing no interest in whether plastic waste decreases." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視文章結構：前半段肯定無包裝商店減少一次性塑膠與按需購買的環保優勢；中段以 Nevertheless 轉折，點出潮濕易腐壞、清潔人力成本與價格較高等實務限制；末段提出務實折衷建議（works best not as an all-or-nothing lifestyle, but as a practical option...）。",
                  "判定語氣：兼具正面肯定與現實限制分析，屬於典型「客觀平衡且務實（Balanced and realistic）」。"
                ],
                conceptBasis: "[超綱延伸] 作者語氣與態度（Tone & Attitude）判讀。",
                optionAnalysis: {
                  A: "錯誤：語氣極端（completely angry），作者並無憤怒情緒。",
                  B: "錯誤：作者明確列出諸多營運與保存難題，絕非盲目狂熱。",
                  C: "正確：正反兩面並陳並給出折衷結論，精準符合 balanced and realistic。",
                  D: "錯誤：作者引用數據與專家建議深入探討，絕非冷漠無感（indifferent）。"
                }
              }
            },
            {
              id: "jh9-2-u3-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接雙文本",
              passage: {
                title: "Dual Texts: AI Homework Helpers in Middle School",
                meta: "Original Dual Texts | ~235 words",
                blocks: [
                  {
                    label: "Text A (EdTech Columnist)",
                    body: "When used wisely, AI tutoring tools can act like a patient study partner available at 10:00 p.m. A student who gets stuck on an algebra step or an English grammar rule can ask for a hint and receive a step-by-step breakdown right away. For teens in rural towns where private tutors are scarce, this technology narrows the learning gap rather than widening it. The key is teaching students to ask 'Why does this step work?' instead of 'Give me the final answer.'"
                  },
                  {
                    label: "Text B (Ninth-Grade English Teacher)",
                    body: "I do not oppose AI tools in principle, and I have seen struggling students gain confidence when AI explains tough vocabulary clearly. My real concern is how easily teenagers skip the productive struggle of drafting their own sentences. Writing is not just producing a neat paragraph; it is how we train our minds to organize thoughts. If students let software polish every essay from the first draft, they may hand in spotless homework while quietly losing the skill to write independently during a paper-and-pencil exam."
                  }
                ]
              },
              stem: "[超綱延伸] Which statement would BOTH the columnist in Text A and the teacher in Text B most likely agree with?",
              options: [
                { label: "A", text: "AI tools should be permanently banned from all middle schools." },
                { label: "B", text: "AI can help students understand difficult concepts, but letting it do all the thinking is harmful." },
                { label: "C", text: "Paper-and-pencil exams are completely outdated and should be canceled." },
                { label: "D", text: "Only rural students should be permitted to use AI study partners." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "提取 Text A 核心：肯定 AI 逐步解題提示能幫助學習，但強調關鍵在於問「為什麼這步可行」，而非直接要答案（instead of 'Give me the final answer'）。",
                  "提取 Text B 核心：肯定 AI 解釋艱難字彙能幫助落後學生建立信心，但擔憂學生跳過獨立思考與寫作練習而喪失應考能力。",
                  "求取交集：雙方皆肯定 AI 的輔助理解價值，同時反對讓 AI 代勞思考。"
                ],
                conceptBasis: "[超綱延伸] 雙文本深層共識推論（Synthesis & Inference）。",
                optionAnalysis: {
                  A: "錯誤：兩位作者都不主張全面禁止（Text B 明確說 I do not oppose AI tools in principle）。",
                  B: "正確：精準概括兩篇文本在「善用理解輔助」與「避免取代獨立思考」上的高度共識。",
                  C: "錯誤：兩文皆未主張廢除紙筆測驗。",
                  D: "錯誤：Text A 舉偏鄉學生為例說明縮小差距，並未主張「只有」偏鄉生能用。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
