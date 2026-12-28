/* 國中社會八年級講義與題庫資料 — 108 課綱（會考精熟導向・八上＋八下：東亞史、亞洲地理、政治與民刑法責） */
window.JH_SOCIAL_DATA_G8 = {
  gradeId: "jh8",
  gradeLabel: "八年級社會",
  semesters: [
    {
      semesterId: "jh8-1",
      semesterLabel: "八上",
      bookTitle: "國中社會八上：先秦至隋唐、中國自然區域與選舉財政",
      units: [
        /* ==================== Unit 1: jh8-1-u1 (Ch1 歷史) ==================== */
        {
          id: "jh8-1-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中社會",
          track: "歷史",
          code: "Ch1",
          title: "先秦百家、秦漢帝國與魏晉隋唐文化交流",
          subtitle: "封建宗法與諸子百家、秦統一漢絲路、胡漢融合、科舉大運河與盛唐東亞文化圈",
          examTags: ["封建宗法", "諸子百家", "秦統一郡縣", "絲路與佛教", "九品官人與科舉", "東亞文化圈"],
          summary:
            "本單元梳理東亞古代國家體制與文化圈的形成：從商周青銅甲骨與封建宗法秩序，到春秋戰國禮崩樂壞促成諸子百家爭鳴；秦始皇以郡縣制與法家思想建立大一統帝國，漢武帝獨尊儒術並遣張騫通西域開闢絲路；魏晉南北朝雖政局分裂卻促成胡漢融合與江南開發，最終於隋唐透過大運河、科舉制度與開放胡風，形塑影響日韓越的東亞文化圈。",
          seniorBridge: {
            title: "高中銜接：東亞國家體制演變與律令文化圈",
            desc: "八上封建到郡縣、選官制度（察舉→九品官人→科舉）與盛唐律令制度，直接銜接高中歷史「東亞史」之國家治理與文化交流核心主題。",
            href: "../../history/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握商周封建宗法、春秋戰國諸子百家核心主張，以及秦漢大一統的重要制度變革。",
              quickCheck: "西周以血緣「宗法制」維繫「封建制」；秦朝廢封建行「郡縣制」，漢武帝採納董仲舒建議「獨尊儒術」。",
              keyPoints: [
                {
                  heading: "西周封建宗法與春秋戰國諸子百家",
                  content:
                    "商代盛行占卜並留下甲骨文與精湛青銅器；西周滅商後為穩固統治，推行「封建制度」（天子分封王室與功臣為諸侯）並以「宗法制度」（嫡長子繼承制）區分大宗與小宗，輔以禮樂制度維持階級秩序。東周春秋戰國時期，鐵器與牛耕普及使土地私有化，周王室衰微、諸侯爭霸，貴族壟斷知識的局面瓦解，平民得以受教，促成「諸子百家」爭鳴：儒家（孔子、孟子）強調仁愛與德治；道家（老子、莊子）主張無為而治、順應自然；墨家（墨子）提倡兼愛、非攻、節儉；法家（韓非）強調嚴刑峻法與君主集權，成為秦國變法富強的依據。",
                  formula: "西周：封建＋宗法＋禮樂　｜　戰國：儒（仁德）、道（無為）、墨（兼愛非攻）、法（嚴法集權）",
                  svgCaption: "西周封建宗法階級與戰國四大家核心主張對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西周封建宗法與諸子百家圖解">
  <defs>
    <marker id="jhso8-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">西周封建宗法金字塔與戰國諸子百家</text>
  <polygon points="118,46 66,94 170,94" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="118" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">天子</text>
  <polygon points="66,98 46,136 190,136 170,98" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
  <text x="118" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">諸侯</text>
  <polygon points="46,140 28,178 208,178 190,140" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <text x="118" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">卿大夫・士</text>
  <polygon points="28,182 14,220 222,220 208,182" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
  <text x="118" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">平民・奴隸</text>
  <text x="118" y="242" text-anchor="middle" font-size="11" fill="#475569">血緣嫡長子繼承（大宗統小宗）</text>
  <line x1="208" y1="130" x2="238" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#jhso8-u1-m1)"/>
  <g class="svg-anno">
    <rect x="248" y="46" width="214" height="40" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="355" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">儒家（孔孟）</text>
    <text x="355" y="80" text-anchor="middle" font-size="10.5" fill="#1e3a8a">仁愛禮教・有教無類・民本德治</text>
    <rect x="248" y="94" width="214" height="40" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="355" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">道家（老莊）</text>
    <text x="355" y="128" text-anchor="middle" font-size="10.5" fill="#065f46">順應自然・無為而治・清靜寡欲</text>
    <rect x="248" y="142" width="214" height="40" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="355" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">法家（韓非）</text>
    <text x="355" y="176" text-anchor="middle" font-size="10.5" fill="#7f1d1d">嚴刑峻法・君主集權・秦國採用</text>
    <rect x="248" y="190" width="214" height="40" rx="6" fill="#faf5ff" stroke="#a855f7"/>
    <text x="355" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7e22ce">墨家（墨子）</text>
    <text x="355" y="224" text-anchor="middle" font-size="10.5" fill="#581c87">兼愛無別・非攻反戰・尚賢節用</text>
  </g>
</svg>`
                },
                {
                  heading: "秦朝大一統與漢朝絲路交流",
                  content:
                    "西元前 221 年，秦王嬴政滅六國稱「始皇帝」，廢除封建改行「郡縣制」（官員由中央任免、不得世襲），並統一文字（小篆）、貨幣（半兩錢）、度量衡與車軌，北築長城禦匈奴；但因嚴刑峻法與勞役繁重，二世而亡。西漢建立後，漢初採黃老道家「休養生息」政策；至漢武帝時國力鼎盛，內行「獨尊儒術」設太學、推「察舉制」（孝廉）選官，並實行鹽鐵專賣以充實財政；對外派衛青、霍去病北擊匈奴，並兩度遣「張騫通西域」，開闢橫跨歐亞的「陸上絲路」，使中國絲綢西傳、西域物產（葡萄、苜蓿、胡桃）與印度佛教沿絲路傳入中國。",
                  formula: "秦：郡縣制＋統一度量衡文字　｜　漢武帝：獨尊儒術＋察舉制＋張騫通西域（絲路）",
                  svgCaption: "秦漢制度轉型與陸上絲路雙向交流圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="秦漢制度與絲路交流圖解">
  <defs>
    <marker id="jhso8-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhso8-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">秦漢中央集權建立與陸上絲路交流</text>
  <rect x="20" y="44" width="210" height="72" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="125" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">秦朝大一統（法家）</text>
  <text x="125" y="84" text-anchor="middle" font-size="10.5" fill="#7f1d1d">郡縣制（官不世襲）・統一文字貨幣</text>
  <text x="125" y="102" text-anchor="middle" font-size="10.5" fill="#7f1d1d">焚書坑儒・修築長城・二世而亡</text>
  <rect x="250" y="44" width="210" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="355" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">漢武帝盛世（儒家）</text>
  <text x="355" y="84" text-anchor="middle" font-size="10.5" fill="#1e3a8a">獨尊儒術設太學・察舉孝廉・鹽鐵專賣</text>
  <text x="355" y="102" text-anchor="middle" font-size="10.5" fill="#1e3a8a">北擊匈奴・張騫通西域設西域都護</text>
  <rect x="20" y="136" width="106" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="73" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">西域・中亞</text>
  <text x="73" y="178" text-anchor="middle" font-size="10.5" fill="#92400e">羅馬大秦</text>
  <rect x="354" y="136" width="106" height="58" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="407" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">漢朝長安</text>
  <text x="407" y="178" text-anchor="middle" font-size="10.5" fill="#047857">河西走廊</text>
  <line x1="348" y1="152" x2="132" y2="152" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso8-u1-m2)"/>
  <line x1="132" y1="178" x2="348" y2="178" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso8-u1-m3)"/>
  <g class="svg-anno">
    <text x="240" y="145" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">西傳：絲綢・造紙術・漆器</text>
    <text x="240" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">東傳：佛教・葡萄・苜蓿・汗血馬</text>
    <rect x="76" y="210" width="328" height="32" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">東漢蔡倫改進造紙術，促進知識保存與東西方文化傳播</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "分析魏晉南北朝的世族政治、胡漢融合與江南開發，並比較隋唐大運河、科舉制度與盛唐東亞文化圈。",
              quickCheck: "魏晉「九品官人法」形成門第世族；隋唐「科舉制」打破世族壟斷，大運河則將南方糧食運往北方政治中心。",
              keyPoints: [
                {
                  heading: "魏晉南北朝：門第世族、胡漢融合與江南開發",
                  content:
                    "東漢末年豪強割據演變為三國，西晉短暫統一後爆發八王之亂與永嘉之禍，北方胡人（匈奴、鮮卑、羯、氐、羌）南下建立政權，晉室南遷定都建康（今南京），形成南北朝對峙。政治上，曹魏創設「九品官人法」，後期評定標準淪為看重家世門第，造成「上品無寒門，下品無勢族」的世族政治。族群與經濟上，北魏孝文帝遷都洛陽並推行漢化改革（改漢姓、穿漢服、說漢語、通婚），加速「胡漢融合」；同時大批北方漢人南遷帶來先進農耕技術與勞動力，加上南方氣候溫濕，促成「江南開發」，奠定日後經濟重心南移基礎。思想上，戰亂促成清談玄學盛行與佛教中國化（雲岡、龍門石窟）。",
                  formula: "九品官人法 → 世族壟斷　｜　北魏孝文帝漢化 → 胡漢融合　｜　永嘉南遷 → 江南開發",
                  svgCaption: "魏晉南北朝政局分裂下的三大歷史轉折",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="魏晉南北朝三大歷史轉折圖解">
  <defs>
    <marker id="jhso8-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">魏晉南北朝：政治分裂與文化經濟融合</text>
  <rect x="20" y="48" width="136" height="106" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">門第世族</text>
  <text x="88" y="92" text-anchor="middle" font-size="10.5" fill="#78350f">九品官人法變質</text>
  <text x="88" y="112" text-anchor="middle" font-size="10.5" fill="#78350f">上品無寒門</text>
  <text x="88" y="132" text-anchor="middle" font-size="10.5" fill="#78350f">下品無勢族</text>
  <rect x="172" y="48" width="136" height="106" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">胡漢融合</text>
  <text x="240" y="92" text-anchor="middle" font-size="10.5" fill="#065f46">北魏孝文帝改革</text>
  <text x="240" y="112" text-anchor="middle" font-size="10.5" fill="#065f46">遷都洛陽・改漢姓</text>
  <text x="240" y="132" text-anchor="middle" font-size="10.5" fill="#065f46">漢人亦染胡風</text>
  <rect x="324" y="48" width="136" height="106" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">江南開發</text>
  <text x="392" y="92" text-anchor="middle" font-size="10.5" fill="#1e3a8a">永嘉之禍北人南遷</text>
  <text x="392" y="112" text-anchor="middle" font-size="10.5" fill="#1e3a8a">帶來技術與勞力</text>
  <text x="392" y="132" text-anchor="middle" font-size="10.5" fill="#1e3a8a">經濟重心漸南移</text>
  <line x1="240" y1="158" x2="240" y2="184" stroke="#0f766e" stroke-width="2" marker-end="url(#jhso8-u1-m4)"/>
  <g class="svg-anno">
    <rect x="44" y="190" width="392" height="50" rx="8" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">歷史意義：為隋唐大一統與開放多元的盛唐文化奠基</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#475569">同步發展：佛教中國化（石窟藝術）・玄學清談・書法繪畫大興</text>
  </g>
</svg>`
                },
                {
                  heading: "隋唐大運河、科舉制度與東亞文化圈",
                  content:
                    "隋文帝結束長期分裂，開創「科舉制度」（以公開考試選才，打破魏晉門第世族壟斷，促進社會階層流動）；隋煬帝開鑿以洛陽為中心、貫通南北的「大運河」，雖因役民過重導致隋亡，卻成為唐宋之後南北經濟命脈（將江南稻米運往北方長安、洛陽與邊防）。唐代前期歷經貞觀之治（唐太宗）與開元之治（唐玄宗）達於極盛，首都長安為胡漢並容的國際大都會；然而安史之亂後藩鎮割據，唐室漸衰。盛唐文化深遠影響周邊國家，形成以「漢字、儒學、律令制度、中國化佛教」為核心的「東亞文化圈」：日本派遣唐使並推動「大化革新」，朝鮮半島新羅全面學習唐制，越南亦納入漢字與儒家文化影響。",
                  formula: "東亞文化圈四大要素：漢字 ＋ 儒家思想 ＋ 律令制度 ＋ 中國化佛教",
                  svgCaption: "隋唐大運河經濟動脈與盛唐東亞文化圈輻射圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="盛唐東亞文化圈與大運河圖解">
  <defs>
    <marker id="jhso8-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">盛唐東亞文化圈輻射與制度核心</text>
  <circle cx="152" cy="142" r="56" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
  <text x="152" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">唐朝長安</text>
  <text x="152" y="150" text-anchor="middle" font-size="10.5" fill="#7f1d1d">國際大都會</text>
  <text x="152" y="166" text-anchor="middle" font-size="10.5" fill="#7f1d1d">科舉・三省六部</text>
  <line x1="206" y1="112" x2="296" y2="74" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhso8-u1-m5)"/>
  <line x1="208" y1="142" x2="296" y2="142" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhso8-u1-m5)"/>
  <line x1="206" y1="172" x2="296" y2="210" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhso8-u1-m5)"/>
  <g class="svg-anno">
    <rect x="302" y="48" width="158" height="48" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="381" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">日本（遣唐使）</text>
    <text x="381" y="85" text-anchor="middle" font-size="10.5" fill="#1e3a8a">大化革新・平城京・假名</text>
    <rect x="302" y="118" width="158" height="48" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="381" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">朝鮮（新羅）</text>
    <text x="381" y="155" text-anchor="middle" font-size="10.5" fill="#065f46">留學生・仿唐官制與佛寺</text>
    <rect x="302" y="188" width="158" height="48" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="381" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">越南（交趾）</text>
    <text x="381" y="225" text-anchor="middle" font-size="10.5" fill="#78350f">漢字・儒學與科舉傳統</text>
  </g>
  <rect x="18" y="210" width="248" height="32" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="142" y="230" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">四大核心：漢字・儒學・律令・中國化佛教</text>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 深入比較中國歷代選官制度演變與中央官制（三公九卿→三省六部），剖析唐代稅制由租庸調轉為兩稅法的結構背景。",
              quickCheck: "[超綱延伸] 選官由「血緣世襲→地方推薦（察舉）→門第評品（九品）→公開筆試（科舉）」；唐代安史之亂後均田制瓦解，改採依資產課稅的「兩稅法」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 歷代選官制度與中央官制演變脈絡",
                  content:
                    "先秦至隋唐的政治制度核心在於「皇權如何收攏人事權並制衡相權」。在選官制度方面：西周採血緣世卿世祿制；漢代推「察舉制」，由地方官推薦孝廉人才，後期被地方豪族把持；魏晉「九品官人法」由中正官評定品第，淪為門第世族世襲特權；隋唐「科舉制」改以中央統一考試取士，將選才權收歸中央，雖在唐代仍留有行卷風氣，但已開啟寒門士人入仕管道（至宋代糊名謄錄更趨公平）。在中央官制方面：秦漢採「三公九卿制」，丞相權力極大；隋唐確立「三省六部制」（中書省草擬詔令、門下省審核封駁、尚書省下轄吏戶禮兵刑工六部執行），將相權一分為三，既提升行政專業分工，亦強化皇權制衡。",
                  formula: "三省六部：中書（草擬）→ 門下（審核）→ 尚書六部（執行）",
                  svgCaption: "[超綱延伸] 隋唐三省六部運作與歷代選官演變",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三省六部制與選官制度演變圖解">
  <defs>
    <marker id="jhso8-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">隋唐三省六部制權力分工（分割相權）</text>
  <rect x="190" y="42" width="100" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">皇帝</text>
  <line x1="210" y1="74" x2="100" y2="96" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#jhso8-u1-m6)"/>
  <line x1="240" y1="74" x2="240" y2="96" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#jhso8-u1-m6)"/>
  <line x1="270" y1="74" x2="380" y2="96" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#jhso8-u1-m6)"/>
  <g class="svg-anno">
    <rect x="26" y="100" width="128" height="52" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="90" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">中書省</text>
    <text x="90" y="139" text-anchor="middle" font-size="10.5" fill="#1e3a8a">負責草擬詔令</text>
    <rect x="176" y="100" width="128" height="52" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">門下省</text>
    <text x="240" y="139" text-anchor="middle" font-size="10.5" fill="#065f46">負責審核與封駁</text>
    <rect x="326" y="100" width="128" height="52" rx="6" fill="#faf5ff" stroke="#a855f7"/>
    <text x="390" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7e22ce">尚書省</text>
    <text x="390" y="139" text-anchor="middle" font-size="10.5" fill="#581c87">總領六部執行</text>
  </g>
  <line x1="154" y1="126" x2="174" y2="126" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#jhso8-u1-m6)"/>
  <line x1="304" y1="126" x2="324" y2="126" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#jhso8-u1-m6)"/>
  <line x1="390" y1="152" x2="390" y2="176" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#jhso8-u1-m6)"/>
  <rect x="26" y="180" width="428" height="60" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="240" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">尚書省下轄六部：吏・戶・禮・兵・刑・工</text>
  <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#475569">選官主軸：封建世襲 → 漢察舉制 → 魏晉九品官人法 → 隋唐科舉制</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 唐代中葉轉折：安史之亂與兩稅法改革",
                  content:
                    "唐代前期實施「均田制」（國家授田給農民）搭配「租庸調制」（按人丁平均課徵穀物、勞役或絹布），並採「府兵制」（兵農合一）。但唐玄宗後期土地兼併加劇、戶籍流失，均田制崩壞，府兵制改由邊境「節度使」統率募兵，最終爆發西元 755 年的「安史之亂」，成為唐朝由盛轉衰的關鍵轉折。戰後藩鎮割據、均田制徹底瓦解，唐德宗於西元 780 年採納楊炎建議推行「兩稅法」：取消按人丁課稅，改以「資產與土地多寡」為課稅基準，並分夏、秋兩季徵收。兩稅法反映中國古代稅制從「按人頭課稅」邁向「按財產量能課稅」的重大變革。",
                  formula: "前期：均田制＋租庸調（按丁）　→　安史之亂後：兩稅法（按資產・夏秋兩徵）",
                  svgCaption: "[超綱延伸] 唐代前期與後期土地稅制結構轉折圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐代租庸調與兩稅法轉折圖解">
  <defs>
    <marker id="jhso8-u1-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">唐代中葉結構轉折：安史之亂前後比較</text>
  <rect x="20" y="52" width="186" height="148" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="113" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">唐代前期（盛唐）</text>
  <g class="svg-anno">
    <text x="113" y="106" text-anchor="middle" font-size="11" fill="#1e3a8a">土地：均田制</text>
    <text x="113" y="132" text-anchor="middle" font-size="11" fill="#1e3a8a">稅制：租庸調（按丁）</text>
    <text x="113" y="158" text-anchor="middle" font-size="11" fill="#1e3a8a">兵制：府兵制（兵農合一）</text>
    <text x="113" y="184" text-anchor="middle" font-size="10.5" fill="#475569">戶籍穩定・中央掌控</text>
  </g>
  <line x1="212" y1="126" x2="268" y2="126" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhso8-u1-m7)"/>
  <text x="240" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">安史之亂</text>
  <text x="240" y="148" text-anchor="middle" font-size="10.5" fill="#b91c1c">755 年</text>
  <rect x="274" y="52" width="186" height="148" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="367" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">唐代後期（中晚唐）</text>
  <g class="svg-anno">
    <text x="367" y="106" text-anchor="middle" font-size="11" fill="#7f1d1d">土地：莊園兼併盛行</text>
    <text x="367" y="132" text-anchor="middle" font-size="11" fill="#7f1d1d">稅制：兩稅法（按資產）</text>
    <text x="367" y="158" text-anchor="middle" font-size="11" fill="#7f1d1d">兵制：募兵與藩鎮割據</text>
    <text x="367" y="184" text-anchor="middle" font-size="10.5" fill="#475569">夏秋兩徵・量能課稅</text>
  </g>
  <rect x="44" y="212" width="392" height="30" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="231" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">關鍵轉變：徵稅標準由「人丁」轉為「資產與土地」</text>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "封建制 vs 郡縣制",
              subtitle: "西周與秦朝地方統治機制的本質差異",
              headers: ["比較項目", "西周封建制", "秦朝郡縣制"],
              rows: [
                ["官員產生方式", "天子分封王室與功臣，爵位與領地「世襲」", "皇帝直接任免郡守、縣令，「不得世襲」"],
                ["維繫基礎", "血緣宗法關係（大宗統小宗）", "中央法規與行政考核"],
                ["對中央影響", "後期血緣疏遠，易演變為諸侯割據", "強化中央集權，成為後世帝國常態"]
              ],
              tip: "會考常見陷阱：漢初曾短暫採行「郡國並行制」（既有郡縣也有分封諸侯王），至漢武帝推恩令才徹底削弱諸侯。"
            },
            {
              title: "歷代選官制度辨析",
              subtitle: "察舉制、九品官人法與科舉制的比較",
              headers: ["制度名稱", "盛行朝代", "主要評選依據與影響"],
              rows: [
                ["察舉制", "漢代（漢武帝起）", "由地方官舉薦孝廉人才；後期被豪強把持"],
                ["九品官人法", "魏晉南北朝", "中正官評定品第，淪為重視家世，形成門第世族"],
                ["科舉制", "隋唐開創、宋後完備", "公開考試取士，打破世族壟斷，促進社會流動"]
              ],
              tip: "記法口訣：「漢察舉重德行、魏晉九品重門第、隋唐科舉重才學（考試）」。"
            }
          ],
          questions: [
            {
              id: "jh8-1-u1-q1",
              unitId: "jh8-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "先秦諸子百家主張辨析",
              stem: "戰國時期，某學派思想家主張：「治理國家不可只靠道德勸說，國君必須制定明確嚴格的法律，賞罰分明，將權力集中於君主手中，國家才能富強。」此主張最符合下列哪一學派？",
              options: [
                { label: "A", text: "儒家" },
                { label: "B", text: "道家" },
                { label: "C", text: "法家" },
                { label: "D", text: "墨家" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹關鍵詞為「明確嚴格的法律」、「賞罰分明」、「權力集中於君主」。",
                  "韓非集法家之大成，主張法、術、勢結合，以嚴刑峻法與中央集權富國強兵。"
                ],
                conceptBasis: "諸子百家中，法家主張以法治國、強化君權，深受秦國重用。",
                formula: "嚴刑峻法 ＋ 賞罰分明 ＋ 君主集權 ＝ 法家",
                optionAnalysis: {
                  A: "錯誤：儒家重視仁愛、禮教與德治，反對單純嚴刑峻法。",
                  B: "錯誤：道家主張順應自然、無為而治，反對過度干預。",
                  C: "正確：法家強調明法重罰與君主集權，符合題幹描述。",
                  D: "錯誤：墨家強調兼愛、非攻（反對攻伐戰爭）與節儉。"
                }
              }
            },
            {
              id: "jh8-1-u1-q2",
              unitId: "jh8-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "漢武帝與陸上絲路交流",
              stem: "西漢時期，漢武帝為聯合大月氏夾擊匈奴，派遣使者出使西域，雖未達成軍事同盟，卻開啟了中國與中亞、西亞的陸上貿易路線。這位使者與隨之傳入中國的宗教分別為何？",
              options: [
                { label: "A", text: "張騫；佛教" },
                { label: "B", text: "班超；伊斯蘭教" },
                { label: "C", text: "張騫；基督教" },
                { label: "D", text: "玄奘；道教" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "漢武帝派遣張騫兩度出使西域，開闢陸上絲路。",
                  "西漢末年至東漢初年，源於古印度的佛教經由絲路傳入中國。"
                ],
                conceptBasis: "張騫通西域打通河西走廊與西域交通，促成絲路貿易與佛教東傳。",
                formula: "漢武帝 → 張騫通西域 → 絲路開通 → 佛教東傳",
                optionAnalysis: {
                  A: "正確：張騫於西漢武帝時通西域，佛教隨後經絲路傳入中國。",
                  B: "錯誤：班超為東漢經營西域人物，伊斯蘭教創立於七世紀（唐初）才傳入。",
                  C: "錯誤：基督教景教是在唐代傳入，非漢代絲路主要傳入宗教。",
                  D: "錯誤：玄奘為唐代赴印度取經高僧，道教為中國本土宗教。"
                }
              }
            },
            {
              id: "jh8-1-u1-q3",
              unitId: "jh8-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "魏晉南北朝社會與族群變遷",
              stem: "歷史文獻記載某位帝王：「下令遷都洛陽，禁止官員在朝堂上說原本的胡語，改穿漢人服裝，並將皇室姓氏由拓跋改為元姓，鼓勵鮮卑貴族與漢人世族通婚。」此舉最主要的歷史影響為何？",
              options: [
                { label: "A", text: "導致西周封建宗法制度全面崩潰" },
                { label: "B", text: "加速北方胡漢族群與文化的深度融合" },
                { label: "C", text: "促成隋煬帝開鑿大運河貫通南北" },
                { label: "D", text: "使唐代科舉制度徹底取代九品官人法" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由「遷都洛陽」、「拓跋改為元姓」、「禁胡語穿漢服」可判定為北魏孝文帝漢化改革。",
                  "孝文帝改革消除胡漢隔閡，大幅促進北方胡漢融合，為日後隋唐多元文化奠基。"
                ],
                conceptBasis: "北魏孝文帝推行全方位漢化政策，是南北朝胡漢融合的代表事件。",
                formula: "北魏孝文帝遷都洛陽 ＋ 改漢姓通婚 → 胡漢融合",
                optionAnalysis: {
                  A: "錯誤：西周封建崩潰發生於東周春秋戰國時期，時代不符。",
                  B: "正確：北魏孝文帝漢化政策直接推動北方鮮卑與漢族融合。",
                  C: "錯誤：大運河開鑿於隋代，非北魏孝文帝改革的直接結果。",
                  D: "錯誤：科舉創於隋代，北魏時期仍行門第世族體制。"
                }
              }
            },
            {
              id: "jh8-1-u1-q4",
              unitId: "jh8-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "盛唐東亞文化圈與大化革新",
              stem: "西元七世紀中葉，日本朝廷在留學歸國的遣唐使推動下進行改革，仿效唐朝建立中央集權律令體制、土地收歸國有並授田予農民，同時廣泛使用漢字與推崇佛教。這場改革稱為何？",
              options: [
                { label: "A", text: "明治維新" },
                { label: "B", text: "大化革新" },
                { label: "C", text: "商鞅變法" },
                { label: "D", text: "王安石變法" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "時間為西元七世紀中葉（645 年），對象為日本仿效唐朝律令與均田制。",
                  "此為日本著名的「大化革新」，使日本正式納入東亞文化圈。"
                ],
                conceptBasis: "盛唐文化透過遣唐使傳入日本，促成大化革新與律令國家建立。",
                formula: "唐代制度 ＋ 遣唐使 → 日本大化革新（7 世紀）",
                optionAnalysis: {
                  A: "錯誤：明治維新發生於 19 世紀後期，是日本學習西方現代化的改革。",
                  B: "正確：西元 645 年大化革新全面學習唐朝政治與土地制度。",
                  C: "錯誤：商鞅變法為戰國時期秦國的法家改革。",
                  D: "錯誤：王安石變法為北宋神宗時期的財政軍事改革。"
                }
              }
            },
            {
              id: "jh8-1-u1-q5",
              unitId: "jh8-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・三省六部制權力運作 [超綱延伸]",
              stem: "[超綱延伸] 唐太宗貞觀年間，皇帝欲頒布一項涉及邊防徵兵的詔令。依隋唐「三省六部制」的正規行政程序，若門下省給事中認為該詔令條文不妥而行使「封駁權」退回重議，該詔令最初是由哪一機構草擬，最終核定後又交由哪一機構下轄的兵部執行？",
              options: [
                { label: "A", text: "尚書省草擬；中書省執行" },
                { label: "B", text: "中書省草擬；尚書省執行" },
                { label: "C", text: "樞密院草擬；門下省執行" },
                { label: "D", text: "丞相府草擬；御史臺執行" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "三省職掌分工：中書省負責起草詔令，門下省負責審核並可封駁退回，尚書省負責交由六部執行。",
                  "兵部隸屬尚書省六部之一，故為中書省草擬、尚書省執行。"
                ],
                conceptBasis: "[超綱延伸] 隋唐三省六部制透過決策、審議與執行分離來制衡相權。",
                formula: "中書省（草擬）→ 門下省（封駁審核）→ 尚書省（六部執行）",
                optionAnalysis: {
                  A: "錯誤：將中書省與尚書省職掌顛倒。",
                  B: "正確：中書省草擬詔令，經門下省審核無誤後，由尚書省下轄兵部執行。",
                  C: "錯誤：樞密院為宋元主管軍事機構，且門下省不負責執行。",
                  D: "錯誤：秦漢採三公九卿制，御史臺負責監察而非行政執行。"
                }
              }
            },
            {
              id: "jh8-1-u1-q6",
              unitId: "jh8-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・唐代租庸調與兩稅法轉型 [超綱延伸]",
              stem: "[超綱延伸] 西元 780 年唐德宗採納楊炎建議推行「兩稅法」，史稱「戶無主客，以見居為簿；人無丁中，以貧富為差」。下列關於兩稅法取代租庸調制的歷史意義，何者敘述最正確？",
              options: [
                { label: "A", text: "代表均田制全面恢復，國家重新按人丁授田" },
                { label: "B", text: "徵稅標準由「按人丁平均課稅」轉為「按資產貧富課稅」" },
                { label: "C", text: "規定全國農民一律改以白銀繳納賦稅，取代實物稅" },
                { label: "D", text: "迫使所有流民必須返回原籍登記，否則不得納稅" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「以見居為簿」指在現居地登記戶籍，承認人口流動；「以貧富為差」指依財產多寡課稅。",
                  "此改革是在安史之亂後均田制徹底瓦解的背景下，順應土地兼併現實而改採量能課稅。"
                ],
                conceptBasis: "[超綱延伸] 兩稅法是中國古代賦稅制度從「稅人」走向「稅產」的分水嶺。",
                formula: "租庸調（按丁）→ 兩稅法（按資產・現居地納稅・夏秋兩徵）",
                optionAnalysis: {
                  A: "錯誤：兩稅法正是因為均田制已經崩壞無法恢復才推行。",
                  B: "正確：從按人頭課稅改為依資產貧富分級課稅，較符合量能原則。",
                  C: "錯誤：全面改折徵白銀是明代後期張居正「一條鞭法」的特徵。",
                  D: "錯誤：「以見居為簿」正是就現居地編戶納稅，不必強迫返回原籍。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh8-1-u2 (Ch2 地理) ==================== */
        {
          id: "jh8-1-u2",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中社會",
          track: "地理",
          code: "Ch2",
          title: "中國地形階梯、季風乾燥氣候與三大區域",
          subtitle: "三級階梯地形、季風／乾燥／高地氣候、長江黃河水文、東部經濟帶與西部環境議題",
          examTags: ["三級階梯", "季風與乾燥氣候", "秦嶺淮河界線", "長江與黃河", "三大經濟帶", "荒漠化與鹽鹼化"],
          summary:
            "本單元解析中國龐大國土的自然環境與區域發展差異：地勢呈現「西高東低」三級階梯，引導長江與黃河東流入海並蘊藏豐富水力；氣候受海陸分布與地形高度影響，區分為東部季風（以秦嶺—淮河分南北）、西北乾燥與青藏高地三大類型；進而探討東部沿海改革開放經濟特區、中部農礦基地與西部大開發面臨的水資源短缺與荒漠化挑戰。",
          seniorBridge: {
            title: "高中銜接：東亞季風環流、副熱帶高壓與區域空間重組",
            desc: "八上中國三級階梯、秦嶺—淮河 0°C 等溫線與三大經濟帶分工，直接銜接高中地理「氣候成因、全球化產業鏈與區域發展不均」。",
            href: "../../geo/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記中國西高東低三級階梯主要地形區，以及季風、乾燥、高地三大氣候區分布。",
              quickCheck: "第一級階梯為青藏高原（4000 公尺以上）；秦嶺—淮河為 1 月 0°C 等溫線與年雨量 750 mm 重要地理界線。",
              keyPoints: [
                {
                  heading: "西高東低的三級階梯與主要地形區",
                  content:
                    "中國地勢顯著呈現「西高東低、呈三級階梯狀下降」的特徵。第一級階梯位於西南部的「青藏高原」（平均海拔 4000 公尺以上，號稱世界屋脊）與柴達木盆地；向北、向東跨越崑崙山、祁連山、橫斷山脈後進入第二級階梯（海拔 1000～2000 公尺），以高原與盆地為主，包括內蒙古高原、黃土高原、雲貴高原，以及塔里木、準噶爾、四川盆地；再跨越「大興安嶺—太行山—巫山—雪峰山」一線向東即為第三級階梯（海拔 500 公尺以下），以平原與丘陵為主（東北、華北、長江中下游平原與東南丘陵），人口與農業高度集中。此地勢使大河多向東流入太平洋，且階梯交界處落差大，水力資源極為豐富（如長江三峽）。",
                  formula: "一級（青藏高原）＞ 二級（三大高原＋三大盆地）＞ 三級（東部平原丘陵）",
                  svgCaption: "中國西高東低三級階梯地形剖面示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國三級階梯地形剖面圖">
  <defs>
    <marker id="jhso8-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">中國地勢剖面：西高東低三級階梯（沿 32°N）</text>
  <path d="M 24 84 L 154 84 L 176 146 L 302 146 L 324 196 L 414 196 L 414 218 L 24 218 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.8"/>
  <rect x="414" y="196" width="46" height="22" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
  <text x="437" y="211" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">太平洋</text>
  <g class="svg-anno">
    <text x="89" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">第一級階梯</text>
    <text x="89" y="77" text-anchor="middle" font-size="10.5" fill="#7c2d12">青藏高原（＞4000m）</text>
    <text x="239" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">第二級階梯</text>
    <text x="239" y="139" text-anchor="middle" font-size="10.5" fill="#7c2d12">高原與盆地（1000–2000m）</text>
    <text x="369" y="174" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">第三級階梯</text>
    <text x="369" y="189" text-anchor="middle" font-size="10.5" fill="#7c2d12">平原丘陵（＜500m）</text>
  </g>
  <line x1="398" y1="156" x2="344" y2="156" stroke="#0284c7" stroke-width="2" marker-end="url(#jhso8-u2-m1)"/>
  <text x="396" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">夏季海洋水氣西進</text>
  <text x="90" y="238" text-anchor="middle" font-size="10.5" fill="#475569">西</text>
  <text x="240" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">階梯交界落差大 → 水力發電豐富・大河東流</text>
  <text x="436" y="238" text-anchor="middle" font-size="10.5" fill="#475569">東</text>
</svg>`
                },
                {
                  heading: "三大氣候類型與秦嶺—淮河地理界線",
                  content:
                    "中國依海陸位置與海拔高度劃分為三大氣候區：(1)「季風氣候區」位於東部，受海陸比熱差異影響，夏季吹東南／西南季風帶來豐沛水氣，冬季吹西北季風乾冷；以「秦嶺—淮河」為界（約 1 月 0°C 等溫線、年降水量 750 mm 等雨線），以南為副熱帶／熱帶季風（冬季不結冰、稻作、水運發達），以北為溫帶季風（冬季結冰、小麥雜糧、陸運為主）。(2)「乾燥氣候區」位於西北內陸，因距海遙遠且受山脈阻隔水氣，年降水量小於 500 mm（內蒙古東部草原半乾燥，新疆沙漠乾燥），日溫差與年溫差極大。(3)「高地氣候區」位於青藏高原，因海拔極高終年氣溫偏低，氣溫呈垂直遞減。",
                  formula: "年雨量空間分布：由東南沿海向西北內陸遞減　｜　秦嶺—淮河 ＝ 1 月 0°C ＋ 750 mm",
                  svgCaption: "中國三大氣候區分布與秦嶺—淮河分界對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國三大氣候區與秦嶺淮河界線圖解">
  <defs>
    <marker id="jhso8-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">中國三大氣候區與秦嶺—淮河分界</text>
  <rect x="20" y="46" width="186" height="86" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="113" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">西北乾燥氣候</text>
  <text x="113" y="92" text-anchor="middle" font-size="10.5" fill="#78350f">距海遠・山脈阻隔水氣</text>
  <text x="113" y="112" text-anchor="middle" font-size="10.5" fill="#78350f">年雨量＜500 mm・溫差大</text>
  <rect x="20" y="146" width="186" height="88" rx="8" fill="#faf5ff" stroke="#a855f7"/>
  <text x="113" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#7e22ce">青藏高地氣候</text>
  <text x="113" y="192" text-anchor="middle" font-size="10.5" fill="#581c87">海拔高・終年低溫</text>
  <text x="113" y="212" text-anchor="middle" font-size="10.5" fill="#581c87">氣溫隨高度垂直變化</text>
  <rect x="226" y="46" width="234" height="80" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="343" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">北部：溫帶季風氣候</text>
  <text x="343" y="90" text-anchor="middle" font-size="10.5" fill="#1e3a8a">冬寒結冰・雨量 500–750 mm</text>
  <text x="343" y="110" text-anchor="middle" font-size="10.5" fill="#1e3a8a">小麥雜糧・傳統陸運</text>
  <line x1="224" y1="138" x2="460" y2="138" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>
  <g class="svg-anno">
    <rect x="256" y="127" width="174" height="22" rx="4" fill="#fef2f2" stroke="#dc2626"/>
    <text x="343" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">秦嶺—淮河（0°C／750mm）</text>
  </g>
  <rect x="226" y="154" width="234" height="80" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="343" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">南部：副熱帶／熱帶季風</text>
  <text x="343" y="198" text-anchor="middle" font-size="10.5" fill="#065f46">冬暖不結冰・雨量＞750 mm</text>
  <text x="343" y="218" text-anchor="middle" font-size="10.5" fill="#065f46">稻米為主・水運發達</text>
</svg>`
                }
              ]
            },
            standard: {
              focus: "比較長江與黃河的水文特徵與治理挑戰，並剖析中國東中西部三大經濟帶的分工與環境議題。",
              quickCheck: "黃河流經黃土高原含沙量極高，下游形成「地上懸河」；長江水量豐沛、終年不結冰，被譽為「黃金水道」。",
              keyPoints: [
                {
                  heading: "長江與黃河的水文差異與環境治理",
                  content:
                    "長江與黃河皆發源於青藏高原，但流經氣候與地形區不同導致水文截然不同。黃河流經半乾燥區與疏鬆的「黃土高原」，夏季暴雨沖刷造成嚴重水土流失、含沙量世界第一；進入華北平原後流速驟減、泥沙淤積河床，築堤加高形成河床高於平地的「地上懸河」，易決堤氾濫，近年中下游又因農業與工業過度取水面臨「斷流」危機。長江流經濕潤的副熱帶季風區，水量豐沛且冬季不結冰，中下游航運價值極高（黃金水道），但上游過度伐木與中游湖泊（洞庭湖、鄱陽湖）圍湖造田削弱蓄洪力，易釀洪災，故興建「三峽大壩」兼顧防洪、發電與航運，同時推行「南水北調」緩解華北缺水。",
                  formula: "黃河：含沙高・地上懸河・斷流危機　｜　長江：黃金水道・圍湖造田洪患・三峽大壩",
                  svgCaption: "黃河地上懸河成因與長江黃金水道對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黃河地上懸河與長江水文對照圖">
  <defs>
    <marker id="jhso8-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">黃河地上懸河剖面與長江流域對比</text>
  <rect x="20" y="46" width="212" height="192" rx="8" fill="#fffbeb" stroke="#d97706"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">黃河下游：地上懸河</text>
  <line x1="32" y1="162" x2="220" y2="162" stroke="#64748b" stroke-width="1.5"/>
  <polygon points="74,162 94,104 104,104 104,162" fill="#d97706"/>
  <polygon points="148,162 148,104 158,104 178,162" fill="#d97706"/>
  <rect x="104" y="114" width="44" height="24" fill="#38bdf8"/>
  <rect x="104" y="138" width="44" height="24" fill="#fde047"/>
  <g class="svg-anno">
    <text x="126" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">河水面高於平地</text>
    <text x="126" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">泥沙淤積</text>
    <text x="56" y="178" text-anchor="middle" font-size="10.5" fill="#475569">華北平原</text>
    <text x="196" y="178" text-anchor="middle" font-size="10.5" fill="#475569">農田聚落</text>
    <text x="126" y="204" text-anchor="middle" font-size="10.5" fill="#78350f">成因：黃土高原水土流失</text>
    <text x="126" y="222" text-anchor="middle" font-size="10.5" fill="#78350f">治理：植樹造林・小浪底排沙</text>
  </g>
  <rect x="248" y="46" width="212" height="192" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">長江流域：黃金水道</text>
  <g class="svg-anno">
    <rect x="264" y="84" width="180" height="36" rx="5" fill="#ffffff" stroke="#34d399"/>
    <text x="354" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">水量豐沛・冬季不結冰</text>
    <rect x="264" y="130" width="180" height="36" rx="5" fill="#ffffff" stroke="#34d399"/>
    <text x="354" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">三峽大壩：防洪＋發電＋航運</text>
    <rect x="264" y="176" width="180" height="46" rx="5" fill="#fef2f2" stroke="#f87171"/>
    <text x="354" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">環境警訊：圍湖造田減弱蓄洪</text>
    <text x="354" y="214" text-anchor="middle" font-size="10.5" fill="#7f1d1d">對策：退田還湖・南水北調</text>
  </g>
</svg>`
                },
                {
                  heading: "三大經濟帶區域差異與西部環境議題",
                  content:
                    "1978 年中國推行「改革開放」，率先於東南沿海設立深圳、廈門等「經濟特區」，憑藉海運便利、政策優惠與充沛廉價勞工吸引外資，使「東部經濟帶」（環渤海、長江三角洲、珠江三角洲）成為世界工廠與金融重鎮；「中部經濟帶」則以糧食生產與能源礦產支援全國；「西部經濟帶」面積廣大但交通不便、經濟落後。為縮小區域貧富差距，政府推動「西部大開發」（青藏鐵路、西氣東輸、西電東送）。然而人口與開發也帶來嚴峻環境問題：西北草原過度放牧與墾荒引發「荒漠化」與沙塵暴；乾燥區不當大水漫灌導致「土壤鹽鹼化」；東部工業與燃煤則面臨霧霾與水汙染。",
                  formula: "東部（資金技術・外貿）↔ 中部（糧食能源）↔ 西部（資源輸送・生態脆弱）",
                  svgCaption: "中國東中西部三大經濟帶分工與資源調配圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國三大經濟帶分工與環境議題圖解">
  <defs>
    <marker id="jhso8-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhso8-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">中國三大經濟帶互補與區域環境挑戰</text>
  <rect x="20" y="48" width="130" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="85" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">西部經濟帶</text>
  <text x="85" y="94" text-anchor="middle" font-size="10.5" fill="#78350f">油氣礦產水力豐富</text>
  <text x="85" y="114" text-anchor="middle" font-size="10.5" fill="#78350f">青藏鐵路・大開發</text>
  <text x="85" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">環境：荒漠化</text>
  <text x="85" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">土壤鹽鹼化</text>
  <rect x="175" y="48" width="130" height="122" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">中部經濟帶</text>
  <text x="240" y="94" text-anchor="middle" font-size="10.5" fill="#065f46">糧食與煤炭基地</text>
  <text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#065f46">承接東部產業轉移</text>
  <text x="240" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">環境：水土流失</text>
  <text x="240" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">長江中游洪患</text>
  <rect x="330" y="48" width="130" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="395" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">東部經濟帶</text>
  <text x="395" y="94" text-anchor="middle" font-size="10.5" fill="#1e3a8a">經濟特區・三大都會</text>
  <text x="395" y="114" text-anchor="middle" font-size="10.5" fill="#1e3a8a">海運外貿・高科技</text>
  <text x="395" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">環境：霧霾空汙</text>
  <text x="395" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">華北缺水超抽</text>
  <g class="svg-anno">
    <line x1="152" y1="194" x2="326" y2="194" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso8-u2-m5)"/>
    <text x="240" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">西氣東輸・西電東送（能源與勞動力）</text>
    <line x1="326" y1="226" x2="152" y2="226" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso8-u2-m4)"/>
    <text x="240" y="242" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">資金・技術・製造業內移</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 解析中國西北乾燥成因（距海與雨影效應）、黑河—騰衝人口界線，以及乾燥區土壤鹽鹼化機制。",
              quickCheck: "[超綱延伸] 黑河—騰衝線東南部占 43% 面積卻聚集約 94% 人口；乾燥區不當灌溉使地下鹽分隨毛細作用上升蒸發結晶，造成土壤鹽鹼化。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 雨影效應、坎兒井與土壤鹽鹼化機制",
                  content:
                    "新疆塔里木盆地與吐魯番窪地極度乾燥，除了深居歐亞大陸內部（距海遙遠）外，更受青藏高原與天山、崑崙山高聳阻擋，使印度洋與太平洋水氣在迎風坡降下地形雨後，背風坡形成顯著「雨影區」。當地綠洲農業仰賴高山冰川融水，為減少高溫乾燥下的強烈蒸發，先民開鑿地下暗渠「坎兒井」引水灌溉。然而在現代大面積農業開發中，若採用大水漫灌且排水不良，地下水位上升，高蒸發率會透過土壤「毛細作用」將深層鹽分帶到地表，水分蒸發後鹽類結晶累積，形成「土壤鹽鹼化」，導致農地劣化減產，須以滴灌與完善排水系統防治。",
                  formula: "高蒸發 ＋ 大水漫灌 ＋ 排水不良 → 鹽分隨毛細作用上升 → 土壤鹽鹼化",
                  svgCaption: "[超綱延伸] 地形雨影效應與乾燥區土壤鹽鹼化機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雨影效應與土壤鹽鹼化機制圖解">
  <defs>
    <marker id="jhso8-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhso8-u2-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">背風坡雨影效應與乾燥區土壤鹽鹼化</text>
  <polygon points="20,164 114,74 198,164" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
  <line x1="28" y1="126" x2="88" y2="82" stroke="#0284c7" stroke-width="2" marker-end="url(#jhso8-u2-m6)"/>
  <line x1="136" y1="82" x2="188" y2="126" stroke="#ea580c" stroke-width="2" marker-end="url(#jhso8-u2-m7)"/>
  <g class="svg-anno">
    <text x="54" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">迎風坡多雨</text>
    <text x="176" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">背風雨影區</text>
    <text x="112" y="184" text-anchor="middle" font-size="10.5" fill="#475569">高山阻擋海洋水氣</text>
  </g>
  <rect x="234" y="52" width="226" height="176" rx="8" fill="#fffbeb" stroke="#d97706"/>
  <text x="347" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">土壤鹽鹼化三步驟</text>
  <rect x="252" y="114" width="190" height="44" fill="#fef3c7" stroke="#d97706"/>
  <rect x="252" y="158" width="190" height="30" fill="#bae6fd" stroke="#0284c7"/>
  <line x1="296" y1="158" x2="296" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#jhso8-u2-m7)"/>
  <line x1="398" y1="158" x2="398" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#jhso8-u2-m7)"/>
  <g class="svg-anno">
    <text x="347" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">水分強烈蒸發→地表析出鹽晶</text>
    <text x="347" y="140" text-anchor="middle" font-size="10.5" fill="#78350f">毛細作用將鹽分上提</text>
    <text x="347" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">過度灌溉使地下水位升高</text>
    <text x="347" y="212" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">對策：改採滴灌・修築排水溝</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 黑河—騰衝線與人口空間分布極化",
                  content:
                    "地理學家胡煥庸於 1935 年提出「黑河—騰衝線」（自黑龍江黑河至雲南騰衝），精準切分中國人口分布與自然承載力：該線東南部僅占全國面積約 43%，卻聚集超過 94% 的人口，因為東南部多屬第三級階梯平原丘陵與季風氣候區，雨熱同期利於集約農業與都市發展；西北部占面積約 57%，但人口僅約 6%，因地形高峻或乾燥缺水，以游牧與綠洲農業為主。近年中國面臨人口老化與少子化，以及沿海製造業因工資上漲轉移至內陸或東南亞的產業重組挑戰。",
                  formula: "黑河—騰衝線：東南 43% 面積養活 94% 人口　｜　西北 57% 面積僅占 6% 人口",
                  svgCaption: "[超綱延伸] 黑河—騰衝線東西面積與人口比例對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黑河騰衝線人口與面積比例圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">黑河—騰衝線（胡煥庸線）：空間與人口對比</text>
  <text x="128" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">國土面積比例</text>
  <rect x="34" y="72" width="108" height="38" rx="4" fill="#fde68a" stroke="#d97706"/>
  <text x="88" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">西北 57%</text>
  <rect x="142" y="72" width="82" height="38" rx="4" fill="#93c5fd" stroke="#2563eb"/>
  <text x="183" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">東南 43%</text>
  <text x="352" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">全國人口比例</text>
  <rect x="256" y="72" width="24" height="38" rx="4" fill="#fde68a" stroke="#d97706"/>
  <rect x="280" y="72" width="166" height="38" rx="4" fill="#3b82f6" stroke="#1d4ed8"/>
  <text x="363" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">東南約 94%</text>
  <text x="268" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">西北 6%</text>
  <g class="svg-anno">
    <rect x="24" y="144" width="208" height="94" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="128" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">西北半壁（低密度）</text>
    <text x="128" y="188" text-anchor="middle" font-size="10.5" fill="#78350f">乾燥與高地氣候・年雨量＜400mm</text>
    <text x="128" y="208" text-anchor="middle" font-size="10.5" fill="#78350f">游牧與綠洲農業為主</text>
    <text x="128" y="226" text-anchor="middle" font-size="10.5" fill="#78350f">環境承載力較脆弱</text>
    <rect x="248" y="144" width="208" height="94" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="352" y="166" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">東南半壁（高密度）</text>
    <text x="352" y="188" text-anchor="middle" font-size="10.5" fill="#1e3a8a">季風氣候・平原丘陵廣布</text>
    <text x="352" y="208" text-anchor="middle" font-size="10.5" fill="#1e3a8a">農耕發達・三大都會群集中</text>
    <text x="352" y="226" text-anchor="middle" font-size="10.5" fill="#1e3a8a">海運便捷・工商業高度密集</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "中國四大地理區 vs 三大經濟帶",
              subtitle: "自然地理分區與經濟發展分帶的差異",
              headers: ["分區方式", "劃分依據", "核心特徵"],
              rows: [
                ["三大氣候區", "氣溫、雨量與海拔高度", "東部季風、西北乾燥、青藏高地"],
                ["三級階梯", "地勢海拔高度由西向東遞減", "青藏高原 → 高原盆地 → 平原丘陵"],
                ["三大經濟帶", "沿海交通區位與經濟發展程度", "東部沿海最發達、中部農礦、西部資源豐富"]
              ],
              tip: "考題常將「四川盆地」與「重慶」歸類於「西部經濟帶」（屬西部大開發範圍），但自然氣候上它屬於東部「副熱帶季風氣候區」，切勿混淆！"
            },
            {
              title: "長江 vs 黃河水文比較",
              subtitle: "會考高頻出現的兩大河治理對比",
              headers: ["比較項目", "黃河", "長江"],
              rows: [
                ["流經關鍵區", "黃土高原、華北平原（溫帶季風與半乾燥）", "四川盆地、長江中下游平原（副熱帶季風）"],
                ["冬季結冰", "是（位於秦嶺—淮河以北）", "否（終年不結冰，黃金水道）"],
                ["主要問題", "含沙量極高、地上懸河、下游斷流", "上游伐木、中游圍湖造田引發洪患"]
              ],
              tip: "「地上懸河」與「斷流」對應黃河；「黃金水道」、「圍湖造田」與「三峽大壩」對應長江。"
            }
          ],
          questions: [
            {
              id: "jh8-1-u2-q1",
              unitId: "jh8-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "中國三級階梯地形判讀",
              stem: "中國地勢呈現「西高東低、三級階梯狀下降」的格局，此地形特徵對中國自然環境與經濟發展帶來哪一項最直接的有利影響？",
              options: [
                { label: "A", text: "阻擋太平洋水氣進入東部平原，減少洪患" },
                { label: "B", text: "使多數大河向東流入海洋，且階梯交界處水力資源豐富" },
                { label: "C", text: "使青藏高原終年高溫多雨，成為全國最大稻米產區" },
                { label: "D", text: "使內陸沙漠面積大幅縮小，年雨量超過 1000 毫米" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "西高東低的地勢引導長江、黃河、珠江等大河向東流入太平洋，利於東西向水運。",
                  "在三級階梯交界處河床落差極大，蘊藏豐富水力發電潛能（如長江三峽）。"
                ],
                conceptBasis: "西高東低地勢有利海洋水氣深入內陸、大河東流與階梯水力開發。",
                formula: "西高東低 → 海洋水氣西進 ＋ 大河東流 ＋ 階梯落差水力",
                optionAnalysis: {
                  A: "錯誤：西高東低反而有利夏季太平洋水氣向西深入東部地區。",
                  B: "正確：大河順勢東流，且階梯交界落差大，水力資源極為豐沛。",
                  C: "錯誤：青藏高原海拔逾 4000 公尺，屬於高寒高地氣候，不產水稻。",
                  D: "錯誤：西北內陸因距海遙遠與高山阻隔仍為乾燥沙漠氣候。"
                }
              }
            },
            {
              id: "jh8-1-u2-q2",
              unitId: "jh8-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "秦嶺—淮河地理界線",
              stem: "地理課上老師展示中國一月 0°C 等溫線與年降水量 750 毫米等雨線的重疊位置，指出這是區分中國東部「南稻北麥」、「南船北馬」傳統景觀的重要分界。這條界線是指下列何者？",
              options: [
                { label: "A", text: "大興安嶺—太行山" },
                { label: "B", text: "崑崙山—祁連山" },
                { label: "C", text: "秦嶺—淮河" },
                { label: "D", text: "天山—陰山" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "秦嶺—淮河一線約與中國 1 月 0°C 等溫線及年降水量 750 mm 等雨線重合。",
                  "以此為界，南方屬副熱帶季風（冬季不結冰、稻作水運），北方屬溫帶季風（冬季結冰、旱作陸運）。"
                ],
                conceptBasis: "秦嶺—淮河是中國東部南、北方自然與人文景觀的核心分界線。",
                formula: "秦嶺—淮河 ＝ 1 月 0°C ＋ 年雨量 750 mm ＋ 南稻北麥",
                optionAnalysis: {
                  A: "錯誤：大興安嶺—太行山為第二、三級階梯分界山脈。",
                  B: "錯誤：崑崙山—祁連山為第一、二級階梯分界山脈。",
                  C: "正確：秦嶺—淮河精準對應 1 月 0°C 與 750 mm 氣候界線。",
                  D: "錯誤：天山位於新疆中部，陰山位於內蒙古，非南北季風界線。"
                }
              }
            },
            {
              id: "jh8-1-u2-q3",
              unitId: "jh8-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "黃河地上懸河成因與治理",
              stem: "黃河下游流經華北平原時，河床高於兩側地面數公尺，形成危險的「地上懸河」。若要從根本上減輕黃河下游的泥沙淤積，最關鍵的治本措施應在何處進行何種工作？",
              options: [
                { label: "A", text: "青藏高原源頭區大規模抽取地下水" },
                { label: "B", text: "中游黃土高原推行植樹造林與水土保持" },
                { label: "C", text: "下游華北平原持續圍湖造田擴大耕地" },
                { label: "D", text: "出海口全面封堵河道防止海水倒灌" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "黃河泥沙主要來自中游土質疏鬆、植被稀疏的「黃土高原」受夏季暴雨沖刷。",
                  "治本之道為在中游黃土高原進行植樹種草、修築梯田與水土保持，減少泥沙入河。"
                ],
                conceptBasis: "黃河下游懸河的根本泥沙來源為中游黃土高原的水土流失。",
                formula: "治黃根本：中游黃土高原水土保持（植樹造林）",
                optionAnalysis: {
                  A: "錯誤：源頭抽地下水無法減少泥沙，且會破壞高原生態與水量。",
                  B: "正確：穩定黃土高原植被可大幅降低泥沙沖刷量，為治本關鍵。",
                  C: "錯誤：圍湖造田會削弱蓄洪能力且與長江中游問題相關，非治沙良方。",
                  D: "錯誤：封堵出海口會使洪水與泥沙無處宣洩，釀成更大災難。"
                }
              }
            },
            {
              id: "jh8-1-u2-q4",
              unitId: "jh8-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "中國三大經濟帶與資源跨區調配",
              stem: "中國推動「西氣東輸」與「西電東送」等大型能源工程，將新疆塔里木盆地的天然氣與西南高山的水力電力輸送至長江三角洲與珠江三角洲。這類工程主要反映中國哪一項區域空間特徵？",
              options: [
                { label: "A", text: "西部人口過於密集，能源無法在當地消耗" },
                { label: "B", text: "東部礦產與水力資源最為豐富，但缺乏港口" },
                { label: "C", text: "自然資源分布與經濟產業重心在空間上呈現東西不均" },
                { label: "D", text: "中國所有農業區皆集中於第一級階梯青藏高原" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "西部經濟帶蘊藏豐富油氣、煤炭與水力資源，但工業與消費市場規模較小。",
                  "東部沿海經濟發達、能源需求極大但本地能源短缺，故須透過跨區調配互補。"
                ],
                conceptBasis: "中國能源分布「西多東少」，經濟需求「東高西低」，促成西氣東輸與西電東送。",
                formula: "西部能源豐富 ＋ 東部市場龐大 → 跨區調配互補",
                optionAnalysis: {
                  A: "錯誤：西部地廣人稀，人口遠少於東部。",
                  B: "錯誤：東部沿海海運港口極發達，但能源礦產相對匱乏。",
                  C: "正確：資源與經濟中心空間錯位，是能源東送工程的根本原因。",
                  D: "錯誤：青藏高原氣候高寒，主要農業區集中於東部第三級階梯平原。"
                }
              }
            },
            {
              id: "jh8-1-u2-q5",
              unitId: "jh8-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・乾燥區土壤鹽鹼化機制 [超綱延伸]",
              stem: "[超綱延伸] 新疆某綠洲農區近年為了提高棉花產量，大量引用融雪水進行漫灌，卻未興建完善排水溝渠。數年後農民發現表土出現白色結晶，棉花產量驟減。造成此環境災害的關鍵地理機制為何？",
              options: [
                { label: "A", text: "過量灌溉導致冰川融化速度減緩，農地結冰" },
                { label: "B", text: "地下水位上升配合強烈蒸發，毛細作用將鹽分帶至地表累積" },
                { label: "C", text: "夏季東南季風過強，將太平洋海水鹽分吹入塔里木盆地" },
                { label: "D", text: "棉花生長過度吸收土壤中的鈣鹽，使土壤酸鹼值劇降" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "乾燥氣候區蒸發量遠大於降水量，不當漫灌且排水不良會使地下水位上升。",
                  "土壤毛細作用將含鹽地下水吸升至表層，水分蒸發後留下白色鹽類結晶，即為「土壤鹽鹼化」。"
                ],
                conceptBasis: "[超綱延伸] 乾燥與半乾燥區不當灌溉最易引發次生土壤鹽鹼化，應改採滴灌與排鹽工程。",
                formula: "大水漫灌 ＋ 排水不良 ＋ 高蒸發 → 毛細作用上提鹽分 → 鹽鹼化",
                optionAnalysis: {
                  A: "錯誤：灌溉不會使冰川減緩融化或導致農地常年結冰。",
                  B: "正確：精準說明乾燥區土壤鹽鹼化的物理水文機制。",
                  C: "錯誤：塔里木盆地深居內陸，東南季風無法抵達。",
                  D: "錯誤：表土白色結晶是鹽分累積（鹽鹼化），非酸化現象。"
                }
              }
            },
            {
              id: "jh8-1-u2-q6",
              unitId: "jh8-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・黑河—騰衝線與區域發展 [超綱延伸]",
              stem: "[超綱延伸] 根據中國「黑河—騰衝線」（胡煥庸線）的空間統計，該線東南半壁占全國面積約 43% 卻承載約 94% 人口，且近九十年來此比例結構始終難以根本翻轉。此現象最主要受制於哪一項深層因素？",
              options: [
                { label: "A", text: "國家法律嚴格禁止民眾遷徙至西部省分居住" },
                { label: "B", text: "氣候水熱條件與地形起伏所決定的自然環境承載力差異" },
                { label: "C", text: "東南半壁全區皆屬於熱帶雨林氣候，全年無季節變化" },
                { label: "D", text: "西北半壁完全缺乏任何礦產與再生能源資源" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "黑河—騰衝線大致與 400 mm 等雨線及地勢階梯分布相呼應。",
                  "自然氣候（水熱條件）與地形決定了農業產出與都市供水上限，使人口分布呈現高度慣性。"
                ],
                conceptBasis: "[超綱延伸] 區域自然環境承載力（地形、降水、氣溫）是胡煥庸線長期穩定的底層制約。",
                formula: "水熱條件 ＋ 地形平坦度 ＝ 環境承載力 → 決定人口密度格局",
                optionAnalysis: {
                  A: "錯誤：政府反而推動西部大開發鼓勵人才與資金西進，非法律禁止。",
                  B: "正確：氣候與地形決定的水資源及環境承載力是長期格局主因。",
                  C: "錯誤：東南半壁主要為副熱帶與溫帶季風氣候，四季分明。",
                  D: "錯誤：西北蘊藏豐富石油、天然氣、風能與太陽能，並非缺乏資源。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 3: jh8-1-u3 (Ch3 公民) ==================== */
        {
          id: "jh8-1-u3",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中社會",
          track: "公民",
          code: "Ch3",
          title: "政黨政治、選舉投票、公共政策與政府財政",
          subtitle: "選舉四原則、單一選區兩票制與公投、量能／受益課稅原則與外部效果",
          examTags: ["選舉四原則", "單一選區兩票制", "公民投票 18 歲", "量能與受益課稅", "外部效果", "利益團體與政黨"],
          summary:
            "本單元聚焦民主國家的政治參與與政府經濟職能：認識政黨與利益團體的差異、選舉權（20 歲）與公投權（18 歲）的規範、選舉四大原則及我國立法委員「單一選區兩票制」；並解析政府如何透過租稅（量能課稅與受益課稅）籌措財政、編列預算提供公共財，以及運用課稅與補貼矯正市場失靈的「外部效果」。",
          seniorBridge: {
            title: "高中銜接：選舉制度並立與聯立制、外部性內部化與租稅轉嫁",
            desc: "八上選舉四原則、兩票制門檻與外部效果，直接銜接高中公民「選舉制度與政黨體系」及「市場失靈與政府干預」。",
            href: "../../civics/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記我國選舉四原則、選舉權（20 歲）與公投權（18 歲）年齡區分，以及政黨與利益團體的核心差異。",
              quickCheck: "政黨會「提名候選人參選」爭取執政，利益團體則透過遊說、請願影響政策而不直接推派候選人執政。",
              keyPoints: [
                {
                  heading: "選舉四原則、投票年齡與政黨政治",
                  content:
                    "民主國家透過定期改選落實主權在民，我國選舉須遵守四大原則：(1)「普通原則」：凡符合憲法規定年齡與國籍之公民皆有選舉權，不因性別、財產、學歷受限；(2)「平等原則」：一人一票、票票等值；(3)「直接原則」：選民親自投票，不得委託他人代投；(4)「無記名原則」：秘密投票，選票不署名，保障選民自由意志。須特別注意我國現行法定年齡：**公職人員選舉權為憲法規定年滿 20 歲**（且須於選舉區居住滿 4 個月），而**公民投票（公投）權為年滿 18 歲**！在政治參與組織上，「政黨」以理念匯集民意並提名候選人參選、爭取執政；「利益團體」（如環保聯盟、工會）則針對特定議題進行遊說、陳情或連署，不以執政為目的。",
                  formula: "選舉權：20 歲（憲法）　｜　公投權：18 歲（公投法）　｜　四原則：普通・平等・直接・無記名",
                  svgCaption: "我國選舉四大原則與政黨／利益團體對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="選舉四原則與投票年齡圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">民主選舉四大原則與我國投票年齡規範</text>
  <rect x="20" y="44" width="212" height="46" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="126" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">普通原則</text>
  <text x="126" y="81" text-anchor="middle" font-size="10.5" fill="#1e3a8a">不因財產、性別、學歷受限</text>
  <rect x="248" y="44" width="212" height="46" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="354" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">平等原則</text>
  <text x="354" y="81" text-anchor="middle" font-size="10.5" fill="#065f46">一人一票・每張選票價值相等</text>
  <rect x="20" y="102" width="212" height="46" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">直接原則</text>
  <text x="126" y="139" text-anchor="middle" font-size="10.5" fill="#78350f">須親自圈選投票・不可代投</text>
  <rect x="248" y="102" width="212" height="46" rx="6" fill="#faf5ff" stroke="#a855f7"/>
  <text x="354" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7e22ce">無記名原則</text>
  <text x="354" y="139" text-anchor="middle" font-size="10.5" fill="#581c87">秘密投票・禁亮票與署名</text>
  <g class="svg-anno">
    <rect x="20" y="164" width="212" height="74" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="126" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">公職人員選舉權：20 歲</text>
    <text x="126" y="206" text-anchor="middle" font-size="10.5" fill="#7f1d1d">總統、立委、縣市長與議員</text>
    <text x="126" y="224" text-anchor="middle" font-size="10.5" fill="#7f1d1d">（憲法第 130 條規定）</text>
    <rect x="248" y="164" width="212" height="74" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="354" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">公民投票（公投）權：18 歲</text>
    <text x="354" y="206" text-anchor="middle" font-size="10.5" fill="#166534">針對重大公共政策直接表決</text>
    <text x="354" y="224" text-anchor="middle" font-size="10.5" fill="#166534">（公民投票法規定）</text>
  </g>
</svg>`
                },
                {
                  heading: "立法委員單一選區兩票制與公投",
                  content:
                    "我國立法委員總席次為 113 席，任期 4 年，採用「單一選區兩票制」。每位符合資格的選民會領取兩張選票：第一張票投給「區域（或原住民）候選人」，每個區域選區僅選出最高票的 1 位當選人（共 73 席區域＋6 席原住民）；第二張票為「政黨票」，投給認同的政黨，用以分配 34 席「全國不分區及僑居國外國民立法委員」，且政黨得票率須達 **5% 以上**（政黨門檻）才能參與不分區席次分配，以防止小黨林立造成議事癱瘓。此外，公民亦可透過「公民投票」直接對法律複決或重大政策表達意見，彌補代議政治之不足。",
                  formula: "立委 113 席 ＝ 區域 73 ＋ 原住民 6 ＋ 不分區 34（政黨票須達 5% 門檻）",
                  svgCaption: "我國立法委員單一選區兩票制席次結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單一選區兩票制結構圖">
  <defs>
    <marker id="jhso8-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="jhso8-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">我國立法委員選舉：單一選區兩票制（113 席）</text>
  <rect x="172" y="40" width="136" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">年滿 20 歲選民</text>
  <line x1="206" y1="72" x2="128" y2="100" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhso8-u3-m1)"/>
  <line x1="274" y1="72" x2="352" y2="100" stroke="#047857" stroke-width="2" marker-end="url(#jhso8-u3-m2)"/>
  <g class="svg-anno">
    <rect x="22" y="106" width="208" height="92" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="126" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">第一票：候選人票</text>
    <text x="126" y="150" text-anchor="middle" font-size="10.5" fill="#1e3a8a">單一選區相對多數決（選 1 人）</text>
    <text x="126" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">區域 73 席 ＋ 原住民 6 席</text>
    <text x="126" y="188" text-anchor="middle" font-size="10.5" fill="#475569">有利大黨・選民認識在地代表</text>
    <rect x="250" y="106" width="208" height="92" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="354" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">第二票：政黨票</text>
    <text x="354" y="150" text-anchor="middle" font-size="10.5" fill="#065f46">依政黨得票比例分配席次</text>
    <text x="354" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">全國不分區 34 席</text>
    <text x="354" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">門檻：得票率須達 5% 以上</text>
  </g>
  <rect x="44" y="210" width="392" height="30" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">兩票分開計算（並立制）：可投甲黨區域候選人＋乙黨政黨票（分裂投票）</text>
</svg>`
                }
              ]
            },
            standard: {
              focus: "區分政府租稅的量能課稅與受益課稅原則，並掌握外部成本與外部效益的矯正手段。",
              quickCheck: "所得越高稅率越高屬「量能課稅」（累進稅率）；使用者付費（如高速公路通行費、規費）屬「受益原則」。",
              keyPoints: [
                {
                  heading: "政府財政收入與量能／受益課稅原則",
                  content:
                    "政府提供國防、治安、路燈、公園等「公共財」（具共享性、難以排他）並推動社會福利，須仰賴財政收入，其中最穩定且最主要的來源為「租稅」（另包含公營事業盈餘、規費、罰款與舉債）。政府課稅須講求租稅公平，主要依兩大原則：(1)「量能課稅原則（負擔能力原則）」：所得或財產越多者負擔較高稅額，典型代表為我國「綜合所得稅」採「累進稅率」（5%～40%），有助於縮小貧富差距、達成所得重分配；(2)「受益原則（使用者付費）」：享受政府特定服務者依受益程度繳費，如汽機車燃料使用費、國道通行費、辦護照規費、健保費或垃圾隨袋徵收專用袋費。",
                  formula: "量能課稅（累進稅率・綜所稅）→ 縮小貧富差距　｜　受益原則（規費・通行費）→ 使用者付費",
                  svgCaption: "政府財政收入結構與兩大課稅公平原則圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="政府財政與量能受益課稅原則圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">政府租稅公平兩大原則：量能課稅 vs 受益原則</text>
  <rect x="20" y="48" width="212" height="148" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="126" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">量能課稅原則</text>
  <g class="svg-anno">
    <text x="126" y="98" text-anchor="middle" font-size="10.5" fill="#1e3a8a">核心：依納稅能力高低課徵</text>
    <text x="126" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">實例：綜合所得稅（累進稅率）</text>
    <text x="126" y="144" text-anchor="middle" font-size="10.5" fill="#1e3a8a">實例：遺產稅・贈與稅</text>
    <text x="126" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">功能：促進所得重分配</text>
  </g>
  <rect x="248" y="48" width="212" height="148" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">受益原則（使用者付費）</text>
  <g class="svg-anno">
    <text x="354" y="98" text-anchor="middle" font-size="10.5" fill="#78350f">核心：誰享受服務誰付費</text>
    <text x="354" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">實例：國道通行費・燃料費</text>
    <text x="354" y="144" text-anchor="middle" font-size="10.5" fill="#78350f">實例：護照規費・專用垃圾袋</text>
    <text x="354" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">功能：避免公共資源遭浪費</text>
  </g>
  <rect x="34" y="210" width="412" height="32" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">租稅為政府最主要且穩定之財源，用於支應公共財與社會福利</text>
</svg>`
                },
                {
                  heading: "外部效果（外部成本與外部效益）與政府介入",
                  content:
                    "當某人的生產或消費行為，對「未參與該交易的第三者」產生未經補償的損害或未付費的好處時，稱為「外部效果」（外部性）。(1)「外部成本（負外部性）」：對第三者造成損害卻未支付代價，如工廠排放廢水廢氣、深夜改裝車噪音、抽二手菸；政府可透過「課徵汙染稅（如碳費、空汙費）、開罰鍰、訂定法規管制」將外部成本內部化，迫使汙染者負擔真實社會成本。(2)「外部效益（正外部性）」：對第三者帶來好處卻未獲得報酬，如民眾自費接種流感疫苗（形成群體免疫）、社區屋頂綠化、企業研發開放技術；因個人收益低於社會總收益常導致供給不足，政府可透過「發放補助、減稅或公費提供」加以鼓勵。",
                  formula: "外部成本（汙染・噪音）→ 課稅／罰鍰／管制　｜　外部效益（疫苗・綠化）→ 補助／減稅",
                  svgCaption: "外部成本與外部效益之政府矯正機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="外部成本與外部效益矯正機制圖">
  <defs>
    <marker id="jhso8-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhso8-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">市場失靈：外部效果與政府內部化對策</text>
  <rect x="20" y="48" width="194" height="82" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="117" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">外部成本（負外部性）</text>
  <text x="117" y="92" text-anchor="middle" font-size="10.5" fill="#7f1d1d">工廠排廢氣・二手菸・噪音</text>
  <text x="117" y="112" text-anchor="middle" font-size="10.5" fill="#7f1d1d">第三者受害卻未獲補償</text>
  <line x1="216" y1="89" x2="262" y2="89" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso8-u3-m3)"/>
  <g class="svg-anno">
    <rect x="268" y="48" width="192" height="82" rx="8" fill="#fff7ed" stroke="#ea580c"/>
    <text x="364" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">政府矯正對策</text>
    <text x="364" y="94" text-anchor="middle" font-size="10.5" fill="#9a3412">課徵空汙費／碳費</text>
    <text x="364" y="114" text-anchor="middle" font-size="10.5" fill="#9a3412">法規管制與開罰（內部化）</text>
  </g>
  <rect x="20" y="148" width="194" height="82" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="117" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">外部效益（正外部性）</text>
  <text x="117" y="192" text-anchor="middle" font-size="10.5" fill="#065f46">接種疫苗・社區綠美化</text>
  <text x="117" y="212" text-anchor="middle" font-size="10.5" fill="#065f46">第三者受益卻未付費</text>
  <line x1="216" y1="189" x2="262" y2="189" stroke="#16a34a" stroke-width="2" marker-end="url(#jhso8-u3-m4)"/>
  <g class="svg-anno">
    <rect x="268" y="148" width="192" height="82" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
    <text x="364" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">政府鼓勵對策</text>
    <text x="364" y="194" text-anchor="middle" font-size="10.5" fill="#166534">發放現金補貼或減稅</text>
    <text x="364" y="214" text-anchor="middle" font-size="10.5" fill="#166534">公費提供以增加社會供給</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 比較單一選區兩票制中的「並立制（台灣）」與「聯立制（德國）」席次算法差異，並解析累進稅率之「分段累進」正確計稅法。",
              quickCheck: "[超綱延伸] 並立制兩票分開算、總席次有利大黨；聯立制以政黨票比例決定各黨總席次，較能反映小黨民意。累進稅率僅對「超過級距的部分」採高稅率。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 兩票制比較：台灣並立制 vs 德國聯立制",
                  content:
                    "同樣稱為「單一選區兩票制」，不同國家在合併計算總席次時分為「並立制」與「聯立制」。我國與日本採「並立制」：區域席次與政黨票不分區席次**各自獨立計算後相加**，例如某大黨在區域贏得 45 席、政黨票 40% 分得 14 席，總席次即為 59 席；此制會放大第一大黨的席次優勢（選票與席次比例落差較大），有利於穩定執政但較不利小黨。德國則採「聯立制」：先依政黨票得票率決定某政黨在國會**應得的總席次**，扣除其已贏得的區域席次後，再由不分區名單補足差額；因此聯立制各政黨總席次高度貼近政黨票比例，較容易形成多黨聯合內閣。",
                  formula: "並立制（台灣）：總席次 ＝ 區域席次 ＋ 不分區席次　｜　聯立制（德國）：總席次 ≈ 總席次 × 政黨得票率",
                  svgCaption: "[超綱延伸] 並立制與聯立制總席次計算比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="並立制與聯立制席次計算比較圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">兩票制席次算法：台灣並立制 vs 德國聯立制</text>
  <rect x="34" y="42" width="412" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">假設國會共 100 席（區域 60＋不分區 40），甲黨贏區域 40 席、政黨票 50%</text>
  <rect x="20" y="90" width="212" height="148" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="126" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">台灣：並立制（分開加總）</text>
  <g class="svg-anno">
    <text x="126" y="140" text-anchor="middle" font-size="11" fill="#1e3a8a">區域當選：40 席</text>
    <text x="126" y="162" text-anchor="middle" font-size="11" fill="#1e3a8a">不分區：40 × 50% ＝ 20 席</text>
    <text x="126" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">甲黨總席次 ＝ 60 席</text>
    <text x="126" y="216" text-anchor="middle" font-size="10.5" fill="#475569">結果：放大優勢，有利大黨</text>
  </g>
  <rect x="248" y="90" width="212" height="148" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="354" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">德國：聯立制（總量分配）</text>
  <g class="svg-anno">
    <text x="354" y="140" text-anchor="middle" font-size="11" fill="#065f46">應得總席次：100 × 50% ＝ 50 席</text>
    <text x="354" y="162" text-anchor="middle" font-size="11" fill="#065f46">不分區補足：50 − 40 ＝ 10 席</text>
    <text x="354" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">甲黨總席次 ＝ 50 席</text>
    <text x="354" y="216" text-anchor="middle" font-size="10.5" fill="#475569">結果：貼近政黨票，有利小黨</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 累進稅率之「分段累進」與累進差額計算",
                  content:
                    "我國綜合所得稅採「超額累進稅率」（分段課稅），並非所得一跨過級距就把「全部所得」乘以較高稅率！例如假設所得淨額 50 萬元以下稅率 5%，超過 50 萬元至 120 萬元部分稅率 12%。若某人所得淨額為 80 萬元，應納稅額應分段計算：前 50 萬元課 5%（2.5 萬元），超過的 30 萬元（80 − 50）才課 12%（3.6 萬元），合計應納 6.1 萬元（而非 80 × 12% ＝ 9.6 萬元）。實務上亦可用「所得淨額 × 最高邊際稅率 − 累進差額」快速計算，確保稅後實得所得不會因加薪而反降。",
                  formula: "應納稅額 ＝ 分段累計稅額 ＝ 所得淨額 × 適用稅率 − 累進差額",
                  svgCaption: "[超綱延伸] 綜合所得稅分段累進課稅階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="綜合所得稅分段累進計算圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">超額累進稅率：分段課稅示意（以 80 萬為例）</text>
  <line x1="56" y1="186" x2="436" y2="186" stroke="#334155" stroke-width="1.8"/>
  <line x1="56" y1="186" x2="56" y2="54" stroke="#334155" stroke-width="1.8"/>
  <text x="48" y="64" text-anchor="end" font-size="10.5" fill="#334155">稅率</text>
  <text x="444" y="190" font-size="10.5" fill="#334155">所得</text>
  <rect x="58" y="140" width="180" height="45" fill="#93c5fd" stroke="#2563eb"/>
  <rect x="238" y="96" width="110" height="89" fill="#fca5a5" stroke="#dc2626"/>
  <text x="148" y="167" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">前 50 萬 × 5%</text>
  <text x="293" y="145" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">超額 30 萬 × 12%</text>
  <text x="58" y="204" text-anchor="middle" font-size="10.5" fill="#475569">0</text>
  <text x="238" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">50 萬</text>
  <text x="348" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">80 萬</text>
  <g class="svg-anno">
    <text x="148" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">稅額 ＝ 2.5 萬</text>
    <text x="293" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">稅額 ＝ 3.6 萬</text>
    <rect x="64" y="216" width="352" height="28" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">總應納稅額 ＝ 2.5 ＋ 3.6 ＝ 6.1 萬元（絕非 80 × 12% ＝ 9.6 萬）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "政黨 vs 利益團體",
              subtitle: "兩者皆參與公共事務，但核心目標截然不同",
              headers: ["比較項目", "政黨", "利益團體（壓力團體）"],
              rows: [
                ["核心目標", "提名候選人參選、爭取執政權", "影響政府公共政策，不以執政為目的"],
                ["關注面向", "涵蓋國防、經濟、教育等全面性政策", "聚焦特定議題（如環保、勞工、消費者權益）"],
                ["運作方式", "推薦候選人、籌組黨團、提出競選政見", "遊說民代、陳情請願、發起連署或社會運動"]
              ],
              tip: "判斷關鍵：看該組織是否「提名候選人參加公職選舉以爭取執政」，若是則為政黨，否則為利益團體。"
            },
            {
              title: "我國重要政治與法律年齡整理",
              subtitle: "民法已下修 18 歲成年，但選舉權仍為 20 歲！",
              headers: ["權利或責任項目", "法定年齡門檻", "法源依據"],
              rows: [
                ["公職人員選舉權", "年滿 20 歲", "中華民國憲法第 130 條"],
                ["公民投票（公投）權", "年滿 18 歲", "公民投票法"],
                ["民法成年（完全行為能力）", "年滿 18 歲（2023 年施行）", "民法第 12 條"],
                ["完全刑事責任年齡", "年滿 18 歲", "中華民國刑法第 18 條"]
              ],
              tip: "會考必考陷阱：滿 18 歲已可投「公投」、可獨立簽約結婚，但還「不能」投票選總統、立委或縣市長（須滿 20 歲）！"
            }
          ],
          questions: [
            {
              id: "jh8-1-u3-q1",
              unitId: "jh8-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選舉四原則實務情境判斷",
              stem: "九合一地方選舉當日，阿明進入投票所圈選完選票後，因為太興奮而在走出圈票處時高舉選票向排隊的鄰居展示自己投給幾號候選人，隨即遭到選務人員制止並通知警方處理。阿明的行為違反了哪一項選舉原則？",
              options: [
                { label: "A", text: "普通原則" },
                { label: "B", text: "平等原則" },
                { label: "C", text: "直接原則" },
                { label: "D", text: "無記名原則" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "無記名原則（秘密投票）旨在保障選民免於脅迫或賄選，投票內容不得公開出示。",
                  "阿明「亮票」向他人展示圈選內容，明確違反無記名原則且觸犯公職人員選舉罷免法。"
                ],
                conceptBasis: "無記名原則禁止在選票簽名、拍照或刻意亮票。",
                formula: "亮票・拍照・簽名 → 違反無記名原則（秘密投票）",
                optionAnalysis: {
                  A: "錯誤：普通原則指符合年齡國籍者皆有投票權，不設財產學歷門檻。",
                  B: "錯誤：平等原則指一人一票、票票等值。",
                  C: "錯誤：直接原則指必須親自投票，不得委託他人代投。",
                  D: "正確：亮票破壞投票秘密性，直接違反無記名原則。"
                }
              }
            },
            {
              id: "jh8-1-u3-q2",
              unitId: "jh8-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "我國投票年齡與公投區辨",
              stem: "就讀大學一年級、剛滿 19 歲的小琪戶籍設在臺中市已滿 5 年。今年底國內恰好同時舉辦「全國性公民投票」與「立法委員選舉」，依法小琪可以行使下列哪一項權利？",
              options: [
                { label: "A", text: "兩項皆可投票，因為她已滿 18 歲成年" },
                { label: "B", text: "僅可參加全國性公民投票，尚不能參加立法委員選舉投票" },
                { label: "C", text: "僅可參加立法委員選舉投票，尚不能參加全國性公民投票" },
                { label: "D", text: "兩項皆不可投票，皆須年滿 20 歲" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依我國現行法規：公民投票權年齡門檻為 18 歲；公職人員選舉權（如立委、總統）依憲法仍為 20 歲。",
                  "小琪滿 19 歲，故可參與公投，但尚不具立委選舉投票資格。"
                ],
                conceptBasis: "區分憲法選舉權（20 歲）與公投法投票權（18 歲）的差異。",
                formula: "19 歲：≧ 18 歲（可投公投）但 ＜ 20 歲（不可投公職選舉）",
                optionAnalysis: {
                  A: "錯誤：民法 18 歲成年不等於憲法選舉權下修，選舉權仍須滿 20 歲。",
                  B: "正確：滿 18 歲具公投權，但未滿 20 歲不可投立法委員選票。",
                  C: "錯誤：將選舉權與公投權年齡門檻顛倒。",
                  D: "錯誤：公投權已於修法後下修至 18 歲。"
                }
              }
            },
            {
              id: "jh8-1-u3-q3",
              unitId: "jh8-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "量能課稅與受益原則辨析",
              stem: "某市政府為改善市區停車位遭長期占用問題，宣布全面實施路邊停車格按小時收費，並推行垃圾專用袋隨袋徵收，讓倒較多垃圾的民眾支付較高處理費。上述兩項財政措施最主要落實哪一項課稅／收費原則？",
              options: [
                { label: "A", text: "量能課稅原則" },
                { label: "B", text: "受益原則（使用者付費）" },
                { label: "C", text: "所得重分配原則" },
                { label: "D", text: "租稅轉嫁原則" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "路邊停車按時收費與垃圾隨袋徵收，皆是依照民眾「實際使用公共資源或清運服務的多寡」計費。",
                  "此即「受益原則（使用者付費）」，能有效減少資源浪費與垃圾量。"
                ],
                conceptBasis: "受益原則強調誰使用政府特定服務就由誰按量付費，不同於依所得高低課徵的量能原則。",
                formula: "停車費・專用垃圾袋・通行費 ＝ 受益原則（使用者付費）",
                optionAnalysis: {
                  A: "錯誤：量能課稅依納稅人所得或財產多寡課徵（如綜合所得稅）。",
                  B: "正確：依使用時數與垃圾量付費，屬於典型的受益原則。",
                  C: "錯誤：所得重分配主要是累進所得稅搭配社會福利的功能。",
                  D: "錯誤：租稅轉嫁指納稅人將稅負透過價格轉由他人承擔，非此處收費原則。"
                }
              }
            },
            {
              id: "jh8-1-u3-q4",
              unitId: "jh8-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "外部效果與政府矯正措施",
              stem: "每年秋冬流感季前，衛生福利部皆編列預算提供學童、長者及高風險族群免費公費接種流感疫苗，以降低社區大規模傳染風險。從經濟學角度分析，政府提供公費疫苗主要是因為接種疫苗具有何種特性？",
              options: [
                { label: "A", text: "外部成本，須透過補貼消除汙染" },
                { label: "B", text: "外部效益，政府補貼可鼓勵更多人接種以增進社會福祉" },
                { label: "C", text: "受益原則，未接種者應繳納高額罰鍰" },
                { label: "D", text: "自然獨占，市場完全無法生產疫苗" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "個人接種疫苗不僅保護自己，也能減少病毒傳播、保護周遭未接種者（群體免疫），此為「外部效益」。",
                  "因個人未計入對他人的好處而可能接種意願不足，政府透過公費補貼提高接種率，擴大社會整體利益。"
                ],
                conceptBasis: "具有正外部性（外部效益）的行為，政府常以公費提供或補助加以鼓勵。",
                formula: "接種疫苗 → 群體免疫（外部效益）→ 政府公費補助",
                optionAnalysis: {
                  A: "錯誤：接種疫苗對他人帶來好處，是外部效益而非外部成本。",
                  B: "正確：群體免疫屬典型外部效益，公費提供可解決自費供給不足問題。",
                  C: "錯誤：公費疫苗是由政府財政支應，非使用者付費或開罰。",
                  D: "錯誤：疫苗可由民間藥廠生產，並非自然獨占。"
                }
              }
            },
            {
              id: "jh8-1-u3-q5",
              unitId: "jh8-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・並立制與聯立制席次計算 [超綱延伸]",
              stem: "[超綱延伸] 假設某國國會共有 100 席（區域 60 席＋政黨不分區 40 席），且不設政黨門檻。某次大選中，甲黨在區域選區拿下 36 席，在政黨票中獲得 40% 得票率。若該國分別採用「台灣現行並立制」與「德國聯立制」，甲黨最終獲得的國會總席次各為多少席？",
              options: [
                { label: "A", text: "並立制 52 席；聯立制 40 席" },
                { label: "B", text: "並立制 40 席；聯立制 52 席" },
                { label: "C", text: "並立制 52 席；聯立制 52 席" },
                { label: "D", text: "並立制 76 席；聯立制 40 席" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "並立制（兩票分開計算相加）：區域 36 席 ＋ 不分區（40 × 40% ＝ 16 席）＝ 52 席。",
                  "聯立制（依政黨票比例決定總席次）：總席次 100 × 40% ＝ 40 席（區域已得 36 席，不分區僅再補 4 席）。"
                ],
                conceptBasis: "[超綱延伸] 並立制兩票獨立加總，易放大區域強勢政黨的總席次；聯立制以政黨票比例為總席次上限。",
                formula: "並立制 ＝ 36 ＋ 16 ＝ 52 席　｜　聯立制 ＝ 100 × 40% ＝ 40 席",
                optionAnalysis: {
                  A: "正確：並立制得 52 席，聯立制依政黨票 40% 得 40 席。",
                  B: "錯誤：將並立制與聯立制的計算結果顛倒。",
                  C: "錯誤：忽略聯立制會以政黨票比例決定總席次。",
                  D: "錯誤：並立制誤將 40% 直接乘以 100 席再加區域 36 席。"
                }
              }
            },
            {
              id: "jh8-1-u3-q6",
              unitId: "jh8-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・超額累進稅率分段計稅 [超綱延伸]",
              stem: "[超綱延伸] 假設某國綜合所得稅採分段超額累進稅率：所得淨額 60 萬元以下課徵 5%，超過 60 萬元至 120 萬元部分課徵 12%。若林先生今年所得淨額為 100 萬元，請問其今年應納所得稅額為何？",
              options: [
                { label: "A", text: "5.0 萬元" },
                { label: "B", text: "7.8 萬元" },
                { label: "C", text: "12.0 萬元" },
                { label: "D", text: "10.2 萬元" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "第一段（0～60 萬元）：60 × 5% ＝ 3.0 萬元。",
                  "第二段（超過 60 萬元的 40 萬元）：(100 − 60) × 12% ＝ 40 × 12% ＝ 4.8 萬元。",
                  "合計應納稅額 ＝ 3.0 ＋ 4.8 ＝ 7.8 萬元。"
                ],
                conceptBasis: "[超綱延伸] 超額累進稅率僅對超過級距門檻的「超額部分」套用較高邊際稅率。",
                formula: "稅額 ＝ 60 × 5% ＋ (100 − 60) × 12% ＝ 3.0 ＋ 4.8 ＝ 7.8 萬元",
                optionAnalysis: {
                  A: "錯誤：將全部 100 萬元皆以 5% 計算，漏計超額部分 12%。",
                  B: "正確：分段計算前 60 萬繳 3 萬、後 40 萬繳 4.8 萬，共 7.8 萬元。",
                  C: "錯誤：誤將全部 100 萬元直接乘以 12%，忽略超額累進的分段原則。",
                  D: "錯誤：超額金額或乘法計算失誤。"
                }
              }
            }
          ]
        }
      ]
    },

    /* ==================== Semester 2: jh8-2 (八下) ==================== */
    {
      semesterId: "jh8-2",
      semesterLabel: "八下",
      bookTitle: "國中社會八下：宋元明清民國、亞洲區域地理與民刑法責",
      units: [
        /* ==================== Unit 4: jh8-2-u1 (Ch4 歷史) ==================== */
        {
          id: "jh8-2-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中社會",
          track: "歷史",
          code: "Ch4",
          title: "宋元商業、明清海禁與近代東亞變局",
          subtitle: "宋紙幣市舶司與元跨歐亞、鄭和與白銀流入、鴉片戰爭自強維新、辛亥革命與當代東亞",
          examTags: ["宋代交子與市舶司", "元朝跨歐亞交流", "鄭和與白銀流入", "鴉片戰爭南京條約", "自強運動與戊戌維新", "辛亥革命"],
          summary:
            "本單元縱覽十世紀至二十世紀東亞從商業繁榮、海洋互動到近代劇變的歷程：宋代重文輕武但商業科技鼎盛（交子、市舶司、印刷指南針火藥），元代建立橫跨歐亞的大帝國促進東西交流；明初鄭和下西洋後轉趨海禁，卻在大航海時代因絲瓷茶出口吸引美洲白銀大量流入；清代中葉起遭逢鴉片戰爭等列強衝擊，歷經自強運動、戊戌維新、辛亥革命建立中華民國，最終走向現代東亞格局。",
          seniorBridge: {
            title: "高中銜接：16 世紀白銀全球貿易網與東亞近代化比較",
            desc: "八下美洲白銀流入明清與自強／維新／革命三階段，直接銜接高中歷史「全球化與白銀帝國」及「清末民初近代化轉型」。",
            href: "../../history/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握宋代商業與科技成就、元朝跨歐亞交流，以及明初鄭和下西洋與明清海禁政策。",
              quickCheck: "北宋四川出現世界最早紙幣「交子」，設「市舶司」管理海貿；明初「鄭和下西洋」最遠抵非洲東岸，宣揚國威。",
              keyPoints: [
                {
                  heading: "宋代商業科技繁榮與元朝跨歐亞交流",
                  content:
                    "宋代為防範唐末五代藩鎮割據，採「強幹弱枝、重文輕武」政策，文人透過科舉躍居政治核心，形成平民社會與士大夫文化，但對外軍事相對弱勢（與遼、西夏、金對峙，靖康之禍後南遷為南宋）。經濟上，宋代打破唐代坊市隔離與宵禁限制，商業空前繁榮，北宋四川出現世界最早紙幣「交子」，海外貿易發達並在廣州、泉州等地設「市舶司」徵稅；科技方面，畢昇發明「活字印刷術」，指南針用於航海，火藥用於軍事，三大發明經由阿拉伯人與蒙古西征傳入歐洲，深刻改寫世界史。元朝建立橫跨歐亞的龐大帝國，廣設驛站保障商旅安全，義大利商人「馬可波羅」來華並留下遊記，激起日後歐洲人對東方的嚮往。",
                  formula: "宋代：交子＋市舶司＋三大發明（活字・指南針・火藥）　｜　元朝：驛站＋馬可波羅",
                  svgCaption: "宋元商業科技創新與跨歐亞文化傳播圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宋元商業科技與歐亞交流圖解">
  <defs>
    <marker id="jhso8-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">宋代商業科技突破與元代歐亞大交流</text>
  <rect x="20" y="48" width="194" height="148" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="117" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">宋代（經濟科技巔峰）</text>
  <g class="svg-anno">
    <text x="117" y="96" text-anchor="middle" font-size="10.5" fill="#1e3a8a">商業：打破坊市・夜市繁榮</text>
    <text x="117" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">金融：北宋四川「交子」紙幣</text>
    <text x="117" y="140" text-anchor="middle" font-size="10.5" fill="#1e3a8a">海貿：設「市舶司」管理關稅</text>
    <text x="117" y="162" text-anchor="middle" font-size="10.5" fill="#1e3a8a">科技：活字印刷・指南針・火藥</text>
    <text x="117" y="184" text-anchor="middle" font-size="10.5" fill="#475569">南宋完成經濟重心南移</text>
  </g>
  <line x1="216" y1="122" x2="262" y2="122" stroke="#2563eb" stroke-width="2" marker-end="url(#jhso8-u4-m1)"/>
  <text x="239" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">西傳歐洲</text>
  <rect x="268" y="48" width="192" height="148" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="364" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">元朝（跨歐亞帝國）</text>
  <g class="svg-anno">
    <text x="364" y="96" text-anchor="middle" font-size="10.5" fill="#78350f">蒙古西征打通歐亞陸路</text>
    <text x="364" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">廣設驛站・商旅安全往來</text>
    <text x="364" y="140" text-anchor="middle" font-size="10.5" fill="#78350f">馬可波羅來華撰寫遊記</text>
    <text x="364" y="162" text-anchor="middle" font-size="10.5" fill="#78350f">伊斯蘭天文曆法傳入中國</text>
    <text x="364" y="184" text-anchor="middle" font-size="10.5" fill="#475569">三大發明助歐洲邁入近代</text>
  </g>
  <rect x="34" y="210" width="412" height="30" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">歷史意義：宋元海洋與陸路網絡將東亞深度連結至歐亞世界</text>
</svg>`
                },
                {
                  heading: "明初鄭和下西洋、海禁與白銀流入",
                  content:
                    "明太祖朱元璋廢除丞相制度以強化皇權，並實施「海禁」政策限制民間私自出海貿易。明成祖時為宣揚國威與尋找建文帝，於 1405～1433 年派遣「鄭和」七次下西洋，船隊規模龐大，最遠航行至紅海與非洲東岸，強化官方「朝貢貿易」，並促使許多華人移居南洋；然而因耗費過鉅，明廷最終停止遠航。十六世紀歐洲大航海時代來臨後，葡萄牙、西班牙與荷蘭商船湧入東亞，收購中國的絲綢、瓷器與茶葉，並以日本與中南美洲（如波托西銀礦）開採的「白銀」支付，導致大量白銀流入明清中國，帶動商品經濟繁榮與賦稅白銀化；清代前期則實施「一口通商」（僅限廣州十三行對歐貿易）以嚴格管制外商。",
                  formula: "鄭和下西洋（朝貢貿易・宣揚國威）　｜　大航海時代：絲瓷茶出口 ↔ 美洲白銀大量流入",
                  svgCaption: "明清海禁、鄭和航路與美洲白銀東流圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="明清鄭和下西洋與美洲白銀流入圖解">
  <defs>
    <marker id="jhso8-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#047857"/>
    </marker>
    <marker id="jhso8-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">明清海洋政策與 16 世紀全球白銀貿易</text>
  <rect x="20" y="46" width="440" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">明初官方遠航：鄭和七次下西洋（1405–1433）</text>
  <text x="240" y="90" text-anchor="middle" font-size="10.5" fill="#1e3a8a">目的：宣揚國威・朝貢貿易（厚往薄來）　｜　最遠抵非洲東岸・促華人移居南洋</text>
  <rect x="20" y="124" width="124" height="72" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="82" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">明清中國</text>
  <text x="82" y="172" text-anchor="middle" font-size="10.5" fill="#065f46">手工業強國</text>
  <rect x="336" y="124" width="124" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="398" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">歐洲・美洲</text>
  <text x="398" y="172" text-anchor="middle" font-size="10.5" fill="#78350f">馬尼拉大帆船</text>
  <line x1="146" y1="144" x2="332" y2="144" stroke="#047857" stroke-width="2" marker-end="url(#jhso8-u4-m2)"/>
  <line x1="332" y1="176" x2="146" y2="176" stroke="#b45309" stroke-width="2" marker-end="url(#jhso8-u4-m3)"/>
  <g class="svg-anno">
    <text x="240" y="137" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">出口：絲綢・瓷器・茶葉</text>
    <text x="240" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">流入：美洲與日本白銀（長期出超）</text>
    <rect x="34" y="210" width="412" height="30" rx="6" fill="#fef2f2" stroke="#f87171"/>
    <text x="240" y="229" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">清前中期採「廣州一口通商（十三行）」，成為日後中英貿易衝突導火線</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "梳理鴉片戰爭後的條約體系衝擊，比較自強運動、戊戌維新與辛亥革命的改革層次與歷史意義。",
              quickCheck: "鴉片戰爭《南京條約》開五口通商並割讓香港島；甲午戰敗宣告自強運動破產，促成戊戌維新與革命浪潮。",
              keyPoints: [
                {
                  heading: "鴉片戰爭、條約體系與清末自救改革",
                  content:
                    "英國為扭轉對華貿易逆差，大量走私鴉片導致中國白銀外流與國力衰弱；林則徐於廣東虎門銷煙引發 1840 年「鴉片戰爭」。清廷戰敗簽訂中國近代第一個不平等條約《南京條約》（割讓香港島、賠款、五口通商、協定關稅），隨後英法聯軍再迫使清廷開放更多口岸並容許公使駐京。面對列強威脅，曾國藩、李鴻章等人推動「自強運動（洋務運動）」，主張「師夷長技以制夷」，聚焦於「器物與軍事」層面（興建江南製造局、福州船政局、北洋艦隊），但因缺乏政治制度改革，於 1894–1895 年「甲午戰爭」慘敗給明治維新後的日本，簽訂《馬關條約》（割讓臺灣與澎湖），宣告自強運動失敗。康有為、梁啟超遂於 1898 年推動「戊戌維新（百日維新）」，轉向「政治制度」改革，卻遭慈禧太后發動政變鎮壓。",
                  formula: "鴉片戰爭（南京條約）→ 自強運動（器物）→ 甲午戰敗（馬關條約）→ 戊戌維新（制度）",
                  svgCaption: "清末外患衝擊與自強運動／戊戌維新演進圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清末不平等條約與自強維新演進圖">
  <defs>
    <marker id="jhso8-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">清末外患衝擊與近代化改革進程（1840–1911）</text>
  <rect x="20" y="48" width="128" height="72" rx="6" fill="#fef2f2" stroke="#ef4444"/>
  <text x="84" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">1840 鴉片戰爭</text>
  <text x="84" y="88" text-anchor="middle" font-size="10.5" fill="#7f1d1d">南京條約・割香港</text>
  <text x="84" y="106" text-anchor="middle" font-size="10.5" fill="#7f1d1d">五口通商協定關稅</text>
  <line x1="150" y1="84" x2="174" y2="84" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhso8-u4-m4)"/>
  <rect x="178" y="48" width="128" height="72" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="242" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">1860s 自強運動</text>
  <text x="242" y="88" text-anchor="middle" font-size="10.5" fill="#1e3a8a">層次：器物軍事</text>
  <text x="242" y="106" text-anchor="middle" font-size="10.5" fill="#1e3a8a">兵工廠・北洋艦隊</text>
  <line x1="308" y1="84" x2="332" y2="84" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhso8-u4-m4)"/>
  <rect x="336" y="48" width="124" height="72" rx="6" fill="#fef2f2" stroke="#ef4444"/>
  <text x="398" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">1894 甲午戰爭</text>
  <text x="398" y="88" text-anchor="middle" font-size="10.5" fill="#7f1d1d">馬關條約・割臺澎</text>
  <text x="398" y="106" text-anchor="middle" font-size="10.5" fill="#7f1d1d">自強運動宣告破產</text>
  <g class="svg-anno">
    <rect x="20" y="142" width="210" height="92" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="125" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">1898 戊戌維新（溫和改良）</text>
    <text x="125" y="186" text-anchor="middle" font-size="10.5" fill="#78350f">康有為・梁啟超・光緒帝</text>
    <text x="125" y="206" text-anchor="middle" font-size="10.5" fill="#78350f">欲仿日本君主立憲，遭守舊派鎮壓</text>
    <rect x="250" y="142" width="210" height="92" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="355" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">1911 辛亥革命（民主共和）</text>
    <text x="355" y="186" text-anchor="middle" font-size="10.5" fill="#065f46">孫中山同盟會・武昌起義</text>
    <text x="355" y="206" text-anchor="middle" font-size="10.5" fill="#065f46">1912 建立中華民國・結束帝制</text>
  </g>
</svg>`
                },
                {
                  heading: "辛亥革命、民國建立與當代東亞格局",
                  content:
                    "1900 年義和團事件引發八國聯軍與《辛丑條約》，清廷威信掃地，雖推動庚子後新政與廢除科舉（1905 年），仍難挽頹勢。孫中山結合革命團體成立「中國同盟會」（以三民主義為號召），1911 年 10 月 10 日「武昌起義（辛亥革命）」爆發，各省紛紛響應獨立；1912 年 1 月 1 日「中華民國」正式成立，結束中國兩千餘年的君主專制體制，建立亞洲第一個民主共和國。民初歷經軍閥割據、新文化運動（提倡民主與科學、白話文）、國民政府北伐統一、八年抗日戰爭（1937–1945）與國共內戰；1949 年中華民國政府遷臺，中華人民共和國於北京成立，形成今日海峽兩岸分治與冷戰後多元互動的當代東亞格局。",
                  formula: "1911 武昌起義 → 1912 中華民國成立（結束帝制）→ 1919 五四運動 → 1949 兩岸分治",
                  svgCaption: "辛亥革命至當代東亞格局演變時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="民國建立至當代東亞時間軸圖解">
  <defs>
    <marker id="jhso8-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">近代中國與當代東亞關鍵轉折時間軸</text>
  <line x1="28" y1="130" x2="452" y2="130" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#jhso8-u4-m5)"/>
  <circle cx="64" cy="130" r="6" fill="#2563eb"/>
  <circle cx="176" cy="130" r="6" fill="#10b981"/>
  <circle cx="292" cy="130" r="6" fill="#d97706"/>
  <circle cx="404" cy="130" r="6" fill="#dc2626"/>
  <g class="svg-anno">
    <rect x="16" y="48" width="98" height="66" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="65" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">1911–1912</text>
    <text x="65" y="86" text-anchor="middle" font-size="10.5" fill="#1e3a8a">辛亥革命</text>
    <text x="65" y="103" text-anchor="middle" font-size="10.5" fill="#1e3a8a">建立中華民國</text>
    <rect x="126" y="146" width="102" height="66" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="177" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">1915–1919</text>
    <text x="177" y="184" text-anchor="middle" font-size="10.5" fill="#065f46">新文化・五四</text>
    <text x="177" y="201" text-anchor="middle" font-size="10.5" fill="#065f46">民主・科學</text>
    <rect x="242" y="48" width="102" height="66" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="293" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1937–1945</text>
    <text x="293" y="86" text-anchor="middle" font-size="10.5" fill="#78350f">八年抗日戰爭</text>
    <text x="293" y="103" text-anchor="middle" font-size="10.5" fill="#78350f">二戰同盟國勝</text>
    <rect x="352" y="146" width="108" height="66" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="406" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">1949 以後</text>
    <text x="406" y="184" text-anchor="middle" font-size="10.5" fill="#7f1d1d">國共內戰結果</text>
    <text x="406" y="201" text-anchor="middle" font-size="10.5" fill="#7f1d1d">兩岸分治迄今</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 深入探討 16 世紀「白銀帝國與一條鞭法」的全球貿易連動，並從「器物→制度→思想」三層次對比清末民初近代化歷程。",
              quickCheck: "[超綱延伸] 美洲與日本白銀大量流入明代，使張居正得以推行「一條鞭法」（賦役合併折銀）；近代化則歷經器物（自強）→制度（維新革命）→思想（新文化）。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 白銀貨幣化、一條鞭法與全球貿易連動",
                  content:
                    "明代中後期原本流通的紙鈔大明寶鈔嚴重貶值，民間轉而廣泛使用白銀作為交易媒介。恰逢十六世紀歐洲開啟大航海時代，西班牙人開採秘魯波托西與墨西哥銀礦，經由「馬尼拉大帆船」橫渡太平洋運至菲律賓，再與福建海商交換絲綢、瓷器與茶葉；日本石見銀礦亦大量輸往中國。充沛的外來白銀供給，讓明神宗時期首輔張居正得以於 1581 年推行「一條鞭法」：將繁雜的田賦與徭役合併，一律折算成「白銀」繳納（至清代雍正更進一步推行「攤丁入畝」，徹底廢除人頭稅）。這也意味著明清經濟已高度綁定於全球白銀貿易網，一旦十七世紀美洲與日本白銀供給驟減，便會引發通縮與財政危機。",
                  formula: "美洲／日本白銀流入 → 明「一條鞭法」（折銀繳稅）→ 清「攤丁入畝」（廢除人頭稅）",
                  svgCaption: "[超綱延伸] 16 世紀全球白銀貿易與明清稅制貨幣化圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球白銀貿易與一條鞭法圖解">
  <defs>
    <marker id="jhso8-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">全球白銀流入與明清賦稅白銀化連鎖效應</text>
  <rect x="20" y="50" width="128" height="66" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="84" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">美洲・日本銀礦</text>
  <text x="84" y="96" text-anchor="middle" font-size="10.5" fill="#78350f">馬尼拉大帆船貿易</text>
  <line x1="150" y1="83" x2="176" y2="83" stroke="#b45309" stroke-width="2" marker-end="url(#jhso8-u4-m6)"/>
  <rect x="180" y="50" width="128" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="244" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">明朝一條鞭法</text>
  <text x="244" y="96" text-anchor="middle" font-size="10.5" fill="#1e3a8a">張居正・賦役折銀</text>
  <line x1="310" y1="83" x2="336" y2="83" stroke="#b45309" stroke-width="2" marker-end="url(#jhso8-u4-m6)"/>
  <rect x="340" y="50" width="120" height="66" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="400" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">清朝攤丁入畝</text>
  <text x="400" y="96" text-anchor="middle" font-size="10.5" fill="#065f46">徹底廢除人頭稅</text>
  <g class="svg-anno">
    <rect x="26" y="138" width="428" height="96" rx="8" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">全球史連動效應</text>
    <text x="240" y="186" text-anchor="middle" font-size="10.5" fill="#334155">1. 正面：促進江南市鎮手工業專業化與商品經濟高度發展</text>
    <text x="240" y="206" text-anchor="middle" font-size="10.5" fill="#334155">2. 風險：高度依賴外部白銀供給，17 世紀白銀減產加劇明末財政危機</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#334155">3. 社會：清代廢人頭稅後隱匿人口減少，人口大幅突破四億</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 近代中國「器物 → 制度 → 思想」三階段轉型",
                  content:
                    "史學界常將十九世紀中葉至二十世紀初的中國近代化歸納為由淺入深的三個層次：(1)「器物層面」（1860–1894 自強運動）：認為西方僅船堅砲利勝過中國，採「中體西用」引進軍工與鐵路電報，未觸及專制體制，於甲午戰爭宣告失敗；(2)「制度層面」（1898 戊戌維新與 1911 辛亥革命）：體認須改造政治體制，前者試圖和平推行君主立憲，後者推翻帝制建立民主共和；(3)「思想文化層面」（1915 新文化運動與 1919 五四運動）：陳獨秀、胡適等知識分子見民初共和名存實亡，主張必須革除舊禮教、擁抱「民主（德先生）與科學（賽先生）」並推廣白話文，從國民思想根本進行啟蒙。",
                  formula: "器物（自強運動）→ 制度（戊戌維新・辛亥革命）→ 思想文化（新文化運動）",
                  svgCaption: "[超綱延伸] 近代中國三層次現代化演進階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="近代中國器物制度思想三階段圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">近代中國現代化三層次：由表及裡的轉型</text>
  <rect x="24" y="168" width="136" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="92" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">第一階：器物層面</text>
  <text x="92" y="210" text-anchor="middle" font-size="10.5" fill="#1e3a8a">自強運動（中體西用）</text>
  <text x="92" y="226" text-anchor="middle" font-size="10" fill="#475569">船堅砲利・實業軍工</text>
  <rect x="172" y="110" width="136" height="124" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">第二階：制度層面</text>
  <text x="240" y="160" text-anchor="middle" font-size="10.5" fill="#78350f">戊戌維新（君主立憲）</text>
  <text x="240" y="182" text-anchor="middle" font-size="10.5" fill="#78350f">辛亥革命（民主共和）</text>
  <text x="240" y="210" text-anchor="middle" font-size="10" fill="#475569">改造憲政與政治體制</text>
  <rect x="320" y="52" width="136" height="182" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="388" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">第三階：思想文化</text>
  <g class="svg-anno">
    <text x="388" y="108" text-anchor="middle" font-size="10.5" fill="#065f46">新文化運動（1915）</text>
    <text x="388" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">民主與科學</text>
    <text x="388" y="156" text-anchor="middle" font-size="10.5" fill="#065f46">胡適提倡白話文</text>
    <text x="388" y="180" text-anchor="middle" font-size="10.5" fill="#065f46">1919 五四愛國運動</text>
    <text x="388" y="210" text-anchor="middle" font-size="10" fill="#475569">從觀念與文化深層啟蒙</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "自強運動 vs 戊戌維新 vs 辛亥革命",
              subtitle: "清末三大變革的核心主張與差異比較",
              headers: ["歷史事件", "核心主張與層次", "主要推動者與結果"],
              rows: [
                ["自強運動（1860s）", "學習西方軍事與工業技術（器物層面）", "曾國藩、李鴻章；甲午戰敗宣告破產"],
                ["戊戌維新（1898）", "仿日本改革政治與教育（君主立憲・制度層面）", "光緒帝、康有為、梁啟超；遭慈禧政變失敗"],
                ["辛亥革命（1911）", "推翻滿清帝制，建立民主共和國（制度革命）", "孫中山、同盟會；1912 建立中華民國"]
              ],
              tip: "考題最愛考「甲午戰爭」是自強運動失敗與戊戌維新興起的關鍵分水嶺！"
            },
            {
              title: "《南京條約》vs《馬關條約》",
              subtitle: "清末兩大關鍵不平等條約內容對照",
              headers: ["條約名稱", "簽訂背景與年份", "核心割地與經濟衝擊"],
              rows: [
                ["南京條約", "鴉片戰爭後（1842 年・中英）", "割讓香港島、五口通商、協定關稅、賠款"],
                ["馬關條約", "甲午戰爭後（1895 年・中日）", "割讓臺灣與澎湖、承認朝鮮獨立、允許日本在通商口岸設廠"]
              ],
              tip: "《馬關條約》允許外國在中國「設廠製造」，使列強侵略從「商品輸出」升級為「資本輸出」，衝擊中國民族工業。"
            }
          ],
          questions: [
            {
              id: "jh8-2-u1-q1",
              unitId: "jh8-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "宋代商業與科技特色",
              stem: "歷史課介紹中國某朝代的社會生活：「京城汴京打破了前代嚴格的坊市隔離與宵禁，夜市通宵達旦；四川地區因鐵錢笨重而誕生了世界上最早的紙幣；政府也在東南沿海設立市舶司管理海外貿易。」這個朝代是指下列何者？",
              options: [
                { label: "A", text: "西漢" },
                { label: "B", text: "唐朝" },
                { label: "C", text: "宋朝" },
                { label: "D", text: "清朝" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹出現「汴京（北宋首都）」、「打破坊市與宵禁」、「四川最早紙幣（交子）」、「市舶司」。",
                  "以上皆為宋代商業與海外貿易高度繁榮的典型特徵。"
                ],
                conceptBasis: "北宋商業突破空間與時間限制，催生紙幣「交子」與發達海貿。",
                formula: "汴京 ＋ 夜市 ＋ 交子 ＋ 市舶司 ＝ 宋朝",
                optionAnalysis: {
                  A: "錯誤：西漢首都為長安，尚未出現紙幣與市舶司。",
                  B: "錯誤：唐代長安仍實行嚴格的坊市分離與宵禁制度。",
                  C: "正確：北宋定都汴京，商業繁盛，出現交子與夜市。",
                  D: "錯誤：清朝首都為北京，並實施廣州一口通商。"
                }
              }
            },
            {
              id: "jh8-2-u1-q2",
              unitId: "jh8-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "鄭和下西洋歷史定位",
              stem: "西元 1405 至 1433 年間，明朝政府七度派遣龐大船隊遠航南洋、印度洋，最遠抵達非洲東岸。關於這次海上壯舉的目的與影響，下列敘述何者正確？",
              options: [
                { label: "A", text: "旨在開拓美洲殖民地並開採波托西銀礦" },
                { label: "B", text: "主要為宣揚國威與拓展朝貢貿易，並促成華人移居南洋" },
                { label: "C", text: "因獲得巨額商業利潤，明朝終其一朝持續派艦隊環球航行" },
                { label: "D", text: "是由民間海商自發集資組成，未經明朝皇帝授權" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "明成祖派遣鄭和七次下西洋，屬官方主導的朝貢貿易，重政治宣威而採「厚往薄來」。",
                  "遠航擴大中國與東南亞聯繫，吸引不少華人移居南洋，後因財政負擔沉重而中止。"
                ],
                conceptBasis: "鄭和下西洋為官方朝貢遠航，性質與歐洲大航海時代追求商業利潤與殖民截然不同。",
                formula: "鄭和下西洋 ＝ 官方主導 ＋ 宣揚國威 ＋ 朝貢貿易",
                optionAnalysis: {
                  A: "錯誤：開採美洲銀礦是西班牙等歐洲殖民帝國的作為。",
                  B: "正確：鄭和遠航以政治宣威與朝貢為主，且促進華人赴南洋發展。",
                  C: "錯誤：因厚往薄來耗費國庫甚鉅，宣宗之後便停止下西洋。",
                  D: "錯誤：鄭和受明成祖欽命率領官營寶船隊出航，非民間自發。"
                }
              }
            },
            {
              id: "jh8-2-u1-q3",
              unitId: "jh8-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "甲午戰爭與自強運動評價",
              stem: "十九世紀後半葉，清廷推行長達三十年的自強運動，建立新式兵工廠與北洋艦隊，卻在 1894 年爆發的一場戰爭中慘敗，並被迫簽約割讓臺灣與澎湖。這場戰爭的結果促使中國知識分子產生何種深刻反思？",
              options: [
                { label: "A", text: "認為中國應立即恢復閉關自守，全面禁止學習西方科學" },
                { label: "B", text: "體認單靠引進西方軍事器物不足以救國，必須進行政治制度改革" },
                { label: "C", text: "決定發起虎門銷煙，驅逐英國鴉片商人" },
                { label: "D", text: "主張擴大科舉八股文考試，以傳統儒學對抗列強" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1894 年戰爭且割讓臺澎為「甲午戰爭」（《馬關條約》），北洋艦隊覆滅宣告自強運動失敗。",
                  "康有為、梁啟超與孫中山等人因而意識到必須從「器物層面」深化至「政治制度層面」（戊戌維新與辛亥革命）。"
                ],
                conceptBasis: "甲午戰敗是清末近代化由器物轉向制度變革的關鍵轉折點。",
                formula: "甲午戰敗 → 器物改革破產 → 戊戌維新與革命（制度層面）",
                optionAnalysis: {
                  A: "錯誤：戰敗後知識分子反而更迫切主張向西方與明治日本學習制度。",
                  B: "正確：甲午戰敗揭露只學軍工器物卻不改政治制度的局限。",
                  C: "錯誤：虎門銷煙發生於 1839 年鴉片戰爭前夕，時間早於甲午戰爭。",
                  D: "錯誤：戊戌維新與清末新政反而主張廢除八股與科舉，興辦新式學堂。"
                }
              }
            },
            {
              id: "jh8-2-u1-q4",
              unitId: "jh8-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "辛亥革命的歷史意義",
              stem: "1911 年 10 月武昌起義爆發後，南方各省相繼宣布脫離清廷獨立，並於翌年元旦在南京建立中華民國臨時政府。這場歷史劇變在中國與東亞史上最重大的意義為何？",
              options: [
                { label: "A", text: "結束中國兩千多年的君主專制，建立亞洲第一個民主共和國" },
                { label: "B", text: "徹底廢除所有不平等條約，列強立即撤出中國租界" },
                { label: "C", text: "促成清朝推行君主立憲制並由光緒帝繼續執政" },
                { label: "D", text: "使中國立即進入長期和平穩定，完全免於軍閥割據" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辛亥革命推翻滿清統治，1912 年中華民國成立並頒布臨時約法，主權屬於國民全體。",
                  "這是亞洲第一個民主共和國，終結秦始皇以來兩千餘年的皇帝專制。"
                ],
                conceptBasis: "辛亥革命最核心成就在於「結束帝制、建立共和」。",
                formula: "辛亥革命（1911）→ 中華民國（1912）→ 終結君主專制",
                optionAnalysis: {
                  A: "正確：建立亞洲首個民主共和國，具有劃時代憲政意義。",
                  B: "錯誤：不平等條約直到第二次世界大戰期間（1943 年）才陸續廢除。",
                  C: "錯誤：辛亥革命推翻清帝退位，建立共和而非君主立憲。",
                  D: "錯誤：袁世凱逝世後，民初隨即陷入北洋軍閥割據混戰。"
                }
              }
            },
            {
              id: "jh8-2-u1-q5",
              unitId: "jh8-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・美洲白銀與明代一條鞭法 [超綱延伸]",
              stem: "[超綱延伸] 十六世紀後期，明神宗首輔張居正推行「一條鞭法」，規定將全國繁雜的田賦與差役合併，一律折算為白銀繳納。當時明朝本土銀礦產量其實極為有限，之所以能順利推動全國賦稅白銀化，最關鍵的全球經濟背景為何？",
              options: [
                { label: "A", text: "鄭和船隊自非洲東岸載回大量白銀充實國庫" },
                { label: "B", text: "明朝絲綢、瓷器與茶葉大量出口，吸引美洲與日本白銀源源流入" },
                { label: "C", text: "元朝紙幣交鈔在明代仍於歐洲與中亞廣受信任" },
                { label: "D", text: "鴉片戰爭後英國向明朝支付巨額白銀賠款" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "16 世紀大航海時代，西班牙開採中南美洲白銀經馬尼拉大帆船運抵東亞，日本石見銀礦亦盛產白銀。",
                  "因歐洲與日本高度需求中國絲綢、瓷器、茶葉，龐大貿易出超使全球白銀湧入明朝，支撐「一條鞭法」實施。"
                ],
                conceptBasis: "[超綱延伸] 16 世紀明代一條鞭法與全球白銀貿易網密不可分。",
                formula: "絲瓷茶出超 → 美洲／日本白銀流入 → 支撐一條鞭法折銀繳稅",
                optionAnalysis: {
                  A: "錯誤：鄭和下西洋早於一條鞭法一百多年且未自非洲輸入大量白銀。",
                  B: "正確：全球白銀因貿易出超匯聚中國，是明代賦稅貨幣化的關鍵前提。",
                  C: "錯誤：明初紙鈔貶值才促使民間改用白銀，且交鈔並未通行歐洲。",
                  D: "錯誤：鴉片戰爭發生於 1840 年清代，且是清廷戰敗賠款給英國。"
                }
              }
            },
            {
              id: "jh8-2-u1-q6",
              unitId: "jh8-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・近代化三階段與新文化運動 [超綱延伸]",
              stem: "[超綱延伸] 1915 年陳獨秀創辦《青年雜誌》（後改稱《新青年》），與胡適等人高舉「民主」與「科學」大旗並提倡白話文運動。從近代中國現代化歷程來看，這場運動與先前的自強運動、辛亥革命最大的層次差異為何？",
              options: [
                { label: "A", text: "由思想文化啟蒙退回單純的軍事器物採購" },
                { label: "B", text: "主張恢復清朝皇室統治並重啟科舉八股取士" },
                { label: "C", text: "超越器物與政治制度改革，深入國民思想與文化價值的根本改造" },
                { label: "D", text: "僅限於農村地區推行土地平分，未涉及都市知識界" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辛亥革命雖建立共和制度，但民初出現袁世凱稱帝與軍閥亂政，知識分子反思若國民思想未更新，民主制度難以紮根。",
                  "新文化運動遂推進至「思想文化層面」，批判舊禮教並提倡民主、科學與白話文。"
                ],
                conceptBasis: "[超綱延伸] 近代中國現代化依序深化：器物（自強）→ 制度（維新／革命）→ 思想文化（新文化）。",
                formula: "新文化運動 ＝ 思想文化層面啟蒙（民主・科學・白話文）",
                optionAnalysis: {
                  A: "錯誤：方向正好相反，是從器物、制度進一步深化到思想文化。",
                  B: "錯誤：新文化運動強烈反對專制復辟與舊八股文言束縛。",
                  C: "正確：精準點出新文化運動屬於思想文化深層啟蒙的歷史定位。",
                  D: "錯誤：新文化運動以北京大學與都市知識青年為核心陣地。"
                }
              }
            }
          ]
        },
        /* ==================== Unit 5: jh8-2-u2 (Ch5 地理) ==================== */
        {
          id: "jh8-2-u2",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中社會",
          track: "地理",
          code: "Ch5",
          title: "東北亞、東南亞與南亞的地理特色與經濟轉型",
          subtitle: "日韓火山少子化、東南亞季風熱帶栽培與東協移工、印度季風與軟體外包產業",
          examTags: ["日本火山與寒暖流", "日韓少子高齡化", "東南亞熱帶栽培業", "東協與麻六甲海峽", "印度西南季風", "班加羅爾軟體外包"],
          summary:
            "本單元走訪亞洲三大重點區域：東北亞（日本、朝鮮半島）位於環太平洋火山地震帶，日韓憑藉海運與高科技克服資源匱乏，卻共同面臨嚴峻少子高齡化；東南亞（中南半島、南洋群島）地處熱帶且扼守麻六甲海峽，從殖民熱帶栽培業邁向東協（ASEAN）製造整合與跨國移工交流；南亞印度受喜馬拉雅山阻隔與西南季風主導，坐擁龐大人口紅利與英語理工優勢，躍升全球軟體外包與服務重鎮。",
          seniorBridge: {
            title: "高中銜接：東亞區域整合、跨國移工與全球供應鏈重組",
            desc: "八下日韓產業升級、東協經濟共同體與印度資訊服務業，直接銜接高中地理「東北亞、東南亞與南亞區域特色與全球化分工」。",
            href: "../../geo/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握東北亞（日韓）的自然災害、海洋漁場與經濟特色，以及少子高齡化的共同挑戰。",
              quickCheck: "日本位於板塊交界多火山地震；黑潮（暖流）與親潮（寒流）交會造就豐富漁場；日韓皆以海運進口原料、出口高科技產品。",
              keyPoints: [
                {
                  heading: "東北亞自然環境：板塊地震帶、季風與漁場",
                  content:
                    "東北亞包含日本列島與朝鮮半島（南韓、北韓）。日本位於太平洋板塊、菲律賓海板塊與歐亞板塊交界帶（環太平洋火山地震帶），境內多山地、火山（富士山）與地震，雖帶來災害威脅，也造就豐沛溫泉觀光與地熱資源。氣候上屬溫帶與副熱帶季風氣候，因四面環海具海洋性特徵；冬季西北季風經過日本海吸飽水氣，在日本西部（日本海側）迎風坡降下大雪，太平洋側則晴朗乾燥。此外，日本東側海域因「黑潮（暖流）」與「親潮（寒流）」交會，浮游生物繁盛，形成世界著名的「西北太平洋漁場」（千島漁場）。",
                  formula: "板塊交界 → 多火山地震溫泉　｜　黑潮（暖）＋ 親潮（寒）→ 世界級漁場",
                  svgCaption: "日本冬季降雪機制與黑潮親潮交會漁場圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日本冬季地形雪與寒暖流交會圖解">
  <defs>
    <marker id="jhso8-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhso8-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">日本冬季迎風降雪與東側寒暖流交會</text>
  <rect x="18" y="46" width="222" height="192" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="129" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">冬季季風與地形雪</text>
  <polygon points="84,186 129,110 174,186" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
  <line x1="30" y1="154" x2="96" y2="116" stroke="#0284c7" stroke-width="2" marker-end="url(#jhso8-u5-m1)"/>
  <g class="svg-anno">
    <text x="58" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">日本海側</text>
    <text x="58" y="118" text-anchor="middle" font-size="10.5" fill="#0369a1">迎風多暴雪</text>
    <text x="196" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">太平洋側</text>
    <text x="196" y="144" text-anchor="middle" font-size="10.5" fill="#78350f">背風晴朗乾燥</text>
    <text x="129" y="214" text-anchor="middle" font-size="10.5" fill="#334155">西北季風越日本海吸飽水氣</text>
  </g>
  <rect x="254" y="46" width="208" height="192" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="358" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">寒暖流交會漁場</text>
  <line x1="358" y1="84" x2="358" y2="132" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhso8-u5-m1)"/>
  <line x1="358" y1="196" x2="358" y2="148" stroke="#dc2626" stroke-width="2.4" marker-end="url(#jhso8-u5-m2)"/>
  <circle cx="358" cy="140" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <g class="svg-anno">
    <text x="412" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">親潮（寒流）</text>
    <text x="412" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">黑潮（暖流）</text>
    <text x="304" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">魚群匯聚</text>
    <text x="358" y="220" text-anchor="middle" font-size="10.5" fill="#065f46">浮游生物豐富・漁業興盛</text>
  </g>
</svg>`
                },
                {
                  heading: "日韓加工貿易模式與少子高齡化挑戰",
                  content:
                    "日本與南韓皆缺乏鐵礦、石油等大宗工業原料，但擁有優良港灣與高素質勞動力，因此均發展「海運進口原料 → 沿海工業區加工製造 → 出口高附加價值商品」的貿易立國模式。日本工業集中於太平洋沿岸（京濱、阪神、中京工業帶），以汽車、精密機械、機器人與動漫文化聞名；南韓則由大型財閥主導半導體（記憶體）、面板、造船與汽車，並以韓流（K-pop、影劇）創造龐大文化軟實力（相較之下北韓採計畫經濟、礦產較多但經濟封閉落後）。然而日韓兩國目前皆面臨全球最嚴峻的「少子化與高齡化」危機，勞動力短缺與長照財政壓力迫使兩國加速引進自動化與外籍人才。",
                  formula: "日韓經濟：資源匱乏 ＋ 優良海港 → 臨海工業區（進原料・出高科技）＋ 少子高齡化挑戰",
                  svgCaption: "日韓臨海貿易型經濟與人口結構挑戰對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日韓貿易模式與少子高齡化圖解">
  <defs>
    <marker id="jhso8-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">日韓臨海型貿易模式與共同人口挑戰</text>
  <rect x="20" y="48" width="116" height="60" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="78" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">海外進口</text>
  <text x="78" y="92" text-anchor="middle" font-size="10.5" fill="#78350f">石油・鐵礦・糧食</text>
  <line x1="138" y1="78" x2="176" y2="78" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhso8-u5-m3)"/>
  <rect x="180" y="48" width="120" height="60" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="240" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">臨海工業區</text>
  <text x="240" y="92" text-anchor="middle" font-size="10.5" fill="#1e3a8a">高技術研發加工</text>
  <line x1="302" y1="78" x2="340" y2="78" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhso8-u5-m3)"/>
  <rect x="344" y="48" width="116" height="60" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="402" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">全球出口</text>
  <text x="402" y="92" text-anchor="middle" font-size="10.5" fill="#065f46">晶片・汽車・文化</text>
  <g class="svg-anno">
    <rect x="20" y="130" width="212" height="106" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="126" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">日韓產業特色</text>
    <text x="126" y="176" text-anchor="middle" font-size="10.5" fill="#334155">日本：太平洋帶狀工業・精密汽車</text>
    <text x="126" y="198" text-anchor="middle" font-size="10.5" fill="#334155">南韓：大企業財閥・半導體與韓流</text>
    <text x="126" y="220" text-anchor="middle" font-size="10.5" fill="#475569">北韓：礦產較多但計畫經濟封閉</text>
    <rect x="248" y="130" width="212" height="106" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="354" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">共同隱憂：少子高齡化</text>
    <text x="354" y="176" text-anchor="middle" font-size="10.5" fill="#7f1d1d">生育率探底・青壯年勞動力銳減</text>
    <text x="354" y="198" text-anchor="middle" font-size="10.5" fill="#7f1d1d">扶老比攀升・年金長照負擔加重</text>
    <text x="354" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">對策：自動化＋吸引外籍勞工</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "分析東南亞的熱帶栽培業、麻六甲海峽航運與東協整合，以及印度季風氣候與軟體外包產業優勢。",
              quickCheck: "東南亞殖民時期發展「熱帶栽培業」（橡膠、油棕），新加坡扼守麻六甲海峽；印度班加羅爾憑英語、理工與時差成為軟體外包重鎮。",
              keyPoints: [
                {
                  heading: "東南亞：季風雨林、熱帶栽培業與東協整合",
                  content:
                    "東南亞分為「中南半島」（山脈南北縱走、大河下游沖積平原與三角洲盛產稻米，屬熱帶季風氣候）與「南洋群島」（赤道橫貫、屬熱帶雨林氣候，印尼與菲律賓多火山地震）。歷史上受西方殖民影響，廣泛發展大規模企業化、單一作物的「熱帶栽培業」（如馬來西亞與印尼的油棕、天然橡膠，越南的咖啡），雖賺取外匯但易受國際價格波動與破壞雨林。地理區位上，「麻六甲海峽」是連通印度洋與太平洋的航運咽喉，促成「新加坡」發展為世界級轉口貿易港與金融中心。區域十國組成「東南亞國家協會（ASEAN，東協）」，憑藉充沛年輕人口紅利與關稅優惠，成為全球製造業移轉重鎮，同時也是臺灣重要的經貿夥伴與移工、新住民來源地。",
                  formula: "東南亞 ＝ 中南半島（稻米季風）＋ 南洋群島（雨林火山）＋ 熱帶栽培業 ＋ 東協（ASEAN）",
                  svgCaption: "東南亞地理分區、麻六甲海峽與東協經濟轉型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="東南亞地理分區與東協經濟圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">東南亞兩大分區、航運咽喉與東協整合</text>
  <rect x="20" y="46" width="212" height="104" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">中南半島（熱帶季風）</text>
  <text x="126" y="92" text-anchor="middle" font-size="10.5" fill="#065f46">山河相間・河口三角洲肥沃</text>
  <text x="126" y="112" text-anchor="middle" font-size="10.5" fill="#065f46">泰越為全球重要稻米出口國</text>
  <text x="126" y="132" text-anchor="middle" font-size="10.5" fill="#065f46">佛教文化為主・製造業崛起</text>
  <rect x="248" y="46" width="212" height="104" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">南洋群島（熱帶雨林）</text>
  <text x="354" y="92" text-anchor="middle" font-size="10.5" fill="#78350f">終年高溫多雨・火山島弧</text>
  <text x="354" y="112" text-anchor="middle" font-size="10.5" fill="#78350f">熱帶栽培業：油棕・天然橡膠</text>
  <text x="354" y="132" text-anchor="middle" font-size="10.5" fill="#78350f">印尼馬來伊斯蘭・菲國天主教</text>
  <g class="svg-anno">
    <rect x="20" y="166" width="212" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="126" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">麻六甲海峽・新加坡</text>
    <text x="126" y="208" text-anchor="middle" font-size="10.5" fill="#1e3a8a">印度洋↔太平洋黃金航道</text>
    <text x="126" y="226" text-anchor="middle" font-size="10.5" fill="#1e3a8a">轉口貿易・石化・國際金融</text>
    <rect x="248" y="166" width="212" height="72" rx="8" fill="#faf5ff" stroke="#a855f7"/>
    <text x="354" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7e22ce">東協（ASEAN）與臺灣互動</text>
    <text x="354" y="208" text-anchor="middle" font-size="10.5" fill="#581c87">年輕人口紅利・承接製造業</text>
    <text x="354" y="226" text-anchor="middle" font-size="10.5" fill="#581c87">跨國移工與新住民文化交流</text>
  </g>
</svg>`
                },
                {
                  heading: "南亞印度：三大地形、西南季風與軟體外包產業",
                  content:
                    "南亞北倚高聳的「喜馬拉雅山脈」（歐亞與印度—澳洲板塊擠壓隆起），阻擋北方冷空氣南下，使印度冬季氣溫高於同緯度地區；中部為肥沃的「印度河—恆河平原」（人口與農業核心）；南部為古老平坦的「德干高原」（盛產棉花）。氣候屬典型「熱帶季風氣候」，依氣溫雨量分為涼季、熱季與雨季：夏季吹「西南季風」自印度洋帶來豐沛水氣，迎風坡（如阿薩姆邦乞拉朋吉）年雨量驚人，但季風來臨時間不穩常釀水災或旱災。人文上印度人口已躍居世界第一，以「印度教」為主（神牛不食牛肉、種姓制度雖法定廢除仍影響社會），巴基斯坦與孟加拉則信奉伊斯蘭教。經濟上，印度憑藉曾受英國殖民的「英語普及優勢」、優秀的「數學與理工人才」及「與歐美約 12 小時時差（日夜接力研發）」，將南部「班加羅爾」打造成「印度矽谷」，成為全球最大的資訊軟體外包與客服中心。",
                  formula: "印度矽谷（班加羅爾）四大優勢：英語能力 ＋ 理工人才 ＋ 低廉薪資 ＋ 歐美時差互補",
                  svgCaption: "南亞印度三大地形、西南季風與軟體外包優勢圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="印度三大地形與班加羅爾軟體外包圖解">
  <defs>
    <marker id="jhso8-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">印度三大地形帶、西南季風與軟體外包優勢</text>
  <rect x="20" y="48" width="196" height="44" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="118" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">北：喜馬拉雅山脈</text>
  <text x="118" y="84" text-anchor="middle" font-size="10" fill="#475569">板塊擠壓・阻擋北方寒流</text>
  <rect x="20" y="102" width="196" height="44" rx="6" fill="#ecfdf5" stroke="#10b981"/>
  <text x="118" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">中：印度河—恆河平原</text>
  <text x="118" y="138" text-anchor="middle" font-size="10" fill="#065f46">沖積平原・稻麥農耕與人口密集</text>
  <rect x="20" y="156" width="196" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="118" y="175" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">南：德干高原</text>
  <text x="118" y="192" text-anchor="middle" font-size="10" fill="#78350f">火山黑土產棉・班加羅爾矽谷</text>
  <line x1="40" y1="234" x2="112" y2="206" stroke="#0284c7" stroke-width="2" marker-end="url(#jhso8-u5-m4)"/>
  <text x="148" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">夏季西南季風帶來雨季</text>
  <g class="svg-anno">
    <rect x="236" y="48" width="224" height="188" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="348" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">班加羅爾：印度矽谷優勢</text>
    <text x="348" y="102" text-anchor="middle" font-size="11" fill="#1e3a8a">1. 英國殖民背景 → 英語溝通佳</text>
    <text x="348" y="128" text-anchor="middle" font-size="11" fill="#1e3a8a">2. 印度理工學院 → 軟體人才多</text>
    <text x="348" y="154" text-anchor="middle" font-size="11" fill="#1e3a8a">3. 與歐美時差約 12h → 24h 開發</text>
    <text x="348" y="180" text-anchor="middle" font-size="11" fill="#1e3a8a">4. 薪資具競爭力＋高原氣候宜人</text>
    <rect x="252" y="196" width="192" height="28" rx="5" fill="#dbeafe" stroke="#2563eb"/>
    <text x="348" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">躍升全球軟體外包與 AI 服務重鎮</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 深入比較亞洲區域產業分工（微笑曲線與中國加一供應鏈重組），並剖析熱帶栽培業的生態與經濟脆弱性。",
              quickCheck: "[超綱延伸] 日韓居微笑曲線兩端（研發與品牌），東協與印度憑人口紅利承接組裝製造與軟體外包，成為全球「中國加一」供應鏈關鍵節點。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 亞洲產業微笑曲線與「中國加一」供應鏈重組",
                  content:
                    "在全球化生產鏈的「微笑曲線」中，左端（技術研發、關鍵零組件）與右端（品牌行銷、金融服務）附加價值最高，中段（勞力密集組裝代工）利潤最低。亞洲各國在曲線上形成高度互補的區域分工：日本與南韓掌握高階半導體、精密設備與國際品牌（兩端高附加價值）；中國憑藉完整供應鏈兼具製造與品牌升級；近年隨中國工資上漲與地緣貿易摩擦，跨國企業推行「中國加一（China＋1）」策略，將手機、成衣與電子組裝廠分散至擁有龐大年輕「人口紅利」與較低工資的「東協（越南、泰國、馬來西亞）」及「印度」，加速南亞與東南亞工業化。",
                  formula: "微笑曲線：日韓（研發／品牌高毛利）↔ 東協／印度（年輕勞力・承接組裝與軟體外包）",
                  svgCaption: "[超綱延伸] 亞洲產業價值鏈微笑曲線分工圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="亞洲產業微笑曲線分工圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">亞洲產業分工：微笑曲線與供應鏈重組</text>
  <line x1="48" y1="210" x2="444" y2="210" stroke="#475569" stroke-width="1.6"/>
  <line x1="48" y1="210" x2="48" y2="50" stroke="#475569" stroke-width="1.6"/>
  <text x="42" y="60" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">附加</text>
  <text x="42" y="74" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">價值</text>
  <path d="M 74 72 Q 246 226 418 72" fill="none" stroke="#2563eb" stroke-width="3"/>
  <circle cx="96" cy="96" r="6" fill="#dc2626"/>
  <circle cx="246" cy="148" r="6" fill="#047857"/>
  <circle cx="396" cy="96" r="6" fill="#7e22ce"/>
  <g class="svg-anno">
    <rect x="56" y="44" width="128" height="42" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="120" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">左端：研發與關鍵晶片</text>
    <text x="120" y="78" text-anchor="middle" font-size="10" fill="#7f1d1d">日本・南韓・臺灣・印度軟體</text>
    <rect x="166" y="160" width="160" height="42" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="246" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">中段：組裝製造代工</text>
    <text x="246" y="194" text-anchor="middle" font-size="10" fill="#065f46">東協（越泰馬）・印度・中國</text>
    <rect x="308" y="44" width="136" height="42" rx="6" fill="#faf5ff" stroke="#a855f7"/>
    <text x="376" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#7e22ce">右端：品牌與金融服務</text>
    <text x="376" y="78" text-anchor="middle" font-size="10" fill="#581c87">日本・南韓・新加坡轉口金融</text>
  </g>
  <text x="246" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">趨勢：「中國加一」策略帶動供應鏈流向東協與印度</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 東南亞熱帶栽培業的經濟脆弱性與雨林危機",
                  content:
                    "東南亞南洋群島（特別是印尼蘇門答臘、婆羅洲與馬來西亞）是全球最大棕櫚油與天然橡膠產地。這類「熱帶栽培業」具有單一作物、高度依賴國際出口市場的特性，雖能快速累積外匯，卻隱藏兩大結構問題：(1)「經濟脆弱性」：一旦國際大宗農產品價格暴跌或氣候異常減產，過度依賴單一出口的產區經濟將遭受重創；(2)「跨境霾害與生態浩劫」：部分農企為擴大油棕種植面積，採「火耕焚林」清除原始熱帶雨林，不僅威脅紅毛猩猩等物種棲地、加速全球暖化，乾季濃煙更隨西南季風飄散至新加坡與馬來西亞，造成嚴重跨境空氣汙染（霾害）。",
                  formula: "熱帶栽培業風險：單一出口價格波動 ＋ 焚林擴墾 → 雨林消失與跨境霾害",
                  svgCaption: "[超綱延伸] 東南亞油棕焚林與跨境霾害連鎖效應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="熱帶栽培業脆弱性與跨境霾害圖解">
  <defs>
    <marker id="jhso8-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">東南亞熱帶栽培業的經濟與環境雙重衝擊</text>
  <rect x="20" y="54" width="126" height="84" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="83" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">商業擴墾動機</text>
  <text x="83" y="100" text-anchor="middle" font-size="10.5" fill="#78350f">國際棕櫚油需求</text>
  <text x="83" y="120" text-anchor="middle" font-size="10.5" fill="#78350f">火耕清除熱帶雨林</text>
  <line x1="148" y1="96" x2="174" y2="96" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso8-u5-m5)"/>
  <rect x="178" y="54" width="126" height="84" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="241" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">環境與氣候災難</text>
  <text x="241" y="100" text-anchor="middle" font-size="10.5" fill="#7f1d1d">生物多樣性銳減</text>
  <text x="241" y="120" text-anchor="middle" font-size="10.5" fill="#7f1d1d">季風吹送跨境霾害</text>
  <line x1="306" y1="96" x2="332" y2="96" stroke="#dc2626" stroke-width="2" marker-end="url(#jhso8-u5-m5)"/>
  <rect x="336" y="54" width="124" height="84" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="398" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">永續轉型對策</text>
  <text x="398" y="100" text-anchor="middle" font-size="10.5" fill="#065f46">永續棕櫚油認證</text>
  <text x="398" y="120" text-anchor="middle" font-size="10.5" fill="#065f46">產業多元＋東協聯防</text>
  <g class="svg-anno">
    <rect x="26" y="160" width="428" height="76" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">結構性經濟弱點（殖民遺緒）</text>
    <text x="240" y="206" text-anchor="middle" font-size="10.5" fill="#1e3a8a">單一經濟作物高度依賴歐美日市場，遇國際價格崩跌即重創外匯收入</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#1e3a8a">故東南亞各國積極轉向電子製造、觀光與東協自由貿易區整合</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "中南半島 vs 南洋群島",
              subtitle: "東南亞兩大地理次區域的自然與農業比較",
              headers: ["比較項目", "中南半島", "南洋群島"],
              rows: [
                ["主要氣候", "熱帶季風氣候（乾濕季分明）", "熱帶雨林氣候（終年高溫多雨）"],
                ["代表地形", "南北縱走山脈與肥沃河口三角洲", "多火山島嶼與狹窄沿海平原"],
                ["代表農業", "稻米集約農耕（泰國、越南出口大國）", "熱帶栽培業（印尼、馬來西亞油棕橡膠）"]
              ],
              tip: "中南半島多信奉佛教（越南受儒家影響深），南洋群島中印尼、馬來西亞、汶萊以伊斯蘭教為主，菲律賓以天主教為主。"
            },
            {
              title: "東北亞日韓 vs 南亞印度人口與產業比較",
              subtitle: "亞洲不同區域的人口紅利與老化對比",
              headers: ["比較項目", "日本・南韓（東北亞）", "印度（南亞）"],
              rows: [
                ["人口結構趨勢", "嚴重少子化與高齡化，勞動力短缺", "人口世界第一，年輕人口多（人口紅利）"],
                ["核心競爭產業", "精密機械、汽車、半導體、文化軟實力", "資訊軟體外包（班加羅爾）、製藥、製造業"],
                ["氣候特色", "溫帶／副熱帶季風，四季分明", "熱帶季風，受喜馬拉雅山阻擋冬季溫暖"]
              ],
              tip: "印度冬季不易受北方寒流侵襲，主因是北側高聳的「喜馬拉雅山脈」形成天然屏障！"
            }
          ],
          questions: [
            {
              id: "jh8-2-u2-q1",
              unitId: "jh8-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "日本冬季降雪與漁場成因",
              stem: "每年冬季，日本本州面向日本海一側（如新潟、北海道西岸）常降下數公尺深的豪雪，而同緯度面向太平洋一側的東京卻多為晴朗乾燥的天氣。造成此顯著東西氣候差異的主因為何？",
              options: [
                { label: "A", text: "冬季西北季風經過日本海吸飽水氣，受中央山地阻擋在迎風坡降雪" },
                { label: "B", text: "冬季太平洋吹來強烈東南季風，將水氣全部吹往日本海側" },
                { label: "C", text: "日本海側緯度較東京高出 20 度，終年處於極地冰原氣候" },
                { label: "D", text: "黑潮暖流流經日本海側使當地終年結冰" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "冬季歐亞大陸冷高壓吹出「西北季風」，經過暖濕的日本海（對馬暖流）時吸收大量水氣。",
                  "氣流登上日本本州中央山地迎風坡被迫抬升冷卻降下暴雪，翻過山脈到太平洋側已成乾燥背風坡。"
                ],
                conceptBasis: "日本冬季西北季風配合山地地形，造成日本海側多雪、太平洋側乾晴。",
                formula: "西北季風 ＋ 日本海增濕 ＋ 山地迎風坡 → 日本海側豪雪",
                optionAnalysis: {
                  A: "正確：精準說明冬季西北季風吸濕並受地形抬升之迎風降雪機制。",
                  B: "錯誤：夏季才吹東南季風，冬季主導風向為西北季風。",
                  C: "錯誤：新潟與東京緯度相近，主因並非緯度差 20 度。",
                  D: "錯誤：黑潮主幹流經日本太平洋側，且暖流增溫增濕不會使海域終年結冰。"
                }
              }
            },
            {
              id: "jh8-2-u2-q2",
              unitId: "jh8-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "新加坡與麻六甲海峽區位",
              stem: "新加坡國土面積狹小且幾乎缺乏天然礦產與淡水資源，卻能發展為亞洲人均所得名列前茅的國際航運、石化煉油與金融重鎮。支撐新加坡經濟奇蹟最關鍵的地理優勢為何？",
              options: [
                { label: "A", text: "境內擁有廣大沖積平原，是全球最大稻米出口國" },
                { label: "B", text: "扼守連通印度洋與太平洋的麻六甲海峽航運咽喉" },
                { label: "C", text: "位於喜馬拉雅山南麓，蘊藏豐富冰川水力資源" },
                { label: "D", text: "屬於溫帶海洋性氣候，冬季結冰有利陸路運輸" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "新加坡位於馬來半島最南端，正好扼守「麻六甲海峽」東口，是東亞通往南亞、中東與歐洲海運必經之地。",
                  "憑藉絕佳轉口港區位，發展海運物流、中東原油過境煉油與國際金融服務。"
                ],
                conceptBasis: "新加坡的繁榮建立於麻六甲海峽的全球海運樞紐區位。",
                formula: "新加坡 ＝ 麻六甲海峽咽喉 → 轉口貿易港 ＋ 國際金融中心",
                optionAnalysis: {
                  A: "錯誤：新加坡為高度都市化島國，幾乎沒有大規模稻作農業。",
                  B: "正確：扼守麻六甲海峽是新加坡最核心的地理優勢。",
                  C: "錯誤：新加坡位於赤道附近東南亞，與喜馬拉雅山無關。",
                  D: "錯誤：新加坡屬熱帶雨林氣候，終年高溫多雨不結冰。"
                }
              }
            },
            {
              id: "jh8-2-u2-q3",
              unitId: "jh8-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "印度班加羅爾軟體外包優勢",
              stem: "歐美許多跨國科技公司紛紛將軟體程式設計、雲端維護與 24 小時線上客服中心外包至印度南部的「班加羅爾」。下列哪一項「並非」班加羅爾吸引歐美科技外包的主要區位優勢？",
              options: [
                { label: "A", text: "曾受英國殖民，受過高等教育的英語溝通人才充沛" },
                { label: "B", text: "重視數學與理工高等教育，資訊工程師人數龐大且薪資具優勢" },
                { label: "C", text: "與美國存在約 12 小時時差，可形成日夜接力研發模式" },
                { label: "D", text: "位於印度最大深水海港，便於透過大型貨櫃輪出口軟體" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "軟體外包屬於知識密集與網路傳輸服務業，不依賴實體海運貨櫃出口。",
                  "班加羅爾位於內陸的德干高原上（氣候涼爽宜人），其核心優勢為英語、理工人才、薪資與時差互補。"
                ],
                conceptBasis: "資訊服務業透過光纖網路跨國交付，不需依賴海港運輸。",
                formula: "班加羅爾優勢 ＝ 英語 ＋ 理工人才 ＋ 低薪資 ＋ 時差互補（非海運）",
                optionAnalysis: {
                  A: "錯誤（此為真實優勢）：英語普及大幅降低與歐美客戶溝通成本。",
                  B: "錯誤（此為真實優勢）：高素質且具成本優勢的工程師是核心競爭力。",
                  C: "錯誤（此為真實優勢）：美國下班時印度上班，實現 24 小時不間斷開發。",
                  D: "正確（非優勢）：班加羅爾位於內陸高原，且軟體透過網路傳輸而非貨櫃輪。"
                }
              }
            },
            {
              id: "jh8-2-u2-q4",
              unitId: "jh8-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "印度氣候與喜馬拉雅山屏障",
              stem: "印度首都新德里（約北緯 28 度）與中國武漢（約北緯 30 度）緯度相當接近，但新德里一月平均氣溫高達 14°C，遠比武漢的一月均溫 4°C 溫暖許多。造成兩地冬季氣溫懸殊的最主要地理因素為何？",
              options: [
                { label: "A", text: "新德里北側有高聳的喜馬拉雅山脈阻擋西伯利亞冷空氣南下" },
                { label: "B", text: "新德里位於赤道上，終年太陽直射" },
                { label: "C", text: "武漢海拔高達 4000 公尺，屬於青藏高地氣候" },
                { label: "D", text: "新德里冬季受到親潮寒流增溫影響" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "冬季來自西伯利亞與蒙古的乾冷氣團可長驅直入中國東部平原（武漢冬季寒冷）。",
                  "印度北側有平均海拔極高的喜馬拉雅山脈與青藏高原作為屏障，有效擋住北方寒流，使印度冬季氣溫顯著偏高。"
                ],
                conceptBasis: "地形屏障（喜馬拉雅山脈）使南亞成為獨立的熱帶季風氣候單元，冬季溫暖。",
                formula: "喜馬拉雅山脈阻擋寒流 → 印度冬季氣溫顯著高於同緯度東亞",
                optionAnalysis: {
                  A: "正確：喜馬拉雅山阻隔北方冷氣團，是新德里冬暖的主因。",
                  B: "錯誤：題幹已明示新德里約在北緯 28 度，並非位於赤道。",
                  C: "錯誤：武漢位於長江中下游平原，海拔不到 100 公尺。",
                  D: "錯誤：親潮位於日本東北部太平洋且為寒流（降溫），與印度無關。"
                }
              }
            },
            {
              id: "jh8-2-u2-q5",
              unitId: "jh8-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・亞洲供應鏈重組與微笑曲線 [超綱延伸]",
              stem: "[超綱延伸] 近年許多國際消費性電子品牌推動「中國加一（China＋1）」供應鏈布局，保留日韓與臺灣的高階晶片研發與關鍵零組件供應，同時將手機與筆電組裝產線大幅擴增至越南與印度。從產業地理「微笑曲線」與區位條件分析，此布局主要著眼於越南與印度的哪一項優勢？",
              options: [
                { label: "A", text: "兩國皆已進入超高齡社會，擁有全球最豐富的長照經驗" },
                { label: "B", text: "年輕充沛的勞動力（人口紅利）、較低工資成本與分散地緣風險" },
                { label: "C", text: "兩國完全掌控全球先進微影機與高階半導體專利" },
                { label: "D", text: "兩國地處極地航線中心，海運至歐洲僅需一天" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "組裝代工位於微笑曲線中段，屬於勞力密集環節，高度重視工資成本、年輕勞動力供給與貿易關稅風險。",
                  "越南（東協成員）與印度正值人口紅利期且工資低於中國東部沿海，成為供應鏈分散風險的首選。"
                ],
                conceptBasis: "[超綱延伸] 跨國企業透過「中國加一」整合東亞技術（微笑曲線左端）與東南亞／南亞人口紅利（中段製造）。",
                formula: "中國加一（越南・印度）＝ 人口紅利 ＋ 低工資 ＋ 分散供應鏈風險",
                optionAnalysis: {
                  A: "錯誤：進入超高齡社會的是日本與南韓，越南與印度仍屬年輕人口結構。",
                  B: "正確：年輕勞動力、具競爭力工資與分散風險是承接組裝產線的核心誘因。",
                  C: "錯誤：先進微影機與高階晶片掌握於歐美日韓臺等少數經濟體。",
                  D: "錯誤：越南與印度位於熱帶，與極地航線無關。"
                }
              }
            },
            {
              id: "jh8-2-u2-q6",
              unitId: "jh8-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・東南亞油棕焚林與跨境霾害 [超綱延伸]",
              stem: "[超綱延伸] 每逢乾季，新加坡與馬來西亞常飽受嚴重空氣汙染（跨境霾害）困擾，能見度驟降並導致學校停課。地理學者追蹤衛星影像與風場後，確認汙染源主要來自印尼蘇門答臘與加里曼丹的大規模林火。此跨境環境問題與當地哪一項產業活動最直接相關？",
              options: [
                { label: "A", text: "溫帶商業性穀物農業焚燒小麥殘梗" },
                { label: "B", text: "為擴大油棕與紙漿木種植面積而以火耕清除熱帶雨林" },
                { label: "C", text: "大規模開採青藏高原冰川融水發電" },
                { label: "D", text: "日韓半導體工廠將廢氣跨海排放至赤道" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "印尼為全球最大棕櫚油生產國，部分業者為節省整地成本，在乾季採低廉的「火耕焚林」方式清除泥炭地熱帶雨林以改種油棕。",
                  "泥炭地悶燒產生大量懸浮微粒濃煙，隨季風飄向鄰國新加坡與馬來西亞形成跨境霾害。"
                ],
                conceptBasis: "[超綱延伸] 東南亞熱帶栽培業擴張引發雨林消失、碳排放暴增與跨境霾害，須靠東協聯防與永續認證治理。",
                formula: "油棕擴墾 ＋ 火耕焚林 ＋ 季風吹送 → 新馬跨境霾害",
                optionAnalysis: {
                  A: "錯誤：印尼位於赤道熱帶雨林區，並非溫帶小麥農業區。",
                  B: "正確：焚林改種油棕是印尼林火與東南亞跨境霾害的首要元凶。",
                  C: "錯誤：青藏高原位於中國西南部，與赤道印尼無關。",
                  D: "錯誤：跨境霾害源頭為印尼當地林火，非日韓半導體廢氣。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh8-2-u3 (Ch6 公民) ==================== */
        {
          id: "jh8-2-u3",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中社會",
          track: "公民",
          code: "Ch6",
          title: "法治憲政、民法契約侵權、刑法責任與少年保護",
          subtitle: "法律位階與無罪推定、民法 18 歲成年完全行為能力、契約調解和解、罪刑法定與少年事件處理法",
          examTags: ["法律位階金字塔", "民法 18 歲成年", "限制行為能力人", "和解與調解", "刑法 14 與 18 歲", "少年事件處理法"],
          summary:
            "本單元建立現代法治公民必備的憲政與民刑法素養：從憲法、法律、命令的「法律位階」與「無罪推定原則」出發；精準掌握台灣 2023 年最新施行之**民法 18 歲成年（完全行為能力）**制度、契約效力和解調解途徑；進而釐清刑法「罪刑法定原則」、刑事責任年齡（14 歲／18 歲分界）及「少年事件處理法」以保護輔導取代嚴罰的核心精神。",
          seniorBridge: {
            title: "高中銜接：憲法訴訟違憲審查、國民法官法與民刑責任歸責",
            desc: "八下法律位階、民法 18 歲完全行為能力與刑法責任分級，直接銜接高中公民「憲政主義、民法契約侵權與刑事正當法律程序」。",
            href: "../../civics/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握法律位階金字塔（憲法＞法律＞命令）、台灣最新民法 18 歲成年行為能力分級，以及民事和解調解途徑。",
              quickCheck: "2023 年起台灣民法滿 **18 歲**即成年（完全行為能力人）；7–17 歲為限制行為能力人；未滿 7 歲為無行為能力人。",
              keyPoints: [
                {
                  heading: "法律位階金字塔與法治國原則",
                  content:
                    "民主法治國家講求「依法行政」與「法律保留」，所有法規範依效力高低排列成「法律位階金字塔」：(1) 最高位階為「憲法」（國家的根本大法，保障人民基本權利與規範政府組織，修改程序最嚴格，稱剛性憲法）；(2) 中間為「法律」（須由立法院三讀通過、總統公布，名稱多為法、律、條例、通則）；(3) 最底層為「命令」（由行政機關依職權或法律授權發布，名稱多為規程、規則、細則、辦法、標準）。最高原則是「下位法不得牴觸上位法」：法律牴觸憲法無效，命令牴觸法律或憲法亦無效！若對法令是否違憲產生爭議，最終由司法院大法官組成「憲法法庭」裁判。",
                  formula: "法律位階：憲法 ＞ 法律（立法院三讀）＞ 命令（行政機關）　｜　下位牴觸上位無效",
                  svgCaption: "我國法律位階金字塔與制定機關對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="法律位階金字塔圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">我國法律位階金字塔（下位不得牴觸上位）</text>
  <polygon points="150,48 92,102 208,102" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="150" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b91c1c">憲法</text>
  <polygon points="92,106 54,160 246,160 208,106" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="150" y="140" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">法律</text>
  <polygon points="54,164 18,218 282,218 246,164" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
  <text x="150" y="198" text-anchor="middle" font-size="12.5" font-weight="700" fill="#047857">命令</text>
  <g class="svg-anno">
    <rect x="256" y="48" width="206" height="50" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="359" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">最高效力・剛性憲法</text>
    <text x="359" y="86" text-anchor="middle" font-size="10.5" fill="#7f1d1d">立院提案＋公民複決修憲</text>
    <rect x="268" y="108" width="194" height="50" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="365" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">立法院三讀・總統公布</text>
    <text x="365" y="146" text-anchor="middle" font-size="10.5" fill="#1e3a8a">法・律・條例・通則</text>
    <rect x="292" y="168" width="170" height="50" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="377" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">行政機關訂定發布</text>
    <text x="377" y="206" text-anchor="middle" font-size="10.5" fill="#065f46">規程・規則・細則・辦法</text>
  </g>
  <text x="240" y="242" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">違憲審查機關：司法院憲法法庭（大法官）</text>
</svg>`
                },
                {
                  heading: "台灣最新民法：18 歲成年與行為能力分級",
                  content:
                    "我國《民法》已修正並自 **2023 年 1 月 1 日起正式施行滿 18 歲成年**（原為 20 歲），依年齡將自然人的民事行為能力分為三級：(1)「無行為能力人」：**未滿 7 歲**（及受監護宣告者），其簽訂之契約原則上「無效」，須由法定代理人（父母）代為處理；(2)「限制行為能力人」：**滿 7 歲以上未滿 18 歲**，單純獲得利益（如接受無條件紅包）或「依其年齡及身分、日常生活所必需」（如買早餐、搭公車、買文具）之行為直接有效，但購買高價機車、簽署手機門號或打工租屋等契約，須經法定代理人「事前允許或事後承認」才生效；(3)「完全行為能力人」：**滿 18 歲即成年**，可完全獨立簽約、開戶、租屋、辦信用卡與結婚（結婚年齡亦同步統一為男女均滿 18 歲），無須父母同意。發生民事糾紛時，除向法院提起「民事訴訟」（不告不理）外，亦可採私下「和解」或向鄉鎮市區「調解委員會」申請調解（經法院核定後與確定判決具同等效力）。",
                  formula: "民法行為能力（2023 最新）：＜7 歲無行為能力 ｜ 7–17 歲限制行為能力 ｜ ≧18 歲成年完全行為能力",
                  svgCaption: "台灣最新民法 18 歲成年與三級行為能力分界圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣民法18歲成年行為能力分級圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣最新民法行為能力分級（2023 年 18 歲成年）</text>
  <line x1="28" y1="88" x2="452" y2="88" stroke="#334155" stroke-width="2.5"/>
  <circle cx="146" cy="88" r="6" fill="#d97706"/>
  <circle cx="318" cy="88" r="6" fill="#16a34a"/>
  <text x="146" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">滿 7 歲</text>
  <text x="318" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">滿 18 歲（成年）</text>
  <g class="svg-anno">
    <rect x="20" y="108" width="124" height="126" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="82" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">無行為能力人</text>
    <text x="82" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">未滿 7 歲</text>
    <text x="82" y="172" text-anchor="middle" font-size="10" fill="#7f1d1d">自行簽約無效</text>
    <text x="82" y="192" text-anchor="middle" font-size="10" fill="#7f1d1d">須法定代理人代為</text>
    <text x="82" y="214" text-anchor="middle" font-size="10" fill="#7f1d1d">含受監護宣告者</text>
    <rect x="154" y="108" width="160" height="126" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="234" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">限制行為能力人</text>
    <text x="234" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">7 歲以上未滿 18 歲</text>
    <text x="234" y="172" text-anchor="middle" font-size="10" fill="#78350f">純獲利益／日常必需有效</text>
    <text x="234" y="192" text-anchor="middle" font-size="10" fill="#78350f">重大契約須父母允許承認</text>
    <text x="234" y="214" text-anchor="middle" font-size="10" fill="#78350f">如買機車・簽門號合約</text>
    <rect x="324" y="108" width="136" height="126" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="392" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">完全行為能力人</text>
    <text x="392" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">滿 18 歲成年</text>
    <text x="392" y="172" text-anchor="middle" font-size="10" fill="#065f46">獨立簽約・租屋開戶</text>
    <text x="392" y="192" text-anchor="middle" font-size="10" fill="#065f46">辦信用卡・獨立結婚</text>
    <text x="392" y="214" text-anchor="middle" font-size="10" fill="#065f46">免法定代理人同意</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握刑法罪刑法定原則、無罪推定、刑事責任年齡（14／18 歲）及少年事件處理法保護優先原則。",
              quickCheck: "刑法未滿 14 歲不罰、14–17 歲得減輕其刑、滿 18 歲負完全刑責；少年事件處理法保護對象為 12 歲以上未滿 18 歲少年。",
              keyPoints: [
                {
                  heading: "刑法罪刑法定、無罪推定與刑事責任年齡",
                  content:
                    "刑法旨在處罰危害社會秩序與他人法益的犯罪行為，其核心保障為「罪刑法定原則」（行為的處罰以行為時法律有明文規定者為限，不得類推適用或溯及既往處罰）與「無罪推定原則」（被告在法院有罪判決確定前，應推定為無罪，由檢察官負擔舉證責任）。依我國《刑法》第 18 條，刑事責任能力依年齡分為三級：(1)「無責任能力」：**未滿 14 歲**人之行為「不罰」；(2)「限制責任能力」：**滿 14 歲以上未滿 18 歲**（以及滿 80 歲以上長者）之行為「得減輕其刑」；(3)「完全責任能力」：**滿 18 歲以上未滿 80 歲**，須負完全刑事責任（如死刑、無期徒刑、有期徒刑、拘役、罰金）。另外須區分「告訴乃論」（如普通傷害、毀損、公然侮辱，須被害人提告才追訴且可撤告）與「非告訴乃論」（如殺人、強盜、竊盜、詐欺，檢警知悉即應依法偵辦，私下和解亦不能撤銷刑責）。",
                  formula: "刑責年齡：＜14 歲不罰 ｜ 14–17 歲得減輕其刑 ｜ ≧18 歲完全刑事責任",
                  svgCaption: "刑法責任年齡分界與告訴乃論對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="刑法責任年齡與無罪推定圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">我國刑法責任年齡分界與核心保障原則</text>
  <rect x="20" y="46" width="136" height="92" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="88" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">未滿 14 歲</text>
  <text x="88" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">無責任能力</text>
  <text x="88" y="112" text-anchor="middle" font-size="10.5" fill="#065f46">刑法不罰</text>
  <text x="88" y="128" text-anchor="middle" font-size="10" fill="#475569">（12–13 歲採保護處分）</text>
  <rect x="172" y="46" width="136" height="92" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">14 歲–未滿 18 歲</text>
  <text x="240" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">限制責任能力</text>
  <text x="240" y="112" text-anchor="middle" font-size="10.5" fill="#78350f">得減輕其刑</text>
  <text x="240" y="128" text-anchor="middle" font-size="10" fill="#475569">（優先適用少事法）</text>
  <rect x="324" y="46" width="136" height="92" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="392" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">滿 18 歲以上</text>
  <text x="392" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">完全責任能力</text>
  <text x="392" y="112" text-anchor="middle" font-size="10.5" fill="#7f1d1d">負完全刑事責任</text>
  <text x="392" y="128" text-anchor="middle" font-size="10" fill="#475569">（80 歲以上得減輕）</text>
  <g class="svg-anno">
    <rect x="20" y="154" width="212" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="126" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">罪刑法定 ＋ 無罪推定</text>
    <text x="126" y="198" text-anchor="middle" font-size="10.5" fill="#1e3a8a">法無明文規定不處罰</text>
    <text x="126" y="218" text-anchor="middle" font-size="10.5" fill="#1e3a8a">判決確定前推定被告無罪</text>
    <rect x="248" y="154" width="212" height="84" rx="8" fill="#faf5ff" stroke="#a855f7"/>
    <text x="354" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7e22ce">告訴乃論 vs 非告訴乃論</text>
    <text x="354" y="198" text-anchor="middle" font-size="10.5" fill="#581c87">告訴乃論：傷害・毀損（可撤告）</text>
    <text x="354" y="218" text-anchor="middle" font-size="10.5" fill="#581c87">非告訴乃論：竊盜・詐欺（不可撤）</text>
  </g>
</svg>`
                },
                {
                  heading: "少年事件處理法：以保護輔導代替嚴厲刑罰",
                  content:
                    "為了保障身心仍在發展階段的青少年，給予改過自新機會，我國制定《少年事件處理法》（簡稱少事法），適用對象為 **12 歲以上未滿 18 歲**之少年（未滿 12 歲兒童觸法已修法回歸社政與教育輔導系統，不再移送少年法院）。少事法採「保護優先、教育輔導」原則，少年法院法官調查後，多數輕微或一般觸法案件會裁定「保護處分」，由輕至重包括：(1) 訓誡並得予以假日生活輔導；(2) 交付保護管束並得命為勞動服務；(3) 交付安置於適當之福利或教養機構輔導；(4) 令入感化教育處所施以感化教育。僅在少年滿 14 歲且犯「最輕本刑 5 年以上有期徒刑之重罪」等法定情形時，才移送檢察官依少年刑事案件追訴。且少事法嚴禁媒體揭露涉案少年姓名與個資，保障其未來回歸社會。",
                  formula: "少事法對象：12–17 歲少年　｜　保護處分：訓誡 → 保護管束 → 安置輔導 → 感化教育",
                  svgCaption: "少年事件處理法年齡範圍與保護處分層級圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="少年事件處理法與保護處分圖解">
  <defs>
    <marker id="jhso8-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">少年事件處理法：保護優先與處分層級</text>
  <rect x="20" y="46" width="440" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="240" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">適用對象：12 歲以上未滿 18 歲少年（未滿 12 歲回歸教育社政輔導）</text>
  <text x="240" y="82" text-anchor="middle" font-size="10.5" fill="#1e3a8a">核心精神：以教育矯治取代刑罰報應・保護少年隱私不公開個資</text>
  <g class="svg-anno">
    <rect x="20" y="110" width="96" height="68" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="68" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">1. 訓誡</text>
    <text x="68" y="156" text-anchor="middle" font-size="10" fill="#065f46">假日生活輔導</text>
    <line x1="118" y1="144" x2="132" y2="144" stroke="#047857" stroke-width="1.8" marker-end="url(#jhso8-u6-m1)"/>
    <rect x="136" y="110" width="96" height="68" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="184" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. 保護管束</text>
    <text x="184" y="156" text-anchor="middle" font-size="10" fill="#78350f">勞動服務輔導</text>
    <line x1="234" y1="144" x2="248" y2="144" stroke="#047857" stroke-width="1.8" marker-end="url(#jhso8-u6-m1)"/>
    <rect x="252" y="110" width="96" height="68" rx="6" fill="#ffedd5" stroke="#ea580c"/>
    <text x="300" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">3. 安置輔導</text>
    <text x="300" y="156" text-anchor="middle" font-size="10" fill="#9a3412">福利教養機構</text>
    <line x1="350" y1="144" x2="364" y2="144" stroke="#047857" stroke-width="1.8" marker-end="url(#jhso8-u6-m1)"/>
    <rect x="368" y="110" width="92" height="68" rx="6" fill="#fef2f2" stroke="#ef4444"/>
    <text x="414" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">4. 感化教育</text>
    <text x="414" y="156" text-anchor="middle" font-size="10" fill="#7f1d1d">矯正學校矯治</text>
  </g>
  <rect x="34" y="196" width="412" height="44" rx="6" fill="#f1f5f9" stroke="#64748b"/>
  <text x="240" y="215" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">少年刑事案件例外：14–17 歲犯最輕本刑 5 年以上重罪 → 移送檢察官偵辦</text>
  <text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#475569">注意：少年觸法雖採保護處分，造成他人財產身體損害仍須負民事賠償責任</text>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 認識我國 2022 年施行之「憲法訴訟法（憲法法庭）」與 2023 年上路之「國民法官法」，並比較民刑行政三種責任並存原則。",
              quickCheck: "[超綱延伸] 年滿 23 歲且居住滿 4 個月之國民有機會抽中「國民法官」，與 3 位職業法官組成 9 人合議庭共同審理重大刑案；同一違法行為可同時產生民事、刑事與行政三種責任。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 憲法訴訟法與國民法官法（2023 司法新制）",
                  content:
                    "我國近年推動兩大劃時代司法改革：(1)「憲法訴訟法」（2022 年施行）：將傳統大法官會議改制為司法化、法庭化的「憲法法庭」，除了可審查法律或命令是否違憲外，更開放人民在窮盡審級救濟後，若認為法院「確定終局裁判」本身適用法律見解違憲，亦可聲請裁判憲法審查，強化基本人權保障。(2)「國民法官法」（2023 年正式上路）：凡年滿 **23 歲**、具中華民國國籍且於地方法院管轄區域內繼續居住滿 4 個月以上之國民，經隨機抽選與選任程序後，可由 **6 位國民法官與 3 位職業法官**共同組成合議庭，審理故意犯罪致死等重大刑事案件，全程參與聽審、認定有罪無罪與量刑，讓多元社會生活經驗融入司法判決，提升審判透明度與公信力。",
                  formula: "國民法官合議庭 ＝ 6 位國民法官（≧23 歲）＋ 3 位職業法官　｜　共同認定有罪與量刑",
                  svgCaption: "[超綱延伸] 國民法官合議庭組成與憲法法庭違憲審查圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="國民法官法與憲法訴訟法新制圖解">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣司法改革新制：國民法官法與憲法訴訟法</text>
  <rect x="20" y="48" width="214" height="188" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="127" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">國民法官法（2023 上路）</text>
  <g class="svg-anno">
    <rect x="36" y="88" width="182" height="36" rx="5" fill="#dbeafe" stroke="#2563eb"/>
    <text x="127" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">6 位國民法官 ＋ 3 位職業法官</text>
    <text x="127" y="146" text-anchor="middle" font-size="10.5" fill="#1e3a8a">資格：年滿 23 歲・住滿 4 個月</text>
    <text x="127" y="168" text-anchor="middle" font-size="10.5" fill="#1e3a8a">適用：故意犯罪致死等重大刑案</text>
    <text x="127" y="190" text-anchor="middle" font-size="10.5" fill="#1e3a8a">權限：共同決定有罪無罪與刑度</text>
    <text x="127" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">目標：納入多元視角・司法透明</text>
  </g>
  <rect x="246" y="48" width="214" height="188" rx="8" fill="#faf5ff" stroke="#a855f7"/>
  <text x="353" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#7e22ce">憲法訴訟法（2022 施行）</text>
  <g class="svg-anno">
    <rect x="262" y="88" width="182" height="36" rx="5" fill="#f3e8ff" stroke="#9333ea"/>
    <text x="353" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">司法院大法官組成「憲法法庭」</text>
    <text x="353" y="146" text-anchor="middle" font-size="10.5" fill="#581c87">審查法律與命令是否牴觸憲法</text>
    <text x="353" y="168" text-anchor="middle" font-size="10.5" fill="#581c87">新增「裁判憲法審查」制度</text>
    <text x="353" y="190" text-anchor="middle" font-size="10.5" fill="#581c87">以判決形式公開審理與宣告</text>
    <text x="353" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">目標：守護人權與憲法最高位階</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 一行為三責任：民事、刑事與行政責任並存",
                  content:
                    "同一個違法行為可能同時觸犯多部法律而須承擔「民事、刑事、行政」三種各自獨立的法律責任。以「酒後駕車撞傷路人並撞壞機車」為例：(1)「行政責任」：違反《道路交通管理處罰條例》，由監理或警察機關處以「罰鍰」、吊扣或吊銷駕照（罰鍰屬於行政罰，不留前科）；(2)「刑事責任」：觸犯《刑法》公共危險罪（不能安全駕駛）與過失傷害罪，經法院判決處以「有期徒刑、拘役或罰金」（罰金屬刑罰，會留前科紀錄）；(3)「民事責任」：依《民法》侵權行為，須賠償被害人的醫藥費、修車費與精神慰撫金。三種責任目的不同（懲罰犯罪、維持秩序、填補損害），即使與被害人達成民事和解，仍不能免除「非告訴乃論」的公共危險罪刑責與行政罰鍰。",
                  formula: "酒駕撞人 ＝ 行政責任（罰鍰・吊照）＋ 刑事責任（徒刑／罰金）＋ 民事責任（損害賠償）",
                  svgCaption: "[超綱延伸] 酒駕肇事一行為衍生民刑行政三責任圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="民刑行政三種法律責任並存圖解">
  <defs>
    <marker id="jhso8-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">一行為三責任：以「酒駕撞傷路人」為例</text>
  <rect x="148" y="42" width="184" height="34" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="240" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">酒駕撞傷路人並損毀機車</text>
  <line x1="184" y1="76" x2="88" y2="104" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso8-u6-m2)"/>
  <line x1="240" y1="76" x2="240" y2="104" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso8-u6-m2)"/>
  <line x1="296" y1="76" x2="392" y2="104" stroke="#475569" stroke-width="1.8" marker-end="url(#jhso8-u6-m2)"/>
  <g class="svg-anno">
    <rect x="18" y="110" width="138" height="126" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="87" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">行政責任</text>
    <text x="87" y="154" text-anchor="middle" font-size="10.5" fill="#78350f">道交管理處罰條例</text>
    <text x="87" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">處以「罰鍰」</text>
    <text x="87" y="196" text-anchor="middle" font-size="10.5" fill="#78350f">吊扣或吊銷駕照</text>
    <text x="87" y="218" text-anchor="middle" font-size="10" fill="#475569">行政機關開罰</text>
    <rect x="171" y="110" width="138" height="126" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">刑事責任</text>
    <text x="240" y="154" text-anchor="middle" font-size="10.5" fill="#7f1d1d">公共危險・過失傷害</text>
    <text x="240" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">徒刑・拘役・「罰金」</text>
    <text x="240" y="196" text-anchor="middle" font-size="10.5" fill="#7f1d1d">會留下刑事紀錄</text>
    <text x="240" y="218" text-anchor="middle" font-size="10" fill="#475569">法院依法審判</text>
    <rect x="324" y="110" width="138" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="393" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">民事責任</text>
    <text x="393" y="154" text-anchor="middle" font-size="10.5" fill="#1e3a8a">民法侵權行為</text>
    <text x="393" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">損害賠償</text>
    <text x="393" y="196" text-anchor="middle" font-size="10.5" fill="#1e3a8a">醫藥費・修車慰撫金</text>
    <text x="393" y="218" text-anchor="middle" font-size="10" fill="#475569">可透過和解調解處理</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "罰金 vs 罰鍰 vs 賠償金",
              subtitle: "一字之差對應截然不同的法律責任類別",
              headers: ["名詞", "所屬責任類別", "裁處機關與對象"],
              rows: [
                ["罰金", "刑事責任（刑罰）", "法院判決；繳交國庫，會留下犯罪前科紀錄"],
                ["罰鍰", "行政責任（行政罰）", "行政機關（如警察、環保局）開罰；繳交國庫，無前科"],
                ["損害賠償金", "民事責任（填補損害）", "賠償給「被害人」，可由雙方和解、調解或民事判決決定"]
              ],
              tip: "口訣記憶：「罰金是刑法（法院判）、罰鍰是行政法（紅單環保局）、賠償是民法（賠給被害人）」。"
            },
            {
              title: "和解 vs 調解（民事紛爭解決）",
              subtitle: "訴訟外紛爭解決機制（ADR）效力比較",
              headers: ["方式", "參與者", "法律效力"],
              rows: [
                ["私下和解", "僅當事人雙方自行協商", "具民法契約效力；若對方反悔仍須另行提起民事訴訟"],
                ["調解（鄉鎮市區調解委員會）", "雙方當事人 ＋ 公正第三方調解委員", "調解書經「法院核定」後，與民事確定判決具有同等效力，可直接強制執行"]
              ],
              tip: "經法院核定的調解書可直接向法院聲請「強制執行」，省去冗長訴訟成本！"
            }
          ],
          questions: [
            {
              id: "jh8-2-u3-q1",
              unitId: "jh8-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "台灣最新民法 18 歲成年判斷",
              stem: "2024 年暑假，剛滿 18 歲、已考取駕照的阿宏想獨立租屋並向車行分期購買一輛新機車，未事先告知父母便自行簽訂租賃與買賣契約。依我國現行《民法》規定，阿宏簽訂的這些契約效力為何？",
              options: [
                { label: "A", text: "完全有效，因為我國現行民法滿 18 歲即為成年完全行為能力人" },
                { label: "B", text: "效力未定，因為未滿 20 歲皆須父母事後承認才生效" },
                { label: "C", text: "自始無效，因為剛滿 18 歲屬於無行為能力人" },
                { label: "D", text: "僅租屋契約有效，買機車必須滿 20 歲才能簽約" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "我國《民法》已修正並於 2023 年 1 月 1 日正式施行「滿 18 歲為成年」。",
                  "阿宏已滿 18 歲，屬於完全行為能力人，獨立簽署租屋與買車契約均完全有效，無須法定代理人同意。"
                ],
                conceptBasis: "2023 年新制：台灣民法滿 18 歲即成年，具完全行為能力。",
                formula: "滿 18 歲成年 → 完全行為能力人 → 獨立簽約完全有效",
                optionAnalysis: {
                  A: "正確：現行民法滿 18 歲即成年，獨立簽約完全有效。",
                  B: "錯誤：20 歲成年為 2022 年底以前的舊法規定，已修正為 18 歲。",
                  C: "錯誤：無行為能力人是指未滿 7 歲或受監護宣告者。",
                  D: "錯誤：完全行為能力人對於租屋、買車、開戶與結婚皆可獨立為之。"
                }
              }
            },
            {
              id: "jh8-2-u3-q2",
              unitId: "jh8-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "法律位階金字塔效力",
              stem: "某部會為加速推動政策，自行訂定發布一項《管理辦法》，但該辦法中有一條規定限制人民集會自由，且明顯超出立法院通過之母法授權範圍並牴觸憲法保障。依「法律位階」原則，該條規定的效力為何？",
              options: [
                { label: "A", text: "仍然有效，因為行政命令發布時間較晚，優先於憲法" },
                { label: "B", text: "無效，因為命令位階低於法律與憲法，牴觸上位法即無效" },
                { label: "C", text: "在該部會管轄範圍內有效，對其他部會無效" },
                { label: "D", text: "只要經由鄉鎮市區調解委員會核定即可生效" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "行政機關發布之《管理辦法》屬於「命令」，位階低於立法院通過的「法律」與最高位階的「憲法」。",
                  "依法律位階原則，下位規範不得牴觸上位規範，牴觸者無效。"
                ],
                conceptBasis: "法律位階金字塔：憲法 ＞ 法律 ＞ 命令，下位牴觸上位無效。",
                formula: "命令（辦法）牴觸 法律／憲法 → 無效",
                optionAnalysis: {
                  A: "錯誤：後法優於前法僅適用於「同位階」法規，命令絕不可優先於憲法。",
                  B: "正確：命令牴觸法律或憲法即屬無效。",
                  C: "錯誤：違憲違法之命令在全國範圍內皆不具合法效力。",
                  D: "錯誤：調解委員會處理民事紛爭，無權審查或賦予違憲命令效力。"
                }
              }
            },
            {
              id: "jh8-2-u3-q3",
              unitId: "jh8-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "刑法年齡與少年事件處理法適用",
              stem: "就讀國三、現年 15 歲的小凱因一時貪念，在超商偷竊價值 800 元的耳機遭店員報警查獲。事後小凱父母連忙向超商賠償並達成和解，但警方仍依法移送法院。關於本案後續處理，下列敘述何者正確？",
              options: [
                { label: "A", text: "竊盜罪屬告訴乃論，既然父母已賠償和解，警方不得移送" },
                { label: "B", text: "小凱已滿 15 歲，應依《少年事件處理法》由少年法院優先考量保護處分" },
                { label: "C", text: "小凱未滿 18 歲屬於無責任能力人，法院完全不能給予任何處分" },
                { label: "D", text: "媒體可以公開小凱全名與就讀學校照片，以達警惕社會效果" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "竊盜罪屬「非告訴乃論」之罪，即使與被害人達成民事和解，警方仍須依法移送。",
                  "小凱 15 歲（介於 12 歲以上未滿 18 歲），適用《少年事件處理法》，一般竊盜案由少年法院以訓誡、保護管束等保護處分矯治輔導。"
                ],
                conceptBasis: "竊盜屬非告訴乃論；12–17 歲少年觸法優先適用少事法保護處分，且嚴禁媒體揭露個資。",
                formula: "15 歲竊盜（非告訴乃論）→ 少年法院 → 保護處分（禁止揭露個資）",
                optionAnalysis: {
                  A: "錯誤：竊盜罪為非告訴乃論，私下和解不能阻止司法追訴。",
                  B: "正確：15 歲適用少事法，且非重罪原則上採保護處分教育輔導。",
                  C: "錯誤：刑法未滿 14 歲才不罰，15 歲為限制責任能力且適用少事法保護處分。",
                  D: "錯誤：少事法明文禁止任何人於媒體揭露涉案少年姓名與足以辨識身分之資訊。"
                }
              }
            },
            {
              id: "jh8-2-u3-q4",
              unitId: "jh8-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "限制行為能力人契約效力判斷",
              stem: "現年 16 歲的高一學生小芸利用課餘時間存了一筆零用錢，她：(甲) 每天早上花 65 元在早餐店買三明治與豆漿；(乙) 未告知父母便到通訊行簽下 2 年期高價月租手機合約。依我國《民法》規定，甲、乙兩行為的效力分別為何？",
              options: [
                { label: "A", text: "甲、乙皆完全有效" },
                { label: "B", text: "甲、乙皆自始無效" },
                { label: "C", text: "甲直接有效；乙須經法定代理人承認始生效力" },
                { label: "D", text: "甲須經法定代理人承認；乙直接有效" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "16 歲屬於「限制行為能力人」（7 歲以上未滿 18 歲）。",
                  "(甲) 買早餐屬於「依其年齡及身分、日常生活所必需」，不須父母同意即直接有效。",
                  "(乙) 簽署 2 年期高價電信合約超出日常必需範圍，屬於效力未定，須經法定代理人事前允許或事後承認才生效。"
                ],
                conceptBasis: "限制行為能力人僅「純獲法律上利益」與「日常生活所必需」無須法定代理人同意。",
                formula: "16 歲限制行為能力：買早餐（日常必需→有效）；簽手機長約（須父母承認）",
                optionAnalysis: {
                  A: "錯誤：簽 2 年期高價電信合約非日常必需，未經父母同意不直接生效。",
                  B: "錯誤：買早餐屬日常必需有效，且未經允許之契約為「效力未定」而非直接自始無效。",
                  C: "正確：完全符合民法對限制行為能力人契約效力的規定。",
                  D: "錯誤：將甲、乙兩項行為的法律效力顛倒。"
                }
              }
            },
            {
              id: "jh8-2-u3-q5",
              unitId: "jh8-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・國民法官法審理規則 [超綱延伸]",
              stem: "[超綱延伸] 我國自 2023 年正式施行《國民法官法》，隨機抽選符合資格的公民進入法庭與職業法官共同審判重大刑事案件。下列關於國民法官制度的敘述，何者完全正確？",
              options: [
                { label: "A", text: "凡年滿 18 歲成年國民皆有機會獲選，由 9 位國民法官獨立判決" },
                { label: "B", text: "須年滿 23 歲且居住滿 4 個月，由 6 位國民法官與 3 位職業法官合審合判" },
                { label: "C", text: "國民法官僅能旁聽並決定被告有沒有罪，完全不能參與量刑討論" },
                { label: "D", text: "所有民事租屋糾紛與交通紅單申訴皆須由國民法官審理" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依《國民法官法》，國民法官資格須年滿 23 歲、具中華民國國籍且在地院管轄區繼續居住 4 個月以上。",
                  "合議庭由「6 位國民法官 ＋ 3 位職業法官」組成，全程共同認定有罪無罪與量刑（適用故意犯罪致死等重大刑案）。"
                ],
                conceptBasis: "[超綱延伸] 國民法官採「參審制」（合審合判），與美國由陪審團獨立認定事實的陪審制不同。",
                formula: "國民法官 ＝ 年滿 23 歲 ＋ 6 國民法官＋3 職業法官 ＋ 共同決定罪責與刑度",
                optionAnalysis: {
                  A: "錯誤：年齡門檻為 23 歲（非 18 歲），且須與 3 位職業法官合審而非獨立判決。",
                  B: "正確：資格年齡、合議庭人數與合審合判機制完全正確。",
                  C: "錯誤：國民法官同時參與「定罪」與「量刑」兩階段評議。",
                  D: "錯誤：國民法官僅適用於重大刑事案件，不適用於民事或行政案件。"
                }
              }
            },
            {
              id: "jh8-2-u3-q6",
              unitId: "jh8-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・民刑行政三種法律責任並存 [超綱延伸]",
              stem: "[超綱延伸] 某化學工廠負責人為節省處理費，偷排未經處理的劇毒廢水進入河川，導致下游養殖戶魚群大量暴斃。事後環保局依法開罰 600 萬元，檢察官依《水汙染防治法》刑責起訴負責人，養殖戶也聯合請求 300 萬元損失。上述三項處置分別對應哪三種法律責任？",
              options: [
                { label: "A", text: "環保局開罰為刑事罰金；檢察官起訴為行政責任；養殖戶求償為民事責任" },
                { label: "B", text: "環保局開罰為行政罰鍰；檢察官起訴為刑事責任；養殖戶求償為民事損害賠償" },
                { label: "C", text: "三項皆屬於刑事責任，只要賠錢給養殖戶即可全部免除" },
                { label: "D", text: "環保局開罰後即不得再由法院追究刑事與民事責任" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "環保局屬於行政機關，其開出的 600 萬元為「行政責任（罰鍰）」。",
                  "檢察官起訴追究犯罪處罰屬於「刑事責任」（可處徒刑或罰金）。",
                  "養殖戶請求填補魚群死亡財產損失屬於「民事責任（侵權行為損害賠償）」。"
                ],
                conceptBasis: "[超綱延伸] 同一違法行為可同時觸發行政、刑事與民事三種責任，彼此性質不同且可並存。",
                formula: "環保局開罰（行政罰鍰）＋ 檢察官起訴（刑事責任）＋ 養殖戶求償（民事賠償）",
                optionAnalysis: {
                  A: "錯誤：將行政機關罰鍰與司法刑事責任顛倒。",
                  B: "正確：精準對應行政罰鍰、刑事追訴與民事損害賠償三種責任。",
                  C: "錯誤：三種責任分屬公法與私法不同領域，民事賠償無法免除公法責任。",
                  D: "錯誤：行政、刑事、民事三責並行不悖，互不排斥。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
