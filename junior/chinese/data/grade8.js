/* 國中國文八年級講義與題庫資料 — 108 課綱（會考精熟導向・八上＋八下） */
window.JH_CHINESE_DATA_G8 = {
  gradeId: "jh8",
  gradeLabel: "八年級國文",
  semesters: [
    {
      semesterId: "jh8-1",
      semesterLabel: "八上",
      bookTitle: "國中國文八上：托物言志、近體律詩與說明圖表",
      units: [
        /* ==================== Unit 1: jh8-1-u1 (Ch1) ==================== */
        {
          id: "jh8-1-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中國文",
          track: "必修",
          code: "Ch1",
          title: "經典托物言志古文：〈愛蓮說〉與〈陋室銘〉",
          subtitle: "周敦頤、劉禹錫公版名篇原創語譯、映襯結構與君子人格象徵",
          examTags: ["愛蓮說", "陋室銘", "托物言志", "說體與銘體", "正襯與反襯", "君子人格"],
          summary:
            "本單元精讀宋代周敦頤〈愛蓮說〉與唐代劉禹錫〈陋室銘〉兩篇國中會考核心古文，深入掌握「說」與「銘」的文體特色、托物言志與借物喻人的象徵筆法、正襯與反襯的層次安排，以及文言高頻字詞與句式解析。",
          seniorBridge: {
            title: "高中銜接：先秦兩漢至唐宋說理散文與儒家修身傳統",
            desc: "〈愛蓮說〉與〈陋室銘〉奠定了「托物言志」與「安貧樂道」的議論基礎，銜接高中〈師說〉、〈岳陽樓記〉與〈赤壁賦〉的說理結構與士人精神。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握〈愛蓮說〉與〈陋室銘〉的作者背景、文體特徵（「說」與「銘」）及核心字詞語譯。",
              keyPoints: [
                {
                  heading: "文體雙璧：「說」體與「銘」體的特色對照",
                  content:
                    "「說」為古代議論文體，旨在解說事理、抒發見解，寫法靈活自由，常借具體事物託寓人生道理，如周敦頤〈愛蓮說〉與韓愈〈師說〉。「銘」原指刻於金屬器物或石碑上用以警戒自己或稱頌功德的文字，特色是篇幅精短、句式整齊、講求押韻（如〈陋室銘〉通篇押「ㄥ／ㄧㄥ」韻：名、靈、馨、青、丁、經、形、亭），節奏鏗鏘有力。",
                  formula: "說體（闡述己見、夾敘夾議） vs. 銘體（刻石自警、篇短韻諧）",
                  svgCaption: "〈愛蓮說〉與〈陋室銘〉文體與修辭架構對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="愛蓮說與陋室銘文體對照圖">
  <defs>
    <marker id="jh8-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">托物言志雙經典：說體 vs. 銘體</text>
  <rect x="22" y="46" width="204" height="146" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="124" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">〈愛蓮說〉周敦頤（北宋）</text>
  <text x="34" y="92" font-size="11" fill="#064e3b">• 文體：「說」（解說事理、議論）</text>
  <text x="34" y="114" font-size="11" fill="#064e3b">• 託物：蓮花（出淤泥而不染）</text>
  <text x="34" y="136" font-size="11" fill="#064e3b">• 言志：潔身自愛、不隨流俗</text>
  <text x="34" y="158" font-size="11" fill="#064e3b">• 句式：散駢交錯，不強制押韻</text>
  <text x="34" y="180" font-size="11" fill="#064e3b">• 核心句：蓮，花之君子者也</text>
  <rect x="254" y="46" width="204" height="146" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="356" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">〈陋室銘〉劉禹錫（中唐）</text>
  <text x="266" y="92" font-size="11" fill="#1e3a8a">• 文體：「銘」（自警稱德、押韻）</text>
  <text x="266" y="114" font-size="11" fill="#1e3a8a">• 託物：陋室（斯是陋室，惟吾德馨）</text>
  <text x="266" y="136" font-size="11" fill="#1e3a8a">• 言志：安貧樂道、高潔傲岸</text>
  <text x="266" y="158" font-size="11" fill="#1e3a8a">• 句式：駢散相間，通篇押韻</text>
  <text x="266" y="180" font-size="11" fill="#1e3a8a">• 核心句：斯是陋室，惟吾德馨</text>
  <line x1="226" y1="119" x2="250" y2="119" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh8-u1-m1)"/>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">共通考點：皆採「托物言志」手法，以具體物象寄託高尚德行</text>
  </g>
</svg>`
                },
                {
                  heading: "〈愛蓮說〉蓮花七大特質與君子品德對應",
                  content:
                    "周敦頤細膩描繪蓮花的生長環境、體態、香氣與風度，句句皆暗喻君子人格：(1)「出淤泥而不染」喻不與惡濁世俗同流合汙；(2)「濯清漣而不妖」喻歷經純淨環境仍端莊自然、不媚俗炫耀；(3)「中通外直」喻內心通達豁朗、外在行為正直；(4)「不蔓不枝」喻不攀附權貴、不拉幫結派；(5)「香遠益清」喻美名遠播、越久越見清芳；(6)「亭亭淨植」喻獨立不倚、志節堅定；(7)「可遠觀而不可褻玩焉」喻莊重威嚴、令人敬重而不敢輕慢。",
                  formula: "環境（不染、不妖） → 體態（中通外直、不蔓不枝） → 氣韻（香遠益清、亭亭淨植、不可褻玩）",
                  svgCaption: "〈愛蓮說〉蓮花特質與君子人格對應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蓮花七大特質與君子品德對應圖">
  <defs>
    <marker id="jh8-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#be185d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈愛蓮說〉蓮花意象與君子修養對應</text>
  <rect x="20" y="44" width="136" height="58" rx="7" fill="#fce7f3" stroke="#db2777"/>
  <text x="88" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">生長環境</text>
  <text x="88" y="86" text-anchor="middle" font-size="10" fill="#831843">不染・不妖</text>
  <rect x="172" y="44" width="136" height="58" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">體態風骨</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" fill="#14532d">中通外直・不蔓不枝</text>
  <rect x="324" y="44" width="136" height="58" rx="7" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="392" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">清香風度</text>
  <text x="392" y="86" text-anchor="middle" font-size="10" fill="#312e81">香遠益清・不可褻玩</text>
  <line x1="88" y1="102" x2="88" y2="128" stroke="#be185d" stroke-width="1.5" marker-end="url(#jh8-u1-m2)"/>
  <line x1="240" y1="102" x2="240" y2="128" stroke="#be185d" stroke-width="1.5" marker-end="url(#jh8-u1-m2)"/>
  <line x1="392" y1="102" x2="392" y2="128" stroke="#be185d" stroke-width="1.5" marker-end="url(#jh8-u1-m2)"/>
  <rect x="20" y="132" width="136" height="58" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="88" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">潔身自愛</text>
  <text x="88" y="174" text-anchor="middle" font-size="10" fill="#475569">不隨俗、不媚世</text>
  <rect x="172" y="132" width="136" height="58" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">豁達正直</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#475569">不攀附、不結黨</text>
  <rect x="324" y="132" width="136" height="58" rx="7" fill="#ffffff" stroke="#94a3b8"/>
  <text x="392" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">德望尊嚴</text>
  <text x="392" y="174" text-anchor="middle" font-size="10" fill="#475569">芳名遠播、受人敬畏</text>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">字詞重點：「濯」音ㄓㄨㄛˊ（洗滌）；「蔓、枝」皆名詞作動詞用</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈愛蓮說〉中「不蔓不枝」的「蔓」與「枝」原本是名詞，在句中轉品為何種詞性？象徵君子的什麼品格？"
            },
            standard: {
              focus: "剖析〈愛蓮說〉菊花正襯、牡丹反襯的對比手法，以及〈陋室銘〉以「不陋」貫穿全文的結構設計。",
              keyPoints: [
                {
                  heading: "〈愛蓮說〉三花映襯法：正襯、反襯與篇末感嘆",
                  content:
                    "周敦頤不直接單寫愛蓮，而以菊花與牡丹作為陪襯：菊花象徵不願同流合汙而避世的「隱逸者」，屬於正面陪襯（正襯）；牡丹象徵貪戀榮華的「富貴者」，屬於反面陪襯（反襯）；蓮花則象徵身處塵世仍能兼善天下、潔身自好的「君子」。篇末三嘆更別具匠心：先感嘆愛菊者「鮮有聞」（隱士少），再反問愛蓮者「何人」（知音難覓），最後以「牡丹之愛，宜乎眾矣」冷峭諷刺世人汲汲營營於功名富貴。",
                  formula: "菊（隱逸・正襯）＋ 牡丹（富貴・反襯） → 烘托蓮（君子・主角）",
                  svgCaption: "〈愛蓮說〉三花象徵與正反映襯關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三花象徵與正反映襯圖">
  <defs>
    <marker id="jh8-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈愛蓮說〉三花映襯結構與感嘆語氣</text>
  <rect x="20" y="52" width="128" height="118" rx="8" fill="#fef9c3" stroke="#ca8a04"/>
  <text x="84" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#854d0e">菊（正襯）</text>
  <text x="84" y="98" text-anchor="middle" font-size="11" fill="#713f12">花之隱逸者</text>
  <text x="84" y="118" text-anchor="middle" font-size="10" fill="#713f12">代表：陶淵明</text>
  <text x="84" y="138" text-anchor="middle" font-size="10" fill="#713f12">消極避世、獨善</text>
  <text x="84" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">嘆：鮮有聞</text>
  <rect x="176" y="44" width="128" height="134" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="2"/>
  <text x="240" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">蓮（主角）</text>
  <text x="240" y="94" text-anchor="middle" font-size="11" fill="#064e3b">花之君子者</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#064e3b">代表：周敦頤</text>
  <text x="240" y="134" text-anchor="middle" font-size="10" fill="#064e3b">入世不染、高潔</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">嘆：同予者何人</text>
  <rect x="332" y="52" width="128" height="118" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="396" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">牡丹（反襯）</text>
  <text x="396" y="98" text-anchor="middle" font-size="11" fill="#7f1d1d">花之富貴者</text>
  <text x="396" y="118" text-anchor="middle" font-size="10" fill="#7f1d1d">代表：世人</text>
  <text x="396" y="138" text-anchor="middle" font-size="10" fill="#7f1d1d">追逐名利、趨炎</text>
  <text x="396" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">諷：宜乎眾矣</text>
  <line x1="148" y1="110" x2="172" y2="110" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh8-u1-m3)"/>
  <line x1="332" y1="110" x2="308" y2="110" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh8-u1-m3)"/>
  <g class="svg-anno">
    <rect x="28" y="196" width="424" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">排順序秘密：前段為「菊→牡丹→蓮」，後段改為「菊→蓮→牡丹」</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#0c4a6e">結尾將牡丹置末，強化對世俗趨炎附勢的強烈諷刺餘韻</text>
  </g>
</svg>`
                },
                {
                  heading: "〈陋室銘〉「不陋」五層論證與類比破題",
                  content:
                    "劉禹錫被貶和州時遭知縣刁難，三遷其室，僅餘斗室一間，遂寫下〈陋室銘〉明志。全文緊扣「惟吾德馨」與「何陋之有」展開：(1)起興類比：以「山不在高，有仙則名；水不在深，有龍則靈」引出「斯是陋室，惟吾德馨」；(2)環境清幽：「苔痕上階綠，草色入簾青」以綠青色調寫出靜謐生機；(3)交往高雅：「談笑有鴻儒，往來無白丁」；(4)情趣脫俗：「可以調素琴，閱金經」，遠離「絲竹亂耳」與「案牘勞形」的官場俗務；(5)古賢自況與點題：以南陽諸葛廬、西蜀子雲亭自比，末引孔子「何陋之有」反詰收束，氣勢非凡。",
                  formula: "山水起興（德馨） → 居室清幽 → 交遊高雅 → 生活恬淡 → 諸葛／子雲自比 → 孔子語點題",
                  svgCaption: "〈陋室銘〉「德馨不陋」結構推演圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="陋室銘結構推演圖">
  <defs>
    <marker id="jh8-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈陋室銘〉主旨貫穿與五層論證結構</text>
  <rect x="130" y="40" width="220" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">核心主旨：斯是陋室，惟吾德馨</text>
  <line x1="170" y1="76" x2="88" y2="104" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#jh8-u1-m4)"/>
  <line x1="240" y1="76" x2="240" y2="104" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#jh8-u1-m4)"/>
  <line x1="310" y1="76" x2="392" y2="104" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#jh8-u1-m4)"/>
  <rect x="20" y="108" width="136" height="68" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="88" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">居室環境清幽</text>
  <text x="88" y="148" text-anchor="middle" font-size="10" fill="#14532d">苔痕上階綠</text>
  <text x="88" y="164" text-anchor="middle" font-size="10" fill="#14532d">草色入簾青</text>
  <rect x="172" y="108" width="136" height="68" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">交遊人物高雅</text>
  <text x="240" y="148" text-anchor="middle" font-size="10" fill="#1e3a8a">談笑有鴻儒</text>
  <text x="240" y="164" text-anchor="middle" font-size="10" fill="#1e3a8a">往來無白丁</text>
  <rect x="324" y="108" width="136" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">日常情趣脫俗</text>
  <text x="392" y="148" text-anchor="middle" font-size="10" fill="#78350f">調素琴、閱金經</text>
  <text x="392" y="164" text-anchor="middle" font-size="10" fill="#78350f">無絲竹、無案牘</text>
  <g class="svg-anno">
    <rect x="28" y="194" width="424" height="46" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">典故升華：以諸葛亮（功業）、揚雄（文章）自比</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#475569">末引《論語》「君子居之，何陋之有？」（倒裝賓語提前）呼應篇首</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈陋室銘〉最後引孔子「何陋之有」，省略了《論語》原句哪四個字？為何作者刻意省略卻仍能點出主旨？"
            },
            advanced: {
              focus: "[超綱延伸] 比較周敦頤儒道融合的理學氣象與劉禹錫貶謫文學的傲岸風骨，並辨析文言倒裝與詞類活用。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 周敦頤理學背景與「陶淵明愛菊」的哲學反思",
                  content:
                    "[超綱延伸] 周敦頤為北宋理學開山祖師（程顥、程頤之師），號濂溪先生。他在〈愛蓮說〉中看似稱許陶淵明愛菊，實則透過儒家「入世承擔」的視角，將陶淵明歸為「隱逸者」，而把「君子」桂冠獻給「出淤泥而不染」的蓮花——這反映北宋士大夫「身在廟堂與濁世之中，卻能堅守內心道體清淨」的理學理想，有別於六朝文人純然遁世避禍的隱逸態度。",
                  formula: "六朝隱逸（遠離淤泥・獨善其身） vs. 北宋理學君子（身處淤泥而不染・兼善天下）",
                  svgCaption: "[超綱延伸] 隱逸美學與北宋理學君子觀比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="隱逸美學與北宋理學君子觀比較圖">
  <defs>
    <marker id="jh8-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 處世態度光譜：隱逸、君子與世俗</text>
  <rect x="24" y="54" width="130" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="89" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">隱逸（菊）</text>
  <text x="89" y="102" text-anchor="middle" font-size="10" fill="#78350f">逃離濁世</text>
  <text x="89" y="122" text-anchor="middle" font-size="10" fill="#78350f">歸隱田園</text>
  <text x="89" y="142" text-anchor="middle" font-size="10" fill="#78350f">潔淨但偏消極</text>
  <text x="89" y="162" text-anchor="middle" font-size="10" fill="#92400e">六朝玄學風氣</text>
  <rect x="175" y="48" width="130" height="134" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="2"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">君子（蓮）</text>
  <text x="240" y="96" text-anchor="middle" font-size="10" fill="#064e3b">身處淤泥不染</text>
  <text x="240" y="116" text-anchor="middle" font-size="10" fill="#064e3b">入世堅守操守</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#064e3b">剛正且不媚俗</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" fill="#065f46">北宋理學理想</text>
  <rect x="326" y="54" width="130" height="122" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="391" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">世俗（牡丹）</text>
  <text x="391" y="102" text-anchor="middle" font-size="10" fill="#7f1d1d">沉溺淤泥</text>
  <text x="391" y="122" text-anchor="middle" font-size="10" fill="#7f1d1d">貪慕榮華富貴</text>
  <text x="391" y="142" text-anchor="middle" font-size="10" fill="#7f1d1d">隨波逐流趨附</text>
  <text x="391" y="162" text-anchor="middle" font-size="10" fill="#991b1b">唐宋世俗風尚</text>
  <line x1="154" y1="115" x2="171" y2="115" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh8-u1-m5)"/>
  <line x1="326" y1="115" x2="309" y2="115" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh8-u1-m5)"/>
  <g class="svg-anno">
    <rect x="28" y="198" width="424" height="42" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">延伸比較：〈陋室銘〉「無案牘之勞形」偏重脫離俗務自得</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#4c1d95">〈愛蓮說〉則更強調面對濁世環境時的內在定力與儒家君子風範</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 文言「賓語前置」與「使動／意動」語法拆解",
                  content:
                    "[超綱延伸] 兩篇經典暗藏國中進階與高中必考的文言特殊語法：(1)「何陋之有」為「有何陋」的賓語前置句，「之」字僅作「提賓助詞」（無實義，用於將賓語「何陋」提到動詞「有」之前以加強反詰語氣）；(2)「無絲竹之亂耳，無案牘之勞形」中，「亂」與「勞」均為使動用法，分別解作「使……混亂」、「使……勞累」；(3)「予獨愛蓮之出淤泥而不染」與「無絲竹之亂耳」的「之」字位於主語和謂語之間，功能為「取消句子獨立性」，使整組主謂結構轉為名詞性片語。",
                  formula: "何陋之有 ＝ 有何陋（之：提賓助詞）｜亂耳／勞形 ＝ 使耳亂／使形勞（使動用法）",
                  svgCaption: "[超綱延伸] 〈愛蓮說〉與〈陋室銘〉文言句式語法圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言特殊句式語法拆解圖">
  <defs>
    <marker id="jh8-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 核心文言語法：倒裝、使動與「之」字辨析</text>
  <rect x="24" y="44" width="432" height="54" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="40" y="66" font-size="12" font-weight="700" fill="#0369a1">1. 賓語前置（倒裝）：「何陋之有」</text>
  <text x="40" y="86" font-size="11" fill="#0c4a6e">還原為「有何陋」→ 疑問賓語「何陋」提前，「之」為提賓助詞（無義）</text>
  <rect x="24" y="108" width="432" height="54" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="40" y="130" font-size="12" font-weight="700" fill="#92400e">2. 使動用法：「絲竹之亂耳」「案牘之勞形」</text>
  <text x="40" y="150" font-size="11" fill="#78350f">「亂」＝使……擾亂；「勞」＝使……勞累（非主語自己混亂或勞累）</text>
  <g class="svg-anno">
    <rect x="24" y="172" width="432" height="68" rx="7" fill="#ecfdf5" stroke="#059669"/>
    <text x="40" y="194" font-size="12" font-weight="700" fill="#065f46">3. 結構助詞「之」：主謂之間，取消句子獨立性</text>
    <text x="40" y="214" font-size="11" fill="#064e3b">例：「予獨愛蓮之出淤泥而不染」「無案牘之勞形」</text>
    <text x="40" y="232" font-size="10" fill="#047857">辨析：不可譯作「的」，而是讓「主＋謂」成為整個句子的受詞</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 比較「予獨愛蓮之出淤泥而不染」、「蓮之愛，同予者何人」與「何陋之有」三句中的「之」字，其語法功能有何差異？"
            }
          },
          confusions: [
            {
              title: "〈愛蓮說〉與〈陋室銘〉高頻「之」字與實詞辨析",
              compareTable: {
                headers: ["文句", "關鍵字詞", "正確解釋與語法功能"],
                rows: [
                  ["水陸草木「之」花", "之", "結構助詞，相當於白話「的」"],
                  ["予獨愛蓮「之」出淤泥而不染", "之", "位於主謂之間，取消句子獨立性（無實義，不譯）"],
                  ["何陋「之」有", "之", "賓語前置的標誌（提賓助詞，無實義）"],
                  ["可以「調」素琴", "調", "彈奏（音ㄊㄧㄠˊ），非調整音準"]
                ]
              },
              trapAlert: "會考極常拿三種「之」字混考！先判斷是否可譯為「的」，若不行再檢查是否為倒裝「何……之有」（提賓助詞）或「名詞＋之＋動詞」（取消獨立性）。"
            },
            {
              title: "〈陋室銘〉易望文生義詞語排雷",
              compareTable: {
                headers: ["文言詞語", "本篇正確解釋", "常見誤解陷阱"],
                rows: [
                  ["鴻儒", "博學的大儒（鴻：大）", "誤解為姓鴻的儒生或大雁"],
                  ["白丁", "沒有功名學識的平民", "誤解為穿白色衣服的僕役或文盲"],
                  ["素琴", "不加裝飾的琴", "誤解為白色的琴或素食者彈的琴"],
                  ["絲竹", "泛指奏樂之聲（借代：絲為弦樂、竹為管樂）", "誤解為絲綢與竹子製作的工藝品"]
                ]
              },
              trapAlert: "「無絲竹之亂耳」中的「絲竹」在此特指官場酬酢的嘈雜樂聲，與「調素琴」的清雅自娛形成對比，並非劉禹錫討厭所有音樂！"
            }
          ],
          questions: [
            {
              id: "jh-jh8-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎文體題",
              stem: "關於〈愛蓮說〉與〈陋室銘〉的作者與文體常識，下列敘述何者正確？",
              options: [
                { label: "A", text: "〈愛蓮說〉為北宋周敦頤所作，「說」是一種重在解說事理、發表見解的議論文體" },
                { label: "B", text: "〈陋室銘〉為北宋劉禹錫所作，「銘」原是書寫於竹簡上的長篇敘事散文" },
                { label: "C", text: "〈愛蓮說〉通篇嚴格押韻且句句對仗，屬於標準的駢體賦文" },
                { label: "D", text: "周敦頤與劉禹錫同屬唐宋古文八大家，皆以提倡古文運動著稱" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對作者朝代：周敦頤（北宋理學家）、劉禹錫（中唐詩人，人稱詩豪）。",
                  "核對文體定義：「說」主議論說理；「銘」原刻於金石用以警戒或稱德，篇短韻諧。"
                ],
                conceptBasis: "「說」體與「銘」體文體特徵及作者朝代常識。",
                optionAnalysis: {
                  A: "正確：周敦頤為北宋人，〈愛蓮說〉屬「說」體議論文。",
                  B: "錯誤：劉禹錫為唐代人，且「銘」原刻於金石而非長篇敘事散文。",
                  C: "錯誤：通篇押韻的是〈陋室銘〉，〈愛蓮說〉並不強制押韻。",
                  D: "錯誤：周敦頤與劉禹錫均不在唐宋古文八大家之列。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心字詞辨析",
              stem: "下列各句「」中的字詞解釋，何者完全正確？",
              options: [
                { label: "A", text: "「可愛」者甚蕃：討人喜歡、嬌小可愛的樣子" },
                { label: "B", text: "「濯」清漣而不妖：洗滌、洗濯" },
                { label: "C", text: "斯是陋室，惟吾德「馨」：房屋寬敞明亮" },
                { label: "D", text: "無「案牘」之勞形：書桌與衣櫃等家具" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐項核對文言原義與古今異義詞。",
                  "「濯」音ㄓㄨㄛˊ，意為洗滌，如「濯清漣而不妖」指經清水洗滌而不顯妖媚。"
                ],
                conceptBasis: "〈愛蓮說〉、〈陋室銘〉高頻實詞釋義。",
                optionAnalysis: {
                  A: "錯誤：「可愛」在文言中指「值得喜愛」，非現代語「嬌小可愛」。",
                  B: "正確：「濯」意為洗滌，「清漣」指清澈的水波。",
                  C: "錯誤：「馨」指散布很遠的香氣，此處喻品德高尚美好。",
                  D: "錯誤：「案牘」指官府的公文書信，非家具。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "經典文本細讀",
              passage: {
                title: "周敦頤〈愛蓮說〉（全文）",
                meta: "公版古文｜北宋托物言志散文",
                blocks: [
                  {
                    label: "選文",
                    body: "水陸草木之花，可愛者甚蕃。晉陶淵明獨愛菊。自李唐來，世人甚愛牡丹。予獨愛蓮之出淤泥而不染，濯清漣而不妖，中通外直，不蔓不枝，香遠益清，亭亭淨植，可遠觀而不可褻玩焉。予謂菊，花之隱逸者也；牡丹，花之富貴者也；蓮，花之君子者也。噫！菊之愛，陶後鮮有聞。蓮之愛，同予者何人？牡丹之愛，宜乎眾矣！"
                  }
                ]
              },
              stem: "細讀〈愛蓮說〉，關於文中「菊、牡丹、蓮」三花的寫作安排與作者情感，下列分析何者最準確？",
              options: [
                { label: "A", text: "作者對陶淵明愛菊抱持嚴厲批判態度，認為隱士對社會毫無貢獻" },
                { label: "B", text: "文中「不蔓不枝」與「中通外直」是用來形容牡丹雍容華貴的外形" },
                { label: "C", text: "作者先以菊花正襯、牡丹反襯凸顯蓮花君子品格，結尾將牡丹置於最後以強化對世俗追名逐利的諷刺" },
                { label: "D", text: "「牡丹之愛，宜乎眾矣」表達作者欣慰世人普遍懂得欣賞富貴之美" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "釐清映襯架構：菊（隱逸・正襯）、牡丹（富貴・反襯）、蓮（君子・主角）。",
                  "留意前後順序變化：前「菊→牡丹→蓮」，末段感嘆改為「菊→蓮→牡丹」，將諷刺矛頭收在最後一句。"
                ],
                conceptBasis: "〈愛蓮說〉正反映襯與篇章結構分析。",
                optionAnalysis: {
                  A: "錯誤：作者對菊花與陶淵明持肯定與惋惜（陶後鮮有聞）態度，藉其作為正襯。",
                  B: "錯誤：「中通外直，不蔓不枝」全為描寫蓮花莖幹特質，象徵君子通達正直、不攀附權貴。",
                  C: "正確：精準掌握三花正反映襯及結尾次序調整的諷刺張力。",
                  D: "錯誤：「宜乎眾矣」是反語冷諷，感嘆世人大多貪慕富貴，並非欣慰。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "經典文本細讀",
              passage: {
                title: "劉禹錫〈陋室銘〉（全文）",
                meta: "公版古文｜中唐銘體散文",
                blocks: [
                  {
                    label: "選文",
                    body: "山不在高，有仙則名。水不在深，有龍則靈。斯是陋室，惟吾德馨。苔痕上階綠，草色入簾青。談笑有鴻儒，往來無白丁。可以調素琴，閱金經。無絲竹之亂耳，無案牘之勞形。南陽諸葛廬，西蜀子雲亭。孔子云：「何陋之有？」"
                  }
                ]
              },
              stem: "關於〈陋室銘〉的內容與寫作技巧，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "篇首以山仙、水龍類比陋室德馨，意在說明居室價值取決於主人的德行而非屋宇華美" },
                { label: "B", text: "「苔痕上階綠，草色入簾青」運用視覺色彩與「上、入」二動詞，化靜為動地寫出環境清幽" },
                { label: "C", text: "「可以調素琴」與「無絲竹之亂耳」互相矛盾，顯示作者既想彈琴又厭惡任何音樂" },
                { label: "D", text: "文末舉諸葛廬與子雲亭，既以古代賢者自許，也為「何陋之有」提供歷史佐證" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」選項。",
                  "「調素琴」是雅致清靜的自娛音樂；「絲竹之亂耳」特指世俗官場喧囂靡麗的樂聲，兩者形成清雅與俗豔的對比，並不矛盾。"
                ],
                conceptBasis: "〈陋室銘〉對比手法與文意精準判讀。",
                optionAnalysis: {
                  A: "不選（正確）：山水起興直接類比「斯是陋室，惟吾德馨」。",
                  B: "不選（正確）：「上」「入」將青苔與草色擬人動態化，極具生機。",
                  C: "正確（本項敘述錯誤）：「素琴」與「亂耳之絲竹」一雅一俗，是刻意對比而非自相矛盾。",
                  D: "不選（正確）：以諸葛亮、揚雄居所自況，有力支撐「君子居之，何陋之有」。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "雙文本比較閱讀",
              passage: {
                title: "甲、乙雙文對讀：〈愛蓮說〉與〈陋室銘〉",
                meta: "公版古文對讀｜會考常見比較題型",
                blocks: [
                  {
                    label: "甲文",
                    body: "予獨愛蓮之出淤泥而不染，濯清漣而不妖……蓮，花之君子者也。"
                  },
                  {
                    label: "乙文",
                    body: "斯是陋室，惟吾德馨。苔痕上階綠，草色入簾青……孔子云：「何陋之有？」"
                  }
                ]
              },
              stem: "比較甲、乙兩文的寫作特色與精神內涵，下列何者為兩者共同具備之處？",
              options: [
                { label: "A", text: "皆以「託物言志」為主軸，借外在物象（蓮花、陋室）寄託作者清高不俗的品德追求" },
                { label: "B", text: "皆大量運用歷史人物居所典故（如諸葛廬、子雲亭）來證明自身才華" },
                { label: "C", text: "皆在篇末以強烈反語諷刺世人盲目追求牡丹般的功名富貴" },
                { label: "D", text: "皆採四字整齊韻文寫成，全篇一韻到底" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "提取兩篇交集：皆為托物言志、皆彰顯君子不隨流俗的高潔品德。",
                  "排除單篇獨有特徵（諸葛廬屬乙文、諷世愛牡丹屬甲文、通篇押韻屬乙文）。"
                ],
                conceptBasis: "雙文本異同歸納與托物言志主旨辨析。",
                optionAnalysis: {
                  A: "正確：兩文皆以具體物象託寓君子人格，同為托物言志經典。",
                  B: "錯誤：僅乙文〈陋室銘〉援引諸葛廬、子雲亭典故。",
                  C: "錯誤：僅甲文〈愛蓮說〉篇末諷刺世人偏愛牡丹。",
                  D: "錯誤：僅乙文通篇押韻，且兩文皆非純四字句。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "修辭與句式判斷",
              stem: "下列各組文句所使用的修辭技巧，何者與「苔痕上階綠，草色入簾青」中的「對偶」相同？",
              options: [
                { label: "A", text: "予獨愛蓮之出淤泥而不染" },
                { label: "B", text: "談笑有鴻儒，往來無白丁" },
                { label: "C", text: "山不在高，有仙則名" },
                { label: "D", text: "蓮之愛，同予者何人" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢核對偶條件：字數相等、結構相同、詞性相對（必要時平仄相對）。",
                  "「談笑（動）有（動）鴻儒（名）」對「往來（動）無（動）白丁（名）」，工整對偶。"
                ],
                conceptBasis: "對偶修辭結構檢核。",
                optionAnalysis: {
                  A: "錯誤：為單句散行，無兩兩相對結構。",
                  B: "正確：「談笑」對「往來」、「有」對「無」、「鴻儒」對「白丁」，為工整對偶。",
                  C: "錯誤：單句「山不在高，有仙則名」須與「水不在深，有龍則靈」合看方成對偶。",
                  D: "錯誤：此為設問（反詰）句，非對偶。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "文言語法辨析 [超綱延伸]",
              stem: "[超綱延伸] 下列各句中的「之」字，何者的語法功能與「孔子云：『何陋之有？』」中的「之」字完全相同？",
              options: [
                { label: "A", text: "水陸草木「之」花" },
                { label: "B", text: "無絲竹「之」亂耳" },
                { label: "C", text: "予獨愛蓮「之」出淤泥而不染" },
                { label: "D", text: "蓮「之」愛，同予者何人（賓語「蓮」提前，表強調）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "判斷題幹「何陋之有」：「之」為賓語前置標誌（提賓助詞），原語序為「有何陋」。",
                  "對照選項：「蓮之愛」原語序為「愛蓮」，將賓語「蓮」提前並加「之」字強調，與「何陋之有」功能完全一致。"
                ],
                conceptBasis: "[超綱延伸] 文言「之」字提賓助詞 vs. 結構助詞辨析。",
                optionAnalysis: {
                  A: "錯誤：為領屬結構助詞，相當於「的」。",
                  B: "錯誤：置於主語「絲竹」與謂語「亂耳」之間，屬取消句子獨立性。",
                  C: "錯誤：置於主語「蓮」與謂語「出淤泥而不染」之間，屬取消句子獨立性。",
                  D: "正確：「蓮之愛」＝「愛蓮」，「之」為賓語前置的提賓助詞，與「何陋之有」同。"
                }
              }
            },
            {
              id: "jh-jh8-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "課外古文延伸 [超綱延伸]",
              passage: {
                title: "《論語・子罕》（節錄）",
                meta: "公版古文｜〈陋室銘〉典故溯源",
                blocks: [
                  {
                    label: "選文",
                    body: "子欲居九夷。或曰：「陋，如之何？」子曰：「君子居之，何陋之有？」"
                  }
                ]
              },
              stem: "[超綱延伸] 劉禹錫在〈陋室銘〉結尾僅引用「何陋之有」，而刻意省去《論語》原文的「君子居之」。從寫作心理與修辭效果來看，這種「截引」手法最精妙之處為何？",
              options: [
                { label: "A", text: "因為劉禹錫忘記《論語》前四字，只好倉促節錄後半句充數" },
                { label: "B", text: "劉禹錫認為自己並非君子，因此刻意刪去以示謙虛退讓" },
                { label: "C", text: "省略「君子居之」使讀者由前文「惟吾德馨」自然補出言外之意，既含蓄不顯狂傲，又暗以君子自許" },
                { label: "D", text: "因為九夷地區地理偏遠，與和州地理位置完全相反，故不可引用前句" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "理解古文「截引（歇後式引用）」修辭：留白給熟悉經典的讀者自行補全。",
                  "若直寫「君子居之」，語氣略顯自誇；省略後由前文德馨、鴻儒、素琴、諸葛廬層層鋪墊，不言君子而君子自見，含蓄有力。"
                ],
                conceptBasis: "[超綱延伸] 古典散文「截引留白」修辭效果分析。",
                optionAnalysis: {
                  A: "錯誤：劉禹錫博學多才，此為高明修辭設計，非遺忘原句。",
                  B: "錯誤：全文以「惟吾德馨」、諸葛廬自比，正是在表達君子自許之志，非否認自身為君子。",
                  C: "正確：準確指出截引留白達成「含蓄自許、餘韻無窮」的最高境界。",
                  D: "錯誤：與地理方位無關，重點在德行能化簡陋為高雅。"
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
          bookLabel: "國中國文",
          track: "必修",
          code: "Ch2",
          title: "近體律詩對仗、平仄與古體詩辨析",
          subtitle: "王維、杜甫、孟浩然公版名作精讀與近體詩格律檢核",
          examTags: ["近體詩格律", "律詩對仗", "平仄押韻", "古體詩辨析", "王維杜甫孟浩然", "情景交融"],
          summary:
            "本單元系統建構唐代「近體詩（律詩、絕句）」與「古體詩」的格律辨識能力，透過王維〈山居秋暝〉、孟浩然〈過故人莊〉、杜甫〈聞官軍收河南河北〉等公版名作，精熟律詩四聯結構、頷頸聯對仗、押韻規則與詩中意境賞析。",
          seniorBridge: {
            title: "高中銜接：唐宋詩歌流派演變與《詩經》《楚辭》古風源流",
            desc: "八年級紮實掌握律詩對仗、平仄與盛唐田園／社會寫實名家風格，直接銜接高中唐詩流派、宋詩理趣與古典詩歌深度鑑賞。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "區分近體詩（絕句、律詩）與古體詩的四大核心差異，認識律詩四聯名稱與基本押韻規則。",
              keyPoints: [
                {
                  heading: "近體詩 vs. 古體詩：四維度快速判別法",
                  content:
                    "唐代將講究嚴格格律的新詩體稱為「近體詩（今體詩）」，分為絕句（4 句）與律詩（8 句），依每句字數再分五言、七言。相較之下，「古體詩（古風）」承襲漢魏自由風格，句數不限（可 6 句、10 句、長篇），字數可為五言、七言或雜言，不講究平仄與對仗，且可以「換韻」、可押仄聲韻。會考判讀一首詩是否為近體詩，只需依序檢查：句數、押韻（不可換韻、押平聲）、平仄與對仗。",
                  formula: "近體詩＝定句（4/8）＋ 定字（5/7）＋ 押平聲一韻到底 ＋ 講平仄 ＋ 律詩頷頸聯必對仗",
                  svgCaption: "古體詩與近體詩（絕句／律詩）格律對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古體詩與近體詩格律對照圖">
  <defs>
    <marker id="jh8-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">古體詩 vs. 近體詩核心格律判別</text>
  <rect x="20" y="44" width="208" height="148" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="124" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">古體詩（古風）</text>
  <text x="32" y="90" font-size="11" fill="#78350f">• 句數：不限（可長可短）</text>
  <text x="32" y="112" font-size="11" fill="#78350f">• 字數：五言、七言或雜言</text>
  <text x="32" y="134" font-size="11" fill="#78350f">• 押韻：平仄皆可，中途可換韻</text>
  <text x="32" y="156" font-size="11" fill="#78350f">• 對仗：不強制要求</text>
  <text x="32" y="178" font-size="11" fill="#78350f">• 平仄：不嚴格拘束</text>
  <rect x="252" y="44" width="208" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="356" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">近體詩（絕句／律詩）</text>
  <text x="264" y="90" font-size="11" fill="#0c4a6e">• 句數：絕句 4 句、律詩 8 句</text>
  <text x="264" y="112" font-size="11" fill="#0c4a6e">• 字數：固定五言或七言</text>
  <text x="264" y="134" font-size="11" fill="#0c4a6e">• 押韻：偶數句押平聲，一韻到底</text>
  <text x="264" y="156" font-size="11" fill="#0c4a6e">• 對仗：律詩頷聯、頸聯必對仗</text>
  <text x="264" y="178" font-size="11" fill="#0c4a6e">• 平仄：講究相對與相黏</text>
  <line x1="228" y1="118" x2="248" y2="118" stroke="#0369a1" stroke-width="1.5" marker-end="url(#jh8-u2-m1)"/>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">秒殺口訣：第一句「可押可不押」，偶數句「必押平聲韻且絕不換韻」</text>
  </g>
</svg>`
                },
                {
                  heading: "律詩四聯結構：首、頷、頸、尾聯與對仗鐵律",
                  content:
                    "一首律詩共 8 句，每 2 句合稱一「聯」，依序名為：首聯（1–2 句，起題點景）、頷聯（3–4 句，承接鋪寫）、頸聯（5–6 句，深化轉折）、尾聯（7–8 句，抒情收結）。其中「頷聯」與「頸聯」必須嚴格對仗——不僅字數相等、詞性相對（名對名、動對動、數對數、色對色），且上下句平仄必須相反；首聯與尾聯則可對可不對。",
                  formula: "首聯（1-2，可對） → 頷聯（3-4，必對） → 頸聯（5-6，必對） → 尾聯（7-8，可對）",
                  svgCaption: "律詩四聯結構與必對仗位置圖（以〈山居秋暝〉為例）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="律詩四聯結構圖">
  <defs>
    <marker id="jh8-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">律詩四聯結構示範：王維〈山居秋暝〉</text>
  <rect x="24" y="38" width="432" height="36" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="36" y="61" font-size="11" font-weight="700" fill="#334155">首聯（1-2）</text>
  <text x="122" y="61" font-size="11" fill="#0f172a">空山新雨後，天氣晚來秋。（韻：秋）</text>
  <text x="444" y="61" text-anchor="end" font-size="10" fill="#64748b">起題・不對</text>
  <rect x="24" y="82" width="432" height="38" rx="6" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
  <text x="36" y="106" font-size="11" font-weight="700" fill="#065f46">頷聯（3-4）</text>
  <text x="122" y="106" font-size="11" fill="#064e3b">明月松間照，清泉石上流。（韻：流）</text>
  <text x="444" y="106" text-anchor="end" font-size="10" font-weight="700" fill="#059669">必對仗 ★</text>
  <rect x="24" y="128" width="432" height="38" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="36" y="152" font-size="11" font-weight="700" fill="#1e40af">頸聯（5-6）</text>
  <text x="122" y="152" font-size="11" fill="#1e3a8a">竹喧歸浣女，蓮動下漁舟。（韻：舟）</text>
  <text x="444" y="152" text-anchor="end" font-size="10" font-weight="700" fill="#2563eb">必對仗 ★</text>
  <rect x="24" y="174" width="432" height="36" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="36" y="197" font-size="11" font-weight="700" fill="#334155">尾聯（7-8）</text>
  <text x="122" y="197" font-size="11" fill="#0f172a">隨意春芳歇，王孫自可留。（韻：留）</text>
  <text x="444" y="197" text-anchor="end" font-size="10" fill="#64748b">抒情・不對</text>
  <g class="svg-anno">
    <rect x="24" y="218" width="432" height="28" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">五律首句不入韻居多；本詩韻腳為「秋、流、舟、留」（偶數句押平聲）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若一首八句五言詩的第 2、4 句押「東」韻，第 6、8 句改押「江」韻，它屬於近體律詩還是古體詩？為什麼？"
            },
            standard: {
              focus: "精讀王維〈山居秋暝〉、孟浩然〈過故人莊〉與杜甫〈聞官軍收河南河北〉，掌握對仗檢核與情景交融分析。",
              keyPoints: [
                {
                  heading: "王維與孟浩然：盛唐山水田園詩的「動靜映襯」",
                  content:
                    "王維（詩佛，蘇軾讚其「詩中有畫，畫中有詩」）與孟浩然並稱「王孟」，為盛唐山水田園詩派代表。〈山居秋暝〉以「明月松間照（靜・視覺），清泉石上流（動・聽覺）」寫自然空靈，再以「竹喧歸浣女，蓮動下漁舟」以動襯靜，先聞竹喧、先見蓮動，才揭曉浣女與漁舟，極具電影鏡頭感。孟浩然〈過故人莊〉則以「綠樹村邊合，青山郭外斜」由近及遠勾勒農村田園，尾聯「待到重陽日，還來就菊花」自然流露真摯不拘束的友情。",
                  formula: "王維〈山居秋暝〉：靜中有動、詩中有畫 ｜ 孟浩然〈過故人莊〉：平淡自然、真摯友誼",
                  svgCaption: "盛唐山水田園詩「王孟」寫景層次比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="王維與孟浩然寫景層次比較圖">
  <defs>
    <marker id="jh8-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">盛唐山水田園派：王維 vs. 孟浩然</text>
  <rect x="20" y="44" width="210" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="125" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">王維〈山居秋暝〉</text>
  <text x="32" y="90" font-size="11" fill="#064e3b">• 稱號：詩佛（詩中有畫）</text>
  <text x="32" y="112" font-size="11" fill="#064e3b">• 季節時間：秋季雨後黃昏</text>
  <text x="32" y="134" font-size="11" fill="#064e3b">• 筆法：以動襯靜、倒裝句法</text>
  <text x="32" y="156" font-size="10" fill="#047857">  （浣女歸而竹喧、漁舟下而蓮動）</text>
  <text x="32" y="178" font-size="11" fill="#064e3b">• 主旨：嚮往隱居山林之清幽</text>
  <rect x="250" y="44" width="210" height="148" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="355" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">孟浩然〈過故人莊〉</text>
  <text x="262" y="90" font-size="11" fill="#78350f">• 風格：平淡清遠、不事雕琢</text>
  <text x="262" y="112" font-size="11" fill="#78350f">• 寫景視角：由近景到遠景</text>
  <text x="262" y="134" font-size="10" fill="#92400e">  （綠樹村邊合 → 青山郭外斜）</text>
  <text x="262" y="156" font-size="11" fill="#78350f">• 農村樂趣：開軒面場圃，把酒話桑麻</text>
  <text x="262" y="178" font-size="11" fill="#78350f">• 主旨：讚美農村風光與真摯友誼</text>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">常考詞解：「就」菊花（欣賞、赴約）；「桑麻」借代農事</text>
  </g>
</svg>`
                },
                {
                  heading: "杜甫〈聞官軍收河南河北〉：生平第一快詩的節奏與情感",
                  content:
                    "杜甫（詩聖，詩風沉鬱頓挫）在安史之亂平定消息傳來時，寫下「生平第一快詩」〈聞官軍收河南河北〉。這首七言律詩打破平日沉鬱，通篇洋溢狂喜：(1)首聯「劍外忽傳收薊北，初聞涕淚滿衣裳」以「喜極而泣」破題；(2)頷聯「卻看妻子愁何在，漫卷詩書喜欲狂」透過全家神態與動作寫狂喜；(3)頸聯「白日放歌須縱酒，青春作伴好還鄉」直抒凱旋返鄉之樂（注意：「青春」指明媚春光，「妻子」指妻子與兒女）；(4)尾聯「即從巴峽穿巫峽，便下襄陽向洛陽」連用四地名與「即從、穿、便下、向」四組快速動詞，以流水對表現歸心似箭的飛馳節奏。",
                  formula: "忽傳喜泣（首） → 妻子漫卷（頷） → 放歌還鄉（頸） → 四地飛馳（尾・流水對）",
                  svgCaption: "杜甫〈聞官軍收河南河北〉情感推進與返鄉路線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="杜甫聞官軍收河南河北路線與節奏圖">
  <defs>
    <marker id="jh8-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">杜甫〈聞官軍收河南河北〉歸心似箭路線圖</text>
  <rect x="20" y="66" width="88" height="54" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="64" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">巴峽</text>
  <text x="64" y="106" text-anchor="middle" font-size="10" fill="#7f1d1d">即從（起程）</text>
  <line x1="108" y1="93" x2="132" y2="93" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jh8-u2-m4)"/>
  <rect x="136" y="66" width="88" height="54" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="180" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">巫峽</text>
  <text x="180" y="106" text-anchor="middle" font-size="10" fill="#7c2d12">穿（順流疾行）</text>
  <line x1="224" y1="93" x2="248" y2="93" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jh8-u2-m4)"/>
  <rect x="252" y="66" width="88" height="54" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="296" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">襄陽</text>
  <text x="296" y="106" text-anchor="middle" font-size="10" fill="#78350f">便下（水路轉陸）</text>
  <line x1="340" y1="93" x2="364" y2="93" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jh8-u2-m4)"/>
  <rect x="368" y="66" width="92" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="414" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">洛陽（故鄉）</text>
  <text x="414" y="106" text-anchor="middle" font-size="10" fill="#14532d">向（直奔家園）</text>
  <rect x="28" y="140" width="424" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="159" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">尾聯特色：「即從巴峽穿巫峽，便下襄陽向洛陽」＝ 流水對＋雙重對仗</text>
  <text x="240" y="175" text-anchor="middle" font-size="10" fill="#475569">上下句語意連貫順接，展現想像中一氣呵成的返鄉狂喜</text>
  <g class="svg-anno">
    <rect x="28" y="196" width="424" height="44" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">古今異義陷阱：「妻子」＝妻子與兒女；「青春」＝明媚春光</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#7f1d1d">「漫卷」＝胡亂捲起（因狂喜無心讀書），非「慢慢捲起」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "杜甫〈聞官軍收河南河北〉中「漫卷詩書喜欲狂」的「漫」字應如何解釋？為什麼不能解作「慢慢地」？"
            },
            advanced: {
              focus: "[超綱延伸] 掌握近體詩「一三五不論，二四六分明」的平仄替換、黏對規則，以及「流水對」與「借對」高階對仗法。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 平仄「對」與「黏」：如何秒驗律詩格律",
                  content:
                    "[超綱延伸] 近體詩的聲律美來自「對」與「黏」兩條法則（主要檢視每句第 2、4、6 字，即「一三五不論，二四六分明」）：(1)「對」指同一聯內，出句（奇數句）與對句（偶數句）的二、四、六字平仄必須相反（平對仄、仄對平）；(2)「黏」指相鄰兩聯之間，下一聯的出句（如第 3 句）必須與上一聯的對句（第 2 句）二、四、六字平仄相同（平黏平、仄黏仄），才能避免整首詩聲調脫節（稱為「失黏」）。",
                  formula: "同聯相反叫「對」（1 vs 2、3 vs 4）｜跨聯相同叫「黏」（2 == 3、4 == 5、6 == 7）",
                  svgCaption: "[超綱延伸] 近體律詩「對」與「黏」平仄結構示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="近體律詩對與黏平仄示意圖">
  <defs>
    <marker id="jh8-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 律詩平仄口訣：同聯相「對」、跨聯相「黏」</text>
  <rect x="34" y="44" width="184" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">第 1 句（出）：（仄）仄平平仄</text>
  <rect x="34" y="88" width="184" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">第 2 句（對）：（平）平仄仄平</text>
  <rect x="34" y="136" width="184" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">第 3 句（出）：（平）平平仄仄</text>
  <rect x="34" y="180" width="184" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">第 4 句（對）：（仄）仄仄平平</text>
  <rect x="256" y="48" width="196" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">「對」＝同聯平仄相反</text>
  <text x="354" y="90" text-anchor="middle" font-size="10" fill="#78350f">1-2 句第 2、4 字：仄平 vs 平仄</text>
  <text x="354" y="106" text-anchor="middle" font-size="10" fill="#78350f">3-4 句第 2、4 字：平仄 vs 仄平</text>
  <rect x="256" y="130" width="196" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">「黏」＝跨聯平仄相同</text>
  <text x="354" y="172" text-anchor="middle" font-size="10" fill="#4c1d95">第 2 句對句 vs 第 3 句出句</text>
  <text x="354" y="188" text-anchor="middle" font-size="10" fill="#4c1d95">第 2 字同「平」，音韻緊密相扣</text>
  <g class="svg-anno">
    <rect x="28" y="222" width="424" height="26" rx="5" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="239" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">國語判平仄簡法：一、二聲多平聲；三、四聲多仄聲（另須留意古入聲字屬仄）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 律詩高階對仗：工對、寬對與流水對",
                  content:
                    "[超綱延伸] 律詩對仗依嚴格程度與語意關係可分三類：(1)「工對」：不僅詞性相同，連詞義門類也精細相對（如天文對天文、顏色對顏色、地名對地名，例「明月松間照，清泉石上流」）；(2)「寬對」：僅要求詞性大類相對，不強求細門類一致；(3)「流水對」：上下兩句並非各自獨立平行，而是存在時間先後、因果或條件順接關係，必須合讀才完整，如杜甫「即從巴峽穿巫峽，便下襄陽向洛陽」及王之渙「欲窮千里目，更上一層樓」，乃對仗中最高妙靈動之格。",
                  formula: "工對（門類精細相對）｜寬對（詞性大類相對）｜流水對（語意因果／時間順接）",
                  svgCaption: "[超綱延伸] 律詩對仗三格分類與實例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="律詩對仗三格分類圖">
  <defs>
    <marker id="jh8-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#be185d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 律詩進階對仗：工對、寬對與流水對</text>
  <rect x="20" y="46" width="138" height="136" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="89" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">工對</text>
  <text x="89" y="94" text-anchor="middle" font-size="10" fill="#1e3a8a">詞性＋小類皆相對</text>
  <text x="89" y="118" text-anchor="middle" font-size="10" fill="#1e3a8a">綠樹村邊合</text>
  <text x="89" y="136" text-anchor="middle" font-size="10" fill="#1e3a8a">青山郭外斜</text>
  <text x="89" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">色對色・景對景</text>
  <rect x="171" y="46" width="138" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">寬對</text>
  <text x="240" y="94" text-anchor="middle" font-size="10" fill="#78350f">僅詞性大類相對</text>
  <text x="240" y="118" text-anchor="middle" font-size="10" fill="#78350f">白日放歌須縱酒</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#78350f">青春作伴好還鄉</text>
  <text x="240" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">自然流暢不板滯</text>
  <rect x="322" y="46" width="138" height="136" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="391" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">流水對 ★</text>
  <text x="391" y="94" text-anchor="middle" font-size="10" fill="#831843">上下句語意順接</text>
  <text x="391" y="118" text-anchor="middle" font-size="10" fill="#831843">即從巴峽穿巫峽</text>
  <text x="391" y="136" text-anchor="middle" font-size="10" fill="#831843">便下襄陽向洛陽</text>
  <text x="391" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#be185d">一氣呵成不可倒置</text>
  <g class="svg-anno">
    <rect x="28" y="198" width="424" height="42" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">考點提醒：流水對上下句有先後順序，對調後語意就不通</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#064e3b">（例：「便下襄陽向洛陽」絕不能排在「即從巴峽穿巫峽」之前）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 判斷「欲窮千里目，更上一層樓」屬於工對、寬對還是流水對？請從語意邏輯說明理由。"
            }
          },
          confusions: [
            {
              title: "近體詩押韻與對仗常見迷思排雷",
              compareTable: {
                headers: ["常見迷思", "正確格律事實", "實例印證"],
                rows: [
                  ["近體詩每一句都要押韻", "錯！偶數句必押韻，第一句可押可不押，其餘奇數句絕不押韻", "〈山居秋暝〉押 2、4、6、8 句（秋、流、舟、留）"],
                  ["律詩四聯全都要對仗", "錯！僅頷聯（3-4）、頸聯（5-6）必對仗，首尾聯自由", "〈過故人莊〉首聯與尾聯皆不對仗"],
                  ["只要是 8 句五言詩就是五言律詩", "錯！須同時檢查是否押平聲一韻到底、講平仄且頷頸聯對仗", "若換韻或頷頸聯不對仗，則屬五言古詩"],
                  ["國語讀一二聲就一定是平聲", "不全對！部分「古入聲字」今讀二聲（如竹、白、國、直），在格律上屬仄聲", "「竹喧」之「竹」在古代為入聲（仄聲）"]
                ]
              },
              trapAlert: "會考排句題（重組律詩詩句）必考兩招：(1)先找韻腳鎖定第 2、4、6、8 句；(2)找對仗工整的兩組配成頷聯與頸聯！"
            },
            {
              title: "唐詩名家稱號與流派風格對照",
              compareTable: {
                headers: ["詩人", "尊稱／並稱", "代表詩派與核心風格"],
                rows: [
                  ["王維", "詩佛／與孟浩然並稱「王孟」", "山水田園詩派；詩中有畫，空靈禪意"],
                  ["孟浩然", "孟襄陽／「王孟」", "山水田園詩派；清淡自然，不事雕琢"],
                  ["杜甫", "詩聖／與李白並稱「李杜」", "社會寫實詩派；沉鬱頓挫，作品稱「詩史」"],
                  ["李白", "詩仙／「李杜」", "浪漫詩派；豪放飄逸，想像瑰麗"]
                ]
              },
              trapAlert: "切勿混淆「王孟」（王維、孟浩然，盛唐田園）與「高岑」（高適、岑參，盛唐邊塞）；杜甫雖以沉鬱頓挫著稱，〈聞官軍收河南河北〉卻是狂喜明快的「生平第一快詩」。"
            }
          ],
          questions: [
            {
              id: "jh-jh8-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考格律基礎題",
              stem: "關於唐代近體「律詩」的格律規範，下列敘述何者完全正確？",
              options: [
                { label: "A", text: "全詩共八句，偶數句必須押平聲韻且不可換韻，頷聯與頸聯必須對仗" },
                { label: "B", text: "全詩共四句，第一、三句必須押仄聲韻，且中途可視情緒自由換韻" },
                { label: "C", text: "全詩共八句，首聯與尾聯必須嚴格對仗，頷聯與頸聯則可自由散行" },
                { label: "D", text: "全詩字數不限，只要每句皆為五字或七字即可稱為近體律詩" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對律詩四大要素：八句、偶數句押平聲一韻到底（首句可押可不押）、頷聯（3-4）與頸聯（5-6）必對仗、講究平仄。"
                ],
                conceptBasis: "近體律詩基本格律規則。",
                optionAnalysis: {
                  A: "正確：完整準確描述律詩句數、押韻與對仗鐵律。",
                  B: "錯誤：四句為絕句，且近體詩須押平聲韻、不可換韻。",
                  C: "錯誤：必對仗的是頷聯與頸聯，首尾聯則可對可不對。",
                  D: "錯誤：律詩限定八句，且須兼顧平仄、押韻與對仗，非僅字數五七言。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "詩歌體裁判別",
              stem: "小華整理筆記時遇到一首十句的五言詩，且讀到第六句時更換了新的韻腳，全詩亦無對仗。這首詩最可能屬於下列何種體裁？",
              options: [
                { label: "A", text: "五言絕句" },
                { label: "B", text: "五言古詩（古體詩）" },
                { label: "C", text: "五言律詩" },
                { label: "D", text: "七言律詩" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依據三大特徵：句數十句（非 4 或 8 句）、中途換韻、無對仗，完全符合「古體詩」自由不拘格律的特色。",
                  "每句五字，故為五言古詩。"
                ],
                conceptBasis: "古體詩與近體詩的體裁判別。",
                optionAnalysis: {
                  A: "錯誤：五言絕句固定四句且不可換韻。",
                  B: "正確：句數不限、可換韻、不求對仗，且每句五字，為五言古詩。",
                  C: "錯誤：五言律詩固定八句、一韻到底且頷頸聯必對仗。",
                  D: "錯誤：句數與字數均不符。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "名篇賞析",
              passage: {
                title: "王維〈山居秋暝〉",
                meta: "公版古詩｜盛唐五言律詩",
                blocks: [
                  {
                    label: "選文",
                    body: "空山新雨後，天氣晚來秋。明月松間照，清泉石上流。竹喧歸浣女，蓮動下漁舟。隨意春芳歇，王孫自可留。"
                  }
                ]
              },
              stem: "關於王維〈山居秋暝〉的賞析，下列敘述何者最為適切？",
              options: [
                { label: "A", text: "「空山新雨後」寫出深山荒涼死寂、毫無人煙，流露詩人孤獨寂寞之感" },
                { label: "B", text: "「明月松間照，清泉石上流」全篇皆為靜態視覺描寫，未涉及任何聽覺感受" },
                { label: "C", text: "「竹喧歸浣女，蓮動下漁舟」採倒裝句法，先寫竹喧與蓮動，再點出浣女與漁舟，以動襯靜而充滿生機" },
                { label: "D", text: "「王孫自可留」化用典故，勸戒遠遊的貴族子弟應早日返回長安追求功名" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢核「竹喧歸浣女，蓮動下漁舟」：正常語序為「浣女歸而竹喧，漁舟下而蓮動」，先聞其聲、見其動，再見其人，是極高明的以動襯靜。",
                  "檢核尾聯：「王孫自可留」反用《楚辭・招隱士》「王孫歸來兮，山中不可以久留」，表達自己樂於留居山中。"
                ],
                conceptBasis: "王維〈山居秋暝〉以動襯靜與反用典故分析。",
                optionAnalysis: {
                  A: "錯誤：「空山」形容幽靜開闊，後文有浣女、漁舟，充滿純樸生機，非孤獨死寂。",
                  B: "錯誤：「清泉石上流」兼具動態與流水潺潺的聽覺之美。",
                  C: "正確：精準分析倒裝結構與以動襯靜的生動畫面感。",
                  D: "錯誤：「王孫自可留」是反用典故，表達詩人想留在山中歸隱，非返回長安求功名。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "名篇賞析",
              passage: {
                title: "孟浩然〈過故人莊〉",
                meta: "公版古詩｜盛唐五言律詩",
                blocks: [
                  {
                    label: "選文",
                    body: "故人具雞黍，邀我至田家。綠樹村邊合，青山郭外斜。開軒面場圃，把酒話桑麻。待到重陽日，還來就菊花。"
                  }
                ]
              },
              stem: "關於孟浩然〈過故人莊〉的詩意與字詞理解，下列何者錯誤？",
              options: [
                { label: "A", text: "「綠樹村邊合，青山郭外斜」由近景村邊綠樹推展至遠景城外青山，構成層次分明的田園畫卷" },
                { label: "B", text: "「把酒話桑麻」中的「桑麻」運用借代修辭，泛指農村耕作與家常農事" },
                { label: "C", text: "「待到重陽日，還來就菊花」中的「就」字意為成就、完成，指要來完成種植菊花的工作" },
                { label: "D", text: "本詩韻腳為「家、斜、麻、花」，押平聲韻且一韻到底，頷聯與頸聯皆工整對仗" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」選項。",
                  "「還來就菊花」的「就」是「趨近、欣賞（赴約賞菊）」之意，展現不須主人再邀、自訂重陽之約的真摯友誼。"
                ],
                conceptBasis: "〈過故人莊〉字詞釋義、寫景順序與借代修辭。",
                optionAnalysis: {
                  A: "不選（正確）：村邊為近景、郭外為遠景，空間層次分明。",
                  B: "不選（正確）：以桑樹與麻類作物借代農事。",
                  C: "正確（本項敘述錯誤）：「就」為接近、欣賞之意，非成就或種植工作。",
                  D: "不選（正確）：「斜」古音近ㄒㄧㄚˊ，與家、麻、花同押麻韻，符合五言律詩格律。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "律詩重組與對仗",
              passage: {
                title: "杜甫〈聞官軍收河南河北〉（節選挖空）",
                meta: "公版古詩｜盛唐七言律詩",
                blocks: [
                  {
                    label: "選文",
                    body: "劍外忽傳收薊北，初聞涕淚滿衣裳。卻看妻子愁何在，漫卷詩書喜欲狂。（甲）白日放歌須縱酒，（乙）＿＿＿＿＿＿＿。即從巴峽穿巫峽，便下襄陽向洛陽。"
                  }
                ]
              },
              stem: "依據七言律詩的對仗與押韻規則，上文（乙）處應填入下列哪一句最為正確？",
              options: [
                { label: "A", text: "青春作伴好還鄉" },
                { label: "B", text: "好向青春伴還鄉" },
                { label: "C", text: "春風伴我歸故里" },
                { label: "D", text: "萬里悲秋常作客" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對韻腳：本詩押「ㄤ」韻（裳、狂、陽），故（乙）末字必押「ㄤ」韻，排除 C（里）、D（客）。",
                  "核對詞性對仗：（甲）「白日（名）放歌（動賓）須（副）縱酒（動賓）」，對應「青春（名）作伴（動賓）好（副）還鄉（動賓）」，結構完全匹配。"
                ],
                conceptBasis: "律詩頸聯對仗結構與押韻規則檢核。",
                optionAnalysis: {
                  A: "正確：既押「ㄤ」韻（鄉），又與「白日放歌須縱酒」詞性結構精準對仗。",
                  B: "錯誤：語序顛倒，與出句詞性結構不對仗。",
                  C: "錯誤：末字「里」為仄聲且不押「ㄤ」韻。",
                  D: "錯誤：末字「客」不押韻，且此句出於杜甫〈登高〉，情緒悲涼與本詩狂喜相反。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "古今異義辨析",
              stem: "關於杜甫〈聞官軍收河南河北〉中詞語的解釋，下列何者完全正確？",
              options: [
                { label: "A", text: "「妻子」：僅指詩人的配偶，不包含兒女" },
                { label: "B", text: "「漫卷」：緩慢而仔細地捲起收藏" },
                { label: "C", text: "「白日」：大白天裡（與平日夜間飲酒不同，凸顯狂喜）" },
                { label: "D", text: "「青春」：指詩人正值二十歲的年輕歲月" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項核對古今異義詞：「妻子」＝妻子與兒女；「漫卷」＝隨意胡亂捲起；「青春」＝明媚春光（杜甫寫此詩時已五十餘歲）。",
                  "「白日放歌須縱酒」指大白天就高歌暢飲，足見欣喜若狂。"
                ],
                conceptBasis: "杜甫〈聞官軍收河南河北〉古今異義詞精準辨析。",
                optionAnalysis: {
                  A: "錯誤：文言「妻子」為偏義以外的並列複合詞，指妻子與兒女。",
                  B: "錯誤：「漫」為隨意、胡亂之意，表現急於收拾返鄉的狂喜。",
                  C: "正確：「白日」即大白天，平日少見白天縱酒放歌，更顯喜悅破表。",
                  D: "錯誤：此時杜甫已年過半百，「青春」指萬物萌發的明媚春光。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "格律對黏判讀 [超綱延伸]",
              stem: "[超綱延伸] 若一首五言律詩的第 2 句（首聯對句）平仄為「平平仄仄平」，依據近體詩「同聯相對、跨聯相黏」的聲律規則，第 3 句（頷聯出句）的第 2 字與第 4 字平仄應為下列何者？",
              options: [
                { label: "A", text: "第 2 字為仄、第 4 字為平" },
                { label: "B", text: "第 2 字為平、第 4 字為平" },
                { label: "C", text: "第 2 字為仄、第 4 字為仄" },
                { label: "D", text: "第 2 字為平、第 4 字為仄" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "套用「跨聯相黏」規則：第 3 句（頷聯出句）必須與第 2 句（首聯對句）的第 2、4 字平仄相同。",
                  "第 2 句「平『平』仄『仄』平」中，第 2 字為平、第 4 字為仄，故第 3 句第 2 字為平、第 4 字為仄（標準句式為「平平平仄仄」）。"
                ],
                conceptBasis: "[超綱延伸] 近體詩「相黏」平仄推導。",
                optionAnalysis: {
                  A: "錯誤：此為「相對」而非「相黏」，會導致失黏。",
                  B: "錯誤：同一句第 2 與第 4 字不可同平，違反交替律。",
                  C: "錯誤：同一句第 2 與第 4 字不可同仄。",
                  D: "正確：與第 2 句第 2、4 字「平、仄」完全相黏。"
                }
              }
            },
            {
              id: "jh-jh8-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "對仗分類辨析 [超綱延伸]",
              stem: "[超綱延伸] 古典詩學稱上下句語意一氣貫通、具時間先後或因果條件關係的對仗為「流水對」。下列哪一組詩句最符合「流水對」的特徵？",
              options: [
                { label: "A", text: "明月松間照，清泉石上流" },
                { label: "B", text: "綠樹村邊合，青山郭外斜" },
                { label: "C", text: "竹喧歸浣女，蓮動下漁舟" },
                { label: "D", text: "即從巴峽穿巫峽，便下襄陽向洛陽" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢核上下句是否具「不可倒置的先後順序或因果順接」。",
                  "A、B、C 三組皆為平行並列寫景（工對）；唯 D 組以「即從……便下……」串起由四川巴峽、巫峽東出湖北襄陽、北上河南洛陽的連續行程，屬典型流水對。"
                ],
                conceptBasis: "[超綱延伸] 律詩「流水對」與「並列工對」辨析。",
                optionAnalysis: {
                  A: "錯誤：為靜月與流泉的平行並列工對。",
                  B: "錯誤：為近景綠樹與遠景青山的空間並列工對。",
                  C: "錯誤：為浣女與漁舟的平行並列工對。",
                  D: "正確：具明確行程先後與「即……便……」順接邏輯，為經典流水對。"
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
          bookLabel: "國中國文",
          track: "必修",
          code: "Ch3",
          title: "說明文結構與圖表資訊判讀",
          subtitle: "說明方法辨識、非連續性文本圖表交叉比對與因果檢核",
          examTags: ["說明文結構", "說明方法", "圖表資訊判讀", "非連續性文本", "因果檢核", "會考素養題"],
          summary:
            "本單元對準國中教育會考占比極高的「說明文與非連續性圖表文本」，系統訓練六大說明方法（定義、分類、舉例、數據、比較、譬喻）、說明順序（時間、空間、邏輯）、圖表數據交叉驗證與「相關 vs. 因果」邏輯排雷。",
          seniorBridge: {
            title: "高中銜接：現代跨領域科普長文閱讀與國寫知性統整判讀",
            desc: "八年級練就說明結構拆解與圖表交叉檢核功力，無縫銜接高中學測非連續性文本、跨科科普素養題與國寫知性題資訊統整。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "辨識說明文六大常見說明方法與三大說明順序，讀懂「客觀準確」的說明語言特色。",
              keyPoints: [
                {
                  heading: "說明文六大核心說明方法與辨識訊號詞",
                  content:
                    "說明文以「客觀傳遞知識、解說事物特徵或原理」為目的，常用六大方法：(1)下定義：用簡明判斷句揭示本質（訊號詞：是指、即為）；(2)分類別：依標準分門別類（可分為、主要包含）；(3)舉例子：舉具體實例佐證（例如、譬如）；(4)列數據：以精確數字或比例量化（約占 60%、高達 3 倍）；(5)作比較：將兩者並列凸顯差異（相較於、比……高出）；(6)打比方（譬喻）：借熟悉事物比擬抽象原理（宛如、好比）。",
                  formula: "六大說明法：下定義・分類別・舉例子・列數據・作比較・打比方",
                  svgCaption: "說明文六大說明方法與訊號詞速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="說明文六大說明方法速查圖">
  <defs>
    <marker id="jh8-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">說明文六大說明方法與訊號詞</text>
  <rect x="20" y="40" width="140" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="90" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 下定義</text>
  <text x="90" y="80" text-anchor="middle" font-size="10" fill="#0c4a6e">揭示事物本質</text>
  <text x="90" y="96" text-anchor="middle" font-size="10" fill="#0369a1">訊號：是指、即為</text>
  <rect x="170" y="40" width="140" height="68" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 分類別</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#14532d">依標準條理劃分</text>
  <text x="240" y="96" text-anchor="middle" font-size="10" fill="#166534">訊號：分為、包括</text>
  <rect x="320" y="40" width="140" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 舉例子</text>
  <text x="390" y="80" text-anchor="middle" font-size="10" fill="#78350f">以具體案例佐證</text>
  <text x="390" y="96" text-anchor="middle" font-size="10" fill="#92400e">訊號：例如、以…為例</text>
  <rect x="20" y="120" width="140" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="90" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">4. 列數據</text>
  <text x="90" y="160" text-anchor="middle" font-size="10" fill="#4c1d95">精確量化增可信度</text>
  <text x="90" y="176" text-anchor="middle" font-size="10" fill="#5b21b6">訊號：%、倍、公尺</text>
  <rect x="170" y="120" width="140" height="68" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">5. 作比較</text>
  <text x="240" y="160" text-anchor="middle" font-size="10" fill="#7f1d1d">並置對照顯差異</text>
  <text x="240" y="176" text-anchor="middle" font-size="10" fill="#991b1b">訊號：相較於、勝過</text>
  <rect x="320" y="120" width="140" height="68" rx="7" fill="#fce7f3" stroke="#db2777"/>
  <text x="390" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">6. 打比方</text>
  <text x="390" y="160" text-anchor="middle" font-size="10" fill="#831843">化抽象為具體形象</text>
  <text x="390" y="176" text-anchor="middle" font-size="10" fill="#9d174d">訊號：宛如、好比</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="40" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">準確性修飾語考點：「約、多數、目前已知」不可隨意刪去</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#475569">刪去限定詞會讓客觀科學敘述變成以偏概全的絕對斷言</text>
  </g>
</svg>`
                },
                {
                  heading: "三大說明順序與總分總結構",
                  content:
                    "優秀的說明文必有清晰條理，常見三大說明順序：(1)時間順序：依歷史演變、生長階段或製作步驟推進；(2)空間順序：由外而內、由上而下、由遠而近介紹建築或器物；(3)邏輯順序：依「現象→成因」、「整體→局部」、「主要→次要」或「概括→具體（總—分—總）」推演。閱讀時先抓每段首句（主題句），就能瞬間畫出全篇大綱。",
                  formula: "時間順序（演變步驟）｜空間順序（方位層次）｜邏輯順序（因果・總分總）",
                  svgCaption: "說明文三大說明順序與總分總架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="說明文三大說明順序圖">
  <defs>
    <marker id="jh8-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">說明文結構：總—分—總 與三大說明順序</text>
  <rect x="140" y="40" width="200" height="34" rx="7" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">總起：點出說明對象與核心特徵</text>
  <line x1="176" y1="74" x2="90" y2="102" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh8-u3-m2)"/>
  <line x1="240" y1="74" x2="240" y2="102" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh8-u3-m2)"/>
  <line x1="304" y1="74" x2="390" y2="102" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh8-u3-m2)"/>
  <rect x="20" y="106" width="140" height="72" rx="7" fill="#ffffff" stroke="#0284c7"/>
  <text x="90" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">時間順序</text>
  <text x="90" y="148" text-anchor="middle" font-size="10" fill="#475569">古→今／先→後</text>
  <text x="90" y="166" text-anchor="middle" font-size="10" fill="#475569">例：造紙流程演變</text>
  <rect x="170" y="106" width="140" height="72" rx="7" fill="#ffffff" stroke="#16a34a"/>
  <text x="240" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">空間順序</text>
  <text x="240" y="148" text-anchor="middle" font-size="10" fill="#475569">外→內／上→下</text>
  <text x="240" y="166" text-anchor="middle" font-size="10" fill="#475569">例：古蹟建築導覽</text>
  <rect x="320" y="106" width="140" height="72" rx="7" fill="#ffffff" stroke="#d97706"/>
  <text x="390" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">邏輯順序</text>
  <text x="390" y="148" text-anchor="middle" font-size="10" fill="#475569">現象→成因／主→次</text>
  <text x="390" y="166" text-anchor="middle" font-size="10" fill="#475569">例：氣候變遷原理</text>
  <g class="svg-anno">
    <rect x="64" y="198" width="352" height="40" rx="7" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">總結：歸納價值、影響或未來展望</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">會考速讀法：圈出「首先、其次、此外、總而言之」定位段落層次</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "說明文寫「目前已知約有七成以上的海洋塑膠微粒來自陸地」，若把「目前已知」與「約」刪除，會造成什麼問題？"
            },
            standard: {
              focus: "精熟會考非連續性文本（長條圖、折線圖、圓餅圖、流程表）的四步判讀法與文字交叉驗證。",
              keyPoints: [
                {
                  heading: "非連續性圖表判讀四步驟：標題、座標、單位與註腳",
                  content:
                    "會考國文常將文字說明與統計圖表並置，命題陷阱多藏在細節裡。判讀圖表務必依四步檢核：(1)看標題：鎖定調查對象、時間與地區範圍；(2)看座標與圖例：區分橫軸（時間／類別）與縱軸（數值／比例），並確認圖例對應哪條線或哪組柱狀；(3)看單位與比例尺：注意「萬人 vs. 千人」、「百分比 vs. 絕對人數」以及縱軸是否非從 0 起跳（避免視覺誇大）；(4)看表末註腳：常暗藏排除條件或複選說明（例如「本題為複選，總和超過 100%」）。",
                  formula: "圖表判讀 SOP：1.標題範圍 → 2.軸線圖例 → 3.單位與起點 → 4.註腳例外",
                  svgCaption: "會考非連續性統計圖表四步檢核示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非連續性統計圖表四步檢核圖">
  <defs>
    <marker id="jh8-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">統計圖表判讀 SOP（會考防雷指南）</text>
  <rect x="24" y="44" width="210" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="129" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">① 標題：某校借書量（單位：百本）</text>
  <line x1="52" y1="158" x2="216" y2="158" stroke="#334155" stroke-width="1.5"/>
  <line x1="52" y1="74" x2="52" y2="158" stroke="#334155" stroke-width="1.5"/>
  <rect x="70" y="118" width="28" height="40" fill="#60a5fa"/>
  <rect x="116" y="92" width="28" height="66" fill="#2563eb"/>
  <rect x="162" y="106" width="28" height="52" fill="#1d4ed8"/>
  <text x="84" y="172" text-anchor="middle" font-size="10" fill="#334155">七年級</text>
  <text x="130" y="172" text-anchor="middle" font-size="10" fill="#334155">八年級</text>
  <text x="176" y="172" text-anchor="middle" font-size="10" fill="#334155">九年級</text>
  <text x="44" y="84" text-anchor="end" font-size="9" fill="#475569">8</text>
  <text x="44" y="122" text-anchor="end" font-size="9" fill="#475569">4</text>
  <text x="44" y="158" text-anchor="end" font-size="9" fill="#475569">0</text>
  <rect x="252" y="44" width="204" height="142" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="264" y="66" font-size="11" font-weight="700" fill="#1e40af">必查四大陷阱：</text>
  <text x="264" y="90" font-size="10" fill="#1e3a8a">① 標題範圍：是否限特定年分／地區</text>
  <text x="264" y="114" font-size="10" fill="#1e3a8a">② 座標圖例：莫把兩組數列看反</text>
  <text x="264" y="138" font-size="10" fill="#1e3a8a">③ 單位倍率：「百本」≠「本」</text>
  <text x="264" y="162" font-size="10" fill="#1e3a8a">④ 註腳附註：單選／複選與排除條件</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">高頻陷阱：比例上升 ≠ 絕對數量增加（須確認母數是否改變）</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#7f1d1d">例：A 店市占率由 20% 升至 25%，但若整體市場腰斬，A 店實際銷量反降</text>
  </g>
</svg>`
                },
                {
                  heading: "文字與圖表交叉檢核：排除「無中生有」與「偷換概念」",
                  content:
                    "會考閱讀題常要求選出「最符合本文與圖表敘述」的選項。常見四大錯誤選項類型：(1)無中生有：加入原文與圖表皆未提及的原因或預測；(2)以偏概全：把「部分、多數」偷換成「全部、必然」；(3)張冠李戴：將甲類別的數據套用到乙類別，或把「成長率最高」誤寫成「總量最高」；(4)因果倒置：把結果說成原因，或強行在兩個無直接因果的數據間建立因果鏈。",
                  formula: "選項四雷：無中生有・以偏概全・張冠李戴（成長率≠總量）・因果倒置",
                  svgCaption: "會考圖文交叉判讀四大干擾選項類型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圖文交叉判讀四大干擾選項圖">
  <defs>
    <marker id="jh8-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考圖文選項排雷：四大常見干擾設計</text>
  <rect x="24" y="44" width="208" height="68" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="128" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">1. 無中生有（過度推論）</text>
  <text x="128" y="85" text-anchor="middle" font-size="10" fill="#7f1d1d">自行腦補文中未提的成因或未來預測</text>
  <text x="128" y="101" text-anchor="middle" font-size="10" fill="#991b1b">解法：只認文本與圖表明載證據</text>
  <rect x="248" y="44" width="208" height="68" rx="7" fill="#ffedd5" stroke="#ea580c"/>
  <text x="352" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">2. 以偏概全（極端化）</text>
  <text x="352" y="85" text-anchor="middle" font-size="10" fill="#7c2d12">把「多數／可能」偷換成「所有／必然」</text>
  <text x="352" y="101" text-anchor="middle" font-size="10" fill="#9a3412">解法：圈出絕對限定詞反查原文</text>
  <rect x="24" y="124" width="208" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="128" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 張冠李戴（概念混淆）</text>
  <text x="128" y="165" text-anchor="middle" font-size="10" fill="#78350f">混淆「成長率」與「總量」、甲乙對象</text>
  <text x="128" y="181" text-anchor="middle" font-size="10" fill="#92400e">解法：逐字比對主語與指標名稱</text>
  <rect x="248" y="124" width="208" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="352" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">4. 因果倒置／強加因果</text>
  <text x="352" y="165" text-anchor="middle" font-size="10" fill="#4c1d95">把並列現象或結果硬說成原因</text>
  <text x="352" y="181" text-anchor="middle" font-size="10" fill="#5b21b6">解法：畫出文本因果箭頭核對方向</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="36" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">黃金準則：選項即使符合日常常識，只要文本與圖表未提及仍不可選</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某圖表顯示 2020–2024 年甲產品市占率由 15% 升至 20%，乙產品由 40% 降至 35%。能否據此推論「甲產品 2024 年的銷售總額大於 2020 年」？為什麼？"
            },
            advanced: {
              focus: "[超綱延伸] 辨識數據解讀中的「相關不等於因果」、「第三變數」與「截斷縱軸視覺誤導」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 因果檢核：相關性 vs. 第三變數干擾",
                  content:
                    "[超綱延伸] 統計圖表常顯示兩條曲線同步上升（正相關），但「同時發生」絕不等於「甲導致乙」。常見兩種邏輯誤判：(1)第三變數（混淆因子）：例如「夏季冷飲銷量」與「海邊溺水人數」高度正相關，真正驅動兩者的共同原因是第三變數「氣溫升高」，而非喝冷飲造成溺水；(2)反向因果：例如「閱讀課外書多的學生國文成績較高」，究竟是閱讀提升成績，還是原本語文能力強的學生更喜歡閱讀，抑或兩者互相促進，必須透過控制變因實驗才能確認。",
                  formula: "A 與 B 同步變化 ≠ A 導致 B（須檢核：第三變數 C 或反向因果 B → A）",
                  svgCaption: "[超綱延伸] 正相關與第三變數因果檢核圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正相關與第三變數因果檢核圖">
  <defs>
    <marker id="jh8-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jh8-u3-m5r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 相關不等於因果：第三變數檢核模型</text>
  <rect x="164" y="42" width="152" height="44" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.8"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">第三變數 C（真因）</text>
  <text x="240" y="79" text-anchor="middle" font-size="10" fill="#064e3b">例：夏季氣溫升高</text>
  <line x1="204" y1="86" x2="112" y2="128" stroke="#059669" stroke-width="1.8" marker-end="url(#jh8-u3-m5)"/>
  <line x1="276" y1="86" x2="368" y2="128" stroke="#059669" stroke-width="1.8" marker-end="url(#jh8-u3-m5)"/>
  <rect x="28" y="132" width="152" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="104" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">現象 A</text>
  <text x="104" y="171" text-anchor="middle" font-size="10" fill="#0c4a6e">冷飲銷量大幅增加</text>
  <rect x="300" y="132" width="152" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="376" y="153" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">現象 B</text>
  <text x="376" y="171" text-anchor="middle" font-size="10" fill="#0c4a6e">海邊戲水溺水數上升</text>
  <line x1="184" y1="156" x2="294" y2="156" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#jh8-u3-m5r)"/>
  <text x="240" y="149" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">偽因果（僅為正相關）</text>
  <g class="svg-anno">
    <rect x="28" y="198" width="424" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">媒體識讀檢核：看見「數據同步上升」時，先問有無共同第三變數</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">唯有排除干擾因子並確認時間先後，方可宣稱因果關係</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 媒體圖表的視覺操弄：截斷縱軸與樣本偏差",
                  content:
                    "[超綱延伸] 商業廣告或新聞資訊圖表有時會暗藏視覺誤導：(1)截斷縱軸：將長條圖縱軸起點設為 90% 而非 0%，使 92% 與 96% 看似相差三倍，誇大微幅領先；(2)樣本偏差：僅在網路論壇調查「民眾是否習慣網購」，自然得出極高比例，卻無法代表全體國民（遺漏不常上網的高齡族群）。具備批判性閱讀素養，就能在圖表光鮮的外表下看穿數據真相。",
                  formula: "批判圖表二檢核：縱軸起點是否為 0（防視覺誇大）＋ 抽樣母體是否具代表性（防樣本偏差）",
                  svgCaption: "[超綱延伸] 截斷縱軸視覺誤導對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="截斷縱軸視覺誤導對照圖">
  <defs>
    <marker id="jh8-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 相同數據（92% vs 96%）的兩種畫法</text>
  <rect x="20" y="42" width="208" height="146" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="124" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">誤導版：縱軸從 90% 起跳</text>
  <line x1="56" y1="162" x2="204" y2="162" stroke="#334155" stroke-width="1.5"/>
  <line x1="56" y1="74" x2="56" y2="162" stroke="#334155" stroke-width="1.5"/>
  <text x="50" y="82" text-anchor="end" font-size="9" fill="#475569">98%</text>
  <text x="50" y="162" text-anchor="end" font-size="9" fill="#dc2626" font-weight="700">90%</text>
  <rect x="82" y="140" width="34" height="22" fill="#f87171"/>
  <rect x="144" y="96" width="34" height="66" fill="#dc2626"/>
  <text x="99" y="176" text-anchor="middle" font-size="10" fill="#7f1d1d">甲 92%</text>
  <text x="161" y="176" text-anchor="middle" font-size="10" fill="#7f1d1d">乙 96%</text>
  <rect x="252" y="42" width="208" height="146" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="356" y="61" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">誠實版：縱軸從 0% 起跳</text>
  <line x1="288" y1="162" x2="436" y2="162" stroke="#334155" stroke-width="1.5"/>
  <line x1="288" y1="74" x2="288" y2="162" stroke="#334155" stroke-width="1.5"/>
  <text x="282" y="82" text-anchor="end" font-size="9" fill="#475569">100%</text>
  <text x="282" y="162" text-anchor="end" font-size="9" fill="#059669" font-weight="700">0%</text>
  <rect x="314" y="84" width="34" height="78" fill="#34d399"/>
  <rect x="376" y="80" width="34" height="82" fill="#059669"/>
  <text x="331" y="176" text-anchor="middle" font-size="10" fill="#064e3b">甲 92%</text>
  <text x="393" y="176" text-anchor="middle" font-size="10" fill="#064e3b">乙 96%</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">視覺警覺：左圖看似乙為甲之 3 倍，實則兩者差距僅 4 個百分點</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#4c1d95">判讀長條圖時務必先掃描縱軸起點刻度！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 某飲料商在自家官網發起網路投票，結果 95% 投票者表示「每週都會喝手搖飲」，廣告據此宣稱「全臺九成五民眾每週喝手搖飲」。這項推論犯了什麼統計盲點？"
            }
          },
          confusions: [
            {
              title: "說明文常見「說明方法」易混淆組辨析",
              compareTable: {
                headers: ["易混淆組", "核心區別", "例句對照"],
                rows: [
                  ["下定義 vs. 打比方", "下定義用嚴密邏輯揭示本質；打比方用形象譬喻助理解", "定義：地震是指地殼能量釋放的震動／比方：地球板塊宛如拼圖"],
                  ["作比較 vs. 列數據", "作比較強調兩物對照高低優劣；列數據強調客觀量化；常合併使用", "比較：高鐵比傳統火車快得多／合併：高鐵時速 300 公里，為傳統火車 3 倍"],
                  ["分類別 vs. 舉例子", "分類別是將整體依標準切分為數類；舉例子是挑一兩個具體代表", "分類：垃圾分為一般、資源、廚餘三類／舉例：例如寶特瓶屬資源回收"]
                ]
              },
              trapAlert: "單一句子常同時混用兩種說明方法（例如「藍鯨體重達 150 噸，約相當於 30 頭非洲象」同時用了列數據與作比較），作答時須看清選項是否涵蓋主要手法。"
            },
            {
              title: "統計圖表選型與適用情境對照",
              compareTable: {
                headers: ["圖表類型", "最適合呈現的資訊", "判讀核心重點"],
                rows: [
                  ["長條圖", "不同類別間的數值大小比較", "留意縱軸是否從 0 開始、單位倍率"],
                  ["折線圖", "隨時間推移的變化趨勢與增減幅度", "留意斜率（陡峭代表變化劇烈）與轉折點"],
                  ["圓餅圖", "各部分占整體的百分比結構（總和 100%）", "僅顯比例，無法單憑圓餅圖得知絕對總量"],
                  ["表格／流程圖", "多維度精確數值或條件分支規則", "先核對列標題與欄標題交會格，及條件「且／或」"]
                ]
              },
              trapAlert: "圓餅圖最常考陷阱：兩張圓餅圖若「總母數不同」，即便甲組占比 30% 低於乙組 40%，甲組的實際人數仍可能高於乙組！"
            }
          ],
          questions: [
            {
              id: "jh-jh8-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "說明方法辨識",
              stem: "「紅樹林是指生長在熱帶與亞熱帶海岸潮間帶的木本植物群落，宛如守護海岸線的綠色長城。」這句話依序運用了哪兩種說明方法？",
              options: [
                { label: "A", text: "列數據、作比較" },
                { label: "B", text: "下定義、打比方" },
                { label: "C", text: "分類別、舉例子" },
                { label: "D", text: "舉例子、列數據" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "前半句「紅樹林是指……木本植物群落」明確揭示本質，為「下定義」。",
                  "後半句「宛如守護海岸線的綠色長城」借長城比擬紅樹林防風護岸功能，為「打比方」。"
                ],
                conceptBasis: "說明文「下定義」與「打比方」訊號詞辨識。",
                optionAnalysis: {
                  A: "錯誤：句中未出現任何數字或兩物數據對照。",
                  B: "正確：「是指」對應下定義，「宛如」對應打比方。",
                  C: "錯誤：句中未分門別類，亦未舉特定物種實例。",
                  D: "錯誤：既無實例亦無數據。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "說明文語言準確性",
              stem: "科普文章寫道：「據氣象局近三十年統計，臺灣夏季午後雷陣雨多半集中在山區與近山平地。」句中「近三十年」與「多半」兩個詞語的主要作用為何？",
              options: [
                { label: "A", text: "表現作者對氣象知識一知半解，只好含糊帶過" },
                { label: "B", text: "刻意拉長句子字數，讓文章看起來更具文學抒情美感" },
                { label: "C", text: "精確限定統計時間範圍與發生機率，體現說明文客觀嚴謹的科學態度" },
                { label: "D", text: "暗示三十年以前臺灣從來沒有下過午後雷陣雨" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "說明文最重視「客觀、準確、嚴謹」。",
                  "「近三十年」界定資料來源時間區間，「多半」保留非山區亦可能降雨的例外空間，避免絕對化錯誤。"
                ],
                conceptBasis: "說明文限定詞的準確性功能。",
                optionAnalysis: {
                  A: "錯誤：使用限定詞正是科學嚴謹的表現，非一知半解。",
                  B: "錯誤：說明文以準確傳遞知識為核心，非追求抒情美感。",
                  C: "正確：明確界定資料時間與機率邊界，防止以偏概全。",
                  D: "錯誤：僅指資料採計區間為近三十年，未否定更早以前的降雨。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "圖表資訊判讀",
              passage: {
                title: "青山國中八年級課外閱讀類型調查表",
                meta: "原創非連續性表格文本｜有效問卷 400 份（複選，每人最多選 2 項）",
                blocks: [
                  {
                    label: "統計摘要",
                    body: "【各類型勾選人數與占總人數比例】\n1. 推理與奇幻小說：260 人（65%）\n2. 漫畫與圖像小說：220 人（55%）\n3. 科普與自然探索：120 人（30%）\n4. 歷史傳記與散文：80 人（20%）\n※ 註：本調查為複選題，各類比例加總可超過 100%。"
                  }
                ]
              },
              stem: "根據上表統計摘要與附註，下列推論何者最為正確？",
              options: [
                { label: "A", text: "全校 400 名受訪學生中，喜歡「推理與奇幻小說」的人數最多，超過受訪者半數" },
                { label: "B", text: "因為四類比例加總為 170%，顯示這份問卷的統計計算出現嚴重錯誤" },
                { label: "C", text: "勾選「漫畫與圖像小說」的 220 人中，沒有任何一人同時勾選「推理與奇幻小說」" },
                { label: "D", text: "由於歷史傳記比例最低，可見該校圖書館完全沒有收藏歷史類書籍" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對數據：總人數 400 人，推理與奇幻小說 260 人（65%），為四類最高且超過半數（200 人）。",
                  "核對附註：本題為複選，總比例超過 100% 屬正常現象；且 260 + 220 = 480 > 400，代表至少有 80 人同時勾選兩者。"
                ],
                conceptBasis: "非連續性表格與複選附註判讀。",
                optionAnalysis: {
                  A: "正確：260 人（65%）確為最高且過半。",
                  B: "錯誤：附註明言為複選題（每人最多選 2 項），加總可達 200%，非計算錯誤。",
                  C: "錯誤：260＋220＝480 超過總人數 400，依排容原理至少 80 人兩者皆選。",
                  D: "錯誤：借閱偏好低無法推論圖書館完全沒收藏，屬無中生有。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "流程規則判讀",
              passage: {
                title: "市立圖書館預約書取書與違規規則說明",
                meta: "原創實用說明文本",
                blocks: [
                  {
                    label: "規範條文",
                    body: "一、預約書到館後，系統將寄發通知，讀者須於「通知翌日起 5 個開館日內」完成取書（週一及國定假日休館不計入）。\n二、若逾期未取，每冊記點 1 次；同一年度累計記點達 3 次者，停止預約權限 30 日。\n三、讀者若於通知寄發前自行取消預約，不予記點；惟到館通知寄發後始取消者，仍視同逾期未取記點 1 次。"
                  }
                ]
              },
              stem: "小安於週五收到 1 冊預約書到館通知，但因臨時出遠門無法前往，遂於週六上網取消該筆預約。依據上述規範，下列敘述何者正確？",
              options: [
                { label: "A", text: "只要在週六主動上網取消，一律不會被記點" },
                { label: "B", text: "小安於通知寄發後才取消，仍須記點 1 次，但若本年度未累計達 3 次則暫不停止預約權限" },
                { label: "C", text: "週一休館日亦須計入 5 日取書期限，因此小安最晚週三前必須取書" },
                { label: "D", text: "小安此次取消將立刻被停止預約權限 30 日" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "對照第三條：「到館通知寄發後始取消者，仍視同逾期未取記點 1 次」，小安週五收通知、週六取消，故記點 1 次。",
                  "對照第二條：須「同一年度累計記點達 3 次」才停權 30 日，記點 1 次尚未達停權門檻。"
                ],
                conceptBasis: "實用條文條件分支精準判讀。",
                optionAnalysis: {
                  A: "錯誤：須於「通知寄發前」取消才不記點，週六已在通知寄發之後。",
                  B: "正確：完整符合第二、三條規則條件。",
                  C: "錯誤：第一條明定週一休館「不計入」開館日。",
                  D: "錯誤：須同一年度累計達 3 次才停權 30 日。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "圖文交叉驗證",
              passage: {
                title: "都市「熱島效應」與綠覆率關係說明",
                meta: "原創科普說明短文",
                blocks: [
                  {
                    label: "選文",
                    body: "都市熱島效應是指市中心氣溫明顯高於周邊郊區的現象。其成因主要有二：一是柏油路面與水泥建築大量吸收太陽輻射並緩慢釋放熱能；二是冷氣排放、車輛廢熱等人工排熱集中。觀測顯示，當社區公園綠覆率每提升 10%，夏季午後地表均溫平均可下降約 0.6 至 1.1℃。然而，僅靠零星種植行道樹降溫有限，必須搭配透水鋪面與通風廊道設計，才能顯著緩解高溫。"
                  }
                ]
              },
              stem: "關於上文對都市熱島效應的說明，下列敘述何者最符合文意？",
              options: [
                { label: "A", text: "市中心氣溫較郊區高，完全是冷氣與車輛廢熱所致，與建築材質無關" },
                { label: "B", text: "只要在路邊種植零星行道樹，就能徹底消除都市熱島效應" },
                { label: "C", text: "提高綠覆率有助降低地表均溫，但若結合透水鋪面與通風廊道，緩解高溫效果更佳" },
                { label: "D", text: "社區綠覆率每提升 10%，冬季氣溫必然上升 1.1℃" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "核對成因：水泥柏油蓄熱＋人工排熱（兩大主因）。",
                  "核對對策：提升綠覆率可降溫 0.6–1.1℃，且須搭配透水鋪面與通風廊道才能顯著緩解。"
                ],
                conceptBasis: "科普說明文因果與對策精準核對。",
                optionAnalysis: {
                  A: "錯誤：忽略了柏油路面與水泥建築吸熱蓄熱的第一主因（以偏概全）。",
                  B: "錯誤：原文明確指出「僅靠零星種植行道樹降溫有限」。",
                  C: "正確：完整契合原文數據與綜合對策論述。",
                  D: "錯誤：原文談夏季午後降溫，未言冬季氣溫上升（無中生有）。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "說明順序判斷",
              stem: "若一篇介紹「臺北 101 大樓」的說明文，依序從地下基座抗震設計寫到一樓大廳、辦公樓層、88 樓風阻尼球，最後介紹頂樓觀景台與避雷尖塔。這篇文章主要採取何種說明順序？",
              options: [
                { label: "A", text: "由古至今的時間順序" },
                { label: "B", text: "由主要到次要的因果順序" },
                { label: "C", text: "由抽象到具體的邏輯順序" },
                { label: "D", text: "由下而上的空間順序" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "追蹤文中空間移動路徑：地下基座 → 一樓 → 辦公樓層 → 88 樓 → 頂樓與尖塔，為明確的「由下而上」空間順序。"
                ],
                conceptBasis: "說明文「空間順序」判別。",
                optionAnalysis: {
                  A: "錯誤：文章未按建造年份先後敘述。",
                  B: "錯誤：未以原因與結果推演。",
                  C: "錯誤：所介紹皆為具體建築樓層構造。",
                  D: "正確：由地下基座一路向上介紹至頂樓尖塔，屬典型空間順序。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "因果邏輯檢核 [超綱延伸]",
              stem: "[超綱延伸] 某研究發現：「一個城市的消防車數量越多，該城市每年發生的火災總損失金額也越高。」有人據此主張「應該減少消防車數量來降低火災損失」。這個推論犯了哪種邏輯與數據判讀錯誤？",
              options: [
                { label: "A", text: "忽略「城市人口與規模」這個共同第三變數，誤將正相關當成消防車導致火災的因果關係" },
                { label: "B", text: "將圓餅圖的百分比誤當成折線圖的斜率來計算" },
                { label: "C", text: "犯了「以偏概全」錯誤，因為研究沒有調查鄉村的消防栓顏色" },
                { label: "D", text: "犯了「循環論證」錯誤，因為火災本來就需要消防車" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "找出隱藏的第三變數：人口多、建築密集的大城市，自然需要配置更多消防車，同時發生火災的件數與財損總額也較高。",
                  "兩者同受「城市規模」影響而呈正相關，絕非消防車導致火災損失增加。"
                ],
                conceptBasis: "[超綱延伸] 相關不等於因果與第三變數干擾辨析。",
                optionAnalysis: {
                  A: "正確：精準點出第三變數（城市人口與規模）導致的偽因果陷阱。",
                  B: "錯誤：題幹未涉及圓餅圖與折線圖混淆。",
                  C: "錯誤：核心盲點在偽因果而非消防栓顏色。",
                  D: "錯誤：並非循環論證，而是將正相關誤作因果。"
                }
              }
            },
            {
              id: "jh-jh8-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "批判圖表素養 [超綱延伸]",
              stem: "[超綱延伸] 某品牌家電廣告刊出一張長條圖比較耐用度：甲牌 94%、自家乙牌 97%，但廣告刻意將縱軸起點設為「92%」，使乙牌長條高度看起來是甲牌的 2.5 倍。這種手法在媒體識讀上稱為何種誤導？",
              options: [
                { label: "A", text: "複選題總和超過 100% 的母數誤導" },
                { label: "B", text: "張冠李戴的文字排版錯誤" },
                { label: "C", text: "將時間順序改寫為空間順序的結構失當" },
                { label: "D", text: "「截斷縱軸」造成比例失真，刻意誇大兩者微幅差距的視覺操弄" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "計算實際差距：97% 與 94% 僅差 3 個百分點。",
                  "因縱軸從 92% 起跳，甲高度為 2 格（94-92）、乙高度為 5 格（97-92），視覺上放大為 2.5 倍，乃典型「截斷縱軸」視覺操弄。"
                ],
                conceptBasis: "[超綱延伸] 長條圖截斷縱軸視覺誤導檢核。",
                optionAnalysis: {
                  A: "錯誤：本圖非複選題百分比加總問題。",
                  B: "錯誤：數據標籤正確，問題出在縱軸刻度截斷。",
                  C: "錯誤：與說明順序無關。",
                  D: "正確：準確指出截斷縱軸誇大差距的視覺誤導機制。"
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
      bookTitle: "國中國文八下：寫景傳記、詞曲對聯與議論虛詞",
      units: [
        /* ==================== Unit 4: jh8-2-u1 (Ch4) ==================== */
        {
          id: "jh8-2-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中國文",
          track: "必修",
          code: "Ch4",
          title: "經典寫景抒情與傳記古文：〈記承天夜遊〉與〈五柳先生傳〉",
          subtitle: "蘇軾、陶淵明公版原文原創語譯、意境留白與自傳式人物刻畫",
          examTags: ["記承天夜遊", "五柳先生傳", "蘇軾", "陶淵明", "寫景抒情", "閒人美學"],
          summary:
            "本單元精讀北宋蘇軾〈記承天夜遊〉與東晉陶淵明〈五柳先生傳〉兩篇經典古文。前者短短八十餘字即以「積水空明、藻荇交橫」創造月夜奇景，並以「閒人」二字道盡貶謫後的曠達自適；後者為我國文學史上「自傳體散文」名篇，以客觀第三人稱寫出安貧樂道、不慕榮利的隱士風範。",
          seniorBridge: {
            title: "高中銜接：蘇軾黃州時期名作〈赤壁賦〉與陶淵明〈桃花源記〉",
            desc: "八年級體悟〈記承天夜遊〉的「閒人」曠達與〈五柳先生傳〉的「不戚戚於貧賤」，將直接打通高中〈赤壁賦〉物我齊一哲思與〈桃花源記〉精神原鄉。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握〈記承天夜遊〉與〈五柳先生傳〉的時代背景、文章結構與關鍵實詞翻譯。",
              keyPoints: [
                {
                  heading: "〈記承天夜遊〉八十四字奇文：敘事、寫景、抒情三層次",
                  content:
                    "蘇軾因「烏臺詩案」被貶黃州（今湖北黃岡）團練副使，元豐六年（1083 年）十月十二日夜，原已解衣欲睡，見月色入戶欣然而起，因念無與樂者，遂步至承天寺尋同遭貶謫的好友張懷民。全文僅 84 字，結構卻極為完密：(1)敘事緣起：點明時間、月色入戶、欣然尋友；(2)月夜寫景：「庭下如積水空明，水中藻荇交橫，蓋竹柏影也」全句不著一個「月」字，卻將澄澈如水的月光與搖曳的竹柏倒影寫得如夢似幻；(3)抒情議論：以「何夜無月？何處無竹柏？但少閒人如吾兩人者耳」作結，含蓄收束。",
                  formula: "敘事（月色入戶、尋張懷民） → 寫景（積水空明、藻荇交橫） → 抒情（但少閒人如吾兩人）",
                  svgCaption: "〈記承天夜遊〉三層結構與「不著月字而月影自現」示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="記承天夜遊三層結構圖">
  <defs>
    <marker id="jh8-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">蘇軾〈記承天夜遊〉三層結構拆解</text>
  <rect x="20" y="48" width="132" height="122" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="86" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">一、敘事（起）</text>
  <text x="86" y="94" text-anchor="middle" font-size="10" fill="#0c4a6e">元豐六年十月十二夜</text>
  <text x="86" y="114" text-anchor="middle" font-size="10" fill="#0c4a6e">月色入戶，欣然起行</text>
  <text x="86" y="134" text-anchor="middle" font-size="10" fill="#0c4a6e">念無與樂者</text>
  <text x="86" y="154" text-anchor="middle" font-size="10" fill="#0c4a6e">尋張懷民同遊中庭</text>
  <line x1="152" y1="109" x2="170" y2="109" stroke="#0369a1" stroke-width="1.5" marker-end="url(#jh8-u4-m1)"/>
  <rect x="174" y="48" width="132" height="122" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">二、寫景（承轉）</text>
  <text x="240" y="94" text-anchor="middle" font-size="10" fill="#064e3b">庭下如積水空明</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#064e3b">（喻月光澄澈）</text>
  <text x="240" y="134" text-anchor="middle" font-size="10" fill="#064e3b">水中藻荇交橫</text>
  <text x="240" y="154" text-anchor="middle" font-size="10" fill="#064e3b">（喻竹柏倒影）</text>
  <line x1="306" y1="109" x2="324" y2="109" stroke="#0369a1" stroke-width="1.5" marker-end="url(#jh8-u4-m1)"/>
  <rect x="328" y="48" width="132" height="122" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="394" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">三、抒情（合）</text>
  <text x="394" y="94" text-anchor="middle" font-size="10" fill="#4c1d95">何夜無月？</text>
  <text x="394" y="114" text-anchor="middle" font-size="10" fill="#4c1d95">何處無竹柏？</text>
  <text x="394" y="134" text-anchor="middle" font-size="10" fill="#4c1d95">但少閒人如吾兩人</text>
  <text x="394" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">曠達＋淡淡貶謫自嘲</text>
  <g class="svg-anno">
    <rect x="24" y="190" width="432" height="48" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">關鍵字解：「念」（想到）、「相與」（共同、一起）、「蓋」（原來是）</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#78350f">「但」（只是）、「耳」（罷了）、「空明」（清澈透明）</text>
  </g>
</svg>`
                },
                {
                  heading: "〈五柳先生傳〉正傳與贊語：陶淵明的「不」字人格畫像",
                  content:
                    "陶淵明（名潛，字元亮，東晉田園詩人之祖）仿《史記》「傳＋贊」史傳體例，以第三人稱托名「五柳先生」為自己作小傳。正文以眾多「不」字勾勒其性格與三大志趣：(1)性格「閑靜少言，不慕榮利」；(2)好讀書「不求甚解」，每有會意便欣然忘食；(3)性嗜酒而家貧「不能常得」，親友招飲則「造飲輒盡，期在必醉」，醉而退卻「曾不吝情去留」；(4)著文章自娛「忘懷得失」。文末「贊曰」引黔婁之妻語「不戚戚於貧賤，不汲汲於富貴」，精準概括其安貧樂道的一生。",
                  formula: "五柳三大愛好：好讀書（會意忘食）＋ 性嗜酒（期在必醉）＋ 著文章（自娛忘懷）",
                  svgCaption: "〈五柳先生傳〉「傳＋贊」體例與人格特質圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五柳先生傳體例與人格特質圖">
  <defs>
    <marker id="jh8-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">陶淵明〈五柳先生傳〉人物畫像與結構</text>
  <rect x="24" y="40" width="432" height="34" rx="7" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">性格核心：閑靜少言，不慕榮利（因宅邊五柳樹自號）</text>
  <rect x="24" y="88" width="136" height="82" rx="7" fill="#ffffff" stroke="#0284c7"/>
  <text x="92" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">好讀書</text>
  <text x="92" y="129" text-anchor="middle" font-size="10" fill="#475569">不求甚解</text>
  <text x="92" y="147" text-anchor="middle" font-size="10" fill="#475569">每有會意，欣然忘食</text>
  <text x="92" y="163" text-anchor="middle" font-size="9" fill="#0284c7">重領悟不拘字句</text>
  <rect x="172" y="88" width="136" height="82" rx="7" fill="#ffffff" stroke="#d97706"/>
  <text x="240" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">性嗜酒</text>
  <text x="240" y="129" text-anchor="middle" font-size="10" fill="#475569">造飲輒盡，期在必醉</text>
  <text x="240" y="147" text-anchor="middle" font-size="10" fill="#475569">曾不吝情去留</text>
  <text x="240" y="163" text-anchor="middle" font-size="9" fill="#d97706">率真自然不虛偽</text>
  <rect x="320" y="88" width="136" height="82" rx="7" fill="#ffffff" stroke="#7c3aed"/>
  <text x="388" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">著文章</text>
  <text x="388" y="129" text-anchor="middle" font-size="10" fill="#475569">常著文章自娛</text>
  <text x="388" y="147" text-anchor="middle" font-size="10" fill="#475569">頗示己志，忘懷得失</text>
  <text x="388" y="163" text-anchor="middle" font-size="9" fill="#7c3aed">淡泊名利自適</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="432" height="54" rx="7" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">贊語總括：「不戚戚於貧賤，不汲汲於富貴」（引黔婁妻語）</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#78350f">仿《史記》「太史公曰」體例，先「傳」記生平，後「贊」作總評</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈五柳先生傳〉說「好讀書，不求甚解」，這裡的「不求甚解」與現代成語貶義的「讀書馬虎」有何不同？"
            },
            standard: {
              focus: "深入品讀蘇軾「閒人」的雙重情感層次，以及〈五柳先生傳〉「環堵蕭然」的物質貧困與精神富足對比。",
              keyPoints: [
                {
                  heading: "品讀「閒人」二字：貶謫失意與曠達超然的微妙交織",
                  content:
                    "〈記承天夜遊〉文眼在於「但少閒人如吾兩人者耳」的「閒人」。這兩個字絕非單純的「無所事事」，而是交織了三層複雜心境：(1)政治現實的自嘲：蘇軾與張懷民皆因貶官而無實權，成了朝廷閒置的「閒人」，暗藏壯志難伸的淡淡無奈；(2)生活審美的自得：世人終日奔波於名利場，無暇欣賞無處不在的清風明月，唯獨心境清閒者能捕捉這片刻空明；(3)人生哲學的曠達：將政治逆境轉化為審美餘裕，展現蘇軾面對苦難時「隨緣自適」的豁達胸襟。",
                  formula: "閒人＝官場閒置（淡淡自嘲）＋ 遠離名利（清閒審美）＋ 逆境自適（豁達胸襟）",
                  svgCaption: "〈記承天夜遊〉「閒人」三層情感光譜圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="閒人三層情感光譜圖">
  <defs>
    <marker id="jh8-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈記承天夜遊〉文眼「閒人」三層意蘊</text>
  <rect x="28" y="46" width="424" height="44" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="44" y="65" font-size="12" font-weight="700" fill="#991b1b">表層（現實處境）：貶官無實權的閒置之人</text>
  <text x="44" y="82" font-size="10" fill="#7f1d1d">蘇軾貶黃州團練副使、張懷民亦貶謫同地，隱含壯志未酬之淡淡微嘆</text>
  <rect x="28" y="102" width="424" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="44" y="121" font-size="12" font-weight="700" fill="#0369a1">中層（審美心境）：不為名利俗務纏身的清閒雅士</text>
  <text x="44" y="138" font-size="10" fill="#0c4a6e">月色竹柏無夜不有，唯獨內心從容澄澈者能「欣然起行」領略其美</text>
  <rect x="28" y="158" width="424" height="44" rx="7" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="44" y="177" font-size="12" font-weight="700" fill="#065f46">深層（人格境界）：化貶謫為自在的曠達與知己相惜</text>
  <text x="44" y="194" font-size="10" fill="#064e3b">「懷民亦未寢」展現心有靈犀之默契，於逆境中安頓靈魂</text>
  <g class="svg-anno">
    <rect x="28" y="212" width="424" height="30" rx="5" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="231" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">會考提醒：「閒人」兼具曠達自賞與淡淡貶謫自嘲，切忌單向解讀為純粹消極！</text>
  </g>
</svg>`
                },
                {
                  heading: "〈五柳先生傳〉的「貧而不憂」與「真率自適」",
                  content:
                    "陶淵明極寫五柳先生的物質匱乏：「環堵蕭然，不蔽風日；短褐穿結，簞瓢屢空」，住處空蕩破舊、粗布短衣補丁重重、盛飯裝水的器皿時常空無一物。然而緊接「晏如也」三字，瞬間翻轉出強大的內在安詳力量——正因他將生命重心放在讀書會意、飲酒忘憂與著文自娛的精神世界，才得以不受物質貧窮所困（不戚戚於貧賤），亦不為功名利祿所役（不汲汲於富貴），活出「無懷氏之民歟？葛天氏之民歟？」的淳樸上古氣象。",
                  formula: "物質極貧（環堵蕭然、簞瓢屢空） ＋ 精神極富（晏如也、欣然忘食） ＝ 安貧樂道",
                  svgCaption: "〈五柳先生傳〉物質匱乏與精神富足對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五柳先生物質與精神對比圖">
  <defs>
    <marker id="jh8-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈五柳先生傳〉外在貧困 vs. 內在富足</text>
  <rect x="22" y="46" width="202" height="138" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="123" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">外在物質極貧</text>
  <text x="34" y="94" font-size="11" fill="#475569">• 居：環堵蕭然，不蔽風日</text>
  <text x="34" y="118" font-size="11" fill="#475569">• 衣：短褐穿結（粗衣補丁）</text>
  <text x="34" y="142" font-size="11" fill="#475569">• 食：簞瓢屢空（常斷糧）</text>
  <text x="34" y="166" font-size="11" fill="#475569">• 酒：家貧不能常得</text>
  <line x1="224" y1="115" x2="252" y2="115" stroke="#d97706" stroke-width="2" marker-end="url(#jh8-u4-m4)"/>
  <rect x="256" y="46" width="202" height="138" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="357" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">內在精神極富</text>
  <text x="268" y="94" font-size="11" fill="#78350f">• 心境：晏如也（安然自適）</text>
  <text x="268" y="118" font-size="11" fill="#78350f">• 讀書：每有會意，欣然忘食</text>
  <text x="268" y="142" font-size="11" fill="#78350f">• 寫作：著文章自娛，忘懷得失</text>
  <text x="268" y="166" font-size="11" fill="#78350f">• 境界：無懷氏／葛天氏之民</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="40" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">典故連結：「簞瓢屢空」化用《論語》顏回「一簞食，一瓢飲」之安貧樂道</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#064e3b">「短褐」音ㄉㄨㄢˇ ㄏㄜˊ，粗布短衣（平民服飾）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈記承天夜遊〉寫「懷民亦未寢」，短短五字如何表現蘇軾與張懷民之間的心靈默契？"
            },
            advanced: {
              focus: "[超綱延伸] 比較蘇軾「雜記小品」的空靈筆法與陶淵明「托名自傳」的敘事距離，並掌握高頻古今異義詞。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 蘇軾小品文「空明」美學與「白描＋暗喻」技巧",
                  content:
                    "[超綱延伸] 傳統寫月色常堆砌「銀盤、玉兔、清輝、皎潔」等華麗辭藻，蘇軾在〈記承天夜遊〉中卻完全不用一個「月」字，僅用「積水空明」寫月光灑滿中庭的澄澈感，再用「水中藻荇交橫」寫微風拂過竹柏倒影的搖曳感，最後才以「蓋竹柏影也」四字點破謎底，讓讀者先進入錯覺的奇幻水底世界，再恍然大悟，展現極高明的「先設喻、後點破」審美張力。",
                  formula: "先設奇喻（積水空明、藻荇交橫） → 後四字點破（蓋竹柏影也） ＝ 空靈奇幻之境",
                  svgCaption: "[超綱延伸] 蘇軾寫月「先喻後破」美學結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蘇軾寫月先喻後破美學結構圖">
  <defs>
    <marker id="jh8-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 「庭下如積水空明」先喻後破審美張力</text>
  <rect x="24" y="50" width="132" height="114" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="90" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">第一重：明喻</text>
  <text x="90" y="98" text-anchor="middle" font-size="11" fill="#0c4a6e">庭下如積水空明</text>
  <text x="90" y="122" text-anchor="middle" font-size="10" fill="#475569">把無形月光</text>
  <text x="90" y="140" text-anchor="middle" font-size="10" fill="#475569">化作清澈積水</text>
  <line x1="156" y1="107" x2="174" y2="107" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh8-u4-m5)"/>
  <rect x="178" y="50" width="132" height="114" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="244" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">第二重：借喻</text>
  <text x="244" y="98" text-anchor="middle" font-size="11" fill="#134e4a">水中藻荇交橫</text>
  <text x="244" y="122" text-anchor="middle" font-size="10" fill="#475569">順水勢延伸</text>
  <text x="244" y="140" text-anchor="middle" font-size="10" fill="#475569">寫出搖曳水草</text>
  <line x1="310" y1="107" x2="328" y2="107" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh8-u4-m5)"/>
  <rect x="332" y="50" width="124" height="114" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="394" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">第三重：點破</text>
  <text x="394" y="98" text-anchor="middle" font-size="11" fill="#78350f">蓋竹柏影也</text>
  <text x="394" y="122" text-anchor="middle" font-size="10" fill="#78350f">恍然大悟</text>
  <text x="394" y="140" text-anchor="middle" font-size="10" fill="#78350f">空靈絕妙無匹</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="432" height="52" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">審美效果：全句 18 字未見「月」與「光」，卻讓月光清澈如可掬飲</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#4c1d95">兼顧視覺（空明、交橫）與內在靜謐心境的「景語即情語」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 陶淵明「托名第三人稱自傳」的敘事距離與反諷",
                  content:
                    "[超綱延伸] 傳統史傳必先寫「某地某氏、曾任某官、生卒年」，陶淵明在〈五柳先生傳〉開篇卻反其道而行，連寫三個「不知」與「不詳」（不知何許人也，亦不詳其姓字），刻意抹去門閥家世與官職履歷——在講究九品中正制與世族門第的東晉社會，這種「去門第化」寫法本身就是對虛偽名利的無聲抗議！而採用「第三人稱」托名立傳，更營造出超然客觀的自我審視距離，讓讚美自己顯得幽默而不自誇。",
                  formula: "傳統史傳（重家世官職） vs. 五柳自傳（去家世官職、純寫性情志趣）",
                  svgCaption: "[超綱延伸] 傳統史傳與〈五柳先生傳〉寫法顛覆對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="傳統史傳與五柳先生傳對照圖">
  <defs>
    <marker id="jh8-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 陶淵明對傳統史傳體例的創意顛覆</text>
  <rect x="20" y="46" width="206" height="136" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="123" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">正史列傳通例</text>
  <text x="32" y="92" font-size="11" fill="#475569">• 詳載籍貫、姓字與顯赫祖先</text>
  <text x="32" y="114" font-size="11" fill="#475569">• 依年表詳述歷任官職與功業</text>
  <text x="32" y="136" font-size="11" fill="#475569">• 由後代史官客觀撰寫</text>
  <text x="32" y="158" font-size="11" fill="#475569">• 強調外在社會身分與功名</text>
  <line x1="226" y1="114" x2="250" y2="114" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#jh8-u4-m6)"/>
  <rect x="254" y="46" width="206" height="136" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="357" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">〈五柳先生傳〉創新</text>
  <text x="266" y="92" font-size="11" fill="#4c1d95">• 「不知何許人、不詳姓字」</text>
  <text x="266" y="114" font-size="11" fill="#4c1d95">• 隻字不提官職，只寫讀書飲酒</text>
  <text x="266" y="136" font-size="11" fill="#4c1d95">• 假託第三人稱自我寫照</text>
  <text x="266" y="158" font-size="11" fill="#4c1d95">• 抗議東晉重門第之虛偽風氣</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="42" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">文學史意義：開創後世文人「托名自傳」（如歐陽修〈六一居士傳〉）先河</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">全篇九個「不」字，負面排斥世俗，正面立起獨立人格</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 東晉社會極重視門第與官階，陶淵明卻在〈五柳先生傳〉開篇寫「不知何許人也，亦不詳其姓字」，這背後隱藏著什麼深層用意？"
            }
          },
          confusions: [
            {
              title: "〈五柳先生傳〉四大古今異義詞排雷",
              compareTable: {
                headers: ["詞語", "本篇文言原義", "現代常見誤解"],
                rows: [
                  ["不求甚解", "讀書重在領會精神大意，不死鑽瑣碎字句考據（褒義／中性）", "現代多作貶義，指讀書馬虎、一知半解"],
                  ["造飲輒盡", "「造」意為「到、前往」（到別人家飲酒）", "誤解為「釀造美酒」"],
                  ["曾不吝情去留", "「曾」音ㄗㄥ，意為「竟然、乃」；「去留」為偏義複詞，偏指「離去」", "誤解為「曾經」，或誤以為既想走又想留"],
                  ["銜觴賦詩", "「觴」音ㄕㄤ，酒杯；口含酒杯（飲酒）賦詩", "誤讀或誤解為悲傷"]
                ]
              },
              trapAlert: "「曾不吝情去留」是會考超高頻雙陷阱句：(1)「曾」讀 ㄗㄥ（竟然）；(2)「去留」是偏義複詞，只取「去」（離去）之意，指喝醉了就乾脆離開，毫不做作留戀！"
            },
            {
              title: "〈記承天夜遊〉高頻虛詞與實詞辨析",
              compareTable: {
                headers: ["字詞", "本篇文句", "正確解釋與辨析"],
                rows: [
                  ["戶", "月色入「戶」", "單扇門（古人稱單扇為戶，雙扇為門；非現代「窗戶」）"],
                  ["遂", "「遂」至承天寺", "於是、就（表順承連詞）"],
                  ["蓋", "「蓋」竹柏影也", "原來是（表推斷解釋的副詞，非覆蓋）"],
                  ["但", "「但」少閒人如吾兩人者耳", "只是、僅僅（副詞，非現代轉折「但是」）"]
                ]
              },
              trapAlert: "古文中「戶」幾乎都指「門」（如木蘭當戶織、月色入戶），「牖」才指窗戶；「但」在文言中多作「只是」解，與白話「但是」不同！"
            }
          ],
          questions: [
            {
              id: "jh-jh8-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "核心字詞辨析",
              stem: "下列各句「」中的字詞解釋，何者完全正確？",
              options: [
                { label: "A", text: "月色入「戶」，欣然起行：窗戶" },
                { label: "B", text: "「蓋」竹柏影也：原來是" },
                { label: "C", text: "「造」飲輒盡，期在必醉：親自釀造" },
                { label: "D", text: "「但」少閒人如吾兩人者耳：但是、然而" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "核對文言原義：「戶」＝門；「蓋」＝原來是；「造」＝前往、到；「但」＝只是。"
                ],
                conceptBasis: "〈記承天夜遊〉與〈五柳先生傳〉高頻字詞釋義。",
                optionAnalysis: {
                  A: "錯誤：「戶」指單扇門，非窗戶。",
                  B: "正確：「蓋」為推斷副詞，意為「原來是」。",
                  C: "錯誤：「造」為動詞「前往、到」，指前往親友家飲酒。",
                  D: "錯誤：「但」為副詞「只是、僅僅」。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "經典文本細讀",
              passage: {
                title: "蘇軾〈記承天夜遊〉（全文）",
                meta: "公版古文｜北宋寫景小品",
                blocks: [
                  {
                    label: "選文",
                    body: "元豐六年十月十二日夜，解衣欲睡，月色入戶，欣然起行。念無與樂者，遂至承天寺尋張懷民。懷民亦未寢，相與步於中庭。庭下如積水空明，水中藻荇交橫，蓋竹柏影也。何夜無月？何處無竹柏？但少閒人如吾兩人者耳。"
                  }
                ]
              },
              stem: "關於〈記承天夜遊〉的內容與寫作手法，下列敘述何者正確？",
              options: [
                { label: "A", text: "文中「庭下如積水空明，水中藻荇交橫」運用譬喻修辭，將月光比喻為積水、竹柏影比喻為水草" },
                { label: "B", text: "蘇軾深夜造訪承天寺時，張懷民早已熟睡，蘇軾只好獨自在中庭賞月" },
                { label: "C", text: "作者透過「何夜無月？何處無竹柏？」強調黃州的月亮比京城更亮、竹柏更茂盛" },
                { label: "D", text: "文中「閒人」純粹是在痛罵自己遊手好閒、浪費光陰" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "核對原文：「庭下如積水空明」明喻月光，「水中藻荇交橫」借喻竹柏倒影。",
                  "排除錯誤細節：「懷民亦未寢，相與步於中庭」顯示張懷民並未熟睡，兩人一同散步。"
                ],
                conceptBasis: "〈記承天夜遊〉寫景譬喻與情節核對。",
                optionAnalysis: {
                  A: "正確：準確拆解積水喻月光、藻荇喻竹柏影之雙重譬喻。",
                  B: "錯誤：原文為「懷民亦未寢，相與步於中庭」，兩人同行。",
                  C: "錯誤：反問句意在說明明月與竹柏處處皆有，稀缺的是懂得欣賞的「閒人」。",
                  D: "錯誤：「閒人」蘊含貶謫自嘲與清閒曠達的自得，非痛罵自己浪費光陰。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "經典文本細讀",
              passage: {
                title: "陶淵明〈五柳先生傳〉（全文）",
                meta: "公版古文｜東晉自傳體散文",
                blocks: [
                  {
                    label: "選文",
                    body: "先生不知何許人也，亦不詳其姓字；宅邊有五柳樹，因以為號焉。閑靜少言，不慕榮利。好讀書，不求甚解；每有會意，便欣然忘食。性嗜酒，家貧不能常得。親舊知其如此，或置酒而招之。造飲輒盡，期在必醉。既醉而退，曾不吝情去留。環堵蕭然，不蔽風日；短褐穿結，簞瓢屢空，晏如也。常著文章自娛，頗示己志。忘懷得失，以此自終。贊曰：黔婁之妻有言：「不戚戚於貧賤，不汲汲於富貴。」其言茲若人之儔乎？銜觴賦詩，以樂其志，無懷氏之民歟？葛天氏之民歟？"
                  }
                ]
              },
              stem: "細讀〈五柳先生傳〉，下列關於五柳先生性格與生活態度的解讀，何者最準確？",
              options: [
                { label: "A", text: "「好讀書，不求甚解」表示五柳先生讀書敷衍了事，從不深入思考書中意涵" },
                { label: "B", text: "「既醉而退，曾不吝情去留」刻畫他率真自然、不拘俗禮、毫不矯揉造作的真性情" },
                { label: "C", text: "「常著文章自娛，頗示己志」說明他寫文章是為了博取當朝達官顯貴的賞識提拔" },
                { label: "D", text: "「環堵蕭然，簞瓢屢空」表現他對貧困生活充滿怨懟與焦慮" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢核「曾不吝情去留」：喝醉了就爽快告辭，絲毫不假意客套留戀，呈現率真本色。",
                  "排除誤解：「不求甚解」後接「每有會意，便欣然忘食」，可見重在領悟大意而非馬虎；「晏如也」顯見安貧樂道而非怨懟。"
                ],
                conceptBasis: "〈五柳先生傳〉人物特質與古今異義詞精讀。",
                optionAnalysis: {
                  A: "錯誤：原文強調「每有會意，便欣然忘食」，乃不泥於繁瑣字句考據，非敷衍了事。",
                  B: "正確：準確掌握五柳先生率真坦蕩、不拘俗套的真性情。",
                  C: "錯誤：原文明言「自娛」、「忘懷得失」，絕非為了博取權貴賞識。",
                  D: "錯誤：緊接「晏如也」三字，表現安然自適，毫無怨懟焦慮。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "偏義複詞辨析",
              stem: "「既醉而退，曾不吝情去留」中，「去留」只取「去」（離去）之意，屬於「偏義複詞」。下列各句「」中的詞語，何者也屬於偏義複詞？",
              options: [
                { label: "A", text: "忘懷「得失」，以此自終" },
                { label: "B", text: "不戚戚於「貧賤」，不汲汲於富貴" },
                { label: "C", text: "這件事的是非「緩急」，我們必須仔細斟酌（註：緩急僅指急迫危難之事）" },
                { label: "D", text: "何夜無月？何處無「竹柏」？" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "偏義複詞定義：兩個意義相反或相關的字合成一詞，但語境中只取其中一字之義，另一字作陪襯。",
                  "「緩急」在語境中偏指「急」（危難急迫之際，如「人有旦夕禍福，豈無緩急」），屬典型偏義複詞。"
                ],
                conceptBasis: "文言「偏義複詞」辨識。",
                optionAnalysis: {
                  A: "錯誤：「得失」指獲得與失去兩者皆包含，非偏義。",
                  B: "錯誤：「貧賤」指貧窮與卑賤兩者並重，屬同義並列複詞。",
                  C: "正確：「緩急」偏取「急」義，與「去留」偏取「去」義結構相同。",
                  D: "錯誤：「竹柏」並指竹子與柏樹兩種植物，非偏義。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "雙文本對讀",
              passage: {
                title: "甲、乙雙文對讀：蘇軾〈記承天夜遊〉與陶淵明〈五柳先生傳〉",
                meta: "公版古文比較閱讀",
                blocks: [
                  {
                    label: "甲文",
                    body: "庭下如積水空明，水中藻荇交橫，蓋竹柏影也。何夜無月？何處無竹柏？但少閒人如吾兩人者耳。"
                  },
                  {
                    label: "乙文",
                    body: "環堵蕭然，不蔽風日；短褐穿結，簞瓢屢空，晏如也。常著文章自娛，頗示己志。忘懷得失，以此自終。"
                  }
                ]
              },
              stem: "比較甲、乙兩文所展現的文人生命態度，下列敘述何者最為適切？",
              options: [
                { label: "A", text: "兩者皆展現面對現實困境（貶謫或貧困）時，不為外在名利所束縛、從容安頓心靈的曠達襟懷" },
                { label: "B", text: "甲文重在描寫物質貧困與衣衫襤褸，乙文重在描寫月夜庭院的自然奇景" },
                { label: "C", text: "甲文採用第三人稱史傳體自述生平，乙文採用第一人稱日記體記錄夜遊" },
                { label: "D", text: "兩位作者皆因考場落第而寫下這兩篇文章以發洩憤怒" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "歸納精神交集：蘇軾貶謫黃州而能欣然賞月自稱「閒人」；陶淵明簞瓢屢空而「晏如也」，皆是超越物質／仕途逆境的精神自由。",
                  "排除顛倒與錯誤敘述：B、C 均將甲乙兩文特色張冠李戴；D 與兩人史實不符。"
                ],
                conceptBasis: "跨朝代古文精神內涵與體裁比較。",
                optionAnalysis: {
                  A: "正確：精準概括蘇、陶二人在逆境中安頓內心、超脫功利的共通境界。",
                  B: "錯誤：將甲乙兩文內容完全顛倒。",
                  C: "錯誤：將甲乙兩文視角與體裁完全顛倒。",
                  D: "錯誤：蘇軾是官場遭貶，陶淵明是主動辭官歸隱，均非考場落第。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "文意推論",
              passage: {
                title: "陶淵明〈五柳先生傳・贊〉（節錄）",
                meta: "公版古文｜史傳「贊語」分析",
                blocks: [
                  {
                    label: "選文",
                    body: "贊曰：黔婁之妻有言：「不戚戚於貧賤，不汲汲於富貴。」其言茲若人之儔乎？銜觴賦詩，以樂其志，無懷氏之民歟？葛天氏之民歟？"
                  }
                ]
              },
              stem: "陶淵明在文末「贊曰」中提及「無懷氏之民歟？葛天氏之民歟？」，此處引用上古傳說帝王「無懷氏、葛天氏」的用意為何？",
              options: [
                { label: "A", text: "考證五柳先生的祖先其實是上古帝王的直系貴族後裔" },
                { label: "B", text: "抱怨現代社會科技不夠發達，懷念上古時代的建築技術" },
                { label: "C", text: "讚美五柳先生淡泊純樸、無憂無慮、不受世俗功利污染，宛如上古太平盛世的淳樸百姓" },
                { label: "D", text: "嘲諷五柳先生思想過時落伍，完全無法適應東晉的政治制度" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "理解「無懷氏、葛天氏」典故：傳說中上古無為而治的聖王，其百姓生活淳樸安樂、沒有機心爭奪。",
                  "陶淵明藉此盛讚五柳先生（亦即理想中的自我）保有上古赤子般的淳厚自適。"
                ],
                conceptBasis: "〈五柳先生傳〉典故「無懷氏、葛天氏」主旨解讀。",
                optionAnalysis: {
                  A: "錯誤：非考證血統家世，乃是精神境界之比擬。",
                  B: "錯誤：與建築科技無關。",
                  C: "正確：準確傳達陶淵明對淳樸無爭、自然安樂生命境界的嚮往。",
                  D: "錯誤：全文採高度肯定讚美語氣，絕非嘲諷落伍。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "寫作技巧深析 [超綱延伸]",
              passage: {
                title: "蘇軾〈記承天夜遊〉寫景名句",
                meta: "公版古文｜美學修辭深析",
                blocks: [
                  {
                    label: "選文",
                    body: "庭下如積水空明，水中藻荇交橫，蓋竹柏影也。"
                  }
                ]
              },
              stem: "[超綱延伸] 文學評論家盛讚這十八字「不著一月字，而月光澄澈盡在目前」。下列對其寫作技巧的分析，何者最精闢？",
              options: [
                { label: "A", text: "作者透過大量聽覺摹寫與誇飾，描繪承天寺中庭洪水暴漲的壯闊水聲" },
                { label: "B", text: "作者運用視覺通感，先直接描寫天上圓月的形狀與溫度，再轉寫地面" },
                { label: "C", text: "作者刻意隱去月字，造成文意晦澀難懂，藉此考驗讀者的猜謎能力" },
                { label: "D", text: "作者採「先設奇喻、後四字點破」筆法，先以空明積水與交橫藻荇營造清澈搖曳的幻境，末句點破為竹柏影，使月色更顯空靈純淨" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "拆解「先喻後破」結構：明喻（如積水空明）→ 借喻延伸（水中藻荇交橫）→ 揭曉（蓋竹柏影也）。",
                  "此法不直寫月光有多亮，而寫「月光亮到把庭院變成了澄澈水底、把樹影映成了搖曳水草」，化無形為有形。"
                ],
                conceptBasis: "[超綱延伸] 蘇軾寫景小品「先喻後破」與「不著一字盡得風流」美學。",
                optionAnalysis: {
                  A: "錯誤：此為月光譬喻，庭中並無真實洪水，亦無水聲描寫。",
                  B: "錯誤：句中完全未直接描寫天上月亮的形狀與溫度。",
                  C: "錯誤：隱去月字是為了營造澄澈幻境的審美效果，非刻意晦澀。",
                  D: "正確：精準分析「先設奇喻、後四字點破」的空靈美學效果。"
                }
              }
            },
            {
              id: "jh-jh8-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "史傳體例比較 [超綱延伸]",
              stem: "[超綱延伸] 陶淵明在〈五柳先生傳〉開篇刻意寫「先生不知何許人也，亦不詳其姓字」，全文亦隻字不提任何官職履歷。在東晉重視世族門第的歷史脈絡下，這種寫法最深層的文化意義為何？",
              options: [
                { label: "A", text: "因為陶淵明失憶忘記自己的籍貫與姓氏，只好含糊帶過" },
                { label: "B", text: "純粹是為了模仿唐代傳奇小說的懸疑開場" },
                { label: "C", text: "因為東晉法律禁止文人在文章中寫出自己的真實姓名" },
                { label: "D", text: "刻意顛覆正史列傳重家世官爵的體例，表達對門閥制度與功名利祿的鄙棄，凸顯獨立純粹的人格價值" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "連結時代背景：魏晉南北朝實行九品中正制，極度重視門第、家世、官爵。",
                  "陶淵明故意抹去籍貫、姓字與官職，只留下讀書、飲酒、著文與安貧樂道，正是宣告「人的價值在於內在性情，而非外在門第官銜」。"
                ],
                conceptBasis: "[超綱延伸] 〈五柳先生傳〉去門第化的文化批判意義。",
                optionAnalysis: {
                  A: "錯誤：此為刻意的文學托名手法，非失憶。",
                  B: "錯誤：陶淵明為東晉人，早於唐代傳奇數百年。",
                  C: "錯誤：東晉並無此項法律禁令。",
                  D: "正確：精準對應東晉門閥背景與陶淵明反功利的人格宣言。"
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
          bookLabel: "國中國文",
          track: "必修",
          code: "Ch5",
          title: "詞曲入門、對聯規則與題辭應用",
          subtitle: "宋詞元曲體制辨識、春聯上下聯平仄判別與婚喪喜慶題辭精選",
          examTags: ["宋詞元曲", "詞牌曲牌", "馬致遠天淨沙", "對聯平仄", "春聯貼法", "應用文題辭"],
          summary:
            "本單元涵蓋國中國文八下必考的「古典韻文（宋詞、元曲）」與「語文應用（對聯、題辭）」。透過李煜、蘇軾、辛棄疾、馬致遠〈天淨沙・秋思〉等公版名篇釐清詩、詞、曲三大韻文差異，並系統整理春聯上下聯「仄起平收」判別法與婚嫁、祝壽、開業、哀輓等高頻題辭。",
          seniorBridge: {
            title: "高中銜接：豪放與婉約詞派深化、元代散曲雜劇與應用書信",
            desc: "八年級打穩詞牌／曲牌、襯字、對聯平仄與題辭分類基礎，直接銜接高中蘇辛豪放詞、柳李婉約詞深度賞析與高頻國學應用題。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "辨識「詩、詞、曲」三大古典韻文的基本體制差異，讀懂馬致遠〈天淨沙・秋思〉的意象組合。",
              keyPoints: [
                {
                  heading: "詩、詞、曲三大韻文體制全比較",
                  content:
                    "中國古典韻文依朝代遞變呈現「唐詩、宋詞、元曲」三大高峰：(1)近體詩：句式整齊（五、七言），不配樂演唱，押平聲韻不可換韻；(2)宋詞（長短句／詩餘）：原可配樂歌唱，依「詞牌」（如〈念奴嬌〉、〈水調歌頭〉）填字，詞牌只規定字數、句式、平仄與押韻，通常與內容無關，不可隨意加字；(3)元曲（含散曲、雜劇）：依「曲牌」（如〈天淨沙〉、〈沉醉東風〉）填詞，最大特色是可在正字之外自由加入「襯字」（多為口語虛詞），語言更活潑通俗，押韻平仄通押。",
                  formula: "唐詩（齊言不加字） → 宋詞（長短句、詞牌、無襯字） → 元曲（曲牌、可加襯字、口語化）",
                  svgCaption: "唐詩、宋詞、元曲三大韻文體制對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐詩宋詞元曲體制對照圖">
  <defs>
    <marker id="jh8-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">古典韻文演變：近體詩 vs. 宋詞 vs. 元曲</text>
  <rect x="20" y="44" width="136" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">唐代・近體詩</text>
  <text x="30" y="90" font-size="10" fill="#0c4a6e">• 句式：整齊五／七言</text>
  <text x="30" y="110" font-size="10" fill="#0c4a6e">• 配樂：不配樂演唱</text>
  <text x="30" y="130" font-size="10" fill="#0c4a6e">• 押韻：限平聲不換韻</text>
  <text x="30" y="150" font-size="10" fill="#0c4a6e">• 襯字：不可加字</text>
  <text x="30" y="170" font-size="10" fill="#0c4a6e">• 稱號：今體詩</text>
  <line x1="156" y1="115" x2="170" y2="115" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh8-u5-m1)"/>
  <rect x="172" y="44" width="136" height="142" rx="8" fill="#dcfce7" stroke="#059669"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">宋代・詞</text>
  <text x="182" y="90" font-size="10" fill="#064e3b">• 句式：長短句</text>
  <text x="182" y="110" font-size="10" fill="#064e3b">• 配樂：依詞牌配樂</text>
  <text x="182" y="130" font-size="10" fill="#064e3b">• 押韻：平仄皆可、可換</text>
  <text x="182" y="150" font-size="10" fill="#064e3b">• 襯字：不可加襯字</text>
  <text x="182" y="170" font-size="10" fill="#064e3b">• 稱號：詩餘、樂府</text>
  <line x1="308" y1="115" x2="322" y2="115" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh8-u5-m1)"/>
  <rect x="324" y="44" width="136" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">元代・曲</text>
  <text x="334" y="90" font-size="10" fill="#78350f">• 句式：長短句更自由</text>
  <text x="334" y="110" font-size="10" fill="#78350f">• 配樂：依曲牌配樂</text>
  <text x="334" y="130" font-size="10" fill="#78350f">• 押韻：平仄通押一韻</text>
  <text x="334" y="150" font-size="10" font-weight="700" fill="#b45309">• 襯字：可自由加襯字</text>
  <text x="334" y="170" font-size="10" fill="#78350f">• 稱號：詞餘（散／劇）</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">秒辨關鍵：有「襯字」的一定是元曲；詞牌名（如念奴嬌）與題目無關</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">元曲分「散曲」（小令、套數，僅歌唱）與「雜劇」（有科白，可登臺演出）</text>
  </g>
</svg>`
                },
                {
                  heading: "馬致遠〈天淨沙・秋思〉：二十八字「秋思之祖」意象蒙太奇",
                  content:
                    "元代馬致遠的小令〈天淨沙・秋思〉被譽為「秋思之祖」。題目中「天淨沙」是曲牌名，「秋思」才是題目。前三句「枯藤老樹昏鴉，小橋流水人家，古道西風瘦馬」完全不用動詞，純以九組（十八字）名詞意象並置，構成一幅淒清蒼涼的秋日旅途長卷——其中「小橋流水人家」以溫馨安詳的家園畫面，反襯遊子漂泊無依的孤獨（以樂景寫哀情）；最後兩句「夕陽西下，斷腸人在天涯」畫龍點睛，將全篇積蓄的羈旅鄉愁推向極致。",
                  formula: "九組純名詞意象（枯藤／老樹／昏鴉／小橋／流水／人家／古道／西風／瘦馬） → 斷腸人在天涯",
                  svgCaption: "馬致遠〈天淨沙・秋思〉意象並置與以樂襯哀結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="天淨沙秋思意象並置結構圖">
  <defs>
    <marker id="jh8-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈天淨沙・秋思〉九意象蒙太奇與情感爆發</text>
  <rect x="20" y="44" width="136" height="72" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="88" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">第一句：淒涼秋景</text>
  <text x="88" y="88" text-anchor="middle" font-size="11" fill="#78350f">枯藤・老樹・昏鴉</text>
  <text x="88" y="106" text-anchor="middle" font-size="10" fill="#92400e">衰敗蕭瑟基調</text>
  <rect x="172" y="44" width="136" height="72" rx="7" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">第二句：溫馨反襯 ★</text>
  <text x="240" y="88" text-anchor="middle" font-size="11" fill="#064e3b">小橋・流水・人家</text>
  <text x="240" y="106" text-anchor="middle" font-size="10" fill="#059669">以樂景襯哀情</text>
  <rect x="324" y="44" width="136" height="72" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="392" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">第三句：孤旅疲憊</text>
  <text x="392" y="88" text-anchor="middle" font-size="11" fill="#7f1d1d">古道・西風・瘦馬</text>
  <text x="392" y="106" text-anchor="middle" font-size="10" fill="#991b1b">長途跋涉孤寂</text>
  <line x1="240" y1="116" x2="240" y2="142" stroke="#b45309" stroke-width="1.8" marker-end="url(#jh8-u5-m2)"/>
  <rect x="64" y="146" width="352" height="44" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">收束點題：夕陽西下，斷腸人在天涯</text>
  <text x="240" y="183" text-anchor="middle" font-size="10" fill="#4c1d95">全篇押「ㄚ」韻（鴉、家、馬、下、涯），平仄通押一氣呵成</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="36" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">體裁細節：「天淨沙」為曲牌名，「秋思」為題目，屬元代「散曲・小令」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在〈天淨沙・秋思〉中，為什麼淒涼的秋景裡突然插入「小橋流水人家」這樣祥和溫馨的畫面？"
            },
            standard: {
              focus: "精熟對聯「仄起平收」上下聯判斷與張貼方位規則，並系統掌握婚喪喜慶、開業祝壽等會考高頻題辭。",
              keyPoints: [
                {
                  heading: "對聯與春聯鐵律：「仄起平收」與面對大門的張貼方位",
                  content:
                    "對聯（楹聯）脫胎於律詩對仗，講究四大要件：(1)字數相等；(2)詞性相對、結構相同；(3)平仄相反，最關鍵的判別法是「仄起平收」——上聯最後一字必為仄聲（國語三、四聲或古入聲），下聯最後一字必為平聲（國語一、二聲）；(4)張貼方位：人站在門外「面對大門」時，右邊貼上聯（仄聲尾），左邊貼下聯（平聲尾），上方橫批傳統由右向左書寫（現代亦可由左向右，須視橫批文意順讀而定）。",
                  formula: "上聯（右邊・末字仄聲）＋ 下聯（左邊・末字平聲） ＝ 仄起平收（面對大門辨左右）",
                  svgCaption: "春聯上下聯「仄起平收」與面對大門張貼方位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="春聯上下聯平仄與張貼方位圖">
  <defs>
    <marker id="jh8-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">春聯判別與張貼方位（面對大門視角）</text>
  <rect x="150" y="34" width="180" height="32" rx="5" fill="#dc2626" stroke="#991b1b"/>
  <text x="240" y="55" text-anchor="middle" font-size="13" font-weight="700" fill="#fef08a">橫批：萬象更新</text>
  <rect x="92" y="76" width="54" height="122" rx="5" fill="#dc2626" stroke="#991b1b"/>
  <text x="119" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#fef08a">下聯</text>
  <text x="119" y="114" text-anchor="middle" font-size="10" fill="#ffffff">和順滿門</text>
  <text x="119" y="130" text-anchor="middle" font-size="10" fill="#ffffff">添百福</text>
  <text x="119" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#fde047">（平聲收）</text>
  <text x="119" y="176" text-anchor="middle" font-size="10" fill="#fecaca">面對門左側</text>
  <rect x="166" y="76" width="148" height="122" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/>
  <line x1="240" y1="76" x2="240" y2="198" stroke="#92400e" stroke-width="1.5"/>
  <text x="240" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#78350f">大門</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" fill="#92400e">（人立門外面向門）</text>
  <rect x="334" y="76" width="54" height="122" rx="5" fill="#dc2626" stroke="#991b1b"/>
  <text x="361" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#fef08a">上聯</text>
  <text x="361" y="114" text-anchor="middle" font-size="10" fill="#ffffff">平安二字</text>
  <text x="361" y="130" text-anchor="middle" font-size="10" fill="#ffffff">值千金</text>
  <text x="361" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#fde047">（仄聲起）</text>
  <text x="361" y="176" text-anchor="middle" font-size="10" fill="#fecaca">面對門右側</text>
  <g class="svg-anno">
    <rect x="24" y="208" width="432" height="34" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">防雷範例：「爆竹聲中一歲除（平）→ 下聯」vs「春風送暖入屠蘇」須看末字平仄！</text>
  </g>
</svg>`
                },
                {
                  heading: "會考高頻應用文「題辭」分類速記（婚嫁、祝壽、開業、醫界、哀輓）",
                  content:
                    "題辭是於特定場合致贈匾額、花籃或禮金袋上的四字賀詞或輓詞，最忌用錯場合或性別：(1)結婚賀詞：宜室宜家、琴瑟和鳴、天作之合、百年好合；(2)訂婚：文定厥祥、白首成約；(3)生男（弄璋）／生女（弄瓦）；(4)祝壽：男壽用「松柏長青、南極星輝」、女壽用「慈竹長春、瑤池春永」、雙壽用「椿萱並茂」；(5)開業／商界：駿業宏開、近悅遠來、貨殖流芳；(6)醫界：杏林春暖、華佗再世、懸壺濟世（注意：「杏壇」指教育界，「杏林」才是醫界！）；(7)哀輓：男喪「道範長存、典範夙昭」、女喪「懿範長存、母儀千古」、學界「教澤永懷」。",
                  formula: "男璋女瓦｜醫界杏林・教界杏壇｜男道範・女懿範｜雙壽椿萱並茂",
                  svgCaption: "會考高頻題辭五大場合速查與避雷圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高頻題辭五大場合速查圖">
  <defs>
    <marker id="jh8-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#db2777"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考必背題辭分類速查網</text>
  <rect x="20" y="40" width="140" height="72" rx="7" fill="#fce7f3" stroke="#db2777"/>
  <text x="90" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">婚嫁／生子</text>
  <text x="90" y="80" text-anchor="middle" font-size="10" fill="#831843">結婚：宜室宜家、琴瑟和鳴</text>
  <text x="90" y="98" text-anchor="middle" font-size="10" fill="#831843">生男弄璋／生女弄瓦</text>
  <rect x="170" y="40" width="140" height="72" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">祝壽賀詞</text>
  <text x="240" y="80" text-anchor="middle" font-size="10" fill="#78350f">男：松柏長青、南極星輝</text>
  <text x="240" y="98" text-anchor="middle" font-size="10" fill="#78350f">女：慈竹長春／雙：椿萱並茂</text>
  <rect x="320" y="40" width="140" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">開業／居室</text>
  <text x="390" y="80" text-anchor="middle" font-size="10" fill="#14532d">商界：駿業宏開、近悅遠來</text>
  <text x="390" y="98" text-anchor="middle" font-size="10" fill="#14532d">遷居：鶯遷喬木、里仁為美</text>
  <rect x="20" y="124" width="212" height="64" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">行業專屬（超易混淆！）</text>
  <text x="126" y="164" text-anchor="middle" font-size="10" fill="#0c4a6e">醫界：杏林春暖、懸壺濟世</text>
  <text x="126" y="180" text-anchor="middle" font-size="10" fill="#0c4a6e">教育：杏壇之光、春風化雨</text>
  <rect x="248" y="124" width="212" height="64" rx="7" fill="#f1f5f9" stroke="#475569"/>
  <text x="354" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">哀輓（嚴格分性別！）</text>
  <text x="354" y="164" text-anchor="middle" font-size="10" fill="#334155">男喪：道範長存、音容宛在</text>
  <text x="354" y="180" text-anchor="middle" font-size="10" fill="#334155">女喪：懿範長存、淑德永昭</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">鐵律辨析：「杏林」＝醫界（董奉種杏典故）；「杏壇」＝教育界（孔子講學處）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#7f1d1d">「懿、淑、慈、萱、坤」專用於女性；「椿、乾、南極」專用於男性</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "朋友新開一間中醫診所，小美想送匾額祝賀，該題「杏壇之光」還是「杏林春暖」？為什麼？"
            },
            advanced: {
              focus: "[超綱延伸] 認識宋詞「豪放派」與「婉約派」風格對照，並判讀行業對聯與名勝古蹟人物聯。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 宋詞雙峰：婉約派（李煜、李清照）vs. 豪放派（蘇軾、辛棄疾）",
                  content:
                    "[超綱延伸] 宋詞發展形成兩大美學流派：(1)婉約派（詞之正宗）：題材多寫男女戀情、離愁別恨、詠物傷春，語言細膩含蓄、音律協美，代表作家有柳永、李清照（南渡後詞風轉趨悽苦深沉），以及五代南唐後主李煜（詞聖，亡國後作品突破花間格局）；(2)豪放派：由北宋蘇軾開創「以詩為詞」，打破詞僅寫柔情的藩籬，題材擴大至詠史懷古、報國壯志與農村風光，南宋辛棄疾更將愛國悲憤推向高峰，與蘇軾並稱「蘇辛」。",
                  formula: "婉約派（細膩柔美・柳永、李清照） vs. 豪放派（雄渾曠達・蘇軾、辛棄疾）",
                  svgCaption: "[超綱延伸] 宋詞婉約派與豪放派風格對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宋詞婉約派與豪放派對照圖">
  <defs>
    <marker id="jh8-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 宋詞雙峰：婉約派 vs. 豪放派</text>
  <rect x="20" y="46" width="206" height="142" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
  <text x="123" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#9d174d">婉約派</text>
  <text x="32" y="92" font-size="11" fill="#831843">• 題材：離愁別緒、閨怨傷春</text>
  <text x="32" y="114" font-size="11" fill="#831843">• 風格：含蓄細膩、纏綿深情</text>
  <text x="32" y="136" font-size="11" fill="#831843">• 代表：柳永、李清照、秦觀</text>
  <text x="32" y="158" font-size="10" fill="#9d174d">• 名句：尋尋覓覓，冷冷清清</text>
  <text x="32" y="176" font-size="10" fill="#9d174d">  問君能有幾多愁（李煜）</text>
  <rect x="254" y="46" width="206" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="357" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">豪放派</text>
  <text x="266" y="92" font-size="11" fill="#0c4a6e">• 題材：詠史懷古、邊塞愛國</text>
  <text x="266" y="114" font-size="11" fill="#0c4a6e">• 風格：氣象恢宏、激昂曠達</text>
  <text x="266" y="136" font-size="11" fill="#0c4a6e">• 代表：蘇軾、辛棄疾（蘇辛）</text>
  <text x="266" y="158" font-size="10" fill="#0369a1">• 名句：大江東去，浪淘盡</text>
  <text x="266" y="176" font-size="10" fill="#0369a1">  醉裡挑燈看劍（辛棄疾）</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">注意：名家風格非單一！蘇軾也有婉約深情名作〈江城子〉（十年生死兩茫茫）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#78350f">詞依字數分：小令（58 字內）、中調（59–90 字）、長調（91 字以上）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 人物古蹟聯與行業對聯線索解碼",
                  content:
                    "[超綱延伸] 會考常給一副對聯要求推斷「所詠歷史人物」或「適用行業商店」，解題關鍵在於鎖定聯中「典故關鍵字」：(1)人物聯：如「收二川，排八陣，六出七擒……出師表」必為諸葛亮；「世上瘡痍，詩中聖哲；民間疾苦，筆底波瀾」必為杜甫；「楓葉四弦秋，棖觸天涯遷謫恨；潯陽千尺水，勾留江上別離情」必為白居易〈琵琶行〉；(2)行業聯：「雖是毫末技藝，卻是頂上功夫」為理髮店；「但願世間人無病，何妨架上藥生塵」為藥房；「刻刻催人資警醒，聲聲勸爾惜光陰」為鐘錶店。",
                  formula: "人物／行業聯解碼法：抓核心物件（毫末頂上→理髮、藥生塵→藥房）＋ 抓典故作品（出師表→諸葛亮）",
                  svgCaption: "[超綱延伸] 歷史人物聯與行業聯關鍵字解碼圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人物聯與行業聯關鍵字解碼圖">
  <defs>
    <marker id="jh8-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 對聯線索解碼：人物廟宇聯與行業聯</text>
  <rect x="20" y="42" width="212" height="144" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="126" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">歷史人物聯關鍵詞</text>
  <text x="32" y="88" font-size="10" fill="#064e3b">• 八陣、六出、出師表 → 諸葛亮</text>
  <text x="32" y="110" font-size="10" fill="#064e3b">• 詩中聖哲、民間疾苦 → 杜甫</text>
  <text x="32" y="132" font-size="10" fill="#064e3b">• 青蓮、酒仙、采石江 → 李白</text>
  <text x="32" y="154" font-size="10" fill="#064e3b">• 五柳、菊花、桃花源 → 陶淵明</text>
  <text x="32" y="176" font-size="10" fill="#064e3b">• 琵琶、潯陽江、四弦 → 白居易</text>
  <rect x="248" y="42" width="212" height="144" rx="8" fill="#fffbeb" stroke="#d97706"/>
  <text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">商業行業聯關鍵詞</text>
  <text x="260" y="88" font-size="10" fill="#78350f">• 毫末技藝、頂上功夫 → 理髮店</text>
  <text x="260" y="110" font-size="10" fill="#78350f">• 世間無病、架上藥塵 → 藥房</text>
  <text x="260" y="132" font-size="10" fill="#78350f">• 聲聲惜陰、刻刻警醒 → 鐘錶店</text>
  <text x="260" y="154" font-size="10" fill="#78350f">• 磨礪以須、鋒芒畢露 → 剪刀店</text>
  <text x="260" y="176" font-size="10" fill="#78350f">• 胸羅萬卷、開卷有益 → 書店</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">解題訣竅：先抓聯中「專屬物象／典故詞」，再驗證上下聯是否符合「仄起平收」</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#0c4a6e">例：「功夫（平）」必在下聯，「技藝（仄）」必在上聯</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 「四面湖山歸眼底，萬家憂樂到心頭」這副名勝對聯掛在何處？歌詠哪位宋代名臣？"
            }
          },
          confusions: [
            {
              title: "會考最易誤用題辭「雙胞胎」對照表",
              compareTable: {
                headers: ["易混雙胞胎", "正確適用對象", "記憶關鍵字"],
                rows: [
                  ["杏林春暖 vs. 杏壇之光", "杏林＝醫界（董奉治病種杏）；杏壇＝教育界（孔子杏壇講學）", "林＝醫、壇＝教"],
                  ["弄璋之喜 vs. 弄瓦之喜", "弄璋＝生男孩（玉圭）；弄瓦＝生女孩（紡磚）", "璋（王旁玉器）男、瓦（紡織）女"],
                  ["道範長存 vs. 懿範長存", "道範／典範＝哀輓男性；懿範／淑德＝哀輓女性", "懿、淑專指女性美德"],
                  ["椿庭 vs. 萱堂（椿萱並茂）", "椿＝父親（男壽）；萱＝母親（女壽）；椿萱並茂＝父母雙壽", "父椿母萱"]
                ]
              },
              trapAlert: "切忌把「哀輓用詞」（如音容宛在、哲人其萎）誤用於祝壽或退休，也切忌把「賀新婚」（宜室宜家）誤用於賀新居落成（美輪美奐、鶯遷喬木）！"
            },
            {
              title: "詞牌名、曲牌名與詩題辨析",
              compareTable: {
                headers: ["範例名稱", "真實性質", "常見誤解陷阱"],
                rows: [
                  ["〈天淨沙・秋思〉", "「天淨沙」是曲牌名，「秋思」是題目", "誤以為整首曲在描寫沙漠風景"],
                  ["〈水調歌頭・明月幾時有〉", "「水調歌頭」是詞牌名，內容寫中秋懷弟", "誤以為這首詞在教人游泳或寫水流"],
                  ["〈虞美人・春花秋月何時了〉", "「虞美人」是詞牌名，李煜用以寫亡國之痛", "誤以為李煜在歌詠項羽愛妃虞姬"],
                  ["〈山居秋暝〉", "近體詩詩題，直接點明寫作內容（秋日山居黃昏）", "詩題與內容高度相關，不同於詞曲牌名"]
                ]
              },
              trapAlert: "詞牌與曲牌只決定「音樂曲調、字數、句式、平仄與押韻」，與詞曲實際描寫的內容通常毫無關聯！"
            }
          ],
          questions: [
            {
              id: "jh-jh8-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "韻文體裁辨析",
              stem: "關於唐代近體詩、宋詞與元曲三種古典韻文的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "近體詩與宋詞皆可在正字之外自由加入口語「襯字」，元曲則嚴格禁止" },
                { label: "B", text: "宋詞依詞牌填字、不加襯字；元曲依曲牌填詞且可自由加入襯字，語言較通俗活潑" },
                { label: "C", text: "詞牌名與曲牌名皆必須嚴格反映作品的主題內容，否則違反格律" },
                { label: "D", text: "宋詞又稱「詞餘」，元曲又稱「詩餘」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "核對三者核心差異：能加「襯字」是元曲獨有特色；詞稱「詩餘」、曲稱「詞餘」；詞牌曲牌只管格律曲調，通常無關內容。"
                ],
                conceptBasis: "詩、詞、曲三大古典韻文體制比較。",
                optionAnalysis: {
                  A: "錯誤：顛倒了！只有元曲可自由加襯字，詩與詞皆不可。",
                  B: "正確：精準概括宋詞與元曲的體制與襯字差異。",
                  C: "錯誤：詞牌、曲牌大多僅規範格律曲調，與實際內容無關。",
                  D: "錯誤：順序顛倒，宋詞稱「詩餘」，元曲稱「詞餘」。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "對聯上下聯判別",
              stem: "過年貼春聯時，爺爺拿出兩幅對聯：「甲：爆竹聲中辭舊歲」、「乙：梅花香裡報新春」。依據「仄起平收」與面對大門的張貼規則，下列貼法何者正確？",
              options: [
                { label: "A", text: "甲為上聯（末字「歲」仄聲），應貼在面對大門的右側；乙為下聯（末字「春」平聲），應貼在左側" },
                { label: "B", text: "乙為上聯，應貼在面對大門的右側；甲為下聯，應貼在左側" },
                { label: "C", text: "甲為上聯，應貼在面對大門的左側；乙為下聯，應貼在右側" },
                { label: "D", text: "兩聯平仄完全相同，左右兩邊可以隨意互換張貼" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨別末字平仄：「歲」（四聲，仄聲）→ 上聯；「春」（一聲，平聲）→ 下聯。",
                  "核對張貼方位：面對大門時，「右上左下」（右側貼上聯，左側貼下聯）。"
                ],
                conceptBasis: "春聯「仄起平收」與「面對大門右上左下」規則。",
                optionAnalysis: {
                  A: "正確：末字「歲」仄起為上聯貼右、「春」平收為下聯貼左。",
                  B: "錯誤：將上下聯平仄完全判反。",
                  C: "錯誤：張貼方位左右顛倒（面對大門應為右上左下）。",
                  D: "錯誤：末字平仄相反，不可隨意互換。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "元曲名篇賞析",
              passage: {
                title: "馬致遠〈天淨沙・秋思〉",
                meta: "公版元曲｜散曲小令・秋思之祖",
                blocks: [
                  {
                    label: "選文",
                    body: "枯藤老樹昏鴉，小橋流水人家，古道西風瘦馬。夕陽西下，斷腸人在天涯。"
                  }
                ]
              },
              stem: "關於馬致遠〈天淨沙・秋思〉的寫作技巧與賞析，下列敘述何者最為準確？",
              options: [
                { label: "A", text: "「天淨沙」是本曲的題目，旨在描寫秋日沙漠黃沙漫天的景象" },
                { label: "B", text: "本曲選自元代雜劇，劇中須搭配角色對話與舞臺動作演出" },
                { label: "C", text: "全曲共五句，因「馬、下」為仄聲、「鴉、家、涯」為平聲，所以這首曲完全沒有押韻" },
                { label: "D", text: "前三句完全不用動詞，以九組名詞意象並置營造淒清氛圍，其中「小橋流水人家」更以溫馨家園反襯遊子漂泊之苦" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "確認寫作手法：前三句純用 9 組名詞意象拼貼（蒙太奇），「小橋流水人家」屬「以樂景寫哀情」之反襯。",
                  "排除錯誤：天淨沙是曲牌；元曲允許平仄通押，本曲五句全押「ㄚ」韻；本作為散曲小令，非雜劇。"
                ],
                conceptBasis: "〈天淨沙・秋思〉意象並置、反襯手法與元曲押韻常識。",
                optionAnalysis: {
                  A: "錯誤：「天淨沙」為曲牌名，「秋思」才是題目。",
                  B: "錯誤：本曲屬「散曲・小令」，僅清唱無科白表演，非雜劇。",
                  C: "錯誤：元曲採「平仄通押」，鴉、家、馬、下、涯五字皆押「ㄚ」韻。",
                  D: "正確：精準分析無動詞名詞並置與以樂景襯哀情的藝術效果。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "應用文題辭實務",
              passage: {
                title: "社區生活情境：四張賀匾與花籃清單",
                meta: "原創會考生活情境題",
                blocks: [
                  {
                    label: "情境紀錄",
                    body: "林家本週要送出四份賀禮或慰問花籃：\n1. 祝賀表姊新婚之喜\n2. 祝賀陳醫師的中醫診所開幕\n3. 祝賀鄰居王老太太七十大壽\n4. 祝賀好友搬進新落成的透天厝"
                  }
                ]
              },
              stem: "依據上述四項情境，林家依序選用下列哪一組題辭最為恰當且完全無誤？",
              options: [
                { label: "A", text: "宜室宜家／杏壇之光／松柏長青／美輪美奐" },
                { label: "B", text: "宜室宜家／杏林春暖／慈竹長春／鶯遷喬木" },
                { label: "C", text: "弄瓦之喜／懸壺濟世／椿萱並茂／駿業宏開" },
                { label: "D", text: "天作之合／杏林春暖／懿範長存／里仁為美" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐項核對場合與性別：1.新婚→宜室宜家；2.中醫診所→杏林春暖；3.老太太女壽→慈竹長春；4.搬入新居→鶯遷喬木。",
                  "排除地雷：A「杏壇」為教育界、「松柏長青」多為男壽；C「弄瓦」為生女、「椿萱」為雙壽、「駿業」為商店開業；D「懿範長存」是女喪哀輓大忌！"
                ],
                conceptBasis: "婚嫁、醫界、女壽、遷居與哀輓題辭精準匹配。",
                optionAnalysis: {
                  A: "錯誤：「杏壇」誤用於醫界，「松柏長青」偏男壽。",
                  B: "正確：四項場合、行業與性別完全精準對應。",
                  C: "錯誤：「弄瓦」指生女非結婚，「椿萱並茂」指父母雙壽，「駿業宏開」指商號開業。",
                  D: "錯誤：「懿範長存」為哀輓女性喪事用語，絕不可用於祝壽！"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "對聯填空與對仗",
              passage: {
                title: "書房對聯配對測驗",
                meta: "原創對聯格律題",
                blocks: [
                  {
                    label: "上聯",
                    body: "萬卷詩書開眼界"
                  }
                ]
              },
              stem: "若書房上聯為「萬卷詩書開眼界」，依據字數、詞性對仗與「仄起平收」規則，下列哪一句最適合作為下聯？",
              options: [
                { label: "A", text: "一窗風月潤心田" },
                { label: "B", text: "千秋歲月明心志" },
                { label: "C", text: "讀書破萬卷有神" },
                { label: "D", text: "清風明月本無價" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "拆解上聯結構與末字：「萬卷（數量）詩書（名詞）開（動詞）眼界（名詞，末字『界』仄聲）」。",
                  "核對下聯須符合：數量＋名詞＋動詞＋名詞，且末字為平聲。「一窗（數量）風月（名詞）潤（動詞）心田（名詞，末字『田』二聲平聲）」完全工整！"
                ],
                conceptBasis: "對聯詞性結構對仗與平聲收尾規則。",
                optionAnalysis: {
                  A: "正確：詞性結構逐字對仗，且末字「田」為平聲，符合仄起平收。",
                  B: "錯誤：末字「志」為四聲仄聲，違反下聯平聲收尾規則。",
                  C: "錯誤：句法結構與上聯完全不對仗。",
                  D: "錯誤：「清風明月」非數量詞開頭，且末字「價」為仄聲。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "宋詞名篇理解",
              passage: {
                title: "李煜〈虞美人〉（節錄）",
                meta: "公版詞作｜五代南唐詞聖名篇",
                blocks: [
                  {
                    label: "選文",
                    body: "春花秋月何時了，往事知多少。小樓昨夜又東風，故國不堪回首月明中。雕欄玉砌應猶在，只是朱顏改。問君能有幾多愁？恰似一江春水向東流。"
                  }
                ]
              },
              stem: "關於李煜〈虞美人〉末二句「問君能有幾多愁？恰似一江春水向東流」的修辭與意境，下列分析何者最適切？",
              options: [
                { label: "A", text: "表現詞人看見春花秋月與春水東流後，早已釋懷忘卻亡國往事" },
                { label: "B", text: "運用誇飾與借代，描寫江南春天連日豪雨造成長江潰堤的災情" },
                { label: "C", text: "運用設問與譬喻，將抽象無形的亡國之愁具體化為奔騰不絕的一江春水，極具感染力" },
                { label: "D", text: "全詞語言粗俗詼諧，屬於標準的豪放邊塞詞風" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識修辭：「問君能有幾多愁？」（提問／設問）＋「恰似一江春水向東流」（譬喻，以具象水勢喻抽象哀愁）。",
                  "體會情感：愁緒如滾滾春江水般連綿無盡、奔騰東流，寫盡亡國之痛。"
                ],
                conceptBasis: "李煜〈虞美人〉化抽象為具體譬喻手法與亡國之愁。",
                optionAnalysis: {
                  A: "錯誤：「故國不堪回首」「春花秋月何時了」正顯痛苦深重，並未釋懷。",
                  B: "錯誤：非寫實水災，乃借江水比喻愁苦無窮。",
                  C: "正確：精準點出設問與化虛為實的譬喻張力。",
                  D: "錯誤：此詞深沉淒婉，非粗俗詼諧，亦非邊塞詞。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "行業對聯解碼 [超綱延伸]",
              stem: "[超綱延伸] 某條老街上有一家傳統店鋪掛著對聯：「但願世間人無病，何妨架上藥生塵。」這副對聯最適合張貼在哪種店鋪門口，且其背後展現何種職業倫理？",
              options: [
                { label: "A", text: "古董店；期盼收藏品放得越久越值錢" },
                { label: "B", text: "理髮店；希望客人都不必剪頭髮" },
                { label: "C", text: "清潔公司；強調店內架上絕不允許沾染灰塵" },
                { label: "D", text: "藥房／中醫診所；寧可生意清淡藥品蒙塵，也盼世人健康無病，彰顯醫者仁心" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "抓取關鍵詞：「人無病」、「架上藥生塵」直接指向藥房或中醫診所。",
                  "解讀深意：商家通常盼望生意興隆，唯有醫藥業者反其道而行，寧願架上藥品積灰塵賣不出去，也希望世間人人安康，充分展現仁心仁術。"
                ],
                conceptBasis: "[超綱延伸] 傳統行業對聯關鍵字解碼與人文意涵。",
                optionAnalysis: {
                  A: "錯誤：與「人無病」「藥生塵」無關。",
                  B: "錯誤：理髮店常用「毫末技藝，頂上功夫」。",
                  C: "錯誤：望文生義誤解「生塵」。",
                  D: "正確：準確對應藥房行業與醫者仁心的崇高胸懷。"
                }
              }
            },
            {
              id: "jh-jh8-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "歷史人物聯辨識 [超綱延伸]",
              passage: {
                title: "清代名勝古蹟祠堂聯",
                meta: "公版經典對聯｜人物典故判讀",
                blocks: [
                  {
                    label: "選文",
                    body: "收二川，排八陣，六出七擒，五丈原前，點四十九盞明燈，一心只為酬三顧；\n取西蜀，定南蠻，東和北拒，中軍帳裡，變金木土爻神卦，水面偏能用火攻。"
                  }
                ]
              },
              stem: "[超綱延伸] 細讀上列對聯中的典故與數字鑲嵌巧思，這副對聯所歌詠的歷史人物應為下列何者？",
              options: [
                { label: "A", text: "漢高祖劉邦" },
                { label: "B", text: "唐代詩聖杜甫" },
                { label: "C", text: "南宋名將岳飛" },
                { label: "D", text: "三國蜀漢丞相諸葛亮" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "鎖定核心典故：排八陣（八陣圖）、六出（六出祁山）、七擒（七擒孟獲）、五丈原、酬三顧（劉備三顧茅廬）、定南蠻、水面用火攻（赤壁借東風火攻），全數指向諸葛亮。",
                  "欣賞巧思：上聯嵌一至十數字，下聯嵌東西南北中五方與金木水火土五行，堪稱奇聯。"
                ],
                conceptBasis: "[超綱延伸] 歷史人物聯典故解碼（諸葛亮）。",
                optionAnalysis: {
                  A: "錯誤：劉邦為西漢開國君主，與三顧茅廬、五丈原無關。",
                  B: "錯誤：杜甫為唐代詩人，雖曾寫詩歌詠諸葛亮，但非本聯主角。",
                  C: "錯誤：岳飛為南宋抗金名將，與定南蠻、取西蜀無關。",
                  D: "正確：所有典故皆精準對應三國諸葛亮生平功業。"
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
          bookLabel: "國中國文",
          track: "必修",
          code: "Ch6",
          title: "論說文三要素與文言常見虛詞／詞類活用",
          subtitle: "論點論據論證反駁策略＋文言六大高頻虛詞（之、其、而、以、於、為）精解",
          examTags: ["論說文三要素", "論點論據論證", "駁論策略", "文言虛詞", "詞類活用", "會考文言通關"],
          summary:
            "本單元為八年級語文能力的雙重總收束：現代文方面精研議論文「論點、論據、論證」三要素與「立論／駁論」攻防結構；文言文方面系統整理國中會考出現率最高的六大虛詞（之、其、而、以、於、為）與名詞作動詞、形容詞作動詞等「詞類活用」判讀法，全面打通課外古文閱讀與會考寫作。",
          seniorBridge: {
            title: "高中銜接：先秦諸子論辯散文、高中文言虛詞十八字與國寫情意／知性議論",
            desc: "八年級徹底掌握論說文三要素與文言六大虛詞、詞類活用，將直接成為高中讀懂〈諫逐客書〉、〈師說〉、〈出師表〉與拿高分議論文的核心引擎。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "認識論說文「論點、論據、論證」三要素，並掌握常見事實論據與道理論據的區別。",
              keyPoints: [
                {
                  heading: "論說文三要素：論點、論據與論證",
                  content:
                    "一篇有說服力的論說文（議論文）必須具備三大支柱：(1)論點（作者的主張與立場）：回答「要證明什麼」，必須明確、唯一且可檢驗，常出現在首段破題或末段總結；(2)論據（支持論點的材料）：回答「用什麼來證明」，分為「事實論據」（歷史事例、新聞案例、統計數據）與「道理論據」（名言警句、科學定律、邏輯常識）；(3)論證（用論據推導論點的過程與方法）：回答「怎麼證明」，常見有舉例論證、引用論證、對比論證與比喻論證。",
                  formula: "論點（主張什麼） ＋ 論據（事實／道理材料） ＋ 論證（推論連結方法） ＝ 完整議論文",
                  svgCaption: "論說文三要素與四大常見論證方法結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="論說文三要素結構圖">
  <defs>
    <marker id="jh8-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">論說文三大支柱：論點、論據、論證</text>
  <rect x="130" y="38" width="220" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="240" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">論點（中心主張）</text>
  <text x="240" y="72" text-anchor="middle" font-size="10" fill="#1e3a8a">明確表態：我想證明什麼？</text>
  <line x1="184" y1="106" x2="216" y2="82" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jh8-u6-m1)"/>
  <line x1="296" y1="106" x2="264" y2="82" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jh8-u6-m1)"/>
  <rect x="24" y="108" width="204" height="82" rx="8" fill="#dcfce7" stroke="#059669"/>
  <text x="126" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">論據（支撐材料）</text>
  <text x="36" y="150" font-size="10" fill="#064e3b">• 事實論據：史實、人物事例、數據</text>
  <text x="36" y="170" font-size="10" fill="#064e3b">• 道理論據：名言佳句、公理定律</text>
  <rect x="252" y="108" width="204" height="82" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">論證（推理橋梁）</text>
  <text x="264" y="150" font-size="10" fill="#78350f">• 舉例論證・引用論證</text>
  <text x="264" y="170" font-size="10" fill="#78350f">• 正反對比論證・比喻論證</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="221" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">會考速辨：「論題」只是討論對象（如：手機使用），「論點」才是明確立場</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#4c1d95">（例：「國中生應適度規範手機使用時間」才是完整論點）</text>
  </g>
</svg>`
                },
                {
                  heading: "立論與駁論：如何運用「讓步—轉折」增強說服力",
                  content:
                    "議論文按論證方向可分為「立論」（正面確立自己的主張）與「駁論」（先批駁對方錯誤觀點，再確立己方立場）。高分議論文最常運用「讓步—轉折（欲抑先揚）」反駁策略：先承認對方觀點中合理的部分（訊號詞：誠然、固然、不可否認），再以轉折詞（然而、但是、殊不知）指出對方忽略的盲點或更重大的弊端，如此既顯得客觀大度，又能精準擊中對手要害。",
                  formula: "高階反駁公式：誠然／固然（讓步承認部分事實） → 然而／殊不知（轉折切入核心漏洞） → 因此（確立己見）",
                  svgCaption: "議論文「讓步—轉折」反駁結構流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="議論文讓步轉折反駁流程圖">
  <defs>
    <marker id="jh8-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">駁論核心武器：「讓步—轉折」四步攻防</text>
  <rect x="20" y="54" width="96" height="106" rx="7" fill="#f1f5f9" stroke="#64748b"/>
  <text x="68" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">1. 樹靶</text>
  <text x="68" y="98" text-anchor="middle" font-size="10" fill="#475569">簡述對方主張</text>
  <text x="68" y="122" text-anchor="middle" font-size="10" fill="#475569">「有人認為…」</text>
  <line x1="116" y1="107" x2="132" y2="107" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jh8-u6-m2)"/>
  <rect x="136" y="54" width="96" height="106" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="184" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. 讓步</text>
  <text x="184" y="98" text-anchor="middle" font-size="10" fill="#78350f">承認局部合理</text>
  <text x="184" y="122" text-anchor="middle" font-size="10" fill="#78350f">「誠然／固然」</text>
  <line x1="232" y1="107" x2="248" y2="107" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jh8-u6-m2)"/>
  <rect x="252" y="54" width="96" height="106" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="300" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">3. 轉折駁斥</text>
  <text x="300" y="98" text-anchor="middle" font-size="10" fill="#7f1d1d">直擊核心漏洞</text>
  <text x="300" y="122" text-anchor="middle" font-size="10" fill="#7f1d1d">「然而／殊不知」</text>
  <line x1="348" y1="107" x2="364" y2="107" stroke="#dc2626" stroke-width="1.5" marker-end="url(#jh8-u6-m2)"/>
  <rect x="368" y="54" width="92" height="106" rx="7" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
  <text x="414" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">4. 立己見</text>
  <text x="414" y="98" text-anchor="middle" font-size="10" fill="#064e3b">提出己方論點</text>
  <text x="414" y="122" text-anchor="middle" font-size="10" fill="#064e3b">「因此／唯有」</text>
  <g class="svg-anno">
    <rect x="24" y="182" width="432" height="56" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="203" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">閱讀測驗抓主旨秘訣：凡見「固然……然而……」句型</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#0c4a6e">作者真正的核心立場必定落在「然而／但是」之後！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "如果一段議論文先寫「誠然，人工智慧能大幅節省查詢資料的時間，然而過度依賴卻可能削弱青少年的獨立思考能力」，作者的核心立場是什麼？"
            },
            standard: {
              focus: "系統掌握文言六大高頻虛詞（之、其、而、以、於、為）的多重詞性與上下文判讀規則。",
              keyPoints: [
                {
                  heading: "文言虛詞三劍客：「之、其、而」高頻義項速查",
                  content:
                    "讀懂課外古文的最大關鍵是掌握高頻虛詞：(1)「之」：①代詞（他／她／它，例：學而時習之）；②助詞「的」（例：水陸草木之花）；③動詞「前往」（例：送孟浩然之廣陵）；④主謂間取消獨立性或提賓助詞（例：何陋之有）。(2)「其」：①代詞（他的／它的，例：亦不詳其姓字）；②指示代詞（那、其中，例：其一犬坐於前）；③語氣副詞（表反問「難道」或推測「大概」）。(3)「而」：連詞，依上下文關係分：①並列（蟹六跪而二螯）；②順承（溫故而知新）；③轉折（出淤泥而不染）；④修飾（默而識之）。",
                  formula: "之（代／的／往／助）｜其（他／那／豈）｜而（並列／順承／轉折／修飾）",
                  svgCaption: "文言高頻虛詞「之、其、而」義項分類速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言虛詞之其而分類速查圖">
  <defs>
    <marker id="jh8-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文言高頻虛詞（上）：之、其、而</text>
  <rect x="20" y="42" width="138" height="146" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="89" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">「之」四大用法</text>
  <text x="30" y="88" font-size="10" fill="#0c4a6e">1. 代詞：它／他（習之）</text>
  <text x="30" y="110" font-size="10" fill="#0c4a6e">2. 助詞：的（草木之花）</text>
  <text x="30" y="132" font-size="10" fill="#0c4a6e">3. 動詞：前往（之廣陵）</text>
  <text x="30" y="154" font-size="10" fill="#0c4a6e">4. 虛助：提賓／取消獨立</text>
  <text x="30" y="174" font-size="10" fill="#0369a1">（何陋之有／蓮之出）</text>
  <rect x="171" y="42" width="138" height="146" rx="8" fill="#dcfce7" stroke="#059669"/>
  <text x="240" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">「其」三大用法</text>
  <text x="181" y="88" font-size="10" fill="#064e3b">1. 代詞：他的／它的</text>
  <text x="181" y="108" font-size="10" fill="#064e3b">   （不詳其姓字）</text>
  <text x="181" y="132" font-size="10" fill="#064e3b">2. 指示：那／其中</text>
  <text x="181" y="152" font-size="10" fill="#064e3b">3. 語氣：難道／大概</text>
  <text x="181" y="174" font-size="10" fill="#059669">   （其真無馬邪）</text>
  <rect x="322" y="42" width="138" height="146" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="391" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">「而」四種連接</text>
  <text x="332" y="88" font-size="10" fill="#78350f">1. 轉折：卻（出淤泥而不染）</text>
  <text x="332" y="112" font-size="10" fill="#78350f">2. 順承：就（學而時習之）</text>
  <text x="332" y="136" font-size="10" fill="#78350f">3. 並列：又（敏而好學）</text>
  <text x="332" y="160" font-size="10" fill="#78350f">4. 修飾：地（欣然而起）</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">判讀技巧：「之」後接地點必為動詞「往」；「而」前後語意相反必表轉折「卻」</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#7f1d1d">遇到多義虛詞一律放回整句語境代入翻譯，切忌死背單一解釋</text>
  </g>
</svg>`
                },
                {
                  heading: "文言虛詞後三雄：「以、於、為」精準辨析",
                  content:
                    "(4)「以」：①介詞「用、拿」（例：徐噴以煙）；②介詞「憑藉、因為」（例：不以物喜）；③連詞「來、用來」（例：銜觴賦詩，以樂其志）；④動詞「認為」（例：自以為是）。(5)「於」：萬用介詞，依語境譯為：①在、到（例：相與步於中庭）；②對、對於（例：不戚戚於貧賤）；③比（例：冰，水為之，而寒於水）；④被（表被動，例：勞力者治於人）。(6)「為」：注意兩大讀音！讀 ㄨㄟˊ 時作「成為、作為、是、被」（例：因以為號焉、為人所笑）；讀 ㄨㄟˋ 時作介詞「替、給、為了、因為」（例：為虎作倀、不足為外人道也）。",
                  formula: "以（用／因／來／認為）｜於（在／對／比／被）｜為（ㄨㄟˊ做・是・被／ㄨㄟˋ替・為了）",
                  svgCaption: "文言高頻虛詞「以、於、為」義項與讀音對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言虛詞以於為對照圖">
  <defs>
    <marker id="jh8-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文言高頻虛詞（下）：以、於、為</text>
  <rect x="20" y="42" width="138" height="146" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="89" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#5b21b6">「以」四大用法</text>
  <text x="30" y="88" font-size="10" fill="#4c1d95">1. 用、拿（徐噴以煙）</text>
  <text x="30" y="110" font-size="10" fill="#4c1d95">2. 因為（不以物喜）</text>
  <text x="30" y="132" font-size="10" fill="#4c1d95">3. 來、用來（以樂其志）</text>
  <text x="30" y="154" font-size="10" fill="#4c1d95">4. 把、將（因以為號）</text>
  <text x="30" y="174" font-size="10" fill="#5b21b6">（以之為號，省「之」）</text>
  <rect x="171" y="42" width="138" height="146" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="240" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#9d174d">「於」四大介詞</text>
  <text x="181" y="88" font-size="10" fill="#831843">1. 在（步於中庭）</text>
  <text x="181" y="110" font-size="10" fill="#831843">2. 對於（戚戚於貧賤）</text>
  <text x="181" y="132" font-size="10" fill="#831843">3. 比（寒於水、苛於虎）</text>
  <text x="181" y="154" font-size="10" fill="#831843">4. 被（治於人・表被動）</text>
  <rect x="322" y="42" width="138" height="146" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="391" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="#115e59">「為」二音辨義</text>
  <text x="332" y="88" font-size="10" font-weight="700" fill="#0f766e">讀 ㄨㄟˊ：</text>
  <text x="332" y="106" font-size="10" fill="#134e4a">做、成為、是、被</text>
  <text x="332" y="132" font-size="10" font-weight="700" fill="#0f766e">讀 ㄨㄟˋ：</text>
  <text x="332" y="150" font-size="10" fill="#134e4a">替、給、為了、因為</text>
  <text x="332" y="170" font-size="10" fill="#134e4a">（不足為外人道也）</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">超頻句式：「為……所……」＝ 表被動（例：舌一吐而二蟲盡為所吞）</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#78350f">「形容詞＋於＋名詞」必表比較（譯作「比」），如「青出於藍而勝於藍」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "比較「不戚戚於貧賤」、「相與步於中庭」與「苛政猛於虎」三句中的「於」字，應分別翻譯為什麼？"
            },
            advanced: {
              focus: "[超綱延伸] 掌握文言「詞類活用」（名作動、名作狀、使動、意動）的語法訊號，以及論說文三大常見邏輯謬誤。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 文言「詞類活用（轉品）」四大訊號判別法",
                  content:
                    "[超綱延伸] 古文用字精簡，常臨時改變詞性（修辭上稱「轉品」，語法上稱「詞類活用」），可依位置訊號秒辨：(1)名詞作動詞：受副詞（如「不、弗、能」）修飾或後接賓語，例「不蔓不枝」（長蔓、生枝）、「鞭數十」（用鞭子抽打）；(2)名詞作狀語（修飾動詞）：置於動詞前表工具、處所或比喻，例「犬坐於前」（像狗一樣坐著）；(3)使動用法：主語使賓語產生某動作或狀態，例「無案牘之勞形」（使形體勞累）、「以樂其志」（使心志快樂）；(4)意動用法：主語主觀認為賓語如何，例「漁人甚異之」（認為它很奇異）、「不恥下問」（不以向地位低者請教為恥）。",
                  formula: "名作動（不蔓不枝）｜名作狀（犬坐於前）｜使動（使之如何：勞形）｜意動（以為如何：甚異之）",
                  svgCaption: "[超綱延伸] 文言詞類活用四大類型與訊號圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言詞類活用四大類型圖">
  <defs>
    <marker id="jh8-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 文言「詞類活用」四大類型速解</text>
  <rect x="20" y="42" width="212" height="68" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. 名詞作動詞</text>
  <text x="126" y="81" text-anchor="middle" font-size="10" fill="#0c4a6e">例：不「蔓」不「枝」／「鞭」數十</text>
  <text x="126" y="99" text-anchor="middle" font-size="10" fill="#0369a1">訊號：受「不」修飾或直接帶賓語</text>
  <rect x="248" y="42" width="212" height="68" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2. 名詞作狀語</text>
  <text x="354" y="81" text-anchor="middle" font-size="10" fill="#14532d">例：其一「犬」坐於前（像狗般坐）</text>
  <text x="354" y="99" text-anchor="middle" font-size="10" fill="#166534">訊號：名詞在動詞前，非主語</text>
  <rect x="20" y="122" width="212" height="68" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. 使動用法（客觀使之）</text>
  <text x="126" y="161" text-anchor="middle" font-size="10" fill="#78350f">例：案牘之「勞」形／以「樂」其志</text>
  <text x="126" y="179" text-anchor="middle" font-size="10" fill="#92400e">譯法：「使……勞累／快樂」</text>
  <rect x="248" y="122" width="212" height="68" rx="7" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">4. 意動用法（主觀認為）</text>
  <text x="354" y="161" text-anchor="middle" font-size="10" fill="#4c1d95">例：漁人甚「異」之／不「恥」下問</text>
  <text x="354" y="179" text-anchor="middle" font-size="10" fill="#5b21b6">譯法：「認為……奇異／可恥」</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="36" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">區分絕招：使動是「客觀動作改變結果」；意動是「主觀心裡覺得如何」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 論說文批判閱讀：識破三大常見邏輯謬誤",
                  content:
                    "[超綱延伸] 面對生活評論或會考進階議論題，須具備抓出論證漏洞的能力：(1)稻草人謬誤：故意曲解或誇大對手的立場，再去攻擊那個被扭曲的假目標（例：甲說「應減塑」，乙反批「你要人類退回原始時代不用任何現代材料」）；(2)訴諸人身：不反駁對方的論據，轉而攻擊對方的年齡、外貌或身分；(3)非黑即白（假兩難）：把原本有多種中間方案的議題，強行壓縮成兩個極端選項逼人選邊站。",
                  formula: "三大議論謬誤：稻草人（曲解對手）｜訴諸人身（罵人不駁理）｜非黑即白（假兩難）",
                  svgCaption: "[超綱延伸] 論說文三大邏輯謬誤辨識圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="論說文三大邏輯謬誤辨識圖">
  <defs>
    <marker id="jh8-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 議論文批判檢核：三大高頻邏輯謬誤</text>
  <rect x="20" y="46" width="138" height="136" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="89" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">稻草人謬誤</text>
  <text x="89" y="92" text-anchor="middle" font-size="10" fill="#7f1d1d">扭曲誇大對手立場</text>
  <text x="89" y="112" text-anchor="middle" font-size="10" fill="#7f1d1d">再攻擊假靶子</text>
  <text x="89" y="140" text-anchor="middle" font-size="10" fill="#991b1b">例：主張減糖被罵</text>
  <text x="89" y="158" text-anchor="middle" font-size="10" fill="#991b1b">「想消滅所有甜點」</text>
  <rect x="171" y="46" width="138" height="136" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">訴諸人身</text>
  <text x="240" y="92" text-anchor="middle" font-size="10" fill="#7c2d12">不針對論據反駁</text>
  <text x="240" y="112" text-anchor="middle" font-size="10" fill="#7c2d12">轉而攻擊個人身分</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#9a3412">例：「你只是國中生</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#9a3412">懂什麼環保政策」</text>
  <rect x="322" y="46" width="138" height="136" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="391" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">非黑即白</text>
  <text x="391" y="92" text-anchor="middle" font-size="10" fill="#4c1d95">抹煞多元中間方案</text>
  <text x="391" y="112" text-anchor="middle" font-size="10" fill="#4c1d95">強逼二選一</text>
  <text x="391" y="140" text-anchor="middle" font-size="10" fill="#5b21b6">例：「不贊成全面禁</text>
  <text x="391" y="158" text-anchor="middle" font-size="10" fill="#5b21b6">手機就是放任沉迷」</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="42" rx="6" fill="#dcfce7" stroke="#059669"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">寫作自檢：優質駁論必須先「忠實重述」對方觀點，再以具體論據逐點拆解</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#064e3b">避免極端詞彙，方能贏得閱卷老師與讀者的高度信任</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 判斷「漁人甚異之」（〈桃花源記〉）與「無案牘之勞形」（〈陋室銘〉）分別屬於意動用法還是使動用法？"
            }
          },
          confusions: [
            {
              title: "文言虛詞「以」與「而」易混用法對照",
              compareTable: {
                headers: ["虛詞與例句", "詞性與語意", "辨析線索"],
                rows: [
                  ["出淤泥「而」不染", "轉折連詞（卻、但是）", "前後語意反差（淤泥汙濁 vs. 不染潔淨）"],
                  ["溫故「而」知新", "順承連詞（然後、就）", "前後動作有時間或因果先後"],
                  ["徐噴「以」煙", "介詞（用、拿）", "後接具體工具或材料（煙）"],
                  ["銜觴賦詩，「以」樂其志", "連詞（來、用來）", "後接動詞片語，表目的"]
                ]
              },
              trapAlert: "遇到「而」字先看前後兩個動詞／形容詞的語氣是否相反：相反必為轉折（卻），先後發生則為順承（就），同時並存則為並列（又）。"
            },
            {
              title: "議論文「論題、論點、論據」三概念精準區分",
              compareTable: {
                headers: ["概念", "定義", "實例對照（以課外閱讀為例）"],
                rows: [
                  ["論題", "文章要討論的對象或範圍（通常是名詞片語，無立場）", "「國中生的課外閱讀習慣」"],
                  ["論點", "作者對論題的明確主張與判斷（通常是完整判斷句）", "「規律的深度紙本閱讀能顯著提升國中生的專注力」"],
                  ["事實論據", "具體案例、實驗數據或歷史人物故事", "「某教育研究追蹤 500 名學生，發現每日閱讀紙本 30 分鐘者……」"],
                  ["道理論據", "名言警句、格言或普遍公認的原理", "「杜甫曾說：『讀書破萬卷，下筆如有神。』」"]
                ]
              },
              trapAlert: "會考問「本文的中心論點為何」時，絕對不能選只有名詞主題、缺乏作者態度的「論題」選項！"
            }
          ],
          questions: [
            {
              id: "jh-jh8-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "論說文三要素",
              stem: "關於議論文「論點、論據、論證」三要素的敘述，下列何者正確？",
              options: [
                { label: "A", text: "「網路言論自由的界線」已是一個完整明確的中心論點" },
                { label: "B", text: "引用愛因斯坦的名言「想像力比知識更重要」來支持論點，屬於「道理論據」" },
                { label: "C", text: "舉出司馬遷忍辱著《史記》的歷史故事來佐證逆境成才，屬於「道理論據」" },
                { label: "D", text: "議論文只要堆砌越多歷史故事越好，不需要明確表達作者立場" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "核對三要素定義：名言佳句、公理定律屬「道理論據」；歷史故事與數據屬「事實論據」；「網路言論自由的界線」沒有表明立場，只是「論題」。"
                ],
                conceptBasis: "論題、論點、事實論據與道理論據辨析。",
                optionAnalysis: {
                  A: "錯誤：該短語未表達作者立場，僅為「論題」，非論點。",
                  B: "正確：引用名人權威名言作為支撐材料，屬標準道理論據。",
                  C: "錯誤：司馬遷著《史記》為具體歷史事例，屬「事實論據」。",
                  D: "錯誤：議論文以明確「論點」為靈魂，缺乏立場將流於空泛。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "文言虛詞「而」辨析",
              stem: "下列各句中的「而」字，何者表示「轉折」關係（相當於白話的「卻、但是」）？",
              options: [
                { label: "A", text: "出淤泥「而」不染，濯清漣而不妖" },
                { label: "B", text: "學「而」時習之，不亦說乎" },
                { label: "C", text: "敏「而」好學，不恥下問" },
                { label: "D", text: "相與步於中庭，欣然「而」起" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢核前後語意關係：「出淤泥（汙濁環境）」與「不染（保持潔淨）」形成強烈反差，故「而」表轉折（卻）。"
                ],
                conceptBasis: "文言連詞「而」的轉折、順承、並列、修飾辨析。",
                optionAnalysis: {
                  A: "正確：處於淤泥之中「卻」不被汙染，典型轉折連詞。",
                  B: "錯誤：學了「之後就」時常溫習，表順承。",
                  C: "錯誤：聰敏「又」好學，表並列。",
                  D: "錯誤：高興「地」起身，表修飾關係。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "文言虛詞「於」辨析",
              passage: {
                title: "文言經典名句「於」字對照組",
                meta: "公版古文名句摘錄",
                blocks: [
                  {
                    label: "選文",
                    body: "甲、相與步於中庭。（蘇軾〈記承天夜遊〉）\n乙、不戚戚於貧賤，不汲汲於富貴。（陶淵明〈五柳先生傳〉）\n丙、冰，水為之，而寒於水。（《荀子・勸學》）"
                  }
                ]
              },
              stem: "關於甲、乙、丙三句中「於」字的解釋，依序應為下列何者？",
              options: [
                { label: "A", text: "比／在／對於" },
                { label: "B", text: "在／對於／比" },
                { label: "C", text: "被／比／在" },
                { label: "D", text: "對於／被／在" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "甲：「步於中庭」＝「在」中庭散步（介詞，引出處所）。",
                  "乙：「不戚戚於貧賤」＝不「對於」貧賤感到憂愁（介詞，引出對象）。",
                  "丙：「寒於水」＝「比」水更寒冷（形容詞＋於＋名詞，表比較）。"
                ],
                conceptBasis: "文言介詞「於」的處所、對象、比較用法。",
                optionAnalysis: {
                  A: "錯誤：順序完全錯置。",
                  B: "正確：依序精準對應「在／對於／比」。",
                  C: "錯誤：三句皆非被動句。",
                  D: "錯誤：順序錯置且誤判被動。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "議論文結構判讀",
              passage: {
                title: "〈慢下來，才能走得更遠〉（節錄）",
                meta: "原創現代議論短文",
                blocks: [
                  {
                    label: "選文",
                    body: "在講求即時回饋的數位時代，許多人習慣用兩倍速追劇、用三分鐘懶人包取代整本著作，深怕慢了一步就會被世界淘汰。誠然，快速篩選資訊在處理日常瑣事時確有助益；然而，面對需要沉澱與批判思考的知識領域，一味追求「倍速吸收」只會讓大腦停留在淺層記憶，喪失深度連結與創造的能力。正如同農夫播種後必須靜待時節滋養，唯有適度放慢腳步、留給思考發酵的空間，學習的根基才能真正扎實。"
                  }
                ]
              },
              stem: "關於上文的論證策略與核心論點，下列分析何者最為準確？",
              options: [
                { label: "A", text: "作者徹底否定所有數位工具的效率價值，主張處理日常瑣事也絕不可快速篩選" },
                { label: "B", text: "作者以「農夫播種靜待滋養」進行比喻論證，並運用「誠然……然而……」讓步轉折，主張深度學習需要放慢腳步沉澱" },
                { label: "C", text: "本文的核心論點是「倍速追劇比看三分鐘懶人包更能訓練創造力」" },
                { label: "D", text: "本文全文皆採用歷史人物事實論據，未使用任何譬喻或對比" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "定位讓步轉折：「誠然，快速篩選資訊在處理日常瑣事時確有助益；然而，面對需要沉澱……唯有適度放慢腳步」。",
                  "辨識論證法：「正如同農夫播種後必須靜待時節滋養」為標準比喻論證。"
                ],
                conceptBasis: "議論文讓步轉折結構與比喻論證判讀。",
                optionAnalysis: {
                  A: "錯誤：作者以「誠然」肯定日常瑣事可快速篩選，並未徹底否定（以偏概全）。",
                  B: "正確：完整抓出讓步轉折結構、比喻論證與核心主張。",
                  C: "錯誤：原文指出一味倍速吸收會喪失深度創造力，非比較兩者優劣。",
                  D: "錯誤：本文並未舉任何歷史人物事例，反而是運用對比與比喻論證。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "文言虛詞「為」音義辨析",
              passage: {
                title: "「為」字讀音與詞義實戰組",
                meta: "公版古文名句摘錄",
                blocks: [
                  {
                    label: "選文",
                    body: "1. 宅邊有五柳樹，因以「為」號焉。\n2. 不足「為」外人道也。\n3. 舌一吐而二蟲盡「為」所吞。"
                  }
                ]
              },
              stem: "關於上述三句中「為」字的讀音與解釋，下列敘述何者正確？",
              options: [
                { label: "A", text: "句 1 讀 ㄨㄟˊ（作為）；句 2 讀 ㄨㄟˋ（對、向）；句 3 讀 ㄨㄟˊ（被，表被動）" },
                { label: "B", text: "三句中的「為」字皆讀 ㄨㄟˋ，且皆解釋為「為了」" },
                { label: "C", text: "句 1 讀 ㄨㄟˋ（因為）；句 2 讀 ㄨㄟˊ（成為）；句 3 讀 ㄨㄟˋ（替）" },
                { label: "D", text: "三句中的「為」字皆表被動，皆可翻譯為「被」" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "句 1：「因以為號焉」＝因此把它「作為」（ㄨㄟˊ）名號。",
                  "句 2：「不足為外人道也」＝不值得「對、向」（ㄨㄟˋ）外人說起。",
                  "句 3：「盡為所吞」＝全「被」（ㄨㄟˊ）牠吞掉了（「為……所……」被動式）。"
                ],
                conceptBasis: "文言「為」字 ㄨㄟˊ／ㄨㄟˋ 兩讀音與被動式辨析。",
                optionAnalysis: {
                  A: "正確：三句讀音與字義完全精準無誤。",
                  B: "錯誤：僅句 2 讀 ㄨㄟˋ，且三句字義各異。",
                  C: "錯誤：三句音義全數錯置。",
                  D: "錯誤：僅句 3「為所吞」表被動。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "文言「之」字一詞多義",
              stem: "下列各句中的「之」字，何者與「送孟浩然『之』廣陵」中的「之」字詞性與意義完全相同？",
              options: [
                { label: "A", text: "水陸草木「之」花" },
                { label: "B", text: "何陋「之」有" },
                { label: "C", text: "親舊知其如此，或置酒而招「之」" },
                { label: "D", text: "吾欲「之」南海，何如？（彭端淑〈為學一首示子姪〉）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "判斷題幹：「之廣陵」的「之」後接地名，為動詞「前往、到」。",
                  "核對選項：「之南海」的「之」後接地點「南海」，同樣是動詞「前往、到」。"
                ],
                conceptBasis: "文言「之」字作動詞「前往」與其他虛詞用法辨析。",
                optionAnalysis: {
                  A: "錯誤：結構助詞「的」。",
                  B: "錯誤：賓語前置提賓助詞（無實義）。",
                  C: "錯誤：第三人稱代詞「他」（指五柳先生）。",
                  D: "正確：「之南海」意為前往南海，與「之廣陵」同為動詞「前往」。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "詞類活用精辨 [超綱延伸]",
              passage: {
                title: "文言詞類活用對照句",
                meta: "公版古文名句摘錄",
                blocks: [
                  {
                    label: "選文",
                    body: "例句：「無案牘之『勞』形」（劉禹錫〈陋室銘〉）"
                  }
                ]
              },
              stem: "[超綱延伸] 例句中「勞」為形容詞使動用法（使……勞累）。下列各句「」中的字詞，何者也屬於「使動用法」？",
              options: [
                { label: "A", text: "中通外直，不「蔓」不枝（名詞作動詞）" },
                { label: "B", text: "其一「犬」坐於前（名詞作狀語）" },
                { label: "C", text: "漁人甚「異」之（形容詞意動用法）" },
                { label: "D", text: "銜觴賦詩，以「樂」其志（使他的志趣感到快樂）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "區分四大詞類活用：A 名作動（長出藤蔓）；B 名作狀（像狗一樣坐著）；C 意動（心裡覺得它很奇異）；D 使動（以飲酒賦詩來「使」其志趣快樂）。"
                ],
                conceptBasis: "[超綱延伸] 文言使動用法 vs. 意動／名作動／名作狀辨析。",
                optionAnalysis: {
                  A: "錯誤：「蔓」為名詞作動詞，意為生出藤蔓。",
                  B: "錯誤：「犬」為名詞作狀語，意為像狗一樣。",
                  C: "錯誤：「異」為意動用法，意為「認為它很奇異」。",
                  D: "正確：「樂其志」＝「使其志樂」，與「勞形」＝「使形勞」同為使動用法。"
                }
              }
            },
            {
              id: "jh-jh8-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "批判性議論邏輯 [超綱延伸]",
              passage: {
                title: "校園自治會議辯論紀錄",
                meta: "原創思辨情境題",
                blocks: [
                  {
                    label: "發言紀錄",
                    body: "甲同學：「為了減少校園垃圾，我建議福利社逐步停售一次性塑膠吸管，並鼓勵大家自備環保吸管。」\n乙同學：「照你這麼說，你是要福利社把所有飲料都下架、以後大家在學校都只能喝白開水嗎？這種極端主張太不近人情了！」"
                  }
                ]
              },
              stem: "[超綱延伸] 乙同學在反駁甲同學時，最明顯犯了下列哪一種邏輯謬誤？",
              options: [
                { label: "A", text: "訴諸權威：盲目引用沒有根據的名人語錄" },
                { label: "B", text: "以偏概全：只拿一天的福利社銷量推論全年" },
                { label: "C", text: "稻草人謬誤：故意將甲「停售塑膠吸管」的主張曲解放大為「下架所有飲料只喝白開水」，再去攻擊這個假目標" },
                { label: "D", text: "循環論證：用結論本身來重複證明前提" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "比對甲原話與乙轉述：甲僅提議「停售一次性塑膠吸管、鼓勵自備環保吸管」，完全沒說要「下架所有飲料只喝白開水」。",
                  "乙將對手的溫和立場故意誇大扭曲成容易攻擊的極端假目標，乃典型「稻草人謬誤」。"
                ],
                conceptBasis: "[超綱延伸] 議論文批判檢核：稻草人謬誤辨識。",
                optionAnalysis: {
                  A: "錯誤：乙同學並未引用任何權威名人。",
                  B: "錯誤：對話未涉及統計樣本推論。",
                  C: "正確：精準對應「曲解對手立場再加攻擊」的稻草人謬誤。",
                  D: "錯誤：乙是偷換攻擊目標，並非循環論證。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
