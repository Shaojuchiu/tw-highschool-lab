/* 台灣國中英文七年級（七上＋七下）完整講義與題庫資料 — 108 課綱會考導向 */
window.JH_ENGLISH_DATA_G7 = {
  gradeId: "jh7",
  gradeLabel: "七年級英文",
  semesters: [
    {
      semesterId: "jh7-1",
      semesterLabel: "七上",
      bookTitle: "國中英文七上：Be動詞、祈使句與現在進行式",
      units: [
        /* ==================== Unit 1: jh7-1-u1 (Ch1) ==================== */
        {
          id: "jh7-1-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch1",
          title: "Be 動詞、代名詞與名詞單複數",
          subtitle: "am / is / are 一致性、主格受格所有格、冠詞 a / an / the 與可數不可數名詞",
          examTags: ["Be動詞變化", "人稱代名詞格位", "冠詞a/an/the", "可數不可數名詞", "名詞複數變化", "主詞補語S+V+SC"],
          summary:
            "本單元奠定國中英文最核心的句型地基：掌握 Be 動詞（am / is / are）的肯定、否定與疑問句轉換，釐清人稱代名詞主格、受格與所有格的句中位置，並建立名詞單複數規則與冠詞 a / an / the 的精準用法，進而銜接高中五大句型中的連綴結構（S + V + SC）與零冠詞進階觀念。",
          seniorBridge: {
            title: "銜接高中：五大句型 S+V+SC 連綴結構與零冠詞進階規則",
            desc: "七上熟悉 Be 動詞與冠詞後，高中部將深化 Be 動詞與感官連綴動詞（look / seem / become）之主詞補語架構，以及抽象名詞與機構名詞的零冠詞（Zero Article）辨析。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練 Be 動詞 am / is / are 與各人稱主詞的搭配，以及否定句與 Yes/No 疑問句的基本轉換。",
              quickCheck: "請改寫為疑問句並作肯定簡答：\"Your sister is a junior high school student.\"",
              keyPoints: [
                {
                  heading: "Be 動詞（am / is / are）與人稱搭配骨架",
                  content:
                    "英文句子一定要有動詞。當句子要說明主詞的「身分、職業、狀態、年齡或地點」時，使用 Be 動詞（am / is / are）。搭配原則極為明確：第一人稱單數 I 配 am；第三人稱單數（he, she, it, 單數名詞, 不可數名詞）配 is；第二人稱與所有複數（you, we, they, 複數名詞）配 are。改為否定句時，直接在 Be 動詞後加 not（am not 不可縮寫為 amn't）；改為疑問句時，將 Be 動詞移至句首，簡答時肯定不可縮寫（Yes, I am. 禁寫 Yes, I'm.）。",
                  formula: "I → am｜He / She / It / 單數N → is｜You / We / They / 複數N → are",
                  svgCaption: "Be 動詞三態搭配與句型轉換流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Be 動詞三態搭配與句型轉換流程圖">
  <defs>
    <marker id="jhe7-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Be 動詞（am / is / are）主詞搭配與轉換</text>
  <rect x="20" y="42" width="136" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="88" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">am</text>
  <text x="88" y="80" text-anchor="middle" font-size="10.5" fill="#1e3a8a">只配 I</text>
  <text x="88" y="96" text-anchor="middle" font-size="10" fill="#475569">I am ready.</text>
  <rect x="172" y="42" width="136" height="62" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">is</text>
  <text x="240" y="80" text-anchor="middle" font-size="10.5" fill="#78350f">He / She / It / 單數</text>
  <text x="240" y="96" text-anchor="middle" font-size="10" fill="#475569">Mia is happy.</text>
  <rect x="324" y="42" width="136" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">are</text>
  <text x="392" y="80" text-anchor="middle" font-size="10.5" fill="#14532d">You / We / They / 複數</text>
  <text x="392" y="96" text-anchor="middle" font-size="10" fill="#475569">They are here.</text>
  <rect x="20" y="122" width="212" height="68" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="126" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">否定句：Be + not</text>
  <text x="126" y="162" text-anchor="middle" font-size="10.5" fill="#334155">He is not (isn't) late.</text>
  <text x="126" y="179" text-anchor="middle" font-size="10" fill="#dc2626">注意：I am not 不可縮寫為 amn't</text>
  <rect x="248" y="122" width="212" height="68" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="354" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">疑問句：Be 移至句首</text>
  <text x="354" y="162" text-anchor="middle" font-size="10.5" fill="#334155">Are they your classmates?</text>
  <text x="354" y="179" text-anchor="middle" font-size="10" fill="#0369a1">肯定簡答禁縮寫：Yes, they are.</text>
  <line x1="232" y1="156" x2="246" y2="156" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jhe7-u1-m1)"/>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">會考防錯口訣：簡答「Yes, 主格代名詞 + Be」絕不縮寫！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#047857">錯：Yes, he's. ｜ 對：Yes, he is. / No, he isn't.</text>
  </g>
</svg>`
                },
                {
                  heading: "人稱代名詞三格位（主格、受格、所有格）",
                  content:
                    "人稱代名詞會隨句子中的「語法位置」改變字形：主格（I, you, he, she, it, we, they）放於動詞前作主詞；受格（me, you, him, her, it, us, them）放於及物動詞或介系詞（to, for, with, about）之後；所有格（my, your, his, her, its, our, their）則是限定詞，後面必須緊接名詞（不可單獨存在，也不可與冠詞 a/an/the 並用）。特別留意 it's（= it is）與所有格 its（它的）拼寫差異。",
                  formula: "主格 + V + 受格 / 介系詞 + 受格｜所有格 + 名詞（禁與 a/the 並用）",
                  svgCaption: "人稱代名詞主格、受格、所有格句位拆解圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人稱代名詞主格受格所有格句位拆解圖">
  <defs>
    <marker id="jhe7-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人稱代名詞三格位句中位置圖解</text>
  <rect x="20" y="44" width="134" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="87" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">主格 (Subject)</text>
  <text x="87" y="83" text-anchor="middle" font-size="10" fill="#0c4a6e">I / he / she / we / they</text>
  <text x="87" y="102" text-anchor="middle" font-size="10" fill="#334155">位置：動詞前面</text>
  <rect x="173" y="44" width="134" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">受格 (Object)</text>
  <text x="240" y="83" text-anchor="middle" font-size="10" fill="#4c1d95">me / him / her / us / them</text>
  <text x="240" y="102" text-anchor="middle" font-size="10" fill="#334155">位置：動詞或介系詞後</text>
  <rect x="326" y="44" width="134" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="393" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">所有格 (Poss.)</text>
  <text x="393" y="83" text-anchor="middle" font-size="10" fill="#78350f">my / his / her / our / their</text>
  <text x="393" y="102" text-anchor="middle" font-size="10" fill="#334155">位置：必接名詞</text>
  <rect x="24" y="134" width="432" height="54" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">She [主] gives her [所有] notebook to him [受].</text>
  <text x="240" y="176" text-anchor="middle" font-size="10.5" fill="#475569">動詞前用主格 She｜名詞前用所有格 her｜介系詞 to 後用受格 him</text>
  <line x1="240" y1="116" x2="240" y2="132" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhe7-u1-m2)"/>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：it's（= it is）≠ its（它的）｜所有格不與 a/the 連用</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#7f1d1d">錯：a my friend / the his bag ｜ 對：my friend / his bag</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "區分不定冠詞 a / an 與定冠詞 the，並精準掌握規則與不規則名詞複數變化及可數／不可數名詞判斷。",
              quickCheck: "請填入正確冠詞（a / an / the / X）：\"My uncle is ___ honest man, and he plays ___ guitar in ___ Taipei.\"",
              keyPoints: [
                {
                  heading: "不定冠詞 a / an（發音判斷）與定冠詞 the",
                  content:
                    "決定用 a 還是 an，看的是後方單字的「第一個音素（發音）」，而非字母拼法！若為母音音素開頭（如 an apple, an umbrella, an hour [aʊ], an honest boy），用 an；若為子音音素開頭（如 a book, a university [ju], a European city [ju], a one-way ticket [w]），即使用字母 u, e, o 開頭也必須用 a。定冠詞 the 則用於「特定已知對象、上文已提過的名詞、世上獨一無二事物（the sun）與樂器（play the piano）」。",
                  formula: "a + 子音音素（a university）｜an + 母音音素（an hour）｜the + 特指／再提／樂器",
                  svgCaption: "a / an 發音決策樹與定冠詞 the 核心用法圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="a與an發音決策樹與定冠詞the核心用法圖">
  <defs>
    <marker id="jhe7-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">冠詞 a / an / the 精準判斷圖</text>
  <rect x="20" y="44" width="212" height="82" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">a + 子音音素開頭</text>
  <text x="126" y="84" text-anchor="middle" font-size="10.5" fill="#1e3a8a">a desk / a useful tool [ju]</text>
  <text x="126" y="102" text-anchor="middle" font-size="10.5" fill="#1e3a8a">a university [ju] / a one-day trip [w]</text>
  <text x="126" y="118" text-anchor="middle" font-size="9.5" fill="#475569">看音標，不看字母！</text>
  <rect x="248" y="44" width="212" height="82" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">an + 母音音素開頭</text>
  <text x="354" y="84" text-anchor="middle" font-size="10.5" fill="#14532d">an egg / an umbrella [ʌ]</text>
  <text x="354" y="102" text-anchor="middle" font-size="10.5" fill="#14532d">an hour [aʊ] / an honest girl</text>
  <text x="354" y="118" text-anchor="middle" font-size="9.5" fill="#475569">不發音的 h 視為母音開頭</text>
  <rect x="20" y="140" width="440" height="50" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">定冠詞 the 四大場景</text>
  <text x="240" y="179" text-anchor="middle" font-size="10.5" fill="#78350f">1. 上文再提 (a dog → the dog)｜2. 雙方特指｜3. 獨一無二 (the moon)｜4. 樂器 (play the violin)</text>
  <line x1="126" y1="126" x2="126" y2="138" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u1-m3)"/>
  <line x1="354" y1="126" x2="354" y2="138" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u1-m3)"/>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">球類與三餐不加 the：play basketball / have lunch</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#047857">樂器才加 the：play the piano / play the flute</text>
  </g>
</svg>`
                },
                {
                  heading: "可數名詞複數變化規則與不可數名詞核心清單",
                  content:
                    "可數名詞（Countable Nouns）有單複數之分：多數直接加 -s；字尾為 s, x, ch, sh, o（部分如 tomato, potato）加 -es；「子音 + y」去 y 加 -ies（story → stories）；f/fe 常改為 -ves（leaf → leaves, knife → knives）；不規則變化必背 child → children、man → men、woman → women、foot → feet、tooth → teeth、mouse → mice、sheep/fish/deer 單複數同形。不可數名詞（water, milk, bread, rice, money, homework, advice, information）無複數形，不可加 a/an 或 -s，作主詞時一律配單數動詞 is。",
                  formula: "不可數名詞（homework / advice / money / water）→ 禁加 a/an 或 -s，動詞用 is",
                  svgCaption: "名詞複數變化五大規則與不可數名詞歸類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="名詞複數變化五大規則與不可數名詞歸類圖">
  <defs>
    <marker id="jhe7-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">可數名詞複數規則 vs. 不可數名詞</text>
  <rect x="20" y="42" width="212" height="148" rx="8" fill="#ffffff" stroke="#0284c7"/>
  <text x="126" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">可數名詞複數變化</text>
  <text x="32" y="84" font-size="10.5" fill="#1e293b">1. 一般 + s：books, cats</text>
  <text x="32" y="104" font-size="10.5" fill="#1e293b">2. s/x/ch/sh + es：boxes, buses</text>
  <text x="32" y="124" font-size="10.5" fill="#1e293b">3. 子音+y → ies：babies, cities</text>
  <text x="32" y="144" font-size="10.5" fill="#1e293b">4. f/fe → ves：leaves, knives</text>
  <text x="32" y="164" font-size="10.5" fill="#b45309" font-weight="700">5. 不規則：children, feet, teeth</text>
  <text x="32" y="181" font-size="10" fill="#475569">單複同形：sheep, deer, fish</text>
  <rect x="248" y="42" width="212" height="148" rx="8" fill="#fff7ed" stroke="#ea580c"/>
  <text x="354" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">不可數名詞（常考陷阱）</text>
  <text x="260" y="84" font-size="10.5" fill="#7c2d12">液體／物質：water, juice, air</text>
  <text x="260" y="104" font-size="10.5" fill="#7c2d12">細小／食物：rice, bread, sugar</text>
  <text x="260" y="124" font-size="10.5" fill="#7c2d12">抽象／集合：homework, money</text>
  <text x="260" y="144" font-size="10.5" fill="#7c2d12">資訊建議：news, advice, music</text>
  <line x1="260" y1="156" x2="446" y2="156" stroke="#fdba74" stroke-width="1"/>
  <text x="354" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">一律配單數動詞 is，禁加 a/an</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">news 雖有 s 結尾但為不可數！The news is exciting.</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#7f1d1d">homework / advice 均不可加 s，量詞須用 a piece of homework/advice</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中五大句型中的連綴句構（S + V + SC）與機構／抽象名詞零冠詞（Zero Article）辨析。",
              quickCheck: "[超綱延伸] 比較 \"go to school\" 與 \"go to the school\" 的語意差異，並判斷 \"Her advice sounds helpful.\" 屬五大句型哪一類？",
              keyPoints: [
                {
                  heading: "[超綱延伸] Be 動詞與連綴句型（S + V + SC）銜接高中五大句型",
                  content:
                    "國中學到的「主詞 + Be 動詞 + 形容詞／名詞」（如 Emma is a doctor. / The soup is hot.）其實就是高中五大基本句型中的「句型二：S + LV (Linking Verb) + SC (Subject Complement)」。Be 動詞是最典型的連綴動詞，它不表達具體動作，而是像等號「=」一樣連結主詞與主詞補語（SC）。進入高階閱讀後，感官連綴動詞（look, sound, smell, taste, feel）與變化連綴動詞（become, get, turn, grow）皆採相同骨架，後面必須接形容詞或名詞作補語，不可誤用副詞。",
                  formula: "[超綱延伸] S + Be / Linking Verb (=) + SC（名詞或形容詞，表主詞身分或狀態）",
                  svgCaption: "Be 動詞延伸至高中五大句型 S+LV+SC 連綴架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Be動詞延伸至高中五大句型S+LV+SC連綴架構圖">
  <defs>
    <marker id="jhe7-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 句型二：S + LV (=) + SC 連綴核心</text>
  <rect x="24" y="48" width="110" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="79" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">主詞 S</text>
  <text x="79" y="92" text-anchor="middle" font-size="10.5" fill="#1e3a8a">The music</text>
  <line x1="134" y1="77" x2="170" y2="77" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jhe7-u1-m5)"/>
  <rect x="174" y="48" width="124" height="58" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="236" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">連綴動詞 LV (=)</text>
  <text x="236" y="92" text-anchor="middle" font-size="10.5" fill="#4c1d95">is / sounds / feels</text>
  <line x1="298" y1="77" x2="334" y2="77" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jhe7-u1-m5)"/>
  <rect x="338" y="48" width="118" height="58" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="397" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">主詞補語 SC</text>
  <text x="397" y="92" text-anchor="middle" font-size="10.5" fill="#14532d">peaceful (Adj)</text>
  <rect x="24" y="124" width="432" height="64" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">高中三大連綴動詞家族（皆可替換 Be 動詞作等號）</text>
  <text x="240" y="164" text-anchor="middle" font-size="10" fill="#334155">1. 狀態：be, remain, stay, keep ｜ 2. 感官：look, sound, smell, taste, feel</text>
  <text x="240" y="180" text-anchor="middle" font-size="10" fill="#334155">3. 變化：become, get, grow, turn（例：Leaves turn yellow in autumn.）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">A++ 銜接關鍵：連綴動詞後接形容詞，不可接副詞！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#4c1d95">對：The cake tastes delicious. ｜ 錯：The cake tastes deliciously.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 冠詞零冠詞（Zero Article）與機構名詞語意辨析",
                  content:
                    "高中英文與會考 A++ 閱讀常考「加 the 與不加 the 的細微語意差異」。當名詞如 school, hospital, church, bed, prison 表達其「主要功能／用途」時，採零冠詞（不加 the），例如 go to school（去上學）、in hospital（住院治療）、go to bed（上床睡覺）；反之，若加上 the（go to the school / go to the hospital），則指「前往該建築物本身」（如家長去學校開會、去醫院探病）。此外，三餐、語言、學科、球類與泛指複數名詞皆採零冠詞。",
                  formula: "[超綱延伸] 無 the＝機構主要功能（go to school 上學）｜有 the＝該棟建築（go to the school 去學校辦事）",
                  svgCaption: "零冠詞與定冠詞 the 機構語意對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="零冠詞與定冠詞the機構語意對照圖">
  <defs>
    <marker id="jhe7-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 機構名詞：零冠詞 vs. 加 the 語意差</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="126" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">零冠詞（強調功能）</text>
  <text x="32" y="90" font-size="10.5" fill="#064e3b">• go to school（去上學）</text>
  <text x="32" y="114" font-size="10.5" fill="#064e3b">• in hospital（生病住院）</text>
  <text x="32" y="138" font-size="10.5" fill="#064e3b">• go to bed（就寢睡覺）</text>
  <text x="32" y="162" font-size="10.5" fill="#064e3b">• at table（正在用餐）</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">加 the（強調地點建築）</text>
  <text x="260" y="90" font-size="10.5" fill="#78350f">• go to the school（去該校辦事）</text>
  <text x="260" y="114" font-size="10.5" fill="#78350f">• in the hospital（去醫院探病/工作）</text>
  <text x="260" y="138" font-size="10.5" fill="#78350f">• sit on the bed（坐在床鋪上）</text>
  <text x="260" y="162" font-size="10.5" fill="#78350f">• at the table（坐在桌旁看書）</text>
  <line x1="232" y1="115" x2="246" y2="115" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u1-m6)"/>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">其他零冠詞通則：學科 (math)、語言 (English)、三餐 (dinner)</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#0c4a6e">特例：若三餐前有形容詞修飾須加 a/an（a wonderful breakfast）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "its vs. it's 與 your vs. you're 拼寫陷阱",
              subtitle: "撇號（'）在代名詞中代表「縮寫」，絕非所有格！",
              headers: ["易混字組", "含義與詞性", "正確例句"],
              rows: [
                ["its", "它的（所有格＋名詞）", "The cat is licking its paw."],
                ["it's", "it is 的縮寫（主詞＋Be）", "It's a sunny morning in Tainan."],
                ["your", "你的／你們的（所有格＋名詞）", "Is your backpack on the chair?"],
                ["you're", "you are 的縮寫（主詞＋Be）", "You're very kind to help us."]
              ],
              tip: "解題測試法：把空格拆成 it is 或 you are 唸一遍，語意通順就選有撇號的 it's / you're；後面緊接名詞表「……的」則選無撇號的 its / your。"
            },
            {
              title: "a / an 字母假象與不可數名詞誤加 -s 陷阱",
              subtitle: "冠詞看「音素」不看字母；不可數名詞絕不加 a/an 或複數 -s",
              headers: ["常考陷阱詞", "錯誤寫法", "正確用法與解析"],
              rows: [
                ["hour / honest", "a hour / a honest boy", "an hour / an honest boy（h 不發音，母音開頭）"],
                ["university / uniform", "an university / an uniform", "a university / a uniform（開頭發子音 [j]）"],
                ["homework / advice", "many homeworks / an advice", "much homework / a piece of advice（不可數）"],
                ["news / math", "The news are good.", "The news is good.（雖有 s 結尾仍為不可數單數）"]
              ],
              tip: "看到 u 開頭的單字先默念發音：發 [ju]（useful, uniform, university）用 a；發 [ʌ]（umbrella, uncle, unhappy）才用 an。"
            }
          ],
          questions: [
            {
              id: "jh7-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "A: Are Leo and Kevin in the same science class?\nB: Yes, ______. They sit next to each other.",
              options: [
                { label: "A", text: "they are" },
                { label: "B", text: "they're" },
                { label: "C", text: "he is" },
                { label: "D", text: "we are" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識主詞：Leo and Kevin 為第三人稱複數，簡答時須以主格代名詞 they 代替。",
                  "套用 Be 動詞簡答規則：肯定簡答不可縮寫，故選 they are。"
                ],
                conceptBasis: "Be 動詞 Yes/No 疑問句肯定簡答規則與人稱代名詞主格一致。",
                optionAnalysis: {
                  A: "正確：they 對應複數主詞 Leo and Kevin，且肯定簡答完整寫出 they are。",
                  B: "錯誤：英文肯定簡答禁止縮寫，不可寫 Yes, they're。",
                  C: "錯誤：Leo and Kevin 為兩人複數，不可用單數 he is。",
                  D: "錯誤：問句主詞未包含說話者，不可用第一人稱複數 we are。"
                }
              }
            },
            {
              id: "jh7-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "My cousin wants to study at ______ university in Taichung and become ______ honest engineer.",
              options: [
                { label: "A", text: "an; a" },
                { label: "B", text: "a; an" },
                { label: "C", text: "an; an" },
                { label: "D", text: "a; a" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "判斷第一個空格：university 開頭發子音音素 [j]，故冠詞須用 a。",
                  "判斷第二個空格：honest 的 h 不發音，開頭發母音音素 [ɑ]，故冠詞須用 an。"
                ],
                conceptBasis: "不定冠詞 a / an 依首音素（非拼字字母）決定。",
                optionAnalysis: {
                  A: "錯誤：兩格皆誤依字母拼法而非實際發音判斷。",
                  B: "正確：a university（子音 [j]）與 an honest engineer（母音 [ɑ]）完全符合發音規則。",
                  C: "錯誤：university 非母音開頭，不可用 an。",
                  D: "錯誤：honest 為母音開頭，不可用 a。"
                }
              }
            },
            {
              id: "jh7-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考素養閱讀",
              passage: {
                title: "Welcome to Class 705!",
                meta: "Original Reading | ~170 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Hello, everyone! My name is Hannah Lin, and I am your new homeroom teacher. Welcome to Class 705 at Green Hill Junior High School. Our classroom is on the second floor, right next to the music room. There are twenty-eight desks and chairs in the room, and each student has a small locker in the back. Look at the whiteboard on the front wall. Our weekly schedule and class rules are on it. This semester, our class leader is David Chen. He is friendly, organized, and good at math. His twin sister, Chloe, is also in our school, but she is in Class 708. Behind my desk, you can see a wooden bookshelf with English storybooks, dictionaries, and comic books. They are free for all of you to borrow. Please keep them clean and return them on time. I am very happy to meet all of you, and I hope our first year together is full of fun and learning!"
                  }
                ]
              },
              stem: "According to Hannah Lin's message, which of the following is true about Class 705?",
              options: [
                { label: "A", text: "Chloe Chen is the class leader of Class 705." },
                { label: "B", text: "The classroom is on the first floor beside the library." },
                { label: "C", text: "Students can borrow books from the shelf behind the teacher's desk." },
                { label: "D", text: "Students need to pay a small fee to read the comic books." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "掃讀關鍵字 bookshelf 與 borrow：原文提到 Behind my desk, you can see a wooden bookshelf... They are free for all of you to borrow。",
                  "逐一核對其餘選項人物與地點細節。"
                ],
                conceptBasis: "校園迎新公告細節掃讀與代名詞指涉（They = books）。",
                optionAnalysis: {
                  A: "錯誤：班長是 David Chen，他的雙胞胎妹妹 Chloe 在 708 班。",
                  B: "錯誤：教室在二樓（second floor），緊鄰音樂教室（music room）。",
                  C: "正確：符合原文「老師書桌後方的書架上有故事書、字典與漫畫，大家可免費借閱」。",
                  D: "錯誤：原文明確說明 They are free（免費），不須付費。"
                }
              }
            },
            {
              id: "jh7-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考素養閱讀",
              passage: {
                title: "Welcome to Class 705!",
                meta: "Original Reading | ~170 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Hello, everyone! My name is Hannah Lin, and I am your new homeroom teacher. Welcome to Class 705 at Green Hill Junior High School. Our classroom is on the second floor, right next to the music room. There are twenty-eight desks and chairs in the room, and each student has a small locker in the back. Look at the whiteboard on the front wall. Our weekly schedule and class rules are on it. This semester, our class leader is David Chen. He is friendly, organized, and good at math. His twin sister, Chloe, is also in our school, but she is in Class 708. Behind my desk, you can see a wooden bookshelf with English storybooks, dictionaries, and comic books. They are free for all of you to borrow. Please keep them clean and return them on time. I am very happy to meet all of you, and I hope our first year together is full of fun and learning!"
                  }
                ]
              },
              stem: "In the reading, what does the pronoun \"it\" in \"Our weekly schedule and class rules are on it\" refer to?",
              options: [
                { label: "A", text: "The small locker" },
                { label: "B", text: "The whiteboard" },
                { label: "C", text: "The music room" },
                { label: "D", text: "The wooden bookshelf" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "回溯前一句：\"Look at the whiteboard on the front wall. Our weekly schedule and class rules are on it.\"",
                  "單數受格代名詞 it 緊接承接前句的單數名詞 the whiteboard。"
                ],
                conceptBasis: "閱讀測驗代名詞指涉（Pronoun Reference）定位。",
                optionAnalysis: {
                  A: "錯誤：置物櫃（locker）出現在更前一句，且課表與班規不會貼在個人置物櫃上。",
                  B: "正確：it 指前句前牆上的白板（the whiteboard）。",
                  C: "錯誤：音樂教室在更前面介紹樓層時提及，與本句無關。",
                  D: "錯誤：木書架出現在文章後段，位於 it 之後。"
                }
              }
            },
            {
              id: "jh7-1-u1-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Two Profiles: Our Exchange Buddies",
                meta: "Original Dual Texts | ~195 words",
                blocks: [
                  {
                    label: "Text A",
                    body: "Meet Kenji Sato. He is a thirteen-year-old student from Osaka, Japan. Kenji is quiet at first, but he is actually warm and humorous. His favorite subject is history, and his dream is to become a museum guide. Every afternoon, Kenji goes to school on foot, and after class he practices the violin in the music club. Although his English homework is sometimes challenging, he never gives up. His teachers say his progress is truly impressive."
                  },
                  {
                    label: "Text B",
                    body: "This is Mia Alvarez from Cebu, the Philippines. Mia is thirteen years old, too, and she is full of energy. Her parents are bakers, so her home always smells sweet in the morning. Mia loves sports; she plays basketball with her neighbors and swims every weekend. Yesterday, Mia's grandfather was in hospital for a checkup, so Mia's mother went to the hospital with fresh fruit and soup. Mia hopes to visit Taiwan next summer and try night-market snacks."
                  }
                ]
              },
              stem: "[超綱延伸] In Text B, why does the writer use \"in hospital\" for Mia's grandfather, but \"to the hospital\" for Mia's mother?",
              options: [
                { label: "A", text: "Because the grandfather is a patient there, while the mother goes to the building as a visitor." },
                { label: "B", text: "Because \"hospital\" is an uncountable noun when talking about elderly people." },
                { label: "C", text: "Because Mia's mother works as a nurse, while the grandfather is a doctor." },
                { label: "D", text: "Because English grammar never allows \"the\" after the preposition \"in.\"" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識機構名詞零冠詞規則：in hospital（不加 the）表示以「病人」身分住院接受醫療功能。",
                  "加定冠詞 the（to the hospital）則強調前往該棟醫院建築，如探病、送餐或洽公。"
                ],
                conceptBasis: "[超綱延伸] 機構名詞零冠詞（功能）與定冠詞 the（建築地點）語意區別。",
                optionAnalysis: {
                  A: "正確：爺爺因檢查住院（主要功能，零冠詞），媽媽帶水果探視（前往建築，加 the）。",
                  B: "錯誤：hospital 為可數名詞，與年齡無關。",
                  C: "錯誤：Text B 明確指出 Mia 的父母是麵包師傅（bakers），非醫護人員。",
                  D: "錯誤：in the classroom、in the park 等皆可在 in 後加 the。"
                }
              }
            },
            {
              id: "jh7-1-u1-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Two Profiles: Our Exchange Buddies",
                meta: "Original Dual Texts | ~195 words",
                blocks: [
                  {
                    label: "Text A",
                    body: "Meet Kenji Sato. He is a thirteen-year-old student from Osaka, Japan. Kenji is quiet at first, but he is actually warm and humorous. His favorite subject is history, and his dream is to become a museum guide. Every afternoon, Kenji goes to school on foot, and after class he practices the violin in the music club. Although his English homework is sometimes challenging, he never gives up. His teachers say his progress is truly impressive."
                  },
                  {
                    label: "Text B",
                    body: "This is Mia Alvarez from Cebu, the Philippines. Mia is thirteen years old, too, and she is full of energy. Her parents are bakers, so her home always smells sweet in the morning. Mia loves sports; she plays basketball with her neighbors and swims every weekend. Yesterday, Mia's grandfather was in hospital for a checkup, so Mia's mother went to the hospital with fresh fruit and soup. Mia hopes to visit Taiwan next summer and try night-market snacks."
                  }
                ]
              },
              stem: "[超綱延伸] Look at the sentence \"her home always smells sweet\" in Text B. Why is \"sweet\" (an adjective) used instead of \"sweetly\" (an adverb)?",
              options: [
                { label: "A", text: "Because \"smells\" is a linking verb describing the state of the subject \"her home.\"" },
                { label: "B", text: "Because \"sweetly\" is not a real word in English." },
                { label: "C", text: "Because \"always\" can only appear before adjectives." },
                { label: "D", text: "Because \"her home\" is a plural noun phrase." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分析句型骨幹：her home（S）+ smells（連綴動詞 LV）+ sweet（主詞補語 SC）。",
                  "連綴動詞（look / sound / smell / taste / feel）用來說明主詞呈現的感官特質，故須接形容詞作主詞補語。"
                ],
                conceptBasis: "[超綱延伸] 高中五大句型 S + LV + SC 連綴動詞接形容詞規則。",
                optionAnalysis: {
                  A: "正確：smells 在此為連綴動詞「聞起來……」，接形容詞 sweet 修飾主詞 her home 的狀態。",
                  B: "錯誤：sweetly 是正確副詞（如 smile sweetly），只是不適用在連綴動詞後。",
                  C: "錯誤：頻率副詞 always 位於一般動詞前，與是否接形容詞無關。",
                  D: "錯誤：her home 為第三人稱單數（故動詞用 smells）。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh7-1-u2 (Ch2) ==================== */
        {
          id: "jh7-1-u2",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch2",
          title: "祈使句、時間地點介系詞與 There is/are",
          subtitle: "原形動詞祈使句與 Let's、in / on / at 精準辨析、There is / are 存在句與校園公告閱讀",
          examTags: ["祈使句與Don't", "Let's與Let's not", "時間介系詞in/on/at", "地點介系詞", "There is/are存在句", "校園公告閱讀"],
          summary:
            "本單元聚焦三大生活高頻句構：以原形動詞開頭的祈使句（含 Don't、Be + Adj、Please 與 Let's 建議句）、時間與空間介系詞 in / on / at 的層級邏輯，以及表達「某處有某物」的 There is / There are 存在句，並結合校園海報與場館公告閱讀實戰，進階銜接高中「祈使句 + and/or」條件句與倒裝概念。",
          seniorBridge: {
            title: "銜接高中：祈使句條件構式（V..., and/or...）與空間介系詞隱喻",
            desc: "七上掌握基本祈使句與 There is/are 後，高中部將延伸「祈使句 + and/or + S + will...」條件轉換、There seems/used to be 複合存在句，以及介系詞抽象引申義。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握祈使句（肯定、否定、Be 動詞祈使句、Please 位置與 Let's 建議句）的基本結構。",
              quickCheck: "請改寫為否定祈使句：\"Be late for the morning assembly, Kevin.\"",
              keyPoints: [
                {
                  heading: "祈使句結構（省略主詞 You，原形動詞開頭）",
                  content:
                    "祈使句用來表達「命令、指示、請求或提醒」，因對象固定為聽話者 You，故省略主詞，直接以「原形動詞（V）」開頭！若要表達狀態（如安靜、小心），因形容詞不是動詞，必須補上原形 Be（Be quiet! / Be careful!）。否定祈使句一律在句首加 Don't（或 Never）＋原形動詞（Don't run. / Don't be shy.）。加入禮貌語 please 時，放句首直接接原形（Please sit down.），放句尾前面須加逗點（Sit down, please.）。",
                  formula: "肯定：原形 V / Be + Adj｜否定：Don't + 原形 V / Don't be + Adj",
                  svgCaption: "祈使句肯定、否定與稱呼語位置圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="祈使句肯定否定與稱呼語位置圖解">
  <defs>
    <marker id="jhe7-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">祈使句四大核心句構（省略主詞 You）</text>
  <rect x="20" y="44" width="212" height="64" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">一般動詞祈使句</text>
  <text x="126" y="84" text-anchor="middle" font-size="10.5" fill="#1e3a8a">肯定：Open your book.</text>
  <text x="126" y="100" text-anchor="middle" font-size="10.5" fill="#dc2626">否定：Don't open the door.</text>
  <rect x="248" y="44" width="212" height="64" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Be 動詞祈使句（接形容詞）</text>
  <text x="354" y="84" text-anchor="middle" font-size="10.5" fill="#78350f">肯定：Be quiet, please.</text>
  <text x="354" y="100" text-anchor="middle" font-size="10.5" fill="#dc2626">否定：Don't be late again.</text>
  <rect x="20" y="122" width="212" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">Let's 提議句（包含說話者）</text>
  <text x="126" y="162" text-anchor="middle" font-size="10.5" fill="#14532d">肯定：Let's go to the park.</text>
  <text x="126" y="179" text-anchor="middle" font-size="10.5" fill="#dc2626">否定：Let's not talk here.</text>
  <rect x="248" y="122" width="212" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="143" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">稱呼語（必加逗點隔開）</text>
  <text x="354" y="162" text-anchor="middle" font-size="10.5" fill="#4c1d95">Tom, wash your hands.</text>
  <text x="354" y="179" text-anchor="middle" font-size="10.5" fill="#4c1d95">Wash your hands, Tom.</text>
  <line x1="126" y1="108" x2="126" y2="120" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u2-m1)"/>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">會考經典陷阱：逗點決定是否為祈使句！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#7f1d1d">Tom, be a good boy.（祈使句用原形） vs. Tom is a good boy.（陳述句用 is）</text>
  </g>
</svg>`
                },
                {
                  heading: "There is / There are 存在句核心用法",
                  content:
                    "表達「某地有某物／某人」時，必須使用 There is / There are 句型，絕不可直接用 have（例如不可說 In the park has a lake.）。單複數由緊跟在後面的「真正主詞」決定：單數可數名詞或不可數名詞用 There is（縮寫 There's）；複數名詞用 There are（無縮寫）。若有兩個以上名詞並列（如 There is a pen and two erasers on the desk.），採「就近原則」，看離 Be 動詞最近的名詞決定單複數。",
                  formula: "There is + 單數N / 不可數N + 地點｜There are + 複數N + 地點（就近原則）",
                  svgCaption: "There is / are 存在句主詞對齊與就近原則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="There is與There are存在句主詞對齊與就近原則圖">
  <defs>
    <marker id="jhe7-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">There is / There are 存在句結構圖解</text>
  <rect x="20" y="46" width="124" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="82" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">There is</text>
  <text x="82" y="90" text-anchor="middle" font-size="10" fill="#1e3a8a">單數 / 不可數</text>
  <line x1="144" y1="75" x2="174" y2="75" stroke="#16a34a" stroke-width="1.6" marker-end="url(#jhe7-u2-m2)"/>
  <rect x="178" y="46" width="282" height="58" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="319" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">a library / some milk + 地點片語</text>
  <text x="319" y="90" text-anchor="middle" font-size="10" fill="#475569">疑問：Is there any water in the bottle?</text>
  <rect x="20" y="118" width="124" height="58" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="82" y="141" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">There are</text>
  <text x="82" y="162" text-anchor="middle" font-size="10" fill="#14532d">複數可數名詞</text>
  <line x1="144" y1="147" x2="174" y2="147" stroke="#16a34a" stroke-width="1.6" marker-end="url(#jhe7-u2-m2)"/>
  <rect x="178" y="118" width="282" height="58" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="319" y="141" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">thirty students / many trees + 地點片語</text>
  <text x="319" y="162" text-anchor="middle" font-size="10" fill="#475569">否定：There aren't any chairs in the hall.</text>
  <g class="svg-anno">
    <rect x="20" y="196" width="440" height="48" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">就近原則：There is a cat and two dogs. / There are two dogs and a cat.</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">絕不混用：There have...（錯！）｜肯定用 some，否定／疑問常用 any</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "建立時間與空間介系詞 in / on / at 的「由大到小」金字塔邏輯，並靈活判讀校園公告與地圖方位。",
              quickCheck: "請填入正確介系詞（in / on / at）：\"The book fair starts ___ 9:00 a.m. ___ Saturday morning ___ October.\"",
              keyPoints: [
                {
                  heading: "時間介系詞金字塔（in → on → at）",
                  content:
                    "時間介系詞遵循「範圍由大到小」的直覺邏輯：in 用於大範圍時間（年份 in 2026、季節 in summer、月份 in May、泛指早中晚 in the morning）；on 用於「特定某一天」與「特定一天的早午晚」（星期 on Monday、日期 on July 4、特定早晚 on Sunday evening、特定節日有 Day 者 on Mother's Day）；at 用於「精確時間點」（時刻 at 7:30、正午午夜 at noon / at night / at midnight）。注意：this / that / next / last / every 前不加介系詞（如 this Friday）。",
                  formula: "in（年/季/月/早午晚）＞ on（星期/日期/特定早晚）＞ at（點鐘/noon/night）",
                  svgCaption: "時間介系詞 in / on / at 由大到小金字塔圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="時間介系詞in與on與at由大到小金字塔圖">
  <defs>
    <marker id="jhe7-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">時間介系詞金字塔（範圍由小到大）</text>
  <polygon points="240,40 165,86 315,86" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="240" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">at（精確點）</text>
  <polygon points="165,90 315,90 370,136 110,136" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="240" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">on（特定日 / 星期 / 日期）</text>
  <polygon points="110,140 370,140 430,186 50,186" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/>
  <text x="240" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">in（年 / 季 / 月 / 泛指早午晚）</text>
  <text x="392" y="72" text-anchor="middle" font-size="10" fill="#991b1b">at 8:15 / at night</text>
  <text x="412" y="118" text-anchor="middle" font-size="10" fill="#92400e">on May 1 / on Fri. night</text>
  <text x="40" y="118" text-anchor="start" font-size="10" fill="#475569">範圍</text>
  <line x1="50" y1="62" x2="50" y2="174" stroke="#475569" stroke-width="1.4" marker-end="url(#jhe7-u2-m3)"/>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">超級考點：in the morning → 加上星期或日期就改用 on！</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#047857">on Sunday morning / on a cold night｜this/next/last/every 前不加介系詞</text>
  </g>
</svg>`
                },
                {
                  heading: "空間地點介系詞（in / on / at 與相對方位）",
                  content:
                    "空間介系詞同樣可用維度記憶：at 表「零維的點」（at the bus stop, at the door, at home, at school）；on 表「二維的平面接觸或街道」（on the table, on the wall, on the second floor, on Zhongshan Road）；in 表「三維的立體空間或城市國家」（in the box, in the classroom, in Taipei, in Taiwan）。常見相對方位詞包含 next to / beside（在旁邊）、in front of（在前面）、behind（在後面）、between A and B（在兩者之間）、under（在正下方）與 across from（在對面）。",
                  formula: "at（點／門牌號）｜on（平面／樓層／路名）｜in（空間內部／城市／國家）",
                  svgCaption: "空間介系詞三維維度與方位速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="空間介系詞三維維度與方位速查圖">
  <defs>
    <marker id="jhe7-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">地點介系詞：點 (at) / 面 (on) / 體 (in)</text>
  <rect x="20" y="44" width="136" height="92" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="88" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">at（點・座標）</text>
  <circle cx="88" cy="84" r="6" fill="#dc2626"/>
  <text x="88" y="108" text-anchor="middle" font-size="10" fill="#7f1d1d">at the gate</text>
  <text x="88" y="124" text-anchor="middle" font-size="10" fill="#7f1d1d">at 15 Park St.</text>
  <rect x="172" y="44" width="136" height="92" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">on（面・接觸）</text>
  <line x1="205" y1="88" x2="275" y2="88" stroke="#d97706" stroke-width="3"/>
  <circle cx="240" cy="80" r="5" fill="#d97706"/>
  <text x="240" y="108" text-anchor="middle" font-size="10" fill="#78350f">on the 3rd floor</text>
  <text x="240" y="124" text-anchor="middle" font-size="10" fill="#78350f">on Park Street</text>
  <rect x="324" y="44" width="136" height="92" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="392" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">in（體・內部）</text>
  <rect x="372" y="72" width="40" height="22" rx="3" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <circle cx="392" cy="83" r="5" fill="#2563eb"/>
  <text x="392" y="108" text-anchor="middle" font-size="10" fill="#1e3a8a">in the gym</text>
  <text x="392" y="124" text-anchor="middle" font-size="10" fill="#1e3a8a">in Kaohsiung</text>
  <rect x="20" y="148" width="440" height="42" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">高頻方位片語：between A and B（兩者間）｜across from（正對面）</text>
  <text x="240" y="182" text-anchor="middle" font-size="10" fill="#475569">next to / beside（緊鄰）｜in front of（前面）｜behind（後面）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">地址陷阱：有門牌號碼用 at（at 20 Main Rd.），只有路名用 on（on Main Rd.）</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#0c4a6e">in the tree（鳥/人在樹葉間） vs. on the tree（果實長在樹枝上）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中「祈使句 + and / or」條件句轉換，以及 There is/are 與複合存在句（There seems/will be）結構。",
              quickCheck: "[超綱延伸] 請將 \"If you don't hurry up, you will miss the train.\" 改寫為「祈使句 + or」句型。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 祈使句 + and / or 條件構式（銜接高中連接詞）",
                  content:
                    "在會考拔尖與高中閱讀中，祈使句常與對等連接詞 and 或 or 結合，表達精簡有力的「條件句」：1.「祈使句, and + S + will...」表示「只要……，就會……」（相當於正面條件 If you...）；2.「祈使句, or + S + will...」表示「快……，否則就會……」（相當於負面條件 If you don't...）。特別注意：and/or 前面是完整的祈使句（原形動詞開頭），絕不可與 If 同時混用！",
                  formula: "[超綱延伸] 祈使句, and + S + will...（那麼就）｜祈使句, or + S + will...（否則就）",
                  svgCaption: "祈使句與 and / or 條件句轉換對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="祈使句與and或or條件句轉換對照圖">
  <defs>
    <marker id="jhe7-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 祈使句 + and / or 條件轉換</text>
  <rect x="20" y="44" width="440" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">正向條件：祈使句, and + S + will...</text>
  <text x="240" y="83" text-anchor="middle" font-size="10.5" fill="#14532d">Practice every day, and you will improve quickly.</text>
  <text x="240" y="99" text-anchor="middle" font-size="10" fill="#15803d">= If you practice every day, you will improve quickly.</text>
  <rect x="20" y="122" width="440" height="64" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">負向警告：祈使句, or + S + will...（否則）</text>
  <text x="240" y="161" text-anchor="middle" font-size="10.5" fill="#7f1d1d">Wear a coat, or you will catch a cold.</text>
  <text x="240" y="177" text-anchor="middle" font-size="10" fill="#b91c1c">= If you don't wear a coat, you will catch a cold.</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">高中必考紅線：句首不可同時出現 If 又用 and/or！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#4c1d95">錯：If you hurry up, and you will catch the bus.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] There be 存在句的時態延伸與「表象／習慣」複合結構",
                  content:
                    "There is / There are 屬於虛主詞倒裝結構，真正主詞位於 Be 動詞之後。銜接高中英文時，此結構可自由套用不同助動詞與時態：過去存在用 There was / were；未來存在用 There will be（或 There is/are going to be，絕不可寫 There will have）；推測存在用 There may be / There must be；過去曾經有（現在已無）則用 There used to be（如 There used to be a rice field here.）。",
                  formula: "[超綱延伸] There + will / may / used to + be + 真主詞（絕不可將 be 換成 have）",
                  svgCaption: "There be 存在句跨時態與助動詞延伸圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="There be存在句跨時態與助動詞延伸圖">
  <defs>
    <marker id="jhe7-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] There + 助動詞 + be 全時態家族</text>
  <rect x="20" y="76" width="84" height="68" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="62" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">There</text>
  <text x="62" y="126" text-anchor="middle" font-size="10" fill="#1e3a8a">虛主詞</text>
  <line x1="104" y1="90" x2="140" y2="62" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u2-m6)"/>
  <line x1="104" y1="110" x2="140" y2="110" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u2-m6)"/>
  <line x1="104" y1="130" x2="140" y2="158" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jhe7-u2-m6)"/>
  <rect x="144" y="42" width="316" height="38" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="302" y="65" text-anchor="middle" font-size="10.5" fill="#0f172a">will be + N（未來將有：There will be a concert.）</text>
  <rect x="144" y="91" width="316" height="38" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="302" y="114" text-anchor="middle" font-size="10.5" fill="#0f172a">used to be + N（過去曾有：There used to be a pond.）</text>
  <rect x="144" y="140" width="316" height="38" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="302" y="163" text-anchor="middle" font-size="10.5" fill="#0f172a">may / must be + N（推測有：There must be a way.）</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">鐵律：There 後面只配 be 動詞系列，永遠不配 have！</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#7f1d1d">錯：There will have a party tonight. ｜ 對：There will be a party tonight.</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "There is/are（存在）vs. have/has（擁有）",
              subtitle: "中式英文最常誤把「某處有」直譯成 have",
              headers: ["句型", "語意重點", "正確例句"],
              rows: [
                ["There is / are", "強調某地點「存在」某人或某物", "There is a bookstore across from our school."],
                ["S + have / has", "強調某人／某機構「擁有」某物", "Our school has a modern science lab."],
                ["未來存在", "不可寫 There will have", "There will be a basketball game on Friday."]
              ],
              tip: "句首若為地點片語（或無具體擁有者）表「有……」，一律用 There is / There are；只有明確主詞（人、學校、城市）擁有某物才用 have/has。"
            },
            {
              title: "時間介系詞 in / on / at 特殊例外對照",
              subtitle: "泛指早午晚用 in，但加上修飾詞或星期立刻改用 on",
              headers: ["時間表達", "正確介系詞", "判斷理由"],
              rows: [
                ["the morning / afternoon", "in", "泛指每天的早、午、晚時段"],
                ["Sunday morning / a rainy night", "on", "加上星期、日期或形容詞變成「特定某天的早／晚」"],
                ["night / noon / midnight", "at", "慣用語視為精確時間點"],
                ["this Friday / next month / every day", "不加介系詞", "this, that, next, last, every 前零介系詞"]
              ],
              tip: "看到 morning/afternoon/evening/night 先往左看一眼：前面若有星期、日期或 a cold/rainy 等修飾詞，答案秒選 on！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "Jason, ______ quiet in the library! Other students are reading for the test.",
              options: [
                { label: "A", text: "is" },
                { label: "B", text: "are" },
                { label: "C", text: "be" },
                { label: "D", text: "to be" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "觀察逗點：Jason 後面有逗點，屬於「稱呼語」而非主詞，本句為祈使句。",
                  "祈使句須以原形動詞開頭，形容詞 quiet 前須補上原形 Be 動詞 be。"
                ],
                conceptBasis: "含稱呼語之 Be 動詞祈使句（Be + Adj）。",
                optionAnalysis: {
                  A: "錯誤：有逗點隔開時 Jason 非主詞，不可用陳述句第三人稱單數 is。",
                  B: "錯誤：祈使句不可用 are，須用原形 be。",
                  C: "正確：Be quiet! 為標準 Be 動詞祈使句。",
                  D: "錯誤：祈使句直接用原形動詞，不加不定詞 to。"
                }
              }
            },
            {
              id: "jh7-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "There ______ a notebook and three color pencils on the teacher's desk right now.",
              options: [
                { label: "A", text: "is" },
                { label: "B", text: "are" },
                { label: "C", text: "has" },
                { label: "D", text: "have" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識句型：There be 存在句表「某處有某物」，先排除 has 與 have。",
                  "套用就近原則：離 Be 動詞最近的名詞為單數 a notebook，故選 is。"
                ],
                conceptBasis: "There is / are 存在句就近原則。",
                optionAnalysis: {
                  A: "正確：緊鄰 Be 動詞的 a notebook 為單數，依就近原則用 is。",
                  B: "錯誤：雖有 three color pencils，但離動詞最近的是單數 a notebook。",
                  C: "錯誤：There 不可與 has 連用。",
                  D: "錯誤：There 不可與 have 連用。"
                }
              }
            },
            {
              id: "jh7-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考公告閱讀",
              passage: {
                title: "Sunny Junior High School — Autumn Book Swap",
                meta: "Original School Notice | ~175 words",
                blocks: [
                  {
                    label: "School Notice",
                    body: "Do you have old storybooks or science magazines at home? Bring them to our Autumn Book Swap! The event is on Saturday morning, October 18, from 9:00 a.m. to 12:30 p.m. It takes place in the school gym, right across from the basketball court. There are four tables inside the gym: Fiction, Comics, Science, and English Readers. Please follow these simple rules: First, bring clean books with no missing pages. Second, put your books on the right table and get one swap ticket for each book. Third, do not bring school textbooks or workbooks. Fourth, please keep the gym clean—no food or drinks inside! There is also a quiet reading corner next to the stage with soft cushions for everyone. Let's share good books, save paper, and make new friends. For more information, ask Ms. Wu at Room 204 before Friday afternoon."
                  }
                ]
              },
              stem: "Which of the following can a student bring to the Autumn Book Swap?",
              options: [
                { label: "A", text: "A clean English storybook with all its pages" },
                { label: "B", text: "A math workbook from sixth grade" },
                { label: "C", text: "A cup of bubble tea to enjoy in the reading corner" },
                { label: "D", text: "A comic book with ten missing pages" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "掃讀公告中的四條祈使句規則（Please follow these simple rules）。",
                  "規則要求：書本乾淨無缺頁、禁帶教科書與習作、場館內禁飲食。"
                ],
                conceptBasis: "校園公告祈使句規則掃讀與條件篩選。",
                optionAnalysis: {
                  A: "正確：乾淨且無缺頁的英文故事書完全符合規則（設有 English Readers 桌位）。",
                  B: "錯誤：第三條明確規定 do not bring school textbooks or workbooks。",
                  C: "錯誤：第四條明確規定 no food or drinks inside。",
                  D: "錯誤：第一條要求 with no missing pages（無缺頁）。"
                }
              }
            },
            {
              id: "jh7-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考公告閱讀",
              passage: {
                title: "Sunny Junior High School — Autumn Book Swap",
                meta: "Original School Notice | ~175 words",
                blocks: [
                  {
                    label: "School Notice",
                    body: "Do you have old storybooks or science magazines at home? Bring them to our Autumn Book Swap! The event is on Saturday morning, October 18, from 9:00 a.m. to 12:30 p.m. It takes place in the school gym, right across from the basketball court. There are four tables inside the gym: Fiction, Comics, Science, and English Readers. Please follow these simple rules: First, bring clean books with no missing pages. Second, put your books on the right table and get one swap ticket for each book. Third, do not bring school textbooks or workbooks. Fourth, please keep the gym clean—no food or drinks inside! There is also a quiet reading corner next to the stage with soft cushions for everyone. Let's share good books, save paper, and make new friends. For more information, ask Ms. Wu at Room 204 before Friday afternoon."
                  }
                ]
              },
              stem: "Where is the quiet reading corner located?",
              options: [
                { label: "A", text: "In Room 204" },
                { label: "B", text: "On the basketball court" },
                { label: "C", text: "Next to the stage inside the gym" },
                { label: "D", text: "Between the Fiction table and the gate" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "掃讀關鍵字 quiet reading corner。",
                  "原文指出：There is also a quiet reading corner next to the stage with soft cushions（位於體育館舞台旁）。"
                ],
                conceptBasis: "地點介系詞（next to / across from / in）空間定位。",
                optionAnalysis: {
                  A: "錯誤：Room 204 是詢問吳老師活動資訊的地點。",
                  B: "錯誤：籃球場在體育館正對面（across from），非閱讀角位置。",
                  C: "正確：精準對應 next to the stage inside the gym。",
                  D: "錯誤：文中未提及閱讀角位於小說桌與大門之間。"
                }
              }
            },
            {
              id: "jh7-1-u2-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "City Science Museum — Visitor Guide",
                meta: "Original Guide | ~185 words",
                blocks: [
                  {
                    label: "Guide",
                    body: "Welcome to the City Science Museum at 88 River Road! Our museum opens at 9:30 a.m. from Tuesday to Sunday, and it is closed on Mondays. On the first floor, there is a Space Hall with a giant model of the solar system. Right behind the Space Hall, there is a small theater where a 3D star show starts on the hour. Take the elevator to the second floor, and you will find the Robot Lab and the Green Energy Zone. Please arrive ten minutes early for the robot show, or you will miss the live demonstration! Years ago, there used to be a traditional gift shop near the exit, but now there is a DIY workshop where kids can build paper rockets. Remember: do not use flash photography in the Space Hall, and keep your ticket with you if you leave for lunch. Visit our rooftop garden before 4:30 p.m., and you can enjoy a clear view of the river."
                  }
                ]
              },
              stem: "[超綱延伸] What does the sentence \"Please arrive ten minutes early for the robot show, or you will miss the live demonstration!\" mean?",
              options: [
                { label: "A", text: "If you arrive ten minutes early, you will miss the live demonstration." },
                { label: "B", text: "If you do not arrive ten minutes early, you will miss the live demonstration." },
                { label: "C", text: "You can either arrive early or watch the show twice." },
                { label: "D", text: "The live demonstration lasts only ten minutes." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識「祈使句, or + S + will...」結構，其中 or 意為「否則（otherwise）」。",
                  "等同於負向條件句 If you don't arrive ten minutes early, you will miss..."
                ],
                conceptBasis: "[超綱延伸] 祈使句 + or 條件構式語意等價轉換。",
                optionAnalysis: {
                  A: "錯誤：將 or（否則）誤解為正向條件 and。",
                  B: "正確：精準還原「如果不提前十分鐘到，就會錯過現場示範」。",
                  C: "錯誤：文中未提及可看兩次表演。",
                  D: "錯誤：ten minutes early 指提前抵達時間，非表演片長。"
                }
              }
            },
            {
              id: "jh7-1-u2-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "City Science Museum — Visitor Guide",
                meta: "Original Guide | ~185 words",
                blocks: [
                  {
                    label: "Guide",
                    body: "Welcome to the City Science Museum at 88 River Road! Our museum opens at 9:30 a.m. from Tuesday to Sunday, and it is closed on Mondays. On the first floor, there is a Space Hall with a giant model of the solar system. Right behind the Space Hall, there is a small theater where a 3D star show starts on the hour. Take the elevator to the second floor, and you will find the Robot Lab and the Green Energy Zone. Please arrive ten minutes early for the robot show, or you will miss the live demonstration! Years ago, there used to be a traditional gift shop near the exit, but now there is a DIY workshop where kids can build paper rockets. Remember: do not use flash photography in the Space Hall, and keep your ticket with you if you leave for lunch. Visit our rooftop garden before 4:30 p.m., and you can enjoy a clear view of the river."
                  }
                ]
              },
              stem: "[超綱延伸] According to the guide, what is near the exit of the museum NOW?",
              options: [
                { label: "A", text: "A traditional gift shop" },
                { label: "B", text: "A 3D star theater" },
                { label: "C", text: "A DIY workshop for building paper rockets" },
                { label: "D", text: "A rooftop garden overlooking the river" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識 There used to be 結構：表「過去曾有（現在已不存在）」。",
                  "對照轉折句 but now there is a DIY workshop where kids can build paper rockets。"
                ],
                conceptBasis: "[超綱延伸] There used to be（過去曾有）與 now there is（現在有）時態對比。",
                optionAnalysis: {
                  A: "錯誤：傳統禮品店是過去曾有（used to be），現在已經改建。",
                  B: "錯誤：3D 劇場位於一樓太空館後方。",
                  C: "正確：現在出口附近是可製作紙火箭的 DIY 工坊。",
                  D: "錯誤：屋頂花園位於頂樓，非出口處。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 3: jh7-1-u3 (Ch3) ==================== */
        {
          id: "jh7-1-u3",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch3",
          title: "現在進行式、Wh- 疑問句與日常行程閱讀",
          subtitle: "be + V-ing 拼寫規則、What / Who / Where / What time 疑問句與時間表判讀",
          examTags: ["現在進行式be+V-ing", "V-ing拼字規則", "Wh-疑問句語序", "時刻與星期問答", "狀態動詞限制", "時間表與行程閱讀"],
          summary:
            "本單元聚焦「正在發生的動作」與「資訊提問」兩大核心：掌握現在進行式（am / is / are + V-ing）的構成與四大拼字變化、靈活運用 What / Who / Where / What time / What day 等 Wh- 疑問句詢訪細節，並結合校園日課表與活動時刻表進行素養閱讀；進階層則銜接高中「狀態動詞不可用進行式」與「進行式表既定近未來」兩大高頻考點。",
          seniorBridge: {
            title: "銜接高中：狀態動詞（Stative Verbs）時態限制與進行式表近未來",
            desc: "七上學會基本 be + V-ing 後，高中部將深入區分「動作動詞 vs. 狀態動詞（know / believe / own / belong）」，並掌握現在進行式表達「已排定之近未來計畫」與「always + V-ing 抱怨語氣」。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握現在進行式（be + V-ing）的句型架構、時間提示詞（now / Look! / Listen!）與四大 V-ing 拼字規則。",
              quickCheck: "請寫出下列四個動詞的現在分詞（V-ing）：make、swim、run、lie。",
              keyPoints: [
                {
                  heading: "現在進行式架構（am / is / are + V-ing）與提示信號",
                  content:
                    "現在進行式用來描述「說話當下正在進行」或「現階段持續進行」的動作，公式為「主詞 + Be 動詞（am / is / are）+ 動詞-ing」。絕不可漏掉 Be 動詞（錯：He running.；對：He is running.）。會考與段考常見的進行式信號詞包含：now、right now、at the moment，以及放於句首提醒注意的祈使句 Look!、Listen!、Be quiet!。疑問句只需把 Be 動詞移到主詞前（Is she studying now?）。",
                  formula: "S + am / is / are + V-ing｜信號詞：now / right now / Look! / Listen!",
                  svgCaption: "現在進行式結構與四種句型轉換圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在進行式結構與四種句型轉換圖解">
  <defs>
    <marker id="jhe7-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">現在進行式核心公式：S + Be + V-ing</text>
  <rect x="24" y="44" width="96" height="52" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="72" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">主詞 S</text>
  <text x="72" y="84" text-anchor="middle" font-size="10.5" fill="#1e3a8a">The students</text>
  <line x1="120" y1="70" x2="146" y2="70" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jhe7-u3-m1)"/>
  <rect x="150" y="44" width="96" height="52" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="198" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Be 動詞</text>
  <text x="198" y="84" text-anchor="middle" font-size="10.5" fill="#78350f">am / is / are</text>
  <line x1="246" y1="70" x2="272" y2="70" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jhe7-u3-m1)"/>
  <rect x="276" y="44" width="180" height="52" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="366" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">V-ing + 時間信號</text>
  <text x="366" y="84" text-anchor="middle" font-size="10.5" fill="#14532d">practicing English now.</text>
  <rect x="24" y="114" width="210" height="74" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="129" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">否定與疑問轉換</text>
  <text x="129" y="156" text-anchor="middle" font-size="10.5" fill="#334155">否定：They aren't sleeping.</text>
  <text x="129" y="176" text-anchor="middle" font-size="10.5" fill="#334155">疑問：Are they sleeping now?</text>
  <rect x="246" y="114" width="210" height="74" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="351" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">四大必考時間提示詞</text>
  <text x="351" y="156" text-anchor="middle" font-size="10.5" fill="#0369a1">Look! / Listen! / Be quiet!</text>
  <text x="351" y="176" text-anchor="middle" font-size="10.5" fill="#0369a1">now / right now / at the moment</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防錯檢查：V-ing 單獨不是動詞，前面一定要有 Be 動詞！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#7f1d1d">錯：Look! The bus coming. ｜ 對：Look! The bus is coming.</text>
  </g>
</svg>`
                },
                {
                  heading: "現在分詞（V-ing）四大拼寫規則",
                  content:
                    "將原形動詞改為 V-ing 時，務必遵守四大拼寫規則：1. 一般動詞直接加 -ing（read → reading, study → studying，注意字尾 y 不去 y！）；2. 字尾為不發音的 e，去 e 再加 -ing（write → writing, make → making, dance → dancing，但 see → seeing）；3. 單音節或重音在最後音節之「短母音 + 單子音」，重複字尾子音再加 -ing（run → running, swim → swimming, sit → sitting, shop → shopping, begin → beginning）；4. 字尾為 ie，去 ie 改 y 再加 -ing（lie → lying, die → dying, tie → tying）。",
                  formula: "一般 +ing｜不發音e → 去e+ing｜短母音+單子音 → 重複字尾+ing｜ie → y+ing",
                  svgCaption: "動詞字尾改寫 V-ing 四大拼寫規則速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動詞字尾改寫V-ing四大拼寫規則速查圖">
  <defs>
    <marker id="jhe7-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">現在分詞（V-ing）四大拼寫規則</text>
  <rect x="20" y="42" width="212" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">1. 一般動詞（含 -y）直接 +ing</text>
  <text x="126" y="82" text-anchor="middle" font-size="10.5" fill="#0c4a6e">play → playing / study → studying</text>
  <text x="126" y="99" text-anchor="middle" font-size="9.5" fill="#475569">字尾 y 絕不去掉！</text>
  <rect x="248" y="42" width="212" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. 不發音 e：去 e + ing</text>
  <text x="354" y="82" text-anchor="middle" font-size="10.5" fill="#78350f">make → making / write → writing</text>
  <text x="354" y="99" text-anchor="middle" font-size="9.5" fill="#475569">例外：see → seeing (ee 發音)</text>
  <rect x="20" y="120" width="212" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. 短母音+單子音：重複字尾</text>
  <text x="126" y="160" text-anchor="middle" font-size="10.5" fill="#14532d">run → running / swim → swimming</text>
  <text x="126" y="177" text-anchor="middle" font-size="9.5" fill="#15803d">shop → shopping / sit → sitting</text>
  <rect x="248" y="120" width="212" height="68" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">4. 字尾 ie：改 y + ing</text>
  <text x="354" y="160" text-anchor="middle" font-size="10.5" fill="#4c1d95">lie → lying / die → dying</text>
  <text x="354" y="177" text-anchor="middle" font-size="9.5" fill="#6d28d9">tie → tying（僅此三個最常考）</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">雙音節重音口訣：重音不在字尾不重複！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#047857">listen → listening / open → opening / visit → visiting（不重複字尾）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練 Wh- 疑問詞（What / Who / Where / What time / What day）的疑問句語序與時刻表判讀技巧。",
              quickCheck: "請依畫線部分造原問句：\"The English club meets on Wednesday afternoon at 4:10.\"",
              keyPoints: [
                {
                  heading: "Wh- 疑問句黃金語序與「問主詞不倒裝」特例",
                  content:
                    "使用疑問詞（What, Who, Where, When, Why, How）造問句時，黃金語序為「Wh- 疑問詞 + Be / 助動詞 + 主詞 + ...?」（例如 What is Kevin doing? / Where are they playing?）。唯一重要特例是「Who / What 本身當主詞」時，後面直接接動詞（且預設視為第三人稱單數），不需倒裝！例如 Who is singing in the classroom?（誰正在教室唱歌？）答句直接替換主詞：Amy is. 或 Amy and Leo are.。",
                  formula: "一般：Wh- + Be + S + V-ing?｜問主詞：Who + is + V-ing?（不倒裝）",
                  svgCaption: "Wh- 疑問句標準倒裝與問主詞特例對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wh疑問句標準倒裝與問主詞特例對照圖">
  <defs>
    <marker id="jhe7-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Wh- 疑問句語序拆解圖</text>
  <rect x="20" y="44" width="440" height="66" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">標準結構（問受詞／動作／地點／時間）：必倒裝</text>
  <text x="240" y="85" text-anchor="middle" font-size="11" fill="#1e3a8a">What  +  are  +  you  +  writing  right now?</text>
  <text x="240" y="102" text-anchor="middle" font-size="9.5" fill="#475569">疑問詞 → Be 動詞 → 主詞 → V-ing（絕不可用 Yes/No 回答）</text>
  <rect x="20" y="124" width="440" height="64" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">問主詞特例（Who / What 當主詞）：直接接單數 is</text>
  <text x="240" y="165" text-anchor="middle" font-size="11" fill="#78350f">Who  +  is  +  cooking  dinner in the kitchen?</text>
  <text x="240" y="182" text-anchor="middle" font-size="9.5" fill="#92400e">答句可單可複：My dad is. / My parents are.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">精準對應：What time（幾點鐘）｜What day（星期幾）｜What date（幾月幾號）</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#047857">問現在時刻：What time is it? → It is seven fifteen (7:15).</text>
  </g>
</svg>`
                },
                {
                  heading: "時刻表達（past / to / quarter / half）與行程表掃讀",
                  content:
                    "判讀英文時間表與對話時，時刻有兩種讀法：1. 順讀法（時＋分）：7:15 = seven fifteen、8:30 = eight thirty、9:45 = nine forty-five；2. 逆讀法（分＋past/to＋時）：30 分以內用 past（超過），如 7:15 = a quarter past seven、8:30 = half past eight；超過 30 分用 to（差幾分到下一點），如 9:45 = a quarter to ten、5:50 = ten to six。回答 What day is it today? 用 It is Monday.；詢問事件發生時間才需加介系詞（on Monday / at 8:30）。",
                  formula: "≤30分：分 + past + 時｜＞30分：(60-分) + to + (時+1)｜15分=a quarter｜30分=half",
                  svgCaption: "英文時刻順讀與 past / to 逆讀鐘面圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="英文時刻順讀與past與to逆讀鐘面圖解">
  <defs>
    <marker id="jhe7-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">英文時刻表判讀：past（過）vs. to（差）</text>
  <circle cx="130" cy="116" r="64" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
  <path d="M 130 52 A 64 64 0 0 1 130 180 Z" fill="#dcfce7" opacity="0.7"/>
  <path d="M 130 180 A 64 64 0 0 1 130 52 Z" fill="#fef3c7" opacity="0.7"/>
  <line x1="130" y1="52" x2="130" y2="180" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="130" y="67" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">o'clock</text>
  <text x="130" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">half past</text>
  <text x="163" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">PAST</text>
  <text x="97" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">TO</text>
  <rect x="220" y="48" width="240" height="136" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="340" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">高頻時刻換算實例</text>
  <text x="234" y="92" font-size="10.5" fill="#166534">• 7:15 = a quarter past seven</text>
  <text x="234" y="114" font-size="10.5" fill="#166534">• 8:30 = half past eight</text>
  <text x="234" y="136" font-size="10.5" fill="#92400e">• 9:45 = a quarter to ten（差15分十點）</text>
  <text x="234" y="158" font-size="10.5" fill="#92400e">• 5:50 = ten to six（差10分六點）</text>
  <text x="234" y="176" font-size="9.5" fill="#475569">a quarter = 15 分鐘｜half = 30 分鐘</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">區別：It is Monday.（問今天星期幾，無 on）</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#0c4a6e">vs. The art class is on Monday.（問活動在星期幾，必加 on）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中「狀態動詞（Stative Verbs）禁用進行式」與「現在進行式表既定近未來」兩大進階語法。",
              quickCheck: "[超綱延伸] 請改錯：\"I am knowing the answer now, and my brother is owning two bicycles.\"",
              keyPoints: [
                {
                  heading: "[超綱延伸] 狀態動詞（Stative Verbs）不可用於進行式",
                  content:
                    "並非所有動詞都能套用 be + V-ing！在高中英文時態中，動詞分為「動作動詞（Action Verbs，如 run, write, eat）」與「狀態動詞（Stative Verbs）」。表達情感（like, love, hate）、認知心智（know, believe, understand, remember）、擁有歸屬（have 表擁有, own, belong）與感官結果（see, hear）的狀態動詞，通常「不可使用現在進行式」，即使句尾出現 now 也要用現在簡單式（對：I know the answer now.；錯：I am knowing...）。但當 have 表「吃、舉行、玩得開心」等動作義時，則可用進行式（We are having lunch.）。",
                  formula: "[超綱延伸] 狀態動詞（know / love / own / believe）＋ now → 仍用現在簡單式，禁 V-ing",
                  svgCaption: "動作動詞 vs. 狀態動詞時態使用界線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動作動詞與狀態動詞時態使用界線圖">
  <defs>
    <marker id="jhe7-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 動作動詞 vs. 狀態動詞（Stative Verbs）</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">動作動詞（可用 V-ing）</text>
  <text x="32" y="88" font-size="10.5" fill="#14532d">• 具體動作：run, cook, read</text>
  <text x="32" y="110" font-size="10.5" fill="#14532d">• have（吃／舉辦）：</text>
  <text x="42" y="128" font-size="10" fill="#15803d">We are having dinner now.</text>
  <text x="32" y="150" font-size="10.5" fill="#14532d">• think（正在思考）：</text>
  <text x="42" y="168" font-size="10" fill="#15803d">She is thinking about the plan.</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="354" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">狀態動詞（禁用 V-ing）</text>
  <text x="260" y="88" font-size="10.5" fill="#7f1d1d">• 認知：know, believe, remember</text>
  <text x="260" y="110" font-size="10.5" fill="#7f1d1d">• 情感：love, hate, want, need</text>
  <text x="260" y="132" font-size="10.5" fill="#7f1d1d">• 擁有：own, belong, have(擁有)</text>
  <text x="260" y="154" font-size="10" font-weight="700" fill="#dc2626">對：I understand it now.</text>
  <text x="260" y="172" font-size="10" fill="#991b1b">錯：I am understanding it now.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">一詞兩義考點：have（擁有→禁 V-ing）vs. have（用餐→可用 V-ing）</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#4c1d95">think（認為→狀態，禁 V-ing）vs. think about（思考→動作，可用 V-ing）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 現在進行式表「已安排的近未來」與往來動詞",
                  content:
                    "在高中英文與真實英語對話中，現在進行式不只表示「此刻正在做」，搭配未來時間副詞（tonight, tomorrow, next weekend）時，更能表達「已經排定好的近未來行程」（Arranged Future），特別常見於往來動詞 go, come, leave, arrive, fly, meet（如 Our train is leaving at 6:20 tomorrow morning. / We are visiting the zoo this Sunday.）。此外，搭配 always（He is always losing his keys!）則帶有說話者的驚訝或抱怨情緒。",
                  formula: "[超綱延伸] be + V-ing + 未來時間詞（tonight / tomorrow）＝已確定的近未來計畫",
                  svgCaption: "現在進行式三大語意功能（此刻／近未來／情緒）圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在進行式三大語意功能圖">
  <defs>
    <marker id="jhe7-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] be + V-ing 三大進階語意</text>
  <rect x="20" y="46" width="136" height="134" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="88" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1. 此刻進行</text>
  <text x="88" y="92" text-anchor="middle" font-size="10" fill="#1e3a8a">此刻正在發生</text>
  <text x="88" y="116" text-anchor="middle" font-size="10" fill="#334155">She is reading</text>
  <text x="88" y="132" text-anchor="middle" font-size="10" fill="#334155">right now.</text>
  <text x="88" y="162" text-anchor="middle" font-size="9.5" fill="#2563eb">國中核心考點</text>
  <rect x="172" y="46" width="136" height="134" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">2. 既定近未來</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#14532d">已購票／已約定</text>
  <text x="240" y="116" text-anchor="middle" font-size="10" fill="#334155">We are flying to</text>
  <text x="240" y="132" text-anchor="middle" font-size="10" fill="#334155">Japan tomorrow.</text>
  <text x="240" y="162" text-anchor="middle" font-size="9.5" fill="#16a34a">往來動詞最常見</text>
  <rect x="324" y="46" width="136" height="134" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">3. 抱怨／驚嘆</text>
  <text x="392" y="92" text-anchor="middle" font-size="10" fill="#78350f">be + always + V-ing</text>
  <text x="392" y="116" text-anchor="middle" font-size="10" fill="#334155">He is always</text>
  <text x="392" y="132" text-anchor="middle" font-size="10" fill="#334155">forgetting his key!</text>
  <text x="392" y="162" text-anchor="middle" font-size="9.5" fill="#d97706">高中閱讀語氣題</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">閱讀判讀訣竅：看到 is leaving / is arriving 配 tomorrow，別誤判成「正在離開」</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#0c4a6e">應譯為「明天即將出發／即將抵達」，呈現確定行程</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "What time vs. What day vs. What date 疑問詞辨析",
              subtitle: "問「現在」不加介系詞，問「活動時間」須加 at / on",
              headers: ["疑問詞", "詢問內容", "標準回答範例"],
              rows: [
                ["What time is it?", "現在幾點鐘", "It is eight twenty (8:20)."],
                ["What time is the game?", "比賽在幾點", "It is at 3:30 p.m.（須加 at）"],
                ["What day is it today?", "今天星期幾", "It is Thursday."],
                ["What date is it today?", "今天幾月幾號", "It is October 10."]
              ],
              tip: "看到答句有 at 7:00 或 on Sunday，問句問的是「某事件的發生時間」；若答句直接是 It is 7:00. 或 It is Sunday.，問句問的則是「現在時刻／今天星期幾」。"
            },
            {
              title: "V-ing 重複字尾常考陷阱（短母音 vs. 非重音節）",
              subtitle: "不是每個「母音＋子音」都要重複字尾！",
              headers: ["動詞", "正確 V-ing", "關鍵原因"],
              rows: [
                ["run / swim / shop", "running / swimming / shopping", "單音節、短母音＋單子音 → 重複字尾"],
                ["listen / open / visit", "listening / opening / visiting", "重音在第一音節（不在字尾）→ 不重複"],
                ["read / sleep / eat", "reading / sleeping / eating", "雙母音（ea / ee）非短母音 → 不重複"],
                ["study / play / carry", "studying / playing / carrying", "字尾 y 直接加 ing，絕不去 y"]
              ],
              tip: "考前必背四個「絕不重複字尾」的高頻詞：listening、opening、visiting、happening！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "Listen! Someone ______ the piano beautifully in the music room.",
              options: [
                { label: "A", text: "play" },
                { label: "B", text: "plays" },
                { label: "C", text: "is playing" },
                { label: "D", text: "are playing" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識時間提示詞：句首祈使句 Listen! 提示動作「此刻正在發生」，須用現在進行式（be + V-ing）。",
                  "核對主詞單複數：不定代名詞 Someone 視為第三人稱單數，故配 is playing。"
                ],
                conceptBasis: "現在進行式信號詞（Listen!）與單數不定代名詞主詞一致。",
                optionAnalysis: {
                  A: "錯誤：原形 play 不合單數主詞，也未呈現進行中動作。",
                  B: "錯誤：Listen! 強調當下進行，宜用現在進行式而非現在簡單式。",
                  C: "正確：Someone 視為單數，搭配 is playing 精準表達此刻正在彈鋼琴。",
                  D: "錯誤：Someone 為單數，不可配複數 are。"
                }
              }
            },
            {
              id: "jh7-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "A: ______ is baking cookies in the kitchen? It smells wonderful!\nB: Aunt Lisa is.",
              options: [
                { label: "A", text: "What" },
                { label: "B", text: "Where" },
                { label: "C", text: "Who" },
                { label: "D", text: "What time" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視答句 Aunt Lisa is.，回答的是「人（主詞）」。",
                  "問主詞（人）須使用 Who，且直接接單數 Be 動詞 is，不倒裝。"
                ],
                conceptBasis: "Wh- 疑問詞 Who 詢問主詞之結構與簡答。",
                optionAnalysis: {
                  A: "錯誤：What 問事物或動作，不對應人名 Aunt Lisa。",
                  B: "錯誤：Where 問地點，題幹已寫出 in the kitchen。",
                  C: "正確：Who is baking... 詢問正在烤餅乾的人，對應答句 Aunt Lisa is。",
                  D: "錯誤：What time 問幾點鐘，與答句不符。"
                }
              }
            },
            {
              id: "jh7-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考行程閱讀",
              passage: {
                title: "Riverview Junior High — Saturday Eco-Camp Schedule",
                meta: "Original Schedule Reading | ~175 words",
                blocks: [
                  {
                    label: "Schedule & Note",
                    body: "Welcome to our Saturday Eco-Camp! Please check the schedule carefully and arrive at the front gate on time. From 8:30 to 9:00 a.m., teachers are checking names and handing out camp T-shirts at the gate. At a quarter past nine, we are taking a bus to Blue Lake Park. Between 10:00 and 11:30 a.m., Group A is collecting plastic bottles along the trail, while Group B is observing water birds with Mr. Kao. Lunch is at 12:00 noon under the big banyan tree—remember to bring your own water bottle and chopsticks! In the afternoon, from 1:30 to 3:00 p.m., both groups are making recycled paper bags in the park classroom. At half past three, we are taking a group photo beside the wooden bridge. The bus leaves the park at a quarter to four and arrives back at school around 4:15 p.m."
                  }
                ]
              },
              stem: "It is 10:45 a.m. now. What is Group B doing according to the Eco-Camp schedule?",
              options: [
                { label: "A", text: "Taking a bus to Blue Lake Park" },
                { label: "B", text: "Collecting plastic bottles along the trail" },
                { label: "C", text: "Observing water birds with Mr. Kao" },
                { label: "D", text: "Making recycled paper bags in the classroom" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位時間區間 10:45 a.m.：落在 10:00 and 11:30 a.m. 之間。",
                  "核對組別：Group A 撿寶特瓶，while Group B is observing water birds with Mr. Kao。"
                ],
                conceptBasis: "行程表時間區間掃讀與人物分組對應。",
                optionAnalysis: {
                  A: "錯誤：搭公車是 9:15 a.m.（a quarter past nine）。",
                  B: "錯誤：沿步道撿塑膠瓶是 Group A 的任務。",
                  C: "正確：10:00–11:30 間，Group B 正與高老師觀察水鳥。",
                  D: "錯誤：製作環保紙袋是下午 1:30–3:00 的活動。"
                }
              }
            },
            {
              id: "jh7-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考行程閱讀",
              passage: {
                title: "Riverview Junior High — Saturday Eco-Camp Schedule",
                meta: "Original Schedule Reading | ~175 words",
                blocks: [
                  {
                    label: "Schedule & Note",
                    body: "Welcome to our Saturday Eco-Camp! Please check the schedule carefully and arrive at the front gate on time. From 8:30 to 9:00 a.m., teachers are checking names and handing out camp T-shirts at the gate. At a quarter past nine, we are taking a bus to Blue Lake Park. Between 10:00 and 11:30 a.m., Group A is collecting plastic bottles along the trail, while Group B is observing water birds with Mr. Kao. Lunch is at 12:00 noon under the big banyan tree—remember to bring your own water bottle and chopsticks! In the afternoon, from 1:30 to 3:00 p.m., both groups are making recycled paper bags in the park classroom. At half past three, we are taking a group photo beside the wooden bridge. The bus leaves the park at a quarter to four and arrives back at school around 4:15 p.m."
                  }
                ]
              },
              stem: "What time does the bus leave Blue Lake Park to return to school?",
              options: [
                { label: "A", text: "3:30 p.m." },
                { label: "B", text: "3:45 p.m." },
                { label: "C", text: "4:15 p.m." },
                { label: "D", text: "4:45 p.m." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "掃讀末句：The bus leaves the park at a quarter to four。",
                  "換算英文時刻：a quarter（15 分）to（差）four（四點）= 3:45 p.m.。"
                ],
                conceptBasis: "英文時刻逆讀法（a quarter to + 時）換算。",
                optionAnalysis: {
                  A: "錯誤：3:30 p.m.（half past three）是木橋旁拍團體照的時間。",
                  B: "正確：a quarter to four 即差 15 分四點，為 3:45 p.m.。",
                  C: "錯誤：4:15 p.m. 是回到學校的時間，非離開公園時間。",
                  D: "錯誤：4:45 p.m. 應為 a quarter to five。"
                }
              }
            },
            {
              id: "jh7-1-u3-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "A Busy Friday Evening at the Chen Family's Home",
                meta: "Original Reading | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "It is 6:40 p.m. on Friday, and everyone in the Chen family is busy. In the kitchen, Mrs. Chen is making vegetable soup while Mr. Chen is setting the table. Their daughter, Grace, is sitting in the living room and thinking about her science report. She knows the main idea now, so she is writing down her notes carefully. Meanwhile, her little brother, Owen, is lying on the sofa and playing with their dog, Mochi. \"Owen, wash your hands! We are having dinner in ten minutes,\" Mrs. Chen calls out. \"Also, remember that we are leaving for Hualien at 7:00 tomorrow morning!\" Grace smiles because she loves train trips and owns a small camera for taking mountain photos. However, Owen sighs and says, \"Grace is always taking my favorite window seat on the train!\" Mr. Chen laughs and promises that Owen can sit by the window on the way there, and Grace can have it on the way back."
                  }
                ]
              },
              stem: "[超綱延伸] In the passage, why does the writer use \"knows\" and \"owns\" (simple present) instead of \"is knowing\" and \"is owning\" even though the story happens right now?",
              options: [
                { label: "A", text: "Because \"know\" and \"own\" are stative verbs describing mental or possession states, not ongoing physical actions." },
                { label: "B", text: "Because \"know\" and \"own\" are irregular verbs that have no -ing forms." },
                { label: "C", text: "Because Grace only knew the idea yesterday, not today." },
                { label: "D", text: "Because simple present is required whenever a sentence contains \"now.\"" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識動詞屬性：know（知道，認知狀態）與 own（擁有，歸屬狀態）皆屬狀態動詞（Stative Verbs）。",
                  "狀態動詞即便搭配 now，仍維持現在簡單式，不使用 be + V-ing。"
                ],
                conceptBasis: "[超綱延伸] 狀態動詞（Stative Verbs）禁用現在進行式規則。",
                optionAnalysis: {
                  A: "正確：know 與 own 表認知與擁有狀態，屬狀態動詞，故不採進行式。",
                  B: "錯誤：knowing 與 owning 拼法皆存在（可作分詞或動名詞），只是不當進行式動詞用。",
                  C: "錯誤：原文明確寫 She knows the main idea now（現在知道）。",
                  D: "錯誤：動作動詞配 now 正是要用現在進行式（如 is writing）。"
                }
              }
            },
            {
              id: "jh7-1-u3-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "A Busy Friday Evening at the Chen Family's Home",
                meta: "Original Reading | ~185 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "It is 6:40 p.m. on Friday, and everyone in the Chen family is busy. In the kitchen, Mrs. Chen is making vegetable soup while Mr. Chen is setting the table. Their daughter, Grace, is sitting in the living room and thinking about her science report. She knows the main idea now, so she is writing down her notes carefully. Meanwhile, her little brother, Owen, is lying on the sofa and playing with their dog, Mochi. \"Owen, wash your hands! We are having dinner in ten minutes,\" Mrs. Chen calls out. \"Also, remember that we are leaving for Hualien at 7:00 tomorrow morning!\" Grace smiles because she loves train trips and owns a small camera for taking mountain photos. However, Owen sighs and says, \"Grace is always taking my favorite window seat on the train!\" Mr. Chen laughs and promises that Owen can sit by the window on the way there, and Grace can have it on the way back."
                  }
                ]
              },
              stem: "[超綱延伸] What does Owen's sentence \"Grace is always taking my favorite window seat on the train!\" show about his feeling?",
              options: [
                { label: "A", text: "He is proud that Grace likes taking photos of mountains." },
                { label: "B", text: "He feels slightly annoyed because Grace repeatedly takes the window seat." },
                { label: "C", text: "He is sitting on the train right at 6:40 p.m. on Friday." },
                { label: "D", text: "He does not want to go to Hualien with his family." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位上下文線索：Owen sighs（嘆氣）並說 Grace is always taking my favorite window seat!",
                  "辨識進階語法「be + always + V-ing」：表達說話者對某個反覆行為的抱怨或不滿情緒。"
                ],
                conceptBasis: "[超綱延伸] be + always + V-ing 表達抱怨／不耐煩語氣。",
                optionAnalysis: {
                  A: "錯誤：Owen 是嘆氣抱怨，並非感到驕傲。",
                  B: "正確：sighs 加上 is always taking... 清楚展現他對姊姊老是搶靠窗座位的微慍與抱怨。",
                  C: "錯誤：他們明天早上七點才出發，此刻人在客廳。",
                  D: "錯誤：他只是想要靠窗座位，並未拒絕去花蓮。"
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
      bookTitle: "國中英文七下：現在簡單式、頻率副詞與過去簡單式",
      units: [
        /* ==================== Unit 4: jh7-2-u1 (Ch4) ==================== */
        {
          id: "jh7-2-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch4",
          title: "現在簡單式（三單）、助動詞 do/does 與 can",
          subtitle: "第三人稱單數動詞變化、do / does 疑問否定、情態助動詞 can 與社團招募閱讀",
          examTags: ["現在簡單式三單", "助動詞do/does", "情態助動詞can", "日常習慣與真理", "歷史現在式", "社團招募閱讀"],
          summary:
            "本單元進入國中英文最關鍵的動詞引擎：建立現在簡單式表達「日常習慣、事實與真理」的規則，徹底攻克第三人稱單數（-s / -es / -ies / has）與助動詞 do / does 搭配原形動詞的還原鐵律，並結合情態助動詞 can 表達能力與許可；進階層則銜接高中「歷史現在式（Historical Present）」與「條件／時間副詞子句以現在代未來」概念。",
          seniorBridge: {
            title: "銜接高中：現在簡單式表達「劇本／摘要歷史現在式」與「以現在代未來」",
            desc: "七下紮穩現在簡單式與三單變化後，高中部將在新聞標題、文學評論（歷史現在式）與時間／條件副詞子句（when / if + 現在式代未來）大量運用此基礎。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握現在簡單式的三單動詞變化規則（+s / +es / 去y+ies / has）與助動詞 do / does 否定疑問句。",
              quickCheck: "請改為否定句與 Yes/No 疑問句：\"Kevin watches English cartoons every evening.\"",
              keyPoints: [
                {
                  heading: "現在簡單式與第三人稱單數（三單）動詞變化",
                  content:
                    "現在簡單式用來敘述「日常習慣、經常性動作、客觀事實或自然真理」（常見提示詞：every day, on weekends, after school）。當主詞為第三人稱單數（he, she, it, 單數名詞, 不可數名詞）且為肯定句時，一般動詞必須作三單變化：1. 多數直接加 -s（reads, plays）；2. 字尾為 o, s, x, ch, sh 加 -es（goes, watches, washes, fixes）；3.「子音 + y」去 y 加 -ies（studies, flies, carries，但母音 + y 直接加 s 如 plays）；4. 不規則必背 have → has。",
                  formula: "三單主詞（He/She/It）+ V-s/es/ies（have → has）｜其餘主詞 + 原形 V",
                  svgCaption: "現在簡單式第三人稱單數動詞變化規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在簡單式第三人稱單數動詞變化規則圖">
  <defs>
    <marker id="jhe7-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">現在簡單式：第三人稱單數動詞變化</text>
  <rect x="20" y="44" width="212" height="66" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1. 一般直接 +s（含母音+y）</text>
  <text x="126" y="84" text-anchor="middle" font-size="10.5" fill="#1e3a8a">walk → walks / play → plays</text>
  <text x="126" y="100" text-anchor="middle" font-size="9.5" fill="#475569">enjoy → enjoys（o+y 直接加 s）</text>
  <rect x="248" y="44" width="212" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. o / s / x / ch / sh + es</text>
  <text x="354" y="84" text-anchor="middle" font-size="10.5" fill="#78350f">go → goes / do → does</text>
  <text x="354" y="100" text-anchor="middle" font-size="9.5" fill="#78350f">watch → watches / wash → washes</text>
  <rect x="20" y="122" width="212" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. 子音 + y：去 y + ies</text>
  <text x="126" y="162" text-anchor="middle" font-size="10.5" fill="#14532d">study → studies / fly → flies</text>
  <text x="126" y="178" text-anchor="middle" font-size="9.5" fill="#15803d">try → tries / carry → carries</text>
  <rect x="248" y="122" width="212" height="66" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="354" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">4. 必背不規則變化</text>
  <text x="354" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">have → has</text>
  <text x="354" y="178" text-anchor="middle" font-size="9.5" fill="#7f1d1d">例：She has two younger brothers.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">口訣：三單肯定才加 s/es；一旦出現 does / doesn't / can，動詞秒變原形！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#047857">對：Does he have a bike? ｜ 錯：Does he has a bike?</text>
  </g>
</svg>`
                },
                {
                  heading: "助動詞 do / does 否定句、疑問句與簡答還原法則",
                  content:
                    "含有一般動詞的現在簡單式句子，變否定句或疑問句時「不可直接搬動詞或加 not」，必須請出助動詞 do（配 I / you / we / they / 複數）或 does（配 he / she / it / 單數）。最重要的鐵律是「助動詞是照妖鏡，後面一般動詞一律打回原形」！例如：She likes jazz. → 否定：She doesn't like jazz. → 疑問：Does she like jazz? → 簡答：Yes, she does. / No, she doesn't.。",
                  formula: "否定：S + don't / doesn't + 原形V｜疑問：Do / Does + S + 原形V?",
                  svgCaption: "助動詞 do / does 句型轉換與原形還原圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="助動詞do與does句型轉換與原形還原圖解">
  <defs>
    <marker id="jhe7-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">助動詞 do / does 轉換：動詞必還原！</text>
  <rect x="24" y="44" width="432" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">肯定句：Tom plays basketball after school.</text>
  <line x1="140" y1="84" x2="126" y2="108" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhe7-u4-m2)"/>
  <line x1="340" y1="84" x2="354" y2="108" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhe7-u4-m2)"/>
  <rect x="20" y="112" width="212" height="76" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="133" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">否定句（doesn't + 原形）</text>
  <text x="126" y="154" text-anchor="middle" font-size="10.5" fill="#7f1d1d">Tom doesn't play</text>
  <text x="126" y="172" text-anchor="middle" font-size="10.5" fill="#7f1d1d">basketball after school.</text>
  <rect x="248" y="112" width="212" height="76" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="133" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">疑問句（Does + S + 原形）</text>
  <text x="354" y="154" text-anchor="middle" font-size="10.5" fill="#14532d">Does Tom play basketball?</text>
  <text x="354" y="172" text-anchor="middle" font-size="10" fill="#15803d">Yes, he does. / No, he doesn't.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">雙重 do 題陷阱：What does she do on Sundays?（前 does 是助動詞，後 do 是「做」）</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#78350f">絕不混用 Be 與 do：錯 Are you like music? ｜ 對 Do you like music?</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練情態助動詞 can（能力／請求／許可）的句構，以及「一般動詞 vs. Be 動詞」問答判別與社團海報閱讀。",
              quickCheck: "請判斷何句正確：(A) She cans swim fast. (B) Does he can speak Japanese? (C) Can your sister play the drums?",
              keyPoints: [
                {
                  heading: "情態助動詞 can（能力、請求與許可）四大鐵律",
                  content:
                    "情態助動詞 can（能夠／可以）用法極為規律，具備四大鐵律：1. 不隨主詞人稱變化（絕無 cans！He can cook.）；2. 後面一律接「原形動詞」（She can draw well.，禁加 to 或 -ing）；3. 否定直接在 can 後加 not（cannot 連寫或縮寫 can't），絕不借用 don't/doesn't；4. 疑問句直接把 Can 移到句首（Can you help me?），簡答用 Yes, I can. / No, I can't.。",
                  formula: "S + can / can't + 原形V（無人稱變化、不接 to、不與 do/does 並用）",
                  svgCaption: "情態助動詞 can 句型變化與禁區圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="情態助動詞can句型變化與禁區圖解">
  <defs>
    <marker id="jhe7-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">情態助動詞 can 四大鐵律</text>
  <rect x="20" y="44" width="102" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="71" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">任何主詞</text>
  <text x="71" y="88" text-anchor="middle" font-size="10" fill="#1e3a8a">I / He / They</text>
  <line x1="122" y1="75" x2="148" y2="75" stroke="#16a34a" stroke-width="1.6" marker-end="url(#jhe7-u4-m3)"/>
  <rect x="152" y="44" width="128" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="216" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">can / can't</text>
  <text x="216" y="88" text-anchor="middle" font-size="10" fill="#14532d">永不加 s（無 cans）</text>
  <line x1="280" y1="75" x2="306" y2="75" stroke="#16a34a" stroke-width="1.6" marker-end="url(#jhe7-u4-m3)"/>
  <rect x="310" y="44" width="150" height="62" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="385" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">原形動詞 (V)</text>
  <text x="385" y="88" text-anchor="middle" font-size="10" fill="#78350f">speak / swim / be</text>
  <rect x="20" y="122" width="212" height="66" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="126" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">三大語意功能</text>
  <text x="126" y="162" text-anchor="middle" font-size="10" fill="#334155">1. 能力：She can speak French.</text>
  <text x="126" y="179" text-anchor="middle" font-size="10" fill="#334155">2. 許可／請求：Can I sit here?</text>
  <rect x="248" y="122" width="212" height="66" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="354" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">三大常考地雷（全部錯誤）</text>
  <text x="354" y="162" text-anchor="middle" font-size="10" fill="#7f1d1d">✗ He cans swim. / He can to swim.</text>
  <text x="354" y="179" text-anchor="middle" font-size="10" fill="#7f1d1d">✗ Do you can play chess?</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">拼寫細節：否定全寫為 cannot（連寫為一字），口語縮寫為 can't</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#0c4a6e">句型對照：Can you be here at 8:00?（can 後可接原形 be）</text>
  </g>
</svg>`
                },
                {
                  heading: "現在簡單式 vs. 現在進行式：語境對比與社團閱讀技巧",
                  content:
                    "會考語法題常把現在簡單式（習慣／常態）與現在進行式（此刻動作）放在同一組對話裡對照！例如：\"Usually Ben walks to school, but today he is taking the MRT because it is raining.\" 閱讀社團招募海報（Club Recruitment Poster）時，可運用「4W1H 掃讀法」：快速定位社團活動內容（What）、對象資格（Who）、時間地點（When / Where）與報名方式（How），特別留意表能力的 can 與條件限制（only for / no experience needed）。",
                  formula: "常態習慣（every day / usually）→ 現在簡單式｜此刻／暫時例外（now / today）→ 現在進行式",
                  svgCaption: "現在簡單式與現在進行式語境切換對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在簡單式與現在進行式語境切換對照圖">
  <defs>
    <marker id="jhe7-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">現在簡單式（常態）vs. 現在進行式（此刻）</text>
  <rect x="20" y="44" width="212" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">現在簡單式 (V / V-s)</text>
  <text x="32" y="90" font-size="10.5" fill="#1e3a8a">• 反覆習慣與課表</text>
  <text x="32" y="112" font-size="10.5" fill="#1e3a8a">• 科學事實與自然真理</text>
  <text x="32" y="134" font-size="10" fill="#334155">信號：every day, on Mondays,</text>
  <text x="32" y="150" font-size="10" fill="#334155">usually, always, every week</text>
  <text x="32" y="174" font-size="10" font-weight="700" fill="#1d4ed8">He reads before bed.</text>
  <rect x="248" y="44" width="212" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">現在進行式 (be + V-ing)</text>
  <text x="260" y="90" font-size="10.5" fill="#14532d">• 說話當下正在進行</text>
  <text x="260" y="112" font-size="10.5" fill="#14532d">• 暫時性的例外行為</text>
  <text x="260" y="134" font-size="10" fill="#334155">信號：now, right now,</text>
  <text x="260" y="150" font-size="10" fill="#334155">Look!, Listen!, at the moment</text>
  <text x="260" y="174" font-size="10" font-weight="700" fill="#166534">He is reading right now.</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">解題金律：先抓時間副詞，再看 but 是否切換「平時 vs. 今天此刻」</text>
    <text x="240" y="237" text-anchor="middle" font-size="10" fill="#047857">She usually drinks tea, but she is drinking hot cocoa tonight.</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中「歷史現在式（劇情／書評敘述）」與「條件／時間副詞子句以現在簡單式代替未來式」。",
              quickCheck: "[超綱延伸] 請填空：\"If it ______ (rain) tomorrow morning, we will move the club fair indoors.\"",
              keyPoints: [
                {
                  heading: "[超綱延伸] 歷史現在式（Historical Present）與時刻表未來義",
                  content:
                    "閱讀英文電影簡介、小說故事摘要或新聞標題時，你會發現即使故事發生在過去，作者仍全程使用「現在簡單式」（例如：\"In this novel, a young sailor crosses the ocean and discovers a hidden island.\"），這稱為「歷史現在式（Historical Present）」，目的在於讓讀者有身歷其境的臨場感。此外，火車、航班、課程或展覽等「公開固定時刻表」，即使指明明天或下週，英文也慣用現在簡單式（The train leaves at 6:30 tomorrow.）。",
                  formula: "[超綱延伸] 劇情簡介／書評／新聞標題／公開時刻表 → 統一使用現在簡單式",
                  svgCaption: "現在簡單式進階用法：歷史現在式與時刻表未來義",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="現在簡單式進階用法歷史現在式與時刻表未來義">
  <defs>
    <marker id="jhe7-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 現在簡單式的兩大高中進階語境</text>
  <rect x="20" y="46" width="212" height="138" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="126" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">1. 歷史現在式 (劇情／書評)</text>
  <text x="32" y="92" font-size="10.5" fill="#4c1d95">• 電影、小說、漫畫摘要</text>
  <text x="32" y="114" font-size="10.5" fill="#4c1d95">• 營造生動畫面與臨場感</text>
  <text x="32" y="140" font-size="10" fill="#334155">In the movie, a shy robot</text>
  <text x="32" y="156" font-size="10" fill="#334155">finds a plant and saves Earth.</text>
  <rect x="248" y="46" width="212" height="138" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. 公開時刻表 (表未來)</text>
  <text x="260" y="92" font-size="10.5" fill="#78350f">• 火車、班機、電影場次</text>
  <text x="260" y="114" font-size="10.5" fill="#78350f">• 課表、展覽開幕時間</text>
  <text x="260" y="140" font-size="10" fill="#334155">Our flight departs at 8:00</text>
  <text x="260" y="156" font-size="10" fill="#334155">tomorrow morning.</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">會考 A++ 閱讀觀察：寫讀書心得或影評時，描述劇情主線請用現在簡單式！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#0c4a6e">即使有 tomorrow，火車班次仍常寫 The train leaves at 9:00 tomorrow.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 條件與時間副詞子句「以現在簡單式代未來式」",
                  content:
                    "會考壓軸與高中高一最核心的時態鐵律之一，就是「主將從現」：在由 if（如果）、when（當……時）、before、after、as soon as 引導的條件或時間副詞子句中，即使整件事發生在未來（如 tomorrow / next week），副詞子句的動詞「絕對不可用 will」，必須改用現在簡單式（並注意三單變化）！例：\"If it rains tomorrow, we will stay home.\"（不可寫 If it will rain...）。",
                  formula: "[超綱延伸] If / When / Before + S + 現在簡單式, S + will + 原形V（主將從現）",
                  svgCaption: "條件與時間副詞子句「主將從現」時態對齊圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="條件與時間副詞子句主將從現時態對齊圖">
  <defs>
    <marker id="jhe7-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 副詞子句鐵律：主將從現</text>
  <rect x="20" y="48" width="206" height="84" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="123" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">從屬副詞子句（現在式）</text>
  <text x="123" y="90" text-anchor="middle" font-size="10.5" fill="#14532d">If / When / Before / After</text>
  <text x="123" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">If Mia finishes early,</text>
  <line x1="226" y1="90" x2="250" y2="90" stroke="#16a34a" stroke-width="1.8" marker-end="url(#jhe7-u4-m6)"/>
  <rect x="254" y="48" width="206" height="84" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="357" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">主要子句（未來式／祈使）</text>
  <text x="357" y="90" text-anchor="middle" font-size="10.5" fill="#1e3a8a">will / can / 祈使句</text>
  <text x="357" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">she will join our club.</text>
  <rect x="20" y="146" width="440" height="40" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="164" text-anchor="middle" font-size="10.5" fill="#0f172a">時間子句例：Call me when the bus arrives tomorrow.</text>
  <text x="240" y="180" text-anchor="middle" font-size="10" fill="#dc2626">絕不可寫：when the bus will arrive tomorrow</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">雙重檢查：改成現在簡單式後，別忘了檢查三單 -s / -es！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#7f1d1d">If it rains...（不可寫 If it rain...）｜When he comes...（不可寫 When he come...）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "Be 動詞（am/is/are）vs. 助動詞（do/does）混用陷阱",
              subtitle: "句中有「一般動詞原形」用 do/does；句中只有形容詞／名詞／V-ing 才用 Be",
              headers: ["句子核心成分", "疑問／否定助字", "正誤對照"],
              rows: [
                ["一般動詞（like / play / study）", "do / does", "對：Does he like jazz? ｜ 錯：Is he like jazz?"],
                ["形容詞（busy / tired / hungry）", "am / is / are", "對：Are you busy? ｜ 錯：Do you busy?"],
                ["現在分詞（V-ing）", "am / is / are", "對：Is she cooking? ｜ 錯：Does she cooking?"],
                ["情態助動詞（can）", "can 直接移動", "對：Can he swim? ｜ 錯：Does he can swim?"]
              ],
              tip: "看到疑問句開頭空格，立刻往後找主要詞性：後面是「原形一般動詞」選 Do/Does；後面是「形容詞、介系詞片語或 V-ing」選 Am/Is/Are！"
            },
            {
              title: "have 的三單變化與助動詞還原陷阱",
              subtitle: "has 遇到 doesn't / Does / can 時必須還原成 have！",
              headers: ["句型", "正確寫法", "常見錯誤"],
              rows: [
                ["三單肯定句", "My brother has a guitar.", "My brother have a guitar."],
                ["三單否定句", "My brother doesn't have a guitar.", "My brother doesn't has a guitar."],
                ["三單疑問句", "Does your brother have a guitar?", "Does your brother has a guitar?"],
                ["can 句型", "She can have lunch with us.", "She can has lunch with us."]
              ],
              tip: "記住：has 是 have 的三單變化形，只要前面出現任何助動詞（does, doesn't, can, will），has 一律變回原形 have！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "A: ______ your sister have any pets at home?\nB: No, she ______. She is afraid of dogs.",
              options: [
                { label: "A", text: "Is; isn't" },
                { label: "B", text: "Do; don't" },
                { label: "C", text: "Does; doesn't" },
                { label: "D", text: "Can; can't" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識主要動詞：句中有一般動詞原形 have（擁有），疑問句須用助動詞 do / does，排除 Be 動詞。",
                  "主詞 your sister 為第三人稱單數，故問句用 Does，否定簡答用 doesn't。"
                ],
                conceptBasis: "現在簡單式第三人稱單數助動詞 Does 與原形動詞 have 搭配。",
                optionAnalysis: {
                  A: "錯誤：Be 動詞不可與一般動詞原形 have 並用。",
                  B: "錯誤：your sister 為第三人稱單數，不可用 Do / don't。",
                  C: "正確：Does 配三單主詞與原形 have，簡答對應 No, she doesn't。",
                  D: "錯誤：本句詢問事實（是否有養寵物），非詢問能力。"
                }
              }
            },
            {
              id: "jh7-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "My uncle is a great chef. He ______ delicious beef noodles, and he can also ______ French bread.",
              options: [
                { label: "A", text: "make; bakes" },
                { label: "B", text: "makes; bake" },
                { label: "C", text: "makes; bakes" },
                { label: "D", text: "make; to bake" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "第一格：主詞 He 為三單，描述經常性事實，動詞須加 s → makes。",
                  "第二格：前面有情態助動詞 can，後面必須接原形動詞 → bake。"
                ],
                conceptBasis: "三單動詞加 -s 與情態助動詞 can 後接原形動詞之雙重檢核。",
                optionAnalysis: {
                  A: "錯誤：前後兩格變化完全顛倒。",
                  B: "正確：第一格三單 makes，第二格 can 後接原形 bake。",
                  C: "錯誤：can 後面不可接加 s 的 bakes。",
                  D: "錯誤：第一格漏加 s，且 can 後不可加不定詞 to。"
                }
              }
            },
            {
              id: "jh7-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考海報閱讀",
              passage: {
                title: "Join Our School Clubs This Semester!",
                meta: "Original Club Poster | ~185 words",
                blocks: [
                  {
                    label: "Poster",
                    body: "Are you looking for a fun way to spend your afternoons? Come and join one of our new clubs at Starlight Junior High!\n1. Robotics Club: Do you like building things and solving puzzles? In this club, students design small solar cars and learn basic coding. You don't need any experience—our senior members teach you step by step! We meet every Tuesday from 4:00 to 5:30 p.m. in Lab 302.\n2. Acoustic Guitar Club: Can you play the guitar, or do you want to learn from zero? Bring your own guitar (or borrow one from the music office) and practice popular songs with friendly classmates. Meetings are on Thursdays at 4:15 p.m. in the Music Hall.\n3. Street Sketching Club: Love art and fresh air? Every Friday afternoon, our club walks around the neighborhood and draws old houses, trees, and cafés. Just bring a sketchbook and two pencils. Sign up at the Student Activity Office before 5:00 p.m. this Wednesday!"
                  }
                ]
              },
              stem: "Eric has a math class every Tuesday afternoon, and he does not have his own musical instrument. Which club can he still join?",
              options: [
                { label: "A", text: "Only the Robotics Club" },
                { label: "B", text: "Only the Street Sketching Club" },
                { label: "C", text: "Either the Acoustic Guitar Club or the Street Sketching Club" },
                { label: "D", text: "None of the three clubs" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "條件一：週二下午有數學課 → 排除 Robotics Club（every Tuesday）。",
                  "條件二：沒有自己的樂器 → 檢查 Acoustic Guitar Club，原文寫 or borrow one from the music office（可向音樂辦公室借吉他），故可以參加！",
                  "檢查 Street Sketching Club：週五下午，只需素描本與鉛筆，也可以參加。"
                ],
                conceptBasis: "社團招募海報多條件篩選與括號細節掃讀。",
                optionAnalysis: {
                  A: "錯誤：機器人社在週二下午，與 Eric 數學課衝堂。",
                  B: "錯誤：漏看了吉他社可向音樂辦公室借吉他的說明。",
                  C: "正確：吉他社（週四且可借琴）與街頭速寫社（週五）皆符合條件。",
                  D: "錯誤：有兩個社團皆符合他的時間與裝備條件。"
                }
              }
            },
            {
              id: "jh7-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考海報閱讀",
              passage: {
                title: "Join Our School Clubs This Semester!",
                meta: "Original Club Poster | ~185 words",
                blocks: [
                  {
                    label: "Poster",
                    body: "Are you looking for a fun way to spend your afternoons? Come and join one of our new clubs at Starlight Junior High!\n1. Robotics Club: Do you like building things and solving puzzles? In this club, students design small solar cars and learn basic coding. You don't need any experience—our senior members teach you step by step! We meet every Tuesday from 4:00 to 5:30 p.m. in Lab 302.\n2. Acoustic Guitar Club: Can you play the guitar, or do you want to learn from zero? Bring your own guitar (or borrow one from the music office) and practice popular songs with friendly classmates. Meetings are on Thursdays at 4:15 p.m. in the Music Hall.\n3. Street Sketching Club: Love art and fresh air? Every Friday afternoon, our club walks around the neighborhood and draws old houses, trees, and cafés. Just bring a sketchbook and two pencils. Sign up at the Student Activity Office before 5:00 p.m. this Wednesday!"
                  }
                ]
              },
              stem: "What do the Robotics Club and the Acoustic Guitar Club have in common?",
              options: [
                { label: "A", text: "Both clubs meet in Lab 302." },
                { label: "B", text: "Both clubs welcome complete beginners." },
                { label: "C", text: "Both clubs ask members to walk around the neighborhood." },
                { label: "D", text: "Both clubs meet on Friday afternoons." }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "比對機器人社：You don't need any experience（不需任何經驗）。",
                  "比對吉他社：or do you want to learn from zero?（想從零開始學嗎？）。兩者皆歡迎完全新手。"
                ],
                conceptBasis: "跨段落訊息歸納與同義換句（don't need any experience / learn from zero = welcome beginners）。",
                optionAnalysis: {
                  A: "錯誤：吉他社在 Music Hall，非 Lab 302。",
                  B: "正確：兩社團皆明確歡迎零經驗新手加入。",
                  C: "錯誤：走訪社區寫生僅為街頭速寫社活動。",
                  D: "錯誤：週五下午僅為街頭速寫社，前兩者分別在週二與週四。"
                }
              }
            },
            {
              id: "jh7-2-u1-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Book Review: The Paper Lantern Keeper",
                meta: "Original Book Review | ~185 words",
                blocks: [
                  {
                    label: "Review",
                    body: "If you enjoy gentle adventure stories, The Paper Lantern Keeper is a wonderful choice for your weekend reading list. Set in an old harbor town, the story follows a twelve-year-old girl named Mei who helps her grandfather repair handmade paper lanterns. Every night, Mei lights a small blue lantern and hangs it outside their shop to guide fishermen home through the fog. One autumn evening, a mysterious traveler arrives and leaves behind an empty map with only three symbols. Mei decides to solve the puzzle before the winter festival begins. Along the way, she meets a clever stray cat and learns how her grandfather once saved the town's lighthouse. Although the novel uses simple vocabulary, it teaches readers the value of patience and kindness. If our school library orders more copies next month, students will not have to wait so long to borrow it. Our Reading Club's discussion on this book starts at 3:30 p.m. next Friday—don't miss it!"
                  }
                ]
              },
              stem: "[超綱延伸] Why does the book reviewer write \"Mei lights a small blue lantern,\" \"a mysterious traveler arrives,\" and \"Mei decides to solve the puzzle\" in the simple present tense?",
              options: [
                { label: "A", text: "Because book and movie summaries conventionally use the historical present tense to make the plot vivid." },
                { label: "B", text: "Because Mei is a real student studying at the reviewer's junior high school right now." },
                { label: "C", text: "Because English novels can never be described using past tense verbs." },
                { label: "D", text: "Because the verbs \"light,\" \"arrive,\" and \"decide\" do not have past tense forms." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識文本體裁：Book Review（書評／故事劇情簡介）。",
                  "連結進階文法：敘述文學、電影或戲劇劇情主線時，英文慣用「歷史現在式（Historical Present）」增添臨場感。"
                ],
                conceptBasis: "[超綱延伸] 歷史現在式（Historical Present）在書評與劇情摘要之應用。",
                optionAnalysis: {
                  A: "正確：書評與影評習慣以歷史現在式描寫情節，讓故事顯得生動鮮活。",
                  B: "錯誤：文中明確說這是小說（the novel / Set in an old harbor town）。",
                  C: "錯誤：說法過度絕對，只是書評慣例以現在簡單式為主。",
                  D: "錯誤：三者皆有過去式（lit/lighted, arrived, decided）。"
                }
              }
            },
            {
              id: "jh7-2-u1-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Book Review: The Paper Lantern Keeper",
                meta: "Original Book Review | ~185 words",
                blocks: [
                  {
                    label: "Review",
                    body: "If you enjoy gentle adventure stories, The Paper Lantern Keeper is a wonderful choice for your weekend reading list. Set in an old harbor town, the story follows a twelve-year-old girl named Mei who helps her grandfather repair handmade paper lanterns. Every night, Mei lights a small blue lantern and hangs it outside their shop to guide fishermen home through the fog. One autumn evening, a mysterious traveler arrives and leaves behind an empty map with only three symbols. Mei decides to solve the puzzle before the winter festival begins. Along the way, she meets a clever stray cat and learns how her grandfather once saved the town's lighthouse. Although the novel uses simple vocabulary, it teaches readers the value of patience and kindness. If our school library orders more copies next month, students will not have to wait so long to borrow it. Our Reading Club's discussion on this book starts at 3:30 p.m. next Friday—don't miss it!"
                  }
                ]
              },
              stem: "[超綱延伸] Look at the sentence \"If our school library orders more copies next month, students will not have to wait so long to borrow it.\" Which grammar rule explains why \"orders\" is used instead of \"will order\"?",
              options: [
                { label: "A", text: "In a conditional \"if\" clause referring to the future, simple present tense replaces future tense." },
                { label: "B", text: "Because \"next month\" always requires the past tense." },
                { label: "C", text: "Because \"library\" is a plural noun that cannot take \"will.\"" },
                { label: "D", text: "Because \"order\" is a stative verb that cannot be used in the future." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識條件副詞子句：If our school library orders more copies next month（副詞子句）+ students will not have to wait...（主要子句）。",
                  "套用「主將從現」鐵律：表未來條件的 if 子句須以現在簡單式代替未來式。"
                ],
                conceptBasis: "[超綱延伸] 條件副詞子句「主將從現」（以現在簡單式代未來式）。",
                optionAnalysis: {
                  A: "正確：精準說明條件副詞子句指涉未來時，須以現在簡單式（orders）取代 will order。",
                  B: "錯誤：next month 為未來時間副詞，非過去式。",
                  C: "錯誤：library 為單數名詞，且任何主詞在主要子句皆可接 will。",
                  D: "錯誤：order 為動作動詞，此處不用 will 純屬條件副詞子句語法規則。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 5: jh7-2-u2 (Ch5) ==================== */
        {
          id: "jh7-2-u2",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch5",
          title: "頻率副詞與 How many / How much 數量疑問",
          subtitle: "always ~ never 句中位置與簡答、How often 頻率問答、可數不可數數量與購物單閱讀",
          examTags: ["頻率副詞位置", "How often頻率問答", "How many可數複數", "How much不可數與價格", "量詞單位搭配", "購物清單閱讀"],
          summary:
            "本單元聚焦「頻率」與「數量」兩大生活高頻溝通主題：熟練 always / usually / often / sometimes / seldom / never 的頻率光譜、句中「Be 助之後、一般之前」與簡答必放前的規則，並徹底區分 How many（可數複數）與 How much（不可數名詞／問價格）及容器量詞（a bottle of / two slices of）；進階層則銜接高中「否定頻率副詞句首倒裝」與「可數／不可數一詞兩義」。",
          seniorBridge: {
            title: "銜接高中：否定頻率副詞倒裝（Never / Seldom...）與雙性名詞語意轉換",
            desc: "七下掌握頻率副詞與數量詞後，高中部將深化 Never / Seldom / Rarely 置於句首之「部分倒裝句構」，以及 paper / experience / room / chicken 隨可數與不可數產生的語意轉換。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握六大頻率副詞（always → never）的比例光譜、句中黃金位置與 How often 問答。",
              quickCheck: "請依提示改寫並加上 never：\"He is late for school.\" 與 \"He drinks coffee.\"",
              keyPoints: [
                {
                  heading: "頻率副詞光譜與「Be 助之後、一般之前」黃金位置",
                  content:
                    "頻率副詞用來描述動作發生的頻繁程度，由高到低依序為：always (100%) → usually (80%) → often (60%) → sometimes (40%) → seldom (15%) → never (0%)。句中位置牢記八字口訣：「Be 動／助動詞之後，一般動詞之前」！例如：She is always polite.（Be 後）、He can never swim fast.（助後）、They usually walk to school.（一般前）。特別注意：在「簡答句」中，為了避免 Be 動詞或助動詞結尾過於孤立，頻率副詞必須反過來放在 Be／助動詞「之前」（Yes, he always is. / Yes, she often does.）！",
                  formula: "正常句：Be / 助 + 頻率副詞｜頻率副詞 + 一般V｜簡答句：頻率副詞 + Be / 助",
                  svgCaption: "頻率副詞比例光譜與句中／簡答位置圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="頻率副詞比例光譜與句中簡答位置圖解">
  <defs>
    <marker id="jhe7-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">頻率副詞光譜與黃金位置口訣</text>
  <rect x="20" y="42" width="70" height="44" rx="6" fill="#16a34a"/>
  <text x="55" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">always</text>
  <text x="55" y="77" text-anchor="middle" font-size="9.5" fill="#dcfce7">100%</text>
  <rect x="94" y="42" width="70" height="44" rx="6" fill="#22c55e"/>
  <text x="129" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">usually</text>
  <text x="129" y="77" text-anchor="middle" font-size="9.5" fill="#dcfce7">~80%</text>
  <rect x="168" y="42" width="70" height="44" rx="6" fill="#3b82f6"/>
  <text x="203" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">often</text>
  <text x="203" y="77" text-anchor="middle" font-size="9.5" fill="#dbeafe">~60%</text>
  <rect x="242" y="42" width="74" height="44" rx="6" fill="#f59e0b"/>
  <text x="279" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">sometimes</text>
  <text x="279" y="77" text-anchor="middle" font-size="9.5" fill="#fef3c7">~40%</text>
  <rect x="320" y="42" width="68" height="44" rx="6" fill="#f97316"/>
  <text x="354" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">seldom</text>
  <text x="354" y="77" text-anchor="middle" font-size="9.5" fill="#ffedd5">~15%</text>
  <rect x="392" y="42" width="68" height="44" rx="6" fill="#ef4444"/>
  <text x="426" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">never</text>
  <text x="426" y="77" text-anchor="middle" font-size="9.5" fill="#fee2e2">0%</text>
  <rect x="20" y="102" width="212" height="84" rx="8" fill="#ffffff" stroke="#0284c7"/>
  <text x="126" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">正常直述句位置</text>
  <text x="126" y="143" text-anchor="middle" font-size="10.5" fill="#1e293b">Be / 助之後：She is never late.</text>
  <text x="126" y="162" text-anchor="middle" font-size="10.5" fill="#1e293b">一般之前：He often reads.</text>
  <text x="126" y="179" text-anchor="middle" font-size="9.5" fill="#dc2626">seldom / never 本身含否定義！</text>
  <rect x="248" y="102" width="212" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">簡答句特例（移到前面！）</text>
  <text x="354" y="143" text-anchor="middle" font-size="10.5" fill="#78350f">A: Is Tom always kind?</text>
  <text x="354" y="162" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">B: Yes, he always is.</text>
  <text x="354" y="179" text-anchor="middle" font-size="9.5" fill="#dc2626">錯：Yes, he is always.</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">How often 問答：once a week（一週一次）／twice a month（一月兩次）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#047857">三次以上用「數字 + times」（three times a day），放於句尾</text>
  </g>
</svg>`
                },
                {
                  heading: "How many vs. How much 數量疑問與問價格",
                  content:
                    "詢問「有多少」時，先判斷名詞的可數性：1. How many 後面必接「複數可數名詞」（How many apples do you want? / How many students are there?）；2. How much 後面必接「不可數名詞」（How much water do we need? / How much homework does Leo have?）。此外，How much 還可直接用來詢問「商品價格」（How much is the notebook? = How much does the notebook cost?），單數物品用 is / does，複數物品用 are / do。",
                  formula: "How many + 複數可數N｜How much + 不可數N｜How much is/are + 物品（問價錢）",
                  svgCaption: "How many 與 How much 雙軌判定與問價圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="How many與How much雙軌判定與問價圖解">
  <defs>
    <marker id="jhe7-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">How many vs. How much 精準分流圖</text>
  <rect x="20" y="44" width="212" height="140" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">How many（多少個）</text>
  <text x="126" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">必接「複數可數名詞」</text>
  <text x="32" y="112" font-size="10.5" fill="#334155">• How many eggs do we need?</text>
  <text x="32" y="134" font-size="10.5" fill="#334155">• How many bottles of milk</text>
  <text x="42" y="150" font-size="10.5" fill="#334155">are there in the fridge?</text>
  <text x="126" y="174" text-anchor="middle" font-size="9.5" fill="#1d4ed8">（量詞 bottles 可數 → 用 many）</text>
  <rect x="248" y="44" width="212" height="140" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">How much（多少量／多少錢）</text>
  <text x="354" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">1. 接「不可數名詞」</text>
  <text x="260" y="110" font-size="10.5" fill="#334155">• How much sugar do you want?</text>
  <text x="354" y="134" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">2. 詢問價格（單 is / 複 are）</text>
  <text x="260" y="156" font-size="10.5" fill="#334155">• How much is this jacket?</text>
  <text x="260" y="174" font-size="10.5" fill="#334155">• How much are those shoes?</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">會考秒殺陷阱：How many bottles of water... vs. How much water...</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#7f1d1d">前面出現可數容器（bottles / cups / bags）時，疑問詞立刻改用 How many！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練容器量詞單位（a glass of / two loaves of / a box of）的單複數變化，以及 some / any / a lot of 搭配規則。",
              quickCheck: "請改錯：\"There is two cups of coffees and three piece of breads on the table.\"",
              keyPoints: [
                {
                  heading: "不可數名詞的「容器／計量單位」單複數法則",
                  content:
                    "不可數名詞無法直接計數，必須透過「數字 + 容器／計量名詞 + of + 不可數名詞」來表達明確數量！計數規則極為清楚：單複數變化「只加在容器量詞上」，後面的不可數名詞永遠維持單數無 -s！例如：a glass of juice → two glasses of juice；a piece of cake → three pieces of cake；a loaf of bread → two loaves of bread。當此片語作主詞時，動詞單複數取決於「量詞」的單複數（Two bottles of milk are on the desk.）。",
                  formula: "數字(≥2) + 量詞複數 (cups/bags/pieces/loaves) + of + 不可數N（無-s）+ 複數動詞",
                  svgCaption: "容器量詞與不可數名詞單複數變化規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="容器量詞與不可數名詞單複數變化規則圖">
  <defs>
    <marker id="jhe7-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">不可數名詞計數公式：只變量詞，不變本體！</text>
  <rect x="24" y="46" width="84" height="50" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="66" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">two / three</text>
  <line x1="108" y1="71" x2="130" y2="71" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jhe7-u5-m3)"/>
  <rect x="134" y="46" width="136" height="50" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="202" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">量詞改複數 (+s/es)</text>
  <text x="202" y="85" text-anchor="middle" font-size="10" fill="#14532d">cups / glasses / boxes</text>
  <line x1="270" y1="71" x2="292" y2="71" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jhe7-u5-m3)"/>
  <rect x="296" y="46" width="160" height="50" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="376" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">of + 不可數名詞</text>
  <text x="376" y="85" text-anchor="middle" font-size="10" fill="#78350f">tea / milk / bread (不加s)</text>
  <rect x="24" y="114" width="432" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">會考必背六大生活量詞搭配</text>
  <text x="38" y="156" font-size="10.5" fill="#334155">• a cup of hot tea/coffee（熱飲）</text>
  <text x="252" y="156" font-size="10.5" fill="#334155">• a glass of juice/milk（冷飲）</text>
  <text x="38" y="176" font-size="10.5" fill="#334155">• a bowl of rice/soup（碗裝）</text>
  <text x="252" y="176" font-size="10.5" fill="#334155">• a slice of pizza / a bag of flour</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">動詞一致看量詞：There is a bottle of water. vs. There are two bottles of water.</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#0c4a6e">特例：a pair of jeans / glasses（一件牛仔褲／一副眼鏡）作主詞時，動詞用單數 is！</text>
  </g>
</svg>`
                },
                {
                  heading: "數量修飾語（many / much / a lot of / some / any / a few / a little）",
                  content:
                    "表達不確定的數量時，必須嚴格對應名詞性質：many / a few（一些，肯定）/ few（幾乎沒有）只接「複數可數名詞」；much / a little（一點，肯定）/ little（幾乎沒有）只接「不可數名詞」；a lot of / lots of / some / any 則是「萬用型」，可數複數與不可數皆可接！另外，some 多用於肯定句及「客氣邀請／請求」的疑問句（Would you like some tea?），any 多用於否定句與一般疑問句。",
                  formula: "可數複數：many / a few｜不可數：much / a little｜兩者皆可：some / any / a lot of",
                  svgCaption: "數量修飾語可數與不可數分類矩陣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數量修飾語可數與不可數分類矩陣圖">
  <defs>
    <marker id="jhe7-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">數量修飾語三大陣營速查表</text>
  <rect x="20" y="44" width="136" height="140" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="88" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">只接複數可數</text>
  <text x="88" y="92" text-anchor="middle" font-size="11" fill="#1e3a8a">many（許多）</text>
  <text x="88" y="114" text-anchor="middle" font-size="11" fill="#1e3a8a">a few（一些）</text>
  <text x="88" y="136" text-anchor="middle" font-size="11" fill="#1e3a8a">few（幾乎沒有）</text>
  <text x="88" y="164" text-anchor="middle" font-size="9.5" fill="#475569">例：a few apples</text>
  <rect x="172" y="44" width="136" height="140" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">萬用型（皆可）</text>
  <text x="240" y="92" text-anchor="middle" font-size="11" fill="#14532d">a lot of / lots of</text>
  <text x="240" y="114" text-anchor="middle" font-size="11" fill="#14532d">some（肯定/邀請）</text>
  <text x="240" y="136" text-anchor="middle" font-size="11" fill="#14532d">any（否定/疑問）</text>
  <text x="240" y="164" text-anchor="middle" font-size="9.5" fill="#475569">a lot of time / books</text>
  <rect x="324" y="44" width="136" height="140" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">只接不可數</text>
  <text x="392" y="92" text-anchor="middle" font-size="11" fill="#78350f">much（許多）</text>
  <text x="392" y="114" text-anchor="middle" font-size="11" fill="#78350f">a little（一點）</text>
  <text x="392" y="136" text-anchor="middle" font-size="11" fill="#78350f">little（幾乎沒有）</text>
  <text x="392" y="164" text-anchor="middle" font-size="9.5" fill="#475569">例：a little sugar</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">邀請語氣特例：Would you like some juice?（預期對方答應，疑問句仍用 some）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#047857">few / little（無 a）表「幾乎沒有」，帶有否定語氣</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中「否定頻率副詞句首倒裝（Never / Seldom...）」與「可數／不可數一詞兩義」。",
              quickCheck: "[超綱延伸] 請將 \"He never forgets his grandmother's birthday.\" 改寫為 Never 開頭的倒裝強調句。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 否定頻率副詞置於句首的部分倒裝（Never / Seldom）",
                  content:
                    "在高中英文與高階寫作中，為了強烈強調「從不」或「極少」，常把否定頻率副詞 Never、Seldom、Rarely、Hardly 移到句首。此時句子必須發生「部分倒裝」（把 Be 動詞或助動詞 do/does/did/can 提到主詞前面，語序與疑問句完全相同）！例如：\"He seldom eats fast food.\" → \"Seldom does he eat fast food.\"；\"I am never late for practice.\" → \"Never am I late for practice.\"。",
                  formula: "[超綱延伸] Never / Seldom / Rarely + Be / do / does / can + S + 原形V",
                  svgCaption: "否定頻率副詞句首部分倒裝結構拆解圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="否定頻率副詞句首部分倒裝結構拆解圖">
  <defs>
    <marker id="jhe7-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 否定頻率副詞句首倒裝公式</text>
  <rect x="24" y="44" width="432" height="44" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">原句：Mia seldom misses a morning jog.</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#64748b">（seldom 移至句首強調 → 借出助動詞 does 並還原 miss）</text>
  <line x1="240" y1="88" x2="240" y2="112" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jhe7-u5-m5)"/>
  <rect x="20" y="116" width="104" height="64" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="72" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">Seldom</text>
  <text x="72" y="162" text-anchor="middle" font-size="10" fill="#7f1d1d">否定副詞置首</text>
  <rect x="134" y="116" width="96" height="64" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="182" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">does</text>
  <text x="182" y="162" text-anchor="middle" font-size="10" fill="#4c1d95">助動詞提前</text>
  <rect x="240" y="116" width="84" height="64" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="282" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Mia</text>
  <text x="282" y="162" text-anchor="middle" font-size="10" fill="#1e3a8a">主詞 S</text>
  <rect x="334" y="116" width="126" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="397" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">miss a jog.</text>
  <text x="397" y="162" text-anchor="middle" font-size="10" fill="#14532d">原形動詞</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">A++ 辨識秘訣：句首看到 Never / Seldom / Rarely，後面立刻找「助動詞/Be + S」</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#4c1d95">例：Never can we give up our dream. / Never is he rude to guests.</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 雙性名詞：可數 vs. 不可數的語意轉換",
                  content:
                    "高中英文閱讀常出現「同一個名詞在可數與不可數時意思完全不同」的精細考點：1. room 不可數表「空間」（There isn't much room left.），可數表「房間」（three rooms）；2. paper 不可數表「紙張」，可數 a paper 表「報紙／報告／考卷」；3. experience 不可數表「工作經驗」，可數 an experience 表「一次難忘的經歷」；4. chicken / fish 不可數表「雞肉／魚肉食物」，可數表「活生生的雞／魚」。",
                  formula: "[超綱延伸] room(空間→房間)｜paper(紙張→報告/報紙)｜experience(經驗→經歷)",
                  svgCaption: "高頻雙性名詞可數與不可數語意對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高頻雙性名詞可數與不可數語意對照圖">
  <defs>
    <marker id="jhe7-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 同一名詞：不可數 vs. 可數語意轉換</text>
  <rect x="20" y="44" width="110" height="140" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="75" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">單字</text>
  <text x="75" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">room</text>
  <text x="75" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">paper</text>
  <text x="75" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">experience</text>
  <text x="75" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">chicken</text>
  <rect x="138" y="44" width="156" height="140" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="216" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">不可數（物質／抽象）</text>
  <text x="216" y="94" text-anchor="middle" font-size="10.5" fill="#78350f">空間 (much room)</text>
  <text x="216" y="120" text-anchor="middle" font-size="10.5" fill="#78350f">紙張 (some paper)</text>
  <text x="216" y="146" text-anchor="middle" font-size="10.5" fill="#78350f">資歷經驗 (much exp.)</text>
  <text x="216" y="172" text-anchor="middle" font-size="10.5" fill="#78350f">雞肉料理 (some chicken)</text>
  <rect x="302" y="44" width="158" height="140" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="381" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">可數（個體／件數）</text>
  <text x="381" y="94" text-anchor="middle" font-size="10.5" fill="#14532d">房間 (two rooms)</text>
  <text x="381" y="120" text-anchor="middle" font-size="10.5" fill="#14532d">報紙/報告 (a paper)</text>
  <text x="381" y="146" text-anchor="middle" font-size="10.5" fill="#14532d">一次經歷 (an exp.)</text>
  <text x="381" y="172" text-anchor="middle" font-size="10.5" fill="#14532d">活雞 (three chickens)</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">閱讀語意鍵：make room for...（騰出空間，不加 a）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#047857">a wonderful experience（一次美好經歷，可數）vs. teaching experience（教學經驗，不可數）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "How often（頻率）vs. How many times（次數）",
              subtitle: "答句有無「單位時間（a week / a month）」決定疑問詞！",
              headers: ["疑問詞", "詢問焦點", "對應答句範例"],
              rows: [
                ["How often", "多久一次（頻率）", "Twice a week. / Every Sunday. / Seldom."],
                ["How many times", "總共幾次（累計次數）", "Three times. / Only once."],
                ["How much", "不可數名詞數量或價格", "Two cups. / It's NT$150."]
              ],
              tip: "看到答句有 a day / a week / a year 或 always / never，一律選 How often；若答句只有次數（Three times.）沒有時間週期，才選 How many times。"
            },
            {
              title: "seldom / never 不可與 don't / doesn't 雙重否定",
              subtitle: "seldom（幾乎不）與 never（從不）本身即帶有否定意義",
              headers: ["情境", "錯誤寫法（雙重否定）", "正確寫法"],
              rows: [
                ["他從不喝汽水", "He doesn't never drink soda.", "He never drinks soda.（注意三單加 s）"],
                ["她很少熬夜", "She doesn't seldom stay up late.", "She seldom stays up late."],
                ["他幾乎不遲到", "He isn't seldom late.", "He is seldom late."]
              ],
              tip: "使用 never 或 seldom 時，後面動詞照樣是「肯定句形態」，第三人稱單數切記加 -s/-es！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "A: Is Mr. Lin always patient with his students?\nB: Yes, he ______.",
              options: [
                { label: "A", text: "is always" },
                { label: "B", text: "always is" },
                { label: "C", text: "always does" },
                { label: "D", text: "does always" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "問句以 Is 開頭，簡答須以 Be 動詞 is 呼應，排除 does。",
                  "套用頻率副詞簡答特例：簡答句中頻率副詞須置於 Be 動詞之前，故選 always is。"
                ],
                conceptBasis: "頻率副詞在簡答句中須置於 Be 動詞／助動詞之前。",
                optionAnalysis: {
                  A: "錯誤：簡答句不可將頻率副詞放在結尾（Yes, he is always. 為錯句）。",
                  B: "正確：簡答句頻率副詞放在 Be 動詞前，即 Yes, he always is。",
                  C: "錯誤：問句為 Be 動詞 Is，簡答不可換成助動詞 does。",
                  D: "錯誤：助動詞不符且語序錯誤。"
                }
              }
            },
            {
              id: "jh7-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "A: ______ milk do we need to make this strawberry cake?\nB: We need two cups of milk.",
              options: [
                { label: "A", text: "How many" },
                { label: "B", text: "How often" },
                { label: "C", text: "How much" },
                { label: "D", text: "How old" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "判斷名詞屬性：空格後緊接不可數名詞 milk（牛奶），前面並無容器量詞。",
                  "詢問不可數名詞的量須使用 How much。"
                ],
                conceptBasis: "How much + 不可數名詞詢問數量。",
                optionAnalysis: {
                  A: "錯誤：How many 後須接複數可數名詞（如 How many cups of milk）。",
                  B: "錯誤：How often 詢問頻率，不符數量問答。",
                  C: "正確：milk 為不可數名詞，搭配 How much 詢問所需分量。",
                  D: "錯誤：How old 詢問年齡。"
                }
              }
            },
            {
              id: "jh7-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活閱讀",
              passage: {
                title: "Mom's Weekend Shopping List & Budget Note",
                meta: "Original Shopping Note | ~175 words",
                blocks: [
                  {
                    label: "Note from Mom",
                    body: "Hi Kevin, Dad and I are busy at the shop this morning, so please help buy the groceries for Sunday's family picnic! We usually shop at Fresh Mart on Guangfu Road because its fruit is always sweet and affordable. Here is what we need:\n• Two loaves of whole-wheat bread (NT$65 each)\n• Three bottles of unsweetened green tea (NT$30 each)\n• One box of cherry tomatoes (NT$90)\n• Two bags of roasted peanuts (NT$55 each)\nPlease remember: Grandma seldom eats sweet snacks, so do not buy any chocolate cookies. Also, check the fridge before you leave—we already have plenty of butter and a little jam, so you don't need to buy those. I left NT$500 on the kitchen counter for you. If you have any money left, you can buy a cold cup of lemon tea for yourself! Remember to bring our reusable cloth bags so we don't have to pay for plastic bags."
                  }
                ]
              },
              stem: "How much money will Kevin spend on ALL four items on the shopping list?",
              options: [
                { label: "A", text: "NT$240" },
                { label: "B", text: "NT$365" },
                { label: "C", text: "NT$420" },
                { label: "D", text: "NT$490" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項計算金額：全麥麵包 2 條 × 65 = 130 元；無糖綠茶 3 瓶 × 30 = 90 元；小番茄 1 盒 = 90 元；烤花生 2 包 × 55 = 110 元。",
                  "加總：130 + 90 + 90 + 110 = 420 元。"
                ],
                conceptBasis: "購物清單量詞與單價（each）精準計算。",
                optionAnalysis: {
                  A: "錯誤：僅將單價直接相加（65+30+90+55=240），忘記乘上數量。",
                  B: "錯誤：漏算一包花生（少算 55 元）。",
                  C: "正確：130 + 90 + 90 + 110 = NT$420，計算精確。",
                  D: "錯誤：金額高估，與清單單價不符。"
                }
              }
            },
            {
              id: "jh7-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活閱讀",
              passage: {
                title: "Mom's Weekend Shopping List & Budget Note",
                meta: "Original Shopping Note | ~175 words",
                blocks: [
                  {
                    label: "Note from Mom",
                    body: "Hi Kevin, Dad and I are busy at the shop this morning, so please help buy the groceries for Sunday's family picnic! We usually shop at Fresh Mart on Guangfu Road because its fruit is always sweet and affordable. Here is what we need:\n• Two loaves of whole-wheat bread (NT$65 each)\n• Three bottles of unsweetened green tea (NT$30 each)\n• One box of cherry tomatoes (NT$90)\n• Two bags of roasted peanuts (NT$55 each)\nPlease remember: Grandma seldom eats sweet snacks, so do not buy any chocolate cookies. Also, check the fridge before you leave—we already have plenty of butter and a little jam, so you don't need to buy those. I left NT$500 on the kitchen counter for you. If you have any money left, you can buy a cold cup of lemon tea for yourself! Remember to bring our reusable cloth bags so we don't have to pay for plastic bags."
                  }
                ]
              },
              stem: "Why does Mom tell Kevin NOT to buy any butter or jam?",
              options: [
                { label: "A", text: "Because Fresh Mart never sells butter or jam." },
                { label: "B", text: "Because Grandma does not like eating bread." },
                { label: "C", text: "Because they already have enough butter and some jam in the fridge." },
                { label: "D", text: "Because NT$500 is not enough to pay for them." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "掃讀關鍵字 butter and ... jam。",
                  "原文指出：we already have plenty of butter and a little jam, so you don't need to buy those。"
                ],
                conceptBasis: "數量詞（plenty of / a little）細節理解與因果掃讀。",
                optionAnalysis: {
                  A: "錯誤：文中未提及超市不賣奶油或果醬。",
                  B: "錯誤：奶奶只是很少吃甜食點心（如巧克力餅乾），並非不吃麵包。",
                  C: "正確：冰箱裡已經有充足奶油與一點果醬，故不需再買。",
                  D: "錯誤：清單總計 420 元，500 元尚有餘額。"
                }
              }
            },
            {
              id: "jh7-2-u2-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Two Habits: How We Plan Our Study Week",
                meta: "Original Dual Texts | ~195 words",
                blocks: [
                  {
                    label: "Text A (Maya's Routine)",
                    body: "I like keeping a simple paper planner on my desk. Every Sunday evening, I write down my homework and club meetings for the coming week. Seldom do I stay up past 10:30 p.m., because getting enough sleep helps me focus in class. Although my bedroom does not have much room for a big bookcase, I keep only the textbooks I need on my desk. Last month, joining the English speech contest was a wonderful experience for me—it taught me how to speak calmly in front of an audience."
                  },
                  {
                    label: "Text B (Daniel's Routine)",
                    body: "I rarely use paper notebooks to plan my week; instead, I set reminders on my tablet. I exercise four times a week, usually jogging around the track after school. Never does my coach allow us to skip warm-up exercises, even when we are in a hurry. On weekends, I work as a junior volunteer at the local library. I don't have much work experience yet, so I ask the librarians many questions and take notes on a small piece of paper whenever I learn something new."
                  }
                ]
              },
              stem: "[超綱延伸] In Text A and Text B, why are the sentences \"Seldom do I stay up past 10:30 p.m.\" and \"Never does my coach allow us...\" written with \"do/does\" before the subject?",
              options: [
                { label: "A", text: "Because Maya and Daniel are asking polite questions to the reader." },
                { label: "B", text: "Because placing a negative frequency adverb (seldom / never) at the start of a sentence triggers subject-auxiliary inversion for emphasis." },
                { label: "C", text: "Because \"stay up\" and \"allow\" are stative verbs that require inversion." },
                { label: "D", text: "Because every adverb in English must be followed by \"do\" or \"does.\"" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識句首否定頻率副詞：Seldom 與 Never 置於句首強調。",
                  "連結進階倒裝法則：否定副詞置於句首時，須將助動詞 do / does 移至主詞前形成部分倒裝。"
                ],
                conceptBasis: "[超綱延伸] 否定頻率副詞（Never / Seldom）置於句首之部分倒裝結構。",
                optionAnalysis: {
                  A: "錯誤：兩句皆為句點結尾的強調直述句，並非問句。",
                  B: "正確：否定頻率副詞置於句首時觸發部分倒裝以加強語氣。",
                  C: "錯誤：此倒裝由句首否定副詞觸發，與動詞是否為狀態動詞無關。",
                  D: "錯誤：一般副詞如 Usually, Sometimes 放句首並不倒裝。"
                }
              }
            },
            {
              id: "jh7-2-u2-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "Two Habits: How We Plan Our Study Week",
                meta: "Original Dual Texts | ~195 words",
                blocks: [
                  {
                    label: "Text A (Maya's Routine)",
                    body: "I like keeping a simple paper planner on my desk. Every Sunday evening, I write down my homework and club meetings for the coming week. Seldom do I stay up past 10:30 p.m., because getting enough sleep helps me focus in class. Although my bedroom does not have much room for a big bookcase, I keep only the textbooks I need on my desk. Last month, joining the English speech contest was a wonderful experience for me—it taught me how to speak calmly in front of an audience."
                  },
                  {
                    label: "Text B (Daniel's Routine)",
                    body: "I rarely use paper notebooks to plan my week; instead, I set reminders on my tablet. I exercise four times a week, usually jogging around the track after school. Never does my coach allow us to skip warm-up exercises, even when we are in a hurry. On weekends, I work as a junior volunteer at the local library. I don't have much work experience yet, so I ask the librarians many questions and take notes on a small piece of paper whenever I learn something new."
                  }
                ]
              },
              stem: "[超綱延伸] Compare \"a wonderful experience\" in Text A and \"much work experience\" in Text B. What is the difference in how the word \"experience\" is used?",
              options: [
                { label: "A", text: "In Text A it is countable (meaning one specific event), while in Text B it is uncountable (meaning accumulated skill/knowledge)." },
                { label: "B", text: "In Text A it means a bedroom, while in Text B it means a sheet of paper." },
                { label: "C", text: "In both texts it is uncountable, so \"a\" in Text A is a typo." },
                { label: "D", text: "In Text A it is a verb, while in Text B it is an adjective." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視 Text A：joining the English speech contest was a wonderful experience（指「一次」具體演講比賽經歷，可數）。",
                  "檢視 Text B：don't have much work experience（指累積的「工作經驗」，不可數，搭配 much）。"
                ],
                conceptBasis: "[超綱延伸] 雙性名詞 experience 可數（一次經歷）與不可數（累積經驗）語意轉換。",
                optionAnalysis: {
                  A: "正確：精準點出「單次具體經歷（可數）」與「累積經驗資歷（不可數）」之差異。",
                  B: "錯誤：將 room 與 paper 的雙義張冠李戴。",
                  C: "錯誤：a wonderful experience 是完全正確的可數用法，並非筆誤。",
                  D: "錯誤：兩處皆為名詞。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh7-2-u3 (Ch6) ==================== */
        {
          id: "jh7-2-u3",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中英文",
          track: "部定必修",
          code: "Ch6",
          title: "過去簡單式（規則／不規則動詞）與過去時間副詞",
          subtitle: "was / were 過去狀態、規則 -ed 與高頻不規則動詞、助動詞 did 還原與旅遊日記閱讀",
          examTags: ["過去式was/were", "規則動詞-ed變化", "不規則動詞表", "助動詞did還原", "過去時間副詞ago/last", "旅遊日記閱讀"],
          summary:
            "本單元正式開啟英文「過去時態」大門：掌握過去式 Be 動詞（was / were）、規則動詞過去式 -ed 變化、會考高頻不規則動詞（go→went, buy→bought, take→took, read→read 等）及助動詞 did 句型還原法則，搭配 yesterday / last / ...ago 等過去時間副詞判讀旅遊日記；進階層則銜接高中「過去簡單式 vs. 過去進行式（when / while 敘事切換）」與「used to 過去習慣」。",
          seniorBridge: {
            title: "銜接高中：敘事時態切換（when / while 過去進行式）與 used to 過去習慣",
            desc: "七下熟練過去簡單式後，高中部與八年級將進一步結合「背景動作（was/were + V-ing）＋突發事件（過去簡單式）」之敘事層次，以及 used to + 原形V（過去習慣，現在已無）。",
            href: "../../english/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握過去式 Be 動詞（was / were）、過去時間副詞信號（yesterday / last / ago）與規則動詞 -ed 變化。",
              quickCheck: "請改為過去式：\"They are at the night market today.\" → \"They ______ at the night market ______.\"",
              keyPoints: [
                {
                  heading: "過去式 Be 動詞（was / were）與三大過去時間信號",
                  content:
                    "描述「過去某個時間點的狀態、身分或地點」時，Be 動詞改為過去式：am / is → was（配 I / he / she / it / 單數）；are → were（配 you / we / they / 複數）。否定句為 wasn't / weren't；疑問句把 Was / Were 移至句首。會考必抓三大過去時間信號：1. yesterday（昨天／yesterday morning）；2. last + 時間（last night / last weekend / last year，不加介系詞）；3. 一段時間 + ago（two days ago / ten minutes ago），以及過去年份（in 2022）。",
                  formula: "am/is → was｜are → were｜信號：yesterday / last + 時間 / 時間 + ago / in 2022",
                  svgCaption: "過去式 Be 動詞轉換與過去時間副詞信號圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="過去式Be動詞轉換與過去時間副詞信號圖">
  <defs>
    <marker id="jhe7-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">過去式 Be 動詞（was / were）與時間軸</text>
  <line x1="44" y1="68" x2="436" y2="68" stroke="#64748b" stroke-width="2" marker-end="url(#jhe7-u6-m1)"/>
  <circle cx="148" cy="68" r="7" fill="#dc2626"/>
  <text x="148" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">PAST（過去式）</text>
  <text x="148" y="88" text-anchor="middle" font-size="9.5" fill="#7f1d1d">yesterday / last week / 2 days ago</text>
  <circle cx="332" cy="68" r="7" fill="#2563eb"/>
  <text x="332" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">NOW（現在式）</text>
  <text x="332" y="88" text-anchor="middle" font-size="9.5" fill="#1e3a8a">today / now</text>
  <rect x="20" y="106" width="212" height="80" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">am / is → was</text>
  <text x="126" y="147" text-anchor="middle" font-size="10.5" fill="#78350f">I / He / She / It / 單數</text>
  <text x="126" y="168" text-anchor="middle" font-size="10" fill="#334155">I was tired last night.</text>
  <rect x="248" y="106" width="212" height="80" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="127" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">are → were</text>
  <text x="354" y="147" text-anchor="middle" font-size="10.5" fill="#14532d">You / We / They / 複數</text>
  <text x="354" y="168" text-anchor="middle" font-size="10" fill="#334155">Were you at home yesterday?</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防錯提醒：last night（昨晚）前不加 on/in；two days ago（兩天前）前不加 in！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#7f1d1d">There was a typhoon last month. / There were many visitors at the museum.</text>
  </g>
</svg>`
                },
                {
                  heading: "規則動詞過去式（-ed）四大拼寫變化",
                  content:
                    "一般規則動詞改過去式時，遵守四大拼寫規則（不分人稱，所有主詞皆同形！）：1. 一般直接加 -ed（walk → walked, play → played）；2. 字尾為 e 直接加 -d（live → lived, dance → danced, use → used）；3.「子音 + y」去 y 加 -ied（study → studied, cry → cried, carry → carried，但母音 + y 直接加 -ed 如 enjoyed）；4. 單音節短母音＋單子音重複字尾加 -ed（stop → stopped, shop → shopped, plan → planned）。",
                  formula: "一般 +ed｜字尾e +d｜子音+y → 去y+ied｜短母音+單子音 → 重複字尾+ed",
                  svgCaption: "規則動詞過去式 -ed 四大拼寫規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="規則動詞過去式ed四大拼寫規則圖">
  <defs>
    <marker id="jhe7-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">規則動詞過去式（V-ed）四大拼寫規則</text>
  <rect x="20" y="42" width="212" height="66" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1. 一般直接 +ed</text>
  <text x="126" y="82" text-anchor="middle" font-size="10.5" fill="#1e3a8a">visit → visited / play → played</text>
  <text x="126" y="99" text-anchor="middle" font-size="9.5" fill="#475569">母音+y（enjoy → enjoyed）直接加</text>
  <rect x="248" y="42" width="212" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. 字尾為 e：直接 +d</text>
  <text x="354" y="82" text-anchor="middle" font-size="10.5" fill="#78350f">bake → baked / move → moved</text>
  <text x="354" y="99" text-anchor="middle" font-size="9.5" fill="#78350f">smile → smiled / arrive → arrived</text>
  <rect x="20" y="120" width="212" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">3. 子音 + y：去 y + ied</text>
  <text x="126" y="160" text-anchor="middle" font-size="10.5" fill="#14532d">study → studied / try → tried</text>
  <text x="126" y="177" text-anchor="middle" font-size="9.5" fill="#15803d">carry → carried / worry → worried</text>
  <rect x="248" y="120" width="212" height="66" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">4. 短母音+單子音：重複字尾</text>
  <text x="354" y="160" text-anchor="middle" font-size="10.5" fill="#4c1d95">stop → stopped / plan → planned</text>
  <text x="354" y="177" text-anchor="middle" font-size="9.5" fill="#6d28d9">shop → shopped / drop → dropped</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">好消息：過去式「不分人稱」，I / He / They 全部共用同一個過去式！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#047857">不重複字尾常考字：listened / opened / visited / happened</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟記七年級高頻不規則動詞過去式，以及助動詞 did / didn't 否定疑問句的「動詞還原鐵律」。",
              quickCheck: "請改為否定句與疑問句：\"Mia bought a postcard and read a book yesterday.\"",
              keyPoints: [
                {
                  heading: "高頻不規則動詞分類記憶法（A-A / A-B 型）",
                  content:
                    "會考 80% 的過去式考題都落在高頻不規則動詞！善用型態分類可一次記牢：1. 原形與過去式同形（A-A 型）：read → read（發音變 [rɛd]！）、put → put、cut → cut、cost → cost、hit → hit；2. 母音變換（i→a / o→e 等）：swim → swam、sing → sang、drink → drank、write → wrote、ride → rode、take → took；3. -ought / -aught 家族：buy → bought、bring → brought、think → thought、teach → taught、catch → caught；4. 必背日常核心：go → went、see → saw、eat → ate、have → had、make → made、come → came、give → gave。",
                  formula: "同形組：read [rɛd] / put / cut｜必背核心：go→went, buy→bought, take→took, see→saw",
                  svgCaption: "會考高頻不規則動詞四大分類速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考高頻不規則動詞四大分類速查圖">
  <defs>
    <marker id="jhe7-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">高頻不規則動詞四大記憶群組</text>
  <rect x="20" y="42" width="212" height="66" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">1. A-A 同形組（拼法不變）</text>
  <text x="126" y="82" text-anchor="middle" font-size="10.5" fill="#7f1d1d">read → read [rɛd] / put → put</text>
  <text x="126" y="99" text-anchor="middle" font-size="10" fill="#7f1d1d">cut → cut / cost → cost / hurt → hurt</text>
  <rect x="248" y="42" width="212" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. -ought / -aught 家族</text>
  <text x="354" y="82" text-anchor="middle" font-size="10.5" fill="#78350f">buy → bought / bring → brought</text>
  <text x="354" y="99" text-anchor="middle" font-size="10" fill="#78350f">teach → taught / catch → caught</text>
  <rect x="20" y="120" width="212" height="66" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="126" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">3. 母音替換組</text>
  <text x="126" y="160" text-anchor="middle" font-size="10.5" fill="#1e3a8a">swim → swam / drink → drank</text>
  <text x="126" y="177" text-anchor="middle" font-size="10" fill="#1e3a8a">write → wrote / take → took</text>
  <rect x="248" y="120" width="212" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">4. 超高頻核心組</text>
  <text x="354" y="160" text-anchor="middle" font-size="10.5" fill="#14532d">go → went / see → saw / eat → ate</text>
  <text x="354" y="177" text-anchor="middle" font-size="10" fill="#14532d">have → had / do → did / say → said</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">超級考點：She read a novel last night.（read 沒加 s → 必為過去式！）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#78350f">三單主詞後接 read / put / cut 若沒加 s，就是過去簡單式的強烈信號</text>
  </g>
</svg>`
                },
                {
                  heading: "助動詞 did / didn't 句型轉換與原形還原鐵律",
                  content:
                    "含有一般動詞的過去簡單式句子，改為否定句或疑問句時，不分人稱一律請出過去式助動詞 did（否定 didn't），且最重要的鐵律與 does 相同：「did / didn't 是過去式照妖鏡，後方一般動詞一律打回原形」！例如：He went to Tainan. → 否定：He didn't go to Tainan.（絕不可寫 didn't went）；疑問：Did he go to Tainan? → 簡答：Yes, he did. / No, he didn't.。",
                  formula: "否定：S + didn't + 原形V｜疑問：Did + S + 原形V?（絕不接過去式動詞！）",
                  svgCaption: "助動詞 did / didn't 還原原形動詞流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="助動詞did與didn't還原原形動詞流程圖">
  <defs>
    <marker id="jhe7-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">助動詞 did / didn't：過去式一律還原原形！</text>
  <rect x="24" y="44" width="432" height="42" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">肯定句：They took many photos at Sun Moon Lake.</text>
  <line x1="140" y1="86" x2="126" y2="110" stroke="#16a34a" stroke-width="1.6" marker-end="url(#jhe7-u6-m4)"/>
  <line x1="340" y1="86" x2="354" y2="110" stroke="#16a34a" stroke-width="1.6" marker-end="url(#jhe7-u6-m4)"/>
  <rect x="20" y="114" width="212" height="74" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">否定句（didn't + 原形）</text>
  <text x="126" y="156" text-anchor="middle" font-size="10.5" fill="#7f1d1d">They didn't take photos.</text>
  <text x="126" y="175" text-anchor="middle" font-size="9.5" fill="#dc2626">✗ 禁寫 didn't took</text>
  <rect x="248" y="114" width="212" height="74" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="135" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">疑問句（Did + S + 原形）</text>
  <text x="354" y="156" text-anchor="middle" font-size="10.5" fill="#14532d">Did they take photos?</text>
  <text x="354" y="175" text-anchor="middle" font-size="9.5" fill="#15803d">Yes, they did. / No, they didn't.</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">辨析：Were you happy yesterday?（形容詞用 Were）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#0c4a6e">vs. Did you enjoy the trip yesterday?（一般動詞原形用 Did）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接八年級與高中「過去進行式（was/were + V-ing）背景與突發事件切換」以及「used to 過去習慣」。",
              quickCheck: "[超綱延伸] 請填空：\"While we ______ (walk) along the beach, a sudden shower ______ (start).\"",
              keyPoints: [
                {
                  heading: "[超綱延伸] 敘事雙時態：過去進行式（背景）＋過去簡單式（突發）",
                  content:
                    "閱讀較長的英文故事或旅遊日記時，作者常將「過去進行式（was / were + V-ing）」與「過去簡單式（V-ed）」交錯搭配，營造電影般的畫面層次：1. 長時間持續的背景動作 → 用過去進行式（常與 while 連用）；2. 中途突然插進來的短暫事件 → 用過去簡單式（常與 when 連用）。例：\"While I was taking a photo of the sunset, a seagull flew right past my camera!\"。",
                  formula: "[超綱延伸] While + S + was/were V-ing（背景）, S + V-ed（突發事件）",
                  svgCaption: "敘事雙時態：過去進行式背景與過去簡單式突發圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="敘事雙時態過去進行式背景與過去簡單式突發圖">
  <defs>
    <marker id="jhe7-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 過去進行式（長背景）vs. 過去簡單式（短突發）</text>
  <rect x="36" y="68" width="408" height="36" rx="18" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="240" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">長動作背景：While we were eating dinner (was/were + V-ing)</text>
  <line x1="280" y1="42" x2="280" y2="66" stroke="#dc2626" stroke-width="2" marker-end="url(#jhe7-u6-m5)"/>
  <circle cx="280" cy="104" r="6" fill="#dc2626"/>
  <line x1="280" y1="110" x2="280" y2="132" stroke="#dc2626" stroke-width="1.6"/>
  <rect x="92" y="134" width="296" height="52" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">突發短事件（過去簡單式 V-ed）</text>
  <text x="240" y="175" text-anchor="middle" font-size="10.5" fill="#7f1d1d">...the lights suddenly went out!</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">連接詞搭配技巧：while 後多接「持續進行動作」，when 可接「短暫突發事件」</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#4c1d95">若兩動作同時持續進行，兩邊皆用過去進行式（While Mom was cooking, Dad was washing...）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] used to + 原形V（過去習慣／狀態，現在已改變）",
                  content:
                    "當文章要強調「過去曾經習慣做某事或處於某狀態，但現在已經不是這樣了」，高中與會考拔尖閱讀常使用「used to + 原形動詞」（例：\"I used to be afraid of the dark, but now I sleep well.\" / \"My town used to have a small train station.\"）。否定式為 didn't use to + 原形V；疑問式為 Did + S + use to + 原形V?。切勿與 be used to + V-ing（習慣於……）混淆！",
                  formula: "[超綱延伸] used to + 原形V（過去曾經，現在已無）≠ be used to + N/V-ing（現在習慣於）",
                  svgCaption: "used to + V 與 be used to + V-ing 辨析圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="used to加原形與be used to加V-ing辨析圖">
  <defs>
    <marker id="jhe7-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] used to（過去曾）vs. be used to（習慣於）</text>
  <rect x="20" y="46" width="212" height="138" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">used to + 原形 V</text>
  <text x="126" y="90" text-anchor="middle" font-size="10.5" fill="#78350f">語意：過去曾經（現在已無）</text>
  <text x="32" y="114" font-size="10" fill="#334155">• He used to live in Yilan.</text>
  <text x="32" y="134" font-size="10" fill="#334155">• Did you use to play chess?</text>
  <text x="32" y="154" font-size="10" fill="#334155">• She didn't use to like tea.</text>
  <text x="126" y="174" text-anchor="middle" font-size="9.5" fill="#b45309">to 是不定詞 → 接原形 V</text>
  <rect x="248" y="46" width="212" height="138" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">be used to + N / V-ing</text>
  <text x="354" y="90" text-anchor="middle" font-size="10.5" fill="#14532d">語意：現在習慣於……</text>
  <text x="260" y="114" font-size="10" fill="#334155">• I am used to getting up</text>
  <text x="270" y="130" font-size="10" fill="#334155">early for school.</text>
  <text x="260" y="152" font-size="10" fill="#334155">• She is used to the cold.</text>
  <text x="354" y="174" text-anchor="middle" font-size="9.5" fill="#15803d">to 是介系詞 → 接 N / V-ing</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">高中高一必考辨析：先看 used 前有沒有 Be 動詞（am / is / are / get）！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#0c4a6e">沒有 Be → 接原形 V（過去曾）；有 Be → 接 V-ing / N（習慣於）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "did / didn't 忘記還原動詞 & was/were 混用陷阱",
              subtitle: "did 後永遠接原形；句中沒有動作動詞才用 was / were",
              headers: ["錯誤例句", "正確改寫", "錯誤原因解析"],
              rows: [
                ["He didn't went to school.", "He didn't go to school.", "助動詞 didn't 後須接原形動詞 go"],
                ["Did you saw the rainbow?", "Did you see the rainbow?", "助動詞 Did 後須接原形動詞 see"],
                ["Did she happy last night?", "Was she happy last night?", "happy 是形容詞，過去式須用 Be 動詞 Was"],
                ["Were you go to Kenting?", "Did you go to Kenting?", "go 是一般動詞原形，不可與 Were 並用"]
              ],
              tip: "檢查過去式疑問／否定句的雙步驟：1. 有一般動詞 → 用 Did/didn't + 原形；2. 只有形容詞／名詞／地點 → 用 Was/Were！"
            },
            {
              title: "長相神似的高頻不規則動詞過去式辨析",
              subtitle: "一字之差意思大不同，旅遊日記與閱讀題最愛考！",
              headers: ["易混原形組", "過去式", "中文語意與例句"],
              rows: [
                ["buy / bring", "bought / brought", "買（bought a gift）vs. 帶來（brought an umbrella）"],
                ["fall / feel", "fell / felt", "跌倒（fell down）vs. 覺得（felt excited）"],
                ["find / found", "found / founded", "找到（found my key）vs. 創立（founded a school）"],
                ["see / say", "saw / said", "看見（saw a whale）vs. 說（said hello）"]
              ],
              tip: "記憶口訣：bring 有 r → brought 也有 r；buy 沒 r → bought 沒 r！feel 有 t 音節聯想 → felt（覺得）；fall → fell（跌落）。"
            }
          ],
          questions: [
            {
              id: "jh7-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "A: Did your brother ______ his umbrella to school this morning?\nB: No, he forgot, so he got wet in the rain.",
              options: [
                { label: "A", text: "brought" },
                { label: "B", text: "brings" },
                { label: "C", text: "bring" },
                { label: "D", text: "bringing" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "觀察句首助動詞 Did：句中已有過去式助動詞 Did 表達過去時間。",
                  "套用助動詞還原鐵律：Did 後方的一般動詞必須還原為原形 bring。"
                ],
                conceptBasis: "過去簡單式疑問句「Did + S + 原形動詞」還原規則。",
                optionAnalysis: {
                  A: "錯誤：Did 後不可重複使用過去式 brought。",
                  B: "錯誤：Did 後不可用三單加 s 的 brings。",
                  C: "正確：助動詞 Did 後須接原形動詞 bring。",
                  D: "錯誤：Did 後不可接現在分詞 bringing。"
                }
              }
            },
            {
              id: "jh7-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎題",
              stem: "Last weekend, my parents ______ us to a strawberry farm in Miaoli, and we ______ a basket of fresh fruit.",
              options: [
                { label: "A", text: "take; buy" },
                { label: "B", text: "took; bought" },
                { label: "C", text: "taked; buyed" },
                { label: "D", text: "took; brought" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識過去時間副詞 Last weekend（上週末），兩格皆須用過去簡單式。",
                  "核對不規則過去式：take（帶去）→ took；buy（買）→ bought。"
                ],
                conceptBasis: "過去時間副詞 last weekend 與不規則動詞 took / bought 辨析。",
                optionAnalysis: {
                  A: "錯誤：原形動詞未改為過去式。",
                  B: "正確：took（帶去）與 bought（買）皆為正確不規則過去式且符合語意。",
                  C: "錯誤：take 與 buy 為不規則動詞，無 taked / buyed 拼法。",
                  D: "錯誤：brought 為 bring（帶來）的過去式，與在草莓園「買」一籃草莓語意不合。"
                }
              }
            },
            {
              id: "jh7-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考日記閱讀",
              passage: {
                title: "Sunny's Travel Diary — A Day in Lukang",
                meta: "Original Travel Diary | ~185 words",
                blocks: [
                  {
                    label: "Diary Entry — April 5",
                    body: "Yesterday was one of the best days of my spring break! My family got up early and took the 7:40 a.m. train to Changhua, and then we rode a local bus to Lukang Old Street. The weather was cool and breezy, perfect for walking. First, we visited the famous Longshan Temple. The wooden carvings on the roof were so detailed that my dad took more than thirty photos! Around noon, we felt hungry and stopped at a tiny noodle stall near the corner. I ate a warm bowl of oyster noodles, and my little brother tried sweet almond tea for the first time. He didn't like the smell at first, but after one sip, he finished the whole cup! In the afternoon, we watched an old craftsman paint paper fans by hand. I bought a bamboo fan with a blue whale on it for my best friend, Zoe. We didn't return home until 7:30 p.m. My feet were a little sore, but my heart was full of happy memories."
                  }
                ]
              },
              stem: "How did Sunny's family travel from Changhua to Lukang Old Street?",
              options: [
                { label: "A", text: "By train" },
                { label: "B", text: "By local bus" },
                { label: "C", text: "By bicycle" },
                { label: "D", text: "By family car" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "掃讀第二句交通方式：took the 7:40 a.m. train to Changhua, and then we rode a local bus to Lukang Old Street。",
                  "區分兩段交通：先搭火車到彰化，接著轉搭當地公車（local bus）到鹿港老街。"
                ],
                conceptBasis: "旅遊日記時間順序與交通細節掃讀。",
                optionAnalysis: {
                  A: "錯誤：火車是搭到彰化（Changhua）的交通工具。",
                  B: "正確：從彰化到鹿港老街是搭當地公車（rode a local bus）。",
                  C: "錯誤：文中未提及騎腳踏車。",
                  D: "錯誤：文中未提及開家用車。"
                }
              }
            },
            {
              id: "jh7-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考日記閱讀",
              passage: {
                title: "Sunny's Travel Diary — A Day in Lukang",
                meta: "Original Travel Diary | ~185 words",
                blocks: [
                  {
                    label: "Diary Entry — April 5",
                    body: "Yesterday was one of the best days of my spring break! My family got up early and took the 7:40 a.m. train to Changhua, and then we rode a local bus to Lukang Old Street. The weather was cool and breezy, perfect for walking. First, we visited the famous Longshan Temple. The wooden carvings on the roof were so detailed that my dad took more than thirty photos! Around noon, we felt hungry and stopped at a tiny noodle stall near the corner. I ate a warm bowl of oyster noodles, and my little brother tried sweet almond tea for the first time. He didn't like the smell at first, but after one sip, he finished the whole cup! In the afternoon, we watched an old craftsman paint paper fans by hand. I bought a bamboo fan with a blue whale on it for my best friend, Zoe. We didn't return home until 7:30 p.m. My feet were a little sore, but my heart was full of happy memories."
                  }
                ]
              },
              stem: "What happened to Sunny's little brother when he tried sweet almond tea?",
              options: [
                { label: "A", text: "He refused to take even a single sip." },
                { label: "B", text: "He dropped the cup on the street." },
                { label: "C", text: "He disliked the smell at first, but ended up drinking the entire cup." },
                { label: "D", text: "He bought a blue whale fan for the stall owner." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "掃讀關鍵字 almond tea 與 little brother。",
                  "原文說明：He didn't like the smell at first, but after one sip, he finished the whole cup!（起初不喜歡氣味，喝一口後竟整杯喝完）。"
                ],
                conceptBasis: "轉折詞（but）前後情緒與行為變化理解。",
                optionAnalysis: {
                  A: "錯誤：他喝了一口後就整杯喝光了。",
                  B: "錯誤：文中未提及打翻杯子。",
                  C: "正確：精準對應起初不愛氣味、最後喝完整杯之轉折。",
                  D: "錯誤：買藍鯨竹扇是 Sunny 買給好友 Zoe 的。"
                }
              }
            },
            {
              id: "jh7-2-u3-q5",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "The Night the Lanterns Lit Up the Valley",
                meta: "Original Narrative Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Five years ago, my grandparents used to run a small tea shop in a quiet mountain village in Nantou. Every summer, I spent two weeks with them. One August evening, while my grandmother was brewing oolong tea and I was folding paper boats on the porch, a sudden thunderstorm hit the valley. Within minutes, strong winds shook the bamboo trees, and the power went out across the whole street. I felt nervous because I used to be afraid of total darkness. Instead of worrying, my grandfather smiled calmly and opened an old wooden box. Inside were six handmade glass lanterns that he kept for emergencies. While rain was tapping heavily on the tin roof, my grandparents lit the lanterns and told me stories about their childhood. Soon, two neighbors walked over with warm sweet potatoes, and we shared dinner by candlelight. Now I am used to living in a bright, busy city, yet I still treasure that dark, stormy night as the warmest memory of my childhood."
                  }
                ]
              },
              stem: "[超綱延伸] In the sentence \"while my grandmother was brewing oolong tea and I was folding paper boats on the porch, a sudden thunderstorm hit the valley,\" why are two different past tenses used?",
              options: [
                { label: "A", text: "The past progressive (was brewing / was folding) sets the ongoing background scene, while the simple past (hit) shows the sudden interrupting event." },
                { label: "B", text: "The thunderstorm happened earlier than the tea brewing." },
                { label: "C", text: "The verb \"hit\" cannot be used in the past tense, so it is in the present tense." },
                { label: "D", text: "Grandmother's action is still happening today in the busy city." }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識敘事雙時態：was brewing / was folding（過去進行式）描寫當時正在持續的背景畫面。",
                  "hit（過去簡單式，A-A 同形不規則動詞）描寫突然介入的雷雨事件。"
                ],
                conceptBasis: "[超綱延伸] 過去進行式（持續背景）與過去簡單式（突發事件）之敘事時態切換。",
                optionAnalysis: {
                  A: "正確：精準說明背景持續動作與突發插斷事件的雙時態分工。",
                  B: "錯誤：泡茶與摺紙船早已在進行中，雷雨才突然來襲。",
                  C: "錯誤：hit 為 A-A 同形不規則動詞，此處是過去簡單式而非現在式。",
                  D: "錯誤：那是五年前的夏日回憶。"
                }
              }
            },
            {
              id: "jh7-2-u3-q6",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接閱讀",
              passage: {
                title: "The Night the Lanterns Lit Up the Valley",
                meta: "Original Narrative Reading | ~195 words",
                blocks: [
                  {
                    label: "Reading",
                    body: "Five years ago, my grandparents used to run a small tea shop in a quiet mountain village in Nantou. Every summer, I spent two weeks with them. One August evening, while my grandmother was brewing oolong tea and I was folding paper boats on the porch, a sudden thunderstorm hit the valley. Within minutes, strong winds shook the bamboo trees, and the power went out across the whole street. I felt nervous because I used to be afraid of total darkness. Instead of worrying, my grandfather smiled calmly and opened an old wooden box. Inside were six handmade glass lanterns that he kept for emergencies. While rain was tapping heavily on the tin roof, my grandparents lit the lanterns and told me stories about their childhood. Soon, two neighbors walked over with warm sweet potatoes, and we shared dinner by candlelight. Now I am used to living in a bright, busy city, yet I still treasure that dark, stormy night as the warmest memory of my childhood."
                  }
                ]
              },
              stem: "[超綱延伸] Based on the writer's use of \"used to\" and \"am used to\" in the passage, which statement is true?",
              options: [
                { label: "A", text: "The grandparents still run the mountain tea shop today." },
                { label: "B", text: "The writer is still afraid of total darkness today." },
                { label: "C", text: "The grandparents no longer run the tea shop, and the writer is now accustomed to city life." },
                { label: "D", text: "The writer used to live in a bright, busy city five years ago." }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解析 used to + 原形V：my grandparents used to run a small tea shop 暗指「過去曾經營，現在已不再經營」。",
                  "解析 be used to + V-ing：Now I am used to living in a bright, busy city 意為「現在已經習慣住在明亮忙碌的城市」。"
                ],
                conceptBasis: "[超綱延伸] used to + V（過去曾經，現在已無）與 be used to + V-ing（現在習慣於）語意辨析。",
                optionAnalysis: {
                  A: "錯誤：used to run 明確表示過去曾經經營，現在已經沒有了。",
                  B: "錯誤：used to be afraid 表示過去曾經怕黑，現在已不再如此。",
                  C: "正確：精準還原兩組慣用語的隱含時間對比。",
                  D: "錯誤：現在（Now）才習慣住在城市，五年前暑假都在南投山村度過。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
