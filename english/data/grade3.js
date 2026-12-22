window.ENGLISH_DATA_G3 = {
  gradeId: "en3",
  gradeLabel: "高三選修與學測閱讀文法衝刺",
  semesters: [
    {
      semesterId: "en3-1",
      semesterLabel: "三上",
      bookTitle: "高三上：進階學術文法、字根字首與科普長篇閱讀",
      units: [
        {
          id: "en3-1-u1",
          gradeId: "en3",
          gradeLabel: "高三",
          semesterId: "en3-1",
          semesterLabel: "三上",
          bookLabel: "選修英文",
          track: "選修",
          code: "Ch1",
          title: "進階文法專題：省略、平行結構與準關係代名詞",
          subtitle: "as/but/than 準關代、比較級省略、Parallelism、Cleft & Fronting [超綱延伸]",
          examTags: ["學測綜合測驗", "分科測驗", "準關係代名詞", "平行結構", "分裂句"],
          summary: "本單元深入剖析高三學術英文最常考的高階句法：包含比較級與從屬子句中的結構省略（Ellipsis）、對等與相關連接詞的平行對稱原則（Parallelism）、準關係代名詞 as / than / but 的精準用法，以及強調焦點的分裂句（Cleft Sentences）與前移倒裝（Fronting）。",
          lessons: {
            basic: {
              focus: "掌握平行結構（Parallelism）與基本省略（Ellipsis）的核心規則，避開詞性不對稱失分。",
              keyPoints: [
                {
                  heading: "平行結構（Parallelism）：對等連接詞前後詞性與結構一致",
                  content: "當句子使用對等連接詞（and, but, or, nor）或相關連接詞（not only... but also..., either... or..., both... and..., rather than）連接兩個以上成分時，各成分必須在詞性與文法形式上對稱（例如皆為動名詞 V-ing、皆為不定詞 to V、皆為名詞子句）。違反平行結構是學測改錯與寫作最常見的扣分點。",
                  formula: "A + (and / or / but / rather than) + B  [A, B 同詞性／同結構]",
                  svgCaption: "平行結構對稱檢核圖：對等與相關連接詞",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#2563eb"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Parallelism 平行結構：天平兩端詞性必對稱</text><rect x="24" y="48" width="176" height="122" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="112" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">左端成分 A</text><text x="112" y="96" text-anchor="middle" font-size="11" fill="#334155">to analyze data</text><text x="112" y="118" text-anchor="middle" font-size="11" fill="#334155">not only concise</text><text x="112" y="140" text-anchor="middle" font-size="11" fill="#334155">reading journals</text><rect x="212" y="88" width="56" height="42" rx="8" fill="#1e40af"/><text x="240" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">and / or</text><text x="240" y="122" text-anchor="middle" font-size="10" fill="#bfdbfe">but also</text><rect x="280" y="48" width="176" height="122" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="368" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">右端成分 B（同形）</text><text x="368" y="96" text-anchor="middle" font-size="11" fill="#334155">(to) verify results</text><text x="368" y="118" text-anchor="middle" font-size="11" fill="#334155">but also persuasive</text><text x="368" y="140" text-anchor="middle" font-size="11" fill="#334155">writing critiques</text><line x1="200" y1="109" x2="210" y2="109" stroke="#2563eb" stroke-width="2"/><line x1="268" y1="109" x2="278" y2="109" stroke="#2563eb" stroke-width="2" marker-end="url(#en-en3-1-u1-b1-arr)"/><g class="svg-anno"><rect x="24" y="190" width="432" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">解題口訣：看到 and / or / rather than，立刻向前找「對齊基準點」</text><text x="240" y="229" text-anchor="middle" font-size="10" fill="#78350f">錯誤示範：She likes hiking, swimming, and to cycle. → 修正：cycling</text></g></svg>`
                },
                {
                  heading: "基本結構省略（Ellipsis）：避免重複的精簡原則",
                  content: "英文為求簡潔，常在從屬連接詞（when, while, if, though, unless）後省略「與主句相同的主詞＋be 動詞」，只保留分詞、形容詞或介系詞片語；而在對等句中，第二子句若重複相同動詞或助動詞，也可省略或以助動詞（do/does/did）與替代詞（that/those）代換。",
                  formula: "Conj. + (S + be) + V-ing / V-pp / Adj.  |  that (單數) / those (複數)",
                  svgCaption: "副詞子句與名詞片語省略機制圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0f766e"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Ellipsis 省略原則：刪除重複主詞與 be 動詞</text><rect x="24" y="48" width="432" height="54" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">完整原句：When [the sensor is] exposed to heat, it triggers an alarm.</text><text x="240" y="88" text-anchor="middle" font-size="11" fill="#0f766e">省略主詞＋be 動詞（前提：兩子句主詞一致）</text><line x1="240" y1="104" x2="240" y2="128" stroke="#0f766e" stroke-width="2" marker-end="url(#en-en3-1-u1-b2-arr)"/><rect x="24" y="132" width="432" height="44" rx="8" fill="#ccfbf1" stroke="#14b8a6" stroke-width="1.5"/><text x="240" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">精簡句：When exposed to heat, the sensor triggers an alarm.</text><g class="svg-anno"><rect x="24" y="194" width="432" height="46" rx="8" fill="#fee2e2" stroke="#ef4444"/><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：比較對象須同類！The climate here is milder than that of Taipei.</text><text x="240" y="231" text-anchor="middle" font-size="10" fill="#7f1d1d">不可漏寫 that（代表 the climate），否則變成「氣候」與「台北」錯位比較</text></g></svg>`
                }
              ],
              quickCheck: "判斷正誤：The salary of an engineer is higher than a teacher. 答案：錯誤，應改為 than that of a teacher，使比較對象對稱。"
            },
            standard: {
              focus: "精熟準關係代名詞 as / than / but 的句法功能，以及比較級與分詞結構中的進階省略。",
              keyPoints: [
                {
                  heading: "準關係代名詞（Quasi-Relative Pronouns）：as / than / but",
                  content: "as、than、but 原為連接詞，但在特定先行詞後可兼任「關係代名詞」與「連接詞」，在子句中充當主詞或受詞：(1) as 搭配 such / the same / as（如 such books as inspire us）；(2) than 搭配比較級（如 more funding than was expected）；(3) but 搭配否定先行詞（no / few / little），意為「沒有……不……（＝who... not）」。",
                  formula: "such/the same + N + as + (S) V  |  more N + than + V  |  no N + but + V",
                  svgCaption: "準關係代名詞 as / than / but 三軌句法對照圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">準關係代名詞三劍客：as / than / but</text><rect x="20" y="46" width="140" height="136" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="90" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">as 準關代</text><text x="90" y="90" text-anchor="middle" font-size="10" fill="#334155">先行詞：such / same</text><text x="90" y="112" text-anchor="middle" font-size="10" fill="#1e40af">Choose such tools</text><text x="90" y="128" text-anchor="middle" font-size="10" fill="#1e40af">as suit the task.</text><text x="90" y="156" text-anchor="middle" font-size="10" fill="#475569">as 當子句主詞</text><rect x="170" y="46" width="140" height="136" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">than 準關代</text><text x="240" y="90" text-anchor="middle" font-size="10" fill="#334155">先行詞：比較級名詞</text><text x="240" y="112" text-anchor="middle" font-size="10" fill="#065f46">more data than</text><text x="240" y="128" text-anchor="middle" font-size="10" fill="#065f46">was needed.</text><text x="240" y="156" text-anchor="middle" font-size="10" fill="#475569">than 當主詞(不加 it)</text><rect x="320" y="46" width="140" height="136" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/><text x="390" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">but 準關代</text><text x="390" y="90" text-anchor="middle" font-size="10" fill="#334155">先行詞：no / few</text><text x="390" y="112" text-anchor="middle" font-size="10" fill="#9d174d">There is no rule</text><text x="390" y="128" text-anchor="middle" font-size="10" fill="#9d174d">but has exceptions.</text><text x="390" y="156" text-anchor="middle" font-size="10" fill="#475569">but = that... not</text><g class="svg-anno"><rect x="20" y="196" width="440" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">必考辨析：the same... that（同一個物）vs. the same... as（同種類不同物）</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">且 than 作準關代時後面不可重複補虛主詞 it（誤：than it was expected）</text></g></svg>`
                },
                {
                  heading: "不定詞 to 的省略與助動詞替代（Pro-forms）",
                  content: "在學術與閱讀長句中，為避免重複整個動詞片語，常保留不定詞符號 to（稱作 stranded to），如 She wanted to attend, but couldn't afford to.；若原句含 be 動詞或 have，則保留 to be / to have。此外，so 與 not 可代替整個 that 子句（I believe so / I hope not）。",
                  formula: "want / hope / afford / ought + to [省略重複原形 V]  |  think / suppose + so / not",
                  svgCaption: "不定詞保留 to 與子句替代詞結構圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#4f46e5"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">動詞片語與子句省略：保留 to 與 so / not 替代</text><rect x="24" y="48" width="204" height="126" rx="8" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5"/><text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">不定詞保留 to</text><text x="126" y="96" text-anchor="middle" font-size="10" fill="#334155">A: Did you revise the draft?</text><text x="126" y="116" text-anchor="middle" font-size="10" fill="#3730a3">B: No, I meant to.</text><text x="126" y="138" text-anchor="middle" font-size="10" fill="#475569">含 be 動詞須留 to be：</text><text x="126" y="156" text-anchor="middle" font-size="10" fill="#3730a3">He isn't rich, nor wants to be.</text><rect x="252" y="48" width="204" height="126" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/><text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">so / not 替代 that 子句</text><text x="354" y="96" text-anchor="middle" font-size="10" fill="#334155">Will rates drop next year?</text><text x="354" y="116" text-anchor="middle" font-size="10" fill="#166534">肯定：I suppose so.</text><text x="354" y="138" text-anchor="middle" font-size="10" fill="#b91c1c">否定：I hope not. (無 don't hope so)</text><text x="354" y="156" text-anchor="middle" font-size="10" fill="#475569">if so / if not 銜接條件</text><g class="svg-anno"><rect x="24" y="192" width="432" height="48" rx="8" fill="#e0e7ff" stroke="#818cf8"/><text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">學測克漏字常考：hope / fear / be afraid 否定替代只用 not（如 I'm afraid not）</text><text x="240" y="230" text-anchor="middle" font-size="10" fill="#4338ca">不可寫成 I don't hope so 或 I am not afraid so</text></g></svg>`
                }
              ],
              quickCheck: "為何 There is no scientist but respects empirical evidence. 是肯定語意？答案：no... but 形成雙重否定（沒有科學家不尊重實證＝所有科學家都尊重實證）。"
            },
            advanced: {
              focus: "[超綱延伸] 掌握分裂句（It-cleft / Wh-cleft）與主題前移（Fronting）的資訊焦點操控，提升長難句解讀與 C1 寫作表現。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 分裂句（It-Cleft & Pseudo-Cleft）的焦點強調",
                  content: "It-cleft（It is/was + 焦點 + that/who...）可將主詞、受詞、時間或原因副詞子句拉到句首強調，注意當強調「時間／地點副詞」時連接詞仍用 that 而非 when/where（如 It was in 2021 that...）。Pseudo-cleft（What + S + V + is + 焦點）則常用於學術論說文突顯核心主張，若焦點為動作則 be 後可接 (to) V。",
                  formula: "It is/was + [Focus] + that/who...  |  What + S + V + is + [N / (to) V / that-clause]",
                  svgCaption: "[超綱延伸] It-Cleft 與 Wh-Cleft 資訊焦點結構圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#7c3aed"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">[超綱延伸] 分裂句（Cleft Sentences）雙軌聚焦</text><rect x="24" y="46" width="432" height="62" rx="8" fill="#ffffff" stroke="#a855f7" stroke-width="1.5"/><text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#6b21a8">1. It-Cleft（強調特定名詞／副詞／子句）</text><text x="240" y="86" text-anchor="middle" font-size="11" fill="#1e293b">It was [not until the audit ended] that the flaw emerged.</text><text x="240" y="102" text-anchor="middle" font-size="10" fill="#7e22ce">檢驗法：去掉 It was... that 後，剩餘詞彙可還原為完整正確句子</text><rect x="24" y="120" width="432" height="62" rx="8" fill="#ffffff" stroke="#6366f1" stroke-width="1.5"/><text x="240" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">2. Wh-Cleft / Pseudo-Cleft（強調動作或核心結論）</text><text x="240" y="160" text-anchor="middle" font-size="11" fill="#1e293b">What the committee did was (to) overhaul the protocol.</text><text x="240" y="176" text-anchor="middle" font-size="10" fill="#4338ca">What 子句當主詞（多配單數動詞 is/was），焦點置於句尾形成重音</text><g class="svg-anno"><rect x="24" y="196" width="432" height="44" rx="8" fill="#ede9fe" stroke="#8b5cf6"/><text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">高階陷阱：It was in Taipei THAT (不可用 where) we signed the treaty.</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#6d28d9">因為 in Taipei 是副詞片語，若改用 where 會誤變為形容詞子句</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 主題前移（Fronting）與主詞補語／分詞倒裝",
                  content: "在正式論說文或文學描寫中，作者常將形容詞補語、過去分詞、現在分詞或地方副詞移至句首，並觸發完全倒裝（V + S）以突顯視覺焦點或承接上文，例如：Equally crucial is the transparency of the algorithm. 或 Attached to the report are three appendices.。判讀時須往後尋找真正主詞以決定動詞單複數。",
                  formula: "[Adj. / V-pp / V-ing / Prep. Phrase] + be / V + Real Subject",
                  svgCaption: "[超綱延伸] 補語／分詞前移與主詞後置倒裝圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0284c7"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">[超綱延伸] Fronting 主題前移與完全倒裝</text><rect x="24" y="50" width="144" height="114" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><text x="96" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">前移焦點 (SC)</text><text x="96" y="100" text-anchor="middle" font-size="10" fill="#0f172a">Equally vital</text><text x="96" y="122" text-anchor="middle" font-size="10" fill="#0f172a">Buried beneath</text><text x="96" y="144" text-anchor="middle" font-size="10" fill="#0f172a">Standing at the gate</text><line x1="170" y1="107" x2="196" y2="107" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en3-1-u1-a2-arr)"/><rect x="200" y="76" width="68" height="62" rx="8" fill="#0369a1"/><text x="234" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Verb</text><text x="234" y="122" text-anchor="middle" font-size="10" fill="#bae6fd">依真主詞定數</text><line x1="270" y1="107" x2="296" y2="107" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en3-1-u1-a2-arr)"/><rect x="300" y="50" width="156" height="114" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="378" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#854d0e">真正主詞 (S)</text><text x="378" y="100" text-anchor="middle" font-size="10" fill="#0f172a">is the data's accuracy.</text><text x="378" y="122" text-anchor="middle" font-size="10" fill="#0f172a">were ancient relics.</text><text x="378" y="144" text-anchor="middle" font-size="10" fill="#0f172a">are two guards.</text><g class="svg-anno"><rect x="24" y="186" width="432" height="52" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">主詞動詞一致陷阱：不可被前移片語中的單數名詞誤導！</text><text x="240" y="226" text-anchor="middle" font-size="10" fill="#78350f">例：Attached to the email ARE (非 is) the revised budgets.</text></g></svg>`
                }
              ],
              quickCheck: "改寫為 It-cleft 強調時間子句：He didn't realize the danger until the sirens sounded. 答案：It was not until the sirens sounded that he realized the danger."
            }
          },
          confusions: [
            {
              title: "the same... as 與 the same... that 語意辨析",
              compareTable: {
                headers: ["比較維度", "the same + N + as", "the same + N + that"],
                rows: [
                  ["指涉對象", "同種類、同款式的「另一個」", "完全「同一個」實體"],
                  ["典型例句", "She bought the same laptop as I use.", "This is the same laptop that I lost yesterday."],
                  ["中文語意", "和我用的「同款」筆電", "就是我昨天弄丟的「那一台」筆電"]
                ]
              },
              trapAlert: "若句中出現 yesterday / last week 指向特定唯一物件（如遺失後找回），應選 that；若為兩人各擁有一件同款物品，則用 as。"
            },
            {
              title: "比較級準關代 than 後方不可補虛主詞 it",
              compareTable: {
                headers: ["項目", "正確寫法（than 作準關代）", "常見錯誤（誤加代名詞）"],
                rows: [
                  ["主詞功能", "more effort than was anticipated", "more effort than it was anticipated"],
                  ["受詞功能", "spend more money than is wise", "spend more money than it is wise"],
                  ["文法原理", "than 兼具連接詞與關係代名詞功能", "重複放入 it 造成雙主詞結構崩壞"]
                ]
              },
              trapAlert: "看到 more + N + than + be + V-pp 時，than 本身就是主詞，切勿順手填入 it 或 what。"
            }
          ],
          questions: [
            {
              id: "en-en3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創文法基礎題",
              stem: "To maintain long-term credibility, a journalist must verify sources, avoid sensationalism, and ______.",
              options: [
                { label: "A", text: "correcting errors transparently" },
                { label: "B", text: "to correct errors transparently" },
                { label: "C", text: "correct errors transparently" },
                { label: "D", text: "errors are corrected transparently" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "觀察對等連接詞 and 前方的結構：must verify sources, avoid sensationalism。",
                  "verify 與 avoid 皆為助動詞 must 後方的原形動詞（bare infinitive）。",
                  "依平行結構原則，and 後須接原形動詞 correct。"
                ],
                conceptBasis: "Parallelism（平行結構）：對等連接詞連接的並列成分須詞性與動詞形態一致。",
                optionAnalysis: {
                  A: "錯誤：動名詞 correcting 與前方原形動詞 verify / avoid 不平行。",
                  B: "錯誤：不定詞 to correct 多出 to，破壞 must 後接原形動詞的結構。",
                  C: "正確：原形動詞 correct 與 verify、avoid 形成完美三項平行結構。",
                  D: "錯誤：完整被動子句無法與前方的動詞片語並列。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創文法基礎題",
              stem: "Although ______ for its dense fog, the coastal town attracts thousands of photographers every winter.",
              options: [
                { label: "A", text: "known" },
                { label: "B", text: "knowing" },
                { label: "C", text: "it known" },
                { label: "D", text: "knows" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "還原完整副詞子句：Although the coastal town is known for its dense fog...",
                  "兩子句主詞皆為 the coastal town，可省略主詞與 be 動詞（the coastal town is）。",
                  "省略後僅保留過去分詞 known。"
                ],
                conceptBasis: "副詞子句省略（Ellipsis）：Conj. + (S + be) + V-pp。",
                optionAnalysis: {
                  A: "正確：保留過去分詞 known，表示「以濃霧聞名」（be known for）。",
                  B: "錯誤：現在分詞 knowing 表主動「知道」，與語意不合。",
                  C: "錯誤：保留主詞 it 卻省略 be 動詞，文法不完整。",
                  D: "錯誤：缺少主詞且語態為主動，不符合 be known for 用法。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創素養文法題",
              stem: "The pilot program consumed considerably more funding than ______ in the initial budget proposal.",
              options: [
                { label: "A", text: "it had been allocated" },
                { label: "B", text: "had been allocated" },
                { label: "C", text: "what had been allocated" },
                { label: "D", text: "allocating" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先行詞為比較級名詞片語 more funding，後方接準關係代名詞 than。",
                  "than 在此同時扮演連接詞與子句主詞（代表 funding），故後方直接接動詞片語。",
                  "資金是「被編列」，且動作早於過去式 consumed，須用過去完成被動 had been allocated。"
                ],
                conceptBasis: "準關係代名詞 than：more N + than + V（不重複加虛主詞 it）。",
                optionAnalysis: {
                  A: "錯誤：多餘的虛主詞 it 與準關代 than 衝突，造成主詞重複。",
                  B: "正確：than 直接充當主詞，搭配過去完成被動 had been allocated 語意精準。",
                  C: "錯誤：than 後不需再加複合關代 what。",
                  D: "錯誤：現在分詞 allocating 為主動且無限定動詞功能。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創文法辨析題",
              stem: "In the field of astrophysics, there is scarcely a widely accepted theory ______ eventually faces revision as telescopic instruments improve.",
              options: [
                { label: "A", text: "what" },
                { label: "B", text: "as" },
                { label: "C", text: "which" },
                { label: "D", text: "but" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "句首出現否定副詞 scarcely（幾乎沒有），主句呈現否定先行詞 scarcely a widely accepted theory。",
                  "句意為「在天體物理學中，幾乎沒有廣受認可的理論不曾隨著望遠鏡進步而面臨修正」。",
                  "準關係代名詞 but 用於否定先行詞後，等於 that... not，形成雙重否定表強烈肯定。"
                ],
                conceptBasis: "準關係代名詞 but（＝that/who... not），專門承接 no / scarcely / few 等否定先行詞。",
                optionAnalysis: {
                  A: "錯誤：what 不可接在已有先行詞 theory 之後。",
                  B: "錯誤：as 須搭配 such 或 the same 等先行詞，且不具否定意涵。",
                  C: "錯誤：填入 which 會變成「幾乎沒有理論面臨修正」，與科學發展常識及句意相反。",
                  D: "正確：but 兼表關係代名詞與否定意涵（that does not），完美表達「無一例外皆會面臨修正」。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀語法題組",
              passage: {
                title: "Architectural Minimalism and Structural Honesty",
                meta: "100% 原創建築美學短評（約165字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Modern minimalist architecture is frequently misunderstood as an exercise in mere austerity. In truth, what distinguishes enduring minimalist spaces from sterile concrete boxes is not the absence of ornament, but the deliberate clarity of proportion and light. Architects working in this tradition choose such materials as reveal their natural aging over decades—untreated cedar, brushed limestone, and weathered steel. Rather than concealing structural joints behind decorative panels, they expose load-bearing beams so that visitors immediately grasp how gravity travels through the building. Yet minimalist construction often demands far greater precision than is commonly assumed; a single millimeter of misalignment, easily hidden beneath traditional molding, becomes glaringly obvious on an unadorned wall. Consequently, there is rarely a minimalist landmark but relies on master craftsmanship behind its seemingly effortless geometry."
                  }
                ]
              },
              stem: "According to the passage, why does minimalist architecture require greater precision than commonly assumed?",
              options: [
                { label: "A", text: "Because minimalists refuse to use durable materials like steel or limestone." },
                { label: "B", text: "Because traditional decorative panels are no longer available to modern builders." },
                { label: "C", text: "Because structural flaws cannot be masked by ornamental trim on plain surfaces." },
                { label: "D", text: "Because minimalist buildings must resist stronger gravitational forces than other styles." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位原文第五句：Yet minimalist construction often demands far greater precision than is commonly assumed。",
                  "分號後解釋原因：a single millimeter of misalignment, easily hidden beneath traditional molding, becomes glaringly obvious on an unadorned wall。",
                  "意即「極微小的誤差無法像傳統建築那樣靠飾條遮掩，在素面牆上會一覽無遺」。"
                ],
                conceptBasis: "閱讀細節定位與準關代 than 比較句解讀。",
                optionAnalysis: {
                  A: "錯誤：原文明確指出建築師選用 limestone 與 weathered steel。",
                  B: "錯誤：原文未說裝飾板已絕跡，而是建築師刻意不以裝飾板遮蓋接縫。",
                  C: "正確：精準同義改寫 unadorned wall 無法隱藏 misalignment 的核心原因。",
                  D: "錯誤：原文只說讓訪客看見重力如何傳導，未說需承受更強重力。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀語法題組",
              passage: {
                title: "Architectural Minimalism and Structural Honesty",
                meta: "100% 原創建築美學短評（約165字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Modern minimalist architecture is frequently misunderstood as an exercise in mere austerity. In truth, what distinguishes enduring minimalist spaces from sterile concrete boxes is not the absence of ornament, but the deliberate clarity of proportion and light. Architects working in this tradition choose such materials as reveal their natural aging over decades—untreated cedar, brushed limestone, and weathered steel. Rather than concealing structural joints behind decorative panels, they expose load-bearing beams so that visitors immediately grasp how gravity travels through the building. Yet minimalist construction often demands far greater precision than is commonly assumed; a single millimeter of misalignment, easily hidden beneath traditional molding, becomes glaringly obvious on an unadorned wall. Consequently, there is rarely a minimalist landmark but relies on master craftsmanship behind its seemingly effortless geometry."
                  }
                ]
              },
              stem: "What does the final sentence of the passage ('there is rarely a minimalist landmark but relies on master craftsmanship') imply?",
              options: [
                { label: "A", text: "Almost every acclaimed minimalist landmark depends heavily on highly skilled workmanship." },
                { label: "B", text: "Very few minimalist landmarks are built by experienced craftspeople." },
                { label: "C", text: "Master craftspeople generally oppose the geometric simplicity of minimalist buildings." },
                { label: "D", text: "Minimalist landmarks rarely achieve a sense of effortless geometry." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "解析句法結構：rarely a minimalist landmark + but (＝that does not) + relies on master craftsmanship。",
                  "rarely... but 構成雙重否定，意為「幾乎沒有極簡地標不仰賴大師級工藝」。",
                  "轉化為正面肯定語意：幾乎每一座極簡建築地標都高度仰賴精湛工藝。"
                ],
                conceptBasis: "準關係代名詞 but 的雙重否定語意解讀。",
                optionAnalysis: {
                  A: "正確：準確還原 rarely... but 的強烈肯定語意。",
                  B: "錯誤：誤把雙重否定當成單純否定，完全曲解文意。",
                  C: "錯誤：原文未提及工匠反對極簡幾何。",
                  D: "錯誤：原文肯定其展現了 seemingly effortless geometry，只是背後靠精湛工藝支撐。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階句法題",
              passage: {
                title: "The Turning Point in Deep-Sea Hydrothermal Research",
                meta: "100% 原創海洋科學短文（約155字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "For much of the twentieth century, marine biologists assumed that all complex food webs on Earth ultimately depended on sunlight and photosynthesis. Equally entrenched was the belief that the abyssal ocean floor remained a barren desert devoid of dense ecosystems. It was not until 1977, when a deep-sea submersible surveyed the Galápagos Rift, that researchers encountered towering chimneys venting mineral-rich water heated to over 300 degrees Celsius. Clustered around these hydrothermal vents were giant tube worms, blind shrimp, and chemosynthetic bacteria thriving in complete darkness. What stunned the scientific community most was not merely the existence of life at crushing pressures, but the realization that microbes could convert hydrogen sulfide directly into organic energy without a single photon of sunlight."
                  }
                ]
              },
              stem: "[超綱延伸] Which grammatical explanation accurately accounts for the plural verb 'were' in the sentence 'Clustered around these hydrothermal vents were giant tube worms, blind shrimp, and chemosynthetic bacteria'?",
              options: [
                { label: "A", text: "The verb agrees with the plural noun 'vents' located immediately before it." },
                { label: "B", text: "The past participle phrase is fronted for emphasis, placing the compound plural subject after the verb." },
                { label: "C", text: "It is a subjunctive mood form expressing a hypothetical scientific scenario." },
                { label: "D", text: "The word 'Clustered' functions as a plural collective noun serving as the subject." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "還原正常語序：Giant tube worms, blind shrimp, and chemosynthetic bacteria were clustered around these hydrothermal vents.",
                  "句首的過去分詞片語 Clustered around these hydrothermal vents 被前移（Fronting），引發完全倒裝（V + S）。",
                  "因此動詞 were 的真正主詞位於其後，為三個複數名詞組成的複合主詞，而非前方的 vents。"
                ],
                conceptBasis: "Fronting（主題前移）與完全倒裝的主詞動詞一致規則。",
                optionAnalysis: {
                  A: "錯誤：vents 是介系詞 around 的受詞，絕非句子主詞。",
                  B: "正確：精準指出過去分詞片語前移導致倒裝，動詞與後置複數主詞一致。",
                  C: "錯誤：本文描述 1977 年真實歷史發現，為直述過去式，非假設語氣。",
                  D: "錯誤：Clustered 為過去分詞補語，不能當作名詞主詞。"
                }
              }
            },
            {
              id: "en-en3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階句法題",
              passage: {
                title: "The Turning Point in Deep-Sea Hydrothermal Research",
                meta: "100% 原創海洋科學短文（約155字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "For much of the twentieth century, marine biologists assumed that all complex food webs on Earth ultimately depended on sunlight and photosynthesis. Equally entrenched was the belief that the abyssal ocean floor remained a barren desert devoid of dense ecosystems. It was not until 1977, when a deep-sea submersible surveyed the Galápagos Rift, that researchers encountered towering chimneys venting mineral-rich water heated to over 300 degrees Celsius. Clustered around these hydrothermal vents were giant tube worms, blind shrimp, and chemosynthetic bacteria thriving in complete darkness. What stunned the scientific community most was not merely the existence of life at crushing pressures, but the realization that microbes could convert hydrogen sulfide directly into organic energy without a single photon of sunlight."
                  }
                ]
              },
              stem: "[超綱延伸] Which of the following sentences is NOT grammatically accurate when applying cleft or fronting structures to the ideas in the passage?",
              options: [
                { label: "A", text: "It was in 1977 that researchers first documented ecosystems around hydrothermal vents." },
                { label: "B", text: "What overturned twentieth-century biological assumptions was the discovery of chemosynthetic bacteria." },
                { label: "C", text: "Equally remarkable was the microbes' ability to harness hydrogen sulfide without sunlight." },
                { label: "D", text: "It was at the Galápagos Rift where the submersible discovered towering mineral chimneys." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視分裂句（It-cleft）規則：當強調介系詞地點片語（at the Galápagos Rift）時，連接詞必須用 that，不可用 where。",
                  "若寫成 It was at the Galápagos Rift where...，去掉 It was... where 後會缺乏正確的分裂句框架。",
                  "其餘三句分別正確運用 It-cleft（in 1977 + that）、Wh-cleft（What... was）與形容詞補語前移倒裝（Equally remarkable was...）。"
                ],
                conceptBasis: "It-Cleft 強調時間／地點副詞片語時須用 that 而非 when / where。",
                optionAnalysis: {
                  A: "不選（本項符合文意）：正確使用 It was + 時間副詞片語 + that 的分裂句結構。",
                  B: "不選（本項符合文意）：正確使用 Wh-cleft（What 子句當單數主詞配 was）。",
                  C: "不選（本項符合文意）：正確使用形容詞補語前移倒裝（Equally remarkable was + 單數主詞）。",
                  D: "正確（本項敘述錯誤／不符合文意）：It-cleft 強調介系詞地點片語 at the Galápagos Rift 時，後方應接 that 而非 where。"
                }
              }
            }
          ]
        },
        {
          id: "en3-1-u2",
          gradeId: "en3",
          gradeLabel: "高三",
          semesterId: "en3-1",
          semesterLabel: "三上",
          bookLabel: "選修英文",
          track: "選修",
          code: "Ch2",
          title: "構詞學字根字首、熟詞僻義與語境猜字",
          subtitle: "CEFR B2–C1 高頻拉丁希臘字根字首、詞類轉化與語境詞義推斷",
          examTags: ["學測詞彙題", "字根字首", "熟詞僻義", "語境猜字"],
          summary: "面對學測與分科測驗 4500–7000 字以上的學術詞彙，死背單字表效率極低。本單元建立系統化的拉丁希臘字根字首拆解能力（Morphology），破解「一字多義與熟詞僻義（Polysemy）」，並訓練運用語境線索（對比、同義重述、因果推論）秒猜陌生 C1 單字。",
          lessons: {
            basic: {
              focus: "認識高頻字首（方向／否定）與字尾（詞性標記），快速拆解陌生多音節單字。",
              keyPoints: [
                {
                  heading: "方向與否定字首：決定單字的語意極性與空間方向",
                  content: "英文學術單字約有 60% 源自拉丁與希臘語。字首（Prefix）主要改變語意而不改變詞性：例如否定與反轉字首（un-, in-/im-/il-/ir-, dis-, contra-/counter-）、空間方向字首（ex- 出、in- 入、trans- 跨、sub- 下、inter- 之間、pre- 前、post- 後）。掌握字首可瞬間判斷詞彙正負態度。",
                  formula: "Prefix (語意/方向) + Root (核心義) + Suffix (詞性) = Academic Word",
                  svgCaption: "字首＋字根＋字尾三段構詞拆解圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0f766e"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Morphology 構詞拆解：三段組裝法</text><rect x="24" y="50" width="128" height="114" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="88" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Prefix 字首</text><text x="88" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">in- / un- / dis-</text><text x="88" y="114" text-anchor="middle" font-size="10" fill="#334155">否定、相反</text><text x="88" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">trans- / inter-</text><text x="88" y="152" text-anchor="middle" font-size="10" fill="#334155">跨越、彼此之間</text><rect x="176" y="50" width="128" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Root 字根</text><text x="240" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">spect (看)</text><text x="240" y="114" text-anchor="middle" font-size="10" fill="#334155">inspect / prospect</text><text x="240" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">dict (說)</text><text x="240" y="152" text-anchor="middle" font-size="10" fill="#334155">predict / contradict</text><rect x="328" y="50" width="128" height="114" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><text x="392" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">Suffix 字尾</text><text x="392" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">-tion / -ity (名詞)</text><text x="392" y="114" text-anchor="middle" font-size="10" fill="#334155">clarification</text><text x="392" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">-ous / -ive (形容詞)</text><text x="392" y="152" text-anchor="middle" font-size="10" fill="#334155">ambiguous</text><g class="svg-anno"><rect x="24" y="186" width="432" height="52" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">實戰拆字範例：un- (不) + pre- (前) + ced (走) + -ent-ed → unprecedented</text><text x="240" y="226" text-anchor="middle" font-size="10" fill="#334155">字面「未曾走在前頭的」→ 史無前例的、空前的（學測高頻 C1 詞彙）</text></g></svg>`
                },
                {
                  heading: "拉丁希臘核心字根家族：一組字根串起十個單字",
                  content: "學測高頻核心字根包括：tract（拉：extract, retract, distract）、mit/miss（送：emit, transmit, omit）、vert/vers（轉：avert, revert, versatile）、scrib/script（寫：prescribe, inscribe, transcript）、rupt（破：disrupt, abrupt, bankrupt）、cred（信：credible, credential, incredulous）。以字根串聯可大幅降低記憶負荷。",
                  formula: "Root Family: prefix + vert (轉) → avert (轉開/避免), revert (轉回), convert (轉化)",
                  svgCaption: "字根輻射記憶樹：以 vert/vers (轉) 與 tract (拉) 為例",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">字根輻射記憶網：vert / vers（轉向）</text><circle cx="240" cy="116" r="34" fill="#1e40af"/><text x="240" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">vert/vers</text><text x="240" y="129" text-anchor="middle" font-size="10" fill="#bfdbfe">turn 轉</text><line x1="208" y1="102" x2="148" y2="74" stroke="#64748b" stroke-width="1.5"/><rect x="24" y="50" width="124" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="86" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">a-vert (轉開)</text><text x="86" y="85" text-anchor="middle" font-size="10" fill="#334155">避免危機、轉移視線</text><line x1="208" y1="130" x2="148" y2="156" stroke="#64748b" stroke-width="1.5"/><rect x="24" y="136" width="124" height="44" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="86" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">re-vert (轉回)</text><text x="86" y="171" text-anchor="middle" font-size="10" fill="#334155">回復原狀、重提</text><line x1="272" y1="102" x2="332" y2="74" stroke="#64748b" stroke-width="1.5"/><rect x="332" y="50" width="124" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="394" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">di-verse (轉散)</text><text x="394" y="85" text-anchor="middle" font-size="10" fill="#334155">多元的、各異的</text><line x1="272" y1="130" x2="332" y2="156" stroke="#64748b" stroke-width="1.5"/><rect x="332" y="136" width="124" height="44" rx="8" fill="#fdf2f8" stroke="#ec4899"/><text x="394" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">sub-vert (下翻)</text><text x="394" y="171" text-anchor="middle" font-size="10" fill="#334155">顛覆、破壞制度</text><g class="svg-anno"><rect x="24" y="198" width="432" height="42" rx="8" fill="#e0e7ff" stroke="#818cf8"/><text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">延伸字：versatile（多才多藝的＝能靈活轉向各種領域）</text><text x="240" y="233" text-anchor="middle" font-size="10" fill="#4338ca">controversy（contra 對立＋vers 轉 → 意見相左 → 爭議）</text></g></svg>`
                }
              ],
              quickCheck: "利用字根 rupt（破）推測：abrupt 與 disrupt 的差異？答案：ab-（離）+ rupt → 突然中斷的／唐突的；dis-（分散）+ rupt → 擾亂、中斷秩序。"
            },
            standard: {
              focus: "攻克學測高頻「熟詞僻義（Polysemy）」與「四大語境猜字訊號」。",
              keyPoints: [
                {
                  heading: "熟詞僻義與詞類轉化：跳脫國中第一印象詞義",
                  content: "學測閱讀與克漏字極愛考「看似簡單卻作動詞或學術義」的熟詞僻義。例如：address（演說／處理問題）、harbor（港口／心懷怨恨或庇護）、weather（天氣／平安度過難關）、yield（產出／屈服讓步）、champion（冠軍／大力倡導支持）、book（書／預訂或起訴）、table（桌子／擱置或提交議案）。",
                  formula: "Familiar Word + Academic Context → Secondary Verb / Figurative Meaning",
                  svgCaption: "高頻熟詞僻義對照矩陣：日常義 vs. 學測學術義",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">熟詞僻義（Polysemy）：日常義 vs. 學測進階義</text><rect x="20" y="46" width="100" height="28" rx="4" fill="#1e293b"/><text x="70" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">單字</text><rect x="124" y="46" width="144" height="28" rx="4" fill="#475569"/><text x="196" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">日常基礎義</text><rect x="272" y="46" width="188" height="28" rx="4" fill="#0f766e"/><text x="366" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">學測／分科高階義</text><rect x="20" y="78" width="440" height="26" rx="4" fill="#ffffff" stroke="#e2e8f0"/><text x="70" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">address</text><text x="196" y="95" text-anchor="middle" font-size="10" fill="#475569">地址 (n.)</text><text x="366" y="95" text-anchor="middle" font-size="10" fill="#0f766e">處理、解決；向……發表演說 (v.)</text><rect x="20" y="108" width="440" height="26" rx="4" fill="#f1f5f9" stroke="#e2e8f0"/><text x="70" y="125" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">weather</text><text x="196" y="125" text-anchor="middle" font-size="10" fill="#475569">天氣 (n.)</text><text x="366" y="125" text-anchor="middle" font-size="10" fill="#0f766e">平安度過難關；風化 (v.)</text><rect x="20" y="138" width="440" height="26" rx="4" fill="#ffffff" stroke="#e2e8f0"/><text x="70" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">harbor</text><text x="196" y="155" text-anchor="middle" font-size="10" fill="#475569">港口 (n.)</text><text x="366" y="155" text-anchor="middle" font-size="10" fill="#0f766e">心懷(疑慮/怨恨)；窩藏庇護 (v.)</text><rect x="20" y="168" width="440" height="26" rx="4" fill="#f1f5f9" stroke="#e2e8f0"/><text x="70" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">champion</text><text x="196" y="185" text-anchor="middle" font-size="10" fill="#475569">冠軍 (n.)</text><text x="366" y="185" text-anchor="middle" font-size="10" fill="#0f766e">大力倡導、捍衛理念 (v.)</text><g class="svg-anno"><rect x="20" y="204" width="440" height="38" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">判讀心法：先看句中詞性位置（如主詞後缺動詞），再由受詞推敲引申義</text><text x="240" y="235" text-anchor="middle" font-size="10" fill="#78350f">例：weather the economic storm（度過經濟風暴）、harbor doubts（心存疑慮）</text></g></svg>`
                },
                {
                  heading: "四大語境猜字法（Context Clues）：不查字典精準推義",
                  content: "遇到生字時，依序掃描四類語境線索：(1) 定義與同位語（破折號 —、逗號、or、namely）；(2) 轉折對比（while, whereas, unlike, rather than，前後語意相反）；(3) 舉例列舉（such as, including，從具體例子反推上位概念）；(4) 因果推論（consequently, therefore，由結果反推原因詞義）。",
                  formula: "Context Clues = Definition (— / or) + Contrast (whereas) + Example + Cause-Effect",
                  svgCaption: "四大語境猜字訊號儀表板",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Context Clues 四大語境猜字訊號</text><rect x="24" y="46" width="208" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="128" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. 同位語／定義線索</text><text x="128" y="86" text-anchor="middle" font-size="10" fill="#334155">訊號：— , or, that is, namely</text><text x="128" y="102" text-anchor="middle" font-size="10" fill="#1e40af">ephemeral—lasting only a day</text><rect x="248" y="46" width="208" height="66" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/><text x="352" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">2. 對比／反義線索</text><text x="352" y="86" text-anchor="middle" font-size="10" fill="#334155">訊號：whereas, unlike, yet</text><text x="352" y="102" text-anchor="middle" font-size="10" fill="#991b1b">Unlike his frugal brother, X...</text><rect x="24" y="122" width="208" height="66" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="128" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">3. 舉例／上位詞線索</text><text x="128" y="162" text-anchor="middle" font-size="10" fill="#334155">訊號：such as, e.g., including</text><text x="128" y="178" text-anchor="middle" font-size="10" fill="#065f46">legumes such as peas &amp; beans</text><rect x="248" y="122" width="208" height="66" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="352" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">4. 因果／邏輯線索</text><text x="352" y="162" text-anchor="middle" font-size="10" fill="#334155">訊號：so, thus, because</text><text x="352" y="178" text-anchor="middle" font-size="10" fill="#854d0e">X noise → had to cover ears</text><g class="svg-anno"><rect x="24" y="200" width="432" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">實戰步驟：先定詞性 → 再判正負極性（＋/－）→ 找同義或反義錨點</text><text x="240" y="233" text-anchor="middle" font-size="10" fill="#475569">80% 的閱讀測驗詞義題，答案就藏在目標字前後兩句之內</text></g></svg>`
                }
              ],
              quickCheck: "讀句猜字：Though the draft appeared meticulous at first glance, closer inspection revealed several glaring omissions. 推測 meticulous 意思？答案：一絲不苟的、極其細心的（由 Though 對比後方的 glaring omissions「明顯遺漏」反推）。"
            },
            advanced: {
              focus: "[超綱延伸] 辨析容易混淆的拉丁同源近似字（Confusable Cognates）與語氣強度光譜（Semantic Gradation）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 拉丁同源易混淆詞組（Paronyms & Cognates）",
                  content: "源自同一拉丁字根但字尾不同的詞組，往往意義天差地遠，是分科測驗與 C1 閱讀的經典殺手：disinterested（公正無私的）vs. uninterested（沒興趣的）；ingenious（足智多謀的）vs. ingenuous（天真無邪的）；credible（可信的）vs. credulous（輕信的）；exhaustive（詳盡徹底的）vs. exhausting（令人精疲力竭的）；complimentary（免費的／讚美的）vs. complementary（互補的）。",
                  formula: "Same Root + Different Suffix = Divergent Meaning (e.g., cred-ible vs. cred-ulous)",
                  svgCaption: "[超綱延伸] C1 易混淆同源字組精準對照圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">[超綱延伸] 同源易混淆字組（Confusable Cognates）</text><rect x="20" y="46" width="214" height="142" rx="8" fill="#ffffff" stroke="#8b5cf6" stroke-width="1.5"/><text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">A 組（客觀／能力／徹底）</text><text x="127" y="92" text-anchor="middle" font-size="10" fill="#1e293b">disinterested（公正無私）</text><text x="127" y="114" text-anchor="middle" font-size="10" fill="#1e293b">credible（值得信賴的）</text><text x="127" y="136" text-anchor="middle" font-size="10" fill="#1e293b">exhaustive（詳盡無遺的）</text><text x="127" y="158" text-anchor="middle" font-size="10" fill="#1e293b">ingenious（巧思的、機敏的）</text><text x="127" y="178" text-anchor="middle" font-size="10" fill="#1e293b">complementary（互補的）</text><rect x="246" y="46" width="214" height="142" rx="8" fill="#ffffff" stroke="#ec4899" stroke-width="1.5"/><text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">B 組（冷漠／輕信／疲憊）</text><text x="353" y="92" text-anchor="middle" font-size="10" fill="#1e293b">uninterested（毫無興趣）</text><text x="353" y="114" text-anchor="middle" font-size="10" fill="#1e293b">credulous（輕易相信人的）</text><text x="353" y="136" text-anchor="middle" font-size="10" fill="#1e293b">exhausting（令人疲憊的）</text><text x="353" y="158" text-anchor="middle" font-size="10" fill="#1e293b">ingenuous（天真坦率的）</text><text x="353" y="178" text-anchor="middle" font-size="10" fill="#1e293b">complimentary（免費／讚美）</text><g class="svg-anno"><rect x="20" y="200" width="440" height="42" rx="8" fill="#ede9fe" stroke="#a78bfa"/><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">字根記憶法：dis-interested = 抽離私利 (interest) → 公正中立的法官</text><text x="240" y="234" text-anchor="middle" font-size="10" fill="#6d28d9">complement (含 e) 與 complete 同源 → 補全、互補</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 語義強弱光譜（Connotation & Register）",
                  content: "中文翻譯相同的英文單字，在褒貶色彩（Connotation）與語體正式度（Register）上差異極大。例如「固執／堅持」光譜：resolute（堅定的，褒義）→ persistent（堅持不懈，中性偏褒）→ obstinate（頑固的，貶義）→ dogmatic（教條獨斷的，強貶義）。辨別選項語氣強弱，是攻克閱讀作者態度題與克漏字高階詞彙的決勝關鍵。",
                  formula: "Positive (resolute / frugal) ↔ Neutral (firm / economical) ↔ Negative (obstinate / stingy)",
                  svgCaption: "[超綱延伸] 詞彙褒貶色彩與語氣強度光譜圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><linearGradient id="en-en3-1-u2-a2-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#10b981"/><stop offset="50%" stop-color="#eab308"/><stop offset="100%" stop-color="#ef4444"/></linearGradient></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">[超綱延伸] 語義褒貶光譜（Connotation Spectrum）</text><rect x="30" y="54" width="420" height="14" rx="7" fill="url(#en-en3-1-u2-a2-grad)"/><text x="56" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">褒義 Positive</text><text x="240" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">中性 Neutral</text><text x="424" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">貶義 Negative</text><rect x="24" y="98" width="136" height="84" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="92" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">frugal (節儉的)</text><text x="92" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">resolute (果斷的)</text><text x="92" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">candid (坦誠的)</text><rect x="172" y="98" width="136" height="84" rx="8" fill="#fefce8" stroke="#eab308"/><text x="240" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">economical (經濟的)</text><text x="240" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">firm (堅定的)</text><text x="240" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">direct (直接的)</text><rect x="320" y="98" width="136" height="84" rx="8" fill="#fef2f2" stroke="#ef4444"/><text x="388" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">stingy (吝嗇的)</text><text x="388" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">obstinate (頑固的)</text><text x="388" y="162" text-anchor="middle" font-size="10" fill="#991b1b" font-weight="700">blunt (生硬唐突的)</text><g class="svg-anno"><rect x="24" y="196" width="432" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">寫作與解題應用：中文都叫「省錢」，讚美理財用 frugal，批評小氣用 stingy</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#475569">切忌只背中文單一翻譯而忽略語境褒貶</text></g></svg>`
                }
              ],
              quickCheck: "法庭仲裁員應該具備 disinterested 還是 uninterested 的態度？答案：disinterested（公正無私、不涉私利）；若填 uninterested 則變成對案件漠不關心。"
            }
          },
          confusions: [
            {
              title: "in- / im- 字首的雙重功能：否定 vs. 向內",
              compareTable: {
                headers: ["功能分類", "代表單字與拆解", "易錯警示"],
                rows: [
                  ["否定（not）", "incredible（不可信）、impartial（不偏頗）", "常附於形容詞前改變正負極性"],
                  ["向內／使成為", "inflammable（易燃的）、invaluable（無價的）", "inflammable = flammable（皆表易燃！）"],
                  ["極致加強", "invaluable = 價值無法估算（極珍貴）", "切勿誤認 invaluable 為「沒有價值」"]
                ]
              },
              trapAlert: "invaluable（無價的）與 priceless（極珍貴的）皆為強烈褒義；真正表示「毫無價值」的是 worthless 或 valueless。"
            },
            {
              title: "yield 與 weather 作為動詞的熟詞僻義",
              compareTable: {
                headers: ["單字", "常見名詞義", "學測高頻動詞義與例句"],
                rows: [
                  ["yield", "產量、報酬率", "1. 產生（yield results）；2. 屈服（yield to pressure）"],
                  ["weather", "天氣、氣象", "平安度過（weather a crisis）；受風雨侵蝕"],
                  ["scale", "規模、天平、鱗片", "攀登（scale a peak）；按比例縮放（scale up）"]
                ]
              },
              trapAlert: "yield 後接直接受詞（yield data）多為「產生」；若接介系詞 to（yield to temptation）則為「屈服、讓步」。"
            }
          ],
          questions: [
            {
              id: "en-en3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "字根構詞基礎題",
              stem: "Based on the Latin prefix 'contra-' (against) and the root 'dict' (say), what does the verb 'contradict' mean in the sentence 'The witness's second statement contradicted her earlier testimony'?",
              options: [
                { label: "A", text: "Repeated word for word" },
                { label: "B", text: "Spoke against or directly conflicted with" },
                { label: "C", text: "Translated into another language" },
                { label: "D", text: "Predicted accurately in advance" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "拆解字首 contra-（相反、對立）與字根 dict（說，同 dictate / dictionary）。",
                  "字面義為「反著說」，引申為「與……矛盾、反駁」。",
                  "對應句意：證人的第二次陳述與先前證詞相牴觸。"
                ],
                conceptBasis: "拉丁字首 contra-（反對）＋字根 dict（說）。",
                optionAnalysis: {
                  A: "錯誤：逐字重複無「對立」之意。",
                  B: "正確：精準對應 contra-（反對）與 dict（說）的結合義「相牴觸／反駁」。",
                  C: "錯誤：翻譯對應字首 trans-（跨越），非 contra-。",
                  D: "錯誤：預測為 predict（pre- 事先＋dict 說）。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "字根構詞基礎題",
              stem: "A sudden power outage at the regional substation ______ commuter rail services for nearly three hours.",
              options: [
                { label: "A", text: "disrupted" },
                { label: "B", text: "inscribed" },
                { label: "C", text: "prescribed" },
                { label: "D", text: "subscribed" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "句意為「區域變電所突發停電，使通勤鐵路服務中斷／擾亂了近三小時」。",
                  "字根 rupt 表「破裂、中斷」，加上字首 dis-（分散）形成 disrupt（擾亂、中斷）。",
                  "其餘三項皆含字根 scrib（寫），語意完全不符。"
                ],
                conceptBasis: "字根 rupt（破）vs. scrib（寫）的詞義區辨。",
                optionAnalysis: {
                  A: "正確：disrupt（擾亂、中斷）完美搭配 commuter rail services。",
                  B: "錯誤：inscribe 意為「銘刻、題寫」。",
                  C: "錯誤：prescribe 意為「開立處方、規定」。",
                  D: "錯誤：subscribe 意為「訂閱、贊同」。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "熟詞僻義測驗",
              stem: "Despite a severe drop in global exports, the family-owned manufacturer managed to ______ the downturn by diversifying into medical components.",
              options: [
                { label: "A", text: "harbor" },
                { label: "B", text: "table" },
                { label: "C", text: "weather" },
                { label: "D", text: "address" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "句意為「儘管全球出口驟降，這家家族製造商透過轉型醫療零組件，設法度過了景氣低迷」。",
                  "weather 作及物動詞時具熟詞僻義「經受住、平安度過（風暴／危機／衰退）」。",
                  "搭配 the downturn / the storm 為學測高頻動詞搭配。"
                ],
                conceptBasis: "熟詞僻義：weather (v.) 平安度過難關。",
                optionAnalysis: {
                  A: "錯誤：harbor 作動詞意為「心懷（疑慮／怨恨）」或「窩藏」，與度過衰退不符。",
                  B: "錯誤：table 作動詞意為「擱置議案（美式）」或「提交討論（英式）」。",
                  C: "正確：weather the downturn 意為「安然度過經濟低迷期」。",
                  D: "錯誤：address 意為「處理問題」，較少單獨與 downturn 搭配表達「撐過風暴」之意。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "語境猜字測驗",
              stem: "Unlike his predecessor, who was notoriously verbose during press briefings, the new spokesperson delivers ______ summaries that rarely exceed three minutes.",
              options: [
                { label: "A", text: "tedious" },
                { label: "B", text: "ambiguous" },
                { label: "C", text: "redundant" },
                { label: "D", text: "succinct" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "利用對比訊號 Unlike 與後文線索 rarely exceed three minutes。",
                  "前任以 verbose（冗長囉嗦的）聞名，故新任發言人的摘要必與之相反，屬「簡明扼要的」。",
                  "succinct（簡潔精煉的）與 verbose 形成精準反義對比。"
                ],
                conceptBasis: "對比語境猜字（Unlike + verbose ↔ succinct）。",
                optionAnalysis: {
                  A: "錯誤：tedious（冗長乏味的）與 verbose 同向，不符合 Unlike 對比。",
                  B: "錯誤：ambiguous（模稜兩可的）未呼應「不超過三分鐘」的篇幅特徵。",
                  C: "錯誤：redundant（多餘冗贅的）與 verbose 語意相近，不符反義結構。",
                  D: "正確：succinct 意為「簡明扼要的」，精準呼應 rarely exceed three minutes。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀詞義題組",
              passage: {
                title: "The Hidden Ecology of Urban Soil",
                meta: "100% 原創環境科普短文（約170字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "City planners once treated urban soil as little more than an inert platform for asphalt and concrete. Yet recent microbiological surveys have overturned that dismissive view, showing that even narrow roadside strips harbor surprisingly resilient communities of fungi, bacteria, and earthworms. Far from being peripheral, these subterranean networks perform invaluable services: they filter heavy metals from stormwater runoff, sequester trace amounts of carbon, and buffer street trees against summer droughts. Unfortunately, relentless compaction by construction machinery and the overuse of road salts can degrade soil structure within a single season. When soil becomes impervious to water, rain pools rapidly on the surface, turning routine cloudbursts into flash floods. Recognizing this, several municipalities now champion 'sponge corridors'—permeable planters designed to restore underground biodiversity while protecting aging drainage systems."
                  }
                ]
              },
              stem: "In the passage, the word 'harbor' is closest in meaning to ______.",
              options: [
                { label: "A", text: "shelter and sustain" },
                { label: "B", text: "destroy gradually" },
                { label: "C", text: "ship across oceans" },
                { label: "D", text: "resent secretly" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "回到原句：even narrow roadside strips harbor surprisingly resilient communities of fungi, bacteria, and earthworms。",
                  "主詞為「路邊狹長土帶」，受詞為「真菌、細菌與蚯蚓群落」，可知 harbor 在此指「庇護、孕育、蘊藏」。",
                  "對照選項，shelter and sustain 最貼合生態棲地語境。"
                ],
                conceptBasis: "熟詞僻義與語境詞義推斷（harbor＝庇護／孕育）。",
                optionAnalysis: {
                  A: "正確：路邊土壤為微生物與蚯蚓群落提供棲息與庇護。",
                  B: "錯誤：與後文 resilient communities（具韌性的群落）語意相反。",
                  C: "錯誤：受名詞「港口」第一印象誤導，與土壤生態無關。",
                  D: "錯誤：雖 harbor 可表「心懷怨恨」，但主詞為無生命土壤，語境不符。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創閱讀詞義題組",
              passage: {
                title: "The Hidden Ecology of Urban Soil",
                meta: "100% 原創環境科普短文（約170字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "City planners once treated urban soil as little more than an inert platform for asphalt and concrete. Yet recent microbiological surveys have overturned that dismissive view, showing that even narrow roadside strips harbor surprisingly resilient communities of fungi, bacteria, and earthworms. Far from being peripheral, these subterranean networks perform invaluable services: they filter heavy metals from stormwater runoff, sequester trace amounts of carbon, and buffer street trees against summer droughts. Unfortunately, relentless compaction by construction machinery and the overuse of road salts can degrade soil structure within a single season. When soil becomes impervious to water, rain pools rapidly on the surface, turning routine cloudbursts into flash floods. Recognizing this, several municipalities now champion 'sponge corridors'—permeable planters designed to restore underground biodiversity while protecting aging drainage systems."
                  }
                ]
              },
              stem: "Based on the morphological clues and context in the passage, what does the word 'impervious' mean?",
              options: [
                { label: "A", text: "Rich in organic nutrients" },
                { label: "B", text: "Unable to allow fluid to pass through" },
                { label: "C", text: "Easily eroded by light wind" },
                { label: "D", text: "Deeply buried beneath bedrock" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "拆解構詞：im-（否定）＋per-（穿透）＋vi（道路，同 via）＋-ous（形容詞）→ 無法穿過道路的。",
                  "結合因果語境：When soil becomes impervious to water, rain pools rapidly on the surface（雨水迅速在表層積水），且末句對照 permeable（可滲透的）。",
                  "確認 impervious 意為「不透水的、無法滲透的」。"
                ],
                conceptBasis: "構詞拆解（im- + per- + via）與因果語境猜字。",
                optionAnalysis: {
                  A: "錯誤：原文未提及養分豐富，且壓實的土壤結構已經劣化。",
                  B: "正確：精準對應雨水無法滲入而積於地表的因果線索。",
                  C: "錯誤：壓實（compaction）使土壤僵硬結塊，非易被微風吹蝕。",
                  D: "錯誤：深埋岩盤與文中表層積水無關。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階同源詞辨析",
              passage: {
                title: "Peer Review and the Myth of Effortless Objectivity",
                meta: "100% 原創學術倫理短文（約160字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Scientific peer review is designed to rely on disinterested evaluators—scholars who hold no financial or personal stake in a manuscript's outcome. Yet achieving genuine neutrality proves far harder in practice than textbooks suggest. Reviewers are seldom uninterested in the subfields they police; indeed, their decades of investment in rival hypotheses can subtly color how rigorously they scrutinize competing claims. Furthermore, an exhaustive audit of raw datasets demands time that overworked academics rarely possess, leaving some journals vulnerable to credulous acceptance of polished yet flawed statistics. To counter these blind spots, several publishers now pair traditional review with open data repositories, creating complementary safeguards rather than abandoning peer evaluation altogether."
                  }
                ]
              },
              stem: "[超綱延伸] Why does the author contrast 'disinterested' with 'uninterested' in the first half of the passage?",
              options: [
                { label: "A", text: "To show that both words share identical meanings in academic publishing." },
                { label: "B", text: "To argue that bored reviewers produce more accurate evaluations than passionate ones." },
                { label: "C", text: "To emphasize that peer reviewers should be impartial without lacking engagement in their discipline." },
                { label: "D", text: "To prove that financial conflicts of interest never occur among senior scholars." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "文中破折號直接定義 disinterested：scholars who hold no financial or personal stake（沒有財務或私人利害關係＝公正無私）。",
                  "接著指出 Reviewers are seldom uninterested in the subfields（審查者很少對該領域沒興趣，因為他們自己也投入競爭假說）。",
                  "作者藉此對比理想上的「無私客觀（disinterested）」與現實中「高度涉入而非漠不關心（seldom uninterested）」的張力。"
                ],
                conceptBasis: "拉丁同源易混淆詞辨析（disinterested 公正無私 vs. uninterested 沒興趣）。",
                optionAnalysis: {
                  A: "錯誤：兩字意義截然不同，正因如此作者才加以對比。",
                  B: "錯誤：作者並未主張無聊冷漠的審查者更準確。",
                  C: "正確：精準掌握兩字語義分水嶺，點出審查制度理想與現實的差異。",
                  D: "錯誤：與原文指稱真實中立難以達成的論點相反。"
                }
              }
            },
            {
              id: "en-en3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階同源詞辨析",
              passage: {
                title: "Peer Review and the Myth of Effortless Objectivity",
                meta: "100% 原創學術倫理短文（約160字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Scientific peer review is designed to rely on disinterested evaluators—scholars who hold no financial or personal stake in a manuscript's outcome. Yet achieving genuine neutrality proves far harder in practice than textbooks suggest. Reviewers are seldom uninterested in the subfields they police; indeed, their decades of investment in rival hypotheses can subtly color how rigorously they scrutinize competing claims. Furthermore, an exhaustive audit of raw datasets demands time that overworked academics rarely possess, leaving some journals vulnerable to credulous acceptance of polished yet flawed statistics. To counter these blind spots, several publishers now pair traditional review with open data repositories, creating complementary safeguards rather than abandoning peer evaluation altogether."
                  }
                ]
              },
              stem: "[超綱延伸] Which statement about the vocabulary used in the passage is NOT accurate?",
              options: [
                { label: "A", text: "'Exhaustive' refers to a thorough and comprehensive examination of raw data." },
                { label: "B", text: "'Credulous' describes an overly trusting willingness to accept questionable figures." },
                { label: "C", text: "'Complementary' means the two safeguards work together to enhance each other." },
                { label: "D", text: "'Complementary' implies that open data repositories are provided free of charge as a polite gift." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視各 C1 詞彙在文中的精準意義：exhaustive（徹底詳盡的）、credulous（輕信的）、complementary（互補的）。",
                  "表示「免費贈送／讚美的」拼法是 complimentary（含 i），而非文中的 complementary（含 e，與 complete 同源）。"
                ],
                conceptBasis: "同源形似字辨析（complementary 互補的 vs. complimentary 免費的／讚美的）。",
                optionAnalysis: {
                  A: "不選（本項符合文意）：exhaustive 在此確實指對原始資料進行徹底詳盡的稽核。",
                  B: "不選（本項符合文意）：credulous 準確描述對包裝精美卻有缺陷的統計數據過度輕信。",
                  C: "不選（本項符合文意）：complementary safeguards 指傳統審查與開放資料庫相輔相成。",
                  D: "正確（本項敘述錯誤／不符合文意）：「免費提供」是 complimentary，文中的 complementary 意為「互補的」。"
                }
              }
            }
          ]
        },
        {
          id: "en3-1-u3",
          gradeId: "en3",
          gradeLabel: "高三",
          semesterId: "en3-1",
          semesterLabel: "三上",
          bookLabel: "選修英文",
          track: "選修",
          code: "Ch3",
          title: "跨學科長篇閱讀 I：AI 科技、醫療生技與氣候永續",
          subtitle: "100% 原創 220–340 字學測／分科級科普論說長文精讀",
          examTags: ["學測閱讀測驗", "科普論說文", "推論題", "實驗設計分析"],
          summary: "108 課綱學測與分科測驗大幅提高科普與跨領域長文比例，涵蓋人工智慧倫理、基因生技醫療與氣候變遷調適。本單元訓練快速掌握科普文章「現象提出 → 機制拆解 → 侷限反思」三段式結構，精準判讀因果鏈、實驗對照組與作者保留態度（Hedging）。",
          lessons: {
            basic: {
              focus: "辨識科普長文的主旨句（Topic Sentence）與段落功能，不被專有名詞嚇阻。",
              keyPoints: [
                {
                  heading: "科普論說文黃金三段架構：Problem → Mechanism → Limitation",
                  content: "學測 250–350 字科普文章結構高度規律：首段常以「舊迷思或現實挑戰」引出主題（Hook + Thesis）；中段詳述新技術或自然現象的「運作機制與實驗證據」；末段則轉折討論「成本、倫理爭議或未來限制（However / Nevertheless）」。先讀每段首尾句，即可在 30 秒內畫出全篇地圖。",
                  formula: "Para 1: Phenomenon / Myth → Para 2: Mechanism / Evidence → Para 3: Trade-off / Outlook",
                  svgCaption: "科普長文三段結構與關鍵定位地圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0284c7"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">科普長文三段架構（Skimming Map）</text><rect x="20" y="50" width="132" height="128" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="86" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Para 1 背景／問題</text><text x="86" y="96" text-anchor="middle" font-size="10" fill="#334155">舊觀念 or 現實危機</text><text x="86" y="118" text-anchor="middle" font-size="10" fill="#334155">轉折詞：Yet / But</text><text x="86" y="140" text-anchor="middle" font-size="10" fill="#1e40af">★ 全文核心主旨</text><text x="86" y="160" text-anchor="middle" font-size="10" fill="#475569">對應：主旨／標題題</text><line x1="154" y1="114" x2="170" y2="114" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en3-1-u3-b1-arr)"/><rect x="174" y="50" width="132" height="128" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Para 2 機制／實驗</text><text x="240" y="96" text-anchor="middle" font-size="10" fill="#334155">步驟流程與原理</text><text x="240" y="118" text-anchor="middle" font-size="10" fill="#334155">數據與對照組結果</text><text x="240" y="140" text-anchor="middle" font-size="10" fill="#065f46">★ 因果鏈定位區</text><text x="240" y="160" text-anchor="middle" font-size="10" fill="#475569">對應：細節／流程題</text><line x1="308" y1="114" x2="324" y2="114" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en3-1-u3-b1-arr)"/><rect x="328" y="50" width="132" height="128" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="394" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Para 3 侷限／展望</text><text x="394" y="96" text-anchor="middle" font-size="10" fill="#334155">成本、倫理或副作用</text><text x="394" y="118" text-anchor="middle" font-size="10" fill="#334155">保留語氣：may / still</text><text x="394" y="140" text-anchor="middle" font-size="10" fill="#92400e">★ 作者審慎態度</text><text x="394" y="160" text-anchor="middle" font-size="10" fill="#475569">對應：態度／推論題</text><g class="svg-anno"><rect x="20" y="194" width="440" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">專有名詞減壓術：大寫縮寫或生僻學名可直接代換為「技術 X / 物質 Y」</text><text x="240" y="231" text-anchor="middle" font-size="10" fill="#475569">重點是抓出 X「做了什麼、解決什麼、有何缺點」，而非背誦專業術語</text></g></svg>`
                },
                {
                  heading: "科普因果訊號與機制鏈條（Cause-Effect Chains）",
                  content: "科技與氣候文章常考多層因果鏈（A 導致 B，B 進而引發 C）。須熟記高頻動詞與片語：trigger / prompt / induce（引發）、stem from / arise from / be attributed to（源自於）、mitigate / alleviate（緩解）、exacerbate（加劇）。解題時務必畫出箭頭方向，避免選項將「因」與「果」倒置。",
                  formula: "Cause → [trigger / induce / lead to] → Effect  |  Effect ← [stem from / be attributed to] ← Cause",
                  svgCaption: "科普動詞因果方向辨識圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#2563eb"/></marker><marker id="en-en3-1-u3-b2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#dc2626"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">科普閱讀因果箭頭：正向推動 vs. 反向溯源</text><rect x="24" y="52" width="110" height="52" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="79" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Cause (因)</text><text x="79" y="92" text-anchor="middle" font-size="10" fill="#334155">氣溫上升</text><line x1="138" y1="78" x2="340" y2="78" stroke="#2563eb" stroke-width="2" marker-end="url(#en-en3-1-u3-b2-arr)"/><text x="240" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">trigger / induce / exacerbate</text><text x="240" y="96" text-anchor="middle" font-size="10" fill="#475569">引發 / 誘發 / 使……惡化</text><rect x="346" y="52" width="110" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><text x="401" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">Effect (果)</text><text x="401" y="92" text-anchor="middle" font-size="10" fill="#334155">冰層融化</text><rect x="24" y="124" width="110" height="52" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><text x="79" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">Effect (果)</text><text x="79" y="164" text-anchor="middle" font-size="10" fill="#334155">演算法偏誤</text><line x1="138" y1="150" x2="340" y2="150" stroke="#dc2626" stroke-width="2" marker-end="url(#en-en3-1-u3-b2-arr2)"/><text x="240" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">stem from / be attributed to</text><text x="240" y="168" text-anchor="middle" font-size="10" fill="#475569">源自於 / 歸因於（後面接「因」）</text><rect x="346" y="124" width="110" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="401" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Cause (因)</text><text x="401" y="164" text-anchor="middle" font-size="10" fill="#334155">歷史訓練資料</text><g class="svg-anno"><rect x="24" y="194" width="432" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">反制陷阱：result IN（導致＋果）vs. result FROM（起因於＋因）</text><text x="240" y="231" text-anchor="middle" font-size="10" fill="#475569">學測選項常刻意顛倒這兩個介系詞，務必先畫出方向再作答</text></g></svg>`
                }
              ],
              quickCheck: "句中 The decline in pollinator diversity stems from habitat fragmentation. 何者為因？答案：habitat fragmentation（棲地破碎化為因，授粉者多樣性下降為果）。"
            },
            standard: {
              focus: "區分「相關性 vs. 因果性」與辨識作者的審慎保留語氣（Hedging Language）。",
              keyPoints: [
                {
                  heading: "學術保留語氣（Hedging）與作者態度判讀",
                  content: "嚴謹科普文章鮮少使用絕對字眼（always, completely, eliminate all），反而頻繁使用保留語氣（may, suggest, appear to, promising yet preliminary, cautious optimism）。學測選項若出現「徹底根除（completely eradicate）」「毫無缺點（flawless）」等過度推論，通常為干擾選項。",
                  formula: "Scientific Tone = Cautious Optimism / Analytical / Objective (Avoid Extreme Absolutes)",
                  svgCaption: "科普態度光譜與過度推論過濾器",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Hedging 學術保留語氣：過濾過度推論選項</text><rect x="24" y="48" width="208" height="132" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="128" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">原文精準訊號（合理正解）</text><text x="128" y="94" text-anchor="middle" font-size="10" fill="#334155">• preliminary findings suggest</text><text x="128" y="114" text-anchor="middle" font-size="10" fill="#334155">• could significantly reduce</text><text x="128" y="134" text-anchor="middle" font-size="10" fill="#334155">• remains costly to scale up</text><text x="128" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">態度：cautiously optimistic</text><rect x="248" y="48" width="208" height="132" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/><text x="352" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">常見干擾陷阱（極端化）</text><text x="352" y="94" text-anchor="middle" font-size="10" fill="#334155">• conclusively proves beyond doubt</text><text x="352" y="114" text-anchor="middle" font-size="10" fill="#334155">• will completely replace doctors</text><text x="352" y="134" text-anchor="middle" font-size="10" fill="#334155">• has zero ecological side effects</text><text x="352" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">標記：all / never / solely</text><g class="svg-anno"><rect x="24" y="196" width="432" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">推論題鐵律：只能往「原文有支撐的保守方向」推一步，絕不腦補絕對結論</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">高頻正解態度字：objective, analytical, cautiously hopeful, skeptical</text></g></svg>`
                },
                {
                  heading: "實驗設計剖析：假說、控制變因與樣本侷限",
                  content: "生技醫療與 AI 評測長文常呈現研究流程：研究團隊提出假說（hypothesis），劃分實驗組與對照組（control group），排除干擾變因（confounding variables），最後說明樣本規模（sample size）或體外實驗（in vitro）尚未等同臨床療效（clinical efficacy）的限制。",
                  formula: "Hypothesis → Experimental vs. Control Group → Results → Limitation (In vitro ≠ Clinical)",
                  svgCaption: "生技與 AI 實驗設計邏輯檢核圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#4f46e5"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">科學實驗閱讀四關卡：從假說到臨床限制</text><rect x="20" y="54" width="96" height="114" rx="8" fill="#eef2ff" stroke="#6366f1"/><text x="68" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">1. 假說</text><text x="68" y="102" text-anchor="middle" font-size="10" fill="#334155">Hypothesis</text><text x="68" y="124" text-anchor="middle" font-size="10" fill="#475569">待驗證預測</text><line x1="118" y1="111" x2="132" y2="111" stroke="#4f46e5" stroke-width="2" marker-end="url(#en-en3-1-u3-s2-arr)"/><rect x="136" y="54" width="96" height="114" rx="8" fill="#eff6ff" stroke="#3b82f6"/><text x="184" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">2. 對照組</text><text x="184" y="102" text-anchor="middle" font-size="10" fill="#334155">Control</text><text x="184" y="124" text-anchor="middle" font-size="10" fill="#475569">排除干擾變因</text><line x1="234" y1="111" x2="248" y2="111" stroke="#4f46e5" stroke-width="2" marker-end="url(#en-en3-1-u3-s2-arr)"/><rect x="252" y="54" width="96" height="114" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="300" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">3. 數據結果</text><text x="300" y="102" text-anchor="middle" font-size="10" fill="#334155">Outcome</text><text x="300" y="124" text-anchor="middle" font-size="10" fill="#475569">相關或因果</text><line x1="350" y1="111" x2="364" y2="111" stroke="#4f46e5" stroke-width="2" marker-end="url(#en-en3-1-u3-s2-arr)"/><rect x="368" y="54" width="92" height="114" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="414" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">4. 限制</text><text x="414" y="102" text-anchor="middle" font-size="10" fill="#334155">Caveat</text><text x="414" y="124" text-anchor="middle" font-size="10" fill="#475569">樣本小／動物</text><g class="svg-anno"><rect x="20" y="190" width="440" height="50" rx="8" fill="#e0e7ff" stroke="#818cf8"/><text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">常考細節：老鼠實驗（murine trials）成功 ≠ 已獲核准用於人體臨床治療</text><text x="240" y="229" text-anchor="middle" font-size="10" fill="#4338ca">同理：AI 在封閉測試集達 95% 準確率 ≠ 在真實醫院跨族群表現同樣穩定</text></g></svg>`
                }
              ],
              quickCheck: "文章指出某藥物在小鼠實驗中減緩腫瘤生長 40%，但仍需數年人類臨床試驗。下列哪種推論合理？答案：「該藥物具潛力，但目前尚未證實對人類安全有效」。"
            },
            advanced: {
              focus: "[超綱延伸] 拆解跨領域科普文本的「系統權衡（Trade-offs）」與「反饋迴路（Feedback Loops）」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 科技與氣候政策中的系統權衡（Trade-offs）",
                  content: "高階分科與 SAT/GRE 級科普文章不再簡化為「好技術 vs. 壞污染」，而是探討多目標間的拉鋸：例如 AI 醫療診斷提升篩檢速度，卻面臨資料隱私與高耗電碳排；直接空氣捕碳（DAC）能移除大氣二氧化碳，但若電力仍來自化石燃料，反而抵銷減碳效益。讀懂 trade-off 才能秒解高難度推論題。",
                  formula: "Innovation Benefit (Speed / Efficiency) ⚖ Systemic Cost (Energy / Bias / Equity)",
                  svgCaption: "[超綱延伸] 跨領域科普系統權衡矩陣",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">[超綱延伸] 科技與永續議題的系統權衡（Trade-offs）</text><rect x="24" y="48" width="200" height="128" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="124" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">正面效益（Upside）</text><text x="124" y="96" text-anchor="middle" font-size="10" fill="#1e293b">AI 影像：早期揪出微細病灶</text><text x="124" y="120" text-anchor="middle" font-size="10" fill="#1e293b">直接捕碳：補足難減排產業</text><text x="124" y="144" text-anchor="middle" font-size="10" fill="#1e293b">基因編輯：根治遺傳性疾病</text><text x="240" y="118" text-anchor="middle" font-size="20" font-weight="700" fill="#7c3aed">⚖</text><rect x="256" y="48" width="200" height="128" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/><text x="356" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">隱性代價（Trade-off）</text><text x="356" y="96" text-anchor="middle" font-size="10" fill="#1e293b">訓練資料偏誤與黑箱責任</text><text x="356" y="120" text-anchor="middle" font-size="10" fill="#1e293b">高耗能需求與道德風險</text><text x="356" y="144" text-anchor="middle" font-size="10" fill="#1e293b">脫靶效應與分配不公</text><g class="svg-anno"><rect x="24" y="194" width="432" height="46" rx="8" fill="#ede9fe" stroke="#8b5cf6"/><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">高階閱讀視角：作者列舉風險並非「全面反對」，而是呼籲「配套治理」</text><text x="240" y="231" text-anchor="middle" font-size="10" fill="#6d28d9">關鍵字：complement (輔助而非取代), safeguard (防護機制), prerequisite (前提)</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 氣候與生態中的正反饋迴路（Positive Feedback Loops）",
                  content: "在地球科學與氣候科普英文中，'positive feedback' 並非「正面好評」，而是指「自我放大的循環效應」：例如北極永凍土融化（permafrost thaw）釋放甲烷 → 溫室效應加劇 → 氣溫更高 → 更多永凍土融化。若誤將 positive 當成「好結果」，將完全誤判整段邏輯。",
                  formula: "Warming → Permafrost Thaw / Albedo Loss → More Warming (Amplifying Loop)",
                  svgCaption: "[超綱延伸] 氣候正反饋迴路（自我放大機制）圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-1-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#dc2626"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#fff7ed" stroke="#fed7aa" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#9a3412">[超綱延伸] Positive Feedback ≠ 好消息，而是「自我放大」</text><rect x="160" y="46" width="160" height="38" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><text x="240" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">全球氣溫上升 (Warming)</text><rect x="316" y="114" width="144" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="388" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">海冰融化／反照率下降</text><text x="388" y="149" text-anchor="middle" font-size="10" fill="#78350f">(Lower Albedo)</text><rect x="20" y="114" width="144" height="44" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/><text x="92" y="133" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">深色海洋吸收更多熱能</text><text x="92" y="149" text-anchor="middle" font-size="10" fill="#7c2d12">(Heat Absorption)</text><path d="M320,65 Q388,65 388,110" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#en-en3-1-u3-a2-arr)"/><path d="M312,146 Q240,174 168,146" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#en-en3-1-u3-a2-arr)"/><path d="M92,110 Q92,65 156,65" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#en-en3-1-u3-a2-arr)"/><text x="240" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Amplifying Loop</text><g class="svg-anno"><rect x="24" y="194" width="432" height="46" rx="8" fill="#fef2f2" stroke="#fca5a5"/><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">術語警訊：科學語境中 positive feedback = 加速失衡；negative feedback = 趨向穩定</text><text x="240" y="231" text-anchor="middle" font-size="10" fill="#7f1d1d">遇到 tipping point（臨界點）即表示系統可能進入不可逆轉狀態</text></g></svg>`
                }
              ],
              quickCheck: "氣候文章提到 permafrost thaw creates a positive feedback loop，作者是在稱讚永凍土融化嗎？答案：否，positive feedback 指該過程會自我強化、加速暖化。"
            }
          },
          confusions: [
            {
              title: "科學文本中的 positive / negative 術語陷阱",
              compareTable: {
                headers: ["片語", "日常直覺誤解", "科學／醫學精準意義"],
                rows: [
                  ["positive feedback", "正面回饋、好評", "正反饋：輸出放大原始變化（常加劇失衡）"],
                  ["test positive", "好的檢測結果", "陽性反應（檢出病原體或目標物質）"],
                  ["negative emissions", "糟糕的排放量", "負碳排（移除的碳量＞排放的碳量，屬減碳目標）"]
                ]
              },
              trapAlert: "在醫學與氣候文章中，切勿直接將 positive 譯為「好」、negative 譯為「壞」，必須依數理符號（＋/－）判斷。"
            },
            {
              title: "correlation（相關性）與 causation（因果性）辨析",
              compareTable: {
                headers: ["概念", "常見英文訊號", "推論紅線"],
                rows: [
                  ["相關性", "correlate with, be linked to, coincide with", "僅代表兩現象同步增減，可能有第三變因"],
                  ["因果性", "trigger, induce, cause, result in", "需有控制變因實驗證明 A 直接導致 B"],
                  ["干擾選項", "將原文 be linked to 偷換成 directly causes", "屬典型過度推論，不可選"]
                ]
              },
              trapAlert: "觀察性研究（observational study）通常只能得出「相關性」，不能直接宣稱因果證實。"
            }
          ],
          questions: [
            {
              id: "en-en3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "科普語彙基礎題",
              stem: "In climate science, the phrase 'negative emissions' refers to technologies that ______.",
              options: [
                { label: "A", text: "remove more carbon dioxide from the atmosphere than they release" },
                { label: "B", text: "produce harmful pollutants that damage urban air quality" },
                { label: "C", text: "fail to meet international renewable energy standards" },
                { label: "D", text: "halt all industrial manufacturing permanently" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨析氣候科學專有名詞 negative emissions（負碳排）。",
                  "negative 在此採數學負號概念，代表「淨排放量為負值」，即吸收／移除的二氧化碳大於排放量。"
                ],
                conceptBasis: "跨學科術語判讀（negative＝淨值為負）。",
                optionAnalysis: {
                  A: "正確：精準定義負碳排技術的核心概念。",
                  B: "錯誤：誤將 negative 當成日常貶義「有害的」。",
                  C: "錯誤：與國際標準合規與否無關。",
                  D: "錯誤：負碳排並非透過永久停工達成。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "科普因果基礎題",
              stem: "Which of the following sentences correctly indicates that 'algorithmic bias' is the EFFECT caused by 'skewed historical records'?",
              options: [
                { label: "A", text: "Algorithmic bias triggers skewed historical records." },
                { label: "B", text: "Algorithmic bias stems from skewed historical records." },
                { label: "C", text: "Algorithmic bias results in skewed historical records." },
                { label: "D", text: "Skewed historical records are attributed to algorithmic bias." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要求「演算法偏誤（果）是由偏頗歷史紀錄（因）所造成」。",
                  "stem from 意為「源自於」，主詞為果、受詞為因，符合題意。"
                ],
                conceptBasis: "因果動詞方向辨識（Effect stems from Cause）。",
                optionAnalysis: {
                  A: "錯誤：trigger 表示主詞引發受詞，因果倒置。",
                  B: "正確：stems from 精準表達演算法偏誤源自於歷史資料偏頗。",
                  C: "錯誤：result in 表示「導致」，將演算法偏誤當成因。",
                  D: "錯誤：be attributed to 後接原因，此句誤把歷史紀錄當成結果。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長文題組",
              passage: {
                title: "AI Triage in Emergency Radiology: Promise and Friction",
                meta: "100% 原創醫療人工智慧長文（約255字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Over the past five years, hospitals worldwide have begun deploying machine-learning algorithms to assist radiologists in screening emergency CT scans for intracranial hemorrhage and pulmonary embolism. Rather than replacing human physicians, these systems act as automated triage tools: when an algorithm flags a suspicious shadow, it moves that patient's scan to the top of the reading queue, shaving crucial minutes off diagnosis times during overnight shifts. Clinical audits from several metropolitan hospitals report that AI-assisted prioritization can reduce turnaround times for urgent cases by nearly a third.\n\nYet real-world integration has proven far less seamless than laboratory benchmarks initially suggested. Algorithms trained predominantly on high-resolution scans from affluent urban medical centers frequently experience a sharp drop in accuracy when transferred to rural clinics using older imaging hardware. Moreover, researchers warn of 'automation complacency'—a psychological tendency in which fatigued clinicians overly defer to an algorithm's verdict, occasionally overlooking subtle fractures that the software fails to mark. Conversely, if a model generates too many false alarms to avoid missing rare conditions, doctors suffer alert fatigue and begin ignoring its notifications altogether.\n\nConsequently, medical ethicists emphasize that diagnostic AI should be evaluated not merely by its standalone accuracy on curated datasets, but by how reliably human-AI teams perform under real emergency-room pressure. Without continuous local calibration and clear liability guidelines, even the smartest triage software risks shifting bottlenecks rather than resolving them."
                  }
                ]
              },
              stem: "According to the passage, what is the primary role of current machine-learning systems in emergency radiology?",
              options: [
                { label: "A", text: "To independently issue final medical diagnoses without physician oversight." },
                { label: "B", text: "To upgrade older CT imaging hardware in underfunded rural clinics." },
                { label: "C", text: "To prioritize urgent scans so radiologists examine high-risk patients sooner." },
                { label: "D", text: "To eliminate overnight shifts for exhausted hospital radiologists." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位第一段第二句：Rather than replacing human physicians, these systems act as automated triage tools: when an algorithm flags a suspicious shadow, it moves that patient's scan to the top of the reading queue。",
                  "可知其核心角色是「自動檢傷排序」，讓高風險病患影像優先獲得判讀。"
                ],
                conceptBasis: "科普細節定位與同義改寫（moves to the top of the queue = prioritize）。",
                optionAnalysis: {
                  A: "錯誤：原文明確表示 Rather than replacing human physicians，非獨立下最終診斷。",
                  B: "錯誤：軟體演算法無法升級老舊硬體，反而在老舊設備上準確率下降。",
                  C: "正確：精準對應 automated triage tools 與優先排序高風險掃描片的機制。",
                  D: "錯誤：原文只說在夜班縮短診斷時間，並非取消夜班。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長文題組",
              passage: {
                title: "AI Triage in Emergency Radiology: Promise and Friction",
                meta: "100% 原創醫療人工智慧長文（約255字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Over the past five years, hospitals worldwide have begun deploying machine-learning algorithms to assist radiologists in screening emergency CT scans for intracranial hemorrhage and pulmonary embolism. Rather than replacing human physicians, these systems act as automated triage tools: when an algorithm flags a suspicious shadow, it moves that patient's scan to the top of the reading queue, shaving crucial minutes off diagnosis times during overnight shifts. Clinical audits from several metropolitan hospitals report that AI-assisted prioritization can reduce turnaround times for urgent cases by nearly a third.\n\nYet real-world integration has proven far less seamless than laboratory benchmarks initially suggested. Algorithms trained predominantly on high-resolution scans from affluent urban medical centers frequently experience a sharp drop in accuracy when transferred to rural clinics using older imaging hardware. Moreover, researchers warn of 'automation complacency'—a psychological tendency in which fatigued clinicians overly defer to an algorithm's verdict, occasionally overlooking subtle fractures that the software fails to mark. Conversely, if a model generates too many false alarms to avoid missing rare conditions, doctors suffer alert fatigue and begin ignoring its notifications altogether.\n\nConsequently, medical ethicists emphasize that diagnostic AI should be evaluated not merely by its standalone accuracy on curated datasets, but by how reliably human-AI teams perform under real emergency-room pressure. Without continuous local calibration and clear liability guidelines, even the smartest triage software risks shifting bottlenecks rather than resolving them."
                  }
                ]
              },
              stem: "Why do diagnostic algorithms often lose accuracy when deployed in rural clinics?",
              options: [
                { label: "A", text: "Rural clinicians refuse to attend mandatory AI training workshops." },
                { label: "B", text: "Rural patients suffer from completely different types of pulmonary embolism." },
                { label: "C", text: "Rural hospitals lack internet connections required to run local CT scanners." },
                { label: "D", text: "The models were mainly trained on higher-resolution images from wealthy urban centers." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "定位第二段第二句：Algorithms trained predominantly on high-resolution scans from affluent urban medical centers frequently experience a sharp drop in accuracy when transferred to rural clinics using older imaging hardware。",
                  "原因在於訓練資料與落地環境的影像解析度／設備落差（domain shift）。"
                ],
                conceptBasis: "科普長文因果細節定位。",
                optionAnalysis: {
                  A: "錯誤：原文未提及鄉村醫師拒絕受訓。",
                  B: "錯誤：文中未說鄉村病患的肺栓塞型態完全不同。",
                  C: "錯誤：原文歸因於老舊影像硬體與訓練資料落差，未提網路連線。",
                  D: "正確：直接對應第二段關於高解析度都會資料訓練與鄉村舊硬體落差的說明。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長文題組",
              passage: {
                title: "AI Triage in Emergency Radiology: Promise and Friction",
                meta: "100% 原創醫療人工智慧長文（約255字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Over the past five years, hospitals worldwide have begun deploying machine-learning algorithms to assist radiologists in screening emergency CT scans for intracranial hemorrhage and pulmonary embolism. Rather than replacing human physicians, these systems act as automated triage tools: when an algorithm flags a suspicious shadow, it moves that patient's scan to the top of the reading queue, shaving crucial minutes off diagnosis times during overnight shifts. Clinical audits from several metropolitan hospitals report that AI-assisted prioritization can reduce turnaround times for urgent cases by nearly a third.\n\nYet real-world integration has proven far less seamless than laboratory benchmarks initially suggested. Algorithms trained predominantly on high-resolution scans from affluent urban medical centers frequently experience a sharp drop in accuracy when transferred to rural clinics using older imaging hardware. Moreover, researchers warn of 'automation complacency'—a psychological tendency in which fatigued clinicians overly defer to an algorithm's verdict, occasionally overlooking subtle fractures that the software fails to mark. Conversely, if a model generates too many false alarms to avoid missing rare conditions, doctors suffer alert fatigue and begin ignoring its notifications altogether.\n\nConsequently, medical ethicists emphasize that diagnostic AI should be evaluated not merely by its standalone accuracy on curated datasets, but by how reliably human-AI teams perform under real emergency-room pressure. Without continuous local calibration and clear liability guidelines, even the smartest triage software risks shifting bottlenecks rather than resolving them."
                  }
                ]
              },
              stem: "What is the author's overall attitude toward AI triage tools in emergency medicine?",
              options: [
                { label: "A", text: "Unconditionally enthusiastic about replacing radiologists soon." },
                { label: "B", text: "Balanced and cautious, acknowledging benefits while stressing real-world safeguards." },
                { label: "C", text: "Completely dismissive of any clinical value in machine learning." },
                { label: "D", text: "Indifferent to patient safety and legal accountability." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "第一段肯定其縮短急症判讀時間近三分之一的潛力（Promise）。",
                  "第二、三段分析落地落差、自動化自滿與警示疲乏，並強調須以人機協作表現、在地校準與責任規範評估（Friction）。",
                  "整體態度為「平衡且審慎（Balanced and cautious）」。"
                ],
                conceptBasis: "科普作者態度題（肯定效益＋強調落地前提與治理）。",
                optionAnalysis: {
                  A: "錯誤：原文明確反對取代醫師，也非無條件狂熱。",
                  B: "正確：完整涵蓋文章先揚後抑、呼籲完善配套的審慎立場。",
                  C: "錯誤：第一段已引用臨床稽核數據肯定其縮短診斷時間的價值。",
                  D: "錯誤：末段特別強調 clear liability guidelines，高度重視病安與責任。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創科普長文題組",
              passage: {
                title: "AI Triage in Emergency Radiology: Promise and Friction",
                meta: "100% 原創醫療人工智慧長文（約255字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Over the past five years, hospitals worldwide have begun deploying machine-learning algorithms to assist radiologists in screening emergency CT scans for intracranial hemorrhage and pulmonary embolism. Rather than replacing human physicians, these systems act as automated triage tools: when an algorithm flags a suspicious shadow, it moves that patient's scan to the top of the reading queue, shaving crucial minutes off diagnosis times during overnight shifts. Clinical audits from several metropolitan hospitals report that AI-assisted prioritization can reduce turnaround times for urgent cases by nearly a third.\n\nYet real-world integration has proven far less seamless than laboratory benchmarks initially suggested. Algorithms trained predominantly on high-resolution scans from affluent urban medical centers frequently experience a sharp drop in accuracy when transferred to rural clinics using older imaging hardware. Moreover, researchers warn of 'automation complacency'—a psychological tendency in which fatigued clinicians overly defer to an algorithm's verdict, occasionally overlooking subtle fractures that the software fails to mark. Conversely, if a model generates too many false alarms to avoid missing rare conditions, doctors suffer alert fatigue and begin ignoring its notifications altogether.\n\nConsequently, medical ethicists emphasize that diagnostic AI should be evaluated not merely by its standalone accuracy on curated datasets, but by how reliably human-AI teams perform under real emergency-room pressure. Without continuous local calibration and clear liability guidelines, even the smartest triage software risks shifting bottlenecks rather than resolving them."
                  }
                ]
              },
              stem: "Which dilemma is illustrated by the contrast between 'automation complacency' and 'alert fatigue' in the second paragraph?",
              options: [
                { label: "A", text: "Whether hospitals should purchase expensive CT scanners or hire more nurses." },
                { label: "B", text: "Why overnight shifts pay higher wages than daytime clinical schedules." },
                { label: "C", text: "How to calibrate sensitivity so clinicians neither over-trust missed cases nor ignore excessive warnings." },
                { label: "D", text: "How patients can challenge insurance denials caused by automated software." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "automation complacency（自動化自滿）：醫師過度依賴 AI 結果，漏看 AI 沒標記的細微骨折。",
                  "alert fatigue（警示疲乏）：若為了不漏抓而調高靈敏度導致太多誤報，醫師乾脆全面忽略警示。",
                  "兩者呈現系統靈敏度校準的兩難：太保守會讓人過度安心漏診，太敏感會讓警示失效。"
                ],
                conceptBasis: "科普系統權衡（Trade-off）與對比段落邏輯整合。",
                optionAnalysis: {
                  A: "錯誤：原文未討論採購設備與增聘護理師的預算取捨。",
                  B: "錯誤：文中未提及夜班薪資。",
                  C: "正確：精準概括過度信任漏診與過度誤報無視警示之間的校準兩難。",
                  D: "錯誤：文中未討論保險理賠申訴。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科氣候永續推論題",
              passage: {
                title: "Direct Air Capture: Carbon Removal or Moral Hazard?",
                meta: "100% 原創氣候科技長文（約240字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Direct Air Capture (DAC) facilities use massive arrays of fans and chemical filters to pull carbon dioxide straight out of ambient air, storing the purified gas deep inside basalt rock formations. Because atmospheric CO2 is roughly 300 times more dilute than smokestack exhaust, stripping it from open air requires substantial thermal and electrical energy. Proponents nevertheless argue that DAC is indispensable for offsetting 'hard-to-abate' sectors such as long-haul aviation and cement manufacturing, where zero-carbon alternatives remain decades away.\n\nCritics, however, point to two structural trade-offs. First, if a DAC plant draws electricity from a fossil-fuel-heavy grid, its net carbon removal plummets; running the fans can indirectly emit almost as much carbon as the filters trap. Only when powered by surplus geothermal, solar, or wind energy does the ledger turn decisively negative. Second, climate policy scholars caution against 'moral hazard'—the risk that overly optimistic pledges about future carbon removal could embolden governments and fossil-fuel firms to delay immediate emissions cuts today. Even under aggressive expansion scenarios, engineered carbon capture will likely remove only a tiny fraction of annual global emissions by 2040. Treating DAC as a substitute for rapid decarbonization, rather than a targeted supplement, therefore threatens to push fragile ecosystems closer to irreversible climate tipping points."
                  }
                ]
              },
              stem: "[超綱延伸] Under what condition does a Direct Air Capture facility achieve genuinely meaningful net negative emissions, according to the passage?",
              options: [
                { label: "A", text: "When it is installed directly on top of coal-fired power plant smokestacks." },
                { label: "B", text: "When atmospheric CO2 becomes 300 times more concentrated than exhaust gas." },
                { label: "C", text: "When governments postpone current emissions cuts to fund larger chemical filters." },
                { label: "D", text: "When it operates solely on surplus renewable energy rather than fossil-fuel grids." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "定位第二段第二至三句：if a DAC plant draws electricity from a fossil-fuel-heavy grid, its net carbon removal plummets... Only when powered by surplus geothermal, solar, or wind energy does the ledger turn decisively negative。",
                  "可知必須仰賴剩餘再生能源供電，淨碳排帳本才會明確轉負。"
                ],
                conceptBasis: "系統權衡與條件句（Only when...）精準解讀。",
                optionAnalysis: {
                  A: "錯誤：直接裝在煙囪上是點源捕碳，而非從環境空氣捕碳的 DAC。",
                  B: "錯誤：原文說大氣 CO2 比煙囪廢氣稀薄約 300 倍，選項敘述相反。",
                  C: "錯誤：原文警告延後減排屬於道德風險，會加劇氣候危機。",
                  D: "正確：對應 Only when powered by surplus geothermal, solar, or wind energy。"
                }
              }
            },
            {
              id: "en-en3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科氣候永續推論題",
              passage: {
                title: "Direct Air Capture: Carbon Removal or Moral Hazard?",
                meta: "100% 原創氣候科技長文（約240字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Direct Air Capture (DAC) facilities use massive arrays of fans and chemical filters to pull carbon dioxide straight out of ambient air, storing the purified gas deep inside basalt rock formations. Because atmospheric CO2 is roughly 300 times more dilute than smokestack exhaust, stripping it from open air requires substantial thermal and electrical energy. Proponents nevertheless argue that DAC is indispensable for offsetting 'hard-to-abate' sectors such as long-haul aviation and cement manufacturing, where zero-carbon alternatives remain decades away.\n\nCritics, however, point to two structural trade-offs. First, if a DAC plant draws electricity from a fossil-fuel-heavy grid, its net carbon removal plummets; running the fans can indirectly emit almost as much carbon as the filters trap. Only when powered by surplus geothermal, solar, or wind energy does the ledger turn decisively negative. Second, climate policy scholars caution against 'moral hazard'—the risk that overly optimistic pledges about future carbon removal could embolden governments and fossil-fuel firms to delay immediate emissions cuts today. Even under aggressive expansion scenarios, engineered carbon capture will likely remove only a tiny fraction of annual global emissions by 2040. Treating DAC as a substitute for rapid decarbonization, rather than a targeted supplement, therefore threatens to push fragile ecosystems closer to irreversible climate tipping points."
                  }
                ]
              },
              stem: "[超綱延伸] Which of the following statements is NOT supported by the passage?",
              options: [
                { label: "A", text: "DAC is expected to offset the majority of global annual carbon emissions by 2040." },
                { label: "B", text: "Long-haul aviation is cited as an industry where zero-carbon substitutes are still distant." },
                { label: "C", text: "Basalt rock formations can serve as underground storage sites for captured carbon." },
                { label: "D", text: "Exaggerated promises about future carbon capture may discourage urgent policy action today." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對第二段倒數第二句：Even under aggressive expansion scenarios, engineered carbon capture will likely remove only a tiny fraction of annual global emissions by 2040。",
                  "原文為「僅占極小比例（a tiny fraction）」，選項卻寫成「大多數（the majority）」，明顯與文意相悖。"
                ],
                conceptBasis: "反向細節查核（tiny fraction vs. majority）。",
                optionAnalysis: {
                  A: "正確（本項敘述錯誤／不符合文意）：原文指出即便積極擴張，2040 年前也僅能移除極小比例（a tiny fraction）的全球年排放量，絕非大多數。",
                  B: "不選（本項符合文意）：第一段明確舉長程航空（long-haul aviation）為難減排產業。",
                  C: "不選（本項符合文意）：第一段首句即說明將純化氣體封存於玄武岩層（basalt rock formations）。",
                  D: "不選（本項符合文意）：第二段定義道德風險即為過度樂觀的未來承諾促使當下延後減排。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "en3-2",
      semesterLabel: "三下",
      bookTitle: "高三下：雙文本思辨閱讀、綜合測驗篇章結構與中譯英寫作",
      units: [
        {
          id: "en3-2-u1",
          gradeId: "en3",
          gradeLabel: "高三",
          semesterId: "en3-2",
          semesterLabel: "三下",
          bookLabel: "學測衝刺",
          track: "學測衝刺",
          code: "Ch4",
          title: "跨學科長篇閱讀 II：人文心理、經濟社會與雙文本對讀",
          subtitle: "Text A vs Text B 立場對照、批判閱讀與論證漏洞辨識",
          examTags: ["雙文本對讀", "批判閱讀", "經濟與心理", "立場比較"],
          summary: "聚焦學測混合題與高階閱讀最看重的「人文社會與行為經濟學」文本，並強化 Text A / Text B 雙文本跨篇整合：訓練快速鎖定兩篇文本的「共識交集（Common Ground）」、「核心分歧（Point of Contention）」與「隱含前提／論證漏洞（Logical Fallacies）」。",
          lessons: {
            basic: {
              focus: "建立 Text A 與 Text B 雙文本四格對照法，迅速抓取共同議題與立場差異。",
              keyPoints: [
                {
                  heading: "雙文本對讀（Paired Passages）四維度檢核法",
                  content: "閱讀 Text A 與 Text B 時，切忌把兩篇當作無關的獨立文章。應立即檢核四維度：(1) 共同核心議題（Shared Topic）；(2) 兩方各自的核心主張（Claim A vs. Claim B）；(3) 支撐證據類型（數據實證 vs. 歷史案例／倫理價值）；(4) 兩者關係（直接反駁 Refutation、互補延伸 Complement、或限制條件 Qualification）。",
                  formula: "Paired Reading = Shared Issue + Claim A vs. Claim B + Relationship (Refute / Qualify / Extend)",
                  svgCaption: "Text A / Text B 雙文本立場交集與分歧對照圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">Text A vs. Text B 雙文本思辨維恩架構</text><circle cx="166" cy="118" r="72" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.5"/><circle cx="314" cy="118" r="72" fill="#fce7f3" fill-opacity="0.7" stroke="#db2777" stroke-width="1.5"/><text x="122" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Text A 立場</text><text x="122" y="116" text-anchor="middle" font-size="10" fill="#1e3a8a">強調效率與創新</text><text x="122" y="134" text-anchor="middle" font-size="10" fill="#1e3a8a">證據：市場數據</text><text x="358" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">Text B 立場</text><text x="358" y="116" text-anchor="middle" font-size="10" fill="#831843">強調公平與風險</text><text x="358" y="134" text-anchor="middle" font-size="10" fill="#831843">證據：社會案例</text><text x="240" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">共識交集</text><text x="240" y="124" text-anchor="middle" font-size="10" fill="#5b21b6">承認現象存在</text><text x="240" y="140" text-anchor="middle" font-size="10" fill="#5b21b6">需制度回應</text><g class="svg-anno"><rect x="24" y="200" width="432" height="42" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">跨文本必考題型：What would Author B most likely say in response to Author A?</text><text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">解題法：抓出 A 的核心假設，再從 B 文找「直接打擊該假設」的句子</text></g></svg>`
                },
                {
                  heading: "行為經濟學與社會心理高頻概念詞庫",
                  content: "學測人文社科長文常圍繞行為經濟學與認知偏誤命題，熟習核心術語可大幅加速理解：cognitive bias（認知偏誤）、loss aversion（損失趨避：失去的痛苦大於得到的快樂）、confirmation bias（確認偏誤：只找支持己見的證據）、choice overload（選擇過載）、nudge（推力／輕推設計）、incentive（誘因機制）。",
                  formula: "Behavioral Economics = Bounded Rationality + Cognitive Biases + Policy Nudges",
                  svgCaption: "行為經濟學與認知心理核心概念地圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">人文社科閱讀高頻概念：四大行為偏誤</text><rect x="24" y="46" width="208" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="128" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Loss Aversion 損失趨避</text><text x="128" y="86" text-anchor="middle" font-size="10" fill="#334155">損失 100 元的痛苦遠大於</text><text x="128" y="102" text-anchor="middle" font-size="10" fill="#334155">獲得 100 元的快樂</text><rect x="248" y="46" width="208" height="66" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="352" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Confirmation Bias 確認偏誤</text><text x="352" y="86" text-anchor="middle" font-size="10" fill="#334155">選擇性接收符合原有立場的</text><text x="352" y="102" text-anchor="middle" font-size="10" fill="#334155">資訊，忽略反面證據</text><rect x="24" y="122" width="208" height="66" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="128" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">Choice Overload 選擇過載</text><text x="128" y="162" text-anchor="middle" font-size="10" fill="#334155">選項過多反而導致決策癱瘓</text><text x="128" y="178" text-anchor="middle" font-size="10" fill="#334155">與事後滿意度下降</text><rect x="248" y="122" width="208" height="66" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/><text x="352" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">Nudge 輕推設計</text><text x="352" y="162" text-anchor="middle" font-size="10" fill="#334155">不強制禁止，藉預設選項</text><text x="352" y="178" text-anchor="middle" font-size="10" fill="#334155">(opt-out) 引導較佳行為</text><g class="svg-anno"><rect x="24" y="200" width="432" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">閱讀捷徑：社科文章常先提「傳統理性人假設」，再以「心理實驗」推翻之</text><text x="240" y="233" text-anchor="middle" font-size="10" fill="#475569">轉折句（Yet behavioral economists find...）必為出題重鎮</text></g></svg>`
                }
              ],
              quickCheck: "若 Text A 主張「預設自動加入退休金提撥可提高儲蓄率」，Text B 擔憂「這會削弱個人自主知情同意」，兩者關係為何？答案：針對同一政策（預設輕推）之效益與倫理代價進行正反辯論。"
            },
            standard: {
              focus: "區分「事實陳述（Fact）vs. 價值主張（Claim）」，並解析論說文「讓步反駁（Concession & Rebuttal）」修辭。",
              keyPoints: [
                {
                  heading: "讓步反駁結構（Concession & Rebuttal）：抓出作者真正立場",
                  content: "高階英文論說文極常採用「先退一步承認對手部分合理性，再用轉折詞拉回主軸」的寫法（Granted that... / Admittedly... / While it is true that..., nevertheless / yet...）。考生若只讀讓步子句，會把「作者反對的對象」誤認成「作者本人的主張」。",
                  formula: "Admittedly / While [Opponent's Point], yet / however [Author's True Thesis]",
                  svgCaption: "讓步反駁句構定位圖：避開「反方立場誤判」陷阱",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#dc2626"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">讓步反駁（Concession &amp; Rebuttal）定位法</text><rect x="24" y="50" width="184" height="122" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/><text x="116" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">讓步區（非核心立場）</text><text x="116" y="96" text-anchor="middle" font-size="10" fill="#334155">Admittedly, / Granted,</text><text x="116" y="116" text-anchor="middle" font-size="10" fill="#334155">While it is undeniable...</text><text x="116" y="138" text-anchor="middle" font-size="10" fill="#64748b">暫時承認對手優點，</text><text x="116" y="156" text-anchor="middle" font-size="10" fill="#64748b">展現客觀與說服力</text><line x1="210" y1="111" x2="266" y2="111" stroke="#dc2626" stroke-width="2.5" marker-end="url(#en-en3-2-u1-s1-arr)"/><text x="238" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Yet / Still</text><rect x="272" y="50" width="184" height="122" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/><text x="364" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">反駁區（作者真主旨）</text><text x="364" y="96" text-anchor="middle" font-size="10" fill="#334155">nevertheless, / however,</text><text x="364" y="116" text-anchor="middle" font-size="10" fill="#334155">this view overlooks...</text><text x="364" y="138" text-anchor="middle" font-size="10" fill="#991b1b">★ 作者真正捍衛的立場</text><text x="364" y="156" text-anchor="middle" font-size="10" fill="#991b1b">必考主旨與態度題</text><g class="svg-anno"><rect x="24" y="190" width="432" height="50" rx="8" fill="#fee2e2" stroke="#f87171"/><text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">解題口訣：While / Admittedly 開頭的句子，重點永遠在逗號或下一句之後！</text><text x="240" y="229" text-anchor="middle" font-size="10" fill="#7f1d1d">遇到 'Critics argue...' 或 'Proponents claim...' 務必標記說話者，勿張冠李戴</text></g></svg>`
                },
                {
                  heading: "論據功能題（Rhetorical Function）：作者為何舉這個例子？",
                  content: "學測常問 'Why does the author mention X in paragraph 2?'。回答這類修辭功能題，切忌只複述例子本身內容，而要「往前找一句抽象論點」——例子（具象）永遠是為了支撐、反駁或限定前面的主題句（抽象）。常見功能動詞：illustrate（例證）、challenge（挑戰）、qualify（限定範圍）、underscore（強調）。",
                  formula: "Abstract Claim (前句) ← [illustrate / challenge / qualify] ← Concrete Example (目標句)",
                  svgCaption: "修辭功能題解題公式：由具象案例回溯抽象論點",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0f766e"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">修辭功能題（Why mention X?）：向上回溯論點</text><rect x="36" y="48" width="408" height="50" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">上層抽象論點（Topic Sentence / Claim）</text><text x="240" y="88" text-anchor="middle" font-size="10" fill="#166534">「過度豐富的選項反而會降低消費者的購買意願」</text><line x1="240" y1="128" x2="240" y2="102" stroke="#0f766e" stroke-width="2.5" marker-end="url(#en-en3-2-u1-s2-arr)"/><text x="330" y="119" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">服務於上層論點</text><rect x="36" y="132" width="408" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="240" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">下層具象案例（Example / Anecdote / Data）</text><text x="240" y="170" text-anchor="middle" font-size="10" fill="#1e40af">「超市擺出 24 種果醬時成交率只有 3%，擺 6 種時卻達 30%」</text><g class="svg-anno"><rect x="24" y="196" width="432" height="44" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">正解特徵：to illustrate / demonstrate / refute + 上層抽象概念</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">錯誤特徵：只把「果醬口味」講一遍卻沒點出「選擇過載」的論點</text></g></svg>`
                }
              ],
              quickCheck: "若文章寫 'Admittedly, remote work lowers office rent; yet it erodes spontaneous mentorship.'，作者對遠距辦公的核心憂慮為何？答案：削弱職場中自然發生的師徒指導與交流（yet 之後才是核心立場）。"
            },
            advanced: {
              focus: "[超綱延伸] 辨識論說文四大常見邏輯謬誤（Logical Fallacies）與隱含前提（Underlying Assumptions）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 批判閱讀：四大高頻論證漏洞與謬誤",
                  content: "高階批判閱讀要求讀者檢視論證是否站得住腳：(1) 稻草人謬誤（Straw Man）：刻意扭曲對手立場再加以攻擊；(2) 滑坡謬誤（Slippery Slope）：缺乏中介證據便宣稱小改變必釀災難；(3) 假二分法（False Dichotomy）：把多元解法簡化為非黑即白二選一；(4) 訴諸傳統或群眾（Appeal to Tradition / Bandwagon）。",
                  formula: "Critical Reading = Identify Claim → Test Evidence → Expose Hidden Assumption / Fallacy",
                  svgCaption: "[超綱延伸] 批判閱讀四大論證謬誤檢核圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">[超綱延伸] 批判閱讀：四大常見論證漏洞</text><rect x="24" y="46" width="208" height="66" rx="8" fill="#ffffff" stroke="#8b5cf6" stroke-width="1.5"/><text x="128" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1. Straw Man 稻草人</text><text x="128" y="86" text-anchor="middle" font-size="10" fill="#334155">將對手溫和主張誇大扭曲成</text><text x="128" y="102" text-anchor="middle" font-size="10" fill="#334155">極端荒謬版本再予以批駁</text><rect x="248" y="46" width="208" height="66" rx="8" fill="#ffffff" stroke="#ec4899" stroke-width="1.5"/><text x="352" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">2. False Dichotomy 假二分</text><text x="352" y="86" text-anchor="middle" font-size="10" fill="#334155">製造「非 A 即 B」假象，</text><text x="352" y="102" text-anchor="middle" font-size="10" fill="#334155">刻意忽略中間或混合方案</text><rect x="24" y="122" width="208" height="66" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/><text x="128" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">3. Slippery Slope 滑坡</text><text x="128" y="162" text-anchor="middle" font-size="10" fill="#334155">未證明因果必然性，直接跳</text><text x="128" y="178" text-anchor="middle" font-size="10" fill="#334155">到最極端的災難結局</text><rect x="248" y="122" width="208" height="66" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/><text x="352" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">4. Hasty Generalization</text><text x="352" y="162" text-anchor="middle" font-size="10" fill="#334155">以偏概全：憑單一軼事或極</text><text x="352" y="178" text-anchor="middle" font-size="10" fill="#334155">小樣本推論全體人口</text><g class="svg-anno"><rect x="24" y="200" width="432" height="40" rx="8" fill="#ede9fe" stroke="#a78bfa"/><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">雙文本高階題常問：Which weakness in Text A does Text B directly expose?</text><text x="240" y="233" text-anchor="middle" font-size="10" fill="#6d28d9">學會標定「以偏概全／假二分／因果倒置」可秒殺分科思辨題</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 挖掘隱含前提（Underlying Assumptions）與反證檢驗",
                  content: "任何論點（Conclusion）要從證據（Premise）成立，中間都藏著未明說的「隱含前提（Assumption）」。例如「該市實施擁擠費後捷運運量上升，故擁擠費成功減少碳排」的隱含前提是「未有其他同步事件（如油價暴漲）主導運量變化，且市民未改搭高耗能替代運具」。找出隱含前提即可回答「何項新證據最能削弱／強化作者論點」。",
                  formula: "Evidence + [Hidden Assumption] → Conclusion  |  Weaken = Attack the Assumption",
                  svgCaption: "[超綱延伸] 論證橋梁圖：如何削弱與強化主張",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#4f46e5"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">[超綱延伸] 削弱／強化題解題模型：鎖定隱含前提</text><rect x="20" y="64" width="116" height="82" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="78" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">已知證據</text><text x="78" y="114" text-anchor="middle" font-size="10" fill="#334155">收費後市中心</text><text x="78" y="130" text-anchor="middle" font-size="10" fill="#334155">車流減少 20%</text><line x1="138" y1="105" x2="168" y2="105" stroke="#4f46e5" stroke-width="2" marker-end="url(#en-en3-2-u1-a2-arr)"/><rect x="172" y="52" width="136" height="106" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/><text x="240" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">隱含前提（橋梁）</text><text x="240" y="98" text-anchor="middle" font-size="10" fill="#78350f">無其他同步變因</text><text x="240" y="116" text-anchor="middle" font-size="10" fill="#78350f">且車流非僅繞道</text><text x="240" y="134" text-anchor="middle" font-size="10" fill="#78350f">外圍造成更塞</text><line x1="310" y1="105" x2="340" y2="105" stroke="#4f46e5" stroke-width="2" marker-end="url(#en-en3-2-u1-a2-arr)"/><rect x="344" y="64" width="116" height="82" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><text x="402" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">推論結論</text><text x="402" y="114" text-anchor="middle" font-size="10" fill="#334155">故政策成功</text><text x="402" y="130" text-anchor="middle" font-size="10" fill="#334155">降低全市碳排</text><g class="svg-anno"><rect x="20" y="186" width="440" height="54" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">削弱（Weaken）＝拆掉中間橋梁（例如指出車流繞遠路反增 30% 郊區油耗）</text><text x="240" y="226" text-anchor="middle" font-size="10" fill="#475569">強化（Strengthen）＝加固橋梁（排除他因、補齊對照城市數據）</text></g></svg>`
                }
              ],
              quickCheck: "某人主張「若學校取消手機禁用令，全校學業成績必將全面崩盤」，此論證最可能犯了哪種謬誤？答案：滑坡謬誤（Slippery Slope），缺乏中間因果證據即斷言極端災難後果。"
            }
          },
          confusions: [
            {
              title: "qualify 在學術閱讀中的進階義：限定條件 vs. 具備資格",
              compareTable: {
                headers: ["用法", "基礎日常義", "學術／閱讀高階義"],
                rows: [
                  ["qualify a claim", "使主張具備資格（誤）", "對主張加上限定條件、修飾語氣使之不致過度絕對"],
                  ["qualified praise", "合格的稱讚（誤）", "有所保留的稱讚（褒中帶貶）"],
                  ["unqualified support", "不合格的支持（誤）", "毫無保留的全力支持"]
                ]
              },
              trapAlert: "閱讀態度題選項出現 'qualified approval' 意為「有條件／有所保留的贊同」，絕非「合格的批准」！此為高三閱讀最著名陷阱詞之一。"
            },
            {
              title: "雙文本比較中「完全反駁」與「部分修正」之別",
              compareTable: {
                headers: ["關係類型", "英文動詞訊號", "文本特徵"],
                rows: [
                  ["完全反駁", "refute, dismiss, reject outright", "全盤否定 Text A 的核心前提與結論"],
                  ["部分修正／限定", "qualify, temper, complicate, add nuance", "承認 Text A 有理之處，但補充被忽略的成本或邊界條件"],
                  ["互補延伸", "corroborate, build upon, expand", "以新案例或不同學科視角強化 Text A 論點"]
                ]
              },
              trapAlert: "學測雙文本極少出現「完全罵翻對方」的極端立場，多數時候 Text B 是在 qualify 或 complicate Text A 的論點。"
            }
          ],
          questions: [
            {
              id: "en-en3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "人文社科詞彙基礎題",
              stem: "When consumers encounter 30 nearly identical subscription plans and end up walking away without buying any, behavioral economists describe this paralysis as ______.",
              options: [
                { label: "A", text: "choice overload" },
                { label: "B", text: "confirmation bias" },
                { label: "C", text: "positive feedback" },
                { label: "D", text: "qualified approval" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "題幹描述「面對 30 種幾乎相同的方案反而決策癱瘓、放棄購買」。",
                  "這正是行為經濟學中「選擇過載（choice overload）」的典型現象。"
                ],
                conceptBasis: "行為經濟學核心術語辨識（choice overload）。",
                optionAnalysis: {
                  A: "正確：choice overload 精準描述選項過多導致決策癱瘓。",
                  B: "錯誤：confirmation bias 是只挑選符合既定立場的資訊。",
                  C: "錯誤：positive feedback 為自我放大的反饋循環。",
                  D: "錯誤：qualified approval 指有所保留的贊同。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "修辭語氣基礎題",
              stem: "In an academic book review, if a critic offers 'qualified praise' for a new economic study, what does the phrase mean?",
              options: [
                { label: "A", text: "The critic believes the author holds an accredited doctoral degree." },
                { label: "B", text: "The critic commends the study while noting certain reservations or limitations." },
                { label: "C", text: "The critic rejects every single argument presented in the book." },
                { label: "D", text: "The critic praises the study without a single reservation." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "熟詞僻義：qualified 在學術評論中意為「有限制的、有所保留的（limited / with reservations）」。",
                  "故 qualified praise 表示「肯定其優點，但也點出侷限或保留意見」。"
                ],
                conceptBasis: "學術熟詞僻義（qualified＝有所保留的）。",
                optionAnalysis: {
                  A: "錯誤：受日常義「具備資格」干擾。",
                  B: "正確：準確還原 qualified praise 的「褒中有保留」語意。",
                  C: "錯誤：全面否定並非 praise。",
                  D: "錯誤：毫無保留的讚美應為 unqualified praise。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創雙文本對讀題組",
              passage: {
                title: "Four-Day Workweeks: Productivity Breakthrough or Hidden Burden?",
                meta: "100% 原創 Text A / Text B 經濟社會雙文本（約295字）",
                blocks: [
                  {
                    label: "Text A",
                    body: "Recent multi-company trials of the four-day workweek—maintaining 100 percent of pay for 80 percent of scheduled hours—have challenged the century-old assumption that longer desk time equals higher output. Participating software, consulting, and design firms reported that employees eliminated redundant meetings, automated routine reporting, and concentrated more deeply during core hours. Not only did quarterly revenue remain steady or climb slightly, but staff burnout and voluntary resignations fell sharply. Proponents argue that shortening the standard week forces organizations to measure results rather than mere visibility, unlocking sustainable productivity gains that benefit both employers and families."
                  },
                  {
                    label: "Text B",
                    body: "While corporate trials of the four-day workweek have generated enthusiastic headlines, generalizing their success across the entire labor market overlooks structural realities. Knowledge-sector workers can often compress five days of emails and slide decks into four; nurses, transit operators, eldercare aides, and retail clerks cannot compress physical coverage. Extending four-day schedules to round-the-clock essential services requires hiring roughly 20 percent more staff—a payroll cost that cash-strapped municipalities and small businesses cannot easily absorb. Worse still, in firms where workloads are not genuinely reduced, a compressed week quietly morphs into four exhausting ten-hour marathons, penalizing working parents who rely on fixed school-pickup schedules. Without sector-specific funding and realistic workload caps, a universal four-day mandate risks widening the divide between privileged salaried professionals and frontline hourly workers."
                  }
                ]
              },
              stem: "How does Text B primarily relate to the argument presented in Text A?",
              options: [
                { label: "A", text: "It proves that software firms in Text A fabricated their quarterly revenue data." },
                { label: "B", text: "It agrees that frontline essential services can easily adopt a four-day week at zero extra cost." },
                { label: "C", text: "It qualifies Text A's optimism by highlighting structural limits in non-office sectors and workload compression." },
                { label: "D", text: "It urges governments to lengthen the standard workweek to six days to protect small businesses." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "Text A 肯定軟體、顧問等白領產業實施週休三日的正向試驗結果。",
                  "Text B 以 While 讓步開頭，並未指控數據造假，而是指出「將白領試驗推論至整體勞動市場」忽略了現場必要服務業（醫護、交通、零售）無法壓縮工時、人力成本大增及工時變相擠壓等結構問題。",
                  "因此 Text B 是對 Text A 的樂觀論點進行「條件限定與複雜化（qualifies）」。"
                ],
                conceptBasis: "雙文本立場關係判讀（Qualify / Complicate）。",
                optionAnalysis: {
                  A: "錯誤：Text B 未指控數據造假，僅指出不宜過度推論至所有產業。",
                  B: "錯誤：Text B 明確說現場服務業須增聘約 20% 人力，成本高昂。",
                  C: "正確：精準概括 Text B 對非辦公室產業限制與工時壓縮風險的補充限定。",
                  D: "錯誤：Text B 未主張延長為每週工作六天。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創雙文本對讀題組",
              passage: {
                title: "Four-Day Workweeks: Productivity Breakthrough or Hidden Burden?",
                meta: "100% 原創 Text A / Text B 經濟社會雙文本（約295字）",
                blocks: [
                  {
                    label: "Text A",
                    body: "Recent multi-company trials of the four-day workweek—maintaining 100 percent of pay for 80 percent of scheduled hours—have challenged the century-old assumption that longer desk time equals higher output. Participating software, consulting, and design firms reported that employees eliminated redundant meetings, automated routine reporting, and concentrated more deeply during core hours. Not only did quarterly revenue remain steady or climb slightly, but staff burnout and voluntary resignations fell sharply. Proponents argue that shortening the standard week forces organizations to measure results rather than mere visibility, unlocking sustainable productivity gains that benefit both employers and families."
                  },
                  {
                    label: "Text B",
                    body: "While corporate trials of the four-day workweek have generated enthusiastic headlines, generalizing their success across the entire labor market overlooks structural realities. Knowledge-sector workers can often compress five days of emails and slide decks into four; nurses, transit operators, eldercare aides, and retail clerks cannot compress physical coverage. Extending four-day schedules to round-the-clock essential services requires hiring roughly 20 percent more staff—a payroll cost that cash-strapped municipalities and small businesses cannot easily absorb. Worse still, in firms where workloads are not genuinely reduced, a compressed week quietly morphs into four exhausting ten-hour marathons, penalizing working parents who rely on fixed school-pickup schedules. Without sector-specific funding and realistic workload caps, a universal four-day mandate risks widening the divide between privileged salaried professionals and frontline hourly workers."
                  }
                ]
              },
              stem: "Why does the author of Text B mention 'nurses, transit operators, eldercare aides, and retail clerks'?",
              options: [
                { label: "A", text: "To argue that these workers already enjoy lower burnout rates than software engineers." },
                { label: "B", text: "To suggest that automated reporting tools should replace all hospital and transit staff." },
                { label: "C", text: "To prove that small businesses pay higher salaries than consulting firms." },
                { label: "D", text: "To illustrate occupations requiring continuous physical presence that cannot simply be compressed into fewer hours." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "定位舉例所在句：nurses, transit operators, eldercare aides, and retail clerks cannot compress physical coverage。",
                  "作者列舉這四類前線職業，正是為了具體例證「需要現場連續輪班值守的工作無法像白領簡報一樣壓縮工時」。"
                ],
                conceptBasis: "修辭功能題（Why mention X? → 支撐抽象論點）。",
                optionAnalysis: {
                  A: "錯誤：原文未說這些職業倦怠率較低。",
                  B: "錯誤：原文並未主張用自動化取代醫護與交通人員。",
                  C: "錯誤：原文未比較中小企業與顧問公司薪資高低。",
                  D: "正確：精準對應 cannot compress physical coverage 的核心論點。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創雙文本對讀題組",
              passage: {
                title: "Four-Day Workweeks: Productivity Breakthrough or Hidden Burden?",
                meta: "100% 原創 Text A / Text B 經濟社會雙文本（約295字）",
                blocks: [
                  {
                    label: "Text A",
                    body: "Recent multi-company trials of the four-day workweek—maintaining 100 percent of pay for 80 percent of scheduled hours—have challenged the century-old assumption that longer desk time equals higher output. Participating software, consulting, and design firms reported that employees eliminated redundant meetings, automated routine reporting, and concentrated more deeply during core hours. Not only did quarterly revenue remain steady or climb slightly, but staff burnout and voluntary resignations fell sharply. Proponents argue that shortening the standard week forces organizations to measure results rather than mere visibility, unlocking sustainable productivity gains that benefit both employers and families."
                  },
                  {
                    label: "Text B",
                    body: "While corporate trials of the four-day workweek have generated enthusiastic headlines, generalizing their success across the entire labor market overlooks structural realities. Knowledge-sector workers can often compress five days of emails and slide decks into four; nurses, transit operators, eldercare aides, and retail clerks cannot compress physical coverage. Extending four-day schedules to round-the-clock essential services requires hiring roughly 20 percent more staff—a payroll cost that cash-strapped municipalities and small businesses cannot easily absorb. Worse still, in firms where workloads are not genuinely reduced, a compressed week quietly morphs into four exhausting ten-hour marathons, penalizing working parents who rely on fixed school-pickup schedules. Without sector-specific funding and realistic workload caps, a universal four-day mandate risks widening the divide between privileged salaried professionals and frontline hourly workers."
                  }
                ]
              },
              stem: "Based on both texts, which statement would BOTH authors most likely agree on?",
              options: [
                { label: "A", text: "In knowledge-based industries, eliminating inefficient tasks can make a four-day schedule viable." },
                { label: "B", text: "A single mandatory four-day law should immediately apply to every industry without exception." },
                { label: "C", text: "Working parents always benefit when five days of work are squeezed into four ten-hour shifts." },
                { label: "D", text: "Longer desk hours are the only reliable indicator of an employee's contribution." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢索兩篇文本的共識交集（Common Ground）：",
                  "Text A 舉軟體、顧問與設計公司消除冗餘會議、成功維持營收為證；Text B 第二句也承認 Knowledge-sector workers can often compress five days of emails and slide decks into four。",
                  "兩者對「知識型產業透過精簡低效流程有望落實四天工時」具有明確共識。"
                ],
                conceptBasis: "雙文本共識交集（Common Ground）整合題。",
                optionAnalysis: {
                  A: "正確：Text A 與 Text B 皆肯定知識型辦公室工作具備壓縮工時的可行性。",
                  B: "錯誤：Text B 明確反對缺乏配套的全面一體適用（universal mandate）。",
                  C: "錯誤：Text B 指出四天十小時反而懲罰需固定接送小孩的職場父母。",
                  D: "錯誤：Text A 開宗明義即推翻「久坐等於高產出」的舊假設。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創雙文本對讀題組",
              passage: {
                title: "Four-Day Workweeks: Productivity Breakthrough or Hidden Burden?",
                meta: "100% 原創 Text A / Text B 經濟社會雙文本（約295字）",
                blocks: [
                  {
                    label: "Text A",
                    body: "Recent multi-company trials of the four-day workweek—maintaining 100 percent of pay for 80 percent of scheduled hours—have challenged the century-old assumption that longer desk time equals higher output. Participating software, consulting, and design firms reported that employees eliminated redundant meetings, automated routine reporting, and concentrated more deeply during core hours. Not only did quarterly revenue remain steady or climb slightly, but staff burnout and voluntary resignations fell sharply. Proponents argue that shortening the standard week forces organizations to measure results rather than mere visibility, unlocking sustainable productivity gains that benefit both employers and families."
                  },
                  {
                    label: "Text B",
                    body: "While corporate trials of the four-day workweek have generated enthusiastic headlines, generalizing their success across the entire labor market overlooks structural realities. Knowledge-sector workers can often compress five days of emails and slide decks into four; nurses, transit operators, eldercare aides, and retail clerks cannot compress physical coverage. Extending four-day schedules to round-the-clock essential services requires hiring roughly 20 percent more staff—a payroll cost that cash-strapped municipalities and small businesses cannot easily absorb. Worse still, in firms where workloads are not genuinely reduced, a compressed week quietly morphs into four exhausting ten-hour marathons, penalizing working parents who rely on fixed school-pickup schedules. Without sector-specific funding and realistic workload caps, a universal four-day mandate risks widening the divide between privileged salaried professionals and frontline hourly workers."
                  }
                ]
              },
              stem: "According to Text B, what unintended consequence occurs when companies adopt a four-day week without actually lowering employees' workloads?",
              options: [
                { label: "A", text: "Municipal budgets immediately receive a 20 percent surplus in tax revenue." },
                { label: "B", text: "Employees end up working grueling ten-hour days that disrupt caregiving routines." },
                { label: "C", text: "Hourly retail clerks automatically transition into salaried consulting roles." },
                { label: "D", text: "Voluntary resignations drop to zero across all essential service sectors." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位 Text B 倒數第二句：in firms where workloads are not genuinely reduced, a compressed week quietly morphs into four exhausting ten-hour marathons, penalizing working parents who rely on fixed school-pickup schedules。",
                  "可知未實質減量只會變成疲憊的四天十小時馬拉松，衝擊育兒接送作息。"
                ],
                conceptBasis: "雙文本細節定位與因果結果判讀。",
                optionAnalysis: {
                  A: "錯誤：Text B 指市政府財政吃緊，並非獲得稅收盈餘。",
                  B: "正確：精準對應 four exhausting ten-hour marathons 與 fixed school-pickup schedules。",
                  C: "錯誤：原文未說零售人員會轉成顧問職。",
                  D: "錯誤：離職率下降出現在 Text A 的試驗公司，非未減量情境。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科批判閱讀思辨題",
              passage: {
                title: "Should Cities Ban Cashless Retail?",
                meta: "100% 原創公共政策批判短文（約165字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Several metropolitan councils have recently outlawed cashless storefronts, requiring cafes and pharmacies to accept physical currency. Critics of the ban contend that either cities embrace frictionless digital payments to modernize commerce, or they condemn local merchants to slow queues and higher robbery risks. Yet framing the debate in such stark terms ignores how hybrid checkout systems already operate smoothly across Europe and East Asia. More importantly, advocates of digital-only retail assume that virtually every urban resident holds a bank account and smartphone—an assumption contradicted by census surveys showing that low-income seniors, recent migrants, and unbanked workers still rely heavily on cash for daily groceries. Protecting the option to pay in cash does not forbid tap-to-pay convenience; it merely ensures that technological upgrades do not silently lock vulnerable citizens out of everyday commerce."
                  }
                ]
              },
              stem: "[超綱延伸] Which logical fallacy does the author accuse critics of the cashless ban of committing?",
              options: [
                { label: "A", text: "Appeal to tradition, by claiming physical coins are morally superior to digital ledgers." },
                { label: "B", text: "Circular reasoning, by defining robbery strictly in terms of electronic fraud." },
                { label: "C", text: "False dichotomy, by portraying digital modernization and accepting cash as mutually exclusive extremes." },
                { label: "D", text: "Ad hominem, by attacking the personal character of European store owners." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位第二句：Critics... contend that either cities embrace frictionless digital payments... or they condemn local merchants to slow queues and higher robbery risks。",
                  "第三句反駁：framing the debate in such stark terms ignores how hybrid checkout systems already operate smoothly（指出存在「混合結帳系統」的中間方案）。",
                  "把有中間解法的議題硬塞成「非 A 即 B」二選一，正是典型的「假二分法（False dichotomy）」。"
                ],
                conceptBasis: "邏輯謬誤辨識（either... or... ＋ 忽略混合方案 ＝ False Dichotomy）。",
                optionAnalysis: {
                  A: "錯誤：反對禁令者主張全面數位化，並非訴諸傳統。",
                  B: "錯誤：文中未出現循環論證。",
                  C: "正確：精準對應 either... or... 的極端二分框架與 hybrid checkout systems 的反例。",
                  D: "錯誤：文中沒有人身攻擊。"
                }
              }
            },
            {
              id: "en-en3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科批判閱讀思辨題",
              passage: {
                title: "Should Cities Ban Cashless Retail?",
                meta: "100% 原創公共政策批判短文（約165字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Several metropolitan councils have recently outlawed cashless storefronts, requiring cafes and pharmacies to accept physical currency. Critics of the ban contend that either cities embrace frictionless digital payments to modernize commerce, or they condemn local merchants to slow queues and higher robbery risks. Yet framing the debate in such stark terms ignores how hybrid checkout systems already operate smoothly across Europe and East Asia. More importantly, advocates of digital-only retail assume that virtually every urban resident holds a bank account and smartphone—an assumption contradicted by census surveys showing that low-income seniors, recent migrants, and unbanked workers still rely heavily on cash for daily groceries. Protecting the option to pay in cash does not forbid tap-to-pay convenience; it merely ensures that technological upgrades do not silently lock vulnerable citizens out of everyday commerce."
                  }
                ]
              },
              stem: "[超綱延伸] Which of the following findings would most effectively WEAKEN the author's primary argument in favor of requiring stores to accept cash?",
              options: [
                { label: "A", text: "A study showing that smartphone battery life decreases slightly in freezing winter weather." },
                { label: "B", text: "A report confirming that tap-to-pay transactions remain popular among college students." },
                { label: "C", text: "A survey revealing that European cafes frequently display menus in multiple languages." },
                { label: "D", text: "Evidence showing that municipal free-banking programs have achieved 99.9% universal digital payment access while cash-handling costs force small neighborhood grocers to close." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "找出作者的核心論點與前提：作者支持保留現金選項，是因為「仍有低收長者、新移民與無銀行帳戶者依賴現金」，且認為混合結帳能兼顧各方。",
                  "若要最有力地削弱（WEAKEN）此論點，必須直接打擊該前提或顯示強制收現的代價反傷弱勢。",
                  "指出免費公辦帳戶已實現 99.9% 數位支付普及（削弱弱勢被排除的前提），且收現成本導致社區小店倒閉（顯示強制收現的嚴重副作用），最具削弱力。"
                ],
                conceptBasis: "批判閱讀削弱題（Weaken＝動搖核心前提與權衡）。",
                optionAnalysis: {
                  A: "錯誤：手機低溫耗電反而支持保留現金，屬於強化而非削弱。",
                  B: "錯誤：大學生愛用感應支付不影響弱勢族群依賴現金的事實。",
                  C: "錯誤：多語菜單與支付包容性無關。",
                  D: "正確：直接瓦解「弱勢無管道使用數位支付」的核心前提，並揭示政策對在地小店的負面衝擊。"
                }
              }
            }
          ]
        },
        {
          id: "en3-2-u2",
          gradeId: "en3",
          gradeLabel: "高三",
          semesterId: "en3-2",
          semesterLabel: "三下",
          bookLabel: "學測衝刺",
          track: "學測衝刺",
          code: "Ch5",
          title: "學測綜合測驗（克漏字）、文意選填與 5 選 4 篇章結構實戰",
          subtitle: "全真高密度短長文題組＋轉折／指代邏輯訊號分析",
          examTags: ["綜合測驗", "文意選填", "篇章結構5選4", "指代與銜接"],
          summary: "針對學測英文占分極重且最易連環失分的三大題型——綜合測驗（Cloze）、文意選填（Word Bank）與 5 選 4 篇章結構（Discourse Structure），建立可複製的解題 SOP：詞性快速分類、代名詞回指鏈（Anaphora）、轉折邏輯與總分結構對位。",
          lessons: {
            basic: {
              focus: "掌握文意選填「詞性先行定位法」與綜合測驗「固定搭配詞（Collocations）」檢核。",
              keyPoints: [
                {
                  heading: "文意選填 4 步 SOP：先分類詞性，再鎖定句型空缺",
                  content: "文意選填切忌逐字硬翻 10 個選項。正確流程為：(1) 掃描選項標註詞性（n. / v. / adj. / adv. / V-pp / V-ing），特別留意「一詞多性」字；(2) 觀察空格前後結構（如冠詞 a/the 後必接名詞、be + ___ + prep. 多為 V-pp 或 adj.）；(3) 縮小候選至 2–3 字後比對上下文語意；(4) 填入後檢查動詞時態與單複數一致。",
                  formula: "Step 1: Tag POS → Step 2: Predict Slot POS → Step 3: Match Context & Collocation",
                  svgCaption: "文意選填詞性預測與快速刪去流程圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#2563eb"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">文意選填黃金解題流：詞性先行縮限候選</text><rect x="20" y="52" width="132" height="118" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="86" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. 選項詞性分組</text><text x="86" y="98" text-anchor="middle" font-size="10" fill="#1e3a8a">N: 3 個 | V: 3 個</text><text x="86" y="118" text-anchor="middle" font-size="10" fill="#1e3a8a">Adj: 2 | Adv: 2</text><text x="86" y="142" text-anchor="middle" font-size="10" fill="#475569">標記兼類字 (n./v.)</text><line x1="154" y1="111" x2="170" y2="111" stroke="#2563eb" stroke-width="2" marker-end="url(#en-en3-2-u2-b1-arr)"/><rect x="174" y="52" width="132" height="118" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><text x="240" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">2. 空格結構定性</text><text x="240" y="98" text-anchor="middle" font-size="10" fill="#166534">the + [Adj] + N</text><text x="240" y="118" text-anchor="middle" font-size="10" fill="#166534">to + [V 原形]</text><text x="240" y="142" text-anchor="middle" font-size="10" fill="#166534">have + [Adv] + V-pp</text><line x1="308" y1="111" x2="324" y2="111" stroke="#2563eb" stroke-width="2" marker-end="url(#en-en3-2-u2-b1-arr)"/><rect x="328" y="52" width="132" height="118" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="394" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">3. 語意與搭配驗證</text><text x="394" y="98" text-anchor="middle" font-size="10" fill="#78350f">10 選 1 → 變 2 選 1</text><text x="394" y="118" text-anchor="middle" font-size="10" fill="#78350f">核對介系詞搭配</text><text x="394" y="142" text-anchor="middle" font-size="10" fill="#78350f">核對正負語氣極性</text><g class="svg-anno"><rect x="20" y="188" width="440" height="50" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">高分秘訣：副詞 (Adv.) 選項最少，優先從修飾動詞／形容詞的空格下手秒殺！</text><text x="240" y="227" text-anchor="middle" font-size="10" fill="#475569">注意分詞當形容詞（V-ing 令人… / V-pp 感到… 或被動）常偽裝在動詞選項裡</text></g></svg>`
                },
                {
                  heading: "綜合測驗（克漏字）三大高頻考點：轉折、搭配、文法",
                  content: "學測綜合測驗每篇 5 題，高度集中於三大類：(1) 語意轉折副詞（However, Nevertheless, Moreover, Therefore, Meanwhile, Otherwise）；(2) 動詞與介系詞固定搭配（be prone to, attribute A to B, take a toll on, cope with, stem from）；(3) 跨句語法線索（關代 which/where、分詞構句、假設語氣與時態呼應）。",
                  formula: "Cloze Precision = Discourse Marker (邏輯) + Collocation (搭配) + Syntax (句法)",
                  svgCaption: "綜合測驗三大考點診斷矩陣",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">學測綜合測驗（Cloze）三大命題支柱</text><rect x="20" y="48" width="136" height="134" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. 轉折邏輯詞</text><text x="88" y="94" text-anchor="middle" font-size="10" fill="#334155">對比：Conversely</text><text x="88" y="114" text-anchor="middle" font-size="10" fill="#334155">讓步：Nevertheless</text><text x="88" y="134" text-anchor="middle" font-size="10" fill="#334155">因果：Consequently</text><text x="88" y="154" text-anchor="middle" font-size="10" fill="#334155">遞進：Furthermore</text><rect x="172" y="48" width="136" height="134" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">2. 固定搭配詞</text><text x="240" y="94" text-anchor="middle" font-size="10" fill="#334155">be prone to (易於)</text><text x="240" y="114" text-anchor="middle" font-size="10" fill="#334155">take a toll on</text><text x="240" y="134" text-anchor="middle" font-size="10" fill="#334155">give rise to (引發)</text><text x="240" y="154" text-anchor="middle" font-size="10" fill="#334155">in light of (鑑於)</text><rect x="324" y="48" width="136" height="134" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">3. 句法結構題</text><text x="392" y="94" text-anchor="middle" font-size="10" fill="#334155">介系詞 + which</text><text x="392" y="114" text-anchor="middle" font-size="10" fill="#334155">分詞構句主被動</text><text x="392" y="134" text-anchor="middle" font-size="10" fill="#334155">連接詞 vs 介系詞</text><text x="392" y="154" text-anchor="middle" font-size="10" fill="#334155">動詞時態與一致</text><g class="svg-anno"><rect x="20" y="196" width="440" height="44" rx="8" fill="#fee2e2" stroke="#f87171"/><text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防呆檢查：看到逗號隔開兩子句，不可選副詞 However，必須選連接詞（while / though）</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#7f1d1d">副詞（However, Therefore）只能配句號（.）或分號（;），不能單獨接逗號！</text></g></svg>`
                }
              ],
              quickCheck: "辨別語法：The project ran over budget, ______ the board still approved phase two. 空格可填 however 嗎？答案：不可！逗號無法連接兩獨立子句，須填對等連接詞 yet 或 but（若改分號 ; 才可填 however）。"
            },
            standard: {
              focus: "攻克新制學測「5 選 4 篇章結構」：運用指代鏈、詞彙復現與總分層次精準對位。",
              keyPoints: [
                {
                  heading: "篇章結構（5 選 4）三大鎖定錨點：指代、復現、轉折",
                  content: "學測 5 選 4（多一個高相似度干擾句）最忌憑語感亂猜。應鎖定三大硬線索：(1) 代名詞與限定詞回指（This phenomenon, Such measures, They, The former/latter 必須緊接前句已出現的名詞）；(2) 核心關鍵字復現或上下位詞呼應（如前句提 pollinators → 選項接 bees and butterflies）；(3) 邏輯轉折詞（However, By contrast, For instance）精準銜接前後句方向。",
                  formula: "Cohesion Locks = Reference (This/Such/They) + Lexical Echo (同義復現) + Transition",
                  svgCaption: "5 選 4 篇章結構前後句無縫咬合示意圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0f766e"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">5 選 4 篇章結構：三層咬合鎖定法</text><rect x="24" y="46" width="432" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">前句 (Preceding): ...many coastal towns built concrete seawalls.</text><text x="240" y="80" text-anchor="middle" font-size="10" fill="#1e3a8a">關鍵錨點：concrete seawalls（複數名詞、人工防波堤）</text><line x1="240" y1="88" x2="240" y2="104" stroke="#0f766e" stroke-width="2" marker-end="url(#en-en3-2-u2-s1-arr)"/><rect x="24" y="108" width="432" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="240" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">填入句 (Target): Yet these rigid barriers often accelerate beach erosion.</text><text x="240" y="144" text-anchor="middle" font-size="10" fill="#166534">咬合 1: Yet 轉折 + 咬合 2: these rigid barriers 回指 seawalls</text><line x1="240" y1="154" x2="240" y2="170" stroke="#0f766e" stroke-width="2" marker-end="url(#en-en3-2-u2-s1-arr)"/><rect x="24" y="174" width="432" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">後句 (Following): As sand vanishes, engineers are turning to living reefs.</text><g class="svg-anno"><rect x="24" y="218" width="432" height="28" rx="6" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">咬合 3: 填入句尾 beach erosion 直接引出後句 As sand vanishes（因果無縫銜接）</text></g></svg>`
                },
                {
                  heading: "揪出 5 選 4 中的「多餘干擾選項（The Distractor）」",
                  content: "新制學測 5 選 4 的第 5 個干擾句通常具備三大特徵：(1) 關鍵字表面相關但焦點偏離（Off-focus：全文談海堤生態，干擾句卻突然講觀光飯店票價）；(2) 代名詞懸空找不到先行詞（Dangling Reference）；(3) 邏輯重複或與段落時間軸斷裂。利用「雙向檢驗（既接得上句、又引得出下句）」可 100% 踢除干擾項。",
                  formula: "Valid Fit = Fits Left Context (承上) AND Fits Right Context (啟下)",
                  svgCaption: "5 選 4 干擾句識別與雙向檢驗儀表板",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">5 選 4 踢除干擾句：三大警訊檢查表</text><rect x="24" y="48" width="136" height="130" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/><text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">警訊 1：代詞懸空</text><text x="92" y="96" text-anchor="middle" font-size="10" fill="#334155">句首出現 Such a...</text><text x="92" y="116" text-anchor="middle" font-size="10" fill="#334155">或 They / This，</text><text x="92" y="136" text-anchor="middle" font-size="10" fill="#334155">但前句完全找不到</text><text x="92" y="156" text-anchor="middle" font-size="10" fill="#334155">對應的先行詞</text><rect x="172" y="48" width="136" height="130" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">警訊 2：單向斷裂</text><text x="240" y="96" text-anchor="middle" font-size="10" fill="#334155">看似承接上句字詞，</text><text x="240" y="116" text-anchor="middle" font-size="10" fill="#334155">卻讓下句的 However</text><text x="240" y="136" text-anchor="middle" font-size="10" fill="#334155">或 Therefore 失去</text><text x="240" y="156" text-anchor="middle" font-size="10" fill="#334155">合理邏輯對象</text><rect x="320" y="48" width="136" height="130" rx="8" fill="#f3e8ff" stroke="#a855f7" stroke-width="1.5"/><text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#7e22ce">警訊 3：微幅離題</text><text x="388" y="96" text-anchor="middle" font-size="10" fill="#334155">借用全文熱門詞，</text><text x="388" y="116" text-anchor="middle" font-size="10" fill="#334155">卻跳入無關支線</text><text x="388" y="136" text-anchor="middle" font-size="10" fill="#334155">（如政策文突插</text><text x="388" y="156" text-anchor="middle" font-size="10" fill="#334155">歷史軼聞）</text><g class="svg-anno"><rect x="24" y="194" width="432" height="46" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">黃金複驗法：四格填完後「連貫默讀」整段，確認每一個轉折詞都順暢無突兀</text><text x="240" y="231" text-anchor="middle" font-size="10" fill="#065f46">多餘的那一句往往是單獨看像好句子，放進任何一格卻都格格不入</text></g></svg>`
                }
              ],
              quickCheck: "若空格後句開頭是 'This unexpected shift prompted regulators to revise safety codes.'，空格句必須包含什麼元素？答案：一個「出乎意料的轉變或趨勢（unexpected shift）」，供 This unexpected shift 回指。"
            },
            advanced: {
              focus: "[超綱延伸] 剖析篇章語言學中的「主題推進（Thematic Progression）」與「高階副詞語氣微調」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 主題推進模式（Given-New Information Flow）",
                  content: "英文高階學術段落遵循「舊資訊在前（Theme）、新資訊在後（Rheme）」的鏈式推進：句 1 尾端引進的新概念（Rheme 1），往往成為句 2 開頭的已知主題（Theme 2）。掌握 Given-New 資訊流，即使沒有明顯轉折詞（However / Therefore），也能一眼判別篇章結構唯一正確順序。",
                  formula: "Sentence 1: [Old A → New B]  ⇒  Sentence 2: [Old B → New C]  ⇒  Sentence 3: [Old C → New D]",
                  svgCaption: "[超綱延伸] Given-New 資訊鏈式推進圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#7c3aed"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">[超綱延伸] Given-New 鏈式推進（無轉折詞也能秒排）</text><rect x="24" y="48" width="196" height="36" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="122" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">S1 舊: Urban heat islands</text><rect x="244" y="48" width="212" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="350" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">S1 新: intensify summer nights</text><path d="M350,86 L122,108" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en3-2-u2-a1-arr)"/><rect x="24" y="112" width="196" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="122" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">S2 舊: These warmer nights</text><rect x="244" y="112" width="212" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="350" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">S2 新: strain regional power grids</text><path d="M350,150 L122,172" fill="none" stroke="#7c3aed" stroke-width="2" marker-end="url(#en-en3-2-u2-a1-arr)"/><rect x="24" y="176" width="196" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="122" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">S3 舊: To relieve that strain,</text><rect x="244" y="176" width="212" height="36" rx="6" fill="#fce7f3" stroke="#db2777"/><text x="350" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#be185d">S3 新: cities plant reflective roofs</text><g class="svg-anno"><rect x="24" y="220" width="432" height="26" rx="6" fill="#ede9fe" stroke="#a78bfa"/><text x="240" y="237" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">階梯式接龍：前句尾（新資訊）＝下句首（舊資訊），構成嚴密篇章連貫</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 高階篇章轉折副詞的細微語氣差異",
                  content: "分科克漏字常將多個「看似都能表轉折或補充」的副詞並列，必須辨析微差：Nevertheless / Nonetheless（承接前文事實，指出「儘管如此仍發生」的讓步轉折）；Conversely / By contrast（並列比較兩者的「正反對照」）；Instead（否定前者、改以「取而代之」）；Indeed（進一步強化證實前句，意為「確實／甚至」）；Meanwhile（同步進行的另一事件）。",
                  formula: "Nevertheless (讓步) vs. Conversely (對照) vs. Instead (替代) vs. Indeed (強化)",
                  svgCaption: "[超綱延伸] C1 轉折副詞精準語用四象限",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">[超綱延伸] 高階轉折副詞四象限辨析</text><rect x="24" y="46" width="208" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="128" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Nevertheless（儘管如此）</text><text x="128" y="86" text-anchor="middle" font-size="10" fill="#334155">承認障礙存在，結果卻逆勢發生</text><text x="128" y="102" text-anchor="middle" font-size="10" fill="#1e40af">Costly; nevertheless, vital.</text><rect x="248" y="46" width="208" height="66" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/><text x="352" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">Conversely（反觀／相反地）</text><text x="352" y="86" text-anchor="middle" font-size="10" fill="#334155">對稱比較 A 與 B 相反的趨勢</text><text x="352" y="102" text-anchor="middle" font-size="10" fill="#9d174d">North rose; conversely, South fell.</text><rect x="24" y="122" width="208" height="66" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="128" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">Instead（取而代之）</text><text x="128" y="162" text-anchor="middle" font-size="10" fill="#334155">前句必有否定，後句提出替代方案</text><text x="128" y="178" text-anchor="middle" font-size="10" fill="#854d0e">Did not quit; instead, adapted.</text><rect x="248" y="122" width="208" height="66" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><text x="352" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Indeed（確實／甚至）</text><text x="352" y="162" text-anchor="middle" font-size="10" fill="#334155">同向強化前句，語氣更進一層</text><text x="352" y="178" text-anchor="middle" font-size="10" fill="#065f46">Fast; indeed, the fastest ever.</text><g class="svg-anno"><rect x="24" y="200" width="432" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">速判秘訣：前句有 not / never → 優先檢驗 Instead；前後同向加碼 → 選 Indeed</text><text x="240" y="233" text-anchor="middle" font-size="10" fill="#475569">兩組對象對稱比較（A 增 vs. B 減）→ 選 Conversely / By contrast</text></g></svg>`
                }
              ],
              quickCheck: "填入最適轉折副詞：The startup did not retreat after its prototype failed; ______, it redesigned the battery from scratch. 答案：instead（前句含否定 did not retreat，後句提出替代行動）。"
            }
          },
          confusions: [
            {
              title: "綜合測驗高頻混淆：連接詞 vs. 介系詞 vs. 副詞",
              compareTable: {
                headers: ["邏輯意義", "從屬連接詞 (+ S V)", "介系詞 (+ N / V-ing)", "轉折副詞 (; / .)"],
                rows: [
                  ["讓步", "although / though / even though", "despite / in spite of", "nevertheless / nonetheless"],
                  ["原因", "because / since / as", "because of / due to / owing to", "therefore / consequently"],
                  ["條件", "unless / provided that", "without / in case of", "otherwise"]
                ]
              },
              trapAlert: "despite 後絕不可直接加 of 或完整子句；正確寫法為 despite + N / V-ing 或 despite the fact that + S V。"
            },
            {
              title: "文意選填易錯：分詞形容詞（V-ing vs. V-pp）的雙重角色",
              compareTable: {
                headers: ["結構位置", "現在分詞 (V-ing)", "過去分詞 (V-pp)"],
                rows: [
                  ["名詞前修飾", "a promising strategy（有前景的）", "a tailored policy（量身打造的）"],
                  ["補語位置", "The data remain compelling.（具說服力）", "Residents grew concerned.（感到擔憂）"],
                  ["判別核心", "主動發出性質／令人感到……", "被動承受動作／主詞本身感到……"]
                ]
              },
              trapAlert: "文意選填中若空格夾在冠詞與名詞間（如 a ______ approach），別只看傳統形容詞，選項裡的 V-pp（如 streamlined, unified）往往是正解！"
            }
          ],
          questions: [
            {
              id: "en-en3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "綜合測驗基礎題",
              stem: "______ the steep initial installation cost, solar microgrids have lowered electricity bills for remote island villages by over 40 percent.",
              options: [
                { label: "A", text: "Although" },
                { label: "B", text: "Despite" },
                { label: "C", text: "However" },
                { label: "D", text: "Unless" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "觀察空格後方結構：the steep initial installation cost 為名詞片語（無動詞）。",
                  "前後語意為讓步關係（初期成本高昂 vs. 仍大幅降低電費）。",
                  "能接名詞片語表「儘管」的介系詞為 Despite。"
                ],
                conceptBasis: "介系詞（Despite + N）vs. 連接詞（Although + S V）vs. 副詞（However）。",
                optionAnalysis: {
                  A: "錯誤：Although 為從屬連接詞，後方須接完整子句（S + V）。",
                  B: "正確：Despite 為介系詞，精準銜接名詞片語並表達讓步語意。",
                  C: "錯誤：However 為副詞，無法引導名詞片語。",
                  D: "錯誤：Unless 為連接詞（除非），詞性與語意皆不合。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文意選填詞性題",
              stem: "To curb plastic waste, the university dining hall introduced a ______ discount for students who bring reusable containers.",
              options: [
                { label: "A", text: "incentive" },
                { label: "B", text: "moderately" },
                { label: "C", text: "modest" },
                { label: "D", text: "encourage" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "觀察空格位置：a ______ discount，夾在不定冠詞 a 與名詞 discount 之間，需填入形容詞修飾 discount。",
                  "檢視四項詞性：incentive (n.)、moderately (adv.)、modest (adj. 適度的／小額的)、encourage (v.)。",
                  "僅 modest 符合形容詞詞性與語意（提供小額折扣）。"
                ],
                conceptBasis: "文意選填詞性先行定位法（a + Adj. + N）。",
                optionAnalysis: {
                  A: "錯誤：incentive 為名詞（誘因），放於此處與 discount 詞性重疊。",
                  B: "錯誤：moderately 為副詞，不能直接修飾名詞 discount。",
                  C: "正確：modest 為形容詞，a modest discount 意為「小額／適度折扣」。",
                  D: "錯誤：encourage 為動詞原形，詞性不符。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創綜合測驗題組",
              passage: {
                title: "Why Quiet Carriages Are Expanding on Commuter Trains",
                meta: "100% 原創綜合測驗短文（約165字）",
                blocks: [
                  {
                    label: "Cloze Passage",
                    body: "As metropolitan rail networks grow increasingly crowded, transit agencies across Europe and Asia are designating more 'quiet carriages' where phone calls and loud audio are discouraged. At first, skeptics doubted whether voluntary signage alone could alter commuter habits. [ 1 ], passenger surveys revealed a striking shift: once a shared norm was visibly posted, riders policed their own volume without requiring conductors to issue fines. Psychologists attribute this compliance [ 2 ] 'social proof'—the tendency to mirror the calm behavior of surrounding peers. Quiet zones have proven especially valuable for neurodivergent commuters and exhausted healthcare workers who are prone to sensory overload after long shifts. Critics still note that enforcing silence during peak rush hour can spark occasional friction among tourists unaware of local etiquette. Nevertheless, ridership satisfaction scores consistently climb after quiet cars launch, proving that a low-cost behavioral design can meaningfully improve daily urban mobility."
                  }
                ]
              },
              stem: "Which discourse marker best fits blank [ 1 ] in the passage?",
              options: [
                { label: "A", text: "Consequently" },
                { label: "B", text: "Furthermore" },
                { label: "C", text: "Similarly" },
                { label: "D", text: "However" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "前句說：懷疑論者起初質疑光靠自願標示能否改變通勤族習慣（負向懷疑）。",
                  "後句說：乘客調查卻顯示驚人轉變，只要貼出規範，大家就會自我約束音量（正向結果）。",
                  "前後為明確語意反轉，且後方有逗號，應選轉折副詞 However。"
                ],
                conceptBasis: "綜合測驗上下文邏輯轉折判斷。",
                optionAnalysis: {
                  A: "錯誤：Consequently 表因果（因此），與前後反轉關係不符。",
                  B: "錯誤：Furthermore 表同向遞進（此外），不符轉折。",
                  C: "錯誤：Similarly 表相似對照，與語意相反。",
                  D: "正確：However 精準銜接「起初質疑」與「實測大幅改觀」的轉折。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創綜合測驗題組",
              passage: {
                title: "Why Quiet Carriages Are Expanding on Commuter Trains",
                meta: "100% 原創綜合測驗短文（約165字）",
                blocks: [
                  {
                    label: "Cloze Passage",
                    body: "As metropolitan rail networks grow increasingly crowded, transit agencies across Europe and Asia are designating more 'quiet carriages' where phone calls and loud audio are discouraged. At first, skeptics doubted whether voluntary signage alone could alter commuter habits. [ 1 ], passenger surveys revealed a striking shift: once a shared norm was visibly posted, riders policed their own volume without requiring conductors to issue fines. Psychologists attribute this compliance [ 2 ] 'social proof'—the tendency to mirror the calm behavior of surrounding peers. Quiet zones have proven especially valuable for neurodivergent commuters and exhausted healthcare workers who are prone to sensory overload after long shifts. Critics still note that enforcing silence during peak rush hour can spark occasional friction among tourists unaware of local etiquette. Nevertheless, ridership satisfaction scores consistently climb after quiet cars launch, proving that a low-cost behavioral design can meaningfully improve daily urban mobility."
                  }
                ]
              },
              stem: "Which preposition best completes the collocation at blank [ 2 ] ('attribute this compliance ___ social proof')?",
              options: [
                { label: "A", text: "to" },
                { label: "B", text: "with" },
                { label: "C", text: "from" },
                { label: "D", text: "into" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "鎖定固定動詞搭配：attribute A to B（將 A 歸因於 B）。",
                  "本句意為「心理學家將這種配合度歸因於『社會認同』」。"
                ],
                conceptBasis: "綜合測驗高頻動詞搭配（attribute A to B）。",
                optionAnalysis: {
                  A: "正確：attribute... to... 為標準固定搭配。",
                  B: "錯誤：associate 才搭配 with，attribute 不配 with。",
                  C: "錯誤：stem / arise 才搭配 from，attribute 不配 from。",
                  D: "錯誤：into 多與轉化動詞（turn / transform）搭配。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創篇章結構題組",
              passage: {
                title: "Reviving Ancient Terraced Farming Against Extreme Rainfall",
                meta: "100% 原創篇章結構實戰文本（約175字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Across mountainous regions of Asia and the Andes, centuries-old stone terraces once enabled farmers to cultivate steep slopes without triggering landslides. During the late twentieth century, however, rural depopulation left many of these hillside staircases untended. [ 1 ] Without periodic masonry repairs, heavy monsoon downpours quickly washed away topsoil and destabilized entire valleys.\n\nRecently, climate adaptation engineers have begun partnering with local villages to restore abandoned terraces rather than pouring costly concrete retaining walls. [ 2 ] By slowing surface runoff step by step, each flat tier gives rainwater extra time to percolate into underground aquifers, recharging dry-season wells. Field measurements from restored watersheds show that terraced slopes reduce peak flood velocity by nearly half compared with bare hillsides. Just as importantly, revitalizing traditional stonework creates seasonal rural employment while preserving biodiversity corridors for native amphibians and pollinators."
                  }
                ]
              },
              stem: "Which sentence best fits blank [ 1 ] in the first paragraph?",
              options: [
                { label: "A", text: "By contrast, modern greenhouses rely entirely on hydroponic mineral solutions." },
                { label: "B", text: "As younger generations migrated to cities, the dry-stone walls gradually cracked and collapsed." },
                { label: "C", text: "Consequently, underground aquifers overflowed with clean drinking water every winter." },
                { label: "D", text: "These restored watersheds also attracted international adventure tourists." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視 [ 1 ] 前句：rural depopulation left many of these hillside staircases untended（農村人口流失使梯田無人照料）。",
                  "檢視 [ 1 ] 後句：Without periodic masonry repairs, heavy monsoon downpours quickly washed away topsoil（缺乏定期石牆修繕，暴雨迅速沖走表土）。",
                  "中間需要銜接「人口流失」與「石牆缺乏修繕崩壞」的因果句。"
                ],
                conceptBasis: "篇章結構雙向咬合（承接 rural depopulation，引出 masonry repairs）。",
                optionAnalysis: {
                  A: "錯誤：水耕溫室完全離題，無法承接梯田與後句石牆修繕。",
                  B: "正確：年輕世代移往都市呼應 rural depopulation，dry-stone walls cracked 完美引出後句 masonry repairs。",
                  C: "錯誤：與後句表土流失、山谷失穩的負面災情矛盾。",
                  D: "錯誤：restored watersheds 尚未在第一段出現，指代懸空且時間錯置。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創篇章結構題組",
              passage: {
                title: "Reviving Ancient Terraced Farming Against Extreme Rainfall",
                meta: "100% 原創篇章結構實戰文本（約175字）",
                blocks: [
                  {
                    label: "Passage",
                    body: "Across mountainous regions of Asia and the Andes, centuries-old stone terraces once enabled farmers to cultivate steep slopes without triggering landslides. During the late twentieth century, however, rural depopulation left many of these hillside staircases untended. [ 1 ] Without periodic masonry repairs, heavy monsoon downpours quickly washed away topsoil and destabilized entire valleys.\n\nRecently, climate adaptation engineers have begun partnering with local villages to restore abandoned terraces rather than pouring costly concrete retaining walls. [ 2 ] By slowing surface runoff step by step, each flat tier gives rainwater extra time to percolate into underground aquifers, recharging dry-season wells. Field measurements from restored watersheds show that terraced slopes reduce peak flood velocity by nearly half compared with bare hillsides. Just as importantly, revitalizing traditional stonework creates seasonal rural employment while preserving biodiversity corridors for native amphibians and pollinators."
                  }
                ]
              },
              stem: "Which sentence best fits blank [ 2 ] in the second paragraph?",
              options: [
                { label: "A", text: "Nevertheless, concrete dams remain the fastest way to generate hydroelectric power." },
                { label: "B", text: "Farmers in flat river deltas seldom encounter problems with steep mountain slopes." },
                { label: "C", text: "Unlike rigid concrete barriers, porous stone terraces function as a giant natural sponge." },
                { label: "D", text: "In addition, ancient empires taxed hillside harvests to finance coastal fleets." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視 [ 2 ] 前句：restore abandoned terraces rather than pouring costly concrete retaining walls（修復梯田而非灌築昂貴混凝土擋土牆）。",
                  "檢視 [ 2 ] 後句：By slowing surface runoff step by step, each flat tier gives rainwater extra time to percolate into underground aquifers（減緩逕流、讓雨水滲入含水層）。",
                  "空格須承接「混凝土牆 vs. 石造梯田」對比，並引出梯田「蓄水滲透如海綿」的功能。"
                ],
                conceptBasis: "篇章結構詞彙復現與 Given-New 資訊推進。",
                optionAnalysis: {
                  A: "錯誤：水力發電大壩偏離坡地蓄水減洪主軸。",
                  B: "錯誤：平原三角洲與本段梯田修復無關。",
                  C: "正確：Unlike rigid concrete barriers 呼應前句 concrete retaining walls，giant natural sponge 完美引出後句雨水滲入含水層。",
                  D: "錯誤：古代帝國徵稅屬無關歷史支線。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科高階轉折辨析題",
              stem: "[超綱延伸] The coastal reserve did not ban recreational fishing altogether; ______, it established rotating no-take zones that allow juvenile fish stocks to rebound.",
              options: [
                { label: "A", text: "consequently" },
                { label: "B", text: "meanwhile" },
                { label: "C", text: "nevertheless" },
                { label: "D", text: "instead" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "觀察前句：含否定詞 did not ban... altogether（並未全面禁止休閒釣魚）。",
                  "觀察後句：提出替代性折衷做法（改設輪替禁漁區讓幼魚復育）。",
                  "前否後代（not A; ______, B）的標準高階副詞為 instead（取而代之）。"
                ],
                conceptBasis: "C1 高階轉折副詞辨析（Instead 表「否定前案、提出替代方案」）。",
                optionAnalysis: {
                  A: "錯誤：consequently 表因果推導，與「未禁止而改採替代方案」不符。",
                  B: "錯誤：meanwhile 表同時發生的另一平行事件。",
                  C: "錯誤：nevertheless 表讓步（儘管如此仍發生），不帶替代意味。",
                  D: "正確：instead 精準承接前句否定，引出替代策略。"
                }
              }
            },
            {
              id: "en-en3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科篇章推進思辨題",
              stem: "[超綱延伸] Consider the following sentence: 'Early lithium-ion batteries relied heavily on cobalt to stabilize their cathodes.' Applying the Given-New thematic progression principle, which opening sentence would most smoothly follow it?",
              options: [
                { label: "A", text: "Yet mining this scarce metal has raised serious ethical and supply-chain concerns." },
                { label: "B", text: "Modern electric buses are much quieter than diesel coaches on city boulevards." },
                { label: "C", text: "In the nineteenth century, steam locomotives dominated cross-continental freight." },
                { label: "D", text: "Solar panels convert sunlight directly into direct current via silicon wafers." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分析原句的 Given-New 結構：句首舊資訊為 Early lithium-ion batteries，句尾新焦點（Rheme）為 cobalt（鈷）及其穩定陰極的角色。",
                  "依鏈式主題推進原則，下一句開頭應直接承接新焦點 cobalt（以 this scarce metal 回指），並推進到下一層新資訊（倫理與供應鏈隱憂）。"
                ],
                conceptBasis: "Given-New 主題推進與同義名詞回指（cobalt → this scarce metal）。",
                optionAnalysis: {
                  A: "正確：this scarce metal 精準回指前句新資訊 cobalt，銜接毫無斷層。",
                  B: "錯誤：跳躍至電動公車噪音，未承接 cobalt。",
                  C: "錯誤：蒸汽火車歷史與電池金屬完全斷裂。",
                  D: "錯誤：太陽能矽晶圓偏離鋰電池陰極材料主線。"
                }
              }
            }
          ]
        },
        {
          id: "en3-2-u3",
          gradeId: "en3",
          gradeLabel: "高三",
          semesterId: "en3-2",
          semesterLabel: "三下",
          bookLabel: "學測衝刺",
          track: "學測衝刺",
          code: "Ch6",
          title: "中譯英核心句型、英文作文論證與中式英文診斷",
          subtitle: "PEEL 段落架構、多樣化轉折句構、Chinglish 診斷與 C1 學術修辭 [超綱延伸]",
          examTags: ["學測中譯英", "英文作文", "PEEL段落法", "中式英文診斷"],
          summary: "學測非選擇題（中譯英 8 分＋英文作文 20 分）是拉開頂標與前標差距的決勝戰場。本單元系統化診斷台灣高中生最常失分的「中式英文（Chinglish）」病句，建構高分中譯英骨架句型與 PEEL 論說段落法，並進階導入無靈主詞與名詞化修辭，將作文推升至 17+ 分水準。",
          lessons: {
            basic: {
              focus: "根除台灣學生五大中式英文（Chinglish）文法病灶，守住中譯英基本盤。",
              keyPoints: [
                {
                  heading: "五大中式英文（Chinglish）高頻病句診斷與修正",
                  content: "閱卷老師扣分最快的是結構性中式英文：(1) 雙動詞（There are many students like... → who like）；(2) 逗號連接兩句（Run-on / Comma Splice）；(3) 誤用 Because... so... 或 Although... but...（英文一對子句只需一個連接詞）；(4) 動詞誤搭（learn knowledge → acquire knowledge；very like → like... very much）；(5) 誤用人當主詞配 convenient（If you are convenient → If it is convenient for you）。",
                  formula: "1 Clause = 1 Finite Verb  |  NO 'Although... but'  |  It is convenient for sb.",
                  svgCaption: "五大中式英文（Chinglish）紅綠燈急診表",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">五大中式英文（Chinglish）診斷與道地修正</text><rect x="20" y="46" width="212" height="26" rx="4" fill="#dc2626"/><text x="126" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">✘ 常見中式病句</text><rect x="248" y="46" width="212" height="26" rx="4" fill="#16a34a"/><text x="354" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">✔ 道地高分修正</text><rect x="20" y="76" width="212" height="28" rx="4" fill="#fef2f2" stroke="#fecaca"/><text x="126" y="94" text-anchor="middle" font-size="10" fill="#991b1b">There are many people love AI.</text><rect x="248" y="76" width="212" height="28" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/><text x="354" y="94" text-anchor="middle" font-size="10" fill="#166534">Many people love AI. / ...who love</text><rect x="20" y="108" width="212" height="28" rx="4" fill="#fef2f2" stroke="#fecaca"/><text x="126" y="126" text-anchor="middle" font-size="10" fill="#991b1b">Although it rained, but we went.</text><rect x="248" y="108" width="212" height="28" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/><text x="354" y="126" text-anchor="middle" font-size="10" fill="#166534">Although it rained, we still went.</text><rect x="20" y="140" width="212" height="28" rx="4" fill="#fef2f2" stroke="#fecaca"/><text x="126" y="158" text-anchor="middle" font-size="10" fill="#991b1b">If you are convenient, call me.</text><rect x="248" y="140" width="212" height="28" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/><text x="354" y="158" text-anchor="middle" font-size="10" fill="#166534">If it is convenient for you, call me.</text><rect x="20" y="172" width="212" height="28" rx="4" fill="#fef2f2" stroke="#fecaca"/><text x="126" y="190" text-anchor="middle" font-size="10" fill="#991b1b">We should learn more knowledge.</text><rect x="248" y="172" width="212" height="28" rx="4" fill="#f0fdf4" stroke="#bbf7d0"/><text x="354" y="190" text-anchor="middle" font-size="10" fill="#166534">We should acquire / gain knowledge.</text><g class="svg-anno"><rect x="20" y="208" width="440" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">交卷前 2 分鐘必查：每句只能有一個限定動詞、無逗號接兩句、無 Because...so</text></g></svg>`
                },
                {
                  heading: "學測中譯英核心骨架：主詞定位＋時態語態＋修飾後置",
                  content: "中文常省略主詞且修飾語全堆在名詞前，直譯必成災難。中譯英三步驟：(1) 找出真正主詞與核心動詞（中文「隨著……」「由於……」先放片語 With... / Due to...）；(2) 決定時態（客觀事實用現在式、近年趨勢用現在完成式 have/has + V-pp、歷史事件用過去式）；(3) 將長串中文定語改用介系詞片語、關代或分詞後置修飾。",
                  formula: "[背景片語 With/Due to...] + Main S + Core V (時態) + O + [後置修飾 that/V-ing/V-pp]",
                  svgCaption: "中譯英三步驟拆解重組示意圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0f766e"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">學測中譯英三步驟：骨架先立、修飾後置</text><rect x="24" y="46" width="432" height="40" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">中文原句：近年來，極端氣候所引發的乾旱已嚴重威脅全球糧食供應。</text><line x1="240" y1="88" x2="240" y2="108" stroke="#0f766e" stroke-width="2" marker-end="url(#en-en3-2-u3-b2-arr)"/><rect x="20" y="112" width="100" height="58" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="70" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">時間副詞</text><text x="70" y="154" text-anchor="middle" font-size="10" fill="#1e3a8a">In recent years,</text><rect x="128" y="112" width="136" height="58" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="196" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">主詞＋後置分詞</text><text x="196" y="154" text-anchor="middle" font-size="10" fill="#166534">droughts triggered by...</text><rect x="272" y="112" width="188" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b"/><text x="366" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">現在完成式＋受詞</text><text x="366" y="154" text-anchor="middle" font-size="10" fill="#78350f">have severely threatened...</text><g class="svg-anno"><rect x="24" y="188" width="432" height="52" rx="8" fill="#ccfbf1" stroke="#14b8a6"/><text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">完整譯句：In recent years, droughts triggered by extreme weather</text><text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">have severely threatened the global food supply.</text></g></svg>`
                }
              ],
              quickCheck: "將中文「人們普遍認為規律運動有助於減輕壓力」譯為道地英文？答案：It is widely believed that regular exercise helps relieve stress."
            },
            standard: {
              focus: "運用 PEEL 段落論證架構與多樣化句構變化，讓學測作文內容與組織同步拿高分。",
              keyPoints: [
                {
                  heading: "英文作文高分 PEEL 段落法：告別流水帳與空泛口號",
                  content: "學測英文作文採兩段式或三段式論說／看圖寫作，最怕「論點空洞＋例子沒解釋」。套用 PEEL 結構可讓每一段滴水不漏：P（Point 主題句，清楚亮出立場）→ E（Explanation 闡述原因或機制）→ E（Evidence/Example 具體案例或細節畫面）→ L（Link 回扣主題或自然銜接下段）。",
                  formula: "Paragraph = Point (主題) + Explanation (推論) + Example (具體例證) + Link (收束回扣)",
                  svgCaption: "學測英文作文 PEEL 段落四層建築圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">學測作文高分結構：PEEL 段落四步法則</text><rect x="24" y="46" width="432" height="36" rx="8" fill="#dbeafe" stroke="#2563eb"/><text x="72" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">P Point</text><text x="278" y="68" text-anchor="middle" font-size="10" fill="#1e3a8a">開門見山亮出本段單一核心論點（Topic Sentence）</text><rect x="24" y="88" width="432" height="36" rx="8" fill="#dcfce7" stroke="#16a34a"/><text x="72" y="111" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">E Explain</text><text x="278" y="110" text-anchor="middle" font-size="10" fill="#166534">說明「為何如此」的因果邏輯（This is largely because...）</text><rect x="24" y="130" width="432" height="36" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="72" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">E Example</text><text x="278" y="152" text-anchor="middle" font-size="10" fill="#78350f">補上具體情境、數據或個人經歷（For instance, ...）</text><rect x="24" y="172" width="432" height="36" rx="8" fill="#f3e8ff" stroke="#a855f7"/><text x="72" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#7e22ce">L Link</text><text x="278" y="194" text-anchor="middle" font-size="10" fill="#581c87">總結該例如何支撐主張並銜接主旨（Thus, it is clear that...）</text><g class="svg-anno"><rect x="24" y="216" width="432" height="30" rx="6" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="235" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">黃金比例：第二段寫 2 個精實論點各跑完 PEEL，勝過塞入 5 個淺薄口號</text></g></svg>`
                },
                {
                  heading: "句型升級策略：從單調 I think... 躍升為多樣化複合句構",
                  content: "學測作文要突破 15 分進入頂標，必須展現「句構多樣性（Syntactic Variety）」。避開全篇用 I think / People should / It is good 開頭，改交替使用：(1) 分詞構句（Faced with..., ...）；(2) 倒裝強調（Not only does..., but it also...）；(3) 動名詞或 What 子句當主詞（Balancing..., ... / What matters most is...）；(4) 讓步複句（While..., ...）。",
                  formula: "Upgrade: I think X is good → Not only does X foster..., but it also mitigates...",
                  svgCaption: "學測作文句型升級階梯：從基本句到頂標句",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#0284c7"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">作文句型升級階梯：告別單調 S+V 流水句</text><rect x="24" y="40" width="432" height="44" rx="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="240" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">普通句 (10–12 分)：I think volunteering is good. It helps others and makes us grow.</text><text x="240" y="76" text-anchor="middle" font-size="10" fill="#64748b">缺點：句式零碎、詞彙貧乏（good / helps）、主詞單調</text><line x1="240" y1="86" x2="240" y2="106" stroke="#0284c7" stroke-width="2" marker-end="url(#en-en3-2-u3-s2-arr)"/><rect x="24" y="110" width="432" height="70" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="240" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">頂標句 (16–19 分)：Not only does volunteering uplift disadvantaged</text><text x="240" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">communities, but it also cultivates empathy among young citizens.</text><text x="240" y="170" text-anchor="middle" font-size="10" fill="#1e3a8a">亮點：Not only 否定倒裝＋精準動詞 uplift / cultivate＋抽象受詞</text><g class="svg-anno"><rect x="24" y="192" width="432" height="50" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">實戰配速：一篇 200 字作文放入 1 句倒裝、1 句分詞構句、1 句讓步句即足夠驚豔</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">切忌為炫技而寫出文法錯誤的超長怪句，準確自然永遠優先</text></g></svg>`
                }
              ],
              quickCheck: "將兩句單調句合併為 Not only 倒裝句：Public transit cuts carbon emissions. It also eases urban congestion. 答案：Not only does public transit cut carbon emissions, but it also eases urban congestion."
            },
            advanced: {
              focus: "[超綱延伸] 掌握 C1 學術寫作兩大殺手鐧：「無靈主詞（Inanimate Subjects）」與「名詞化精煉（Nominalization）」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 無靈主詞（Inanimate Subjects）：道地英文的靈魂",
                  content: "中文習慣用「人」當主詞（我們看到……、人們因為……而感到……），但高階英文常以「時間、地點、抽象現象或原因」當主詞，搭配擬人或因果動詞（witness, prompt, enable, deprive... of, prevent... from）。例：把 'Because the storm was heavy, we couldn't leave.' 升格為 'The relentless storm prevented us from departing.'，瞬間展現母語級洗鍊度。",
                  formula: "[Event / Decade / Trend] + [witness / prompt / enable / deprive] + O",
                  svgCaption: "[超綱延伸] 有靈主詞 vs. 無靈主詞修辭升格對照圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><defs><marker id="en-en3-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#7c3aed"/></marker></defs><rect x="4" y="4" width="472" height="252" rx="12" fill="#faf5ff" stroke="#d8b4fe" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">[超綱延伸] 無靈主詞（Inanimate Subjects）高階寫作</text><rect x="20" y="48" width="200" height="128" rx="8" fill="#ffffff" stroke="#94a3b8"/><text x="120" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">中式有靈主詞（平淡）</text><text x="120" y="96" text-anchor="middle" font-size="10" fill="#334155">We saw many changes</text><text x="120" y="112" text-anchor="middle" font-size="10" fill="#334155">in the past decade.</text><text x="120" y="140" text-anchor="middle" font-size="10" fill="#334155">People lose sleep because</text><text x="120" y="156" text-anchor="middle" font-size="10" fill="#334155">of late-night screens.</text><line x1="222" y1="112" x2="254" y2="112" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#en-en3-2-u3-a1-arr)"/><rect x="258" y="48" width="202" height="128" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/><text x="359" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">C1 無靈主詞（洗鍊）</text><text x="359" y="96" text-anchor="middle" font-size="10" fill="#4c1d95">The past decade has</text><text x="359" y="112" text-anchor="middle" font-size="10" fill="#4c1d95">witnessed sweeping shifts.</text><text x="359" y="140" text-anchor="middle" font-size="10" fill="#4c1d95">Late-night screen exposure</text><text x="359" y="156" text-anchor="middle" font-size="10" fill="#4c1d95">deprives teens of sleep.</text><g class="svg-anno"><rect x="20" y="192" width="440" height="48" rx="8" fill="#f3e8ff" stroke="#a855f7"/><text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">必背無靈主詞五大黃金動詞：witness (見證), prompt (促使), enable (使能夠),</text><text x="240" y="230" text-anchor="middle" font-size="10" fill="#6b21a8">deprive A of B (剝奪), pose a threat to (對……構成威脅)</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 名詞化（Nominalization）與精準動詞的平衡",
                  content: "在正式論說文中，將冗長子句濃縮為「抽象名詞片語（Nominalization）」可大幅提升資訊密度與客觀語氣，例如將 'When cities grow rapidly, traffic becomes worse' 濃縮為 'Rapid urbanization exacerbates traffic congestion'。但須注意過度名詞化搭配空洞動詞（make an investigation of）反顯累贅，應以「精煉名詞主詞＋強動詞」為最高準則。",
                  formula: "Clause ('When X increases rapidly') → Noun Phrase ('The rapid surge in X') + Strong Verb",
                  svgCaption: "[超綱延伸] 資訊密度升級：子句名詞化與強動詞搭配",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260"><rect x="4" y="4" width="472" height="252" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">[超綱延伸] Nominalization 名詞化精煉法則</text><rect x="24" y="48" width="432" height="44" rx="8" fill="#fef2f2" stroke="#fca5a5"/><text x="240" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">口語鬆散：Because people use too much plastic, oceans get very polluted.</text><text x="240" y="83" text-anchor="middle" font-size="10" fill="#b91c1c">字數多、資訊密度低、動詞（use / get）缺乏學術力道</text><rect x="24" y="102" width="432" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><text x="240" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">學術精煉：Excessive plastic consumption accelerates marine pollution.</text><text x="240" y="139" text-anchor="middle" font-size="10" fill="#166534">7 個字濃縮完整因果：名詞化主詞 + 強動詞 accelerates</text><rect x="24" y="158" width="432" height="40" rx="8" fill="#fefce8" stroke="#eab308"/><text x="240" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">避坑提醒：勿過度名詞化＋弱動詞！</text><text x="240" y="191" text-anchor="middle" font-size="10" fill="#a16207">✘ make an improvement to → ✔ improve  |  ✘ conduct a discussion of → ✔ discuss</text><g class="svg-anno"><rect x="24" y="206" width="432" height="36" rx="8" fill="#e0e7ff" stroke="#818cf8"/><text x="240" y="228" text-anchor="middle" font-size="10" font-weight="700" fill="#312e81">C1 黃金公式：精準名詞化主詞（承接上文）＋ 強而有力的單一及物動詞</text></g></svg>`
                }
              ],
              quickCheck: "運用無靈主詞改寫：Because the flight was delayed, we missed the opening ceremony. 答案：The flight delay prevented us from attending the opening ceremony. / caused us to miss the opening ceremony."
            }
          },
          confusions: [
            {
              title: "中譯英常見動賓搭配錯誤（Collocation Traps）",
              compareTable: {
                headers: ["中文表達", "中式直譯（扣分）", "道地英文搭配（滿分）"],
                rows: [
                  ["學習知識／培養習慣", "learn knowledge / train a habit", "acquire knowledge / cultivate a habit"],
                  ["解決問題／面臨挑戰", "solve a challenge / meet a problem", "address a problem / confront a challenge"],
                  ["提高意識／付出代價", "raise up awareness / pay a price for", "raise awareness / pay a heavy price for"]
                ]
              },
              trapAlert: "中文「打開燈／關掉手機」是 turn on / turn off，不可直譯 open the light / close the phone；「吃藥」是 take medicine 而非 eat medicine。"
            },
            {
              title: "作文常見形容詞主詞誤用（convenient / possible / necessary）",
              compareTable: {
                headers: ["形容詞", "錯誤人當主詞", "正確虛主詞 It 句型"],
                rows: [
                  ["convenient", "I am convenient tomorrow.", "Tomorrow is convenient for me. / It is convenient for me to..."],
                  ["necessary", "We are necessary to act now.", "It is necessary for us to act now."],
                  ["possible", "He is possible to win.", "It is possible that he will win. / He is likely to win."]
                ]
              },
              trapAlert: "likely 可以用「人」當主詞（He is likely to succeed），但 possible 與 convenient 絕對不可用人當主詞！"
            }
          ],
          questions: [
            {
              id: "en-en3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "中式英文診斷基礎題",
              stem: "Which of the following sentences is completely free of Chinglish grammatical errors?",
              options: [
                { label: "A", text: "Although the exam was challenging, but most students stayed calm." },
                { label: "B", text: "There are many high schoolers enjoy podcasts during their commute." },
                { label: "C", text: "If it is convenient for you, please send me the revised schedule by Friday." },
                { label: "D", text: "Students should learn more practical knowledge from community service." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項診斷中式英文病句：Although... but 連接詞重複；There are... enjoy 雙動詞缺關代 who；learn knowledge 動賓搭配不道地（應用 acquire / gain knowledge）。",
                  "僅 If it is convenient for you... 完全符合虛主詞 It 句型與英文語法。"
                ],
                conceptBasis: "五大中式英文病句診斷（convenient 虛主詞句型）。",
                optionAnalysis: {
                  A: "錯誤：Although 與 but 不可同時使用於同一主從句。",
                  B: "錯誤：There are 與 enjoy 造成單句雙動詞，應加關代 who。",
                  C: "正確：正確以虛主詞 it 搭配 convenient for you。",
                  D: "錯誤：knowledge 不與 learn 搭配，應改為 acquire 或 gain knowledge。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "中譯英基礎題",
              stem: "Which English translation best renders the Chinese sentence「為了保護脆弱的海洋生態，政府已禁止在珊瑚礁附近捕魚」?",
              options: [
                { label: "A", text: "For protect fragile marine ecosystems, the government banned to fish near coral reefs." },
                { label: "B", text: "To protecting fragile marine ecosystems, the government has been banned fishing near coral reefs." },
                { label: "C", text: "In order to protect fragile marine ecosystems, the government is forbidding fish near coral reefs." },
                { label: "D", text: "To protect fragile marine ecosystems, the government has banned fishing near coral reefs." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "「為了保護……」用不定詞片語 To protect / In order to protect。",
                  "「已禁止」用現在完成主動語態 has banned。",
                  "「禁止某事」固定用法為 ban + V-ing（banned fishing）。"
                ],
                conceptBasis: "中譯英不定詞表目的＋現在完成式＋ban V-ing 用法。",
                optionAnalysis: {
                  A: "錯誤：介系詞 For 後不可接原形動詞 protect，且 ban 後應接 V-ing 非 to V。",
                  B: "錯誤：To 後接原形動詞非 V-ing，且 has been banned 誤用被動語態。",
                  C: "錯誤：forbidding fish 變成「禁止魚類」，漏掉動名詞 fishing，且時態未達「已禁止」。",
                  D: "正確：結構、時態、語態與動賓搭配完全精準。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創寫作段落診斷題組",
              passage: {
                title: "Student Essay Draft: Should Smartphones Be Locked Away During School Hours?",
                meta: "100% 原創高中英文作文段落診斷文本（約150字）",
                blocks: [
                  {
                    label: "Student Draft",
                    body: "(1) Storing smartphones in lockable pouches during school hours significantly improves both academic focus and face-to-face friendships. (2) When notifications constantly buzz in students' pockets, even a brief glance breaks concentration and makes it harder to absorb complex math or reading lessons. (3) For example, after a public high school in Taichung adopted phone-free mornings last semester, teachers observed livelier classroom discussions and fewer missed assignments, while students began chatting in hallways instead of staring silently at screens. (4) Smartphones are manufactured in many countries and come in diverse colors. (5) Therefore, creating phone-free school zones does not reject modern technology; rather, it protects a dedicated space for deep learning and genuine social connection."
                  }
                ]
              },
              stem: "Applying the PEEL paragraph framework, which sentence in the student's draft breaks paragraph unity and should be REMOVED?",
              options: [
                { label: "A", text: "Sentence (4)" },
                { label: "B", text: "Sentence (2)" },
                { label: "C", text: "Sentence (3)" },
                { label: "D", text: "Sentence (5)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "對應 PEEL 結構檢視各句：(1) Point 主題句；(2) Explanation 解釋通知如何打斷專注力；(3) Example 台中高中試辦具體案例；(5) Link 回扣主題。",
                  "句 (4) 突然描述手機製造國與外殼顏色，與「校園專注力與人際互動」毫無關聯，嚴重破壞段落統一性（Unity）。"
                ],
                conceptBasis: "PEEL 段落結構與段落統一性（Paragraph Unity）診斷。",
                optionAnalysis: {
                  A: "正確：句 (4) 偏離校園手機規範主題，應立即刪除。",
                  B: "錯誤：句 (2) 為 PEEL 中的 Explanation，清楚解釋注意力分散機制。",
                  C: "錯誤：句 (3) 為 PEEL 中的 Example，提供具體落地觀察。",
                  D: "錯誤：句 (5) 為 PEEL 中的 Link，有力收束並回扣主旨。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創寫作段落診斷題組",
              passage: {
                title: "Student Essay Draft: Should Smartphones Be Locked Away During School Hours?",
                meta: "100% 原創高中英文作文段落診斷文本（約150字）",
                blocks: [
                  {
                    label: "Student Draft",
                    body: "(1) Storing smartphones in lockable pouches during school hours significantly improves both academic focus and face-to-face friendships. (2) When notifications constantly buzz in students' pockets, even a brief glance breaks concentration and makes it harder to absorb complex math or reading lessons. (3) For example, after a public high school in Taichung adopted phone-free mornings last semester, teachers observed livelier classroom discussions and fewer missed assignments, while students began chatting in hallways instead of staring silently at screens. (4) Smartphones are manufactured in many countries and come in diverse colors. (5) Therefore, creating phone-free school zones does not reject modern technology; rather, it protects a dedicated space for deep learning and genuine social connection."
                  }
                ]
              },
              stem: "Which revision of Sentence (1) best demonstrates high-scoring syntactic variety using negative inversion without altering the original meaning?",
              options: [
                { label: "A", text: "Not only storing smartphones in lockable pouches improves academic focus, and also friendships." },
                { label: "B", text: "Not only does storing smartphones in lockable pouches sharpen academic focus, but it also fosters face-to-face friendships." },
                { label: "C", text: "Not only do storing smartphones in lockable pouches sharpen academic focus, but also it fosters friendships." },
                { label: "D", text: "Only storing smartphones in lockable pouches does sharpen academic focus, nor does it foster friendships." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視 Not only 置於句首之部分倒裝規則：Not only + 助動詞 + 主詞 + 原形動詞..., but S also + V。",
                  "主詞為動名詞片語 storing smartphones in lockable pouches，視為第三人稱單數，故助動詞須用 does，動詞還原為 sharpen。"
                ],
                conceptBasis: "作文句型升級：Not only 否定倒裝＋動名詞單數主詞一致。",
                optionAnalysis: {
                  A: "錯誤：Not only 置於句首漏掉助動詞倒裝，且未搭配 but also。",
                  B: "正確：助動詞 does 配合單數動名詞主詞，搭配 sharpen / fosters 展現頂標水準。",
                  C: "錯誤：主詞是單數動名詞片語 storing...，助動詞誤用複數 do。",
                  D: "錯誤：nor does it 變成否定「也不促進友誼」，完全扭曲原意。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創寫作句型修訂題組",
              passage: {
                title: "Revising a Paragraph on Urban Night Markets",
                meta: "100% 原創中譯英與作文修訂範例（約140字）",
                blocks: [
                  {
                    label: "Draft Excerpt",
                    body: "Taiwan's night markets are famous around the world because they offer affordable street food and vibrant cultural energy. However, crowds often generate huge amounts of single-use plastic packaging every evening, which creates a heavy burden on municipal waste systems. Recently, several market associations have launched reusable-cup rental stations and rewarded vendors who switch to biodegradable containers. Although changing long-standing habits takes patience, these practical green initiatives show that culinary heritage and environmental stewardship can thrive side by side."
                  }
                ]
              },
              stem: "Which transition strategy makes the final sentence of the draft ('Although changing long-standing habits takes patience, these practical green initiatives show...') particularly effective for an essay conclusion?",
              options: [
                { label: "A", text: "It introduces an unrelated statistical formula to lengthen the paragraph." },
                { label: "B", text: "It relies on slang expressions to sound casual and conversational." },
                { label: "C", text: "It uses a concession clause to acknowledge a realistic hurdle before affirming a balanced vision." },
                { label: "D", text: "It repeats the exact opening sentence word for word without adding insight." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解析末句結構：Although changing long-standing habits takes patience（讓步承認改變習慣需要耐心），these practical green initiatives show...（回扣並肯定文化與環保並存的平衡願景）。",
                  "先讓步再肯定，能避免結尾流於盲目口號，大幅提升論說文成熟度。"
                ],
                conceptBasis: "高分作文結尾修辭：讓步複句（Concession）展現思辨深度。",
                optionAnalysis: {
                  A: "錯誤：末句並未引入統計公式。",
                  B: "錯誤：用字（stewardship, initiatives）屬正式優雅語體，非俚語。",
                  C: "正確：精準指出讓步子句先承接現實困難、再收束於平衡願景的高分寫法。",
                  D: "錯誤：末句昇華至「飲食文化與環境守護並存」，並非逐字重複首句。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "原創寫作句型修訂題組",
              passage: {
                title: "Revising a Paragraph on Urban Night Markets",
                meta: "100% 原創中譯英與作文修訂範例（約140字）",
                blocks: [
                  {
                    label: "Draft Excerpt",
                    body: "Taiwan's night markets are famous around the world because they offer affordable street food and vibrant cultural energy. However, crowds often generate huge amounts of single-use plastic packaging every evening, which creates a heavy burden on municipal waste systems. Recently, several market associations have launched reusable-cup rental stations and rewarded vendors who switch to biodegradable containers. Although changing long-standing habits takes patience, these practical green initiatives show that culinary heritage and environmental stewardship can thrive side by side."
                  }
                ]
              },
              stem: "Which English sentence best translates the related idea「唯有透過攤商與消費者的共同合作，我們才能有效減少夜市的塑膠垃圾」?",
              options: [
                { label: "A", text: "Only through the joint cooperation of vendors and consumers we can effectively reduce plastic waste in night markets." },
                { label: "B", text: "Only through the joint cooperation of vendors and consumers, so we can effectively reduce plastic waste in night markets." },
                { label: "C", text: "Only vendors and consumers cooperate together can we effectively reduce plastic waste in night markets." },
                { label: "D", text: "Only through the joint cooperation of vendors and consumers can we effectively reduce plastic waste in night markets." }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "「唯有透過……」為 Only + 介系詞片語（Only through...）置於句首，主句必須部分倒裝（助動詞 can 移至主詞 we 之前）。",
                  "檢查各選項：未倒裝、多加 so、或 Only 後誤接完整子句卻缺連接詞者皆錯。"
                ],
                conceptBasis: "中譯英高分句型：Only + 副詞片語置句首之部分倒裝。",
                optionAnalysis: {
                  A: "錯誤：Only + 介系詞片語置句首，主句 we can 漏掉倒裝。",
                  B: "錯誤：不可多加對等連接詞 so，且主句未倒裝。",
                  C: "錯誤：Only 後直接接完整子句卻缺少從屬連接詞（應為 Only when...），且 cooperate together 語意冗贅。",
                  D: "正確：Only through... 搭配倒裝 can we effectively reduce...，結構完美無瑕。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "C1 學術修辭升級題",
              stem: "[超綱延伸] Which revision best transforms the wordy sentence 'Because artificial intelligence tools developed very fast in the last three years, many teachers had to rethink how they design homework' into a concise C1 sentence using an inanimate subject and nominalization?",
              options: [
                { label: "A", text: "The rapid proliferation of artificial intelligence tools over the past three years has prompted educators to redesign homework assignments." },
                { label: "B", text: "Because of AI tools made a rapid development in three years, teachers are possible to rethink homework." },
                { label: "C", text: "Artificial intelligence tools developed fastly, which made teachers to do a rethinking of homework." },
                { label: "D", text: "In the last three years, teachers witnessed AI tools very fast and made a redesigning for homework." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "將原因子句 nominalize（名詞化）為無靈主詞：The rapid proliferation of artificial intelligence tools over the past three years。",
                  "搭配 C1 強動詞 prompt + O + to V（促使教育者重新設計作業），同時保留過去三年至今的現在完成式 has prompted。"
                ],
                conceptBasis: "C1 無靈主詞＋名詞化（Nominalization）＋強動詞 prompt。",
                optionAnalysis: {
                  A: "正確：精煉名詞化主詞搭配強動詞 has prompted，語法與學術語體皆達 C1 水準。",
                  B: "錯誤：Because of 後誤接子句，且 teachers are possible 違反 possible 不可用人當主詞規則。",
                  C: "錯誤：無 fastly 一字，make 後接原形動詞不加 to，且 do a rethinking 過度名詞化累贅。",
                  D: "錯誤：witnessed AI tools very fast 語法殘缺，made a redesigning 亦不道地。"
                }
              }
            },
            {
              id: "en-en3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "C1 學術修辭診斷題",
              stem: "[超綱延伸] Which of the following sentences is NOT an example of effective academic style because it suffers from bloated nominalization paired with a weak verb?",
              options: [
                { label: "A", text: "Chronic sleep deprivation impairs adolescent memory consolidation." },
                { label: "B", text: "The committee conducted a thorough evaluation of the new transit proposal rather than simply making an investigation of minor complaints." },
                { label: "C", text: "Transparent urban planning fosters public trust during infrastructure upgrades." },
                { label: "D", text: "Rising housing costs have forced young professionals to relocate to outer suburbs." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視四句是否犯了「過度名詞化搭配空洞弱動詞（weak verb + nominalization）」的毛病。",
                  "句中 conducted a thorough evaluation of... 與 making an investigation of... 皆屬以空洞動詞（conduct / make）包覆可單字表達的強動詞（evaluated / investigating），造成冗長累贅。",
                  "其餘三句皆採「精準名詞主詞＋單一強動詞（impairs / fosters / have forced）」，屬典範 C1 學術句。"
                ],
                conceptBasis: "C1 學術寫作避坑：避免弱動詞＋冗贅名詞化（make an investigation of → investigate）。",
                optionAnalysis: {
                  A: "不選（本項符合文意）：名詞主詞配強動詞 impairs，簡潔有力。",
                  B: "正確（本項敘述錯誤／不符合文意）：making an investigation of 與 conducted an evaluation of 皆以空洞弱動詞拖長句子，可直接精簡為 evaluated 與 investigating。",
                  C: "不選（本項符合文意）：精煉名詞主詞配強動詞 fosters，風格優雅。",
                  D: "不選（本項符合文意）：無靈主詞配強動詞 have forced，道地精準。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
