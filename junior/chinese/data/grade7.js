/* 國中國文七年級（七上＋七下）完整講義與題庫資料 — 108 課綱會考導向 */
window.JH_CHINESE_DATA_G7 = {
  gradeId: "jh7",
  gradeLabel: "七年級國文",
  semesters: [
    {
      semesterId: "jh7-1",
      semesterLabel: "七上",
      bookTitle: "國中國文七上：記敘描寫、絕句格律與文言入門",
      units: [
        /* ==================== Unit 1: jh7-1-u1 (Ch1) ==================== */
        {
          id: "jh7-1-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中國文",
          track: "部定必修",
          code: "Ch1",
          title: "白話記敘文與描寫技巧",
          subtitle: "人物刻畫、感官摹寫、順敘倒敘插敘與情節張力",
          examTags: ["記敘六要素", "順敘倒敘插敘", "五感摹寫", "正面側面描寫", "人物刻畫", "景物烘托"],
          summary:
            "本單元建立國中白話記敘文閱讀與寫作核心能力，包含記敘六要素與三種敘事順序（順敘、倒敘、插敘）、視聽嗅味觸五感摹寫與動靜態景物描寫，並進一步剖析如何透過言行、神態與側面烘托立體刻畫人物性格。",
          seniorBridge: {
            title: "銜接高中：現代散文敘事視角與意象經營",
            desc: "七上掌握順倒插敘與五感摹寫後，高中部將深化第一／第三人稱限知視角、空間蒙太奇與借景抒情的象徵層次。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握記敘文六要素、順敘／倒敘／插敘的辨別方法，以及人稱視角的基本功能。",
              keyPoints: [
                {
                  heading: "記敘文六要素與文章結構骨架",
                  content:
                    "記敘文是以寫人、記事、寫景、狀物為主要內容的文體。閱讀時可先抓取「時間、地點、人物、起因、經過、結果」六大要素，快速還原事件全貌。其中「經過」往往是篇幅最長、情感與衝突最集中的核心段落；「起因」交代動機，「結果」則常收束主旨或留下餘韻。會考白話閱讀題常考情節排序與事件因果，先標記時間詞與空間轉換詞是最穩健的解題起手式。",
                  formula: "記敘六要素＝時、地、人＋起因 → 經過（高潮重心） → 結果（收束主旨）",
                  svgCaption: "記敘文六要素與情節骨架圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="記敘文六要素與情節骨架圖">
  <defs>
    <marker id="jh7-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">記敘文六要素與情節推進架構</text>
  <rect x="24" y="46" width="132" height="44" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="90" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">背景三要素</text>
  <text x="90" y="82" text-anchor="middle" font-size="11" fill="#0c4a6e">時間・地點・人物</text>
  <line x1="156" y1="68" x2="188" y2="68" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh7-u1-m1)"/>
  <rect x="192" y="46" width="264" height="44" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="324" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">事件三要素（情節主幹）</text>
  <text x="324" y="82" text-anchor="middle" font-size="11" fill="#78350f">起因（動機）→ 經過（衝突）→ 結果（領悟）</text>
  <rect x="24" y="114" width="124" height="68" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="86" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">起因（開端）</text>
  <text x="86" y="158" text-anchor="middle" font-size="11" fill="#475569">交代背景與動機</text>
  <line x1="148" y1="148" x2="174" y2="148" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh7-u1-m1)"/>
  <rect x="178" y="110" width="124" height="76" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="240" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">經過（發展高潮）</text>
  <text x="240" y="156" text-anchor="middle" font-size="11" fill="#14532d">詳寫細節與轉折</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#15803d">全篇情感最集中</text>
  <line x1="302" y1="148" x2="328" y2="148" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jh7-u1-m1)"/>
  <rect x="332" y="114" width="124" height="68" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="394" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">結果（收束）</text>
  <text x="394" y="158" text-anchor="middle" font-size="11" fill="#475569">呼應開頭・點出主旨</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">讀題秘訣：先圈「時間詞」與「轉折詞」，即可精準還原事件順序</text>
  </g>
</svg>`
                },
                {
                  heading: "順敘、倒敘與插敘的辨析與效果",
                  content:
                    "敘事順序決定了文章的節奏與懸疑感。「順敘」依事件發生的先後時間平鋪直敘，條理清晰、首尾連貫；「倒敘」先把最精彩的高潮或結局擺在開頭，再回頭追述起因與經過，能立刻製造懸念、吸引讀者目光；「插敘」則是在順敘主線進行到一半時，暫時中斷並安插一段過去的回憶或背景補充，講完後再接回原來的主線，能深化人物動機與情感厚度。",
                  formula: "順敘（1→2→3 條理清楚）｜倒敘（3→1→2 開頭設懸念）｜插敘（1→補述過去→2→3 深化背景）",
                  svgCaption: "順敘、倒敘與插敘時間軸比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="順敘倒敘插敘時間軸比較圖">
  <defs>
    <marker id="jh7-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">三種記敘順序時間軸對照</text>
  <text x="36" y="64" font-size="12" font-weight="700" fill="#0369a1">順敘</text>
  <rect x="88" y="46" width="90" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="133" y="64" text-anchor="middle" font-size="11" fill="#0c4a6e">1. 開端</text>
  <line x1="178" y1="60" x2="206" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u1-m2)"/>
  <rect x="210" y="46" width="90" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="255" y="64" text-anchor="middle" font-size="11" fill="#0c4a6e">2. 經過</text>
  <line x1="300" y1="60" x2="328" y2="60" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u1-m2)"/>
  <rect x="332" y="46" width="96" height="28" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="380" y="64" text-anchor="middle" font-size="11" fill="#0c4a6e">3. 結局</text>
  <text x="36" y="116" font-size="12" font-weight="700" fill="#b45309">倒敘</text>
  <rect x="88" y="98" width="90" height="28" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="133" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">3. 結局／高潮</text>
  <line x1="178" y1="112" x2="206" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u1-m2)"/>
  <rect x="210" y="98" width="90" height="28" rx="6" fill="#fffbeb" stroke="#d97706"/>
  <text x="255" y="116" text-anchor="middle" font-size="11" fill="#78350f">1. 回溯起因</text>
  <line x1="300" y1="112" x2="328" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u1-m2)"/>
  <rect x="332" y="98" width="96" height="28" rx="6" fill="#fffbeb" stroke="#d97706"/>
  <text x="380" y="116" text-anchor="middle" font-size="11" fill="#78350f">2. 經過→呼應</text>
  <text x="36" y="168" font-size="12" font-weight="700" fill="#15803d">插敘</text>
  <rect x="88" y="150" width="76" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="168" text-anchor="middle" font-size="11" fill="#166534">主線 A</text>
  <line x1="164" y1="164" x2="188" y2="164" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u1-m2)"/>
  <rect x="192" y="146" width="126" height="36" rx="6" fill="#fce7f3" stroke="#db2777" stroke-dasharray="4 2"/>
  <text x="255" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">插入往事／背景</text>
  <line x1="318" y1="164" x2="342" y2="164" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u1-m2)"/>
  <rect x="346" y="150" width="82" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="387" y="168" text-anchor="middle" font-size="11" fill="#166534">接回主線 B</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="38" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">關鍵區別：倒敘在「篇首」先寫結果；插敘在「文中」插入往事後回到主線</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#475569">（倒敘切忌中途忘記交代銜接句，須自然過渡回往事）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "如果一篇文章開頭先寫「看著獎盃上的刮痕，我忍不住紅了眼眶」，接著從三個月前剛加入社團寫起，這屬於哪一種記敘順序？"
            },
            standard: {
              focus: "精熟五感摹寫（視聽嗅味觸）與動靜態描寫的運用，並辨別人物刻畫中的正面描寫與側面烘托。",
              keyPoints: [
                {
                  heading: "五感摹寫與動靜態景物描寫",
                  content:
                    "「摹寫」是把作者對客觀事物的感官體驗具體描摹出來，讓讀者身歷其境。五感包含：視覺（色彩、光影、形狀）、聽覺（聲音高低節奏）、嗅覺（香氣、腥味）、味覺（酸甜苦辣）、觸覺（冷熱、粗細、乾濕）。高水準的記敘文常結合「多感官交織」與「動靜結合」（以靜襯動或以動顯靜），例如描寫夏日午後，先寫蟬聲聒噪（聽覺＋動態），再寫樹影斑駁靜止（視覺＋靜態），畫面立體感立刻躍然紙上。",
                  formula: "五感摹寫＝視覺（形色光）＋聽覺（聲響）＋嗅覺（氣味）＋味覺（滋味）＋觸覺（冷暖質感）",
                  svgCaption: "五感摹寫雷達與動靜搭配圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五感摹寫與動靜搭配圖">
  <defs>
    <radialGradient id="jh7-u1-g1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">五感摹寫核心要素與實例對照</text>
  <circle cx="240" cy="126" r="36" fill="url(#jh7-u1-g1)" stroke="#0284c7" stroke-width="1.8"/>
  <text x="240" y="123" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">感官摹寫</text>
  <text x="240" y="139" text-anchor="middle" font-size="10" fill="#0c4a6e">身歷其境</text>
  <rect x="184" y="42" width="112" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">視覺（形色光影）</text>
  <text x="240" y="71" text-anchor="middle" font-size="10" fill="#78350f">夕陽染紅半邊天</text>
  <rect x="24" y="88" width="132" height="38" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="90" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">聽覺（聲響節奏）</text>
  <text x="90" y="119" text-anchor="middle" font-size="10" fill="#14532d">雨點劈啪敲打鐵皮</text>
  <rect x="324" y="88" width="132" height="38" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="390" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">嗅覺（氣味芬芳）</text>
  <text x="390" y="119" text-anchor="middle" font-size="10" fill="#831843">巷口飄來焦糖奶香</text>
  <rect x="38" y="148" width="132" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="104" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">觸覺（冷暖質感）</text>
  <text x="104" y="179" text-anchor="middle" font-size="10" fill="#4c1d95">北風刺骨如針扎</text>
  <rect x="310" y="148" width="132" height="38" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="376" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">味覺（酸甜苦辣）</text>
  <text x="376" y="179" text-anchor="middle" font-size="10" fill="#7c2d12">青梅入口酸澀回甘</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="38" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">會考高頻點：單一句子常含雙感官（如「熱騰騰的焦香」＝觸覺＋嗅覺）</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#0c4a6e">判題時須逐詞檢查，不可漏看隱藏的第二感官</text>
  </g>
</svg>`
                },
                {
                  heading: "人物刻畫五大面向與正面／側面描寫",
                  content:
                    "讓人物「活起來」不能只靠抽象形容詞（如「他很節儉」「她很緊張」），而須落實於五大描寫面向：外貌（肖像）、語言（口吻）、動作（細節舉止）、神態（眼神表情）與心理（內心獨白）。此外，描寫角度分為「正面描寫」（直接寫主角的言行神態）與「側面烘托」（透過旁人的驚嘆、環境的變化或其他角色的反應來襯托主角特質），兩者相輔相成，能大幅提升故事說服力。",
                  formula: "人物立體化＝正面（外貌・語言・動作・神態・心理）＋側面（旁人反應・環境烘托）",
                  svgCaption: "人物刻畫正面與側面雙軌結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人物刻畫正面與側面描寫結構圖">
  <defs>
    <marker id="jh7-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">人物刻畫雙軌：正面直接描寫 vs. 側面烘托</text>
  <rect x="24" y="48" width="204" height="136" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">正面描寫（直寫主角）</text>
  <text x="40" y="94" font-size="11" fill="#1e40af">• 外貌：布滿繭紋的雙手</text>
  <text x="40" y="114" font-size="11" fill="#1e40af">• 動作：反覆摩挲舊車票</text>
  <text x="40" y="134" font-size="11" fill="#1e40af">• 語言：語氣平淡卻堅定</text>
  <text x="40" y="154" font-size="11" fill="#1e40af">• 神態與心理：眉頭微蹙</text>
  <text x="40" y="172" font-size="10" fill="#3b82f6">→ 呈現真實細節，避免空洞評語</text>
  <rect x="252" y="48" width="204" height="136" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">側面描寫（借他物襯托）</text>
  <text x="268" y="96" font-size="11" fill="#78350f">• 旁人反應：全場鴉雀無聲</text>
  <text x="268" y="118" font-size="11" fill="#78350f">• 物件線索：翻到捲邊的筆記</text>
  <text x="268" y="140" font-size="11" fill="#78350f">• 環境氣氛：寒風中獨亮一盞燈</text>
  <text x="268" y="172" font-size="10" fill="#b45309">→ 留白想像，增強人物感染力</text>
  <g class="svg-anno">
    <rect x="28" y="200" width="424" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">寫作心法：「展示而非告知」(Show, don't tell)</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">不寫「他很緊張」，改寫「他雙手不斷搓揉衣角，額角滲出細汗」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「他剛走上台，台下原本竊竊私語的同學立刻安靜下來，連前排最愛起鬨的小傑都坐直了身子。」這句話運用了什麼人物描寫手法？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析環境描寫的「烘托／反襯」雙重作用、線索貫串與敘事留白藝術。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 景物描寫的「以景襯情」：正襯與反襯",
                  isExtended: true,
                  content:
                    "高階記敘文從不為了寫景而寫景，所有環境描寫都服務於人物心境與主題。「正襯（樂景寫樂、哀景寫哀）」是讓環境氛圍與人物情緒同頻共振，例如失落時描寫陰雨綿綿、街燈昏黃；「反襯（樂景寫哀、哀景寫樂）」則刻意製造強烈反差，例如在主角剛得知落榜的瞬間，描寫窗外陽光燦爛、操場上學弟妹笑聲清脆，反而讓內心的孤獨與酸澀加倍放大。會考 A++ 題與高中散文極常測驗「樂景寫哀」的反襯張力。",
                  formula: "正襯＝哀景襯哀情（氛圍共鳴）｜反襯＝樂景襯哀情（反差倍增悲傷）",
                  svgCaption: "景物正襯與樂景寫哀反襯效應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="景物正襯與反襯效應圖">
  <defs>
    <linearGradient id="jh7-u1-g2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
    <linearGradient id="jh7-u1-g3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#fecaca"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 環境烘托：正襯 vs. 樂景寫哀（反襯）</text>
  <rect x="24" y="48" width="206" height="132" rx="8" fill="url(#jh7-u1-g2)" stroke="#0284c7"/>
  <text x="127" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">正襯（同頻共振）</text>
  <text x="127" y="98" text-anchor="middle" font-size="11" fill="#0c4a6e">外景：陰雨、枯葉、寒風</text>
  <text x="127" y="120" text-anchor="middle" font-size="11" fill="#0c4a6e">內情：離別失落、孤寂</text>
  <text x="127" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">效果：情景交融、順勢渲染</text>
  <rect x="250" y="48" width="206" height="132" rx="8" fill="url(#jh7-u1-g3)" stroke="#dc2626"/>
  <text x="353" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">反襯（樂景寫哀）</text>
  <text x="353" y="98" text-anchor="middle" font-size="11" fill="#7f1d1d">外景：艷陽、花開、人群歡笑</text>
  <text x="353" y="120" text-anchor="middle" font-size="11" fill="#7f1d1d">內情：挫敗孤獨、親人別離</text>
  <text x="353" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">效果：強烈反差、倍增其哀</text>
  <g class="svg-anno">
    <rect x="28" y="198" width="424" height="42" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">王夫之名言：「以樂景寫哀，以哀景寫樂，一倍增其哀樂。」</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#78350f">會考推論題若見「明媚風景配沉重事件」，必考反襯張力</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 貫串全文的「核心物象線索」與情感轉折",
                  isExtended: true,
                  content:
                    "優秀的記敘文常選定一個具體物件作為「線索（明線）」，隨著情節推進反覆出現並承載不同的情感意義（暗線）。例如「祖父的舊懷錶」：開頭象徵「古板與束縛」，中段歷經修復與往事插敘轉為「歲月與守信」，結尾則昇華為「跨世代的陪伴」。掌握「物象線索→情感弧線」的雙線閱讀法，能一舉看穿長篇散文的結構布局與深層象徵。",
                  formula: "雙線結構＝明線（具體物象反覆出現）＋暗線（主角情感由誤解→理解→昇華）",
                  svgCaption: "物象明線與情感暗線雙軌推進圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="物象明線與情感暗線雙軌推進圖">
  <defs>
    <marker id="jh7-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙線敘事：物象線索（明線）與情感弧線（暗線）</text>
  <text x="30" y="72" font-size="11" font-weight="700" fill="#0369a1">明線(物象)</text>
  <rect x="100" y="52" width="100" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="150" y="73" text-anchor="middle" font-size="11" fill="#0c4a6e">初見舊物(嫌棄)</text>
  <line x1="200" y1="69" x2="222" y2="69" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u1-m4)"/>
  <rect x="226" y="52" width="104" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="278" y="73" text-anchor="middle" font-size="11" fill="#0c4a6e">修補／揭開往事</text>
  <line x1="330" y1="69" x2="352" y2="69" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u1-m4)"/>
  <rect x="356" y="52" width="100" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="406" y="73" text-anchor="middle" font-size="11" fill="#0c4a6e">珍藏傳承(呼應)</text>
  <text x="30" y="142" font-size="11" font-weight="700" fill="#7c3aed">暗線(情感)</text>
  <path d="M 110 156 Q 210 166 278 134 T 440 112" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
  <circle cx="150" cy="158" r="5" fill="#7c3aed"/>
  <text x="150" y="178" text-anchor="middle" font-size="10" fill="#5b21b6">隔閡誤解</text>
  <circle cx="278" cy="134" r="5" fill="#7c3aed"/>
  <text x="278" y="156" text-anchor="middle" font-size="10" fill="#5b21b6">同理轉折</text>
  <circle cx="406" cy="116" r="5" fill="#7c3aed"/>
  <text x="406" y="138" text-anchor="middle" font-size="10" fill="#5b21b6">領悟感恩</text>
  <g class="svg-anno">
    <rect x="28" y="200" width="424" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">線索作用：串聯零散事件、照應首尾結構、具體化抽象情感</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">（進階閱讀可同時標註物件「反覆出現的次數與意義變化」）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 為什麼同樣寫「親人離別」，有時刻意描寫月台外陽光普照、小販笑聲盈耳，反而比描寫烏雲密布更有感染力？"
            }
          },
          confusions: [
            {
              title: "倒敘 vs. 插敘的關鍵辨析",
              compareTable: {
                headers: ["比較項目", "倒敘", "插敘"],
                rows: [
                  ["出現位置", "文章「開頭」就先拋出結果或最精彩高潮", "文章「中段」順敘進行時暫時中斷插入"],
                  ["後續走向", "回頭從頭追述起因、經過，最後呼應開頭", "補充完過去背景或往事後，立刻接回原本主線"],
                  ["主要效果", "開門見山製造懸念，立刻抓住讀者注意力", "補充人物動機、豐富情節厚度、避免平鋪直敘"]
                ]
              },
              trapAlert: "常考陷阱：看到「回憶往事」就一律選倒敘是錯的！若文章先依時間順序寫到一半才插入回憶，回憶結束後繼續往下寫，屬於「插敘」而非倒敘。"
            },
            {
              title: "五感摹寫與「移覺（通感）」辨析",
              compareTable: {
                headers: ["手法名稱", "核心特徵", "典型例句"],
                rows: [
                  ["單一感官摹寫", "忠實描摹單一器官接受到的刺激", "「微風拂過臉龐，帶著一絲涼意」（觸覺）"],
                  ["多感官並列摹寫", "同句並列兩種以上感官，各自獨立描述", "「金黃的麵包剛出爐，飄出濃郁麥香」（視覺＋嗅覺）"],
                  ["移覺（通感）", "將甲感官的感受轉移用乙感官詞彙形容", "「甜美的歌聲」（聽覺轉味覺）、「溫暖的鵝黃色」（視覺轉觸覺）"]
                ]
              },
              trapAlert: "判題時先看「修飾語」與「被修飾對象」是否屬於不同感官：若用味覺詞「酸、甜」形容聲音，就是移覺，不只是單純味覺摹寫。"
            }
          ],
          questions: [
            {
              id: "jh7-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎概念",
              stem: "閱讀一篇記敘文時，若文章先以「我永遠忘不了那張被雨水淋濕的成績單」作為開頭，接著才從段考前兩週熬夜讀書寫起，直到發考卷那天為止。這種敘事順序屬於下列何者？",
              options: [
                { label: "A", text: "倒敘法" },
                { label: "B", text: "順敘法" },
                { label: "C", text: "插敘法" },
                { label: "D", text: "總分法" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視開頭內容：先呈現事件的結果畫面（被淋濕的成績單），製造懸念。",
                  "檢視後續發展：再回頭從起因（考前兩週）依序追述至結果，符合「倒敘法」定義。"
                ],
                conceptBasis: "順敘、倒敘、插敘三種敘事順序的判別。",
                optionAnalysis: {
                  A: "正確：於篇首先行點出結局或關鍵畫面，再回溯前因經過，為典型倒敘法。",
                  B: "錯誤：順敘法須完全依照時間先後順序從起因寫到結果。",
                  C: "錯誤：插敘法是在順敘途中暫時中斷並插入往事，而非在篇首倒置結局。",
                  D: "錯誤：總分法屬於說明文或論說文的結構安排，非記敘時間順序。"
                }
              }
            },
            {
              id: "jh7-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "五感摹寫辨析",
              stem: "「清晨推開木門，潮濕的泥土氣息迎面撲來，遠處枝頭傳來幾聲清脆的鳥鳴。」這段文字主要運用了哪兩種感官摹寫？",
              options: [
                { label: "A", text: "視覺、味覺" },
                { label: "B", text: "嗅覺、聽覺" },
                { label: "C", text: "觸覺、味覺" },
                { label: "D", text: "視覺、觸覺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「潮濕的泥土氣息迎面撲來」描寫鼻子聞到的氣味，屬於嗅覺摹寫。",
                  "「遠處枝頭傳來幾聲清脆的鳥鳴」描寫耳朵聽到的聲音，屬於聽覺摹寫。"
                ],
                conceptBasis: "五感摹寫（視覺、聽覺、嗅覺、味覺、觸覺）判別。",
                optionAnalysis: {
                  A: "錯誤：句中未描寫色彩形狀（視覺），亦無舌尖滋味（味覺）。",
                  B: "正確：「泥土氣息」為嗅覺，「清脆鳥鳴」為聽覺。",
                  C: "錯誤：句中並無味覺描寫。",
                  D: "錯誤：句中核心感官為氣味與聲音，並非視覺與觸覺。"
                }
              }
            },
            {
              id: "jh7-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "人物刻畫分析",
              passage: {
                title: "〈修鞋攤的燈火〉（原創節錄）",
                meta: "原創白話記敘文｜約 220 字",
                blocks: [
                  {
                    label: "選文",
                    body: "巷口的老周修鞋三十多年，從不掛招牌。每到傍晚六點，那盞泛黃的鎢絲燈準時亮起，照著他微駝的背影。那天我提著脫膠的球鞋過去，他沒多問，只拿指腹沿著鞋緣細細摸了一圈，嘴角抿成一條線，低聲說：「鞋底還沒磨平，丟了可惜。」說完便低頭上膠、壓邊，動作熟練得像在縫補一件珍品。等候時，隔壁麵攤老闆笑著對我說：「這條街的學生都穿他補的鞋長大，他手藝細，收錢卻老愛找理由少算。」"
                  }
                ]
              },
              stem: "細讀〈修鞋攤的燈火〉，作者透過「隔壁麵攤老闆的話」來展現老周手藝精細且為人厚道，這屬於哪一種人物描寫手法？",
              options: [
                { label: "A", text: "心理描寫，直接剖析老周的內心想法" },
                { label: "B", text: "誇飾描寫，刻意放大修鞋的困難程度" },
                { label: "C", text: "側面烘托，藉由旁人的口吻與評價襯托主角特質" },
                { label: "D", text: "反面諷刺，暗示老周不擅長經營生意" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位文句：「隔壁麵攤老闆笑著對我說……」並非直接描寫老周本人，而是透過第三者的評價呈現。",
                  "確認手法：以旁人反應或言語襯托主角品格，即「側面描寫（側面烘托）」。"
                ],
                conceptBasis: "人物刻畫之正面描寫與側面烘托辨析。",
                optionAnalysis: {
                  A: "錯誤：選文未直接寫出老周的內心獨白，屬於客觀觀察與旁人轉述。",
                  B: "錯誤：麵攤老闆所言平實自然，並無超乎常理的誇張成分。",
                  C: "正確：借鄰居之口補充老周數十年的口碑與厚道，屬典型側面烘托。",
                  D: "錯誤：語氣充滿敬佩與溫暖，絕非反面諷刺。"
                }
              }
            },
            {
              id: "jh7-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "細節推論題",
              passage: {
                title: "〈修鞋攤的燈火〉（原創節錄）",
                meta: "原創白話記敘文｜約 220 字",
                blocks: [
                  {
                    label: "選文",
                    body: "巷口的老周修鞋三十多年，從不掛招牌。每到傍晚六點，那盞泛黃的鎢絲燈準時亮起，照著他微駝的背影。那天我提著脫膠的球鞋過去，他沒多問，只拿指腹沿著鞋緣細細摸了一圈，嘴角抿成一條線，低聲說：「鞋底還沒磨平，丟了可惜。」說完便低頭上膠、壓邊，動作熟練得像在縫補一件珍品。等候時，隔壁麵攤老闆笑著對我說：「這條街的學生都穿他補的鞋長大，他手藝細，收錢卻老愛找理由少算。」"
                  }
                ]
              },
              stem: "關於〈修鞋攤的燈火〉中老周「拿指腹沿著鞋緣細細摸了一圈，嘴角抿成一條線」的細節刻畫，最主要展現出老周何種特質？",
              options: [
                { label: "A", text: "不滿客人拿破舊球鞋來修理，顯露不耐煩的神情" },
                { label: "B", text: "視力嚴重退化，完全無法用眼睛辨識破損位置" },
                { label: "C", text: "刻意裝模作樣，想藉此抬高修鞋的收費價格" },
                { label: "D", text: "對待修鞋工作專注謹慎、一絲不苟的職人精神" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "結合前後文：「細細摸了一圈」「嘴角抿成一條線」「動作熟練得像在縫補一件珍品」，皆展現高度專注與愛物惜物。",
                  "對應麵攤老闆「手藝細、少算錢」的評價，排除負面揣測。"
                ],
                conceptBasis: "從動作與神態細節推論人物性格。",
                optionAnalysis: {
                  A: "錯誤：老周主動說「丟了可惜」，並認真修補，毫無不耐。",
                  B: "錯誤：用指腹細摸是修鞋師傅檢查開膠處的專業手感，非視力失明。",
                  C: "錯誤：後文明言老周「老愛找理由少算」，絕非藉機抬價。",
                  D: "正確：動作細膩、神情專注，充分展現敬業的職人精神。"
                }
              }
            },
            {
              id: "jh7-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "敘事順序判讀",
              passage: {
                title: "〈舊書包裡的車票〉（原創節錄）",
                meta: "原創白話記敘文｜約 210 字",
                blocks: [
                  {
                    label: "選文",
                    body: "週末整理衣櫃時，我從帆布書包最底層摸出一張泛黃的區間車票。指尖剛觸到微捲的紙角，思緒便飄回小學三年級那個暴雨的傍晚——那時父親剛下大夜班，衣服還沒來得及換，就搭著這班車趕來安親班接我，自己淋濕了半邊肩膀，卻把唯一的大傘全傾向我這邊。回過神來，窗外已經放晴，我輕輕把車票放進書桌抽屜最上層，決定今晚幫父親泡一杯熱茶。"
                  }
                ]
              },
              stem: "上文在「整理衣櫃摸出車票」與「回過神把車票放進抽屜」之間，安插了一段小學三年級暴雨傍晚的往事。這種結構安排屬於何者？",
              options: [
                { label: "A", text: "插敘，用來補充車票背後的情感由來與父愛記憶" },
                { label: "B", text: "順敘，完全依照小學三年級到現在的時間推進" },
                { label: "C", text: "倒敘，因為整篇文章從頭到尾都在寫過去的往事" },
                { label: "D", text: "補敘，放在全文結尾處才揭曉神秘真相" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "主線時間是「週末整理衣櫃→摸出車票→回過神收好車票」，在主線中段插入一段回憶，結束後立刻接回現實主線。",
                  "此為標準「插敘」，能解釋為何一張舊車票值得珍藏。"
                ],
                conceptBasis: "插敘的結構特徵與情感功能。",
                optionAnalysis: {
                  A: "正確：於現實主線中段穿插回憶並回到主線，深化車票的情感重量。",
                  B: "錯誤：文章起點是現在（週末整理衣櫃），中間跳回小學三年級，非純順敘。",
                  C: "錯誤：篇首並非事件結果高潮，且回憶完畢即接回現實主線，屬插敘非倒敘。",
                  D: "錯誤：該段位於文中而非篇末揭底。"
                }
              }
            },
            {
              id: "jh7-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "描寫效果評析",
              stem: "下列四個句子都在描寫「天氣很冷」，何者最能實踐「展示而非告知」（透過具體感官與細節呈現，而非只用抽象形容詞）的寫作原則？",
              options: [
                { label: "A", text: "今天的天氣非常寒冷，氣溫比昨天低了許多，讓人覺得很不舒服。" },
                { label: "B", text: "呼出的白氣在路燈下瞬間消散，他把雙手緊緊縮進外套口袋，指關節仍凍得發紅發僵。" },
                { label: "C", text: "氣象預報說今天寒流來襲，大家出門一定要多穿保暖衣物才不會感冒。" },
                { label: "D", text: "冬天的早晨總是非常冰冷，所以我最討厭在寒流來的時候早起上學。" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "比較四句：A、C、D 都只用「非常寒冷」「寒流」「冰冷」等抽象字眼直接告知結論。",
                  "B 句透過「白氣」「縮進口袋」「指關節發紅發僵」等視覺與觸覺動作細節，讓讀者直接感受到寒意。"
                ],
                conceptBasis: "細節描寫與「展示而非告知」原則。",
                optionAnalysis: {
                  A: "錯誤：僅用「非常寒冷」「不舒服」等空泛形容詞告知，缺乏畫面感。",
                  B: "正確：具體刻畫白氣、動作與指節發紅的感官細節，生動呈現嚴寒。",
                  C: "錯誤：屬於說明與叮嚀口吻，並非描寫句。",
                  D: "錯誤：僅陳述個人主觀好惡，缺乏具體景物或動作描摹。"
                }
              }
            },
            {
              id: "jh7-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "景物反襯分析 [超綱延伸]",
              passage: {
                title: "〈空蕩的琴房〉（原創節錄）",
                meta: "原創白話記敘文｜約 200 字",
                blocks: [
                  {
                    label: "選文",
                    body: "得知沒能入選校隊決賽名單的那個下午，我獨自走進二樓琴房。窗外正是五月最明朗的晴天，鳳凰木開得像一團燃燒的火，操場上低年級學生追逐著彩色氣球，清脆的笑聲順著微風一陣陣飄進來。我盯著眼前黑白分明的琴鍵，卻覺得整間教室安靜得像沉在海底，手指懸在半空，怎麼也按不下去。"
                  }
                ]
              },
              stem: "[超綱延伸] 上文在主角落選失落之際，刻意描寫窗外「明朗晴天、火紅鳳凰木、學童清脆笑聲」，這種寫作手法與藝術效果為何？",
              options: [
                { label: "A", text: "正襯手法，暗示主角其實很快就忘記落選的難過，心情變得跟陽光一樣開朗" },
                { label: "B", text: "離題描寫，作者一時忘記主角落選的情節而隨意加入校園風景" },
                { label: "C", text: "以樂景寫哀的反襯手法，藉由窗外熱鬧明媚的歡快氣氛，更加倍襯托出主角內心的孤寂與沉重" },
                { label: "D", text: "倒敘手法，透過鳳凰木開花倒推出這件事發生在畢業典禮之後" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對照內外反差：外在環境是「明朗晴天、火紅鳳凰木、清脆笑聲」（樂景），內在心境是「安靜得像沉在海底、按不下琴鍵」（哀情）。",
                  "確認手法：以明快熱鬧的樂景反襯深沉孤獨的哀情，正是「以樂景寫哀」的反襯張力。"
                ],
                conceptBasis: "[超綱延伸] 景物描寫之「以樂景寫哀」反襯效果。",
                optionAnalysis: {
                  A: "錯誤：後文「像沉在海底、按不下去」明示主角依舊深陷低落，非心情開朗。",
                  B: "錯誤：景物描寫緊扣人物孤立感，是極為精準的對比設計，絕非離題。",
                  C: "正確：外在的歡樂越明亮，越反襯出主角被世界隔絕的落寞與壓力。",
                  D: "錯誤：此段依當下感受順勢描寫，並無倒置時間線。"
                }
              }
            },
            {
              id: "jh7-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "雙線結構與線索 [超綱延伸]",
              stem: "[超綱延伸] 某篇散文以「母親縫補的舊帆布袋」貫串全文：開頭主角嫌它土氣藏在書包底，中段看見母親深夜借著檯燈一針一線補強提把，結尾主角升上國中後主動背著它去圖書館。關於「舊帆布袋」在全文中的敘事功能，下列敘述何者最精準？",
              options: [
                { label: "A", text: "單純作為交代家庭貧困的物質背景，與主角的心理成長並無關聯" },
                { label: "B", text: "僅用於展現母親擅長裁縫的職業技能，屬於說明文的工具介紹" },
                { label: "C", text: "用來製造懸疑推理氣氛，讓讀者猜測帆布袋裡藏了什麼秘密物品" },
                { label: "D", text: "作為貫串全文的「物象明線」，串聯起主角情感由「嫌棄隔閡→震動理解→珍惜接納」的成長暗線" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "追蹤「舊帆布袋」三次出現時主角態度的變化：藏在書包底（嫌棄）→看見深夜縫補（觸動）→主動背去圖書館（珍視）。",
                  "確認結構功能：具體物件構成明線，映照主角心理成熟的暗線，並使首尾緊密呼應。"
                ],
                conceptBasis: "[超綱延伸] 記敘散文「物象明線＋情感暗線」雙線結構分析。",
                optionAnalysis: {
                  A: "錯誤：帆布袋正是觸發並見證主角心理成長的核心載體。",
                  B: "錯誤：文章重心在親情理解而非裁縫技術介紹，屬記敘抒情散文。",
                  C: "錯誤：文中並無懸疑尋寶情節。",
                  D: "正確：精準指出物象線索串聯情節與映照情感轉折的雙重功能。"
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
          bookLabel: "國中國文",
          track: "部定必修",
          code: "Ch2",
          title: "近體詩基礎：五七言絕句格律與意象賞析",
          subtitle: "絕句字數、押韻與平仄概念，公版唐詩名篇意象與情景交融",
          examTags: ["五言絕句", "七言絕句", "近體詩格律", "押韻與平仄", "王之渙", "孟浩然", "李白", "意象賞析"],
          summary:
            "本單元系統建立近體詩「絕句」的格律基礎（字數、句數、押韻規則、不強求對仗與平仄基本觀念），並透過王之渙〈登鸛雀樓〉、孟浩然〈過故人莊〉／〈春曉〉、李白〈黃鶴樓送孟浩然之廣陵〉等公版唐詩名篇，掌握詩歌意象解讀與「景中有情」的賞析方法。",
          seniorBridge: {
            title: "銜接高中：唐宋詩歌流派比較與詩眼煉字",
            desc: "七上熟悉絕句格律與意象後，八年級將進入律詩對仗，高中部則深化盛唐邊塞／山水與中晚唐社會寫實詩風的比較鑑賞。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "認識近體詩的分類與絕句基本格律（句數、字數、押韻位置與一韻到底）。",
              keyPoints: [
                {
                  heading: "近體詩分類與五、七言絕句格律核心",
                  content:
                    "「近體詩」形成於唐代，相對於格律自由的古體詩，它在字數、句數、押韻與平仄上皆有嚴格規範，主要分為「絕句」（四句）與「律詩」（八句）兩大類。絕句每首固定四句，分為五言絕句（每句 5 字，全首 20 字）與七言絕句（每句 7 字，全首 28 字）。押韻方面，絕句必須「偶數句（第二、四句）押韻」，第一句「可押可不押」（七絕首句入韻居多，五絕首句不入韻居多），第三句「絕對不可押韻」，且通常押「平聲韻」並「一韻到底」不得換韻。",
                  formula: "絕句＝4 句（五絕 20 字／七絕 28 字）；押韻＝2、4 句必押，1 句可押，3 句不押（平聲一韻到底）",
                  svgCaption: "五言絕句與七言絕句格律規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五七言絕句格律規則圖">
  <defs>
    <marker id="jh7-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">近體詩「絕句」四句結構與押韻規則</text>
  <rect x="30" y="46" width="196" height="32" rx="6" fill="#f1f5f9" stroke="#64748b"/>
  <text x="128" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">第一句（起）：可押可不押</text>
  <rect x="30" y="86" width="196" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="128" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">第二句（承）：★ 必須押平聲韻</text>
  <rect x="30" y="126" width="196" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="128" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">第三句（轉）：✕ 不可押韻</text>
  <rect x="30" y="166" width="196" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="128" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">第四句（合）：★ 必須押同韻</text>
  <rect x="252" y="46" width="200" height="152" rx="8" fill="#fffbeb" stroke="#d97706"/>
  <text x="352" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">五絕 vs. 七絕速記</text>
  <text x="268" y="96" font-size="11" fill="#78350f">• 五言絕句：4 句 × 5 字＝20 字</text>
  <text x="268" y="116" font-size="11" fill="#78350f">• 七言絕句：4 句 × 7 字＝28 字</text>
  <text x="268" y="138" font-size="11" fill="#78350f">• 對仗規定：絕句「不要求」對仗</text>
  <text x="268" y="158" font-size="11" fill="#78350f">  （但可自由運用，如登鸛雀樓）</text>
  <text x="268" y="180" font-size="11" font-weight="700" fill="#b45309">• 韻腳原則：一韻到底、押平聲</text>
  <g class="svg-anno">
    <rect x="30" y="208" width="422" height="34" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="241" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">現代國語對應平仄速判：一、二聲多屬平聲；三、四聲多屬仄聲（入聲字須留意）</text>
  </g>
</svg>`
                },
                {
                  heading: "公版名篇實作：王之渙〈登鸛雀樓〉與對仗哲理",
                  content:
                    "盛唐詩人王之渙〈登鸛雀樓〉：「白日依山盡，黃河入海流。欲窮千里目，更上一層樓。」全詩僅二十字，卻是五言絕句中罕見的「全首對仗」（前二句寫景對仗，後二句說理對仗）。前兩句以「白日／黃河」「依山／入海」「盡／流」勾勒出壯闊蒼茫的落日大河畫卷；後兩句由實景自然昇華為「站得越高、看得越遠」的積極進取哲理，成為千古勵志名句。",
                  formula: "前二句寫景（白日依山盡／黃河入海流） → 後二句寓理（欲窮千里目／更上一層樓）",
                  svgCaption: "〈登鸛雀樓〉全首對仗與景理昇華結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="登鸛雀樓對仗與景理昇華結構圖">
  <defs>
    <marker id="jh7-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">王之渙〈登鸛雀樓〉寫景與說理雙重對仗</text>
  <rect x="26" y="46" width="200" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">前二句：壯闊實景（對仗）</text>
  <text x="126" y="92" text-anchor="middle" font-size="12" fill="#78350f">白日 ／ 依山 ／ 盡</text>
  <text x="126" y="114" text-anchor="middle" font-size="12" fill="#78350f">黃河 ／ 入海 ／ 流（韻）</text>
  <line x1="226" y1="88" x2="250" y2="88" stroke="#b45309" stroke-width="1.8" marker-end="url(#jh7-u2-m2)"/>
  <rect x="254" y="46" width="200" height="84" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">後二句：進取哲理（對仗）</text>
  <text x="354" y="92" text-anchor="middle" font-size="12" fill="#1e40af">欲窮 ／ 千里 ／ 目</text>
  <text x="354" y="114" text-anchor="middle" font-size="12" fill="#1e40af">更上 ／ 一層 ／ 樓（韻）</text>
  <rect x="26" y="144" width="428" height="44" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">韻腳分析：「流」（ㄌㄧㄡˊ）、「樓」（ㄌㄡˊ）同押尤韻，首句「盡」不入韻</text>
  <text x="240" y="180" text-anchor="middle" font-size="10" fill="#475569">「窮」＝窮盡、看盡；「千里目」＝放眼千里的開闊視野</text>
  <g class="svg-anno">
    <rect x="26" y="200" width="428" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">賞析要訣：絕句「不要求」對仗，但〈登鸛雀樓〉四句皆工整對仗，屬特例名作</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">寓「登高望遠、精益求精」於登樓之景，毫無說教生硬感</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "近體詩絕句的四句之中，哪兩句「必須」押韻？哪一句「絕對不可」押韻？"
            },
            standard: {
              focus: "掌握詩歌「意象」與「情景交融」的賞析方法，精讀〈黃鶴樓送孟浩然之廣陵〉與〈楓橋夜泊〉。",
              keyPoints: [
                {
                  heading: "公版名篇：李白〈黃鶴樓送孟浩然之廣陵〉的惜別意象",
                  content:
                    "李白七言絕句：「故人西辭黃鶴樓，煙花三月下揚州。孤帆遠影碧山盡，唯見長江天際流。」前兩句點明送別的對象（孟浩然）、地點（黃鶴樓）、季節（暮春煙花三月）與目的地（繁華的揚州），語調輕快浪漫；後兩句筆鋒一轉，全篇不著一個「悲」或「別」字，只寫詩人目送孤帆消失在青山盡頭，最後眼中只剩滔滔長江奔流天際。這種將綿長不捨融於江水遠影的寫法，正是「一切景語皆情語」的極致示範。",
                  formula: "前二句交代時空（煙花三月・下揚州） → 後二句以景結情（孤帆盡・長江流＝無限依戀）",
                  svgCaption: "〈黃鶴樓送孟浩然之廣陵〉視線推移與以景結情圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黃鶴樓送孟浩然之廣陵視線推移圖">
  <defs>
    <linearGradient id="jh7-u2-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
    <marker id="jh7-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈黃鶴樓送孟浩然之廣陵〉空間視線與情感延展</text>
  <rect x="24" y="54" width="110" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="79" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">西：黃鶴樓</text>
  <text x="79" y="98" text-anchor="middle" font-size="10" fill="#78350f">詩人佇立目送</text>
  <text x="79" y="114" text-anchor="middle" font-size="10" fill="#78350f">（起點・不捨）</text>
  <line x1="134" y1="90" x2="178" y2="90" stroke="#0369a1" stroke-width="2" marker-end="url(#jh7-u2-m3)"/>
  <rect x="182" y="54" width="116" height="72" rx="8" fill="url(#jh7-u2-g1)" stroke="#0284c7"/>
  <text x="240" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">江面：孤帆遠影</text>
  <text x="240" y="98" text-anchor="middle" font-size="10" fill="#0c4a6e">千帆過盡只見一帆</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#0c4a6e">（焦點全在故人）</text>
  <line x1="298" y1="90" x2="342" y2="90" stroke="#0369a1" stroke-width="2" marker-end="url(#jh7-u2-m3)"/>
  <rect x="346" y="54" width="110" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="401" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">東：揚州天際</text>
  <text x="401" y="98" text-anchor="middle" font-size="10" fill="#14532d">帆影消失碧山盡</text>
  <text x="401" y="114" text-anchor="middle" font-size="10" fill="#14532d">（唯見長江流）</text>
  <rect x="24" y="142" width="432" height="42" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">用字精微：「孤帆」非江上只有一船，而是詩人眼中只專注於好友所乘之舟</text>
  <text x="240" y="176" text-anchor="middle" font-size="10" fill="#475569">季節線索：「煙花三月」指暮春百花盛開、柳絮如煙（農曆三月，春末）</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">核心技法：「以景結情」——帆已盡而目猶追，思念如長江水綿延不絕</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#4c1d95">（押韻字：樓、州、流；首句入韻，符合七言絕句常見體式）</text>
  </g>
</svg>`
                },
                {
                  heading: "公版名篇：張繼〈楓橋夜泊〉的視聽交織與羈旅愁思",
                  content:
                    "中唐詩人張繼七言絕句：「月落烏啼霜滿天，江楓漁火對愁眠。姑蘇城外寒山寺，夜半鐘聲到客船。」全詩精準捕捉秋夜旅途的孤寂感：首句在七字內壓縮「月落（視覺）、烏啼（聽覺）、霜滿天（觸／視覺）」三組清冷意象；次句以岸邊江楓、江面點點漁火陪伴失眠的旅人，點出詩眼「愁」字；後兩句以靜夜裡悠遠傳來的寒山寺鐘聲作結，呈現「以聲襯靜」的空靈意境，將漂泊客愁推向高峰。",
                  formula: "秋夜意象（月落・烏啼・霜・江楓・漁火） → 詩眼「愁」 → 夜半鐘聲（以聲襯靜）",
                  svgCaption: "〈楓橋夜泊〉視聽感官與以聲襯靜架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="楓橋夜泊視聽感官架構圖">
  <defs>
    <radialGradient id="jh7-u2-g2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#fde68a"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">張繼〈楓橋夜泊〉感官意象與詩眼「愁」</text>
  <rect x="24" y="48" width="144" height="120" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="96" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">視覺意象（冷暖對比）</text>
  <text x="96" y="94" text-anchor="middle" font-size="11" fill="#1e40af">• 月落（夜深）</text>
  <text x="96" y="114" text-anchor="middle" font-size="11" fill="#1e40af">• 霜滿天（秋寒）</text>
  <text x="96" y="134" text-anchor="middle" font-size="11" fill="#1e40af">• 江楓、漁火</text>
  <text x="96" y="156" text-anchor="middle" font-size="10" fill="#3b82f6">微弱漁火反襯黑夜孤清</text>
  <circle cx="240" cy="108" r="38" fill="url(#jh7-u2-g2)" stroke="#d97706" stroke-width="2"/>
  <text x="240" y="104" text-anchor="middle" font-size="16" font-weight="700" fill="#92400e">愁</text>
  <text x="240" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">全詩詩眼</text>
  <rect x="312" y="48" width="144" height="120" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="384" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">聽覺意象（以聲襯靜）</text>
  <text x="384" y="98" text-anchor="middle" font-size="11" fill="#831843">• 烏啼（淒清破寂）</text>
  <text x="384" y="122" text-anchor="middle" font-size="11" fill="#831843">• 夜半鐘聲到客船</text>
  <text x="384" y="150" text-anchor="middle" font-size="10" fill="#be185d">鐘聲越清晰，越顯四野死寂</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="46" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">季節判斷線索：「霜滿天」＋「江楓」→ 明確指向深秋時節</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#475569">地點線索：「姑蘇」即今江蘇蘇州；押韻字為天、眠、船（皆平聲）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈楓橋夜泊〉中「月落烏啼霜滿天，江楓漁火對愁眠」隱藏了哪兩個判斷「季節」的關鍵詞？"
            },
            advanced: {
              focus: "[超綱延伸] 掌握古典詩歌常見季節意象解碼，以及近體詩平仄「粘對」與格律判斷進階實戰。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 唐詩四大季節與情感意象解碼表",
                  isExtended: true,
                  content:
                    "會考與高中大考極常給出一首陌生唐詩，要求學生從「植物、氣候、節慶、動物」反推季節或情感基調。常見高頻意象密碼：春（楊柳、東風、燕子、杜鵑、煙花、杏花）；夏（荷花／菡萏、蟬鳴、薰風／南風、驟雨、芭蕉）；秋（西風／金風、楓葉、菊花、鴻雁、白露、梧桐、霜）；冬（朔風／北風、寒梅、飛雪、孤燈）。此外，「折柳」因「柳」諧音「留」，專表送別；「鴻雁」「尺素」多表書信與思鄉。",
                  formula: "春（東風・柳・燕）｜夏（南風・荷・蟬）｜秋（西風・楓・菊・雁・霜）｜冬（北風・梅・雪）",
                  svgCaption: "唐詩四季意象與文化象徵速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐詩四季意象與文化象徵速查圖">
  <defs>
    <linearGradient id="jh7-u2-g3" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#jh7-u2-g3)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 古典詩詞四季意象密碼速查</text>
  <rect x="20" y="44" width="104" height="136" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="72" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">春（東風）</text>
  <text x="72" y="90" text-anchor="middle" font-size="11" fill="#14532d">楊柳・桃李</text>
  <text x="72" y="110" text-anchor="middle" font-size="11" fill="#14532d">燕子・黃鶯</text>
  <text x="72" y="130" text-anchor="middle" font-size="11" fill="#14532d">煙花・杜鵑</text>
  <text x="72" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">生機／惜春</text>
  <rect x="132" y="44" width="104" height="136" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="184" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">夏（薰風）</text>
  <text x="184" y="90" text-anchor="middle" font-size="11" fill="#7f1d1d">荷花・榴花</text>
  <text x="184" y="110" text-anchor="middle" font-size="11" fill="#7f1d1d">蟬鳴・蛙聲</text>
  <text x="184" y="130" text-anchor="middle" font-size="11" fill="#7f1d1d">驟雨・流螢</text>
  <text x="184" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">繁盛／炎暑</text>
  <rect x="244" y="44" width="104" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="296" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">秋（西風）</text>
  <text x="296" y="90" text-anchor="middle" font-size="11" fill="#78350f">楓葉・菊花</text>
  <text x="296" y="110" text-anchor="middle" font-size="11" fill="#78350f">鴻雁・梧桐</text>
  <text x="296" y="130" text-anchor="middle" font-size="11" fill="#78350f">白露・寒霜</text>
  <text x="296" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">蕭瑟／思鄉</text>
  <rect x="356" y="44" width="104" height="136" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="408" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">冬（朔風）</text>
  <text x="408" y="90" text-anchor="middle" font-size="11" fill="#0c4a6e">寒梅・蒼松</text>
  <text x="408" y="110" text-anchor="middle" font-size="11" fill="#0c4a6e">飛雪・堅冰</text>
  <text x="408" y="130" text-anchor="middle" font-size="11" fill="#0c4a6e">圍爐・孤舟</text>
  <text x="408" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">孤寂／堅貞</text>
  <g class="svg-anno">
    <rect x="20" y="196" width="440" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">文化暗碼：「折柳」＝送別留戀；「鴻雁」＝家書思鄉；「杜鵑」＝思歸哀怨</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#4c1d95">注意：「梅花」雖在冬末初春開放，在古詩中多歸冬季耐寒象徵</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 近體詩「仄起／平起」與「對、粘」基本節奏律",
                  isExtended: true,
                  content:
                    "近體詩之所以朗朗上口，仰賴「平仄交替」的音樂性。判斷一首絕句屬於「平起」還是「仄起」，標準是看「第一句第二字」的平仄（如「白日依山盡」之「日」古入聲屬仄，故為仄起）。在兩聯之間則講究「對」（同一聯內上下句平仄相反，如第一句與第二句相反）與「粘」（上一聯下句與下一聯上句平仄相同，即第二句與第三句前二字平仄相同），形成「相反→相同→相反」的回環節奏。",
                  formula: "平起／仄起＝看首句第 2 字｜「對」＝1-2 句相反、3-4 句相反｜「粘」＝2-3 句相同",
                  svgCaption: "絕句平仄「對」與「粘」節奏規則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="絕句平仄對與粘節奏規則圖">
  <defs>
    <marker id="jh7-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 近體絕句平仄「對」與「粘」結構</text>
  <rect x="36" y="48" width="212" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="142" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">句 1：仄 仄 平 平 仄（首句第2字仄＝仄起）</text>
  <rect x="36" y="88" width="212" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="142" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">句 2：平 平 仄 仄 平（押韻）</text>
  <rect x="36" y="128" width="212" height="32" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="142" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">句 3：平 平 平 仄 仄（不押韻）</text>
  <rect x="36" y="168" width="212" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="142" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">句 4：仄 仄 仄 平 平（押韻）</text>
  <rect x="272" y="56" width="176" height="44" rx="6" fill="#fff1f2" stroke="#e11d48"/>
  <text x="360" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">句 1 ↔ 句 2：對（相反）</text>
  <text x="360" y="92" text-anchor="middle" font-size="10" fill="#881337">仄仄 對 平平，製造高低起伏</text>
  <rect x="272" y="108" width="176" height="44" rx="6" fill="#ecfdf5" stroke="#059669"/>
  <text x="360" y="127" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">句 2 ↔ 句 3：粘（相同）</text>
  <text x="360" y="144" text-anchor="middle" font-size="10" fill="#047857">平平 粘 平平，串聯兩聯氣韻</text>
  <rect x="272" y="160" width="176" height="40" rx="6" fill="#fff1f2" stroke="#e11d48"/>
  <text x="360" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">句 3 ↔ 句 4：對（相反）</text>
  <g class="svg-anno">
    <rect x="28" y="210" width="424" height="34" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="231" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">口訣：一三五不論，二四六分明（偶數位置平仄最關鍵）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 判斷一首近體詩是「平起」還是「仄起」，應該看第一句的第幾個字？"
            }
          },
          confusions: [
            {
              title: "絕句 vs. 律詩基礎格律比較",
              compareTable: {
                headers: ["比較項目", "絕句（五絕／七絕）", "律詩（五律／七律）"],
                rows: [
                  ["句數與總字數", "固定 4 句（20 字／28 字）", "固定 8 句（40 字／56 字）"],
                  ["押韻位置", "2、4 句必押，1 句可押，3 句不押", "2、4、6、8 句必押，1 句可押，奇數句不押"],
                  ["對仗要求", "不要求對仗（可自由運用，亦可全首對仗）", "頷聯（3、4 句）與頸聯（5、6 句）必須對仗"]
                ]
              },
              trapAlert: "常考陷阱：〈登鸛雀樓〉四句都對仗，但絕不可因此誤以為「所有絕句都必須對仗」！絕句對仗是自由選擇，律詩中間兩聯才是硬性規定。"
            },
            {
              title: "唐詩常見「入聲字」現代讀音誤判平仄陷阱",
              compareTable: {
                headers: ["常見字例", "現代國語聲調", "唐代中古聲調（平仄）"],
                rows: [
                  ["白、國、竹、節、獨", "二聲（看似平聲）", "古入聲 → 實為「仄聲」"],
                  ["一、七、八、發、出", "一聲（看似平聲）", "古入聲 → 實為「仄聲」"],
                  ["花、流、樓、船、天", "一、二聲", "古平聲 → 確實為「平聲」"]
                ]
              },
              trapAlert: "現代國語已無入聲，原本的古入聲字分散到一二三四聲中；會考考平仄時，題幹通常會避開冷僻入聲字或主動標註，但「白、一、國、竹、獨」等超高頻字建議先記住屬仄聲。"
            }
          ],
          questions: [
            {
              id: "jh7-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "近體詩格律基礎",
              stem: "關於唐代近體詩「七言絕句」的格律規範，下列敘述何者正確？",
              options: [
                { label: "A", text: "全詩共四句、二十八字，第二、四句必須押韻，第一句可押可不押，第三句不可押韻" },
                { label: "B", text: "全詩共八句、五十六字，中間兩聯必須講求工整對仗" },
                { label: "C", text: "絕句必須每兩句換一次韻，以增加朗誦時的活潑變化" },
                { label: "D", text: "絕句因為字數精簡，所以嚴格規定四句全部都必須對仗" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "確認七言絕句規格：4 句 × 7 字＝28 字；押韻為偶數句必押、首句可押、第三句不押，一韻到底。",
                  "排除混淆律詩（8 句、中間兩聯對仗）與錯誤敘述。"
                ],
                conceptBasis: "七言絕句字數、句數、押韻與對仗規範。",
                optionAnalysis: {
                  A: "正確：完整符合七言絕句的四句字數與押韻位置規範。",
                  B: "錯誤：八句、五十六字且中間兩聯必對仗者為「七言律詩」。",
                  C: "錯誤：近體詩須「一韻到底」，不可任意換韻。",
                  D: "錯誤：絕句並不強求對仗，是否對仗由詩人自由決定。"
                }
              }
            },
            {
              id: "jh7-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "名篇文意理解",
              passage: {
                title: "王之渙〈登鸛雀樓〉",
                meta: "公版唐詩｜盛唐五言絕句",
                blocks: [
                  {
                    label: "原詩",
                    body: "白日依山盡，黃河入海流。欲窮千里目，更上一層樓。"
                  }
                ]
              },
              stem: "關於王之渙〈登鸛雀樓〉一詩的字義與詩意解讀，下列何者正確？",
              options: [
                { label: "A", text: "「白日依山盡」描寫清晨太陽從東方群山緩緩升起的景象" },
                { label: "B", text: "「欲窮千里目」中的「窮」字意為「看盡、窮盡」，表現開拓眼界的企圖" },
                { label: "C", text: "全詩押韻的字分別為「盡」、「流」、「樓」三字" },
                { label: "D", text: "後兩句旨在勸告世人不要過度好高騖遠，應該安分守己" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「欲窮千里目」意指「想要看盡千里之外的風景」，「窮」作動詞「窮盡、看盡」解。",
                  "檢核其餘選項：「依山盡」為夕陽西下；「盡」與「流、樓」不同韻；全詩主旨為積極進取。"
                ],
                conceptBasis: "〈登鸛雀樓〉字義、韻腳與主旨判讀。",
                optionAnalysis: {
                  A: "錯誤：「依山盡」指夕陽順著山勢西沉消失，時間為傍晚非清晨。",
                  B: "正確：「窮」在此為動詞「窮盡、極盡」，展現登高望遠的雄心。",
                  C: "錯誤：首句「盡」不入韻，本詩韻腳僅為第二句「流」與第四句「樓」。",
                  D: "錯誤：「更上一層樓」勉勵不斷精進、開拓更高視野，絕非消極保守。"
                }
              }
            },
            {
              id: "jh7-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "意象與情感賞析",
              passage: {
                title: "李白〈黃鶴樓送孟浩然之廣陵〉",
                meta: "公版唐詩｜盛唐七言絕句",
                blocks: [
                  {
                    label: "原詩",
                    body: "故人西辭黃鶴樓，煙花三月下揚州。孤帆遠影碧山盡，唯見長江天際流。"
                  }
                ]
              },
              stem: "細讀〈黃鶴樓送孟浩然之廣陵〉，關於詩中「孤帆遠影碧山盡，唯見長江天際流」的寫作技巧與情感分析，下列何者最適切？",
              options: [
                { label: "A", text: "當時長江水面管制通行，確實只有孟浩然這一艘船航行，因此稱為「孤帆」" },
                { label: "B", text: "李白因為沒能一起去揚州遊玩而心生嫉妒，故對長江發洩不滿" },
                { label: "C", text: "全句不直言離愁，卻藉目送好友孤帆直至消失、只餘滔滔江水的畫面，以景結情，傳達綿長不捨的友誼" },
                { label: "D", text: "「煙花三月」指的是中秋節夜晚在揚州江邊施放煙火的熱鬧場景" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析後二句：詩人久久佇立目送，直至孤帆沒入青山盡頭仍不願離去，把深情全寄託於無盡長江。",
                  "確認「孤帆」是心理焦點（心中只有好友），「煙花三月」是暮春花柳繁盛之景。"
                ],
                conceptBasis: "〈黃鶴樓送孟浩然之廣陵〉以景結情與意象賞析。",
                optionAnalysis: {
                  A: "錯誤：長江航運繁忙，「孤帆」反映詩人眼中只專注於友人船影的主觀深情。",
                  B: "錯誤：全詩充滿對好友的祝福與依戀，毫無嫉妒之意。",
                  C: "正確：精準掌握「不著一悲字而盡得深情」的以景結情藝術。",
                  D: "錯誤：「煙花三月」形容農曆三月暮春時節百花盛開、柳絮如煙，非現代煙火。"
                }
              }
            },
            {
              id: "jh7-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "視聽與以聲襯靜",
              passage: {
                title: "張繼〈楓橋夜泊〉",
                meta: "公版唐詩｜中唐七言絕句",
                blocks: [
                  {
                    label: "原詩",
                    body: "月落烏啼霜滿天，江楓漁火對愁眠。姑蘇城外寒山寺，夜半鐘聲到客船。"
                  }
                ]
              },
              stem: "張繼〈楓橋夜泊〉描寫旅途夜宿江畔的情景，下列關於本詩的分析何者「錯誤」？",
              options: [
                { label: "A", text: "首句「月落烏啼霜滿天」在七字內融合視覺與聽覺，營造清冷寂寥的秋夜氛圍" },
                { label: "B", text: "次句「愁」字點出全詩的情感核心，透露詩人漂泊異鄉、輾轉難眠的心境" },
                { label: "C", text: "末句「夜半鐘聲到客船」運用以聲襯靜的手法，反襯出深夜四野的寂靜" },
                { label: "D", text: "詩中「江楓」與「霜滿天」顯示這首詩寫於百花盛開的陽春三月" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視季節意象：「霜滿天」（寒霜）與「江楓」（紅楓）皆為深秋典型景物，與陽春三月明顯不符。",
                  "確認 A、B、C 三項對視聽意象、詩眼「愁」與「以聲襯靜」的分析皆正確。"
                ],
                conceptBasis: "〈楓橋夜泊〉季節意象、詩眼與以聲襯靜判讀。",
                optionAnalysis: {
                  A: "正確：「月落、霜」為視覺，「烏啼」為聽覺，七字凝練三景。",
                  B: "正確：「愁」為全詩詩眼，統攝羈旅孤寂之情。",
                  C: "正確：唯有萬籟俱寂之夜半，遠方寒山寺鐘聲才能清晰傳入客船，屬以聲襯靜。",
                  D: "錯誤（本題正解）：楓葉與寒霜明確指向深秋，絕非春天。"
                }
              }
            },
            {
              id: "jh7-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "絕句韻腳與詩序重組",
              stem: "若將孟浩然五言絕句〈春曉〉的四句打亂如下：(甲)處處聞啼鳥 (乙)花落知多少 (丙)春眠不覺曉 (丁)夜來風雨聲。依據絕句「起承轉合」脈絡與押韻規則，正確排序應為下列何者？",
              options: [
                { label: "A", text: "丙甲丁乙" },
                { label: "B", text: "丁乙丙甲" },
                { label: "C", text: "丙丁甲乙" },
                { label: "D", text: "甲丙乙丁" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視韻腳：曉（ㄒㄧㄠˇ）、鳥（ㄋㄧㄠˇ）、少（ㄕㄠˇ）三字同押仄聲韻（首句入韻，二、四句必押），第三句「聲」不押韻。",
                  "檢視文意脈絡：先寫春晨睡過頭（丙）→醒來聽見鳥鳴（甲）→回想昨夜風雨（丁）→惋惜落花多少（乙）。故為「丙甲丁乙」。"
                ],
                conceptBasis: "絕句起承轉合脈絡與押韻位置實戰重組。",
                optionAnalysis: {
                  A: "正確：符合「春眠→聞鳥→憶風雨→惜落花」文脈，且第 1、2、4 句押韻、第 3 句不押韻。",
                  B: "錯誤：將「風雨落花」置於前，破壞時間由今晨回想昨夜的層次，且韻腳錯位。",
                  C: "錯誤：第三句「甲（鳥）」押韻而第二句「丁（聲）」未押韻，違反絕句格律。",
                  D: "錯誤：順序顛倒且第三句「乙（少）」押韻，不符合絕句規則。"
                }
              }
            },
            {
              id: "jh7-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "寫景與動靜辨析",
              passage: {
                title: "王維〈鹿柴〉",
                meta: "公版唐詩｜盛唐五言絕句",
                blocks: [
                  {
                    label: "原詩",
                    body: "空山不見人，但聞人語響。返景入深林，復照青苔上。"
                  }
                ]
              },
              stem: "關於王維〈鹿柴〉一詩的意境營造，下列敘述何者最精準？",
              options: [
                { label: "A", text: "「空山不見人，但聞人語響」藉由偶爾傳來的人聲，反襯出深山的幽靜空曠" },
                { label: "B", text: "「返景入深林」中的「返景」是指詩人返鄉途中回頭欣賞風景" },
                { label: "C", text: "全詩描寫中午烈日當空、山中遊客喧鬧擁擠的熱鬧場面" },
                { label: "D", text: "本詩抒發詩人仕途失意、憤世嫉俗的激烈抗議情緒" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "前兩句以微弱人語反襯空山無人之靜（以動襯靜／以聲襯靜）；後兩句以夕陽餘暉（「返景」）映照幽暗青苔，呈現「詩中有畫」的空靈禪意。"
                ],
                conceptBasis: "王維山水絕句的以聲襯靜與光影構圖。",
                optionAnalysis: {
                  A: "正確：不見人影只聞遙遠人語，更顯山林幽深寂靜。",
                  B: "錯誤：「返景」之「景」通「影」，指傍晚夕陽西下時折射回林間的餘暉。",
                  C: "錯誤：時間為傍晚夕照時分，氛圍幽靜絕非熱鬧擁擠。",
                  D: "錯誤：全詩平靜淡遠，展現王維山水田園的空靈禪境，無憤世抗議。"
                }
              }
            },
            {
              id: "jh7-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "季節意象推論 [超綱延伸]",
              stem: "[超綱延伸] 下列公版唐詩名句中，哪一組詩句所描寫的季節皆為「秋天」？",
              options: [
                { label: "A", text: "「不知細葉誰裁出，二月春風似剪刀」／「接天蓮葉無窮碧，映日荷花別樣紅」" },
                { label: "B", text: "「停車坐愛楓林晚，霜葉紅於二月花」／「月落烏啼霜滿天，江楓漁火對愁眠」" },
                { label: "C", text: "「千山鳥飛絕，萬徑人蹤滅。孤舟簑笠翁，獨釣寒江雪」／「春眠不覺曉，處處聞啼鳥」" },
                { label: "D", text: "「故人西辭黃鶴樓，煙花三月下揚州」／「牆角數枝梅，凌寒獨自開」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "逐一拆解季節關鍵意象：A 為春（二月春風）＋夏（荷花）；B 兩句皆有「楓、霜」，同屬深秋；C 為冬（寒江雪）＋春（春眠）；D 為春（煙花三月）＋冬（凌寒梅）。"
                ],
                conceptBasis: "[超綱延伸] 古典詩歌四季意象交叉判別。",
                optionAnalysis: {
                  A: "錯誤：前者為春季，後者為夏季。",
                  B: "正確：杜牧〈山行〉與張繼〈楓橋夜泊〉皆以「楓」「霜」點出深秋。",
                  C: "錯誤：前者為嚴冬雪景，後者為春日早晨。",
                  D: "錯誤：前者為暮春三月，後者為寒冬梅開。"
                }
              }
            },
            {
              id: "jh7-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "平仄與對仗進階 [超綱延伸]",
              stem: "[超綱延伸] 已知近體詩第一句第二字決定「平起」或「仄起」，且同一聯內上下句講求平仄相反（「對」）。若某首五言絕句第一句為「床前明月光」（「前」為平聲），則關於其格律特徵的推論，下列何者正確？",
              options: [
                { label: "A", text: "第一句第二字為平聲，故本詩開頭屬於「仄起式」" },
                { label: "B", text: "第三句「舉頭望明月」因為在奇數句，所以必須與「光」字押韻" },
                { label: "C", text: "第一句「光」、第二句「霜」、第四句「鄉」皆押平聲韻，且屬於「首句入韻」的五言絕句" },
                { label: "D", text: "這首詩共有四句二十字，所以體裁屬於「五言律詩」" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "核對李白〈靜夜思〉：「床前明月光，疑是地上霜。舉頭望明月，低頭思故鄉。」",
                  "首句「光」、二句「霜」、四句「鄉」皆押平聲陽韻，屬於首句入韻的五言絕句；首句第二字「前」為平聲，故屬平起式。"
                ],
                conceptBasis: "[超綱延伸] 近體絕句平起／仄起與首句入韻格律檢核。",
                optionAnalysis: {
                  A: "錯誤：首句第二字「前」為平聲，應屬「平起式」而非仄起式。",
                  B: "錯誤：絕句第三句嚴禁押韻，且「月」為入聲仄韻，未與「光」押韻。",
                  C: "正確：光、霜、鄉同押平聲韻，構成首句入韻的五言絕句。",
                  D: "錯誤：四句二十字為「五言絕句」，五言律詩須為八句四十字。"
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
          bookLabel: "國中國文",
          track: "部定必修",
          code: "Ch3",
          title: "經典文言入門：〈論語選〉、〈兒時記趣〉與古今詞義",
          subtitle: "語錄體與清代筆記小品、物外之趣、古今異義與文言實詞初探",
          examTags: ["論語選", "語錄體", "兒時記趣", "沈復", "物外之趣", "古今異義", "詞類活用"],
          summary:
            "本單元帶領七年級學生跨越文言文第一道門檻，以儒家經典《論語》（學而、為政、述而選則）與清代沈復《浮生六記》〈兒時記趣〉為雙核心，建立「逐字拆解＋語境還原」的文言翻譯基本功，並系統辨析高頻古今異義詞與「之、其、以」三大入門虛詞。",
          seniorBridge: {
            title: "銜接高中：《論語》思想體系與明清小品文風",
            desc: "七上建立《論語》學習觀與〈兒時記趣〉觀察美學，高中部將延伸至《論語》仁禮政治哲學與袁宏道〈晚遊六橋待月記〉等晚明清代性靈小品。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "認識《論語》語錄體特色與核心學習態度，掌握〈兒時記趣〉「物外之趣」的三件童年趣事。",
              keyPoints: [
                {
                  heading: "《論語》體例與孔子核心學習觀（學思並重）",
                  content:
                    "《論語》是孔子弟子及再傳弟子記錄孔子與其弟子言行的「語錄體」散文，全書二十篇，與《大學》《中庸》《孟子》合稱「四書」（宋代朱熹編定），是儒家思想最重要的經典。七上必讀名句涵蓋學習方法與修身態度：「學而時習之，不亦說（悅）乎」強調溫故實踐之樂；「學而不思則罔，思而不學則殆」主張學習與思考必須雙軌並行；「三人行，必有我師焉。擇其善者而從之，其不善者而改之」展現謙虛向善、見賢思齊的開放胸懷。",
                  formula: "學而不思則罔（迷惘無所得）｜思而不學則殆（疑惑危險）｜擇善而從，不善而改",
                  svgCaption: "《論語》四書定位與學思並重結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="論語學思並重結構圖">
  <defs>
    <marker id="jh7-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">《論語》核心學習觀：學思並重與謙遜修身</text>
  <rect x="26" y="48" width="194" height="68" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="123" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">學而不思 → 罔（迷惘）</text>
  <text x="123" y="92" text-anchor="middle" font-size="11" fill="#7f1d1d">只死背不思考，無法融會貫通</text>
  <rect x="260" y="48" width="194" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="357" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">思而不學 → 殆（疑惑）</text>
  <text x="357" y="92" text-anchor="middle" font-size="11" fill="#78350f">只空想不學習，陷入偏見危機</text>
  <line x1="123" y1="116" x2="210" y2="146" stroke="#0f766e" stroke-width="1.6" marker-end="url(#jh7-u3-m1)"/>
  <line x1="357" y1="116" x2="270" y2="146" stroke="#0f766e" stroke-width="1.6" marker-end="url(#jh7-u3-m1)"/>
  <rect x="124" y="146" width="232" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="240" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">理想境界：學思並重・溫故知新</text>
  <text x="240" y="182" text-anchor="middle" font-size="10" fill="#14532d">「知之為知之，不知為不知，是知也」</text>
  <g class="svg-anno">
    <rect x="26" y="204" width="428" height="36" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">常考通假字：「不亦說乎」之「說」通「悅」（喜悅）；「是知也」之「知」通「智」</text>
  </g>
</svg>`
                },
                {
                  heading: "沈復〈兒時記趣〉結構與「物外之趣」三部曲",
                  content:
                    "〈兒時記趣〉選自清代沈復自傳體散文《浮生六記・閒情記趣》。全文採「總起—分述」結構：首段開門見山以「余憶童稚時，能張目對日，明察秋毫，見藐小微物，必細察其紋理，故時有物外之趣」點出核心主旨——細心觀察＋豐富想像＝超越事物本身的樂趣。後三段依序鋪陳三件童年趣事：(1)夏蚊成雷，私擬作群鶴舞空，又留蚊素帳、徐噴以煙，想像為青雲白鶴；(2)神遊叢草、土礫之間，把叢草當樹林、蟲蟻當獸、土礫當丘壑；(3)觀二蟲鬥草間，忽有龐然大物（癩蝦蟆）拔山倒樹而來，捉蝦蟆鞭數十、驅之別院。",
                  formula: "總起（細察紋理＋想像 → 物外之趣） → 1. 觀蚊如鶴 → 2. 神遊叢草 → 3. 觀蟲鞭蝦蟆",
                  svgCaption: "〈兒時記趣〉總分結構與三件趣事想像轉換圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兒時記趣總分結構與想像轉換圖">
  <defs>
    <marker id="jh7-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">沈復〈兒時記趣〉：細察＋想像＝物外之趣</text>
  <rect x="114" y="42" width="252" height="40" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">總起綱領：細察其紋理 → 時有物外之趣</text>
  <text x="240" y="75" text-anchor="middle" font-size="10" fill="#4c1d95">（以「趣」字貫串全文三件童年往事）</text>
  <line x1="160" y1="82" x2="88" y2="112" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u3-m2)"/>
  <line x1="240" y1="82" x2="240" y2="112" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u3-m2)"/>
  <line x1="320" y1="82" x2="392" y2="112" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u3-m2)"/>
  <rect x="20" y="116" width="136" height="76" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">一、觀蚊如鶴</text>
  <text x="88" y="158" text-anchor="middle" font-size="11" fill="#0c4a6e">群蚊 → 群鶴舞空</text>
  <text x="88" y="178" text-anchor="middle" font-size="11" fill="#0c4a6e">噴煙 → 鶴唳雲端</text>
  <rect x="172" y="116" width="136" height="76" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">二、神遊山林</text>
  <text x="240" y="158" text-anchor="middle" font-size="11" fill="#14532d">叢草 → 森林丘壑</text>
  <text x="240" y="178" text-anchor="middle" font-size="11" fill="#14532d">蟲蟻 → 走獸神遊</text>
  <rect x="324" y="116" width="136" height="76" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">三、觀蟲鞭蝦蟆</text>
  <text x="392" y="158" text-anchor="middle" font-size="11" fill="#78350f">蝦蟆 → 龐然大物</text>
  <text x="392" y="178" text-anchor="middle" font-size="11" fill="#78350f">鞭驅 → 童真俠義</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="36" rx="6" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">寫作技巧：以小見大（夸飾＋譬喻），將微小物象放大為奇幻山水世界</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈兒時記趣〉裡，作者為何說一隻小小的癩蝦蟆是「龐然大物，拔山倒樹而來」？"
            },
            standard: {
              focus: "掌握文言文「古今異義詞」的轉換規律，並學會辨析「之、其、以」三大超高頻文言虛詞。",
              keyPoints: [
                {
                  heading: "七年級必考「古今異義」與文言單音節轉雙音節翻譯法",
                  content:
                    "初學文言文最大的陷阱是「以今律古」——拿現代白話的意思去硬套古文。例如〈兒時記趣〉中「項為之強」的「強」（ㄐㄧㄤˋ）意為僵硬而非強壯；「蓋一癩蝦蟆也」的「蓋」意為原來是，而非蓋子；「鞭數十，驅之別院」的「鞭」是名詞活用為動詞「用鞭子抽打」。翻譯文言文時，可運用「單音詞擴充為雙音詞」（如「察→觀察」「驅→驅趕」）與「保留專名、補足省略主語」兩大口訣。",
                  formula: "文言翻譯四字訣：留（專名）・補（省略主語）・換（古今異義）・調（倒裝語序）",
                  svgCaption: "文言文古今異義轉換與四字翻譯法圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言古今異義與翻譯四字訣圖">
  <defs>
    <marker id="jh7-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文言文翻譯四字訣與高頻古今異義排雷</text>
  <rect x="20" y="44" width="104" height="62" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="72" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 留（保留）</text>
  <text x="72" y="88" text-anchor="middle" font-size="10" fill="#0c4a6e">人名、地名、年號</text>
  <rect x="132" y="44" width="104" height="62" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="184" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 補（補足）</text>
  <text x="184" y="88" text-anchor="middle" font-size="10" fill="#14532d">還原省略的主受詞</text>
  <rect x="244" y="44" width="104" height="62" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="296" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 換（替換）</text>
  <text x="296" y="88" text-anchor="middle" font-size="10" fill="#78350f">單音詞換成雙音詞</text>
  <rect x="356" y="44" width="104" height="62" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="408" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">4. 調（調整）</text>
  <text x="408" y="88" text-anchor="middle" font-size="10" fill="#831843">倒裝句調回白話序</text>
  <rect x="24" y="120" width="432" height="72" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">〈兒時記趣〉四大必考異義詞</text>
  <text x="132" y="162" text-anchor="middle" font-size="11" fill="#334155">項為之「強」：僵硬（ㄐㄧㄤˋ）</text>
  <text x="348" y="162" text-anchor="middle" font-size="11" fill="#334155">「蓋」一癩蝦蟆：原來是</text>
  <text x="132" y="182" text-anchor="middle" font-size="11" fill="#334155">「私」擬作群鶴：暗自、心裡</text>
  <text x="348" y="182" text-anchor="middle" font-size="11" fill="#334155">「方」出神：正、正在</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">倒裝示範：「徐噴以煙」＝「以煙徐噴（之）」→ 用煙慢慢噴牠們</text>
  </g>
</svg>`
                },
                {
                  heading: "入門必背三大文言虛詞：「之」、「其」、「以」",
                  content:
                    "掌握文言虛詞就能讀懂七成以上句子邏輯：(1)「之」最常見三種用法：作代詞（他／牠／它，如「驅之別院」指蝦蟆、「學而時習之」指所學知識）、作結構助詞「的」（如「物外之趣」「昂首觀之」注意後者是代詞）、作動詞「往、去」；(2)「其」多作代詞「他的／牠的／其中的」（如「必細察其紋理」「擇其善者」）；(3)「以」最常作介詞「用、拿、把」（如「徐噴以煙」「以叢草為林」），或作連詞「因為」。",
                  formula: "「之」＝的／代詞／往｜「其」＝他(牠)的／其中｜「以」＝用、拿、把／因為",
                  svgCaption: "三大入門虛詞「之、其、以」語法定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言三大虛詞之其以語法定位圖">
  <defs>
    <linearGradient id="jh7-u3-g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#jh7-u3-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">文言入門三大高頻虛詞快速辨析</text>
  <rect x="20" y="46" width="140" height="142" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">之</text>
  <text x="90" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1. 代詞（牠／它）</text>
  <text x="90" y="109" text-anchor="middle" font-size="10" fill="#1e40af">驅之別院（動詞後）</text>
  <text x="90" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">2. 助詞（的）</text>
  <text x="90" y="149" text-anchor="middle" font-size="10" fill="#1e40af">物外之趣（名詞間）</text>
  <text x="90" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">3. 動詞（往、去）</text>
  <rect x="170" y="46" width="140" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#166534">其</text>
  <text x="240" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">1. 代詞（牠／他的）</text>
  <text x="240" y="114" text-anchor="middle" font-size="10" fill="#14532d">必細察其紋理</text>
  <text x="240" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. 指示（其中的）</text>
  <text x="240" y="162" text-anchor="middle" font-size="10" fill="#14532d">擇其善者而從之</text>
  <rect x="320" y="46" width="140" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="68" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">以</text>
  <text x="390" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">1. 介詞（用、把）</text>
  <text x="390" y="114" text-anchor="middle" font-size="10" fill="#78350f">以叢草為林</text>
  <text x="390" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">2. 介詞（用…工具）</text>
  <text x="390" y="162" text-anchor="middle" font-size="10" fill="#78350f">徐噴以煙</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="38" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">位置秒判法：「動詞＋之」多為代詞；「定語＋之＋名詞」必解作「的」</text>
    <text x="240" y="235" text-anchor="middle" font-size="10" fill="#78350f">固定句型：「以 A 為 B」一律譯為「把 A 當作 B」（如：以叢草為林）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「物外之趣」與「驅之別院」這兩句都有「之」字，請說出它們在詞性與語譯上的不同。"
            },
            advanced: {
              focus: "[超綱延伸] 剖析文言「省略主詞還原」與「詞類活用（名轉動）」的語法結構，提升陌生文言推論力。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 文言文「名詞活用為動詞」快速判別法",
                  isExtended: true,
                  content:
                    "文言文常將名詞放在「謂語動詞」的位置上，使其臨時具備動作意義，稱為「名詞轉品（名轉動）」。例如〈兒時記趣〉的「鞭數十」（「鞭」原為名詞鞭子，後接數量補語「數十」，活用為動詞「用鞭子抽打」）、「神遊其中」；又如《論語》「不恥下問」（「恥」原為名詞／形容詞，後接賓語「下問」，意動活用為「把……當作羞恥」）。只要發現名詞後面直接跟著賓語或數量詞，或前面有副詞／助動詞修飾，幾乎必為名詞活用為動詞。",
                  formula: "名轉動訊號＝「名詞＋賓語／補語」（鞭數十）或「副詞／能願動詞＋名詞」",
                  svgCaption: "文言名詞活用為動詞語法訊號圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言名詞活用為動詞語法訊號圖">
  <defs>
    <marker id="jh7-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 文言詞類活用：名詞變身動詞判別法</text>
  <rect x="28" y="48" width="184" height="56" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="120" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">訊號一：名詞＋數量／賓語</text>
  <text x="120" y="92" text-anchor="middle" font-size="11" fill="#7f1d1d">例：「鞭」數十（鞭子→抽打）</text>
  <line x1="212" y1="76" x2="254" y2="76" stroke="#dc2626" stroke-width="1.6" marker-end="url(#jh7-u3-m4)"/>
  <rect x="258" y="48" width="194" height="56" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="355" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">語譯：用（名詞）去做動作</text>
  <text x="355" y="92" text-anchor="middle" font-size="11" fill="#14532d">用鞭子抽打了幾十下</text>
  <rect x="28" y="120" width="184" height="56" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="120" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">訊號二：否定副詞＋名詞</text>
  <text x="120" y="164" text-anchor="middle" font-size="11" fill="#78350f">例：不「恥」下問（意動用法）</text>
  <line x1="212" y1="148" x2="254" y2="148" stroke="#dc2626" stroke-width="1.6" marker-end="url(#jh7-u3-m4)"/>
  <rect x="258" y="120" width="194" height="56" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="355" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">語譯：以……為羞恥</text>
  <text x="355" y="164" text-anchor="middle" font-size="11" fill="#1e40af">不把向地位低者請教當作可恥</text>
  <g class="svg-anno">
    <rect x="28" y="196" width="424" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">會考實戰：文言文一詞多性，切忌死背單一詞性，須看「前後搭配位置」</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#4c1d95">（此觀念直接銜接八年級〈愛蓮說〉「不蔓不枝」與高中〈燭之武退秦師〉「晉軍函陵」）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 文言「省略主語」還原與上下文承接推論",
                  isExtended: true,
                  content:
                    "文言文極度講求精簡，主語一旦在前文出現過，後文便常常連續省略，甚至在對話或動作切換時「偷偷換主語」。例如〈兒時記趣〉末段：「（余）捉蝦蟆，鞭（之）數十，（余）驅之別院」，全句省略了主角「余（我）」與受詞「之（蝦蟆）」。讀陌生文言文時，養成在每個動詞前用括號補上「誰做這個動作」的習慣，就能完全避免張冠李戴的誤讀。",
                  formula: "省略還原三步驟：找動詞 → 問「誰執行？」→ 核對前文最近且合邏輯的人物",
                  svgCaption: "文言文主語省略還原與切換追蹤圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文言文主語省略還原追蹤圖">
  <defs>
    <marker id="jh7-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 陌生文言不迷路：主語省略與切換追蹤</text>
  <rect x="24" y="48" width="432" height="52" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">原文：舌一吐而二蟲盡為所吞。余年幼，方出神，不覺呀然驚恐。</text>
  <text x="240" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">神定，捉蝦蟆，鞭數十，驅之別院。</text>
  <rect x="24" y="118" width="132" height="62" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="90" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">（蝦蟆）舌一吐</text>
  <text x="90" y="162" text-anchor="middle" font-size="10" fill="#78350f">主語：癩蝦蟆</text>
  <line x1="156" y1="149" x2="176" y2="149" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh7-u3-m5)"/>
  <rect x="180" y="118" width="124" height="62" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="242" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">二蟲盡為所吞</text>
  <text x="242" y="162" text-anchor="middle" font-size="10" fill="#7f1d1d">被動句（被吞）</text>
  <line x1="304" y1="149" x2="324" y2="149" stroke="#0f766e" stroke-width="1.5" marker-end="url(#jh7-u3-m5)"/>
  <rect x="328" y="118" width="128" height="62" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">（余）神定，捉鞭驅</text>
  <text x="392" y="162" text-anchor="middle" font-size="10" fill="#14532d">主語切回作者「余」</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">被動句線索：「為……所……」＝被……（如：二蟲盡為所吞＝兩隻蟲全被吞掉）</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#047857">動手標出每個動作的「主語」與「受詞」，文言閱讀正確率立增</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 〈兒時記趣〉「鞭數十，驅之別院」一句中，「鞭」字原本是什麼詞性？在句中活用為什麼詞性？"
            }
          },
          confusions: [
            {
              title: "《論語》與〈兒時記趣〉高頻「通假字」辨析",
              compareTable: {
                headers: ["原文例句", "通假字與本字", "正確讀音與釋義"],
                rows: [
                  ["學而時習之，不亦「說」乎", "「說」通「悅」", "音 ㄩㄝˋ，喜悅、愉快（非說話）"],
                  ["知之為知之，不知為不知，是「知」也", "「知」通「智」", "音 ㄓˋ，智慧、明智（前四個知讀 ㄓ）"],
                  ["項為之「強」", "「強」通「僵」", "音 ㄐㄧㄤˋ，僵硬（非強壯）"]
                ]
              },
              trapAlert: "常考陷阱：「說」在《論語》中作「喜悅」解時必讀 ㄩㄝˋ，不可讀成 ㄕㄨㄛ；「項為之強」之「強」必讀 ㄐㄧㄤˋ，音義皆為會考高頻送分與扣分點。"
            },
            {
              title: "「為」字一字多音多義總整理",
              compareTable: {
                headers: ["原文例句", "讀音", "詞性與釋義"],
                rows: [
                  ["以叢草「為」林", "ㄨㄟˊ", "動詞，當作、作為"],
                  ["項「為」之強", "ㄨㄟˋ", "介詞，因為（脖子因此僵硬）"],
                  ["二蟲盡「為」所吞", "ㄨㄟˊ", "介詞，被（表被動）"]
                ]
              },
              trapAlert: "分辨口訣：表示「因為、替、為了」時讀四聲 ㄨㄟˋ；表示「當作、成為、是、被」時讀二聲 ㄨㄟˊ。"
            }
          ],
          questions: [
            {
              id: "jh7-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "論語常識與釋義",
              passage: {
                title: "《論語・為政》",
                meta: "公版古文｜儒家語錄體",
                blocks: [
                  {
                    label: "選文",
                    body: "子曰：「學而不思則罔，思而不學則殆。」"
                  }
                ]
              },
              stem: "關於《論語》「學而不思則罔，思而不學則殆」一句的解讀，下列何者最正確？",
              options: [
                { label: "A", text: "主張讀書只需專心背誦課文，思考太多反而會讓頭腦混亂" },
                { label: "B", text: "強調「學習」與「思考」必須相輔相成，缺一不可，否則將陷入迷惘或疑惑危險" },
                { label: "C", text: "批評古代學生只喜歡出門遊玩，不肯在家反省過錯" },
                { label: "D", text: "「罔」字解作「魚網」，「殆」字解作「怠惰」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "解析字義：「罔」為迷惘無所得，「殆」為疑惑而陷於危險。",
                  "統合句意：孔子指出只學不思會迷惘，只思不學會偏執危險，唯有學思並重方能真有所得。"
                ],
                conceptBasis: "《論語・為政》學思並重核心釋義。",
                optionAnalysis: {
                  A: "錯誤：孔子反對只背不思，明言「學而不思則罔」。",
                  B: "正確：精準掌握「學思並重」與「罔、殆」字義。",
                  C: "錯誤：文句討論學習與思考的關係，與出遊無關。",
                  D: "錯誤：「罔」非魚網，「殆」在此指精神疑惑危殆而非懶惰。"
                }
              }
            },
            {
              id: "jh7-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "通假字與字音",
              stem: "下列各句「」內的字，其讀音與意義配對何者「完全正確」？",
              options: [
                { label: "A", text: "學而時習之，不亦「說」乎：音 ㄕㄨㄛ，解說" },
                { label: "B", text: "項為之「強」：音 ㄑㄧㄤˊ，強壯有力" },
                { label: "C", text: "見「藐」小微物：音 ㄇㄧㄠˇ，細小、微小" },
                { label: "D", text: "「蓋」一癩蝦蟆也：音 ㄍㄞˋ，覆蓋、遮蔽" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項檢核音義：A「說」通「悅」讀 ㄩㄝˋ；B「強」通「僵」讀 ㄐㄧㄤˋ；C「藐」讀 ㄇㄧㄠˇ，細小之意；D「蓋」為發語詞「原來是」。"
                ],
                conceptBasis: "〈論語選〉與〈兒時記趣〉重點音義與通假字。",
                optionAnalysis: {
                  A: "錯誤：「說」通「悅」，應讀 ㄩㄝˋ，意為喜悅。",
                  B: "錯誤：「強」通「僵」，應讀 ㄐㄧㄤˋ，意為僵硬。",
                  C: "正確：「藐」音 ㄇㄧㄠˇ，意為細小、微小。",
                  D: "錯誤：「蓋」在此為承接連詞／副詞，意為「原來是」，非動詞覆蓋。"
                }
              }
            },
            {
              id: "jh7-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "兒時記趣文意理解",
              passage: {
                title: "沈復〈兒時記趣〉（節錄）",
                meta: "公版古文｜清代筆記散文",
                blocks: [
                  {
                    label: "選文",
                    body: "夏蚊成雷，私擬作群鶴舞空，心之所向，則或千或百，果然鶴也；昂首觀之，項為之強。又留蚊於素帳中，徐噴以煙，使之沖煙飛鳴，作青雲白鶴觀，果如鶴唳雲端，怡然稱快。"
                  }
                ]
              },
              stem: "細讀上文〈兒時記趣〉節錄，作者為何能從令人討厭的夏日蚊群中獲得「怡然稱快」的物外之趣？",
              options: [
                { label: "A", text: "因為作者當時抓到了真正的白鶴養在蚊帳裡觀賞" },
                { label: "B", text: "因為作者用濃煙將所有蚊子一次薰死，成功消滅病媒蚊" },
                { label: "C", text: "因為作者將蚊帳拆下來當作畫布，畫滿了青雲與白鶴" },
                { label: "D", text: "因為作者結合了細微的觀察力與豐富的童心想像，將蚊鳴煙霧轉化為群鶴舞空的奇景" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "扣緊原文「私擬作群鶴舞空，心之所向……果如鶴唳雲端」，可見核心動力是「主動想像」與「專注觀察」。"
                ],
                conceptBasis: "〈兒時記趣〉「物外之趣」的成因分析。",
                optionAnalysis: {
                  A: "錯誤：蚊帳中依然是蚊子，白鶴全是作者的心理想像。",
                  B: "錯誤：作者是「徐噴以煙，使之沖煙飛鳴」，目的是欣賞動態奇景而非滅蚊。",
                  C: "錯誤：素帳是白色蚊帳，並非繪畫畫布。",
                  D: "正確：點出「觀察＋想像」正是〈兒時記趣〉物外之趣的關鍵。"
                }
              }
            },
            {
              id: "jh7-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "虛詞「之」辨析",
              passage: {
                title: "沈復〈兒時記趣〉（節錄）",
                meta: "公版古文｜清代筆記散文",
                blocks: [
                  {
                    label: "選文",
                    body: "余憶童稚時，能張目對日，明察秋毫，見藐小微物，必細察其紋理，故時有物外之趣。……昂首觀之，項為之強。……捉蝦蟆，鞭數十，驅之別院。"
                  }
                ]
              },
              stem: "下列各句中的「之」字，何者的用法與「故時有物外『之』趣」相同（皆作助詞「的」）？",
              options: [
                { label: "A", text: "昂首觀「之」" },
                { label: "B", text: "學而時習「之」" },
                { label: "C", text: "驅「之」別院" },
                { label: "D", text: "心「之」所向" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題幹「物外之趣」之「之」置於名詞語組間，解作結構助詞「的」。",
                  "逐項分析：A「觀之」（代指群蚊）、B「習之」（代指所學）、C「驅之」（代指蝦蟆）皆位於動詞後作代詞；唯有 D「心之所向」（心裡「的」想法／方向）作結構助詞。"
                ],
                conceptBasis: "文言虛詞「之」作結構助詞與代詞的辨析。",
                optionAnalysis: {
                  A: "錯誤：位於動詞「觀」之後，為代詞，指代蚊群。",
                  B: "錯誤：位於動詞「習」之後，為代詞，指代所學內容。",
                  C: "錯誤：位於動詞「驅」之後，為代詞，指代癩蝦蟆。",
                  D: "正確：作結構助詞「的」（或主謂間助詞，不作代詞），與題幹同屬助詞用法。"
                }
              }
            },
            {
              id: "jh7-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "論語修身智慧",
              passage: {
                title: "《論語・述而》",
                meta: "公版古文｜儒家語錄體",
                blocks: [
                  {
                    label: "選文",
                    body: "子曰：「三人行，必有我師焉。擇其善者而從之，其不善者而改之。」"
                  }
                ]
              },
              stem: "細讀上文《論語》名言，下列哪一項生活實例最符合孔子所說「其不善者而改之」的精神？",
              options: [
                { label: "A", text: "看到同學在圖書館大聲喧嘩被管理員勸導，便暗自警惕自己絕不可犯同樣的錯" },
                { label: "B", text: "因為班上有人不愛交作業，所以自己也跟著不交作業" },
                { label: "C", text: "只要發現別人有缺點，就立刻當眾嘲笑並指責對方" },
                { label: "D", text: "堅持只和成績全校前十名的人交朋友，其餘人都不值得往來" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "「其不善者而改之」意為看到別人的缺點或過錯，反過來檢視自己，若自己也有便加以改正，或引以為戒。",
                  "對照選項，A 展現「見不賢而內自省」的態度，最契合原意。"
                ],
                conceptBasis: "《論語》「三人行必有我師」之生活應用與省察精神。",
                optionAnalysis: {
                  A: "正確：從他人的不當行為中自我警惕、修正己過，正是「其不善者而改之」。",
                  B: "錯誤：盲目效法壞習慣，與「改之」背道而馳。",
                  C: "錯誤：孔子強調的是「自我反省改正」，而非嘲笑羞辱他人。",
                  D: "錯誤：孔子認為任何同行者身上都有值得借鏡之處，非功利擇友。"
                }
              }
            },
            {
              id: "jh7-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "一字多義「為」辨析",
              stem: "下列各句中的「為」字，何者的讀音為「ㄨㄟˋ」（四聲，表「因為」）？",
              options: [
                { label: "A", text: "以叢草「為」林" },
                { label: "B", text: "項「為」之強" },
                { label: "C", text: "二蟲盡「為」所吞" },
                { label: "D", text: "知之「為」知之" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢核各句「為」字義與讀音：A「當作」（ㄨㄟˊ）；B「因為」（脖子「因為」抬頭看蚊子而僵硬，讀 ㄨㄟˋ）；C「被」（ㄨㄟˊ）；D「是」（ㄨㄟˊ）。"
                ],
                conceptBasis: "高頻多音字「為」（ㄨㄟˊ／ㄨㄟˋ）的語境辨析。",
                optionAnalysis: {
                  A: "錯誤：意為「當作」，讀 ㄨㄟˊ。",
                  B: "正確：意為「因為」，讀 ㄨㄟˋ（脖子因此僵硬）。",
                  C: "錯誤：表被動「被」，讀 ㄨㄟˊ。",
                  D: "錯誤：意為「是、算作」，讀 ㄨㄟˊ。"
                }
              }
            },
            {
              id: "jh7-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "詞類活用辨析 [超綱延伸]",
              stem: "[超綱延伸] 文言文常有「名詞活用為動詞」的現象，例如〈兒時記趣〉中「捉蝦蟆，『鞭』數十」的「鞭」即由名詞（鞭子）活用為動詞（用鞭子抽打）。下列何句「」內的字也屬於同樣的「名詞活用為動詞」？",
              options: [
                { label: "A", text: "「夏」蚊成雷" },
                { label: "B", text: "見藐小微「物」" },
                { label: "C", text: "學而「時」習之" },
                { label: "D", text: "孔子「師」郯子、萇弘、師襄、老聃（意為：以……為師）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢核各選項詞性：A「夏」為時間名詞作定語；B「物」為一般名詞作賓語；C「時」為名詞作副詞狀語（按時）；D「師」原為名詞（老師），後接人名賓語，活用為動詞（向……學習／以……為師）。"
                ],
                conceptBasis: "[超綱延伸] 文言名詞活用為動詞（含意動用法）判別。",
                optionAnalysis: {
                  A: "錯誤：「夏」修飾「蚊」，維持名詞作定語功能。",
                  B: "錯誤：「物」為動詞「見」的賓語，維持名詞詞性。",
                  C: "錯誤：「時」修飾動詞「習」，屬名詞作狀語（按時），未活用為動詞。",
                  D: "正確：「師」後接賓語，由名詞活用為動詞「以……為師」。"
                }
              }
            },
            {
              id: "jh7-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "被動與倒裝句式 [超綱延伸]",
              stem: "[超綱延伸] 關於〈兒時記趣〉中「徐噴以煙」與「二蟲盡為所吞」兩句的文言特殊句式分析，下列何者正確？",
              options: [
                { label: "A", text: "「徐噴以煙」是倒裝句，還原語序為「以煙徐噴」；「二蟲盡為所吞」是「為……所……」被動句" },
                { label: "B", text: "兩句皆屬於省略動詞的判斷句，句尾省略了「也」字" },
                { label: "C", text: "「二蟲盡為所吞」意為兩隻小蟲聯手把癩蝦蟆吞了下去" },
                { label: "D", text: "「徐噴以煙」中的「以」字解作「因為」，全句意為因為有煙所以慢慢噴水" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "「徐噴以煙」將介詞短語「以煙」置於動詞「徐噴」之後，屬於介賓後置（倒裝），白話語序為「以煙徐噴（用煙慢慢噴）」。",
                  "「二蟲盡為所吞」為文言標準被動句型「為（蝦蟆）所吞」，意為兩隻蟲全被蝦蟆吞食。"
                ],
                conceptBasis: "[超綱延伸] 文言介賓後置倒裝與「為……所……」被動句結構。",
                optionAnalysis: {
                  A: "正確：準確指出介賓倒裝還原與「為……所……」被動句結構。",
                  B: "錯誤：兩句皆有明確動詞「噴」「吞」，並非判斷句。",
                  C: "錯誤：主客顛倒，是二蟲「被」蝦蟆吞掉。",
                  D: "錯誤：「以」在此為介詞「用、拿」，非表原因之「因為」。"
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
      bookTitle: "國中國文七下：基礎修辭、樂府敘事與應用素養",
      units: [
        /* ==================== Unit 4: jh7-2-u1 (Ch4) ==================== */
        {
          id: "jh7-2-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中國文",
          track: "部定必修",
          code: "Ch4",
          title: "基礎修辭與句式辨析",
          subtitle: "譬喻、轉化、映襯、誇飾、排比與設問六大必考修辭",
          examTags: ["譬喻", "轉化擬人", "映襯", "誇飾", "排比", "設問三類", "修辭辨析"],
          summary:
            "本單元系統整理國中教育會考最常測驗的六大核心修辭格：譬喻（明喻、暗喻、略喻、借喻）、轉化（擬人、擬物、形象化）、映襯、誇飾、排比與設問（疑問、激問、提問），透過公式化結構拆解與高頻誤判陷阱對照，建立一秒精準辨識修辭的能力。",
          seniorBridge: {
            title: "銜接高中：借代、雙關、倒反與高階散文修辭綜合運用",
            desc: "七下穩固六大基礎修辭後，高中部將深化「譬喻 vs. 借代」、「映襯 vs. 對偶」及現代詩超現實意象的複合修辭分析。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握譬喻三要素（喻體、喻詞、喻依）與四種類型，以及轉化（擬人、擬物、形象化）的辨識特徵。",
              keyPoints: [
                {
                  heading: "譬喻修辭：三要素與四種結構類型",
                  content:
                    "「譬喻」是抓住甲事物（喻體）與乙事物（喻依）之間的「相似點」，用具體熟悉的事物來比方抽象或陌生的事物。依「喻體、喻詞、喻依」是否完整出現，分為四類：(1)明喻：三者皆具，常用「像、如、彷彿、猶如」（如：彎月像一把銀鐮刀）；(2)暗喻（隱喻）：喻詞改為「是、成為、變成」（如：母愛是一座避風港）；(3)略喻：省去喻詞，直接並列喻體與喻依（如：君子之德，風；小人之德，草）；(4)借喻：只留喻依，完全省去喻體與喻詞（如：歲寒，然後知松柏之後凋也——以松柏借喻君子）。",
                  formula: "明喻（A 像 B）｜暗喻（A 是 B）｜略喻（A，B）｜借喻（只有 B，省去 A 與喻詞）",
                  svgCaption: "譬喻修辭四種類型結構對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="譬喻修辭四種類型結構對照圖">
  <defs>
    <linearGradient id="jh7-u4-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">譬喻四大類型：喻體（A）・喻詞・喻依（B）組合</text>
  <rect x="24" y="44" width="432" height="32" rx="6" fill="url(#jh7-u4-g1)" stroke="#0284c7"/>
  <text x="38" y="64" font-size="11" font-weight="700" fill="#0369a1">1. 明喻：A ＋ 像／如／彷彿 ＋ B</text>
  <text x="294" y="64" font-size="11" fill="#0c4a6e">例：時間像流水般逝去</text>
  <rect x="24" y="84" width="432" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="38" y="104" font-size="11" font-weight="700" fill="#166534">2. 暗喻：A ＋ 是／成為／變成 ＋ B</text>
  <text x="294" y="104" font-size="11" fill="#14532d">例：書籍是心靈的糧食</text>
  <rect x="24" y="124" width="432" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="38" y="144" font-size="11" font-weight="700" fill="#92400e">3. 略喻：A ， B（省略喻詞）</text>
  <text x="294" y="144" font-size="11" fill="#78350f">例：菊，花之隱逸者也</text>
  <rect x="24" y="164" width="432" height="32" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="38" y="184" font-size="11" font-weight="700" fill="#9d174d">4. 借喻：只有 B（省 A 與喻詞）</text>
  <text x="294" y="184" font-size="11" fill="#831843">例：撒鹽空中差可擬（雪）</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="36" rx="6" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">排雷口訣：有「像、如」不一定就是譬喻！如「他長得像爸爸」僅為同類比較，非譬喻</text>
  </g>
</svg>`
                },
                {
                  heading: "轉化修辭：擬人、擬物與形象化（化虛為實）",
                  content:
                    "「轉化」是改變事物的本質屬性，將它轉化為另一類性質的事物來描寫，分為三大類：(1)擬人（物擬人）：賦予無生物或動植物人類的動作、語言或情感（如：春風溫柔地撫摸大地、花朵在枝頭微笑）；(2)擬物（人擬物／甲物擬乙物）：把人寫成動物或無生物（如：敵軍夾著尾巴逃跑、他氣得吹鬍子瞪眼變成一隻噴火龍）；(3)形象化（擬虛為實）：把看不見摸不著的抽象概念（如時間、煩惱、友情）轉化為具體可觸碰、可切割的實體（如：把憂愁摺疊起來收進抽屜）。",
                  formula: "轉化＝擬人（物→人）＋擬物（人→物／甲物→乙物）＋形象化（抽象→具體實體）",
                  svgCaption: "轉化修辭三大子類轉換方向圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="轉化修辭三大子類轉換方向圖">
  <defs>
    <marker id="jh7-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">轉化修辭三大路徑：跨界改變本質屬性</text>
  <rect x="20" y="48" width="136" height="136" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">一、擬人（物→人）</text>
  <text x="88" y="96" text-anchor="middle" font-size="11" fill="#0c4a6e">賦予人的動作情感</text>
  <text x="88" y="122" text-anchor="middle" font-size="10" fill="#0284c7">「小草探出頭張望」</text>
  <text x="88" y="142" text-anchor="middle" font-size="10" fill="#0284c7">「山嵐害羞地躲藏」</text>
  <text x="88" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">最親切生動</text>
  <rect x="172" y="48" width="136" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">二、擬物（人→物）</text>
  <text x="240" y="96" text-anchor="middle" font-size="11" fill="#78350f">人寫成動物或器物</text>
  <text x="240" y="122" text-anchor="middle" font-size="10" fill="#b45309">「他豎起全身尖刺」</text>
  <text x="240" y="142" text-anchor="middle" font-size="10" fill="#b45309">「海浪張開血盆大口」</text>
  <text x="240" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">極具戲劇張力</text>
  <rect x="324" y="48" width="136" height="136" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">三、形象化（虛→實）</text>
  <text x="392" y="96" text-anchor="middle" font-size="11" fill="#4c1d95">抽象概念具象化</text>
  <text x="392" y="122" text-anchor="middle" font-size="10" fill="#6d28d9">「把思念裝進行囊」</text>
  <text x="392" y="142" text-anchor="middle" font-size="10" fill="#6d28d9">「剪下一段午後時光」</text>
  <text x="392" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">化無形為有形</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">分辨重點：看「動詞／形容詞」是否跨物種！如「把煩惱打包丟掉」＝煩惱具象化</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">（注意：擬物也包含甲物擬乙物，如「煙囪吐出黑色長龍」）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「她長得好像她姊姊」與「彎彎的眉毛好像新月」都有「好像」，哪一句才是真正的譬喻修辭？為什麼？"
            },
            standard: {
              focus: "精辨映襯、誇飾、排比與設問（疑問、激問、提問）的語氣差別與會考判題技巧。",
              keyPoints: [
                {
                  heading: "映襯、誇飾與排比的結構與表達效果",
                  content:
                    "三大強化氣勢與張力的修辭：(1)映襯：把兩種截然相反的觀念、狀態或事物擺在一起對照，使主旨更鮮明（如「謙沖自牧」對比「驕傲自滿」，或「蟬噪林逾靜，鳥鳴山更幽」）；(2)誇飾：為了突出情感或形象，刻意超出客觀事實的誇大或縮小描寫（如「白髮三千丈」「餓得可以吞下一頭牛」「巴掌大的房間」）；(3)排比：用「三個或三個以上」結構相似、字數大體相當、語氣一致的句子並列（注意：只有兩句結構相似常為對偶或類疊，標準排比須三句以上），能增強節奏感與說服氣勢。",
                  formula: "映襯（正反強烈對比）｜誇飾（超越常理放大／縮小）｜排比（3 句以上同構並列增氣勢）",
                  svgCaption: "映襯、誇飾與排比三大張力修辭比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="映襯誇飾排比三大修辭比較圖">
  <defs>
    <marker id="jh7-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">三大張力修辭：映襯・誇飾・排比</text>
  <rect x="20" y="46" width="140" height="140" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">映襯（強烈對比）</text>
  <text x="90" y="94" text-anchor="middle" font-size="10" fill="#1e40af">正反並舉、相形見絀</text>
  <text x="90" y="118" text-anchor="middle" font-size="10" fill="#1e40af">「朱門酒肉臭，</text>
  <text x="90" y="136" text-anchor="middle" font-size="10" fill="#1e40af">路有凍死骨」</text>
  <text x="90" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">反差突顯主旨</text>
  <rect x="170" y="46" width="140" height="140" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">誇飾（超乎常理）</text>
  <text x="240" y="94" text-anchor="middle" font-size="10" fill="#7f1d1d">擴大誇飾／縮小誇飾</text>
  <text x="240" y="118" text-anchor="middle" font-size="10" fill="#7f1d1d">「飛流直下三千尺」</text>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#7f1d1d">「度日如年、巴掌大」</text>
  <text x="240" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">誇張卻合乎情理</text>
  <rect x="320" y="46" width="140" height="140" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">排比（三句以上）</text>
  <text x="390" y="94" text-anchor="middle" font-size="10" fill="#14532d">結構相似、語氣貫通</text>
  <text x="390" y="118" text-anchor="middle" font-size="10" fill="#14532d">「山朗潤起來了，</text>
  <text x="390" y="136" text-anchor="middle" font-size="10" fill="#14532d">水漲起來了，太陽紅…」</text>
  <text x="390" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">增強氣勢與節奏</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="40" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">必考提醒：「縮小誇飾」也是誇飾！如「針眼大的心胸」「這間房連轉身都轉不動」</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">排比不要求字數完全相等，但必須有「三組（含）以上」結構相近的句子</text>
  </g>
</svg>`
                },
                {
                  heading: "設問修辭三胞胎：疑問、提問與激問（反問）",
                  content:
                    "「設問」是不直接平鋪直敘，改採問句來引起讀者注意與思考。會考極常考三種類型的精準區分：(1)疑問（懸問）：發問者心中「真的不知道答案」，或故意留下懸念不給答案（如：明天究竟會不會下雨呢？）；(2)提問：發問者心中已有答案，為了提醒讀者注意而「自問自答」（如：什麼是真正的勇敢？是在明知會害怕的情況下依然往前走）；(3)激問（反問）：答案就在問句的反面，無須回答便不言自明，語氣最為強烈肯定（如：學而時習之，不亦說乎？＝非常喜悅！）。",
                  formula: "疑問（真不懂・無答）｜提問（自問自答）｜激問（答案在反面・不答自明）",
                  svgCaption: "設問三類（疑問、提問、激問）決策樹圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="設問三類決策樹圖">
  <defs>
    <marker id="jh7-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">設問三胞胎秒判流程：疑問・提問・激問</text>
  <rect x="148" y="42" width="184" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">看到問句 → 檢視「答案在哪？」</text>
  <line x1="184" y1="78" x2="92" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u4-m3)"/>
  <line x1="240" y1="78" x2="240" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u4-m3)"/>
  <line x1="296" y1="78" x2="388" y2="112" stroke="#475569" stroke-width="1.5" marker-end="url(#jh7-u4-m3)"/>
  <rect x="20" y="116" width="136" height="76" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="88" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">疑問（懸問）</text>
  <text x="88" y="158" text-anchor="middle" font-size="10" fill="#334155">沒有答案／真疑惑</text>
  <text x="88" y="178" text-anchor="middle" font-size="10" fill="#475569">例：花落知多少？</text>
  <rect x="172" y="116" width="136" height="76" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">提問（自問自答）</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" fill="#14532d">後面緊接明確答案</text>
  <text x="240" y="178" text-anchor="middle" font-size="10" fill="#15803d">例：何謂孝？敬親也</text>
  <rect x="324" y="116" width="136" height="76" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="392" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">激問（反問）</text>
  <text x="392" y="158" text-anchor="middle" font-size="10" fill="#7f1d1d">答案在問句的反面</text>
  <text x="392" y="178" text-anchor="middle" font-size="10" fill="#b91c1c">例：豈有此理？</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">激問高頻標誌詞：「難道、豈、寧、不亦……乎、焉能」→ 語氣反轉表強烈肯定／否定</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「如果每天不練習，難道能憑空考出好成績嗎？」這句屬於設問中的哪一種？它的真實意思是什麼？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析一句多修辭的「複合修辭」拆解，以及「借喻 vs. 借代」的精細區辨。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 進階魔鬼題：「借喻」與「借代」如何一秒分清？",
                  isExtended: true,
                  content:
                    "借喻與借代都不直接說出本體，是國高中最常混淆的雙胞胎！分辨的黃金法則只有一個字——「像」還是「關」：(1)借喻的基礎是「相似性」，本體與喻依本質無關，只是形狀或特質很像，可以還原成「A 像 B」（例如「撒鹽空中」以鹽借喻雪，因雪花「像」鹽，但雪跟鹽沒有實質關聯）；(2)借代的基礎是「相關性」（局部代全體、特徵代本人、工具代職業），不能說「A 像 B」（例如「巾幗不讓鬚眉」以頭巾代女性、鬍鬚代男性；「黃髮垂髫」以老人髮色與孩童髮型代老幼）。",
                  formula: "借喻＝相似性（可還原「像」）｜借代＝相關性（局部／特徵直接代稱，不可說「像」）",
                  svgCaption: "借喻（相似性）與借代（相關性）分界圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="借喻與借代分界對照圖">
  <defs>
    <linearGradient id="jh7-u4-g2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#jh7-u4-g2)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 借喻 vs. 借代：黃金判別尺規</text>
  <rect x="24" y="48" width="206" height="138" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">借喻（抓「相似性」）</text>
  <text x="127" y="96" text-anchor="middle" font-size="11" fill="#1e40af">本質無關，只因特徵相似</text>
  <text x="127" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">測驗：可還原「A 像 B」</text>
  <text x="127" y="142" text-anchor="middle" font-size="10" fill="#1e40af">例：松柏後凋（君子像松柏）</text>
  <text x="127" y="162" text-anchor="middle" font-size="10" fill="#1e40af">例：他是一隻老狐狸（狡猾像狐）</text>
  <rect x="250" y="48" width="206" height="138" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">借代（抓「相關性」）</text>
  <text x="353" y="96" text-anchor="middle" font-size="11" fill="#78350f">彼此緊密相連或局部代整體</text>
  <text x="353" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">測驗：不可說「A 像 B」</text>
  <text x="353" y="142" text-anchor="middle" font-size="10" fill="#78350f">例：白衣天使→「白衣」代醫護</text>
  <text x="353" y="162" text-anchor="middle" font-size="10" fill="#78350f">例：孤帆遠影→「帆」代整艘船</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實戰檢驗：「帆」是船的一部分（不能說船像帆）→ 借代！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#047857">「雪」不是鹽的一部分（但雪撒下來像鹽）→ 借喻！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 句子中的「複合修辭」與雙重效果拆解",
                  isExtended: true,
                  content:
                    "會考 A++ 題與高中大考極少只考單一純粹的句子，常見「一句含兩至三種修辭」的複合運用。例如〈兒時記趣〉中「夏蚊成雷」同時具備「誇飾」（蚊鳴誇張如雷聲）與「譬喻」（蚊聲如雷）；又如「狂風像發怒的野獸，張開大口吞噬了整片麥田」結合了「譬喻（像野獸）」＋「轉化擬物（張開大口吞噬）」。拆解複合修辭時，應先切分句子成分，分別檢驗「比喻詞、跨界動詞、誇張程度與句式對比」。",
                  formula: "複合修辭四步掃描：1.查比喻詞 → 2.查跨物種動詞 → 3.查誇張／反差 → 4.查問句與三連句",
                  svgCaption: "複合修辭四步掃描拆解流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="複合修辭四步掃描拆解流程圖">
  <defs>
    <marker id="jh7-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 一句多修辭：複合修辭拆解實戰</text>
  <rect x="28" y="44" width="424" height="36" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">例句：「思念像一場下不完的梅雨，把整個夏天都泡得發脹發酸。」</text>
  <rect x="28" y="96" width="128" height="82" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="92" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">第一層：譬喻</text>
  <text x="92" y="140" text-anchor="middle" font-size="10" fill="#0c4a6e">思念「像」梅雨</text>
  <text x="92" y="160" text-anchor="middle" font-size="10" fill="#0284c7">（明喻結構）</text>
  <line x1="156" y1="137" x2="174" y2="137" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u4-m4)"/>
  <rect x="178" y="96" width="124" height="82" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">第二層：形象化</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#4c1d95">把夏天泡得發脹</text>
  <text x="240" y="160" text-anchor="middle" font-size="10" fill="#6d28d9">（時間具象化）</text>
  <line x1="302" y1="137" x2="320" y2="137" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#jh7-u4-m4)"/>
  <rect x="324" y="96" width="128" height="82" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="388" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">第三層：誇飾＋移覺</text>
  <text x="388" y="140" text-anchor="middle" font-size="10" fill="#78350f">下不完＋發酸</text>
  <text x="388" y="160" text-anchor="middle" font-size="10" fill="#b45309">（味覺寫心酸）</text>
  <g class="svg-anno">
    <rect x="28" y="196" width="424" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">會考作答策略：題幹問「下列何者修辭相同」時，須核對「核心主修辭」是否一致</text>
    <text x="240" y="230" text-anchor="middle" font-size="10" fill="#047857">切勿因只看到一個「像」字就忽略後半句的轉化或誇飾效果</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 李白〈黃鶴樓送孟浩然之廣陵〉中「孤帆遠影碧山盡」的「孤帆」代表整艘船，請問這是「借喻」還是「借代」？為什麼？"
            }
          },
          confusions: [
            {
              title: "有「像／如／彷彿」卻「不是」譬喻的常見陷阱",
              compareTable: {
                headers: ["句子範例", "是否為譬喻？", "真正原因說明"],
                rows: [
                  ["他長得「像」他爸爸一樣高大", "✕ 不是譬喻", "兩者同屬人類（同類比較），缺乏異類比喻"],
                  ["天空烏雲密布，「好像」快要下雨了", "✕ 不是譬喻", "「好像」在此為推測語氣副詞，無喻依"],
                  ["彎彎的月牙「像」一艘小船掛在夜空", "✓ 是譬喻（明喻）", "月亮與小船屬不同類別事物，因形狀相似作比"]
                ]
              },
              trapAlert: "常考陷阱：構成譬喻的必要條件是「不同類事物」且具有「相似點」，單純推測（「好像會遲到」）或舉例（「像蘋果、香蕉這類水果」）都不是譬喻！"
            },
            {
              title: "排比 vs. 對偶的精準區別",
              compareTable: {
                headers: ["比較項目", "排比", "對偶"],
                rows: [
                  ["句數要求", "必須「三句（或三組詞）以上」並列", "固定「兩句」成雙成對"],
                  ["字數與詞性", "字數大體相當即可，常反覆使用相同字詞", "嚴格要求字數相等、詞性相同、避免重複用字"],
                  ["典型例句", "「讀書使人充實，討論使人機智，筆記使人準確」", "「白日依山盡，黃河入海流」"]
                ]
              },
              trapAlert: "記憶口訣：兩句工整不重字＝對偶；三句以上同句型可重字＝排比。"
            }
          ],
          questions: [
            {
              id: "jh7-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "譬喻排雷題",
              stem: "下列各句皆含有「像」或「好像」，何者「真正運用了譬喻修辭」？",
              options: [
                { label: "A", text: "天色越來越暗，看樣子好像快要下起午後雷陣雨了。" },
                { label: "B", text: "一顆顆晶瑩的露珠滾落葉尖，像散落人間的碎鑽在晨光裡閃爍。" },
                { label: "C", text: "我們班的志明個性很像他哥哥，兩個人都非常熱心助人。" },
                { label: "D", text: "台灣盛產許多熱帶水果，像芒果、鳳梨和蓮霧都深受遊客喜愛。" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢驗四句是否具「不同類事物＋相似點」：A 表推測，C 為同類比較（兄弟皆人），D 表舉例。",
                  "B 將「露珠」比喻為「碎鑽」，異類相似且具喻詞「像」，為標準明喻。"
                ],
                conceptBasis: "譬喻成立條件與非譬喻「像」字句排雷。",
                optionAnalysis: {
                  A: "錯誤：「好像」表推測語氣，非譬喻。",
                  B: "正確：以「碎鑽」比喻「露珠」，具喻體、喻詞、喻依，屬明喻。",
                  C: "錯誤：兄弟同屬人類，屬於同類比較而非譬喻。",
                  D: "錯誤：「像」在此引出具體舉例，非譬喻。"
                }
              }
            },
            {
              id: "jh7-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "轉化修辭辨析",
              passage: {
                title: "〈晨間田野小記〉（原創短文）",
                meta: "原創白話短文｜修辭判讀",
                blocks: [
                  {
                    label: "選文",
                    body: "清晨的微風輕輕搖醒沉睡的稻穗，田埂旁的小花也跟著伸了個懶腰。露水沿著葉緣滑落，整片田野正準備迎接第一道金黃色的晨光。"
                  }
                ]
              },
              stem: "「清晨的微風輕輕搖醒沉睡的稻穗，田埂旁的小花也跟著伸了個懶腰。」這段文字主要運用了哪一種修辭手法？",
              options: [
                { label: "A", text: "轉化（擬人）" },
                { label: "B", text: "誇飾" },
                { label: "C", text: "設問" },
                { label: "D", text: "映襯" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "抓取動詞：「搖醒」「沉睡」「伸了個懶腰」皆為人類動作，用來描寫微風、稻穗與小花。",
                  "將自然景物賦予人類動作與神態，屬「轉化（擬人）」。"
                ],
                conceptBasis: "轉化修辭之擬人手法辨識。",
                optionAnalysis: {
                  A: "正確：賦予微風、稻穗、小花人類的動作，屬典型擬人轉化。",
                  B: "錯誤：文中無超越常理的誇張放大或縮小。",
                  C: "錯誤：全句為陳述句，並無發問語氣。",
                  D: "錯誤：文中並無正反對立的對照關係。"
                }
              }
            },
            {
              id: "jh7-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "設問三類精辨",
              stem: "下列各句皆為問句，何者屬於「激問（反問）」（答案就在問句的反面，無須回答卻語氣最強烈）？",
              options: [
                { label: "A", text: "請問這班開往台中的區間車，大約幾點會抵達終點站呢？" },
                { label: "B", text: "什麼是真正的友誼？是在你跌倒時依然願意伸手拉你一把的陪伴。" },
                { label: "C", text: "如果連最基本的誠信都守不住，又怎能贏得別人的長久信任呢？" },
                { label: "D", text: "不知道今年冬天的第一場雪，什麼時候才會降落在合歡山頂？" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐句判定設問子類：A、D 為真的不知答案的「疑問」；B 自問自答為「提問」；C 以反問「又怎能……」表達「絕對無法贏得信任」，答案在反面，為「激問」。"
                ],
                conceptBasis: "設問三類（疑問、提問、激問）判別。",
                optionAnalysis: {
                  A: "錯誤：詢問未知時刻，屬疑問（懸問）。",
                  B: "錯誤：先問後答，屬提問。",
                  C: "正確：以反問語氣強烈肯定「無法贏得信任」，屬激問。",
                  D: "錯誤：表達未知推測，屬疑問（懸問）。"
                }
              }
            },
            {
              id: "jh7-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "修辭綜合閱讀",
              passage: {
                title: "〈老榕樹的守望〉（原創節錄）",
                meta: "原創白話散文｜約 190 字",
                blocks: [
                  {
                    label: "選文",
                    body: "操場角落那棵老榕樹，是校園裡最沉默的歷史見證者。它見過清晨揹著沉重書包奔跑的少年，見過烈日下揮汗如雨、為一分之差放聲大哭的球員，也見過畢業典禮後把青春折進紙飛機裡奮力擲向天空的背影。任憑歲月如刀在樹皮刻下深深淺淺的皺紋，它始終撐起一片碧綠的巨傘，把盛夏的毒辣陽光隔絕在外。"
                  }
                ]
              },
              stem: "關於〈老榕樹的守望〉一文所使用的修辭手法，下列配對分析何者「錯誤」？",
              options: [
                { label: "A", text: "「見過清晨……見過烈日下……也見過畢業典禮後……」——排比" },
                { label: "B", text: "「把青春折進紙飛機裡」——轉化（形象化）" },
                { label: "C", text: "「任憑歲月如刀在樹皮刻下皺紋」——譬喻（明喻）" },
                { label: "D", text: "「撐起一片碧綠的巨傘」——設問（提問）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢核四項配對：A 連用三個「見過……」結構為排比；B 把抽象「青春」具象化折進紙飛機屬形象化轉化；C「歲月如刀」屬明喻；D「碧綠的巨傘」以巨傘借喻榕樹茂密樹冠，屬借喻而非設問。"
                ],
                conceptBasis: "白話散文複合修辭綜合辨識。",
                optionAnalysis: {
                  A: "正確：連續三組同構「見過……」，標準排比修辭。",
                  B: "正確：化抽象「青春」為可摺疊之實體，屬轉化（形象化）。",
                  C: "正確：以「如」連接歲月與刀，屬明喻。",
                  D: "錯誤（本題正解）：此句將茂密樹冠借喻為「碧綠的巨傘」，句中並無問句，絕非設問。"
                }
              }
            },
            {
              id: "jh7-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "映襯與誇飾辨析",
              passage: {
                title: "〈老屋的夏夜〉（原創節錄）",
                meta: "原創白話短文｜約 160 字",
                blocks: [
                  {
                    label: "選文",
                    body: "外婆家的老院子只有巴掌大，卻裝得下我整個童年的星光。夏夜裡，遠處大馬路車聲鼎沸，巷子裡卻靜得連一根針掉在地上都聽得見。外婆搖著蒲扇，笑說：「人哪，心寬了，茅草屋也像皇宮；心窄了，住進豪宅也是牢籠。」"
                  }
                ]
              },
              stem: "上文中外婆所說的「心寬了，茅草屋也像皇宮；心窄了，住進豪宅也是牢籠」，主要運用了哪一種修辭手法來凸顯人生哲理？",
              options: [
                { label: "A", text: "映襯，透過「心寬／心窄」「茅草屋／豪宅」「皇宮／牢籠」的強烈對比，點出心境決定幸福" },
                { label: "B", text: "借代，以「蒲扇」直接替代外婆的辛勞人生" },
                { label: "C", text: "疑問，表達外婆對住茅草屋還是住豪宅感到猶豫不決" },
                { label: "D", text: "排比，連續使用四個結構完全相同的疑問句增強氣勢" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "觀察對照組：「心寬→茅草屋如皇宮」對比「心窄→豪宅如牢籠」，以強烈反差突顯心境的重要性，屬於典型的「映襯」（兼暗喻／明喻）。"
                ],
                conceptBasis: "映襯修辭的正反對比效果。",
                optionAnalysis: {
                  A: "正確：以正反兩組截然相反的狀態強烈對照，精準體現映襯修辭。",
                  B: "錯誤：該句重點在心寬與心窄的對照，未以蒲扇借代。",
                  C: "錯誤：語氣篤定豁達，並非疑問句。",
                  D: "錯誤：此句僅為兩組對照，非三句以上排比，亦非疑問句。"
                }
              }
            },
            {
              id: "jh7-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "誇飾修辭辨析",
              passage: {
                title: "〈老屋的夏夜〉（原創節錄）",
                meta: "原創白話短文｜約 160 字",
                blocks: [
                  {
                    label: "選文",
                    body: "外婆家的老院子只有巴掌大，卻裝得下我整個童年的星光。夏夜裡，遠處大馬路車聲鼎沸，巷子裡卻靜得連一根針掉在地上都聽得見。外婆搖著蒲扇，笑說：「人哪，心寬了，茅草屋也像皇宮；心窄了，住進豪宅也是牢籠。」"
                  }
                ]
              },
              stem: "上文中「老院子只有巴掌大」與「靜得連一根針掉在地上都聽得見」兩句，共同運用了哪一種修辭手法？",
              options: [
                { label: "A", text: "設問" },
                { label: "B", text: "誇飾" },
                { label: "C", text: "排比" },
                { label: "D", text: "借代" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「老院子只有巴掌大」為縮小誇飾（形容院子極小）；「靜得連一根針掉在地上都聽得見」為擴大誇飾（極言安靜程度）。",
                  "兩者皆超越客觀物理極限以強化感受，屬「誇飾」。"
                ],
                conceptBasis: "誇飾修辭（縮小誇飾與擴大誇飾）辨識。",
                optionAnalysis: {
                  A: "錯誤：兩句皆為直述句，無提問。",
                  B: "正確：分別運用縮小誇飾與擴大誇飾來強化空間狹小與夜晚寂靜。",
                  C: "錯誤：非三句以上同構並列。",
                  D: "錯誤：未以局部或相關特徵替代他物。"
                }
              }
            },
            {
              id: "jh7-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "借喻與借代辨析 [超綱延伸]",
              stem: "[超綱延伸] 下列各句「」內的詞語，何者屬於「借代」（依相關性以局部／特徵代稱），而非「借喻」（依相似性作比方）？",
              options: [
                { label: "A", text: "他表面和善，其實是一頭披著羊皮的「餓狼」" },
                { label: "B", text: "經歷這場人生「暴風雨」後，他變得更加沉著堅強" },
                { label: "C", text: "古人常說「巾幗」不讓「鬚眉」，意指女性的才幹毫不遜於男性" },
                { label: "D", text: "父母總是為孩子撐起遮風擋雨的「避風港」" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "套用「相似性（像）」vs.「相關性（局部特徵）」尺規：",
                  "A 餓狼（像狼）、B 暴風雨（困境像暴風雨）、D 避風港（家像港口）皆為譬喻；唯有 C「巾幗（婦女頭巾飾物）」代女性、「鬚眉（鬍鬚眉毛）」代男性，基於服飾與生理特徵相關性，為標準借代。"
                ],
                conceptBasis: "[超綱延伸] 借喻與借代的本質區分。",
                optionAnalysis: {
                  A: "錯誤：以「餓狼」比喻陰險貪婪之人，屬譬喻（暗喻）。",
                  B: "錯誤：以「暴風雨」借喻人生挫折，屬借喻。",
                  C: "正確：「巾幗」「鬚眉」分別以古代服飾與外貌特徵借代男女，屬借代。",
                  D: "錯誤：以「避風港」借喻溫暖的家庭保護，屬借喻。"
                }
              }
            },
            {
              id: "jh7-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "複合修辭判讀 [超綱延伸]",
              stem: "[超綱延伸] 分析文句：「那場突如其來的誤會，像一把生鏽的鈍刀，狠狠割裂了我們累積十年的友誼。」下列對這句話的複合修辭分析，何者最完整正確？",
              options: [
                { label: "A", text: "僅使用了單一的排比修辭，沒有其他修辭" },
                { label: "B", text: "結合了設問（激問）與映襯，用來反諷友誼的虛假" },
                { label: "C", text: "結合了借代與對偶，以鈍刀借代所有金屬武器" },
                { label: "D", text: "同時結合了「譬喻（明喻：誤會像鈍刀）」與「轉化（形象化：將抽象友誼具象為可被割裂的物體）」" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第一層：「誤會像一把生鏽的鈍刀」具喻體、喻詞「像」、喻依，屬明喻。",
                  "第二層：「割裂了累積十年的友誼」將無形的抽象概念「友誼」化為可被刀割裂的實體，屬轉化（形象化）。"
                ],
                conceptBasis: "[超綱延伸] 複合修辭（明喻＋形象化轉化）拆解。",
                optionAnalysis: {
                  A: "錯誤：全句並無三句並列，非排比。",
                  B: "錯誤：非問句，也無正反映襯對比。",
                  C: "錯誤：此句非借代亦非工整對偶。",
                  D: "正確：完整拆解「明喻」與「形象化轉化」雙重修辭。"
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
          bookLabel: "國中國文",
          track: "部定必修",
          code: "Ch5",
          title: "樂府詩與敘事古文：〈木蘭詩〉與〈賣油翁〉",
          subtitle: "北朝樂府民歌特色、互文頂真與歐陽脩「唯手熟爾」敘事藝術",
          examTags: ["木蘭詩", "北朝樂府", "互文修辭", "頂真", "賣油翁", "歐陽脩", "唯手熟爾", "詳略剪裁"],
          summary:
            "本單元精讀兩篇國中國文最經典的敘事名篇：北朝民歌代表〈木蘭詩〉（學習樂府詩體例、詳略剪裁與互文／頂真／排比修辭）與北宋歐陽脩〈賣油翁〉（掌握「以小見大」的人物對比、神態動作刻畫與「熟能生巧、謙虛戒驕」的寓理技巧）。",
          seniorBridge: {
            title: "銜接高中：唐宋古文運動（歐陽脩）與漢魏樂府傳統",
            desc: "七下認識歐陽脩簡練生動的敘事古文與北朝樂府民歌，九年級將銜接〈醉翁亭記〉，高中部進一步研讀唐宋八大家議論文與〈琵琶行〉等新樂府長篇敘事詩。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "認識樂府詩的起源與北朝民歌特色，掌握〈木蘭詩〉情節脈絡與〈賣油翁〉核心故事。",
              keyPoints: [
                {
                  heading: "樂府詩體例與〈木蘭詩〉情節結構（詳略得宜）",
                  content:
                    "「樂府」原為漢武帝設立掌管音樂、採集民間歌謠的官署，後來將樂府採集、可合樂歌唱的詩歌統稱為「樂府詩」。樂府詩屬廣義古體詩，句數不限、字數自由（可雜言）、可換韻、不要求對仗，語言質樸生動、多敘事。〈木蘭詩〉是「北朝樂府民歌」代表作（與南朝〈孔雀東南飛〉合稱「樂府雙璧」），歌詠花木蘭代父從軍、凱旋辭官歸鄉的傳奇。全詩剪裁極有巧思：對「出征準備、辭親奔赴、凱旋團聚」寫得極為詳盡，卻對長達十年的殘酷征戰僅以「萬里赴戎機……將軍百戰死，壯士十年歸」數句高度濃縮，因為全詩重心在於刻畫木蘭的「孝心、巾幗豪情與不戀功名」，而非血腥戰史。",
                  formula: "樂府特色＝合樂・敘事・不限字句平仄・可換韻；〈木蘭詩〉＝詳寫孝情與歸鄉，略寫十年征戰",
                  svgCaption: "〈木蘭詩〉詳略剪裁與情節推進圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="木蘭詩詳略剪裁與情節推進圖">
  <defs>
    <marker id="jh7-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈木蘭詩〉敘事剪裁：詳寫女兒孝情，略寫沙場血戰</text>
  <rect x="20" y="50" width="104" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="72" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">詳寫（開端）</text>
  <text x="72" y="94" text-anchor="middle" font-size="10" fill="#78350f">停機嘆息</text>
  <text x="72" y="112" text-anchor="middle" font-size="10" fill="#78350f">決意代父・市鞍馬</text>
  <line x1="124" y1="92" x2="144" y2="92" stroke="#b45309" stroke-width="1.5" marker-end="url(#jh7-u5-m1)"/>
  <rect x="148" y="64" width="90" height="56" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="193" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">略寫（十年戰）</text>
  <text x="193" y="106" text-anchor="middle" font-size="10" fill="#475569">僅六句概括</text>
  <line x1="238" y1="92" x2="258" y2="92" stroke="#b45309" stroke-width="1.5" marker-end="url(#jh7-u5-m1)"/>
  <rect x="262" y="50" width="104" height="84" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="314" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">詳寫（辭官歸）</text>
  <text x="314" y="94" text-anchor="middle" font-size="10" fill="#14532d">不用尚書郎</text>
  <text x="314" y="112" text-anchor="middle" font-size="10" fill="#14532d">家人喜迎・復女妝</text>
  <line x1="366" y1="92" x2="384" y2="92" stroke="#b45309" stroke-width="1.5" marker-end="url(#jh7-u5-m1)"/>
  <rect x="388" y="56" width="74" height="72" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="425" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">幽默收尾</text>
  <text x="425" y="102" text-anchor="middle" font-size="10" fill="#4c1d95">雙兔傍地走</text>
  <text x="425" y="118" text-anchor="middle" font-size="10" fill="#4c1d95">安能辨雄雌</text>
  <g class="svg-anno">
    <rect x="20" y="156" width="440" height="82" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">人物立體形象：英雄氣概（代父從軍、百戰歸來）＋兒女柔情（對鏡貼花黃、不慕功名）</text>
    <text x="240" y="200" text-anchor="middle" font-size="11" fill="#0c4a6e">末段以「雄兔腳撲朔，雌兔眼迷離」比喻男女同奔沙場難辨雌雄，讚頌木蘭機智</text>
    <text x="240" y="222" text-anchor="middle" font-size="10" fill="#0284c7">（成語「撲朔迷離」即出自本詩，今引申形容事情錯綜複雜、難以辨清）</text>
  </g>
</svg>`
                },
                {
                  heading: "歐陽脩〈賣油翁〉：以小見大與「唯手熟爾」",
                  content:
                    "〈賣油翁〉選自北宋文學家歐陽脩（號醉翁、六一居士，唐宋古文八大家之一）的筆記《歸田錄》。全文僅一百三十餘字，卻生動刻畫了一場精彩的技藝與心態交鋒：擅長射箭的陳康肅公（陳堯咨）「當世無雙，公亦以此自矜」，一次在家中射箭，賣油翁見他十中八九，僅「睨之，久而不去」「但微頷之」。陳堯咨心生不悅質問，賣油翁淡定回應「無他，但手熟爾」，隨即當場示範將銅錢覆於葫蘆口，以杓酌油「自錢孔入，而錢不濕」，留下「我亦無他，唯手熟爾」的金句，讓傲慢的陳堯咨「笑而遣之」，折服於「熟能生巧、藝無止境」的道理。",
                  formula: "陳堯咨（自矜傲慢 → 忿然質問 → 笑而遣之） vs. 賣油翁（微頷淡定 → 酌油瀝錢 → 唯手熟爾）",
                  svgCaption: "〈賣油翁〉人物對比與情節轉折圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="賣油翁人物對比與情節轉折圖">
  <defs>
    <marker id="jh7-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">歐陽脩〈賣油翁〉雙主角態度與技藝對照</text>
  <rect x="24" y="48" width="202" height="132" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="125" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">陳康肅公（陳堯咨）</text>
  <text x="125" y="94" text-anchor="middle" font-size="11" fill="#7f1d1d">• 身分：善射名臣，當世無雙</text>
  <text x="125" y="114" text-anchor="middle" font-size="11" fill="#7f1d1d">• 初始態度：以此自矜（傲慢）</text>
  <text x="125" y="134" text-anchor="middle" font-size="11" fill="#7f1d1d">• 遇質疑：忿然曰「爾安敢輕吾射」</text>
  <text x="125" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">• 結局：康肅笑而遣之（啞口折服）</text>
  <rect x="254" y="48" width="202" height="132" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="355" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">賣油翁（民間老者）</text>
  <text x="355" y="94" text-anchor="middle" font-size="11" fill="#14532d">• 神態：睨之（斜眼看）、但微頷之</text>
  <text x="355" y="114" text-anchor="middle" font-size="11" fill="#14532d">• 言論：無他，但手熟爾</text>
  <text x="355" y="134" text-anchor="middle" font-size="11" fill="#14532d">• 實證：覆錢於口、酌油瀝孔不濕</text>
  <text x="355" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">• 智慧：以身作則、謙遜不誇</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="44" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">核心主旨：任何精湛技藝皆源自反覆練習（熟能生巧），不可恃才傲物</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">關鍵字詞：「自矜」＝自我誇耀；「睨」＝斜視；「微頷」＝微微點頭；「徐」＝慢慢地</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈賣油翁〉最後寫「康肅笑而遣之」，請問陳堯咨這一「笑」裡包含了什麼複雜的心境？"
            },
            standard: {
              focus: "精熟〈木蘭詩〉四大必考修辭（互文、頂真、排比、借代）與〈賣油翁〉字詞神態精析。",
              keyPoints: [
                {
                  heading: "〈木蘭詩〉必考王牌修辭：「互文見義」與「頂真」",
                  content:
                    "〈木蘭詩〉是國中會考修辭題的超級寶庫，其中最具代表性的是「互文」與「頂真」：(1)互文（互文見義）：上下兩句或前後兩詞意思互相補充、合併解讀，不可呆板分開翻譯。例如「東市買駿馬，西市買鞍韉，南市買轡頭，北市買長鞭」（意為跑遍東南西北各個市集買齊整套裝備，而非東市只賣馬、西市只賣鞍）、「將軍百戰死，壯士十年歸」（將軍與壯士歷經百戰，有人戰死、有人十年後生還）、「開我東閣門，坐我西閣床」；(2)頂真（聯珠）：前一句的結尾字詞作為後一句的開頭，如「軍書十二卷，卷卷有爺名」「歸來見天子，天子坐明堂」，增強民歌節奏與連貫感。",
                  formula: "互文＝東西南北／將軍壯士合併互補解讀｜頂真＝前句尾字接後句首字（卷→卷、天子→天子）",
                  svgCaption: "〈木蘭詩〉互文見義與頂真修辭結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="木蘭詩互文與頂真修辭結構圖">
  <defs>
    <marker id="jh7-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈木蘭詩〉兩大高頻修辭：互文見義 vs. 頂真</text>
  <rect x="22" y="46" width="212" height="140" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="128" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">互文見義（合起來翻譯！）</text>
  <text x="128" y="92" text-anchor="middle" font-size="10" fill="#1e40af">• 東市買駿馬，西市買鞍韉…</text>
  <text x="128" y="110" text-anchor="middle" font-size="10" fill="#1e40af">→ 奔走各市集採辦全套裝備</text>
  <text x="128" y="134" text-anchor="middle" font-size="10" fill="#1e40af">• 將軍百戰死，壯士十年歸</text>
  <text x="128" y="152" text-anchor="middle" font-size="10" fill="#1e40af">→ 眾將士有的戰死、有的生還</text>
  <text x="128" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">切忌字面死譯成「只有將軍死」</text>
  <rect x="246" y="46" width="212" height="140" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="352" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">頂真（尾首緊密相接）</text>
  <text x="352" y="96" text-anchor="middle" font-size="11" fill="#14532d">軍書十二【卷】，【卷】卷有爺名</text>
  <text x="352" y="122" text-anchor="middle" font-size="11" fill="#14532d">歸來見【天子】，【天子】坐明堂</text>
  <text x="352" y="148" text-anchor="middle" font-size="11" fill="#14532d">出門看火伴，火伴皆驚惶</text>
  <text x="352" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">產生蟬聯不絕的民歌節奏感</text>
  <g class="svg-anno">
    <rect x="22" y="200" width="436" height="40" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">數字虛指必考：「軍書十二卷」「策勳十二轉」「壯士十年歸」</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#78350f">皆為「虛數」（極言很多、功勳極高、歷時甚久），非實指剛好 12 卷或 10 年</text>
  </g>
</svg>`
                },
                {
                  heading: "〈賣油翁〉微細動作與文言虛詞精讀",
                  content:
                    "歐陽脩極善於用極省儉的動詞與副詞展現人物神韻：寫賣油翁看陳堯咨射箭，用「釋擔而立，睨之，久而不去」，一個「睨（斜眼看）」字便傳達出老翁胸有成竹、不以為奇的淡然；接著「但微頷之」（只是微微點頭），既肯定射技不錯，又點出「不過如此」的分寸。寫酌油示範時，連用「取、置、覆、酌、瀝」五個精準動詞，節奏從容俐落，最後「康肅笑而遣之」一字不評卻盡顯陳堯咨的自愧與佩服，堪稱古文「白描刻畫」的典範。",
                  formula: "賣油翁五連動詞：取（葫蘆）→ 置（於地）→ 覆（錢於口）→ 酌（油）→ 瀝（入錢孔）",
                  svgCaption: "〈賣油翁〉五連動詞白描與關鍵字詞圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="賣油翁五連動詞白描與關鍵字詞圖">
  <defs>
    <marker id="jh7-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">〈賣油翁〉動作白描鏈：五個精準動詞展現神技</text>
  <rect x="20" y="54" width="76" height="58" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="58" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 取</text>
  <text x="58" y="98" text-anchor="middle" font-size="10" fill="#0c4a6e">取一葫蘆</text>
  <line x1="96" y1="83" x2="112" y2="83" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh7-u5-m4)"/>
  <rect x="116" y="54" width="76" height="58" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="154" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">2. 置</text>
  <text x="154" y="98" text-anchor="middle" font-size="10" fill="#0c4a6e">置於地</text>
  <line x1="192" y1="83" x2="208" y2="83" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh7-u5-m4)"/>
  <rect x="212" y="54" width="76" height="58" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="250" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 覆</text>
  <text x="250" y="98" text-anchor="middle" font-size="10" fill="#14532d">以錢覆口</text>
  <line x1="288" y1="83" x2="304" y2="83" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh7-u5-m4)"/>
  <rect x="308" y="54" width="76" height="58" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="346" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">4. 酌</text>
  <text x="346" y="98" text-anchor="middle" font-size="10" fill="#78350f">以杓酌油</text>
  <line x1="384" y1="83" x2="400" y2="83" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh7-u5-m4)"/>
  <rect x="404" y="54" width="56" height="58" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="432" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">5. 瀝</text>
  <text x="432" y="98" text-anchor="middle" font-size="10" fill="#831843">入錢孔</text>
  <rect x="24" y="130" width="432" height="54" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">高頻詞彙：「而」字兩大用法對照</text>
  <text x="240" y="170" text-anchor="middle" font-size="11" fill="#334155">順接：釋擔「而」立、笑「而」遣之 ｜ 轉折（卻）：久「而」不去、「而」錢不濕</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">「爾」字一字兩義：「爾安敢輕吾射」＝你（代詞）；「唯手熟爾」＝罷了（助詞，同耳）</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#047857">「但」＝只、僅（但微頷之、但手熟爾），文言中「但」極少當「但是」解！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "〈賣油翁〉裡出現了兩次「爾」字（「爾安敢輕吾射」與「唯手熟爾」），請分別說明它們的意思。"
            },
            advanced: {
              focus: "[超綱延伸] 比較「樂府詩 vs. 近體詩」體裁差異，並分析古今寓言敘事中的「說理不說破」留白藝術。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 樂府詩、古體詩與近體詩三大詩體比較",
                  isExtended: true,
                  content:
                    "會考與高中文學史常將「樂府詩」與「近體詩（絕句、律詩）」交叉命題比較。樂府詩本質上屬於「古體詩」系統，但強調「入樂可歌」與民間敘事色彩（如〈木蘭詩〉中有五言、七言、九言交錯的雜言句，且全詩多次換韻）；近體詩（唐代成熟）則「不入樂」（供吟誦為主），嚴格限制四句（絕句）或八句（律詩）、五言或七言、一韻到底且講求平仄粘對。辨識技巧：只要看到一首古詩「超過八句」、「每句字數長短不一」或「中途換韻」，立刻可排除近體詩！",
                  formula: "排除近體詩三鐵律：超過 8 句 ✕｜句式長短雜言 ✕｜中途換韻 ✕ → 屬古體／樂府詩",
                  svgCaption: "樂府詩與近體詩（絕句／律詩）體裁比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樂府詩與近體詩體裁比較圖">
  <defs>
    <linearGradient id="jh7-u5-g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#jh7-u5-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 樂府詩 vs. 近體詩 體裁特徵速判</text>
  <rect x="24" y="46" width="206" height="140" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">樂府詩（如〈木蘭詩〉）</text>
  <text x="127" y="92" text-anchor="middle" font-size="11" fill="#78350f">• 音樂性：原可入樂歌唱</text>
  <text x="127" y="112" text-anchor="middle" font-size="11" fill="#78350f">• 句字數：自由不限、可雜言</text>
  <text x="127" y="132" text-anchor="middle" font-size="11" fill="#78350f">• 押韻：平仄通押、可換韻</text>
  <text x="127" y="152" text-anchor="middle" font-size="11" fill="#78350f">• 風格：重敘事、多民間口語</text>
  <text x="127" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">盛於漢魏六朝（北朝民歌）</text>
  <rect x="250" y="46" width="206" height="140" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">近體詩（絕句・律詩）</text>
  <text x="353" y="92" text-anchor="middle" font-size="11" fill="#1e40af">• 音樂性：不入樂，重格律吟誦</text>
  <text x="353" y="112" text-anchor="middle" font-size="11" fill="#1e40af">• 句字數：限 4 句或 8 句，五／七言</text>
  <text x="353" y="132" text-anchor="middle" font-size="11" fill="#1e40af">• 押韻：一韻到底、通常押平聲</text>
  <text x="353" y="152" text-anchor="middle" font-size="11" fill="#1e40af">• 風格：重抒情寫景、平仄嚴謹</text>
  <text x="353" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">成熟於唐代（盛唐高峰）</text>
  <g class="svg-anno">
    <rect x="24" y="200" width="432" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">秒殺技巧：題目給長詩（＞8 句）或雜言換韻 → 絕對不是近體詩！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">（〈木蘭詩〉既換韻又有雜言長句，為標準北朝樂府民歌）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 敘事古文「以行代論」的說服力與留白收尾",
                  isExtended: true,
                  content:
                    "比較〈賣油翁〉與一般直白說教文，歐陽脩全程未寫一句「人不可驕傲」或「天下沒有不勞而獲的本領」，而是讓賣油翁直接「以行動示範」（酌油入錢孔），用無法反駁的事實擊潰陳堯咨的傲氣；結尾更僅用五字「康肅笑而遣之」戛然而止，把陳堯咨內心的尷尬、自省與佩服全留給讀者自行體會。這種「以行代論、言有盡而意無窮」的寫法，正是唐宋古文以少勝多的精髓。",
                  formula: "高階說理＝少說空泛教條 ＋ 具體實證示範 ＋ 含蓄留白收尾（康肅笑而遣之）",
                  svgCaption: "〈賣油翁〉以行代論與留白收尾結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="賣油翁以行代論與留白收尾結構圖">
  <defs>
    <marker id="jh7-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 歐陽脩古文藝術：以行代論與留白張力</text>
  <rect x="24" y="54" width="128" height="74" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="88" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">衝突爆發</text>
  <text x="88" y="98" text-anchor="middle" font-size="10" fill="#7f1d1d">自矜善射 vs. 微頷</text>
  <text x="88" y="114" text-anchor="middle" font-size="10" fill="#7f1d1d">言語爭辯難服人</text>
  <line x1="152" y1="91" x2="174" y2="91" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jh7-u5-m5)"/>
  <rect x="178" y="54" width="128" height="74" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="242" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">以行代論（實證）</text>
  <text x="242" y="98" text-anchor="middle" font-size="10" fill="#14532d">酌油入錢孔不濕</text>
  <text x="242" y="114" text-anchor="middle" font-size="10" fill="#14532d">勝過千言萬語說教</text>
  <line x1="306" y1="91" x2="328" y2="91" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jh7-u5-m5)"/>
  <rect x="332" y="54" width="124" height="74" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="394" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">留白收尾</text>
  <text x="394" y="98" text-anchor="middle" font-size="10" fill="#4c1d95">康肅笑而遣之</text>
  <text x="394" y="114" text-anchor="middle" font-size="10" fill="#4c1d95">不評一字餘韻無窮</text>
  <g class="svg-anno">
    <rect x="24" y="150" width="432" height="86" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">「笑而遣之」三重解讀層次（會考高階推論常考）</text>
    <text x="240" y="196" text-anchor="middle" font-size="11" fill="#047857">1. 尷尬解嘲（被市井老翁當場上了一課）  2. 敬佩折服（油入錢孔確實神技）</text>
    <text x="240" y="218" text-anchor="middle" font-size="11" fill="#047857">3. 雅量自省（沒有仗勢怒罰老翁，反而微笑送走，展現名臣胸襟）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 為什麼〈賣油翁〉被稱作「以小見大」的典範？它藉著哪一件生活小事，闡明什麼放諸四海皆準的道理？"
            }
          },
          confusions: [
            {
              title: "〈木蘭詩〉常見「借代」與「古今異義詞」排雷",
              compareTable: {
                headers: ["詩句詞語", "本詩正確含義", "常見誤解陷阱"],
                rows: [
                  ["朔氣傳「金柝」", "軍中報更打更的銅鍋（借代軍旅戒備）", "誤解為黃金打造的樂器"],
                  ["「可汗」大點兵", "古代北方游牧民族君主（借指皇帝）", "誤解為流汗或將軍姓氏"],
                  ["出門看「火伴」", "同軍帳起灶煮飯的同袍（今作「夥伴」）", "誤解為負責點火的人"],
                  ["「但」聞黃河流水鳴濺濺", "只、僅（副詞）", "誤解為轉折連詞「但是」"]
                ]
              },
              trapAlert: "常考陷阱：文言與古詩中的「但」（如「但聞」「但微頷之」「但手熟爾」）高達九成以上解作「只、僅」，千萬不要順手翻譯成白話的「但是」！"
            },
            {
              title: "〈賣油翁〉關鍵單字「釋、睨、頷、徐、遣」辨析",
              compareTable: {
                headers: ["原文詞語", "正確釋義", "語境作用"],
                rows: [
                  ["「釋」擔而立", "放下（放下油擔）", "表現老翁駐足圍觀的悠閒姿態"],
                  ["「睨」之，久而不去", "斜著眼睛看（音 ㄋㄧˋ）", "傳神刻畫不以為奇、略帶從容審視之態"],
                  ["但微「頷」之", "點頭（音 ㄏㄢˋ）", "表示略加讚許卻未達驚艷"],
                  ["笑而「遣」之", "打發、送走", "表現陳堯咨折服釋懷，不失風度地結束對話"]
                ]
              },
              trapAlert: "注意「睨」（ㄋㄧˋ）與「頷」（ㄏㄢˋ）的字形與讀音，常與「睥睨群雄」「頷首稱是」等成語跨題連動測驗。"
            }
          ],
          questions: [
            {
              id: "jh7-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "樂府詩常識",
              stem: "關於〈木蘭詩〉與樂府詩的文學常識，下列敘述何者正確？",
              options: [
                { label: "A", text: "〈木蘭詩〉屬於唐代七言律詩，嚴格遵守平仄粘對且不可換韻" },
                { label: "B", text: "〈木蘭詩〉為北朝樂府民歌代表作，原可合樂歌唱，句式長短自由且可換韻" },
                { label: "C", text: "樂府詩專指漢代以後完全不能配樂、只供文人默讀的抒情短詩" },
                { label: "D", text: "〈木蘭詩〉的作者為北宋文學家歐陽脩，收錄於《歸田錄》" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "確認〈木蘭詩〉定位：北朝民間樂府敘事詩，作者佚名，與〈孔雀東南飛〉合稱樂府雙璧，特色為可合樂、句式自由、可換韻。"
                ],
                conceptBasis: "樂府詩體例與〈木蘭詩〉文學定位。",
                optionAnalysis: {
                  A: "錯誤：〈木蘭詩〉非唐代近體律詩，句數遠超八句且有雜言換韻。",
                  B: "正確：準確說明〈木蘭詩〉屬北朝樂府民歌與體例特徵。",
                  C: "錯誤：樂府詩正是起源於採集可合樂歌唱之民間歌謠。",
                  D: "錯誤：歐陽脩《歸田錄》為〈賣油翁〉出處，〈木蘭詩〉為北朝民歌佚名之作。"
                }
              }
            },
            {
              id: "jh7-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "賣油翁字詞辨析",
              passage: {
                title: "歐陽脩〈賣油翁〉（前段節錄）",
                meta: "公版古文｜北宋筆記散文",
                blocks: [
                  {
                    label: "選文",
                    body: "陳康肅公善射，當世無雙，公亦以此自矜。嘗射於家圃，有賣油翁釋擔而立，睨之，久而不去。見其發矢十中八九，但微頷之。"
                  }
                ]
              },
              stem: "下列〈賣油翁〉文句中，「」內字詞的解釋，何者「錯誤」？",
              options: [
                { label: "A", text: "公亦以此自「矜」：誇耀、自滿" },
                { label: "B", text: "「釋」擔而立：放下" },
                { label: "C", text: "「但」微頷之：但是、可是" },
                { label: "D", text: "「徐」以杓酌油瀝之：慢慢地" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢核文言高頻字「但」：在「但微頷之」「但手熟爾」中皆作副詞「只、僅」解，而非現代轉折連詞「但是」。"
                ],
                conceptBasis: "〈賣油翁〉核心實詞與副詞「但」釋義。",
                optionAnalysis: {
                  A: "正確：「自矜」即自我誇耀、自恃才能。",
                  B: "正確：「釋擔」即放下肩上油擔。",
                  C: "錯誤（本題正解）：「但」在此意為「只、僅」，「但微頷之」即只是微微點頭。",
                  D: "正確：「徐」為慢慢地、從容不迫之意。"
                }
              }
            },
            {
              id: "jh7-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "互文修辭判讀",
              passage: {
                title: "〈木蘭詩〉（節錄）",
                meta: "公版古詩｜北朝樂府民歌",
                blocks: [
                  {
                    label: "原詩",
                    body: "東市買駿馬，西市買鞍韉，南市買轡頭，北市買長鞭。……萬里赴戎機，關山度若飛。朔氣傳金柝，寒光照鐵衣。將軍百戰死，壯士十年歸。"
                  }
                ]
              },
              stem: "細讀〈木蘭詩〉節錄，「將軍百戰死，壯士十年歸」兩句運用了「互文見義」修辭，其最準確的語譯應為下列何者？",
              options: [
                { label: "A", text: "軍中所有高階將軍都在百戰中全數陣亡，只有底層士兵在十年後活著回來" },
                { label: "B", text: "將軍負責打一百場仗，壯士負責守城十年，兩人分工合作" },
                { label: "C", text: "將軍和壯士經歷了無數次激烈戰役，其中許多人英勇戰死，部分倖存者在多年征戰後凱旋歸來" },
                { label: "D", text: "這場戰爭精準持續了一百天與十年，雙方互有勝負" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "運用互文見義原則：「將軍」與「壯士」合指參戰的眾將士；「百戰」與「十年」皆為虛數，極言戰事頻仍、歷時長久。",
                  "合併解讀：將士們歷經多年百戰，有的戰死沙場，有的凱旋生還。"
                ],
                conceptBasis: "〈木蘭詩〉互文見義與數字虛指精準語譯。",
                optionAnalysis: {
                  A: "錯誤：望文生義、呆板拆開翻譯，違背互文見義原則。",
                  B: "錯誤：曲解原意，文中並無將軍與壯士分工之說。",
                  C: "正確：完整體現互文見義與「百戰、十年」的虛數意涵。",
                  D: "錯誤：「百、十」均為虛數，非精準實數。"
                }
              }
            },
            {
              id: "jh7-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "詳略剪裁分析",
              passage: {
                title: "〈木蘭詩〉（節錄）",
                meta: "公版古詩｜北朝樂府民歌",
                blocks: [
                  {
                    label: "原詩",
                    body: "策勳十二轉，賞賜百千強。可汗問所欲，「木蘭不用尚書郎，願借明駝千里足，送兒還故鄉。」爺孃聞女來，出郭相扶將。阿姊聞妹來，當戶理紅妝。小弟聞姊來，磨刀霍霍向豬羊。"
                  }
                ]
              },
              stem: "〈木蘭詩〉對木蘭十餘年的戰場征戰僅用寥寥數句帶過，卻花費大量篇幅細寫買馬準備、辭官還鄉與家人相迎的熱鬧場景。作者如此剪裁詳略最主要的目的為何？",
              options: [
                { label: "A", text: "因為作者根本沒有上過戰場，完全不會描寫任何軍事兵器" },
                { label: "B", text: "因為古代戰場上其實沒有發生任何戰鬥，木蘭只是去北方旅遊" },
                { label: "C", text: "為了刻意湊足唐代律詩規定的字數限制" },
                { label: "D", text: "因為本詩歌頌的核心在於木蘭的「孝心、巾幗柔情與不慕榮利」，而非血腥殘酷的戰爭過程" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視詳略與主旨的關係：詳寫家庭與還鄉，突顯木蘭代父從軍出於孝心、立功後不戀高官只盼歸家團聚的高潔品格。"
                ],
                conceptBasis: "敘事詩「詳略剪裁服務於中心主旨」原則。",
                optionAnalysis: {
                  A: "錯誤：詩中「朔氣傳金柝，寒光照鐵衣」筆力極為雄健，非不會寫戰場。",
                  B: "錯誤：「將軍百戰死」明言戰事慘烈。",
                  C: "錯誤：〈木蘭詩〉為北朝樂府詩，並無律詩字數限制。",
                  D: "正確：詳略取捨精準扣緊「孝道、柔情與淡泊功名」的歌頌主軸。"
                }
              }
            },
            {
              id: "jh7-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "賣油翁情節與主旨",
              passage: {
                title: "歐陽脩〈賣油翁〉（節錄）",
                meta: "公版古文｜北宋筆記散文",
                blocks: [
                  {
                    label: "選文",
                    body: "康肅忿然曰：「爾安敢輕吾射！」翁曰：「以我酌油知之。」乃取一葫蘆置於地，以錢覆其口，徐以杓酌油瀝之，自錢孔入，而錢不濕。因曰：「我亦無他，唯手熟爾。」康肅笑而遣之。"
                  }
                ]
              },
              stem: "細讀〈賣油翁〉節錄，賣油翁說「以我酌油知之」並當場示範酌油過錢孔，他真正想向陳堯咨傳達的道理為何？",
              options: [
                { label: "A", text: "賣油這門手藝比射箭更尊貴，陳堯咨應該改行去賣油" },
                { label: "B", text: "高超的技藝無論雅俗，本質上都源於長期反覆練習而成的熟能生巧，實無須以此自負傲人" },
                { label: "C", text: "陳堯咨的射箭技術其實非常差勁，連市井小民都能輕鬆勝過他" },
                { label: "D", text: "只要換一支更精巧的勺子和葫蘆，任何人第一次倒油都能不弄濕銅錢" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "對應賣油翁金句「無他，但手熟爾」「我亦無他，唯手熟爾」，可見他並非否定陳堯咨善射，而是點破「技藝精湛源於熟練」，藉此勸戒自矜傲慢。"
                ],
                conceptBasis: "〈賣油翁〉中心思想與謙虛戒驕寓意。",
                optionAnalysis: {
                  A: "錯誤：老翁旨在以自身手藝類比射箭，並非貶低射箭或要對方改行。",
                  B: "正確：精準點出「熟能生巧」與「戒除自滿傲慢」雙層主旨。",
                  C: "錯誤：前文老翁「微頷之」已肯定其十中八九的水準，非譏諷箭術差勁。",
                  D: "錯誤：關鍵在長年練習的「手熟」，而非工具特殊。"
                }
              }
            },
            {
              id: "jh7-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "虛詞「而」與「爾」辨析",
              stem: "在〈賣油翁〉中，「而」字有時表順接（接著、並且），有時表轉折（卻、但是）。下列哪一句的「而」字表「轉折」語氣？",
              options: [
                { label: "A", text: "自錢孔入，「而」錢不濕" },
                { label: "B", text: "康肅笑「而」遣之" },
                { label: "C", text: "釋擔「而」立" },
                { label: "D", text: "學「而」時習之" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "帶入「卻」字測試語意：油從細小錢孔倒入，常理容易沾濕銅錢，「卻」一滴都沒弄濕銅錢，語氣強烈轉折！",
                  "B、C、D 皆表動作先後承接或修飾狀態（笑著送走、放下擔子站著、學了並且溫習）。"
                ],
                conceptBasis: "文言虛詞「而」字順接與轉折語氣辨析。",
                optionAnalysis: {
                  A: "正確：表轉折「卻」，凸顯倒油穿孔竟未沾濕銅錢的驚人功力。",
                  B: "錯誤：表修飾狀態，意為笑著打發他走。",
                  C: "錯誤：表承接／修飾，意為放下油擔站在旁邊。",
                  D: "錯誤：表遞進承接「並且」，意為學習並且按時溫習。"
                }
              }
            },
            {
              id: "jh7-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "詩體綜合比較 [超綱延伸]",
              stem: "[超綱延伸] 若同時比較〈木蘭詩〉與王之渙〈登鸛雀樓〉的體裁特徵，下列敘述何者最精準？",
              options: [
                { label: "A", text: "兩者皆屬於唐代成熟定型的近體詩，皆嚴格遵守一韻到底與平仄粘對" },
                { label: "B", text: "〈登鸛雀樓〉篇幅較長且可自由換韻；〈木蘭詩〉字數固定且全首對仗" },
                { label: "C", text: "〈木蘭詩〉為北朝樂府敘事長詩，句式有五言、七言與雜言交錯且多次換韻；〈登鸛雀樓〉為五言絕句，限四句二十字且一韻到底" },
                { label: "D", text: "兩首詩皆不押韻，屬於現代自由新詩的前身" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "核對兩者體裁：〈木蘭詩〉＝北朝樂府詩（雜言、長篇敘事、多次換韻）；〈登鸛雀樓〉＝盛唐五言絕句（4 句 20 字、一韻到底、全首對仗）。"
                ],
                conceptBasis: "[超綱延伸] 樂府詩與近體絕句體裁跨單元綜合比較。",
                optionAnalysis: {
                  A: "錯誤：〈木蘭詩〉為北朝樂府詩，非唐代近體詩，且全詩多次換韻。",
                  B: "錯誤：兩者特徵完全寫反。",
                  C: "正確：精準對照樂府敘事長詩與五言絕句的篇幅、句式與押韻差異。",
                  D: "錯誤：兩首詩皆有明確押韻，非無韻自由詩。"
                }
              }
            },
            {
              id: "jh7-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "敘事留白與人物心理 [超綱延伸]",
              stem: "[超綱延伸] 〈賣油翁〉結尾寫「康肅笑而遣之」，全文至此戛然而止，歐陽脩不再多加一句評論。關於此「留白收尾」與「笑」字的深層意涵，下列詮釋何者「最不合理」？",
              options: [
                { label: "A", text: "陳堯咨被賣油翁當場以實技點醒，笑中帶著幾分自嘲與尷尬" },
                { label: "B", text: "陳堯咨真心佩服賣油翁「唯手熟爾」的功力與見解，豁然領悟不應再自矜" },
                { label: "C", text: "陳堯咨並未仗著官威懲罰老翁，反而微笑相送，側面展現他知錯能改的雅量" },
                { label: "D", text: "陳堯咨覺得賣油翁把油倒進銅錢裡非常滑稽可笑，因而放聲嘲笑老翁不自量力" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "對照全文張力：老翁展現「自錢孔入，而錢不濕」的絕活，陳堯咨先前忿怒質問此刻已無話可說，這一「笑」是佩服、尷尬與釋懷，絕非嘲笑老翁不自量力。"
                ],
                conceptBasis: "[超綱延伸] 古文留白結尾與人物多層次心理推論。",
                optionAnalysis: {
                  A: "合理：原先氣勢凌人卻被老翁輕描淡寫折服，笑中確有解嘲之意。",
                  B: "合理：親眼見識神技，由衷折服於「熟能生巧」之理。",
                  C: "合理：未動怒責罰反而微笑遣之，體現名臣大度與雅量。",
                  D: "最不合理（本題正解）：老翁技驚四座、言之有理，陳堯咨絕非譏諷嘲笑老翁。"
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
          bookLabel: "國中國文",
          track: "部定必修",
          code: "Ch6",
          title: "應用文入門與白話素養長文推論",
          subtitle: "書信格式、稱謂敬謙詞、便條啟事、標點符號與長文推論法",
          examTags: ["書信格式", "提稱語與結尾敬詞", "稱謂敬謙詞", "便條與啟事", "標點符號", "素養長文推論"],
          summary:
            "本單元聚焦國中會考必考的「生活應用文」與「白話長文推論力」：系統梳理書信結構（稱謂、提稱語、啟事敬詞、結尾問候語與署名敬詞）、便條與啟事寫作要點、高頻誤用標點符號（分號、冒號、破折號、刪節號），並訓練跨段落抓主旨、排除過度推論的會考實戰策略。",
          seniorBridge: {
            title: "銜接高中：公文、題辭柬帖與學測跨領域長篇思辨",
            desc: "七下奠定書信稱謂、標點與段落推論基礎後，八年級將拓展對聯與題辭，高中部則進階至非連續文本整合與國寫理性知性題。",
            href: "../../chinese/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握書信基本格式、對象對應之「提稱語」與「問候語」，以及便條／啟事的必備要件。",
              keyPoints: [
                {
                  heading: "標準書信結構與四大對象「提稱語／問候語」速查",
                  content:
                    "中文書信最重「對象分際」，不同收信人必須搭配專屬的「提稱語」（接在稱謂後，請對方閱讀信件的敬語）與「結尾問候語（祝頌語）」：(1)父母／祖父母：提稱語用「膝下、膝前」，問候語用「敬請　福安／金安」；(2)師長：提稱語用「函丈、壇席、道鑒」，問候語用「敬請　教安／道安／誨安」；(3)平輩親友：提稱語用「足下、大鑒、惠鑒、台鑒」，問候語用「順頌　時綏／撰安／大安」；(4)晚輩學生：提稱語用「青覽、如晤、知悉」，問候語用「順問　近好／學安」。",
                  formula: "父母（膝下・福安）｜師長（函丈・教安）｜平輩（足下／惠鑒・時綏）｜晚輩（青覽／如晤・近好）",
                  svgCaption: "中文書信完整格式與四大對象用語對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中文書信格式與四大對象用語對照圖">
  <defs>
    <linearGradient id="jh7-u6-g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#f1f5f9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#jh7-u6-g1)" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">書信四大對象：提稱語與結尾問候語對應表</text>
  <rect x="20" y="44" width="104" height="142" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="72" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">父母祖輩</text>
  <text x="72" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">提稱語</text>
  <text x="72" y="106" text-anchor="middle" font-size="11" fill="#7f1d1d">膝下・膝前</text>
  <text x="72" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">問候語</text>
  <text x="72" y="152" text-anchor="middle" font-size="11" fill="#7f1d1d">福安・金安</text>
  <text x="72" y="174" text-anchor="middle" font-size="10" fill="#b91c1c">署名：叩上</text>
  <rect x="132" y="44" width="104" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="184" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">師長尊長</text>
  <text x="184" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">提稱語</text>
  <text x="184" y="106" text-anchor="middle" font-size="11" fill="#78350f">函丈・壇席</text>
  <text x="184" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">問候語</text>
  <text x="184" y="152" text-anchor="middle" font-size="11" fill="#78350f">教安・道安</text>
  <text x="184" y="174" text-anchor="middle" font-size="10" fill="#b45309">署名：敬上</text>
  <rect x="244" y="44" width="104" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="296" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">平輩親友</text>
  <text x="296" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">提稱語</text>
  <text x="296" y="106" text-anchor="middle" font-size="11" fill="#0c4a6e">足下・惠鑒</text>
  <text x="296" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">問候語</text>
  <text x="296" y="152" text-anchor="middle" font-size="11" fill="#0c4a6e">時綏・大安</text>
  <text x="296" y="174" text-anchor="middle" font-size="10" fill="#0284c7">署名：敬啟</text>
  <rect x="356" y="44" width="104" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="408" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">晚輩學生</text>
  <text x="408" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">提稱語</text>
  <text x="408" y="106" text-anchor="middle" font-size="11" fill="#14532d">青覽・如晤</text>
  <text x="408" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">問候語</text>
  <text x="408" y="152" text-anchor="middle" font-size="11" fill="#14532d">近好・學安</text>
  <text x="408" y="174" text-anchor="middle" font-size="10" fill="#15803d">署名：手諭／字</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="40" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">信封大忌：信封中路絕不可寫「敬啟」！應依收信人寫「道啟、大啟、台啟」</text>
    <text x="240" y="234" text-anchor="middle" font-size="10" fill="#4c1d95">（信封上的「啟」字是指「請收信人拆閱」，寫「敬啟」等於命令對方恭敬拆信！）</text>
  </g>
</svg>`
                },
                {
                  heading: "便條、啟事與常見稱謂「敬詞／謙詞」規範",
                  content:
                    "日常簡短應用文包含「便條」與「啟事」：(1)便條用於臨時留言、請假或交代事項，必備四要素為「稱謂、正文（簡明扼要）、署名、時間（月日時分）」，不需繁複提稱語與問候語；(2)啟事（如尋物啟事、徵才啟事、搬遷啟事）是公開向大眾聲明某事，必寫「啟事」（陳述事情），切勿誤寫為「啟示」（啟發教示）。稱謂禮儀上，稱呼他人親屬用敬詞「令」（令尊＝對方父親、令堂＝對方母親、令郎／令嬡＝對方子女）；謙稱自己長輩用「家」（家父、家母、家兄），謙稱自己晚輩用「舍」（舍弟、舍妹、舍姪）。",
                  formula: "稱人用「令」（令尊・令堂）｜謙稱己方長輩用「家」（家父・家兄）｜謙稱己方晚輩用「舍」（舍弟・舍妹）",
                  svgCaption: "家、舍、令稱謂禮儀與便條啟事要素圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="稱謂敬謙詞與便條啟事要素圖">
  <defs>
    <marker id="jh7-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">稱謂敬謙詞（家・舍・令）與便條／啟事速記</text>
  <rect x="20" y="44" width="140" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="90" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">「家」己方長輩</text>
  <text x="90" y="90" text-anchor="middle" font-size="11" fill="#78350f">家父、家嚴（父親）</text>
  <text x="90" y="110" text-anchor="middle" font-size="11" fill="#78350f">家母、家慈（母親）</text>
  <text x="90" y="130" text-anchor="middle" font-size="11" fill="#78350f">家兄、家姊（兄姊）</text>
  <text x="90" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">限比自己年長者</text>
  <rect x="170" y="44" width="140" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">「舍」己方晚輩</text>
  <text x="240" y="90" text-anchor="middle" font-size="11" fill="#14532d">舍弟、舍妹（弟妹）</text>
  <text x="240" y="110" text-anchor="middle" font-size="11" fill="#14532d">舍姪（姪子）</text>
  <text x="240" y="130" text-anchor="middle" font-size="11" fill="#14532d">（已故長輩改稱「先」）</text>
  <text x="240" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">限比自己年幼者</text>
  <rect x="320" y="44" width="140" height="122" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="390" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">「令」對方親屬</text>
  <text x="390" y="90" text-anchor="middle" font-size="11" fill="#1e40af">令尊、令堂（父母）</text>
  <text x="390" y="110" text-anchor="middle" font-size="11" fill="#1e40af">令兄、令弟（兄弟）</text>
  <text x="390" y="130" text-anchor="middle" font-size="11" fill="#1e40af">令郎、令嬡（子女）</text>
  <text x="390" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">不論長幼皆可用令</text>
  <g class="svg-anno">
    <rect x="20" y="182" width="440" height="58" rx="6" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">兩大必考錯字陷阱：「尋物啟事」（✓）不可寫成「尋物啟示」（✕）！</text>
    <text x="240" y="222" text-anchor="middle" font-size="10" fill="#881337">稱呼自己子女用「小兒、小犬、小女」，切勿說成「舍兒」或「令郎」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "寄信給國中班導師時，信封中央收信人姓名下方應該寫「陳大明老師 敬啟」還是「陳大明老師 道啟」？為什麼？"
            },
            standard: {
              focus: "精辨會考常考標點符號（頓號、逗號、分號、冒號、破折號、刪節號）與白話長文推論解題步驟。",
              keyPoints: [
                {
                  heading: "六大高頻標點符號精準用法與誤用排雷",
                  content:
                    "會考極重視標點符號的語意功能：(1)頓號（、）：用於並列詞語之間，但「約數」中間絕不可加頓號（如「三五天」「七八歲」不可寫「三、五天」）；(2)分號（；）：用於「結構平行、意義並列或對比」的兩個分句之間，停頓介於逗號與句號之間；(3)冒號（：）：用於總起下文（列舉、解釋、引語）或總結上文；(4)破折號（──）：佔兩格，表語意轉折、補充說明或聲音延續；(5)刪節號（……）：佔兩格共六點，表列舉未盡或語氣斷續，用了刪節號後面「不可」再加「等、等等」。",
                  formula: "約數無頓號（七八歲）｜分號隔並列對比句｜刪節號（六點）不與「等」連用",
                  svgCaption: "六大高頻標點符號功能與雷區速查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="六大高頻標點符號功能與雷區速查圖">
  <defs>
    <linearGradient id="jh7-u6-g2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考必考標點符號精準分工與避坑指南</text>
  <rect x="20" y="44" width="212" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">頓號（、）：並列詞語短停</text>
  <text x="126" y="80" text-anchor="middle" font-size="10" fill="#0c4a6e">雷區：約數「三五好友」不加頓號</text>
  <rect x="248" y="44" width="212" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">分號（；）：並列／對比分句</text>
  <text x="354" y="80" text-anchor="middle" font-size="10" fill="#14532d">例：春有百花；秋有明月</text>
  <rect x="20" y="96" width="212" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">冒號（：）：總提下文或引語</text>
  <text x="126" y="132" text-anchor="middle" font-size="10" fill="#78350f">提示解釋、列舉或人物對話</text>
  <rect x="248" y="96" width="212" height="44" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="354" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">破折號（──）：佔兩格</text>
  <text x="354" y="132" text-anchor="middle" font-size="10" fill="#4c1d95">語意轉折、補充說明、聲音拉長</text>
  <rect x="20" y="148" width="212" height="44" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="126" y="167" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">刪節號（……）：六點佔兩格</text>
  <text x="126" y="184" text-anchor="middle" font-size="10" fill="#831843">雷區：不可再接「等、等等」</text>
  <rect x="248" y="148" width="212" height="44" rx="6" fill="#f1f5f9" stroke="#64748b"/>
  <text x="354" y="167" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">書名號（《》〈〉）</text>
  <text x="354" y="184" text-anchor="middle" font-size="10" fill="#475569">書刊用《》，篇名文章用〈〉</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">實戰區別：問號（？）須看是否為疑問句，如「我不知道他為何沒來。」是陳述句，用句號！</text>
  </g>
</svg>`
                },
                {
                  heading: "會考白話素養長文「三步精準推論法」",
                  content:
                    "面對 400～700 字的會考長文閱讀題，最忌憑第一印象腦補。穩定拿高分的三步驟：(1)抓結構樞紐：優先標記各段首尾句與轉折詞（「然而、但是、其實、反觀」），因為作者真正的觀點往往藏在轉折詞之後；(2)鎖定題幹回文定位：把選項關鍵詞帶回原文精準比對主語、範圍與因果關係；(3)剔除四大干擾選項：包含「以偏概全（將部分說成全部）」、「無中生有（原文未提及）」、「張冠李戴（混淆甲乙對象）」與「因果倒置（把結果說成原因）」。",
                  formula: "長文三步：1.圈轉折與段旨 → 2.回文精準定位 → 3.排除「以偏概全・無中生有・張冠李戴・因果倒置」",
                  svgCaption: "會考素養長文三步解題與四大干擾選項排雷圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="素養長文三步解題與排雷圖">
  <defs>
    <marker id="jh7-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">會考白話長文閱讀：三步精準推論與排雷</text>
  <rect x="22" y="46" width="132" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">步驟一：抓樞紐</text>
  <text x="88" y="90" text-anchor="middle" font-size="10" fill="#0c4a6e">圈段首尾與轉折詞</text>
  <line x1="154" y1="77" x2="172" y2="77" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh7-u6-m2)"/>
  <rect x="176" y="46" width="128" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">步驟二：回文對</text>
  <text x="240" y="90" text-anchor="middle" font-size="10" fill="#14532d">核對主詞範圍與因果</text>
  <line x1="304" y1="77" x2="322" y2="77" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jh7-u6-m2)"/>
  <rect x="326" y="46" width="132" height="62" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">步驟三：刪陷阱</text>
  <text x="392" y="90" text-anchor="middle" font-size="10" fill="#78350f">剔除四大常見干擾</text>
  <rect x="22" y="124" width="212" height="58" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="128" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">陷阱 1：以偏概全／過度推論</text>
  <text x="128" y="166" text-anchor="middle" font-size="10" fill="#7f1d1d">將「部分／可能」偷換成「全部／必然」</text>
  <rect x="246" y="124" width="212" height="58" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="352" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">陷阱 2：張冠李戴／因果倒置</text>
  <text x="352" y="166" text-anchor="middle" font-size="10" fill="#7f1d1d">把甲的特徵硬套在乙身上，或顛倒因果</text>
  <g class="svg-anno">
    <rect x="22" y="198" width="436" height="42" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">會考鐵律：選項就算符合現實生活常識，只要「原文沒根據」，就不能選！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#4c1d95">緊盯程度副詞：「一定、完全、唯一、絕不」往往是過度武斷的錯誤訊號</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「老師問我明天為什麼要請假？」這句話句尾該用問號（？）還是句號（。）？為什麼？"
            },
            advanced: {
              focus: "[超綱延伸] 掌握雙文本比較推論（立場互補 vs. 觀點對立）與非連續文本跨欄位交叉檢核。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 雙文本對讀策略：找交集、辨分歧、判關係",
                  isExtended: true,
                  content:
                    "最新會考與高中學測極為盛行「甲、乙雙文本」題組，常把一篇故事／古文與一篇現代評論或數據報導並列。閱讀雙文本時切忌分開亂看，必須快速畫出「二維對照表」：(1)先找兩文「共同議題（交集）」；(2)再比較兩文「立場與視角」：究竟是「互補印證（古今呼應、理論配實例）」，還是「觀點對立（正反辯論）」，或是「層次延伸（甲談現象、乙談解方）」？抓準關係後，跨文本整合題便能迎刃而解。",
                  formula: "雙文本三關係：互補印證（同向加乘）｜正反對立（立場交鋒）｜現象→解方（層次延伸）",
                  svgCaption: "甲乙雙文本三種核心邏輯關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲乙雙文本三種邏輯關係圖">
  <defs>
    <marker id="jh7-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 會考甲乙雙文本三大關係判別</text>
  <rect x="20" y="48" width="136" height="134" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1. 互補印證型</text>
  <text x="88" y="96" text-anchor="middle" font-size="10" fill="#14532d">甲文：提出核心觀念</text>
  <text x="88" y="116" text-anchor="middle" font-size="10" fill="#14532d">乙文：歷史或生活實例</text>
  <text x="88" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">立場一致・彼此加乘</text>
  <rect x="172" y="48" width="136" height="134" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. 觀點對立型</text>
  <text x="240" y="96" text-anchor="middle" font-size="10" fill="#7f1d1d">甲文：強調正面效益</text>
  <text x="240" y="116" text-anchor="middle" font-size="10" fill="#7f1d1d">乙文：警示隱憂代價</text>
  <text x="240" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">正反交鋒・多元思辨</text>
  <rect x="324" y="48" width="136" height="134" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">3. 延伸遞進型</text>
  <text x="392" y="96" text-anchor="middle" font-size="10" fill="#0c4a6e">甲文：描述問題現況</text>
  <text x="392" y="116" text-anchor="middle" font-size="10" fill="#0c4a6e">乙文：剖析成因與解方</text>
  <text x="392" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">由淺入深・縱向延伸</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="42" rx="6" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">解題口訣：先問「兩文都提到什麼？」，再問「哪裡看法不同或互補？」</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#78350f">切忌把「只出現在甲文」的論點誤判為「甲乙兩文共同主張」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 生活應用與非連續文本的「條件限制」交叉檢核",
                  isExtended: true,
                  content:
                    "會考生活素養題常呈現「活動海報、圖書館借閱規則、車票優惠公告」等非連續文本。答題最容易失分處在於忽略「附註小字（例外條款）」——例如「平日限定（國定假日除外）」、「須於活動前三天報名」、「每人限領一次且不得與其他優惠併用」。檢核情境題人物（如小明、小華）是否符合資格時，務必將「時間、年齡身分、金額門檻、例外排除」四項條件逐一打勾核對。",
                  formula: "非連續文本四項必檢：1.時間期限 → 2.身分資格 → 3.門檻上限 → 4.小字例外條款",
                  svgCaption: "非連續文本四維條件交叉檢核圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非連續文本四維條件交叉檢核圖">
  <defs>
    <marker id="jh7-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 非連續文本（公告／規則）四維檢核網</text>
  <rect x="24" y="48" width="206" height="60" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">1. 時間與截止期限</text>
  <text x="127" y="92" text-anchor="middle" font-size="10" fill="#0c4a6e">平日／假日、報名截止日、有效期間</text>
  <rect x="250" y="48" width="206" height="60" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 身分與年齡資格</text>
  <text x="353" y="92" text-anchor="middle" font-size="10" fill="#14532d">在學學生、設籍市民、是否須攜帶證件</text>
  <rect x="24" y="122" width="206" height="60" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="127" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 數量與金額門檻</text>
  <text x="127" y="166" text-anchor="middle" font-size="10" fill="#78350f">滿額折抵、名額上限、每人限借冊數</text>
  <rect x="250" y="122" width="206" height="60" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="353" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">4. 例外與排除小字（大陷阱）</text>
  <text x="353" y="166" text-anchor="middle" font-size="10" fill="#7f1d1d">「特價品除外」「不得併用」「逾時視同放棄」</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">高分訣竅：看公告圖表時，先從最底下的「※ 注意事項」開始讀！</text>
    <text x="240" y="232" text-anchor="middle" font-size="10" fill="#047857">會考情境題幾乎必在「※ 附註條款」埋設關鍵篩選條件</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 閱讀「優惠公告」或「館舍規則」等非連續文本時，為什麼建議特別留意最底部的「※ 注意事項」？"
            }
          },
          confusions: [
            {
              title: "書信「信封啟封詞」與「信內署名敬詞」大不同",
              compareTable: {
                headers: ["位置", "正確用法與意義", "超高頻錯誤陷阱"],
                rows: [
                  ["信封中路（收信人名下）", "師長用「道啟」、平輩用「大啟／台啟」、晚輩用「收啟」", "✕ 絕不可寫「敬啟」（等於叫對方恭敬拆開你的信）"],
                  ["信內開頭稱謂後（提稱語）", "父母用「膝下」、師長用「函丈」、平輩用「足下／惠鑒」", "✕ 不可對師長用「膝下」或對平輩用「函丈」"],
                  ["信末署名下（末啟詞）", "對長輩用「敬上／叩上」、對平輩用「敬啟／謹啟」", "信內末署可用「敬啟」（意為恭敬陳述），與信封不同"]
                ]
              },
              trapAlert: "終極記憶法：信封上的「啟」＝拆開（收信人拆），所以不能「敬啟」；信內的「敬啟」＝恭敬陳述（寄信人寫），故可用於平輩信末。"
            },
            {
              title: "容易誤判的標點符號：「間接問句」與「約數頓號」",
              compareTable: {
                headers: ["句型類型", "正確標點示範", "常見錯誤寫法"],
                rows: [
                  ["間接問句（表陳述）", "「我不知道明天會不會下雨。」（句號）", "✕ 「我不知道明天會不會下雨？」"],
                  ["選擇問句（多選一）", "「你明天要搭火車，還是搭客運呢？」（僅句尾問號）", "✕ 「你明天要搭火車？還是搭客運呢？」"],
                  ["概略約數", "「這棵樹大約有七八公尺高。」（不加頓號）", "✕ 「這棵樹大約有七、八公尺高。」"]
                ]
              },
              trapAlert: "判斷是否用問號，要看「整句話是不是在發問」；像「請問一下」若後面是完整問句用問號，但「老師問我們為什麼遲到。」是轉述事實，結尾應用句號！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "書信格式與稱謂",
              stem: "七年級的小宇想寫一封信給小學六年級的班導師王老師，感謝老師當年的教導。下列信件用語的搭配，何者「完全符合禮儀規範」？",
              options: [
                { label: "A", text: "信內提稱語用「函丈」，結尾問候語用「敬請　教安」，信封中路寫「王大明老師 道啟」" },
                { label: "B", text: "信內提稱語用「膝下」，結尾問候語用「敬請　福安」，信封中路寫「王大明老師 敬啟」" },
                { label: "C", text: "信內提稱語用「青覽」，結尾問候語用「順問　近好」，信封中路寫「王大明老師 收啟」" },
                { label: "D", text: "信內提稱語用「足下」，結尾問候語用「敬請　金安」，信封中路寫「王大明老師 鈞啟」" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "鎖定收信人身分：師長。對應規則：提稱語「函丈／壇席」、問候語「教安／道安」、信封啟封詞「道啟／鈞啟」（絕不用敬啟）。"
                ],
                conceptBasis: "師長書信提稱語、問候語與信封啟封詞規範。",
                optionAnalysis: {
                  A: "正確：函丈、教安、道啟全數專用於師長，完全正確。",
                  B: "錯誤：「膝下、福安」用於父母祖輩，且信封禁用「敬啟」。",
                  C: "錯誤：「青覽、近好、收啟」用於晚輩學生，對老師使用嚴重失禮。",
                  D: "錯誤：「足下」用於平輩，「金安」多用於父母祖輩。"
                }
              }
            },
            {
              id: "jh7-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "稱謂敬謙詞辨析",
              stem: "在日常對話與書信中，關於「家、舍、令」等稱謂敬謙詞的使用，下列何者完全正確？",
              options: [
                { label: "A", text: "向同學介紹自己的父親時說：「這是『令尊』，目前在工廠擔任技師。」" },
                { label: "B", text: "向長輩提起自己的弟弟時說：「『舍弟』今年剛升上國小五年級，還請您多關照。」" },
                { label: "C", text: "問候朋友的母親身體健康時說：「請問『家母』最近身體還硬朗嗎？」" },
                { label: "D", text: "向老師提及自己的姊姊時說：「『舍姊』明年即將大學畢業。」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "核對原則：稱對方親屬用「令」，謙稱己方長輩用「家」，謙稱己方晚輩用「舍」。",
                  "B 稱自己弟弟（比自己年幼）用「舍弟」，完全正確。"
                ],
                conceptBasis: "「家、舍、令」稱謂敬謙詞精準應用。",
                optionAnalysis: {
                  A: "錯誤：稱呼自己父親應用謙詞「家父」，「令尊」是稱呼對方父親。",
                  B: "正確：「舍」用於謙稱比自己年幼的己方親屬，「舍弟」用法精準。",
                  C: "錯誤：稱呼對方母親應用敬詞「令堂」，「家母」是稱呼自己母親。",
                  D: "錯誤：姊姊比自己年長，應稱「家姊」，不可稱「舍姊」。"
                }
              }
            },
            {
              id: "jh7-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "標點符號排雷",
              stem: "下列各句的標點符號使用，何者「完全正確無誤」？",
              options: [
                { label: "A", text: "這座老橋大概已經有七、八十年的歷史了。" },
                { label: "B", text: "書架上擺滿了小說、散文、詩集……等各類讀物。" },
                { label: "C", text: "我實在想不透他為什麼今天沒有來參加社團練習。" },
                { label: "D", text: "週末你想去圖書館看書？還是去河濱公園騎腳踏車呢？" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "逐項除錯：A 約數「七八十年」不加頓號；B 刪節號不與「等」連用；C 為表達疑惑狀態的陳述句（間接問句），句尾用句號正確；D 選擇問句中間應用逗號，僅句尾用問號。"
                ],
                conceptBasis: "約數頓號、刪節號、間接問句與選擇問句標點規範。",
                optionAnalysis: {
                  A: "錯誤：鄰近兩數表概數（「七八十年」）中間不可加頓號。",
                  B: "錯誤：刪節號已表列舉未盡，不可再與「等」字連用。",
                  C: "正確：整句是陳述「我想不透」的事實，句尾使用句號完全正確。",
                  D: "錯誤：選擇問句兩選項間應改用逗號，只在最後加一個問號。"
                }
              }
            },
            {
              id: "jh7-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "應用文便條與啟事",
              passage: {
                title: "校園遺失物張貼單（原創模擬）",
                meta: "生活應用文｜啟事範例",
                blocks: [
                  {
                    label: "張貼內容",
                    body: "【尋物啟示】\n本人於今日（五月十二日）午休時間，不慎在操場看台遺失深藍色保溫瓶一只，瓶身貼有一張橘色貓咪貼紙。如有善心同學拾獲，煩請送至七年三班或學務處生教組，萬分感謝！\n失主：七年三班　林小安　敬啟"
                  }
                ]
              },
              stem: "檢視上列校園遺失物張貼單，其中有一處會考極常測驗的「應用文錯別字」，下列修改建議何者正確？",
              options: [
                { label: "A", text: "「不慎」應改為「不甚」，表示非常嚴重" },
                { label: "B", text: "「拾獲」應改為「十獲」，表示撿到十次" },
                { label: "C", text: "「敬啟」用於尋物單結尾完全錯誤，應改成「膝下」" },
                { label: "D", text: "標題「尋物啟示」應改為「尋物啟事」，因為「啟事」意為公開陳述事項，「啟示」意為啟發教導" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "辨析「啟事」vs.「啟示」：公開向大眾聲明尋物、徵人、搬遷皆用「啟事」；「啟示」指受到啟發領悟，不可混用。"
                ],
                conceptBasis: "應用文「啟事」與「啟示」字義精準區辨。",
                optionAnalysis: {
                  A: "錯誤：「不慎」意為不小心，用法正確。",
                  B: "錯誤：「拾獲」意為撿拾獲得，用法正確。",
                  C: "錯誤：「膝下」是書信稱呼父母之提稱語，與啟事署名無關。",
                  D: "正確：尋物公告必須寫作「尋物啟事」，此為會考超高頻字形考點。"
                }
              }
            },
            {
              id: "jh7-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "白話長文主旨推論",
              passage: {
                title: "〈為什麼「無聊」對大腦其實很重要？〉（原創短文）",
                meta: "原創科普素養文｜約 260 字",
                blocks: [
                  {
                    label: "選文",
                    body: "現代青少年只要一有空檔，手指就會反射性地滑開手機，生怕自己陷入哪怕三分鐘的「無聊」。然而，神經科學研究卻提出截然不同的看法：當人停止接收外界密集的影音刺激、進入放空發呆的狀態時，大腦的「預設模式網路」才會真正啟動。這個網路專門負責整理零散記憶、連結跨領域靈感，並幫助我們反思自己的人際與情緒。換言之，適度的無聊並非浪費生命，而是大腦進行深度維護與孕育創造力的秘密通道。如果我們把每一秒鐘都塞滿短影音，反而親手關上了靈感誕生的那扇窗。"
                  }
                ]
              },
              stem: "根據上文〈為什麼「無聊」對大腦其實很重要？〉，下列哪一項推論最符合本文作者的核心觀點？",
              options: [
                { label: "A", text: "適度留白與放空能啟動大腦「預設模式網路」，有助於整理記憶、情緒反思與激發創造力" },
                { label: "B", text: "青少年每天都應該完全停止學習與閱讀，整天發呆才能成為科學家" },
                { label: "C", text: "滑手機看短影音能讓大腦的預設模式網路運轉得比放空時快上十倍" },
                { label: "D", text: "所有智慧型手機對人類大腦都有不可逆的永久傷害，應全面立法禁止使用" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "緊扣轉折詞「然而」與結論詞「換言之」：適度無聊能啟動預設模式網路，協助整理記憶、連結靈感與情緒反思。",
                  "排除過度推論與反義選項：B、D 過度武斷極端，C 與原文完全相反。"
                ],
                conceptBasis: "白話科普文抓轉折句與排除過度推論。",
                optionAnalysis: {
                  A: "正確：完整對應「預設模式網路」的功能與作者對適度無聊的正面評價。",
                  B: "錯誤：原文強調「適度的無聊」，絕非主張停止學習整天發呆（過度推論）。",
                  C: "錯誤：原文明言塞滿短影音反而「關上靈感誕生的窗」，與該選項相反。",
                  D: "錯誤：原文未提及永久傷害或立法禁止（無中生有、過度極端）。"
                }
              }
            },
            {
              id: "jh7-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "干擾選項辨識",
              passage: {
                title: "〈為什麼「無聊」對大腦其實很重要？〉（原創短文）",
                meta: "原創科普素養文｜約 260 字",
                blocks: [
                  {
                    label: "選文",
                    body: "現代青少年只要一有空檔，手指就會反射性地滑開手機，生怕自己陷入哪怕三分鐘的「無聊」。然而，神經科學研究卻提出截然不同的看法：當人停止接收外界密集的影音刺激、進入放空發呆的狀態時，大腦的「預設模式網路」才會真正啟動。這個網路專門負責整理零散記憶、連結跨領域靈感，並幫助我們反思自己的人際與情緒。換言之，適度的無聊並非浪費生命，而是大腦進行深度維護與孕育創造力的秘密通道。如果我們把每一秒鐘都塞滿短影音，反而親手關上了靈感誕生的那扇窗。"
                  }
                ]
              },
              stem: "關於上文的寫作結構與推論細節，下列敘述何者正確？",
              options: [
                { label: "A", text: "本文開頭先舉古代詩人發呆寫詩的典故，再帶出手機成癮現象" },
                { label: "B", text: "本文採「先陳述現代人害怕無聊的普遍現象，再以『然而』轉折引出科學研究反轉刻板印象」的結構" },
                { label: "C", text: "文中「預設模式網路」是指智慧型手機自動連線 Wi-Fi 的內建系統" },
                { label: "D", text: "作者認為只要每天睡滿十二小時，就不需要任何放空時間" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視行文脈絡：首句寫青少年怕無聊愛滑手機（普遍現象）→「然而」轉折→神經科學研究揭露無聊的正面價值→「換言之」收束結論。"
                ],
                conceptBasis: "白話文段落結構與關鍵術語定位。",
                optionAnalysis: {
                  A: "錯誤：開頭直接寫現代青少年滑手機，並無古代詩人典故。",
                  B: "正確：精準勾勒「現象→轉折→科學詮釋→結論」的推論結構。",
                  C: "錯誤：「預設模式網路」是大腦的神經網路機制，非手機 Wi-Fi（張冠李戴）。",
                  D: "錯誤：文中完全未討論睡眠時數（無中生有）。"
                }
              }
            },
            {
              id: "jh7-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "非連續文本條件檢核 [超綱延伸]",
              passage: {
                title: "市立青少年圖書館「暑期借閱集點換好禮」活動公告（原創模擬）",
                meta: "非連續文本｜條件交叉檢核",
                blocks: [
                  {
                    label: "活動規則",
                    body: "一、活動期間：7 月 1 日至 8 月 31 日（每週一休館）。\n二、參加資格：限設籍本市或就讀本市國中小之在學學生（憑本人借閱證參加）。\n三、集點方式：單日借閱滿 3 冊即贈 1 點（同一日借閱超過 3 冊仍以 1 點計），集滿 10 點可兌換限量帆布書袋 1 只。\n※ 注意事項：漫畫類與影音光碟不列入集點冊數；續借書籍不重複給點；書袋限量 200 只，換完為止。"
                  }
                ]
              },
              stem: "[超綱延伸] 根據上列圖書館公告，下列哪一位同學的做法「最符合規定且能順利獲得該次集點」？",
              options: [
                { label: "A", text: "就讀本市國中的阿豪，在 7 月 5 日（週六）一天內借了 6 本科普書，要求館員直接給他 2 點" },
                { label: "B", text: "設籍本市的小晴，在 7 月 10 日借了 2 本小說與 1 本歷史漫畫，湊滿 3 冊領取 1 點" },
                { label: "C", text: "就讀本市國中的小安，在 7 月 12 日（週六）憑本人借閱證借了 3 本原創散文集，並領取 1 點" },
                { label: "D", text: "設籍本市的小威，在 8 月 2 日將上個月借的 3 本書辦理「續借」，並憑此領取 1 點" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "套用四維檢核網逐一查核附註例外條款：",
                  "A 違反「單日超過 3 冊仍以 1 點計」；B 違反「漫畫類不列入集點冊數」（實際有效僅 2 冊）；D 違反「續借書籍不重複給點」；C 身分、日期、書籍類型與冊數全數符合！"
                ],
                conceptBasis: "[超綱延伸] 非連續文本多條件與附註例外條款交叉檢核。",
                optionAnalysis: {
                  A: "錯誤：單日借滿 3 冊限得 1 點，借 6 本仍只能得 1 點。",
                  B: "錯誤：注意事項明訂「漫畫類不列入集點冊數」，有效冊數僅 2 冊不足 3 冊。",
                  C: "正確：資格、日期、本人借閱證、3 本非漫畫新借書籍全數吻合規定。",
                  D: "錯誤：注意事項明訂「續借書籍不重複給點」。"
                }
              }
            },
            {
              id: "jh7-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "雙文本關係辨析 [超綱延伸]",
              passage: {
                title: "「數位閱讀」與「紙本深讀」雙文本對讀（原創）",
                meta: "原創甲乙雙文本｜約 270 字",
                blocks: [
                  {
                    label: "甲文",
                    body: "電子書與手機閱讀大幅降低了獲取知識的門檻：通勤族只需輕點螢幕，就能隨身攜帶上百本藏書，並透過關鍵字搜尋在三秒內定位所需段落。對於講求即時查詢與跨國分享的資訊時代而言，數位載體的便利性無可取代。"
                  },
                  {
                    label: "乙文",
                    body: "然而，閱讀心理學實驗指出，人們在螢幕上閱讀長篇文本時，往往習慣快速掃視（F 型跳讀），對情節順序與細節記憶的保留率普遍低於紙本。當我們需要沉浸思考複雜論點或細細品味文學修辭時，紙本的翻頁空間感與無彈出通知的專注環境，依然具有無可替代的深度優勢。"
                  }
                ]
              },
              stem: "[超綱延伸] 綜合閱讀上列甲、乙兩文，關於兩文立場與關係的判讀，下列何者最為精準？",
              options: [
                { label: "A", text: "乙文全面否定電子書的存在價值，主張應該立刻淘汰所有數位閱讀裝置" },
                { label: "B", text: "甲文認為紙本閱讀已經完全消失，現代人沒有必要再接觸紙本書" },
                { label: "C", text: "甲、乙兩文討論的主題毫無交集，各自在介紹不同的科技產品" },
                { label: "D", text: "兩文呈現「各舉優勢、視角互補」的關係：甲文肯定數位閱讀的便攜與檢索效率，乙文則提醒紙本在深度專注與記憶留存上的獨特價值" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "對比兩文焦點：甲文談數位閱讀的「便攜與即時檢索」；乙文以「然而」補上數位跳讀的侷限與紙本「深度思考與細節記憶」的優勢，兩者並非極端排斥，而是依閱讀目的互補並存。"
                ],
                conceptBasis: "[超綱延伸] 甲乙雙文本視角互補關係判讀。",
                optionAnalysis: {
                  A: "錯誤：乙文僅指出螢幕閱讀較易跳讀、紙本在深度思考具優勢，並未主張淘汰電子書。",
                  B: "錯誤：甲文只強調數位載體的檢索與便攜優勢，未稱紙本已消失。",
                  C: "錯誤：兩文緊扣同一核心議題——「數位與紙本閱讀的特性比較」。",
                  D: "正確：準確統整甲、乙兩文各自側重面向與互補對照關係。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
