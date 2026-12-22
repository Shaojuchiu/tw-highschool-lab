// 高二必修歷史（東亞史與世界史）教材與單元題庫
// 依 108 課綱編纂，100% 原創講義、詳解與教學 SVG
window.HISTORY_DATA_G2 = {
  gradeId: "h2",
  gradeLabel: "高二必修歷史（東亞史與世界史）",
  semesters: [
    {
      semesterId: "h2-1",
      semesterLabel: "二上",
      bookTitle: "必修東亞史：國家統治、人群移動與現代化",
      units: [
        // ============================================================
        // Ch1: h2-1-u1 東亞傳統國家體制、戶籍賦役與儒學文化圈
        // ============================================================
        {
          id: "h2-1-u1",
          gradeId: "h2",
          gradeLabel: "高二",
          semesterId: "h2-1",
          semesterLabel: "二上",
          bookLabel: "必修東亞史",
          track: "東亞史",
          code: "Ch1",
          title: "東亞傳統國家體制、戶籍賦役與儒學文化圈",
          subtitle: "從秦漢編戶齊民、唐宋制度變革到漢字律令朝貢體系",
          examTags: ["編戶齊民", "科舉制度", "租庸調與兩稅法", "唐宋變革", "東亞文化圈"],
          summary:
            "本單元探討東亞傳統國家的治理核心：秦漢確立郡縣與編戶齊民，隋唐以三省六部、科舉與律令建立典範，安史之亂後兩稅法與宋代科舉促成平民社會與理學興起；同時透過漢字、儒學、佛教與律令，形塑中、日、韓、越互動的東亞文化圈與朝貢體系。",
          lessons: {
            basic: {
              focus: "掌握秦漢郡縣、編戶齊民、選才演變（察舉→九品官人法→科舉）與東亞文化圈四大要素。",
              keyPoints: [
                {
                  heading: "秦漢郡縣制與「編戶齊民」的國家基礎",
                  content:
                    "秦始皇廢封建、行郡縣，地方官由中央任免且不得世襲，打破血緣貴族壟斷。國家將農民直接登錄於戶籍（編戶齊民），作為課徵田賦、人頭稅（算賦、口賦）及徵發兵役與力役的依據，並以什伍連坐強化基層控制。漢初雖採郡國並行，經漢景帝平七國之亂與漢武帝推恩令後，中央集權體制正式穩固。",
                  formula: "封建血緣分封 → 秦漢郡縣直轄 → 戶籍登錄（編戶齊民） → 賦稅＋兵役＋徭役直接歸中央",
                  svgCaption: "秦漢中央集權與編戶齊民運作架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="秦漢中央集權與編戶齊民運作架構圖">
  <defs>
    <marker id="hist-h2-1-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 1 L10 5 L0 9 Z" fill="#1e3a8a"/>
    </marker>
    <linearGradient id="hist-h2-1-u1-bg1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="url(#hist-h2-1-u1-bg1)" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">秦漢郡縣制與編戶齊民運作圖</text>
  <rect x="165" y="40" width="150" height="34" rx="6" fill="#1e3a8a"/>
  <text x="240" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">皇帝與中央三公九卿</text>
  <line x1="240" y1="74" x2="240" y2="96" stroke="#1e3a8a" stroke-width="2" marker-end="url(#hist-h2-1-u1-arr1)"/>
  <rect x="130" y="98" width="220" height="34" rx="6" fill="#2563eb"/>
  <text x="240" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">郡守（郡）→ 縣令（縣）流官任免</text>
  <line x1="240" y1="132" x2="240" y2="154" stroke="#1e3a8a" stroke-width="2" marker-end="url(#hist-h2-1-u1-arr1)"/>
  <rect x="40" y="156" width="400" height="38" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="240" y="179" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">基層里甲戶籍：編戶齊民（直接隸屬國家）</text>
  <g class="svg-anno">
    <rect x="30" y="208" width="128" height="34" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="94" y="229" text-anchor="middle" font-size="11" font-weight="600" fill="#92400e">田賦與人頭稅</text>
    <rect x="176" y="208" width="128" height="34" rx="5" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">兵役與力役徵發</text>
    <rect x="322" y="208" width="128" height="34" rx="5" fill="#fce7f3" stroke="#db2777"/>
    <text x="386" y="229" text-anchor="middle" font-size="11" font-weight="600" fill="#9d174d">什伍連坐控管</text>
    <line x1="94" y1="194" x2="94" y2="206" stroke="#d97706" stroke-width="1.5"/>
    <line x1="240" y1="194" x2="240" y2="206" stroke="#16a34a" stroke-width="1.5"/>
    <line x1="386" y1="194" x2="386" y2="206" stroke="#db2777" stroke-width="1.5"/>
  </g>
</svg>`
                },
                {
                  heading: "東亞文化圈的四大核心要素與傳播",
                  content:
                    "隋唐時期國力鼎盛，周邊的日本（遣唐使、大化革新）、新羅（統一新羅）、渤海與越南深受中華文化影響，形塑以「漢字、儒學、律令制度、大乘佛教」為核心的東亞文化圈。各國並非盲目照搬，而是進行本土化調適，例如日本融合神道教並發展假名文字、朝鮮於 15 世紀創制訓民正音（韓文）、越南則創造喃字。",
                  formula: "東亞文化圈四大支柱 ＝ 漢字（共同書面語）＋ 儒學（倫理政治）＋ 律令（法政體制）＋ 佛教（宗教思想）",
                  svgCaption: "隋唐東亞文化圈四要素與在地化輻射圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="隋唐東亞文化圈四要素與在地化輻射圖">
  <defs>
    <marker id="hist-h2-1-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#115e59">隋唐東亞文化圈：四要素與在地轉化</text>
  <circle cx="240" cy="136" r="54" fill="#0f766e"/>
  <text x="240" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">隋唐帝國</text>
  <text x="240" y="139" text-anchor="middle" font-size="10.5" fill="#ccfbf1">漢字・儒學</text>
  <text x="240" y="158" text-anchor="middle" font-size="10.5" fill="#ccfbf1">律令・佛教</text>
  <line x1="188" y1="114" x2="132" y2="86" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u1-arr2)"/>
  <line x1="292" y1="114" x2="348" y2="86" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u1-arr2)"/>
  <line x1="188" y1="158" x2="132" y2="188" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u1-arr2)"/>
  <line x1="292" y1="158" x2="348" y2="188" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u1-arr2)"/>
  <g class="svg-anno">
    <rect x="20" y="48" width="112" height="58" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="76" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">朝鮮半島</text>
    <text x="76" y="83" text-anchor="middle" font-size="10.5" fill="#334155">國學・科舉制</text>
    <text x="76" y="98" text-anchor="middle" font-size="10.5" fill="#334155">後創訓民正音</text>
    <rect x="348" y="48" width="112" height="58" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="404" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">日本列島</text>
    <text x="404" y="83" text-anchor="middle" font-size="10.5" fill="#334155">大化革新律令</text>
    <text x="404" y="98" text-anchor="middle" font-size="10.5" fill="#334155">保留天皇創假名</text>
    <rect x="20" y="170" width="112" height="58" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="76" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">越南</text>
    <text x="76" y="205" text-anchor="middle" font-size="10.5" fill="#334155">儒學科舉建國</text>
    <text x="76" y="220" text-anchor="middle" font-size="10.5" fill="#334155">自創喃字抗北</text>
    <rect x="348" y="170" width="112" height="58" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="404" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">渤海・琉球</text>
    <text x="404" y="205" text-anchor="middle" font-size="10.5" fill="#334155">仿唐都城制度</text>
    <text x="404" y="220" text-anchor="middle" font-size="10.5" fill="#334155">朝貢漢字外交</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "試區分漢代察舉制與隋唐科舉制在選拔標準上的最大差異（地方推薦品行 vs 中央考試才學）。"
            },
            standard: {
              focus: "分析唐代均田制與租庸調崩壞轉向兩稅法的結構原因，以及唐宋變革的社會與思想轉型。",
              keyPoints: [
                {
                  heading: "從「租庸調」到「兩稅法」的賦稅大轉折",
                  content:
                    "唐初採均田制，國家授田予丁男，配合「租庸調」制（以人丁為課稅核心：納穀為租、輸絹為調、服役或納絹代役為庸）。安史之亂後戶籍散亂、土地兼併劇烈，均田制瓦解。唐德宗建中元年（780年）採楊炎建議推行「兩稅法」：改依資產與田畝課稅、分夏秋兩季徵收、戶無主客以見居為簿，正式開啟中國稅制「由人丁轉向財產」的里程碑。",
                  formula: "均田制＋租庸調（以丁為本、實物納稅） → 安史之亂均田瓦解 → 兩稅法（以資產為本、夏秋兩徵、貨幣計稅）",
                  svgCaption: "唐代租庸調制與兩稅法核心機制對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐代租庸調制與兩稅法核心機制對照圖">
  <defs>
    <marker id="hist-h2-1-u1-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f">唐代賦稅轉型：租庸調 → 兩稅法（780年）</text>
  <rect x="20" y="44" width="188" height="196" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <rect x="20" y="44" width="188" height="30" rx="8" fill="#d97706"/>
  <text x="114" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">前期：租庸調制</text>
  <g class="svg-anno">
    <text x="32" y="96" font-size="11.5" font-weight="600" fill="#92400e">• 前提：均田制國家授田</text>
    <text x="32" y="120" font-size="11.5" fill="#334155">• 課稅標準：以「人丁」為本</text>
    <text x="32" y="144" font-size="11.5" fill="#334155">• 租（粟）調（帛）庸（代役）</text>
    <text x="32" y="168" font-size="11.5" fill="#334155">• 限制：須回原籍納稅</text>
    <text x="32" y="196" font-size="11" font-weight="600" fill="#b91c1c">危機：安史之亂後戶籍散失</text>
    <text x="32" y="216" font-size="11" font-weight="600" fill="#b91c1c">土地兼併、逃戶激增</text>
  </g>
  <line x1="212" y1="140" x2="264" y2="140" stroke="#b45309" stroke-width="2.5" marker-end="url(#hist-h2-1-u1-arr3)"/>
  <text x="238" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">楊炎改革</text>
  <rect x="272" y="44" width="188" height="196" rx="8" fill="#ffffff" stroke="#0369a1" stroke-width="1.5"/>
  <rect x="272" y="44" width="188" height="30" rx="8" fill="#0369a1"/>
  <text x="366" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">後期：兩稅法</text>
  <g class="svg-anno">
    <text x="284" y="96" font-size="11.5" font-weight="600" fill="#075985">• 原則：量出以制入</text>
    <text x="284" y="120" font-size="11.5" fill="#334155">• 課稅標準：以「資產」為本</text>
    <text x="284" y="144" font-size="11.5" fill="#334155">• 徵期：夏秋兩季徵收</text>
    <text x="284" y="168" font-size="11.5" fill="#334155">• 戶籍：見居為簿、不分主客</text>
    <text x="284" y="196" font-size="11" font-weight="600" fill="#15803d">意義：減輕人身束縛</text>
    <text x="284" y="216" font-size="11" font-weight="600" fill="#15803d">為後世一條鞭法先聲</text>
  </g>
</svg>`
                },
                {
                  heading: "唐宋變革：從門第貴族社會到科舉平民社會",
                  content:
                    "魏晉至唐初由門閥士族掌握政治與文化話語權；唐末五代戰亂摧毀舊士族，宋代擴大科舉取士並實施「糊名、謄錄、殿試」防弊，促成寒門子弟藉讀書入仕的「士大夫社會」。經濟上，坊市隔離崩解、夜市興起、交子出現，商業繁榮；思想上，面對佛道挑戰，朱熹等人建構「理學」，將《四書》定為儒學核心，成為元明清科舉與東亞各國官學標準。",
                  formula: "唐代門閥貴族＋坊市分離 → 宋代科舉糊名殿試＋坊市合一＋朱熹理學（四書集注）",
                  svgCaption: "唐宋變革四維度（政治、社會、經濟、思想）演變圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="唐宋變革四維度演變圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">唐宋變革：中古貴族社會 → 近世平民社會</text>
  <rect x="20" y="42" width="84" height="26" rx="4" fill="#475569"/>
  <text x="62" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">面向</text>
  <rect x="110" y="42" width="166" height="26" rx="4" fill="#b45309"/>
  <text x="193" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">唐代（中古特徵）</text>
  <rect x="282" y="42" width="178" height="26" rx="4" fill="#1d4ed8"/>
  <text x="371" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">宋代（近世轉型）</text>
  <g class="svg-anno">
    <rect x="20" y="74" width="84" height="38" rx="4" fill="#e2e8f0"/>
    <text x="62" y="97" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">政治權力</text>
    <rect x="110" y="74" width="166" height="38" rx="4" fill="#fef3c7"/>
    <text x="193" y="97" text-anchor="middle" font-size="11" fill="#78350f">門閥共治、三省分權</text>
    <rect x="282" y="74" width="178" height="38" rx="4" fill="#dbeafe"/>
    <text x="371" y="97" text-anchor="middle" font-size="11" fill="#1e3a8a">重文輕武、君權獨尊</text>

    <rect x="20" y="118" width="84" height="38" rx="4" fill="#e2e8f0"/>
    <text x="62" y="141" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">社會流動</text>
    <rect x="110" y="118" width="166" height="38" rx="4" fill="#fef3c7"/>
    <text x="193" y="141" text-anchor="middle" font-size="11" fill="#78350f">重視門第、科舉名額少</text>
    <rect x="282" y="118" width="178" height="38" rx="4" fill="#dbeafe"/>
    <text x="371" y="141" text-anchor="middle" font-size="11" fill="#1e3a8a">糊名殿試、平民士大夫起</text>

    <rect x="20" y="162" width="84" height="38" rx="4" fill="#e2e8f0"/>
    <text x="62" y="185" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">城市商業</text>
    <rect x="110" y="162" width="166" height="38" rx="4" fill="#fef3c7"/>
    <text x="193" y="185" text-anchor="middle" font-size="11" fill="#78350f">坊市分離、宵禁嚴格</text>
    <rect x="282" y="162" width="178" height="38" rx="4" fill="#dbeafe"/>
    <text x="371" y="185" text-anchor="middle" font-size="11" fill="#1e3a8a">坊市合一、夜市與交子</text>

    <rect x="20" y="206" width="84" height="38" rx="4" fill="#e2e8f0"/>
    <text x="62" y="229" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">學術思想</text>
    <rect x="110" y="206" width="166" height="38" rx="4" fill="#fef3c7"/>
    <text x="193" y="229" text-anchor="middle" font-size="11" fill="#78350f">章句訓詁、佛道鼎盛</text>
    <rect x="282" y="206" width="178" height="38" rx="4" fill="#dbeafe"/>
    <text x="371" y="229" text-anchor="middle" font-size="11" fill="#1e3a8a">程朱理學、四書成官學</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何說兩稅法『戶無主客，以見居為簿』大幅削弱了國家對農民的人身束縛？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析東亞「冊封朝貢體系」的政治與貿易雙重性，以及日、韓、越對「華夷秩序」的差異化回應。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 東亞朝貢體系的運作邏輯與「厚往薄來」",
                  content:
                    "[超綱延伸] 傳統東亞國際秩序以中國為中心構成「冊封—朝貢體系」：周邊政權遣使奉表納貢、奉中國正朔以換取皇帝冊封的統治正當性；中國則以「厚往薄來」回賜珍品並特許使團進行附帶互市。對中原王朝而言，朝貢重在政治威望與邊境安定；對朝鮮、琉球、越南等國而言，則是兼具外交安全保障與高利潤貿易的制度管道。",
                  formula: "周邊奉正朔納貢 ＋ 附帶互市 ⇄ 中原王朝頒冊封 ＋ 厚往薄來回賜（政治從屬與貿易互利並存）",
                  svgCaption: "東亞冊封朝貢體系的政治與經濟雙向循環圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="東亞冊封朝貢體系的政治與經濟雙向循環圖">
  <defs>
    <marker id="hist-h2-1-u1-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#7c3aed"/>
    </marker>
    <marker id="hist-h2-1-u1-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#581c87">[超綱延伸] 東亞冊封朝貢體系雙向機制</text>
  <rect x="26" y="88" width="128" height="84" rx="8" fill="#6d28d9"/>
  <text x="90" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">中原王朝</text>
  <text x="90" y="145" text-anchor="middle" font-size="11" fill="#ede9fe">天朝上國・正朔</text>
  <rect x="326" y="88" width="128" height="84" rx="8" fill="#047857"/>
  <text x="390" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">周邊朝貢國</text>
  <text x="390" y="145" text-anchor="middle" font-size="11" fill="#d1fae5">朝鮮・琉球・越南</text>
  <path d="M156 106 Q240 58 322 106" fill="none" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#hist-h2-1-u1-arr4)"/>
  <path d="M324 154 Q240 202 158 154" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#hist-h2-1-u1-arr5)"/>
  <g class="svg-anno">
    <rect x="164" y="42" width="152" height="40" rx="5" fill="#ffffff" stroke="#a78bfa"/>
    <text x="240" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">冊封正當性＋厚往薄來</text>
    <text x="240" y="76" text-anchor="middle" font-size="10.5" fill="#4c1d95">回賜絲綢瓷器・特許互市</text>
    <rect x="164" y="179" width="152" height="40" rx="5" fill="#ffffff" stroke="#34d399"/>
    <text x="240" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">奉表稱臣＋進獻方物</text>
    <text x="240" y="213" text-anchor="middle" font-size="10.5" fill="#064e3b">輸入典籍技術・保障安全</text>
    <text x="240" y="242" text-anchor="middle" font-size="10.5" font-weight="600" fill="#6b21a8">註：越南常採「外王內帝」，日本自隋唐後多拒稱臣</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 內藤湖南「唐宋變革論」與小中華意識",
                  content:
                    "[超綱延伸] 日本學者內藤湖南提出「唐宋變革論」，認為中國史自宋代起進入「近世」：君主獨裁強化但平民機會增加、貨幣經濟擴張。另一方面，清兵入關後，朝鮮與日本儒者認為中原淪於夷狄，遂興起「小中華意識」（如朝鮮自居儒學正統、日本山鹿素行提倡《中朝事實》），呈現東亞各國對「中華」概念的去中心化與自我認同建構。",
                  formula: "明清易代（1644） → 華夷變態論 → 朝鮮「小中華」＋日本「中朝意識」→ 東亞儒學多元中心化",
                  svgCaption: "17世紀明清鼎革與東亞華夷秩序重構示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="17世紀明清鼎革與東亞華夷秩序重構示意圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 1644明清易代與東亞「小中華」重構</text>
  <rect x="150" y="40" width="180" height="42" rx="6" fill="#991b1b"/>
  <text x="240" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1644 清軍入關</text>
  <text x="240" y="74" text-anchor="middle" font-size="10.5" fill="#fecaca">滿洲統治中原・薙髮易服</text>
  <line x1="190" y1="82" x2="94" y2="118" stroke="#64748b" stroke-width="1.8"/>
  <line x1="240" y1="82" x2="240" y2="118" stroke="#64748b" stroke-width="1.8"/>
  <line x1="290" y1="82" x2="386" y2="118" stroke="#64748b" stroke-width="1.8"/>
  <g class="svg-anno">
    <rect x="20" y="120" width="136" height="118" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="88" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">朝鮮王朝</text>
    <text x="88" y="164" text-anchor="middle" font-size="10.5" fill="#334155">表面向清朝貢</text>
    <text x="88" y="182" text-anchor="middle" font-size="10.5" fill="#334155">內部仍用明崇禎紀年</text>
    <text x="88" y="200" text-anchor="middle" font-size="10.5" fill="#334155">自詡儒家道統唯一</text>
    <text x="88" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">→ 崇明小中華</text>

    <rect x="172" y="120" width="136" height="118" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">江戶日本</text>
    <text x="240" y="164" text-anchor="middle" font-size="10.5" fill="#334155">《華夷變態》視清為夷</text>
    <text x="240" y="182" text-anchor="middle" font-size="10.5" fill="#334155">推崇天皇萬世一系</text>
    <text x="240" y="200" text-anchor="middle" font-size="10.5" fill="#334155">建立長崎互市自居中</text>
    <text x="240" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">→ 日本型華夷秩序</text>

    <rect x="324" y="120" width="136" height="118" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="392" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">越南（大越）</text>
    <text x="392" y="164" text-anchor="middle" font-size="10.5" fill="#334155">延續「外王內帝」</text>
    <text x="392" y="182" text-anchor="middle" font-size="10.5" fill="#334155">北稱國王、內稱皇帝</text>
    <text x="392" y="200" text-anchor="middle" font-size="10.5" fill="#334155">對高棉占婆行朝貢</text>
    <text x="392" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">→ 南國中華自居</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何清初朝鮮與日本都以『小中華』或『中朝』自居？這反映出東亞文化圈的『中華』認同具有何種特質？"
            }
          },
          confusions: [
            {
              title: "中國歷代三大選才制度（察舉、九品官人法、科舉）對比",
              compareTable: {
                headers: ["制度名稱", "盛行時代", "選拔方式與標準", "社會與政治影響"],
                rows: [
                  ["察舉制", "兩漢", "地方長官考察推薦（孝廉、茂才）", "初期重品行，後期流於世家豪強把持"],
                  ["九品官人法", "魏晉南北朝", "中央派中正官依家世與才德評九品", "演變為「上品無寒門，下品無勢族」"],
                  ["科舉制", "隋唐至清末", "分科筆試、自由報考（宋加糊名殿試）", "打破門閥壟斷，促進階層流動與儒學普及"]
                ]
              },
              trapAlert: "陷阱提醒：九品官人法創立初衷（曹魏陳群）原為補救戰亂戶籍散失，兼顧家世與才德，是到西晉以後才徹底僵化為只看門第。"
            },
            {
              title: "東亞各國學習唐制時的「選擇性吸收」比較",
              compareTable: {
                headers: ["國家", "引入唐制內容", "未照搬或在地化項目"],
                rows: [
                  ["日本", "律令、班田收授法、都城（平城京）、佛教", "未全面推行科舉制（保留貴族世襲）、未採宦官制度"],
                  ["新羅／高麗", "律令、國學、佛教；高麗全面行科舉", "新羅保留骨品制限制下層貴族升遷"],
                  ["越南", "漢字、儒學、科舉、律令", "自創喃字，採「外王內帝」維持獨立主權"]
                ]
              },
              trapAlert: "陷阱提醒：常誤以為日本大化革新完全照搬唐制，實際上日本並未真正建立平民科舉制，官位長期由公卿貴族與後來的武士階層掌握。"
            }
          ],
          questions: [
            {
              id: "hist-h2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "秦漢帝國能有效動員全國人力興建長城、徵調軍隊並穩定收取稅收，最關鍵的基層統治制度為何？",
              options: [
                { label: "A", text: "透過郡縣官員建立戶籍，實施「編戶齊民」直接掌握農民" },
                { label: "B", text: "由各地諸侯世襲封地並自行決定是否向中央納貢" },
                { label: "C", text: "推行兩稅法，僅依商人營業額課徵白銀取代力役" },
                { label: "D", text: "委託大莊園貴族代管農奴，中央不直接登錄平民戶口" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "秦漢推行郡縣制後，打破周代封建貴族對地方人口的私有，將全國平民直接納入國家戶籍。",
                  "此「編戶齊民」制度讓中央得以直接課徵田賦、人頭稅並徵發兵役與徭役。"
                ],
                conceptBasis: "秦漢郡縣制與編戶齊民是傳統中國中央集權國家的財政與兵役基石。",
                optionAnalysis: {
                  A: "正確：編戶齊民使農民直接隸屬國家，成為秦漢賦稅與兵役動員的基礎。",
                  B: "錯誤：諸侯世襲分封屬於周代封建制，秦漢中央集權正是要削弱此制。",
                  C: "錯誤：兩稅法為中唐楊炎所創，全面折銀則要到明代一條鞭法。",
                  D: "錯誤：莊園農奴制與中古歐洲封建較相近，與秦漢直接編戶統治相反。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "隋唐時期形塑的「東亞文化圈」涵蓋中、日、韓、越等地區，下列哪一組合最準確涵蓋其四大核心要素？",
              options: [
                { label: "A", text: "拼音字母、伊斯蘭教、封建莊園、行會制度" },
                { label: "B", text: "漢字、儒學、律令制度、大乘佛教" },
                { label: "C", text: "楔形文字、基督教、城邦民主、羅馬法" },
                { label: "D", text: "漢字、道教、科舉制度、海上絲路" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "學術界定義東亞文化圈（漢字文化圈）的四大制度與文化支柱為：漢字、儒學、律令制度、大乘佛教。",
                  "道教雖起源於中國，但未如大乘佛教般在日、韓、越成為核心國家宗教；科舉也未被日本全面採用。"
                ],
                conceptBasis: "東亞文化圈四大核心為漢字、儒學、律令與佛教。",
                optionAnalysis: {
                  A: "錯誤：伊斯蘭教與封建莊園分屬西亞與中古西歐文明特徵。",
                  B: "正確：漢字、儒學、律令與大乘佛教共同構成東亞各國共享的文化基底。",
                  C: "錯誤：此組為西亞古文明與地中海希臘羅馬文明要素。",
                  D: "錯誤：日本未全面採行科舉，且佛教的影響力遠大於道教。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "唐德宗建中元年（780年），宰相楊炎上奏指出：「凡百役之費，一錢之斂，先度其數而賦於人，量出以制入。戶無主客，以見居為簿；人無丁中，以貧富為差。」這項改革帶來的歷史轉折為何？",
              options: [
                { label: "A", text: "強化政府對均田制下農民的授田義務，杜絕土地買賣" },
                { label: "B", text: "將所有稅目全面折算白銀徵收，結束中國銅錢流通" },
                { label: "C", text: "稅制由「以人丁為本」轉向「以資產為本」，放寬對人民遷徙的束縛" },
                { label: "D", text: "廢除商人營業稅，僅針對原籍地主徵收單一田賦" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹引文為唐代楊炎推行「兩稅法」的核心原則。",
                  "「戶無主客，以見居為簿」打破原籍限制，「以貧富為差」代表課稅基準從人丁轉向資產與土地。"
                ],
                conceptBasis: "兩稅法是中國賦稅史從人頭實物稅轉向財產稅的重要轉折點。",
                optionAnalysis: {
                  A: "錯誤：兩稅法正是在均田制徹底瓦解、承認土地兼併現狀下推行的。",
                  B: "錯誤：兩稅法雖開始計錢，但並未全面折銀，更未結束銅錢流通。",
                  C: "正確：改以資產貧富與現居地課稅，減輕人身束縛並順應人口流動。",
                  D: "錯誤：兩稅法對行商亦課徵三十分之一的稅，並非廢除商稅。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "關於宋代相較於唐代的社會與制度變遷（即學界所稱「唐宋變革」），下列敘述何者錯誤？",
              options: [
                { label: "A", text: "科舉增設糊名、謄錄與殿試，使平民出身的士大夫大幅增加" },
                { label: "B", text: "城市坊市制度瓦解，商業活動突破時間與空間限制，夜市興盛" },
                { label: "C", text: "儒學吸收佛道思辨而形成理學，《四書》地位逐步超越《五經》" },
                { label: "D", text: "地方節度使掌握軍政財大權，形成比唐代更嚴重的藩鎮割據" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "宋太祖吸取唐末五代藩鎮割據教訓，採「強幹弱枝、重文輕武」，收奪節度使兵權、財權與行政權，並未出現比唐代更嚴重的藩鎮割據。"
                ],
                conceptBasis: "宋代透過杯酒釋兵權、派文臣知州與轉運使，徹底消除藩鎮割據問題。",
                optionAnalysis: {
                  A: "不選（敘述正確）：宋代科舉防弊制度完善，大幅促進社會階層流動。",
                  B: "不選（敘述正確）：北宋開封等地坊市合一，夜市與瓦舍勾欄繁榮。",
                  C: "不選（敘述正確）：程朱理學興起，朱熹《四書集注》深刻影響後世。",
                  D: "正確（本敘述錯誤）：宋代成功消弭藩鎮割據，改以中央集權與文人政治為主軸。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨區比較素養",
              stem: "日本在 7 世紀推行「大化革新」大量效法唐代律令與土地制度，但在長期的制度演變中，日本與中國唐宋體制最顯著的差異為何？",
              options: [
                { label: "A", text: "日本未真正落實平民科舉制，政權長期由貴族公卿與武士階層掌握" },
                { label: "B", text: "日本完全拒絕引進漢字與佛教，僅保留本土神道教信仰" },
                { label: "C", text: "日本天皇頻繁改朝換代，比中國更容易出現平民起義稱帝" },
                { label: "D", text: "日本自大化革新起便全面廢除莊園私有土地，直到近代" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "日本大化革新仿行律令與班田收授法，但官僚體系始終以貴族門第為主，未建立中國式開放平民競爭的科舉制度。",
                  "平安時代以後隨著莊園制擴大與武士崛起，進一步走向幕府封建體制。"
                ],
                conceptBasis: "東亞各國對中華制度皆有選擇性吸收與在地調適。",
                optionAnalysis: {
                  A: "正確：日本未落實科舉制，公卿貴族與後來的武士幕府主導政治。",
                  B: "錯誤：日本大量吸收漢字並發展假名，佛教更與神道教融合並存。",
                  C: "錯誤：日本維持天皇「萬世一系」傳統，實權雖旁落但未改易皇統。",
                  D: "錯誤：日本班田制實施不久即因開墾私田而瓦解，反而是莊園制大興。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀題",
              stem: "某部史書記載：「今立中正，定九品，高下任意，榮辱在手……計資定品，惟以閥閱為先，致使上品無寒門，下品無勢族。」這段評論反映的是哪一時期的選才弊端？",
              options: [
                { label: "A", text: "西漢武帝推行察舉孝廉初期" },
                { label: "B", text: "魏晉南北朝時期的九品官人法後期" },
                { label: "C", text: "北宋實施糊名與謄錄後的科舉制度" },
                { label: "D", text: "明清兩代以八股文取士的殿試制度" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "引文關鍵詞為「中正」、「定九品」、「上品無寒門，下品無勢族」。",
                  "此為魏晉南北朝「九品官人法」（九品中正制）後期淪為門閥世族壟斷仕途的寫照。"
                ],
                conceptBasis: "九品官人法後期僅憑家世門第評品，促成魏晉門閥政治。",
                optionAnalysis: {
                  A: "錯誤：西漢察舉由地方郡守推薦，並無「中正官」與「九品」分等。",
                  B: "正確：九品官人法原意兼重才德，後期卻完全被世族閥閱壟斷。",
                  C: "錯誤：北宋糊名謄錄是為了防止閱卷官偏袒權貴，與門閥壟斷相反。",
                  D: "錯誤：明清八股取士雖僵化思想，但仍對平民開放報考，非中正定品。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 關於傳統東亞「冊封朝貢體系」的運作實態，學者指出它並非單純的軍事征服關係，而是一種「以禮儀名分換取實質利益」的互動機制。下列哪一現象最能佐證此觀點？",
              options: [
                { label: "A", text: "中原王朝每年派駐常備軍隊直接統治朝鮮與琉球的所有郡縣" },
                { label: "B", text: "朝貢國使團進貢方物後，必須全額繳納高額關稅且不得帶回任何回賜" },
                { label: "C", text: "明清實行「厚往薄來」回賜並特許附帶互市，使琉球、朝鮮積極遣使以兼得安全與貿易利潤" },
                { label: "D", text: "日本江戶幕府為獲取白銀，主動向清朝稱臣並接受清帝冊封為日本國王" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "朝貢體系的核心在於政治禮儀上的「稱臣納貢」與經濟上的「厚往薄來、特許互市」相互交換。",
                  "中原王朝極少直接派官駐軍統治朝貢國內政，反而是透過高額回賜與官方貿易特許吸引周邊政權維繫和平。"
                ],
                conceptBasis: "東亞朝貢體系兼具政治正當性與官方貿易管道的雙重性質。",
                optionAnalysis: {
                  A: "錯誤：朝貢國保有高度內政自主權，並非由中原王朝直接設郡縣統治。",
                  B: "錯誤：朝貢貿易常採免稅與厚賜，朝貢國往往能從中獲得可觀經濟利益。",
                  C: "正確：厚往薄來與附帶互市正是維繫朝鮮、琉球積極參與朝貢體系的誘因。",
                  D: "錯誤：江戶幕府並未向清朝稱臣受封，僅在長崎維持非朝貢的民間商船互市。"
                }
              }
            },
            {
              id: "hist-h2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 1644年清軍入關後，朝鮮王朝在對清外交文書使用清朝年號，但在國內私家著述與祭祀仍沿用明代「崇禎」紀年；同期日本儒者則撰寫《華夷變態》，主張「中華」已移至日本。這兩股現象共同反映了什麼歷史意涵？",
              options: [
                { label: "A", text: "朝鮮與日本已全面放棄儒學，改採西方國際法作為外交準則" },
                { label: "B", text: "清朝因軍事弱勢無法要求朝鮮朝貢，只能與其簽訂平等條約" },
                { label: "C", text: "東亞各國在17世紀已形成現代意義下的單一民族國家聯盟" },
                { label: "D", text: "「中華」在東亞已由地理政權轉化為文化道統概念，周邊國家據此建構「小中華」自我認同" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "明清鼎革衝擊了傳統以漢人王朝為中心的華夷秩序。",
                  "朝鮮與日本皆未放棄儒學，而是主張「中華」代表禮樂文化道統；當滿洲入主中原時，周邊儒學國家遂自居正統，形成多元的「小中華」意識。"
                ],
                conceptBasis: "17世紀華夷變態促使東亞文化圈出現去中心化的「小中華」認同建構。",
                optionAnalysis: {
                  A: "錯誤：兩國恰恰是以儒學正統自居，尚未採用西方近代國際法。",
                  B: "錯誤：清朝在丙子胡亂後已迫使朝鮮臣服朝貢，並非軍事弱勢。",
                  C: "錯誤：此時期仍屬傳統華夷秩序思維，並非現代民族國家聯盟。",
                  D: "正確：反映「中華」被文化化與去中心化，成為朝鮮與日本建構主體認同的工具。"
                }
              }
            }
          ]
        },

        // ============================================================
        // Ch2: h2-1-u2 東亞人群移動、白銀貿易與多元帝國治理
        // ============================================================
        {
          id: "h2-1-u2",
          gradeId: "h2",
          gradeLabel: "高二",
          semesterId: "h2-1",
          semesterLabel: "二上",
          bookLabel: "必修東亞史",
          track: "東亞史",
          code: "Ch2",
          title: "東亞人群移動、白銀貿易與多元帝國治理",
          subtitle: "大航海白銀流入、賦稅貨幣化、華僑移墾與滿清多元帝國",
          examTags: ["絲路與市舶司", "美洲白銀與一條鞭法", "攤丁入畝", "明清海禁與下南洋", "清代多元統治"],
          summary:
            "本單元聚焦東亞與全球市場的連結：從陸海絲路到 16 世紀大航海時代，日本與美洲白銀經馬尼拉大帆船大量湧入中國，推動明代「一條鞭法」與清代「攤丁入畝」的稅制貨幣化；同時探討明清海禁下華商華僑移居東南亞（下南洋）的歷史，以及清帝國對漢、滿、蒙、藏、回實施「因俗而治」的多元帝國體制。",
          lessons: {
            basic: {
              focus: "認識陸海貿易轉移、16–18世紀白銀流入東亞路線，以及一條鞭法與攤丁入畝的演變。",
              keyPoints: [
                {
                  heading: "大航海時代的白銀東流與中國市場磁吸",
                  content:
                    "16 世紀起，歐洲人開啟地理大發現，中國的生絲、瓷器、茶葉成為全球搶手商品，但中國對歐洲工業品需求有限，形成長期貿易順差。於是來自日本（石見銀山）與美洲（波托西、墨西哥銀礦，經西班牙「馬尼拉大帆船」運至菲律賓）的白銀大量湧入中國，使白銀在明中葉以後成為主要流通與納稅貨幣。",
                  formula: "美洲白銀（馬尼拉大帆船）＋ 日本白銀 → 換取中國生絲・瓷器・茶葉 → 明清白銀貨幣化",
                  svgCaption: "16-17世紀東亞白銀貿易流向示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="16-17世紀東亞白銀貿易流向示意圖">
  <defs>
    <marker id="hist-h2-1-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0284c7"/>
    </marker>
    <marker id="hist-h2-1-u2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">16–17世紀白銀東流與東亞貿易網絡</text>
  <rect x="24" y="92" width="116" height="72" rx="8" fill="#0369a1"/>
  <text x="82" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">明清中國</text>
  <text x="82" y="142" text-anchor="middle" font-size="10.5" fill="#e0f2fe">出口生絲・瓷器・茶</text>
  <rect x="200" y="46" width="116" height="46" rx="6" fill="#0f766e"/>
  <text x="258" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">日本（長崎）</text>
  <text x="258" y="82" text-anchor="middle" font-size="10" fill="#ccfbf1">石見銀山產銀</text>
  <rect x="200" y="168" width="116" height="46" rx="6" fill="#7c2d12"/>
  <text x="258" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">馬尼拉・澳門</text>
  <text x="258" y="204" text-anchor="middle" font-size="10" fill="#ffedd5">白銀中轉港</text>
  <rect x="358" y="168" width="102" height="46" rx="6" fill="#475569"/>
  <text x="409" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">美洲銀礦</text>
  <text x="409" y="204" text-anchor="middle" font-size="10" fill="#e2e8f0">波托西・墨西哥</text>
  <line x1="198" y1="74" x2="144" y2="108" stroke="#0284c7" stroke-width="2.2" marker-end="url(#hist-h2-1-u2-arr1)"/>
  <line x1="356" y1="191" x2="319" y2="191" stroke="#0284c7" stroke-width="2.2" marker-end="url(#hist-h2-1-u2-arr1)"/>
  <line x1="198" y1="184" x2="144" y2="152" stroke="#0284c7" stroke-width="2.2" marker-end="url(#hist-h2-1-u2-arr1)"/>
  <path d="M142 132 Q258 128 356 172" fill="none" stroke="#b45309" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#hist-h2-1-u2-arr2)"/>
  <g class="svg-anno">
    <text x="160" y="76" font-size="10.5" font-weight="600" fill="#0369a1">日本銀</text>
    <text x="336" y="160" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0369a1">大帆船</text>
    <text x="158" y="188" font-size="10.5" font-weight="600" fill="#0369a1">美洲銀</text>
    <text x="260" y="136" text-anchor="middle" font-size="10.5" font-weight="600" fill="#92400e">絲瓷茶外銷全球</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" font-weight="600" fill="#0c4a6e">結果：白銀供給充裕 → 促成明清一條鞭法與商業繁榮</text>
  </g>
</svg>`
                },
                {
                  heading: "從「一條鞭法」到「攤丁入畝」的稅制演變",
                  content:
                    "明神宗萬曆年間，張居正全面推行「一條鞭法」，將繁雜的田賦、徭役與各項雜稅合併為一項，按田畝與人丁折算白銀徵收，官府改以銀兩雇工服役，大幅簡化稅目。清代康熙「盛世滋生人丁，永不加賦」固定丁銀總額後，雍正進一步推行「攤丁入畝」（地丁合一），將丁銀完全併入田賦徵收，徹底廢除兩千多年來的人頭稅，促使清代人口突破三億。",
                  formula: "明一條鞭法（賦役合併、折銀徵收） → 清康熙滋生人丁永不加賦 → 雍正攤丁入畝（徹底廢人頭稅）",
                  svgCaption: "明清賦稅貨幣化與人頭稅廢除歷程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="明清賦稅貨幣化與人頭稅廢除歷程圖">
  <defs>
    <marker id="hist-h2-1-u2-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#1e40af"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">明清賦稅改革演進：從折銀到廢除人頭稅</text>
  <rect x="20" y="50" width="130" height="148" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="85" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">明・一條鞭法</text>
  <text x="85" y="90" text-anchor="middle" font-size="10.5" fill="#475569">1581 張居正</text>
  <g class="svg-anno">
    <text x="85" y="116" text-anchor="middle" font-size="11" fill="#1e293b">田賦＋徭役合併</text>
    <text x="85" y="136" text-anchor="middle" font-size="11" fill="#1e293b">一律折算白銀</text>
    <text x="85" y="156" text-anchor="middle" font-size="11" fill="#1e293b">計畝徵銀為主</text>
    <text x="85" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">仍保留丁銀項目</text>
  </g>
  <line x1="152" y1="124" x2="173" y2="124" stroke="#1e40af" stroke-width="2" marker-end="url(#hist-h2-1-u2-arr3)"/>
  <rect x="176" y="50" width="128" height="148" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">清・永不加賦</text>
  <text x="240" y="90" text-anchor="middle" font-size="10.5" fill="#475569">1712 康熙朝</text>
  <g class="svg-anno">
    <text x="240" y="116" text-anchor="middle" font-size="11" fill="#1e293b">固定全國丁銀額</text>
    <text x="240" y="136" text-anchor="middle" font-size="11" fill="#1e293b">新增人口免丁稅</text>
    <text x="240" y="156" text-anchor="middle" font-size="11" fill="#1e293b">減少隱匿戶口</text>
    <text x="240" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">為地丁合一鋪路</text>
  </g>
  <line x1="306" y1="124" x2="327" y2="124" stroke="#1e40af" stroke-width="2" marker-end="url(#hist-h2-1-u2-arr3)"/>
  <rect x="330" y="50" width="130" height="148" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="395" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">清・攤丁入畝</text>
  <text x="395" y="90" text-anchor="middle" font-size="10.5" fill="#475569">雍正朝全面推行</text>
  <g class="svg-anno">
    <text x="395" y="116" text-anchor="middle" font-size="11" fill="#1e293b">丁銀全併入田賦</text>
    <text x="395" y="136" text-anchor="middle" font-size="11" fill="#1e293b">無地貧民免丁稅</text>
    <text x="395" y="156" text-anchor="middle" font-size="11" fill="#1e293b">廢除千年人頭稅</text>
    <text x="395" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">人口與手工業大增</text>
  </g>
  <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">長期趨勢：實物勞役 → 貨幣計徵；按人頭課稅 → 純按土地資產課稅</text>
</svg>`
                }
              ],
              quickCheck: "為何說沒有16世紀美洲與日本白銀的大量流入，明代一條鞭法便難以在全國順利推行？"
            },
            standard: {
              focus: "分析明清海禁政策下東亞海域的走私、華僑移居東南亞（下南洋），以及清帝國對滿蒙藏回的多元統治架構。",
              keyPoints: [
                {
                  heading: "明清海禁、海商網絡與華人「下南洋」",
                  content:
                    "明初實行海禁（「片板不許下海」），僅准官方朝貢貿易；嘉靖年間海禁與市場需求衝突引發「倭寇」（實以中國海商與日本浪人為主），直到 1567 年隆慶開關（開放福建月港）才合法化民間對南洋貿易。清初亦曾因對抗鄭氏實施遷界令，康熙平臺後開海，乾隆則限廣州一口通商。19 世紀以後，隨著東南亞殖民地開發錫礦與橡膠種植園，大批閩粵華人透過「豬仔貿易」（契約華工）與宗親網絡移居南洋，建立會館與華人社群。",
                  formula: "明初海禁 → 嘉靖倭寇 → 1567隆慶開關（月港） → 清初遷界／一口通商 → 19世紀閩粵下南洋（會館・華工）",
                  svgCaption: "明清海洋政策轉折與閩粵華人移居東南亞示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="明清海洋政策轉折與閩粵華人移居東南亞示意圖">
  <defs>
    <marker id="hist-h2-1-u2-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#134e4a">明清海禁演變與華人「下南洋」網絡</text>
  <line x1="36" y1="70" x2="444" y2="70" stroke="#0d9488" stroke-width="2.5"/>
  <circle cx="64" cy="70" r="6" fill="#0f766e"/>
  <circle cx="176" cy="70" r="6" fill="#0f766e"/>
  <circle cx="294" cy="70" r="6" fill="#0f766e"/>
  <circle cx="412" cy="70" r="6" fill="#0f766e"/>
  <g class="svg-anno">
    <text x="64" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">明初海禁</text>
    <text x="64" y="92" text-anchor="middle" font-size="10" fill="#334155">限朝貢・鄭和下西洋</text>
    <text x="176" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">1567 隆慶開關</text>
    <text x="176" y="92" text-anchor="middle" font-size="10" fill="#334155">開月港合法通南洋</text>
    <text x="294" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">1757 乾隆一口</text>
    <text x="294" y="92" text-anchor="middle" font-size="10" fill="#334155">限廣州十三行貿易</text>
    <text x="412" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115e59">19世紀下南洋</text>
    <text x="412" y="92" text-anchor="middle" font-size="10" fill="#334155">契約華工＋商貿移民</text>
  </g>
  <rect x="24" y="114" width="196" height="122" rx="7" fill="#ffffff" stroke="#14b8a6" stroke-width="1.4"/>
  <text x="122" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">推力與拉力（閩粵出洋）</text>
  <g class="svg-anno">
    <text x="36" y="158" font-size="11" fill="#334155">• 推力：人口過剩、戰亂饑荒</text>
    <text x="36" y="178" font-size="11" fill="#334155">• 拉力：殖民地開發錫礦橡膠</text>
    <text x="36" y="198" font-size="11" fill="#334155">• 渠道：華商、客頭契約華工</text>
    <text x="36" y="218" font-size="11" fill="#334155">• 僑匯：寄銀回鄉建設僑鄉</text>
  </g>
  <line x1="224" y1="175" x2="254" y2="175" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h2-1-u2-arr4)"/>
  <rect x="260" y="114" width="196" height="122" rx="7" fill="#ffffff" stroke="#14b8a6" stroke-width="1.4"/>
  <text x="358" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">東南亞華人社群組織</text>
  <g class="svg-anno">
    <text x="272" y="158" font-size="11" fill="#334155">• 血緣地緣：宗祠、同鄉會館</text>
    <text x="272" y="178" font-size="11" fill="#334155">• 宗教互助：媽祖廟、義山</text>
    <text x="272" y="198" font-size="11" fill="#334155">• 殖民仲介：甲必丹協助管理</text>
    <text x="272" y="218" font-size="11" fill="#334155">• 經濟角色：轉口商與工礦主力</text>
  </g>
</svg>`
                },
                {
                  heading: "清帝國「因俗而治」的多元帝國治理架構",
                  content:
                    "清朝統治疆域橫跨農耕中原與內亞草原綠洲，採取「因俗而治」的複合治理：對漢地延續科舉與督撫行省制（並採滿漢複職制）；對滿洲實施八旗制並一度封禁關東；對蒙古設盟旗制並藉滿蒙聯姻維繫忠誠；對西藏尊崇藏傳佛教（冊封達賴、班禪）、派駐藏大臣並設「金瓶掣籤」；對新疆（回部）初行伯克制與伊犁將軍；對西南少數民族則推行「改土歸流」；中央專設「理藩院」統轄藩部事務。",
                  formula: "清帝多元身分 ＝ 漢地儒家皇帝 ＋ 蒙古大汗 ＋ 藏傳佛教文殊菩薩化身（中央設理藩院統轄藩部）",
                  svgCaption: "清帝國五大區域「因俗而治」治理架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清帝國五大區域因俗而治治理架構圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f">清代多元帝國：因俗而治與理藩體系</text>
  <rect x="154" y="36" width="172" height="40" rx="6" fill="#92400e"/>
  <text x="240" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">清朝皇帝（多重共主）</text>
  <text x="240" y="70" text-anchor="middle" font-size="10" fill="#fef3c7">中樞：軍機處・內閣・理藩院</text>
  <g class="svg-anno">
    <rect x="18" y="92" width="140" height="68" rx="6" fill="#ffffff" stroke="#d97706"/>
    <text x="88" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">漢地十八省</text>
    <text x="88" y="130" text-anchor="middle" font-size="10.5" fill="#334155">行省督撫・科舉理學</text>
    <text x="88" y="146" text-anchor="middle" font-size="10.5" fill="#334155">西南行「改土歸流」</text>

    <rect x="170" y="92" width="140" height="68" rx="6" fill="#ffffff" stroke="#2563eb"/>
    <text x="240" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">蒙古藩部</text>
    <text x="240" y="130" text-anchor="middle" font-size="10.5" fill="#334155">盟旗制（固定牧地）</text>
    <text x="240" y="146" text-anchor="middle" font-size="10.5" fill="#334155">滿蒙聯姻・理藩院管轄</text>

    <rect x="322" y="92" width="140" height="68" rx="6" fill="#ffffff" stroke="#7c3aed"/>
    <text x="392" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">西藏地區</text>
    <text x="392" y="130" text-anchor="middle" font-size="10.5" fill="#334155">冊封達賴班禪・駐藏大臣</text>
    <text x="392" y="146" text-anchor="middle" font-size="10.5" fill="#334155">乾隆設「金瓶掣籤」</text>

    <rect x="74" y="176" width="154" height="64" rx="6" fill="#ffffff" stroke="#059669"/>
    <text x="151" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">新疆（天山南北）</text>
    <text x="151" y="214" text-anchor="middle" font-size="10.5" fill="#334155">設伊犁將軍・保留伯克制</text>
    <text x="151" y="230" text-anchor="middle" font-size="10.5" fill="#334155">1884年始改設行省</text>

    <rect x="252" y="176" width="154" height="64" rx="6" fill="#ffffff" stroke="#dc2626"/>
    <text x="329" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">滿洲故土（東北）</text>
    <text x="329" y="214" text-anchor="middle" font-size="10.5" fill="#334155">八旗駐防・盛京將軍</text>
    <text x="329" y="230" text-anchor="middle" font-size="10.5" fill="#334155">柳條邊一度禁漢人入墾</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "清朝在西南推行「改土歸流」與在蒙古推行「盟旗制」有何制度目標上的差異？"
            },
            advanced: {
              focus: "[超綱延伸] 比較「新清史」視角與傳統漢化史觀，並分析白銀波動對明末財政危機與全球經濟同步性的影響。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 17世紀「白銀危機」與明亡的全球連動",
                  content:
                    "[超綱延伸] 經濟史學界指出，明代因推行一條鞭法而高度依賴海外白銀供給。1630–1640 年代恰逢小冰河期旱災、日本江戶幕府實施鎖國限制白銀外流、以及西班牙對馬尼拉貿易受荷蘭干擾，導致流入中國的白銀銳減，出現「銀貴錢賤」的通貨緊縮。農民須賣出更多穀物才能換足納稅白銀，與明末加徵「三餉」（遼餉、剿餉、練餉）疊加，加速民變與明朝覆亡。",
                  formula: "日本鎖國＋馬尼拉航線受阻 → 白銀流入驟減 → 銀貴錢賤（通縮）＋明末三餉 → 農民破產與明亡",
                  svgCaption: "17世紀全球白銀收縮與明末財政崩潰連動圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="17世紀全球白銀收縮與明末財政崩潰連動圖">
  <defs>
    <marker id="hist-h2-1-u2-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#991b1b">[超綱延伸] 17世紀全球白銀危機與明末財政連動</text>
  <rect x="20" y="48" width="128" height="72" rx="6" fill="#ffffff" stroke="#ef4444"/>
  <text x="84" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">外部供給衝擊</text>
  <text x="84" y="88" text-anchor="middle" font-size="10.5" fill="#334155">日本鎖國限銀</text>
  <text x="84" y="106" text-anchor="middle" font-size="10.5" fill="#334155">荷西海戰阻航線</text>

  <rect x="20" y="142" width="128" height="72" rx="6" fill="#ffffff" stroke="#d97706"/>
  <text x="84" y="162" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">內部氣候與軍費</text>
  <text x="84" y="182" text-anchor="middle" font-size="10.5" fill="#334155">小冰河期旱蝗災</text>
  <text x="84" y="200" text-anchor="middle" font-size="10.5" fill="#334155">加徵遼剿練三餉</text>

  <line x1="150" y1="84" x2="188" y2="118" stroke="#dc2626" stroke-width="2" marker-end="url(#hist-h2-1-u2-arr5)"/>
  <line x1="150" y1="178" x2="188" y2="146" stroke="#dc2626" stroke-width="2" marker-end="url(#hist-h2-1-u2-arr5)"/>

  <rect x="192" y="96" width="118" height="72" rx="7" fill="#dc2626"/>
  <text x="251" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">銀貴錢賤</text>
  <text x="251" y="142" text-anchor="middle" font-size="10.5" fill="#fee2e2">實質稅負倍增</text>
  <text x="251" y="158" text-anchor="middle" font-size="10.5" fill="#fee2e2">通貨緊縮危機</text>

  <line x1="312" y1="132" x2="342" y2="132" stroke="#dc2626" stroke-width="2" marker-end="url(#hist-h2-1-u2-arr5)"/>

  <g class="svg-anno">
    <rect x="346" y="72" width="114" height="120" rx="7" fill="#ffffff" stroke="#991b1b" stroke-width="1.5"/>
    <text x="403" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">帝國崩解</text>
    <text x="403" y="118" text-anchor="middle" font-size="10.5" fill="#334155">農民破產流亡</text>
    <text x="403" y="138" text-anchor="middle" font-size="10.5" fill="#334155">李自成起義</text>
    <text x="403" y="158" text-anchor="middle" font-size="10.5" fill="#334155">邊防欠餉譁變</text>
    <text x="403" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">1644 明朝覆亡</text>
  </g>
  <text x="240" y="242" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7f1d1d">意義：明代深度嵌入全球白銀市場，已受跨洲經濟波動牽動</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 「漢化史觀」與「新清史」的學術對話",
                  content:
                    "[超綱延伸] 傳統漢化史觀強調滿洲入關後被中原儒家文化同化，清朝本質上是中國歷代王朝的延續；1990 年代興起的「新清史」（New Qing History）則運用滿文、蒙文、藏文檔案，強調清帝國兼具「內亞帝國」與「中原王朝」雙重性格——清帝在漢地行儒家仁政，但在內亞維持八旗特權、滿洲認同與多語文書，正是這套多元架構使其成功維繫龐大疆域。",
                  formula: "傳統漢化論（單向中原同化） ⇄ 新清史（滿文檔案＋內亞多元帝國治理＋滿洲族群意識維持）",
                  svgCaption: "傳統漢化史觀與新清史核心論點對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="傳統漢化史觀與新清史核心論點對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 清史研究典範：漢化史觀 vs 新清史</text>
  <rect x="20" y="44" width="210" height="196" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="20" y="44" width="210" height="30" rx="8" fill="#1d4ed8"/>
  <text x="125" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">傳統漢化史觀</text>
  <g class="svg-anno">
    <text x="32" y="96" font-size="11" font-weight="700" fill="#1e40af">• 主要史料：漢文官書實錄</text>
    <text x="32" y="122" font-size="11" fill="#334155">• 視角：中華王朝連續性</text>
    <text x="32" y="148" font-size="11" fill="#334155">• 關鍵論點：滿洲主動接受</text>
    <text x="42" y="166" font-size="11" fill="#334155">儒家禮教、科舉與漢制</text>
    <text x="32" y="194" font-size="11" fill="#334155">• 統治成功原因：高度漢化</text>
    <text x="42" y="212" font-size="11" fill="#334155">獲得漢人士大夫效忠</text>
  </g>
  <rect x="250" y="44" width="210" height="196" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="250" y="44" width="210" height="30" rx="8" fill="#6d28d9"/>
  <text x="355" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">新清史（1990s興起）</text>
  <g class="svg-anno">
    <text x="262" y="96" font-size="11" font-weight="700" fill="#5b21b6">• 主要史料：滿蒙藏多語檔案</text>
    <text x="262" y="122" font-size="11" fill="#334155">• 視角：內亞多元大帝國</text>
    <text x="262" y="148" font-size="11" fill="#334155">• 關鍵論點：刻意維繫八旗</text>
    <text x="272" y="166" font-size="11" fill="#334155">滿語騎射與多元共主身分</text>
    <text x="262" y="194" font-size="11" fill="#334155">• 統治成功原因：對各族群</text>
    <text x="272" y="212" font-size="11" fill="#334155">彈性採行「因俗而治」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何說17世紀『白銀危機』證明了明代中國已經深度捲入近代早期的全球化經濟？"
            }
          },
          confusions: [
            {
              title: "唐兩稅法、明一條鞭法與清攤丁入畝比較",
              compareTable: {
                headers: ["稅法", "時代與人物", "徵收媒介", "對人丁稅的處理"],
                rows: [
                  ["兩稅法", "中唐・楊炎（780）", "開始計錢，仍兼納實物", "改以資產為本，人丁比重下降"],
                  ["一條鞭法", "明萬曆・張居正（1581）", "全面折算白銀徵收", "賦役合併，仍保留人丁折銀"],
                  ["攤丁入畝", "清雍正朝全面推行", "全面徵收白銀", "丁銀全併入田賦，徹底廢除人頭稅"]
                ]
              },
              trapAlert: "陷阱提醒：一條鞭法並未廢除人頭稅（丁銀），只是把力役折銀合併徵收；真正徹底廢除人頭稅的是清雍正的「攤丁入畝」。"
            },
            {
              title: "明代海禁與清代海禁／一口通商辨析",
              compareTable: {
                headers: ["政策階段", "主要背景與目的", "開放與限制狀況"],
                rows: [
                  ["明初海禁（1371起）", "防範海盜與元朝殘餘勢力", "僅限官方朝貢貿易，民間片板不許下海"],
                  ["明隆慶開關（1567）", "平息倭寇、順應沿海生計", "開放福建漳州月港對南洋合法通商（仍禁直接赴日）"],
                  ["清初遷界令（1661–1683）", "封鎖台灣鄭氏政權物資補給", "強迫東南沿海居民內遷，1684平臺後開四口通商"],
                  ["清乾隆一口通商（1757）", "防範西商北上與方便稅關控管", "限西洋商船於廣州十三行貿易，非全面閉關鎖國"]
                ]
              },
              trapAlert: "陷阱提醒：乾隆 1757 年「一口通商」僅限制西洋商船集中廣州，並未斷絕對外貿易，也未禁止中俄陸路恰克圖貿易或南洋華商往來。"
            }
          ],
          questions: [
            {
              id: "hist-h2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "16 世紀後半葉，大量美洲白銀跨過太平洋進入東亞市場，換取中國的生絲與瓷器。這條跨太平洋貿易航線主要以哪一港口為中轉樞紐？",
              options: [
                { label: "A", text: "西班牙控制的菲律賓馬尼拉" },
                { label: "B", text: "英國控制的印度孟買" },
                { label: "C", text: "俄國控制的西伯利亞恰克圖" },
                { label: "D", text: "法國控制的越南西貢" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1571年西班牙人建立馬尼拉城後，開啟墨西哥阿卡普爾科至馬尼拉的「馬尼拉大帆船」航線。",
                  "美洲白銀運抵馬尼拉後，由福建月港出發的中國商船運載生絲、瓷器前來交易，使白銀大量流入中國。"
                ],
                conceptBasis: "馬尼拉大帆船貿易是 16–18 世紀美洲白銀流入中國的關鍵管道。",
                optionAnalysis: {
                  A: "正確：西班牙以馬尼拉為樞紐，串聯美洲銀礦與中國商品市場。",
                  B: "錯誤：孟買位於印度洋，非太平洋大帆船航線中轉港。",
                  C: "錯誤：恰克圖為18世紀中俄陸路毛皮與茶葉貿易點。",
                  D: "錯誤：法國占領西貢是19世紀中後期事件，與16世紀白銀航線無關。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "清代雍正年間全面推行的哪一項賦稅改革，將丁銀完全併入田賦徵收，使中國實施兩千多年的人頭稅正式走入歷史？",
              options: [
                { label: "A", text: "租庸調制" },
                { label: "B", text: "攤丁入畝" },
                { label: "C", text: "青苗法" },
                { label: "D", text: "均輸平準" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "康熙宣布「盛世滋生人丁，永不加賦」固定丁銀總額，雍正進一步實施「攤丁入畝」（地丁合一）。",
                  "從此無地貧民不再負擔人頭稅，隱匿戶口的誘因消失，清代登錄人口大幅增長。"
                ],
                conceptBasis: "攤丁入畝完成中國稅制完全以土地資產課稅的歷史進程。",
                optionAnalysis: {
                  A: "錯誤：租庸調為唐初以人丁為本的實物勞役稅制。",
                  B: "正確：攤丁入畝將丁銀併入田賦，徹底廢除人頭稅。",
                  C: "錯誤：青苗法為北宋王安石變法的農業低利貸款制度。",
                  D: "錯誤：均輸平準為漢武帝時期調控物價的國家專賣財政政策。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "明代萬曆年間張居正推行一條鞭法，規定賦役合併並一律折算白銀徵收。這項政策得以在全國順利推行的最重要外部經濟條件為何？",
              options: [
                { label: "A", text: "中國本土開採出世界最大的銀礦，銀產量自給自足" },
                { label: "B", text: "明朝全面廢除銅錢並發行現代信用紙幣取代金銀" },
                { label: "C", text: "日本與美洲白銀透過國際貿易大量流入，提供充裕銀源" },
                { label: "D", text: "鄭和下西洋期間從東非掠奪大量白銀充實國庫" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "中國本土銀礦產量有限，若無外部白銀輸入，全面徵銀將導致嚴重通貨緊縮。",
                  "16 世紀後半葉日本石見銀山與美洲白銀經馬尼拉、澳門持續流入，支撐了一條鞭法的白銀貨幣化。"
                ],
                conceptBasis: "明代賦稅白銀化與近代早期全球白銀貿易息息相關。",
                optionAnalysis: {
                  A: "錯誤：中國本土白銀產量遠不足以支撐全國徵銀需求。",
                  B: "錯誤：明初大明寶鈔早已因濫發貶值而崩潰，民間反而轉向白銀。",
                  C: "正確：來自日本與美洲的白銀順差，是一條鞭法能普及的關鍵支撐。",
                  D: "錯誤：鄭和下西洋為15世紀初官方朝貢航行，採厚往薄來，並未掠奪白銀。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "19 世紀中後期，大批福建與廣東民眾「下南洋」移居馬來亞、新加坡與荷屬東印度，並在當地建立宗祠、同鄉會館與媽祖廟。促使這波大規模華人移民潮出現的主因為何？",
              options: [
                { label: "A", text: "清廷主動派軍艦護送華工前往東南亞建立海外殖民行省" },
                { label: "B", text: "東南亞各國實施科舉制，吸引閩粵舉人赴海外擔任文官" },
                { label: "C", text: "歐洲各國禁止東南亞發展礦業，鼓勵華人全面改營畜牧" },
                { label: "D", text: "華南人口壓力與動亂的推力，結合東南亞殖民地開發錫礦、橡膠的勞力需求" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "19世紀華南面臨人口過剩、耕地不足與太平天國等戰亂推力。",
                  "同時英、荷等殖民政權在東南亞大力開發錫礦、橡膠與種植園，亟需大量廉價勞工，形成強烈拉力。"
                ],
                conceptBasis: "近代華人下南洋是華南推力與東南亞殖民經濟拉力交織的結果。",
                optionAnalysis: {
                  A: "錯誤：清廷長期限制出洋，直到19世紀後期才被迫承認出洋合法並設領事護僑。",
                  B: "錯誤：東南亞殖民地並未以科舉招攬中國文官。",
                  C: "錯誤：東南亞殖民地正是大力發展錫礦與經濟作物種植園，而非禁止礦業。",
                  D: "正確：推拉因素結合契約華工與親族網絡，造就大規模南洋華人社群。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "制度辨析題",
              stem: "清帝國統治多元族群時採取「因俗而治」策略。下列關於清代各地治理措施的配對，何者正確？",
              options: [
                { label: "A", text: "蒙古：實施盟旗制劃定牧地，並由中央理藩院統轄" },
                { label: "B", text: "西藏：廢除達賴與班禪制度，改採漢地科舉選任活佛" },
                { label: "C", text: "西南土司區：全面推行八旗駐防並禁止漢官進入" },
                { label: "D", text: "新疆回部：康熙初年即全面改設行省，廢除當地伯克" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "清朝對蒙古採盟旗制，將原本游牧部落固定於各旗牧區，防止聯合叛亂，並以理藩院管理藩部事務。"
                ],
                conceptBasis: "清代依區域文化與戰略特性採行差異化統治制度。",
                optionAnalysis: {
                  A: "正確：盟旗制與滿蒙聯姻是清代穩定蒙古的核心制度。",
                  B: "錯誤：清朝尊崇藏傳佛教，冊封達賴、班禪並於乾隆時設金瓶掣籤，未廢活佛制。",
                  C: "錯誤：西南地區在雍正朝大力推行「改土歸流」，改由中央派流官治理。",
                  D: "錯誤：清初平定新疆後設伊犁將軍並保留伯克制，直到1884年才建新疆行省。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀題",
              stem: "關於明清兩代「海禁」政策的演變與實況，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "明嘉靖年間的「倭寇」問題，很大程度與海禁導致沿海海商轉為武裝走私有關" },
                { label: "B", text: "乾隆 1757 年推行「廣州一口通商」後，清朝徹底禁止所有中外貿易與華商出海" },
                { label: "C", text: "明穆宗 1567 年「隆慶開關」開放福建月港，使民間對南洋貿易合法化" },
                { label: "D", text: "清初為孤立台灣鄭氏勢力，曾於東南沿海實施強迫居民內遷的「遷界令」" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "乾隆 1757 年「一口通商」主要是限定西洋商船集中於廣州十三行貿易以便控管與收稅，並未全面禁絕中外貿易，廣州茶絲出口反而持續成長。"
                ],
                conceptBasis: "乾隆一口通商是「限口管理」而非「全面斷絕貿易」。",
                optionAnalysis: {
                  A: "不選（敘述正確）：嘉靖倭寇實際多為「真倭十之二三，假倭（中國海商）十之七八」。",
                  B: "正確（本敘述錯誤）：一口通商仍維持廣州十三行繁盛外貿與恰克圖陸路貿易，並非徹底禁絕。",
                  C: "不選（敘述正確）：隆慶開關開放月港赴東南亞貿易，緩解了東南沿海走私危機。",
                  D: "不選（敘述正確）：清初遷界令旨在切斷鄭氏集團與大陸沿海的物資往來。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 經濟史學者分析明朝覆亡時，常將 1630 至 1640 年代的「白銀危機」列為關鍵因素。下列哪一因果鏈最符合此學術觀點？",
              options: [
                { label: "A", text: "美洲銀礦突然過度傾銷 → 中國發生惡性通貨膨脹 → 政府無法印製白銀" },
                { label: "B", text: "明朝主動放棄一條鞭法改徵實物 → 歐洲商船拒絕購絲 → 農民無銀可花" },
                { label: "C", text: "日本鎖國與馬尼拉航線受阻 → 白銀流入銳減引發銀貴錢賤 → 農民實質稅負劇增並疊加三餉加速民變" },
                { label: "D", text: "清朝在東北大量鑄造劣質銅錢傾銷江南 → 導致明朝白銀全數流往關外" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "1630–1640年代，日本江戶幕府鎖國限制白銀出口，荷西海戰亦干擾馬尼拉白銀輸入。",
                  "在一條鞭法必須納銀的前提下，白銀減少造成「銀貴錢賤」通縮，農民賣糧換銀的實質負擔暴增，再遇災荒與三餉遂釀成大規模民變。"
                ],
                conceptBasis: "17世紀全球危機與白銀收縮展現明末財政對世界經濟的高度敏感性。",
                optionAnalysis: {
                  A: "錯誤：當時是白銀流入「驟減」造成通貨緊縮，而非過度傾銷造成通膨。",
                  B: "錯誤：明朝並未放棄徵銀，反而因軍費緊迫加徵三餉。",
                  C: "正確：完整呈現外部白銀供給中斷、銀貴錢賤通縮與內部加稅的疊加效應。",
                  D: "錯誤：明末銀貴錢賤源於海外銀源收縮，非清朝傾銷銅錢所致。"
                }
              }
            },
            {
              id: "hist-h2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 近年史學界興起的「新清史」學派與傳統「漢化史觀」展開熱烈討論。下列哪一項研究證據最常被「新清史」學者用來強調清帝國的「內亞帝國」特質？",
              options: [
                { label: "A", text: "清代在漢地全面恢復科舉並以朱熹《四書集注》作為考試標準" },
                { label: "B", text: "乾隆皇帝編纂漢文大型叢書《四庫全書》以籠絡江南士紳" },
                { label: "C", text: "清代江浙地區的市鎮商業與書院教育延續明代以來的發展脈絡" },
                { label: "D", text: "清廷長期保留滿文密折、八旗駐防制度，並以蒙古大汗與藏傳佛教護法等多重身分統治藩部" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "新清史的核心論點在於反對「單向漢化」敘事，強調清朝統治者刻意維繫滿洲族群認同與內亞統治技術。",
                  "滿文檔案、八旗制度、以及對蒙藏採取與漢地截然不同的多元共主政治語言，正是新清史最核心的論證基礎。"
                ],
                conceptBasis: "新清史透過多語檔案凸顯清帝國兼具中原王朝與內亞帝國的雙重性格。",
                optionAnalysis: {
                  A: "錯誤：延續科舉與朱熹理學是傳統「漢化史觀」常舉的例證。",
                  B: "錯誤：編纂《四庫全書》屬於籠絡漢族士人的中原文化政策。",
                  C: "錯誤：江南市鎮延續反映的是中國內部社會經濟連續性。",
                  D: "正確：滿文密折、八旗制度與蒙藏多元共主身分，直接體現新清史強調的內亞帝國特質。"
                }
              }
            }
          ]
        },

        // ============================================================
        // Ch3: h2-1-u3 西力衝擊、東亞現代化與戰後區域格局
        // ============================================================
        {
          id: "h2-1-u3",
          gradeId: "h2",
          gradeLabel: "高二",
          semesterId: "h2-1",
          semesterLabel: "二上",
          bookLabel: "必修東亞史",
          track: "東亞史",
          code: "Ch3",
          title: "西力衝擊、東亞現代化與戰後區域格局",
          subtitle: "條約體系、中日現代化分歧、日帝擴張與戰後東亞冷戰經濟",
          examTags: ["鴉片戰爭與南京條約", "自強運動與戊戌變法", "明治維新", "二戰太平洋戰場", "冷戰東亞與經濟奇蹟"],
          summary:
            "本單元剖析 19 世紀中葉以來西方工業帝國主義對東亞朝貢秩序的衝擊：從鴉片戰爭、黑船開國到不平等條約體系；比較中國自強運動、戊戌變法與日本明治維新的成敗分歧；進而理解日本軍國主義擴張與二戰太平洋戰場，以及戰後東亞在美蘇冷戰分斷（韓戰、越戰、兩岸分治）下的政經重組與「亞洲四小龍」崛起。",
          lessons: {
            basic: {
              focus: "掌握鴉片戰爭與黑船開國後的條約體系，並對照中國自強運動與日本明治維新的核心差異。",
              keyPoints: [
                {
                  heading: "西力衝擊：東亞由「朝貢體系」轉入「條約體系」",
                  content:
                    "18 世紀末英國為扭轉對華茶葉貿易逆差，大量向中國走私印度鴉片，引發林則徐虎門銷煙與 1840 年鴉片戰爭。1842 年《南京條約》及其附約開啟中國近代不平等條約體系（割香港島、五口通商、協定關稅、領事裁判權、片面最惠國待遇）。1853 年美國培里率黑船叩關日本，1854 年簽訂《神奈川條約》，東亞傳統閉關與朝貢秩序全面瓦解。",
                  formula: "英國鴉片貿易 → 1840鴉片戰爭 → 1842南京條約（協定關稅・領事裁判權）；1853黑船來航 → 日本開國",
                  svgCaption: "19世紀中葉中、日開國與不平等條約核心特權圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="19世紀中葉中日開國與不平等條約核心特權圖">
  <defs>
    <marker id="hist-h2-1-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#7f1d1d">西力衝擊：朝貢體系崩解 → 條約體系</text>
  <rect x="20" y="44" width="206" height="86" rx="7" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
  <text x="123" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">清朝：1840–1842 鴉片戰爭</text>
  <g class="svg-anno">
    <text x="32" y="84" font-size="10.5" fill="#334155">• 1842《南京條約》割香港島</text>
    <text x="32" y="102" font-size="10.5" fill="#334155">• 五口通商、廢除廣州公行</text>
    <text x="32" y="120" font-size="10.5" fill="#334155">• 附約喪失關稅與司法主權</text>
  </g>
  <rect x="254" y="44" width="206" height="86" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="357" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">日本：1853 黑船來航</text>
  <g class="svg-anno">
    <text x="266" y="84" font-size="10.5" fill="#334155">• 美國培里迫江戶幕府開國</text>
    <text x="266" y="102" font-size="10.5" fill="#334155">• 1854《神奈川條約》開兩港</text>
    <text x="266" y="120" font-size="10.5" fill="#334155">• 激發尊王攘夷與倒幕運動</text>
  </g>
  <line x1="123" y1="130" x2="180" y2="156" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr1)"/>
  <line x1="357" y1="130" x2="300" y2="156" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr1)"/>
  <rect x="34" y="160" width="412" height="82" rx="8" fill="#991b1b"/>
  <text x="240" y="182" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">不平等條約三大主權喪失核心</text>
  <g class="svg-anno">
    <text x="108" y="206" text-anchor="middle" font-size="11" font-weight="600" fill="#fef3c7">領事裁判權</text>
    <text x="108" y="226" text-anchor="middle" font-size="10" fill="#fecaca">司法主權受損</text>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="600" fill="#fef3c7">協定關稅</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#fecaca">無法保護民族工業</text>
    <text x="372" y="206" text-anchor="middle" font-size="11" font-weight="600" fill="#fef3c7">片面最惠國待遇</text>
    <text x="372" y="226" text-anchor="middle" font-size="10" fill="#fecaca">列強利益一體均霑</text>
  </g>
</svg>`
                },
                {
                  heading: "中日現代化分歧：自強運動 vs 明治維新",
                  content:
                    "面對西力壓迫，清廷於 1861 年起展開「自強運動」（洋務運動），秉持「中學為體，西學為用」，重點放在興辦兵工廠（江南製造總局）、新式海軍與學堂，卻未觸及政治與科舉體制，在 1894 年甲午戰爭慘敗後宣告破產；反觀日本 1868 年「明治維新」廢藩置縣、廢除武士特權、殖產興業、推行義務教育並於 1889 年頒布《大日本帝國憲法》，全面革新器物、制度與思想，躍升為亞洲首個近代工業強權。",
                  formula: "清自強運動（器物改革、中體西用） → 甲午戰敗 → 戊戌變法（制度改革、百日維新） vs 日明治維新（全面西化、脫亞入歐）",
                  svgCaption: "中國自強運動與日本明治維新改革深度比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國自強運動與日本明治維新改革深度比較圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">東亞現代化分歧：清自強運動 vs 日本明治維新</text>
  <rect x="20" y="42" width="212" height="198" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <rect x="20" y="42" width="212" height="30" rx="8" fill="#b45309"/>
  <text x="126" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">清・自強運動（1861–1894）</text>
  <g class="svg-anno">
    <text x="32" y="94" font-size="11" font-weight="700" fill="#92400e">• 指導原則：中體西用</text>
    <text x="32" y="118" font-size="11" fill="#334155">• 層次：器物軍事為主</text>
    <text x="32" y="142" font-size="11" fill="#334155">• 推動者：地方督撫（曾李左）</text>
    <text x="32" y="166" font-size="11" fill="#334155">• 局限：未改專制與科舉</text>
    <text x="32" y="190" font-size="11" fill="#334155">• 缺乏統籌、官督商辦貪腐</text>
    <text x="32" y="220" font-size="11" font-weight="700" fill="#b91c1c">檢驗：1894 甲午戰敗受挫</text>
  </g>
  <rect x="248" y="42" width="212" height="198" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="248" y="42" width="212" height="30" rx="8" fill="#1d4ed8"/>
  <text x="354" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">日・明治維新（1868起）</text>
  <g class="svg-anno">
    <text x="260" y="94" font-size="11" font-weight="700" fill="#1e40af">• 指導原則：富國強兵・文明開化</text>
    <text x="260" y="118" font-size="11" fill="#334155">• 層次：器物＋政治制度＋教育</text>
    <text x="260" y="142" font-size="11" fill="#334155">• 推動者：明治中央新政府</text>
    <text x="260" y="166" font-size="11" fill="#334155">• 改革：廢藩置縣・四民平等</text>
    <text x="260" y="190" font-size="11" fill="#334155">• 1889 頒布帝國憲法與議會</text>
    <text x="260" y="220" font-size="11" font-weight="700" fill="#15803d">結果：廢除不平等條約、轉向擴張</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "甲午戰爭（1894–1895）對中、日、韓三國各自的歷史走向帶來哪些關鍵影響？"
            },
            standard: {
              focus: "梳理日本帝國主義擴張至二戰太平洋戰場的歷程，以及二戰後東亞冷戰格局（韓戰、越戰）與經濟起飛。",
              keyPoints: [
                {
                  heading: "日本軍國主義擴張與二戰太平洋戰場",
                  content:
                    "日本在甲午（1895 領臺）、日俄戰爭（1905 獲南滿權益）與 1910 年日韓併合後，逐步走上軍國主義。1929 年經濟大恐慌後軍部抬頭，1931 年發動九一八事變占領東北並建滿洲國；1937 年盧溝橋事變開啟中日全面戰爭。日本為取得東南亞石油橡膠資源並突破美國禁運，於 1941 年 12 月偷襲珍珠港，引爆太平洋戰爭並提出「大東亞共榮圈」；1945 年 8 月美軍投下原子彈且蘇聯出兵東北，日本無條件投降。",
                  formula: "1895甲午→1905日俄→1910併韓→1931九一八→1937全面抗戰→1941珍珠港→1945日本投降",
                  svgCaption: "近代日本帝國擴張與二戰亞太戰場時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="近代日本帝國擴張與二戰亞太戰場時間軸">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">日本帝國擴張與亞太二戰關鍵節點</text>
  <line x1="28" y1="126" x2="452" y2="126" stroke="#dc2626" stroke-width="3"/>
  <circle cx="52" cy="126" r="6" fill="#b91c1c"/>
  <circle cx="128" cy="126" r="6" fill="#b91c1c"/>
  <circle cx="204" cy="126" r="6" fill="#b91c1c"/>
  <circle cx="280" cy="126" r="6" fill="#b91c1c"/>
  <circle cx="356" cy="126" r="6" fill="#b91c1c"/>
  <circle cx="430" cy="126" r="6" fill="#0f172a"/>
  <g class="svg-anno">
    <text x="52" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1895</text>
    <text x="52" y="82" text-anchor="middle" font-size="10.5" fill="#334155">馬關條約</text>
    <text x="52" y="98" text-anchor="middle" font-size="10" fill="#475569">領臺灣</text>

    <text x="128" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1905–1910</text>
    <text x="128" y="174" text-anchor="middle" font-size="10.5" fill="#334155">日俄勝戰</text>
    <text x="128" y="190" text-anchor="middle" font-size="10" fill="#475569">併吞朝鮮</text>

    <text x="204" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1931</text>
    <text x="204" y="82" text-anchor="middle" font-size="10.5" fill="#334155">九一八事變</text>
    <text x="204" y="98" text-anchor="middle" font-size="10" fill="#475569">建滿洲國</text>

    <text x="280" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1937</text>
    <text x="280" y="174" text-anchor="middle" font-size="10.5" fill="#334155">盧溝橋事變</text>
    <text x="280" y="190" text-anchor="middle" font-size="10" fill="#475569">中日全面戰</text>

    <text x="356" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1941</text>
    <text x="356" y="82" text-anchor="middle" font-size="10.5" fill="#334155">珍珠港事件</text>
    <text x="356" y="98" text-anchor="middle" font-size="10" fill="#475569">太平洋戰爭</text>

    <text x="430" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">1945</text>
    <text x="430" y="174" text-anchor="middle" font-size="10.5" fill="#334155">原爆與投降</text>
    <text x="430" y="190" text-anchor="middle" font-size="10" fill="#475569">帝國瓦解</text>
  </g>
  <rect x="34" y="210" width="412" height="32" rx="5" fill="#fee2e2" stroke="#fca5a5"/>
  <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="600" fill="#991b1b">戰略轉折：1942 中途島海戰使美軍奪回太平洋制海權，日本轉入守勢</text>
</svg>`
                },
                {
                  heading: "冷戰東亞分斷格局與戰後經濟奇蹟",
                  content:
                    "二戰後東亞成為美蘇冷戰最激烈的「熱戰」前線：1949 年中華人民共和國成立、中華民國政府遷臺，形成兩岸分治；1950–1953 年韓戰鞏固朝鮮半島南北分裂，並促使美國改變對日政策（由壓制轉為扶植反共基地）、派第七艦隊協防臺海；1960–1975 年越戰則深刻影響東南亞並促成 1967 年東協（ASEAN）成立。經濟上，日本藉韓戰特需與技術創新躍升世界第二大經濟體，1970–1980 年代臺灣、南韓、香港、新加坡（亞洲四小龍）則憑出口導向工業化創造經濟奇蹟。",
                  formula: "冷戰島鏈圍堵（美日安保・美臺協防・韓戰特需） → 日本高度成長 → 亞洲四小龍出口導向崛起 → 1978中國改革開放",
                  svgCaption: "二戰後冷戰東亞陣營分斷與經濟起飛架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二戰後冷戰東亞陣營分斷與經濟起飛架構圖">
  <defs>
    <marker id="hist-h2-1-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">戰後冷戰東亞分斷與「雁行模式」經濟崛起</text>
  <rect x="20" y="42" width="210" height="96" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">社會主義陣營（歐亞大陸）</text>
  <g class="svg-anno">
    <text x="32" y="84" font-size="10.5" fill="#334155">• 蘇聯、中共（1949建政）</text>
    <text x="32" y="102" font-size="10.5" fill="#334155">• 北韓、北越（1975統一）</text>
    <text x="32" y="120" font-size="10.5" fill="#7f1d1d">• 1960s中蘇交惡、1978改開</text>
  </g>
  <rect x="250" y="42" width="210" height="96" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">美盟西太平洋島鏈（海洋）</text>
  <g class="svg-anno">
    <text x="262" y="84" font-size="10.5" fill="#334155">• 日本（1951舊金山和約）</text>
    <text x="262" y="102" font-size="10.5" fill="#334155">• 南韓、臺灣、菲律賓、東協</text>
    <text x="262" y="120" font-size="10.5" fill="#1e3a8a">• 美援＋市場開放促工業化</text>
  </g>
  <rect x="20" y="156" width="440" height="86" rx="8" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">東亞戰後經濟起飛三波浪潮</text>
  <g class="svg-anno">
    <rect x="34" y="188" width="118" height="42" rx="5" fill="#e0f2fe"/>
    <text x="93" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1. 日本（1950s–60s）</text>
    <text x="93" y="222" text-anchor="middle" font-size="10" fill="#334155">韓戰特需・重化電子</text>
    <line x1="154" y1="209" x2="176" y2="209" stroke="#0369a1" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr2)"/>
    <rect x="180" y="188" width="124" height="42" rx="5" fill="#dcfce7"/>
    <text x="242" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">2. 四小龍（1970s–80s）</text>
    <text x="242" y="222" text-anchor="middle" font-size="10" fill="#334155">臺韓港星・出口導向</text>
    <line x1="306" y1="209" x2="328" y2="209" stroke="#0369a1" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr2)"/>
    <rect x="332" y="188" width="114" height="42" rx="5" fill="#fef3c7"/>
    <text x="389" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">3. 中國與東協（1980s+）</text>
    <text x="389" y="222" text-anchor="middle" font-size="10" fill="#334155">改革開放・世界工廠</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何說 1950 年爆發的韓戰是日本戰後經濟復甦與臺灣安全局勢轉折的共同關鍵？"
            },
            advanced: {
              focus: "[超綱延伸] 探討「發展型國家」理論在戰後東亞經濟崛起的角色，以及 1970 年代美中關係正常化對東亞地緣的重塑。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 東亞「發展型國家」模式與雁行理論",
                  content:
                    "[超綱延伸] 政治經濟學者查默斯・強森（Chalmers Johnson）以日本通產省為例提出「發展型國家」（Developmental State）概念：戰後日本、南韓與臺灣並非完全放任的自由市場，而是由高效率技術官僚主導產業政策（進口替代→出口導向→高科技升級）、提供低利融資與關稅保護，同時重視普及教育與土地改革。赤松要的「雁行理論」進一步解釋產業由日本領飛，依序轉移至四小龍、東協與中國大陸的區域分工鏈。",
                  formula: "土地改革＋普及教育＋國家產業政策（發展型國家）＋美國市場與冷戰援助 → 東亞經濟奇蹟",
                  svgCaption: "戰後東亞發展型國家運作機制示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後東亞發展型國家運作機制示意圖">
  <defs>
    <marker id="hist-h2-1-u3-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#115e59">[超綱延伸] 東亞「發展型國家」運作與產業升級</text>
  <rect x="148" y="42" width="184" height="44" rx="7" fill="#0f766e"/>
  <text x="240" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">強勢技術官僚政府</text>
  <text x="240" y="77" text-anchor="middle" font-size="10" fill="#ccfbf1">日本通產省・臺灣經建會・韓國企劃院</text>
  <line x1="185" y1="86" x2="100" y2="114" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr3)"/>
  <line x1="240" y1="86" x2="240" y2="114" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr3)"/>
  <line x1="295" y1="86" x2="380" y2="114" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h2-1-u3-arr3)"/>
  <g class="svg-anno">
    <rect x="20" y="118" width="136" height="62" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="88" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">農業與人力基礎</text>
    <text x="88" y="156" text-anchor="middle" font-size="10.5" fill="#334155">土地改革穩定農村</text>
    <text x="88" y="172" text-anchor="middle" font-size="10.5" fill="#334155">普及義務與技職教育</text>

    <rect x="172" y="118" width="136" height="62" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="240" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">策略性產業扶持</text>
    <text x="240" y="156" text-anchor="middle" font-size="10.5" fill="#334155">加工出口區與租稅減免</text>
    <text x="240" y="172" text-anchor="middle" font-size="10.5" fill="#334155">扶植半導體・石化重工</text>

    <rect x="324" y="118" width="136" height="62" rx="6" fill="#ffffff" stroke="#14b8a6"/>
    <text x="392" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">冷戰外部環境</text>
    <text x="392" y="156" text-anchor="middle" font-size="10.5" fill="#334155">美國開放龐大消費市場</text>
    <text x="392" y="172" text-anchor="middle" font-size="10.5" fill="#334155">美援與日本技術移轉</text>
  </g>
  <rect x="44" y="198" width="392" height="42" rx="6" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">階段升級：進口替代（1950s）→ 勞力密集出口（1960s–70s）→ 資本技術密集（1980s+）</text>
  <text x="240" y="232" text-anchor="middle" font-size="10" fill="#115e59">附帶張力：威權體制下勞工與環保權益常遭壓抑，促成1980年代民主化浪潮</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 1970年代「聯中制蘇」與東亞地緣重組",
                  content:
                    "[超綱延伸] 1969 年中蘇珍寶島邊境衝突後，冷戰鐵板一塊的共產陣營正式決裂。美國尼克森政府因深陷越戰泥淖並欲制衡蘇聯，採「聯中制蘇」戰略：1971 年中華民國退出聯合國（2758 號決議）、1972 年尼克森訪中簽署《上海公報》且中日建交、1979 年美中建交並通過《臺灣關係法》。同時中國於 1978 年啟動改革開放，重新融入全球資本主義體系，深刻改寫冷戰後期的東亞權力平衡。",
                  formula: "1969中蘇珍寶島衝突 → 1971聯大2758 → 1972尼克森訪中・中日建交 → 1978中國改開 → 1979美中建交＋臺灣關係法",
                  svgCaption: "1970年代美蘇中大三角重組對東亞格局影響圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1970年代美蘇中大三角重組對東亞格局影響圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#581c87">[超綱延伸] 1970年代美蘇中大三角與東亞重組</text>
  <circle cx="240" cy="68" r="26" fill="#1d4ed8"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">美國</text>
  <circle cx="96" cy="148" r="26" fill="#dc2626"/>
  <text x="96" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">蘇聯</text>
  <circle cx="384" cy="148" r="26" fill="#d97706"/>
  <text x="384" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">中共</text>
  <line x1="216" y1="80" x2="120" y2="134" stroke="#64748b" stroke-width="2" stroke-dasharray="5,3"/>
  <line x1="264" y1="80" x2="360" y2="134" stroke="#16a34a" stroke-width="2.6"/>
  <line x1="124" y1="148" x2="356" y2="148" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4,3"/>
  <g class="svg-anno">
    <text x="150" y="100" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">冷戰對峙／限武</text>
    <text x="330" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">聯中制蘇（1972起）</text>
    <text x="240" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">1969 珍寶島衝突・陣營決裂</text>
    <rect x="26" y="186" width="428" height="56" rx="6" fill="#ffffff" stroke="#a855f7"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#6b21a8">東亞連鎖效應</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#334155">1972 日中建交 ｜ 1978 鄧小平改革開放 ｜ 1979 美中建交與臺灣關係法</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何 1970 年代美中關係和解並未導致美國全面撤出西太平洋？"
            }
          },
          confusions: [
            {
              title: "中國近代三大改革運動（自強、戊戌、清末新政）對比",
              compareTable: {
                headers: ["改革名稱", "時間與背景", "改革層次與重點", "結果與影響"],
                rows: [
                  ["自強運動（洋務）", "1861–1894（英法聯軍後）", "器物層次：兵工廠、海軍、譯書、輪船招商局", "甲午戰敗破產，但奠定近代工業與新式教育基礎"],
                  ["戊戌變法（百日）", "1898（甲午戰敗後）", "制度層次：廢八股、設京師大學堂、裁冗員", "慈禧發動政變失敗，僅留京師大學堂（北大前身）"],
                  ["清末新政與立憲", "1901–1911（八國聯軍後）", "全面制度：1905廢科舉、練新軍、預備立憲", "皇族內閣失信於士紳，新軍成為辛亥革命主力"]
                ]
              },
              trapAlert: "陷阱提醒：正式永久廢除科舉制度的是 1905 年的「清末新政」，而不是 1898 年的戊戌變法（戊戌變法僅一度改八股為策論，政變後即恢復）。"
            },
            {
              title: "近代中國三大關鍵不平等條約核心條款辨析",
              compareTable: {
                headers: ["條約（年份）", "戰爭背景", "領土與主權關鍵條款"],
                rows: [
                  ["南京條約（1842）", "鴉片戰爭（中英）", "割香港島、五口通商、賠款2100萬銀元、協定關稅"],
                  ["馬關條約（1895）", "甲午戰爭（中日）", "割臺灣澎湖（遼東後贖回）、承認朝鮮獨立、允許日人在通商口岸設廠"],
                  ["辛丑和約（1901）", "八國聯軍（十一國）", "未割地；賠款4.5億兩（庚子賠款）、拆大沽砲臺、允許外軍駐紮京津鐵路沿線"]
                ]
              },
              trapAlert: "陷阱提醒：「允許外國人在通商口岸設廠製造」始於 1895 年《馬關條約》，列強援引片面最惠國待遇一體均霑，使外資由商品輸出升級為資本輸出。"
            }
          ],
          questions: [
            {
              id: "hist-h2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "1842 年中英簽訂《南京條約》及其後附約，使中國喪失多項主權。其中哪一項特權導致外國商船與商品可以極低稅率傾銷中國，使中國難以保護本土手工業與幼稚工業？",
              options: [
                { label: "A", text: "協定關稅" },
                { label: "B", text: "領事裁判權" },
                { label: "C", text: "內河航行權" },
                { label: "D", text: "租界行政權" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "關稅自主權是國家保護本國產業的經濟防線。",
                  "《南京條約》規定中英進出口稅率須由雙方「秉公議定」（約值百抽五），中國喪失自行調高關稅以保護民族工業的能力。"
                ],
                conceptBasis: "協定關稅破壞關稅自主權，使中國市場門戶洞開。",
                optionAnalysis: {
                  A: "正確：協定關稅使清廷無法提高進口稅率保護本國產業。",
                  B: "錯誤：領事裁判權（治外法權）侵害的是中國的司法管轄主權。",
                  C: "錯誤：內河航行權屬交通與國防主權喪失，非稅率問題。",
                  D: "錯誤：租界涉及地方行政與警察權，與進出口稅率無直接對應。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "1868 年展開的日本「明治維新」之所以能比同時期的中國「自強運動」更迅速躍升為現代強權，最根本的結構差異為何？",
              options: [
                { label: "A", text: "日本從未與西方國家簽署任何不平等條約" },
                { label: "B", text: "明治維新由中央統籌，同步革新政治憲政、義務教育與產業制度，而非僅止於軍事器物" },
                { label: "C", text: "日本擁有比中國更豐富的煤炭與鐵礦資源，完全無須海外貿易" },
                { label: "D", text: "日本保留幕府與藩國世襲制，避免了任何國內政治衝突" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "自強運動侷限於「中體西用」的器物與軍事模仿，缺乏中央統一規劃，也未觸及專制與科舉體制。",
                  "明治維新則先廢藩置縣建立強大中央政府，再全面推行四民平等、義務教育、殖產興業與立憲政治。"
                ],
                conceptBasis: "中日近代化分歧的核心在於「器物局部修補」與「全面制度轉型」的差異。",
                optionAnalysis: {
                  A: "錯誤：江戶末期日本同樣簽訂《美日修好通商條約》等不平等條約，至1890年代後才陸續廢除。",
                  B: "正確：全面涵蓋政治、社會、教育與經濟體制改革，是明治維新成功關鍵。",
                  C: "錯誤：日本本土煤鐵資源相對貧乏，反而是其後來對外擴張的誘因之一。",
                  D: "錯誤：明治維新正是推翻幕府並實施「廢藩置縣」，且過程中也爆發西南戰爭等衝突。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "某份 19 世紀末的國際條約規定：「日本臣民得在中國通商口岸城邑，任便從事各項工藝製造……其於內地運送稅、內地稅、鈔課、雜派，悉照日本臣民運入中國之貨物一體辦理。」此條約對中國經濟造成的重大轉變為何？",
              options: [
                { label: "A", text: "中國開始獨占東亞棉紡織業出口市場" },
                { label: "B", text: "西方列強被迫撤出中國所有租界工廠" },
                { label: "C", text: "外國列強藉片面最惠國待遇跟進設廠，使對華經濟侵略由「商品輸出」升級為「資本輸出」" },
                { label: "D", text: "清廷藉此條約收回了鴉片戰爭以來喪失的關稅自主權" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "引文為 1895 年中日《馬關條約》第六款「允許日本人在通商口岸設廠製造」。",
                  "由於歐美列強享有片面最惠國待遇，紛紛援例在華直接投資設廠，利用中國廉價勞力與原料，標誌著列強對華由商品傾銷進入資本輸出階段。"
                ],
                conceptBasis: "《馬關條約》通商口岸設廠條款大幅衝擊中國民族資本企業。",
                optionAnalysis: {
                  A: "錯誤：外資設廠反而嚴重擠壓中國本土紡織與輕工業生存空間。",
                  B: "錯誤：該條款使外資設廠合法化與擴大化，而非撤出。",
                  C: "正確：片面最惠國待遇讓列強共享在華設廠權，開啟資本輸出時代。",
                  D: "錯誤：中國關稅自主權直到 1928 年後國民政府時期才逐步收回。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "關於 1930 至 1945 年間日本帝國擴張與亞太戰爭的演變，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "1931 年九一八事變後，日本占領中國東北並扶植溥儀成立「滿洲國」" },
                { label: "B", text: "1937 年盧溝橋事變爆發，開啟長達八年的中日全面戰爭" },
                { label: "C", text: "1941 年日本偷襲美國珍珠港，並高舉「大東亞共榮圈」口號南進東南亞" },
                { label: "D", text: "1942 年中途島海戰日本大獲全勝，成功登陸夏威夷並迫使美國求和" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "1942 年 6 月中途島海戰是太平洋戰爭的轉折點，美軍擊沉日本四艘主力航空母艦，日本從此喪失太平洋戰略主動權，並未登陸夏威夷。"
                ],
                conceptBasis: "中途島海戰標誌太平洋戰場由日本攻勢轉為美軍反攻。",
                optionAnalysis: {
                  A: "不選（敘述正確）：九一八事變後日本於1932年建立傀儡政權滿洲國。",
                  B: "不選（敘述正確）：1937年七七事變（盧溝橋事變）為全面抗戰起點。",
                  C: "不選（敘述正確）：美國石油禁運後日本發動珍珠港奇襲並席捲東南亞。",
                  D: "正確（本敘述錯誤）：中途島海戰是美軍獲勝，日本艦隊重創轉入守勢。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "冷戰史素養題",
              stem: "1950 年 6 月韓戰爆發，這場在朝鮮半島進行的區域衝突卻對整個西太平洋產生劇烈外溢效應。下列哪一組歷史事件皆直接受韓戰爆發所促成？",
              options: [
                { label: "A", text: "美國派第七艦隊巡防臺灣海峽；日本因美軍後勤採購獲得「韓戰特需」而迅速復甦" },
                { label: "B", text: "美國放棄日本基地全面撤回本土；臺灣與蘇聯簽訂軍事同盟" },
                { label: "C", text: "中國大陸立即啟動改革開放；南北韓於 1953 年完成和平統一" },
                { label: "D", text: "法國立即放棄法屬印度支那；日本被迫恢復江戶幕府體制" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "韓戰爆發後，美國杜魯門政府為防共產勢力南擴，宣布臺灣海峽中立化並派第七艦隊協防臺海。",
                  "同時美國將日本定位為反共後勤工業基地，龐大軍需訂單（特需景氣）帶動日本戰後經濟奇蹟起飛。"
                ],
                conceptBasis: "韓戰確立了冷戰時期美國的西太平洋島鏈圍堵體系。",
                optionAnalysis: {
                  A: "正確：臺海安全局勢轉危為安與日本戰後經濟起飛皆直接受益於韓戰冷戰結構。",
                  B: "錯誤：美國反而強化駐日與西太平洋防線，臺灣則與美國於1954年簽訂共同防禦條約。",
                  C: "錯誤：中國改革開放始於1978年；1953年韓戰僅簽署停戰協定，南北韓至今仍分裂。",
                  D: "錯誤：法國遲至1954年奠邊府戰役敗北後才退出中南半島。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀題",
              stem: "1967 年，印尼、馬來西亞、菲律賓、新加坡與泰國五國在曼谷簽署宣言，成立「東南亞國家協會（ASEAN）」。該組織創立初期的首要區域政治背景為何？",
              options: [
                { label: "A", text: "共同對抗拿破崙法國對東南亞香料群島的入侵" },
                { label: "B", text: "在越戰升級與冷戰對峙下，防範共產主義擴張並促進區域和平與經濟合作" },
                { label: "C", text: "協助日本重建戰前的大東亞共榮圈軍事同盟" },
                { label: "D", text: "聯合抵制剛成立的歐洲聯盟對東南亞徵收碳關稅" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1960年代中後期越戰急劇升級，加上冷戰意識形態對立，東南亞非共國家深感區域安全威脅。",
                  "1967年五國成立東協（ASEAN），旨在避免區域衝突、防堵共產勢力滲透並推動經濟整合。"
                ],
                conceptBasis: "東協的誕生源於冷戰與越戰背景下東南亞國家的安全與合作需求。",
                optionAnalysis: {
                  A: "錯誤：拿破崙戰爭為19世紀初事件，年代相差逾一個半世紀。",
                  B: "正確：冷戰與越戰危機促使五國團結防共並推動區域穩定。",
                  C: "錯誤：日本帝國已於1945年瓦解，東協並無重建大東亞共榮圈之意。",
                  D: "錯誤：歐盟於1993年才正式成立，碳關稅更屬21世紀議題。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 政治經濟學界常以「發展型國家（Developmental State）」解釋戰後日本、南韓與臺灣的經濟起飛。下列哪一項政策組合最符合此模式的特徵？",
              options: [
                { label: "A", text: "政府完全退出經濟領域，實行零關稅與零產業補貼的古典自由放任" },
                { label: "B", text: "全面廢除私有財產並實施農村人民公社與重工業計畫經濟" },
                { label: "C", text: "由專業技術官僚主導產業升級藍圖，結合土地改革、普及教育、加工出口區與策略性金融扶持" },
                { label: "D", text: "禁止所有外國技術引進與商品出口，專注建立封閉的農業自給體系" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "「發展型國家」介於自由放任與共產計畫經濟之間：承認私有產權與市場競爭，但由強勢技術官僚政府主導策略性產業方向。",
                  "日本通產省、臺灣經建官僚與南韓經濟企劃院皆透過出口導向政策、租稅優惠與人力投資推動快速工業化。"
                ],
                conceptBasis: "發展型國家理論強調政府產業政策與市場出口導向的結合。",
                optionAnalysis: {
                  A: "錯誤：純粹自由放任是古典自由主義模式，不符戰後東亞政府積極引導產業的事實。",
                  B: "錯誤：人民公社與全面公有制是毛澤東時代的社會主義計畫經濟。",
                  C: "正確：準確概括戰後日本、臺灣與南韓發展型國家的核心治理要素。",
                  D: "錯誤：東亞經濟奇蹟正是依靠高度外向的出口導向與技術引進。"
                }
              }
            },
            {
              id: "hist-h2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 1970 年代東亞國際局勢發生戲劇性重組：1971 年聯大 2758 號決議通過、1972 年尼克森訪中與日中建交、1979 年美中正式建交。促成美國主動推動此戰略轉向的關鍵背景為何？",
              options: [
                { label: "A", text: "蘇聯已於 1970 年解體，美國無須再擔憂冷戰威脅" },
                { label: "B", text: "中國在 1969 年已全面轉型為西方式多黨議會民主國家" },
                { label: "C", text: "日本發動新太平洋戰爭，美中遂結盟共同反日" },
                { label: "D", text: "中蘇邊境爆發珍寶島衝突導致共產陣營分裂，美國欲採「聯中制蘇」並體面退出越戰" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "1969年中蘇珍寶島武裝衝突使兩大共產強權徹底反目，為美國外交創造戰略空間。",
                  "尼克森與季辛吉遂採現實主義大三角外交，拉攏北京牽制莫斯科，並藉此協助美國從越戰泥淖抽身。"
                ],
                conceptBasis: "中蘇分裂與越戰困境促成 1970 年代美國「聯中制蘇」戰略轉向。",
                optionAnalysis: {
                  A: "錯誤：蘇聯遲至 1991 年才正式解體。",
                  B: "錯誤：1969年中國仍處於文化大革命高峰期，並未轉型多黨民主。",
                  C: "錯誤：日本戰後為美國最緊密盟邦，並無發動新太平洋戰爭。",
                  D: "正確：中蘇交惡與越戰壓力是促成美中和解的核心地緣戰略動因。"
                }
              }
            }
          ]
        }
      ]
    },

    // ============================================================
    // 二下：必修世界史：古典文明、啟蒙革命與當代世界
    // ============================================================
    {
      semesterId: "h2-2",
      semesterLabel: "二下",
      bookTitle: "必修世界史：古典文明、啟蒙革命與當代世界",
      units: [
        // ============================================================
        // Ch4: h2-2-u1 歐洲古典文明、中古封建與宗教文化交會
        // ============================================================
        {
          id: "h2-2-u1",
          gradeId: "h2",
          gradeLabel: "高二",
          semesterId: "h2-2",
          semesterLabel: "二下",
          bookLabel: "必修世界史",
          track: "世界史",
          code: "Ch4",
          title: "歐洲古典文明、中古封建與宗教文化交會",
          subtitle: "希羅法政遺產、中古封建教權、伊斯蘭交流與文藝復興宗教改革",
          examTags: ["雅典民主與羅馬法", "中古封建與莊園", "伊斯蘭黃金時代與十字軍", "文藝復興", "宗教改革"],
          summary:
            "本單元追溯歐洲與地中海文明的演變：從古希臘城邦民主與理性哲學、羅馬共和與《羅馬法》體系；到西羅馬滅亡後西歐形成的封建契約、莊園經濟與羅馬公教會權威；並探討伊斯蘭黃金時代與十字軍東征促成的跨文明交流，最終帶動文藝復興的人文主義覺醒與 16 世紀宗教改革對教會權威的裂解。",
          lessons: {
            basic: {
              focus: "比較希臘城邦民主與羅馬法政遺產，並掌握中古西歐封建契約與莊園自給經濟的運作。",
              keyPoints: [
                {
                  heading: "古典地中海雙璧：雅典民主與羅馬法政",
                  content:
                    "古希臘地形多山形成獨立城邦，以雅典為代表的「直接民主」由成年男性公民參與公民大會決定政事（但排除婦女、外邦人與奴隸），並發展出理性哲學與科學精神。羅馬則從共和時期的元老院、執政官與平民保民官，逐步擴張為橫跨歐亞非的羅馬帝國，其最大遺產為《十二銅表法》至《查士丁尼法典》（萬民法精神）所奠定的羅馬法體系與基督教合法化（米蘭詔書）。",
                  formula: "希臘（城邦直接民主＋理性哲學）＋ 羅馬（共和憲政＋羅馬法＋帝國交通）＝ 歐洲古典文明基石",
                  svgCaption: "古希臘雅典民主與羅馬法政體制對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古希臘雅典民主與羅馬法政體制對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">歐洲古典雙璧：希臘城邦 vs 羅馬法政</text>
  <rect x="20" y="44" width="210" height="196" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="20" y="44" width="210" height="30" rx="8" fill="#1d4ed8"/>
  <text x="125" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">古希臘（雅典典範）</text>
  <g class="svg-anno">
    <text x="32" y="94" font-size="11" font-weight="700" fill="#1e40af">• 政治：小國寡民・直接民主</text>
    <text x="32" y="116" font-size="11" fill="#334155">• 機構：公民大會・抽籤任官</text>
    <text x="32" y="138" font-size="11" fill="#334155">• 限制：限成年男性公民參與</text>
    <text x="32" y="160" font-size="11" fill="#334155">• 文化：蘇格拉底・柏拉圖</text>
    <text x="42" y="178" font-size="11" fill="#334155">亞里斯多德（理性思辨）</text>
    <text x="32" y="206" font-size="10.5" font-weight="700" fill="#1d4ed8">遺產：民主理念與西方哲學</text>
  </g>
  <rect x="250" y="44" width="210" height="196" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="250" y="44" width="210" height="30" rx="8" fill="#b45309"/>
  <text x="355" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">古羅馬（共和與帝國）</text>
  <g class="svg-anno">
    <text x="262" y="94" font-size="11" font-weight="700" fill="#92400e">• 政治：共和制衡→大帝國</text>
    <text x="262" y="116" font-size="11" fill="#334155">• 機構：元老院・執政官・保民官</text>
    <text x="262" y="138" font-size="11" fill="#334155">• 法律：《十二銅表法》→萬民法</text>
    <text x="262" y="160" font-size="11" fill="#334155">• 宗教：313米蘭詔書合法化</text>
    <text x="272" y="178" font-size="11" fill="#334155">392定基督教為國教</text>
    <text x="262" y="206" font-size="10.5" font-weight="700" fill="#b45309">遺產：成文法統與大帝國治理</text>
  </g>
</svg>`
                },
                {
                  heading: "中古西歐的封建契約、莊園經濟與教會權威",
                  content:
                    "西羅馬帝國於 476 年滅亡後，西歐面臨日耳曼蠻族、維京人與馬扎兒人侵擾，中央權力瓦解，遂形成「封建制度」：領主授與采邑與保護，附庸（騎士）宣誓效忠並提供軍役，屬雙向契約關係（「我附庸的附庸，不是我的附庸」）。經濟上以「莊園」為自給自足單位，農奴附著於土地耕作換取庇護；精神與文化上則由羅馬天主教會壟斷教育（修道院）、課徵什一稅並與世俗王權展開「政教之爭」。",
                  formula: "西羅馬滅亡 → 政治分權（封建契約）＋ 經濟自給（莊園農奴）＋ 精神統一（羅馬天主教會）",
                  svgCaption: "中古西歐封建契約階層與莊園經濟結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中古西歐封建契約階層與莊園經濟結構圖">
  <defs>
    <marker id="hist-h2-2-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#eef2ff" stroke="#c7d2fe" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">中古西歐：封建契約金字塔與莊園運作</text>
  <polygon points="155,44 265,232 45,232" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6"/>
  <line x1="122" y1="100" x2="188" y2="100" stroke="#6366f1" stroke-width="1.2"/>
  <line x1="94" y1="148" x2="216" y2="148" stroke="#6366f1" stroke-width="1.2"/>
  <line x1="68" y1="192" x2="242" y2="192" stroke="#6366f1" stroke-width="1.2"/>
  <g class="svg-anno">
    <text x="155" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">國王</text>
    <text x="155" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4338ca">大封建領主</text>
    <text x="155" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4f46e5">騎士（小領主）</text>
    <text x="155" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">農奴與自由農（莊園勞作）</text>
  </g>
  <rect x="280" y="52" width="180" height="84" rx="7" fill="#ffffff" stroke="#4338ca"/>
  <text x="370" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">雙向封建契約</text>
  <g class="svg-anno">
    <text x="292" y="92" font-size="10.5" fill="#334155">• 領主：授予采邑＋保護</text>
    <text x="292" y="110" font-size="10.5" fill="#334155">• 附庸：宣誓效忠＋軍役</text>
    <text x="292" y="128" font-size="10.5" fill="#b91c1c">• 原則：契約互惠非絕對專制</text>
  </g>
  <rect x="280" y="148" width="180" height="84" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="370" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">羅馬天主教會（跨國權威）</text>
  <g class="svg-anno">
    <text x="292" y="188" font-size="10.5" fill="#334155">• 掌控修道院教育與典籍</text>
    <text x="292" y="206" font-size="10.5" fill="#334155">• 徵收什一稅、擁龐大教產</text>
    <text x="292" y="224" font-size="10.5" fill="#334155">• 教宗與皇帝常爆敘任權之爭</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "中古西歐封建制與中國西周封建制最主要的區別在於維繫權力關係的基礎為何？（契約權利義務 vs 血緣宗法）"
            },
            standard: {
              focus: "分析伊斯蘭黃金時代與十字軍東征對歐亞交流的貢獻，以及文藝復興人文主義與宗教改革的歷史轉折。",
              keyPoints: [
                {
                  heading: "伊斯蘭黃金時代與十字軍東征的跨文明交會",
                  content:
                    "7 世紀穆罕默德創立伊斯蘭教，阿拔斯王朝時期（8–13 世紀）在巴格達建立「智慧之家」，大規模翻譯並保存古希臘哲學與醫學典籍，融合印度數字（阿拉伯數字）與中國造紙術，開創醫學、代數與天文學的「伊斯蘭黃金時代」。1096–1291 年的十字軍東征雖屬宗教軍事衝突，卻意外打通東西地中海貿易、帶動義大利商業城市（威尼斯、熱那亞）繁榮，並讓西歐重新接觸伊斯蘭保存的古希臘典籍，催化中古後期城市與大學興起。",
                  formula: "伊斯蘭「百年翻譯運動」保存古希臘典籍 → 十字軍東征與西班牙托雷多交流 → 商業復興＋典籍回流西歐",
                  svgCaption: "伊斯蘭黃金時代與十字軍促成歐亞知識貿易交流圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="伊斯蘭黃金時代與十字軍促成歐亞知識貿易交流圖">
  <defs>
    <marker id="hist-h2-2-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#059669"/>
    </marker>
    <marker id="hist-h2-2-u1-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">歐亞文明橋梁：伊斯蘭黃金時代與十字軍東征</text>
  <rect x="20" y="76" width="118" height="96" rx="7" fill="#1d4ed8"/>
  <text x="79" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">中古西歐</text>
  <text x="79" y="126" text-anchor="middle" font-size="10.5" fill="#dbeafe">義大利商港興起</text>
  <text x="79" y="144" text-anchor="middle" font-size="10.5" fill="#dbeafe">城市自治與大學</text>
  <text x="79" y="162" text-anchor="middle" font-size="10.5" fill="#dbeafe">催生文藝復興</text>

  <rect x="178" y="62" width="124" height="124" rx="8" fill="#047857"/>
  <text x="240" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">伊斯蘭世界</text>
  <text x="240" y="108" text-anchor="middle" font-size="10.5" fill="#d1fae5">巴格達「智慧之家」</text>
  <text x="240" y="126" text-anchor="middle" font-size="10.5" fill="#d1fae5">譯存古希臘典籍</text>
  <text x="240" y="144" text-anchor="middle" font-size="10.5" fill="#d1fae5">代數・醫學・天文</text>
  <text x="240" y="162" text-anchor="middle" font-size="10.5" fill="#d1fae5">西班牙哥多華中心</text>

  <rect x="342" y="76" width="118" height="96" rx="7" fill="#b45309"/>
  <text x="401" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">亞洲與古文明</text>
  <text x="401" y="126" text-anchor="middle" font-size="10.5" fill="#fef3c7">中國造紙・羅盤</text>
  <text x="401" y="144" text-anchor="middle" font-size="10.5" fill="#fef3c7">印度十進位數字</text>
  <text x="401" y="162" text-anchor="middle" font-size="10.5" fill="#fef3c7">香料絲綢與醫藥</text>

  <line x1="340" y1="124" x2="305" y2="124" stroke="#d97706" stroke-width="2.2" marker-end="url(#hist-h2-2-u1-arr3)"/>
  <line x1="176" y1="124" x2="141" y2="124" stroke="#059669" stroke-width="2.2" marker-end="url(#hist-h2-2-u1-arr2)"/>
  <g class="svg-anno">
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">十字軍東征（1096–1291）的意外結果</text>
    <text x="240" y="234" text-anchor="middle" font-size="10.5" fill="#334155">軍事未能長久占領聖地，卻削弱封建貴族、促進王權興起與東西商業知識交流</text>
  </g>
</svg>`
                },
                {
                  heading: "文藝復興（人文主義）與 16 世紀宗教改革",
                  content:
                    "14 世紀起於義大利商業城市（佛羅倫斯麥地奇家族贊助）的「文藝復興」，以「人文主義」為核心，藉復興古希臘羅馬古典文化，肯定現世人生價值、人性尊嚴與理性探索，加上 15 世紀中葉古騰堡活字印刷術普及，加速新思潮傳播。1517 年馬丁・路德不滿教會販售贖罪券，發表《九十五條論綱》，主張「因信稱義」與《聖經》唯一權威；喀爾文更提出「預選說」並肯定商業勤勉，打破羅馬公教會千年的宗教壟斷，促使西歐邁向宗教多元與民族國家王權強化。",
                  formula: "義大利商業繁榮＋印刷術 → 文藝復興（人文主義・以人為本） → 1517路德宗教改革（因信稱義・聖經權威）",
                  svgCaption: "文藝復興與宗教改革對歐洲思想權威的雙重解放圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文藝復興與宗教改革對歐洲思想權威的雙重解放圖">
  <defs>
    <marker id="hist-h2-2-u1-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#581c87">近代黎明：文藝復興與宗教改革</text>
  <rect x="20" y="44" width="196" height="148" rx="7" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/>
  <rect x="20" y="44" width="196" height="28" rx="7" fill="#7c3aed"/>
  <text x="118" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">文藝復興（14–16世紀）</text>
  <g class="svg-anno">
    <text x="32" y="92" font-size="11" font-weight="700" fill="#5b21b6">• 起點：義大利佛羅倫斯</text>
    <text x="32" y="114" font-size="11" fill="#334155">• 核心：人文主義（以人為本）</text>
    <text x="32" y="136" font-size="11" fill="#334155">• 藝術：達文西・米開朗基羅</text>
    <text x="32" y="158" font-size="11" fill="#334155">• 文學：方言創作取代拉丁文</text>
    <text x="32" y="180" font-size="10.5" font-weight="600" fill="#6d28d9">推手：古騰堡活字印刷術</text>
  </g>
  <line x1="218" y1="118" x2="260" y2="118" stroke="#7c3aed" stroke-width="2" marker-end="url(#hist-h2-2-u1-arr4)"/>
  <text x="239" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">批判精神</text>
  <rect x="264" y="44" width="196" height="148" rx="7" fill="#ffffff" stroke="#b45309" stroke-width="1.5"/>
  <rect x="264" y="44" width="196" height="28" rx="7" fill="#b45309"/>
  <text x="362" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">宗教改革（1517起）</text>
  <g class="svg-anno">
    <text x="276" y="92" font-size="11" font-weight="700" fill="#92400e">• 導火線：教廷兜售贖罪券</text>
    <text x="276" y="114" font-size="11" fill="#334155">• 路德：因信稱義・聖經權威</text>
    <text x="276" y="136" font-size="11" fill="#334155">• 喀爾文：預選說・天職觀</text>
    <text x="276" y="158" font-size="11" fill="#334155">• 英國國教：王權脫離教宗</text>
    <text x="276" y="180" font-size="10.5" font-weight="600" fill="#b45309">回應：天主教耶穌會海外傳教</text>
  </g>
  <rect x="34" y="206" width="412" height="36" rx="6" fill="#ede9fe" stroke="#8b5cf6"/>
  <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">歷史意義：打破教會思想壟斷、促成方言普及、為科學革命與民族國家奠基</text>
</svg>`
                }
              ],
              quickCheck: "為何說 15 世紀古騰堡活字印刷術的發明，是宗教改革比過去中古異端運動更能席捲歐洲的技術關鍵？"
            },
            advanced: {
              focus: "[超綱延伸] 探討韋伯「新教倫理與資本主義精神」命題，以及 1648 年《西伐利亞和約》對現代主權國家體系的誕生意義。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 馬克斯・韋伯與《新教倫理與資本主義精神》",
                  content:
                    "[超綱延伸] 德國社會學家馬克斯・韋伯（Max Weber）分析喀爾文教派的「預選說」與「天職觀」：信徒雖無法靠善功買得救贖，但會在現世透過理性規劃、勤勉工作、節儉禁欲與積累事業成就，來印證自己為上帝選民。韋伯認為這種「入世禁欲主義」的新教倫理，為近代西歐（尤其是荷蘭、英國與北美清教徒）的資本主義精神提供了強大文化心理動力。",
                  formula: "喀爾文預選說 ＋ 職業即天職 → 入世禁欲（勤勉節儉・利潤再投資） → 助推近代資本主義精神",
                  svgCaption: "韋伯命題：喀爾文新教倫理與資本主義精神關聯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韋伯命題喀爾文新教倫理與資本主義精神關聯圖">
  <defs>
    <marker id="hist-h2-2-u1-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0c4a6e">[超綱延伸] 韋伯命題：新教倫理與資本主義精神</text>
  <rect x="20" y="56" width="126" height="106" rx="7" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="83" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">喀爾文教義</text>
  <g class="svg-anno">
    <text x="83" y="102" text-anchor="middle" font-size="10.5" fill="#334155">上帝預選說</text>
    <text x="83" y="122" text-anchor="middle" font-size="10.5" fill="#334155">世俗職業即天職</text>
    <text x="83" y="142" text-anchor="middle" font-size="10.5" fill="#334155">救贖焦慮驅動</text>
  </g>
  <line x1="148" y1="109" x2="174" y2="109" stroke="#0369a1" stroke-width="2" marker-end="url(#hist-h2-2-u1-arr5)"/>
  <rect x="178" y="56" width="126" height="106" rx="7" fill="#ffffff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="241" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">入世禁欲倫理</text>
  <g class="svg-anno">
    <text x="241" y="102" text-anchor="middle" font-size="10.5" fill="#334155">勤勉理性經營</text>
    <text x="241" y="122" text-anchor="middle" font-size="10.5" fill="#334155">反對奢華揮霍</text>
    <text x="241" y="142" text-anchor="middle" font-size="10.5" fill="#334155">誠信守約記帳</text>
  </g>
  <line x1="306" y1="109" x2="332" y2="109" stroke="#0369a1" stroke-width="2" marker-end="url(#hist-h2-2-u1-arr5)"/>
  <rect x="336" y="56" width="124" height="106" rx="7" fill="#0369a1"/>
  <text x="398" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">資本主義精神</text>
  <g class="svg-anno">
    <text x="398" y="102" text-anchor="middle" font-size="10.5" fill="#e0f2fe">利潤持續再投資</text>
    <text x="398" y="122" text-anchor="middle" font-size="10.5" fill="#e0f2fe">荷英商業金融興</text>
    <text x="398" y="142" text-anchor="middle" font-size="10.5" fill="#e0f2fe">北美清教徒經濟</text>
  </g>
  <rect x="28" y="184" width="424" height="54" rx="6" fill="#e0f2fe" stroke="#38bdf8"/>
  <text x="240" y="205" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">史學思辨提醒</text>
  <text x="240" y="225" text-anchor="middle" font-size="10.5" fill="#334155">韋伯強調宗教文化與資本主義的「選擇性親和」，並非主張宗教是唯一成因</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 三十年戰爭與 1648《西伐利亞和約》的現代國家體系",
                  content:
                    "[超綱延伸] 宗教改革引發新舊教長達百年的衝突，最終爆發席捲中歐的「三十年戰爭」（1618–1648）。戰爭後期天主教法國竟基於國家利益站在新教陣營對抗哈布斯堡王朝，顯示「國家利益」已凌駕「宗教信仰」。1648 年《西伐利亞和約》確立「國家主權平等、領土不可侵犯、互不干涉內政」原則，被公認為現代國際法與主權國家體系的起點。",
                  formula: "宗教衝突（三十年戰爭） → 國家利益凌駕教派（法國參戰） → 1648《西伐利亞和約》 → 現代主權國家體系",
                  svgCaption: "1648年西伐利亞和約與現代國際主權體系誕生圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1648年西伐利亞和約與現代國際主權體系誕生圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 1648《西伐利亞和約》：現代國際秩序起點</text>
  <rect x="24" y="44" width="204" height="80" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">舊秩序（中古至16世紀）</text>
  <g class="svg-anno">
    <text x="36" y="84" font-size="10.5" fill="#334155">• 教宗與神聖羅馬皇帝共主</text>
    <text x="36" y="102" font-size="10.5" fill="#334155">• 封建重疊效忠、邊界模糊</text>
    <text x="36" y="118" font-size="10.5" fill="#334155">• 宗教戰爭頻仍（三十年戰爭）</text>
  </g>
  <rect x="252" y="44" width="204" height="80" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">新秩序（西伐利亞體系）</text>
  <g class="svg-anno">
    <text x="264" y="84" font-size="10.5" fill="#334155">• 明確領土邊界與最高主權</text>
    <text x="264" y="102" font-size="10.5" fill="#334155">• 各國主權平等、不干涉內政</text>
    <text x="264" y="118" font-size="10.5" fill="#334155">• 世俗國家利益高於宗教教派</text>
  </g>
  <rect x="24" y="142" width="432" height="98" rx="8" fill="#1e293b"/>
  <text x="240" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">《西伐利亞和約》四大歷史轉折</text>
  <g class="svg-anno">
    <text x="130" y="190" text-anchor="middle" font-size="11" fill="#93c5fd">1. 承認荷蘭與瑞士獨立</text>
    <text x="350" y="190" text-anchor="middle" font-size="11" fill="#93c5fd">2. 喀爾文教獲合法地位</text>
    <text x="130" y="218" text-anchor="middle" font-size="11" fill="#fcd34d">3. 神聖羅馬帝國實質分裂</text>
    <text x="350" y="218" text-anchor="middle" font-size="11" fill="#fcd34d">4. 開啟多邊外交會議先例</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何說天主教法國在三十年戰爭中支持新教陣營，是歐洲政治世俗化的重要轉折指標？"
            }
          },
          confusions: [
            {
              title: "馬丁・路德教派、喀爾文教派與英國國教會對比",
              compareTable: {
                headers: ["教派", "發起與地區", "核心神學或改革動機", "主要影響"],
                rows: [
                  ["路德教派", "馬丁・路德（德意志、北歐）", "因信稱義、反贖罪券、聖經譯成德文", "獲德意志諸侯支持，打破教宗壟斷"],
                  ["喀爾文教派", "喀爾文（瑞士、荷蘭、英美）", "預選說、入世禁欲天職觀、長老制", "深刻影響荷英商民與北美清教徒"],
                  ["英國國教會", "亨利八世（英格蘭）", "起初因離婚案與教宗決裂（政治動機）", "國王自任教會首領，儀式仍保留部分天主教傳統"]
                ]
              },
              trapAlert: "陷阱提醒：英國宗教改革起初並非源於神學教義爭執，而是亨利八世為爭取王位繼承與沒收教會土地而脫離羅馬教廷。"
            },
            {
              title: "中古西歐「莊園農奴」與古羅馬「奴隸」辨析",
              compareTable: {
                headers: ["比較項目", "古羅馬奴隸", "中古西歐莊園農奴"],
                rows: [
                  ["法律身分", "被視為領主私有財產（會說話的工具）", "具半自由身分，附著於土地但不得隨意殺害或單獨買賣"],
                  ["經濟與家庭", "無個人財產權，多無合法家庭", "擁有份地耕作與家庭，須向領主服勞役與納租"],
                  ["解放途徑", "多靠主人釋放或贖身", "中古後期城市興起（「城市的空氣使人自由」）促其解放"]
                ]
              },
              trapAlert: "陷阱提醒：農奴並非可以隨意處死或單獨拆散販賣的奴隸；領主與農奴間仍有習慣法規範的權利義務（領主須提供安全庇護）。"
            }
          ],
          questions: [
            {
              id: "hist-h2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "古羅馬從義大利半島的小城邦擴張為橫跨歐亞非的大帝國，其留給後世西方文明最深遠、成為近代歐陸民法基礎的制度遺產為何？",
              options: [
                { label: "A", text: "從《十二銅表法》發展至《查士丁尼法典》的成文羅馬法體系" },
                { label: "B", text: "以抽籤決定所有高階軍事將領的雅典式直接民主" },
                { label: "C", text: "由皇帝主持全國統一筆試的科舉取士制度" },
                { label: "D", text: "嚴格禁止商品貿易的中古封閉莊園制度" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "羅馬人以務實的法政治理著稱，共和時期制訂成文法《十二銅表法》，帝國時期發展出適用於帝國境內各族的萬民法，東羅馬皇帝查士丁尼更彙編成法典。",
                  "羅馬法強調私有財產保護、契約精神與法律之前平等理念，深遠影響近代大陸法系。"
                ],
                conceptBasis: "羅馬法是羅馬帝國留給世界最核心的制度遺產。",
                optionAnalysis: {
                  A: "正確：羅馬成文法統與自然法理念成為近代西方法學基石。",
                  B: "錯誤：抽籤與直接民主屬於古希臘雅典城邦特色，且雅典軍事將領亦採選舉而非抽籤。",
                  C: "錯誤：科舉制源於中國隋唐時期，與古羅馬無關。",
                  D: "錯誤：羅馬帝國時期地中海貿易極為繁盛，封閉莊園是西羅馬滅亡後的中古產物。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "1517 年德國神學家馬丁・路德發表《九十五條論綱》，揭開歐洲宗教改革序幕。其最核心的神學主張為何？",
              options: [
                { label: "A", text: "主張信徒須透過購買教廷贖罪券才能獲得上帝救贖" },
                { label: "B", text: "強調「因信稱義」與《聖經》為最高權威，否定教宗與教會壟斷救贖權" },
                { label: "C", text: "徹底否定基督教信仰，呼籲歐洲改信古希臘多神教" },
                { label: "D", text: "主張教宗應兼任全歐洲世俗君主以統一各國王權" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "路德反對羅馬教廷販售贖罪券斂財，主張靈魂得救全憑個人對上帝的虔誠信仰（因信稱義），而非教會儀式或金錢購買。",
                  "他將《聖經》翻譯為德文，使一般信徒可直接閱讀上帝話語。"
                ],
                conceptBasis: "「因信稱義」與「唯獨聖經」是馬丁・路德宗教改革的核心原則。",
                optionAnalysis: {
                  A: "錯誤：販售贖罪券正是路德激烈抨擊的對象。",
                  B: "正確：強調個人信仰與聖經權威，動搖了羅馬公教會的中介壟斷。",
                  C: "錯誤：路德仍是虔誠基督徒，目標是改革教會腐敗而非否定基督教。",
                  D: "錯誤：路德反而支持世俗諸侯王權不受羅馬教宗干涉。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "中古西歐流傳一句政治格言：「我附庸的附庸，不是我的附庸。」這句話最能說明中古西歐封建制度的哪一項特徵？",
              options: [
                { label: "A", text: "國王擁有絕對專制權力，可直接任免全國各級地方官員" },
                { label: "B", text: "封建等級完全以血緣親疏決定，絕不容許跨家族效忠" },
                { label: "C", text: "封建關係屬於逐級締約的雙向契約，領主不能越級直接指揮下層附庸，王權相對分散" },
                { label: "D", text: "莊園農奴可以自由投票罷免國王與羅馬教宗" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "中古西歐封建制建立在領主與直屬附庸間的宣誓契約上，權利與義務僅拘束締約雙方。",
                  "因此國王無法直接越過大領主去徵調騎士或徵稅，造成政治權力高度分權化。"
                ],
                conceptBasis: "中古西歐封建制具有「逐級契約、主權分散」的特徵。",
                optionAnalysis: {
                  A: "錯誤：直接任免地方官員屬於中央集權體制，與中古西歐封建分權相反。",
                  B: "錯誤：以血緣宗法維繫的是中國西周封建，西歐封建核心在於封土與效忠契約。",
                  C: "正確：準確說明西歐封建契約的層級限定性與王權分散狀態。",
                  D: "錯誤：農奴處於社會最底層，並無罷免國王或教宗的政治權利。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "關於中古時期「伊斯蘭黃金時代」與「十字軍東征」對歐洲歷史的影響，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "阿拔斯王朝在巴格達設立「智慧之家」，翻譯保存大量古希臘哲學與科學著作" },
                { label: "B", text: "伊斯蘭世界扮演歐亞橋梁，將中國造紙術與印度數字傳入歐洲" },
                { label: "C", text: "十字軍東征客觀上活絡了地中海商業，促使威尼斯、熱那亞等義大利商港興盛" },
                { label: "D", text: "十字軍東征徹底摧毀了伊斯蘭文明，使西歐長期統治耶路撒冷直至 20 世紀" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "十字軍雖在第一次東征奪下耶路撒冷，但 1187 年即被薩拉丁收復，1291 年十字軍最後據點阿克城陷落，軍事上並未長久統治聖地，更未摧毀伊斯蘭文明。"
                ],
                conceptBasis: "十字軍東征在軍事上失敗，但在經濟與文化交流上對西歐產生深遠刺激。",
                optionAnalysis: {
                  A: "不選（敘述正確）：巴格達智慧之家是百年翻譯運動與伊斯蘭學術鼎盛的象徵。",
                  B: "不選（敘述正確）：阿拉伯商旅與學者將造紙術與印度—阿拉伯數字西傳歐洲。",
                  C: "不選（敘述正確）：東征軍運補需求與東方商品貿易大幅壯大義大利商業城邦。",
                  D: "正確（本敘述錯誤）：伊斯蘭勢力迅速收復聖地並延續鄂圖曼等強權，十字軍並未長期統治耶路撒冷。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀題",
              stem: "14 世紀義大利文人佩脫拉克說：「我自己是凡人，我只要求凡人的幸福。」這句名言最能體現文藝復興時期哪一種核心精神？",
              options: [
                { label: "A", text: "人文主義肯定現世人生價值、人性尊嚴與個人情感，不再唯獨仰望來世神學" },
                { label: "B", text: "徹底的無神論，主張拆毀義大利境內所有基督教堂" },
                { label: "C", text: "鼓勵人們放棄商業與藝術，全部進入修道院過苦行生活" },
                { label: "D", text: "反對學習古希臘羅馬經典，主張全面回歸中古騎士文學" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "佩脫拉克被譽為「人文主義之父」。",
                  "「要求凡人的幸福」代表思想焦點從中古以「神與來世」為中心，轉向肯定「人與現世」的價值，但並非否定上帝存在。"
                ],
                conceptBasis: "人文主義的核心是以人為本，重視現世幸福與理性潛能。",
                optionAnalysis: {
                  A: "正確：準確詮釋文藝復興人文主義對現世與人性的肯定。",
                  B: "錯誤：文藝復興藝術家與文人多仍是基督徒，許多名作即以聖經為題材。",
                  C: "錯誤：遠離塵世苦行是中古禁欲主義，與佩脫拉克追求凡人幸福相反。",
                  D: "錯誤：文藝復興正是透過重新發掘古希臘羅馬典籍來推動新文化。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨區比較素養",
              stem: "歷史學者常將 15 世紀中葉的哪一項技術革新，視為推動文藝復興思想擴散與 16 世紀宗教改革迅速席捲歐洲的關鍵媒介？",
              options: [
                { label: "A", text: "瓦特改良的複動式蒸汽機" },
                { label: "B", text: "德國古騰堡改良的金屬活字印刷術" },
                { label: "C", text: "英國發明的珍妮紡紗機" },
                { label: "D", text: "美國發明的電報與海底電纜" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "約 1450 年古騰堡在德意志改良金屬活字印刷術，大幅降低書籍成本並提高複製速度。",
                  "馬丁・路德的德文《聖經》與改革小冊子得以在數週內印行全歐，使教廷無法再像中古時期般輕易封鎖異見。"
                ],
                conceptBasis: "古騰堡活字印刷術引發歐洲資訊革命，加速文藝復興與宗教改革。",
                optionAnalysis: {
                  A: "錯誤：瓦特蒸汽機為 18 世紀後期第一次工業革命的產物。",
                  B: "正確：活字印刷術大幅普及方言書籍與改革論述，成為思想解放催化劑。",
                  C: "錯誤：珍妮紡紗機屬 18 世紀英國棉紡織工業革命發明。",
                  D: "錯誤：電報為 19 世紀工業時代通訊技術。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 社會學家馬克斯・韋伯在《新教倫理與資本主義精神》中指出，宗教改革後的某一新教派別雖強調「預選說」，卻意外在世俗經濟中孕育出勤勉、節儉與利潤再投資的資本主義精神。韋伯所指的教派為何？",
              options: [
                { label: "A", text: "主張修道院絕對清貧苦行的方濟會" },
                { label: "B", text: "由拜占庭皇帝兼任最高護法的東正教會" },
                { label: "C", text: "強調「預選說」與「世俗職業即天職」的喀爾文教派（含清教徒）" },
                { label: "D", text: "堅持中世紀禁止放貸取息的羅馬天主教廷" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "韋伯指出，喀爾文派信徒面對「預選說」帶來的不確定感，會將世俗職業視為上帝交付的「天職」。",
                  "透過理性克制、辛勤工作與累積正當財富來榮耀上帝並印證選民身分，這種入世禁欲態度與近代資本主義精神高度契合。"
                ],
                conceptBasis: "韋伯命題強調喀爾文教派入世禁欲倫理與近代資本主義的選擇性親和。",
                optionAnalysis: {
                  A: "錯誤：方濟會屬天主教修會，強調出世與清貧，非韋伯論述對象。",
                  B: "錯誤：東正教會與西歐宗教改革及韋伯命題無關。",
                  C: "正確：喀爾文教派的預選說與天職觀是韋伯論證的核心。",
                  D: "錯誤：中古羅馬公教會長期對商業放貸取息持懷疑或限制態度。"
                }
              }
            },
            {
              id: "hist-h2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 1648 年結束歐洲三十年戰爭的《西伐利亞和約》，常被國際關係學界視為現代國際秩序的起點。該和約確立的最具里程碑意義之原則為何？",
              options: [
                { label: "A", text: "恢復羅馬教宗對全歐洲君主加冕與廢立的最高仲裁權" },
                { label: "B", text: "宣布成立單一歐洲聯邦政府並立即廢除所有君主國" },
                { label: "C", text: "規定歐洲各國必須統一改信路德教派以杜絕宗教戰爭" },
                { label: "D", text: "確立現代國家領土主權平等、互不干涉內政，並象徵世俗國家利益凌駕宗教教派" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "三十年戰爭原本是新舊教衝突，但天主教法國為了制衡哈布斯堡王朝而支持新教，標誌著國家利益超越宗教忠誠。",
                  "1648年《西伐利亞和約》正式承認各邦國的主權獨立、領土邊界與宗教寬容，奠定現代主權國家體系（西伐利亞體系）。"
                ],
                conceptBasis: "《西伐利亞和約》奠定現代國際法「主權平等、不干涉內政」基石。",
                optionAnalysis: {
                  A: "錯誤：和約反而終結了教宗干預各國內政與外交的中古權威。",
                  B: "錯誤：歐洲並未成立單一聯邦，反而是主權國家分立格局定型。",
                  C: "錯誤：和約承認天主教、路德教與喀爾文教三派並存，非強制統一信仰。",
                  D: "正確：確立現代主權國家原則與世俗外交體系。"
                }
              }
            }
          ]
        },

        // ============================================================
        // Ch5: h2-2-u2 地理大發現、啟蒙革命與工業帝國主義
        // ============================================================
        {
          id: "h2-2-u2",
          gradeId: "h2",
          gradeLabel: "高二",
          semesterId: "h2-2",
          semesterLabel: "二下",
          bookLabel: "必修世界史",
          track: "世界史",
          code: "Ch5",
          title: "地理大發現、啟蒙革命與工業帝國主義",
          subtitle: "哥倫布大交換、科學啟蒙、美法革命與工業化下的新帝國主義",
          examTags: ["哥倫布大交換與三角貿易", "科學革命與啟蒙運動", "美國獨立與法國大革命", "工業革命", "新帝國主義"],
          summary:
            "本單元探討近代世界體系的重塑：15 世紀末地理大發現引發「哥倫布大交換」與大西洋三角奴隸貿易；16–18 世紀科學革命與啟蒙運動以理性與天賦人權撼動專制，催生美國《獨立宣言》與法國《人權宣言》；18 世紀後期英國工業革命帶來生產力飛躍與社會主義思潮，並在 19 世紀末演變為列強瓜分亞非的「新帝國主義」。",
          lessons: {
            basic: {
              focus: "認識哥倫布大交換與大西洋三角貿易的雙向衝擊，以及啟蒙運動三大政治思想家主張。",
              keyPoints: [
                {
                  heading: "地理大發現、哥倫布大交換與大西洋三角貿易",
                  content:
                    "1492 年哥倫布航抵美洲、1498 年達伽馬繞過好望角抵印度、1519–1522 年麥哲倫船隊完成環球航行，使全球航路貫通。新舊大陸間展開「哥倫布大交換」：美洲的玉米、馬鈴薯、番薯、番茄、菸草傳入歐亞非，帶動全球人口大增；舊大陸的馬、牛、小麥與天花等傳染病傳入美洲，導致美洲原住民人口驟減。歐洲殖民者遂從非洲販運數千萬黑奴至美洲種植園，形成「歐洲工業品→非洲黑奴→美洲糖棉白銀」的大西洋三角貿易。",
                  formula: "新航路開闢 → 哥倫布大交換（物種重組＋疫病災難）＋ 大西洋三角貿易（黑奴貿易＋歐洲資本累積）",
                  svgCaption: "16-18世紀哥倫布大交換與大西洋三角貿易圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="16-18世紀哥倫布大交換與大西洋三角貿易圖">
  <defs>
    <marker id="hist-h2-2-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#1d4ed8"/>
    </marker>
    <marker id="hist-h2-2-u2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#b91c1c"/>
    </marker>
    <marker id="hist-h2-2-u2-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0c4a6e">大西洋三角貿易與哥倫布大交換</text>
  <rect x="330" y="44" width="124" height="46" rx="7" fill="#1d4ed8"/>
  <text x="392" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">西歐殖民母國</text>
  <text x="392" y="80" text-anchor="middle" font-size="10" fill="#dbeafe">資本累積・工業品</text>

  <rect x="330" y="168" width="124" height="46" rx="7" fill="#991b1b"/>
  <text x="392" y="188" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">非洲西岸</text>
  <text x="392" y="204" text-anchor="middle" font-size="10" fill="#fecaca">青壯人口流失</text>

  <rect x="26" y="106" width="132" height="62" rx="7" fill="#15803d"/>
  <text x="92" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">美洲殖民地</text>
  <text x="92" y="150" text-anchor="middle" font-size="10" fill="#dcfce7">種植園・白銀・原住民驟減</text>

  <line x1="392" y1="92" x2="392" y2="164" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#hist-h2-2-u2-arr1)"/>
  <line x1="328" y1="188" x2="162" y2="152" stroke="#b91c1c" stroke-width="2.2" marker-end="url(#hist-h2-2-u2-arr2)"/>
  <line x1="160" y1="120" x2="326" y2="68" stroke="#15803d" stroke-width="2.2" marker-end="url(#hist-h2-2-u2-arr3)"/>

  <g class="svg-anno">
    <text x="342" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">槍械・織品・酒</text>
    <text x="242" y="192" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">悲慘「中程航線」黑奴</text>
    <text x="234" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">蔗糖・棉花・菸草・白銀</text>
    <rect x="24" y="220" width="432" height="26" rx="5" fill="#e0f2fe" stroke="#38bdf8"/>
    <text x="240" y="237" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0c4a6e">大交換：美洲玉米番薯馬鈴薯→養活歐亞；舊大陸天花馬牛小麥→劇變美洲</text>
  </g>
</svg>`
                },
                {
                  heading: "科學革命與啟蒙運動的憲政藍圖",
                  content:
                    "16–17 世紀哥白尼日心說、伽利略望遠鏡觀測與牛頓《自然哲學的數學原理》（萬有引力與運動定律）確立「科學革命」，證明自然界遵循可被理性認識的客觀規律。18 世紀「啟蒙運動」將此理性精神延伸至政治社會：洛克主張天賦人權（生命、自由、財產）與抵抗權；孟德斯鳩提出行政、立法、司法「三權分立」；盧梭主張「主權在民」與社會契約論；亞當・斯密則提倡自由放任市場經濟（《國富論》）。",
                  formula: "科學革命（牛頓自然法則） → 啟蒙運動（洛克天賦人權・孟德斯鳩三權分立・盧梭主權在民） → 近代民主憲政",
                  svgCaption: "科學革命至啟蒙運動四大思想家核心主張圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="科學革命至啟蒙運動四大思想家核心主張圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#581c87">理性時代：科學革命 → 啟蒙運動政治藍圖</text>
  <rect x="34" y="38" width="412" height="36" rx="6" fill="#6d28d9"/>
  <text x="240" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">科學革命基礎：哥白尼・伽利略・牛頓（自然法則＋經驗理性）</text>
  <g class="svg-anno">
    <rect x="20" y="88" width="212" height="70" rx="6" fill="#ffffff" stroke="#7c3aed"/>
    <text x="126" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">洛克（英國）</text>
    <text x="126" y="126" text-anchor="middle" font-size="10.5" fill="#334155">天賦人權（生命・自由・財產）</text>
    <text x="126" y="144" text-anchor="middle" font-size="10.5" fill="#475569">影響：1776 美國《獨立宣言》</text>

    <rect x="248" y="88" width="212" height="70" rx="6" fill="#ffffff" stroke="#2563eb"/>
    <text x="354" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">孟德斯鳩（法國）</text>
    <text x="354" y="126" text-anchor="middle" font-size="10.5" fill="#334155">《法意》行政・立法・司法三權分立</text>
    <text x="354" y="144" text-anchor="middle" font-size="10.5" fill="#475569">影響：1787 美國聯邦憲法</text>

    <rect x="20" y="170" width="212" height="70" rx="6" fill="#ffffff" stroke="#dc2626"/>
    <text x="126" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">盧梭（法國）</text>
    <text x="126" y="208" text-anchor="middle" font-size="10.5" fill="#334155">《社會契約論》全意志・主權在民</text>
    <text x="126" y="226" text-anchor="middle" font-size="10.5" fill="#475569">影響：1789 法國大革命共和潮</text>

    <rect x="248" y="170" width="212" height="70" rx="6" fill="#ffffff" stroke="#059669"/>
    <text x="354" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">伏爾泰＆亞當・斯密</text>
    <text x="354" y="208" text-anchor="middle" font-size="10.5" fill="#334155">言論宗教寬容；《國富論》自由市場</text>
    <text x="354" y="226" text-anchor="middle" font-size="10.5" fill="#475569">影響：反對重商主義與教會專斷</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "試配對美國《獨立宣言》、美國聯邦憲法與法國《人權宣言》分別實踐了哪幾位啟蒙思想家的核心主張？"
            },
            standard: {
              focus: "分析美國獨立與法國大革命的制度轉折，以及工業革命引發的階級變動與 19 世紀末新帝國主義瓜分亞非。",
              keyPoints: [
                {
                  heading: "大西洋雙革命：美國獨立與法國大革命",
                  content:
                    "1776 年北美十三州因反對英國「無代表不納稅」發表《獨立宣言》，1787 年制定世界首部三權分立成文憲法，建立聯邦共和國。受財政破產與第三等級不平等激發，1789 年巴黎民眾攻占巴士底監獄揭開法國大革命，國民議會發表《人權與公民權宣言》宣告「人生而自由平等、主權在民、私有財產神聖不可侵犯」。歷經雅各賓恐怖統治後，拿破崙掌權並頒布《拿破崙法典》，隨其軍事征伐將自由主義與民族主義播種全歐。",
                  formula: "1776美國《獨立宣言》＋1787三權聯邦憲法；1789法國《人權宣言》→ 拿破崙法典 → 自由與民族主義擴散全歐",
                  svgCaption: "美法大革命歷程與現代憲政遺產對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="美法大革命歷程與現代憲政遺產對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">大西洋雙革命：美、法革命與憲政實踐</text>
  <rect x="20" y="44" width="212" height="196" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="20" y="44" width="212" height="30" rx="8" fill="#1d4ed8"/>
  <text x="126" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">美國獨立革命（1775–1783）</text>
  <g class="svg-anno">
    <text x="32" y="94" font-size="10.5" font-weight="700" fill="#1e40af">• 導因：英國課稅（無代表不納稅）</text>
    <text x="32" y="116" font-size="10.5" fill="#334155">• 1776《獨立宣言》：天賦人權</text>
    <text x="32" y="138" font-size="10.5" fill="#334155">• 1787 聯邦憲法：三權分立制衡</text>
    <text x="32" y="160" font-size="10.5" fill="#334155">• 性質：反殖民獨立＋憲政共和</text>
    <text x="32" y="186" font-size="10.5" font-weight="600" fill="#b91c1c">局限：建國初期仍保留黑奴制</text>
    <text x="32" y="206" font-size="10.5" fill="#475569">且未賦予婦女與原住民投票權</text>
  </g>
  <rect x="248" y="44" width="212" height="196" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <rect x="248" y="44" width="212" height="30" rx="8" fill="#b91c1c"/>
  <text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">法國大革命（1789–1799）</text>
  <g class="svg-anno">
    <text x="260" y="94" font-size="10.5" font-weight="700" fill="#991b1b">• 導因：三等級不公＋國庫破產</text>
    <text x="260" y="116" font-size="10.5" fill="#334155">• 1789《人權宣言》：自由平等博愛</text>
    <text x="260" y="138" font-size="10.5" fill="#334155">• 1793 雅各賓派恐怖統治</text>
    <text x="260" y="160" font-size="10.5" fill="#334155">• 1804《拿破崙法典》法律平等</text>
    <text x="260" y="186" font-size="10.5" font-weight="600" fill="#15803d">影響：徹底摧毀歐陸舊封建體制</text>
    <text x="260" y="206" font-size="10.5" fill="#475569">引爆19世紀歐洲民族主義浪潮</text>
  </g>
</svg>`
                },
                {
                  heading: "工業革命與 19 世紀末「新帝國主義」瓜分亞非",
                  content:
                    "18 世紀中後期英國憑藉圈地勞力、煤鐵資源、海外殖民資本與專利制度率先爆發第一次工業革命（棉紡織機械化、瓦特改良蒸汽機、鐵路輪船）；19 世紀後期德、美引領第二次工業革命（電力、內燃機、鋼鐵化工）。工業化雖帶來都市化與中產階級壯大，卻也造成童工、貧富懸殊，激發馬克思《共產黨宣言》（1848）等社會主義思潮。對外方面，列強為搶奪原料產地、商品傾銷市場與資本投資地，於 1870 年代後展開「新帝國主義」狂潮，1884 年柏林會議加速瓜分非洲，亞洲亦普遍淪為殖民地或半殖民地。",
                  formula: "工業革命（蒸汽→電力化工） → 原料・市場・資本輸出需求 ＋ 社會達爾文主義 → 1870s後新帝國主義瓜分亞非",
                  svgCaption: "兩次工業革命演進與新帝國主義擴張動因圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩次工業革命演進與新帝國主義擴張動因圖">
  <defs>
    <marker id="hist-h2-2-u2-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fffbeb" stroke="#fde68a" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#78350f">工業革命兩階段 → 新帝國主義瓜分世界</text>
  <rect x="20" y="44" width="136" height="106" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="88" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">第一次工業革命</text>
  <text x="88" y="80" text-anchor="middle" font-size="10" fill="#64748b">1760s–1840s 英國</text>
  <g class="svg-anno">
    <text x="88" y="102" text-anchor="middle" font-size="10.5" fill="#334155">動力：煤＋蒸汽機</text>
    <text x="88" y="120" text-anchor="middle" font-size="10.5" fill="#334155">產業：棉紡・鐵路</text>
    <text x="88" y="138" text-anchor="middle" font-size="10.5" fill="#334155">工廠制與都市化</text>
  </g>
  <line x1="158" y1="97" x2="176" y2="97" stroke="#b45309" stroke-width="2" marker-end="url(#hist-h2-2-u2-arr4)"/>
  <rect x="180" y="44" width="136" height="106" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="248" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">第二次工業革命</text>
  <text x="248" y="80" text-anchor="middle" font-size="10" fill="#64748b">1870s起 德美歐</text>
  <g class="svg-anno">
    <text x="248" y="102" text-anchor="middle" font-size="10.5" fill="#334155">動力：電力・石油</text>
    <text x="248" y="120" text-anchor="middle" font-size="10.5" fill="#334155">產業：鋼鐵・化工</text>
    <text x="248" y="138" text-anchor="middle" font-size="10.5" fill="#334155">壟斷資本與大企業</text>
  </g>
  <line x1="318" y1="97" x2="336" y2="97" stroke="#b45309" stroke-width="2" marker-end="url(#hist-h2-2-u2-arr4)"/>
  <rect x="340" y="44" width="120" height="106" rx="7" fill="#991b1b"/>
  <text x="400" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">新帝國主義</text>
  <text x="400" y="80" text-anchor="middle" font-size="10" fill="#fecaca">1870–1914</text>
  <g class="svg-anno">
    <text x="400" y="102" text-anchor="middle" font-size="10.5" fill="#fef3c7">瓜分非洲與亞太</text>
    <text x="400" y="120" text-anchor="middle" font-size="10.5" fill="#fef3c7">資本輸出＋主權控</text>
    <text x="400" y="138" text-anchor="middle" font-size="10.5" fill="#fef3c7">社會達爾文主義</text>
  </g>
  <rect x="20" y="168" width="440" height="72" rx="7" fill="#ffffff" stroke="#f59e0b"/>
  <text x="240" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">內部與外部雙重反彈</text>
  <g class="svg-anno">
    <text x="240" y="208" text-anchor="middle" font-size="10.5" fill="#334155">• 歐美內部：勞工組工會爭普選、馬克思社會主義批判資本剝削</text>
    <text x="240" y="228" text-anchor="middle" font-size="10.5" fill="#334155">• 亞非殖民地：1884柏林會議切碎非洲族群，卻也催生反殖民民族主義</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "15–17 世紀的「舊帝國主義」與 19 世紀末的「新帝國主義」在擴張重心與經濟手段上有何主要差異？"
            },
            advanced: {
              focus: "[超綱延伸] 探討「大分流（The Great Divergence）」爭論，以及社會達爾文主義如何被挪用為新帝國主義的「白人負擔」意識形態。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 彭慕蘭「大分流」命題：為何工業革命首發於英國？",
                  content:
                    "[超綱延伸] 歷史學者彭慕蘭（Kenneth Pomeranz）在《大分流》指出，18 世紀中葉以前，中國江南與西歐的生活水準、市場成熟度其實不相上下；兩者在 1800 年後出現劇烈經濟「大分流」，關鍵在於英國擁有兩大「生態意外紅利」：(1) 英國煤礦恰位於工業與水運便利區（中國煤炭多在西北，遠離江南）；(2) 英國透過美洲殖民地與黑奴種植園取得大量棉花、蔗糖與木材，突破土地生態瓶頸（幽靈耕地）。",
                  formula: "18世紀歐亞水準相近 → 英國煤礦區位紅利 ＋ 美洲殖民地「幽靈耕地」→ 19世紀歐亞經濟大分流",
                  svgCaption: "彭慕蘭「大分流」命題：英國突破生態瓶頸示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="彭慕蘭大分流命題英國突破生態瓶頸示意圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#134e4a">[超綱延伸] 彭慕蘭「大分流」：1800年後歐亞分道揚鑣</text>
  <rect x="20" y="46" width="210" height="132" rx="7" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="125" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">英國（突破生態限制）</text>
  <g class="svg-anno">
    <text x="32" y="92" font-size="10.5" fill="#334155">• 能源紅利：煤礦鄰近工業區</text>
    <text x="42" y="110" font-size="10.5" fill="#334155">以煤炭蒸汽取代有限木材</text>
    <text x="32" y="132" font-size="10.5" fill="#334155">• 殖民紅利：美洲棉花與蔗糖</text>
    <text x="42" y="150" font-size="10.5" fill="#334155">提供龐大「幽靈耕地」</text>
    <text x="32" y="170" font-size="10.5" font-weight="700" fill="#0f766e">→ 轉入資本密集機械工業化</text>
  </g>
  <rect x="250" y="46" width="210" height="132" rx="7" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
  <text x="355" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">中國江南（面臨生態瓶頸）</text>
  <g class="svg-anno">
    <text x="262" y="92" font-size="10.5" fill="#334155">• 能源困境：煤礦集中於西北</text>
    <text x="272" y="110" font-size="10.5" fill="#334155">長江三角洲運煤成本過高</text>
    <text x="262" y="132" font-size="10.5" fill="#334155">• 土地壓力：人口暴增無海外地</text>
    <text x="272" y="150" font-size="10.5" fill="#334155">須精耕糧棉而難以節省人力</text>
    <text x="262" y="170" font-size="10.5" font-weight="700" fill="#b45309">→ 陷入高水準勞力密集陷阱</text>
  </g>
  <rect x="24" y="194" width="432" height="46" rx="6" fill="#ccfbf1" stroke="#14b8a6"/>
  <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">學界補充觀點</text>
  <text x="240" y="231" text-anchor="middle" font-size="10.5" fill="#334155">制度學派另強調：英國產權保障、科學學會文化與高工資亦是誘發機械替代人力的關鍵</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 社會達爾文主義與「文明使命」的帝國話語",
                  content:
                    "[超綱延伸] 1859 年達爾文發表《物種起源》原為生物演化學說；英國哲學家史賓塞等人卻將「物競天擇、適者生存」曲解套用於人類族群與國家競爭，形成「社會達爾文主義」。19 世紀末帝國主義者進一步結合詩人吉卜林「白人的負擔」（White Man's Burden）等論述，將武力殖民美化為「先進民族教化落後地區的文明使命」，合理化對亞非的種族歧視、資源掠奪與武力鎮壓。",
                  formula: "達爾文生物演化論 → 誤用為社會達爾文主義（強權即公理）＋「白人負擔」→ 合理化新帝國主義殖民掠奪",
                  svgCaption: "社會達爾文主義被挪用於新帝國主義意識形態結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="社會達爾文主義被挪用於新帝國主義意識形態結構圖">
  <defs>
    <marker id="hist-h2-2-u2-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#991b1b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#7f1d1d">[超綱延伸] 社會達爾文主義與殖民意識形態建構</text>
  <rect x="20" y="54" width="124" height="84" rx="7" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="82" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">生物演化論</text>
  <text x="82" y="96" text-anchor="middle" font-size="10.5" fill="#334155">1859 達爾文</text>
  <text x="82" y="116" text-anchor="middle" font-size="10.5" fill="#334155">自然界物競天擇</text>

  <line x1="146" y1="96" x2="174" y2="96" stroke="#991b1b" stroke-width="2" marker-end="url(#hist-h2-2-u2-arr5)"/>
  <text x="160" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">曲解</text>

  <rect x="178" y="54" width="128" height="84" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="242" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">社會達爾文主義</text>
  <text x="242" y="96" text-anchor="middle" font-size="10.5" fill="#334155">史賓塞等提倡</text>
  <text x="242" y="116" text-anchor="middle" font-size="10.5" fill="#334155">族群優劣・強權公理</text>

  <line x1="308" y1="96" x2="334" y2="96" stroke="#991b1b" stroke-width="2" marker-end="url(#hist-h2-2-u2-arr5)"/>

  <rect x="338" y="54" width="122" height="84" rx="7" fill="#991b1b"/>
  <text x="399" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">殖民合法化話語</text>
  <text x="399" y="96" text-anchor="middle" font-size="10.5" fill="#fecaca">「白人的負擔」</text>
  <text x="399" y="116" text-anchor="middle" font-size="10.5" fill="#fecaca">文明教化使命</text>

  <g class="svg-anno">
    <rect x="24" y="158" width="432" height="80" rx="7" fill="#ffffff" stroke="#ef4444"/>
    <text x="240" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">深遠歷史後果</text>
    <text x="240" y="200" text-anchor="middle" font-size="10.5" fill="#334155">1. 合理化非洲瓜分（如比利時剛果暴政）與種族隔離政策</text>
    <text x="240" y="220" text-anchor="middle" font-size="10.5" fill="#334155">2. 嚴復譯介《天演論》傳入東亞，反激發中、日「保種救亡」民族危機感</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何嚴復翻譯赫胥黎《天演論》後，演化競爭觀念在中國反而成為救亡圖存的改革動力，而非殖民工具？"
            }
          },
          confusions: [
            {
              title: "「舊帝國主義」與「新帝國主義」對比",
              compareTable: {
                headers: ["比較項目", "舊帝國主義（15–18世紀）", "新帝國主義（1870–1914）"],
                rows: [
                  ["主導國家", "葡萄牙、西班牙、荷蘭、英、法", "英、法、德、俄、美、日等工業強權"],
                  ["經濟基礎", "重商主義（掠奪金銀、香料、奴隸貿易）", "工業資本主義（原料、傾銷市場、資本輸出）"],
                  ["擴張區域", "美洲為主，亞非僅據沿海貿易商站", "深入非洲內陸（柏林會議）與全面支配亞洲"]
                ]
              },
              trapAlert: "陷阱提醒：16世紀葡西在亞洲多僅占據港口商站（如澳門、果阿、馬尼拉），直到19世紀末新帝國主義才憑藉鐵路、輪船、機槍與奎寧（抗瘧疾）全面深入亞非內陸。"
            },
            {
              title: "文藝復興、宗教改革、科學革命與啟蒙運動時序與核心辨析",
              compareTable: {
                headers: ["思想運動", "鼎盛世紀", "核心精神與針對對象"],
                rows: [
                  ["文藝復興", "14–16世紀", "人文主義：肯定現世與人性（文學藝術領域）"],
                  ["宗教改革", "16世紀", "因信稱義、聖經權威：打破羅馬教廷壟斷（宗教領域）"],
                  ["科學革命", "16–17世紀", "實驗觀察與數學規律：推翻托勒密／亞里斯多德舊宇宙觀（自然領域）"],
                  ["啟蒙運動", "18世紀", "理性、天賦人權、三權分立：批判君權神授與專制（政治社會領域）"]
                ]
              },
              trapAlert: "陷阱提醒：切勿將「啟蒙運動」與「文藝復興」混為一談——文藝復興仍以古典文學藝術為核心，啟蒙運動則明確提出三權分立、主權在民與自由市場等現代憲政藍圖。"
            }
          ],
          questions: [
            {
              id: "hist-h2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "15 世紀末地理大發現引發的「哥倫布大交換」，徹底改變了全球農業與人口結構。下列哪一組作物皆原產於「美洲」，並在大航海時代後傳入歐亞地區成為重要糧食？",
              options: [
                { label: "A", text: "玉米、馬鈴薯、番薯、番茄" },
                { label: "B", text: "小麥、大麥、稻米、咖啡" },
                { label: "C", text: "甘蔗、茶葉、香蕉、黑胡椒" },
                { label: "D", text: "橄欖、葡萄、棉花、芝麻" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "美洲原產的高產耐旱作物（玉米、馬鈴薯、番薯）與經濟作物（番茄、菸草、可可、辣椒）在16世紀後經歐人傳遍舊大陸。",
                  "這些作物大幅提升歐亞非的糧食承載力，促成清代中國與近代歐洲的人口爆炸。"
                ],
                conceptBasis: "區分哥倫布大交換中「新大陸→舊大陸」與「舊大陸→新大陸」的物種方向。",
                optionAnalysis: {
                  A: "正確：玉米、馬鈴薯、番薯與番茄皆原產於美洲新大陸。",
                  B: "錯誤：小麥大麥原產西亞、稻米原產亞洲、咖啡原產衣索比亞（非洲）。",
                  C: "錯誤：甘蔗、茶葉、香蕉與胡椒皆屬舊大陸（亞洲／東南亞）原產作物。",
                  D: "錯誤：橄欖與葡萄原產地中海沿岸，皆屬舊大陸作物。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "1787 年美國制憲會議起草聯邦憲法，將國家權力明確劃分為總統（行政）、國會（立法）與最高法院（司法）並彼此制衡。這套制度設計主要實踐了哪一位啟蒙思想家的學說？",
              options: [
                { label: "A", text: "霍布斯《利維坦》的絕對主權論" },
                { label: "B", text: "孟德斯鳩《法意》的三權分立學說" },
                { label: "C", text: "馬克思《資本論》的階級鬥爭論" },
                { label: "D", text: "馬基維利《君王論》的霸術政治" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "法國啟蒙思想家孟德斯鳩在《法意》（論法的精神）中主張，為防止專制濫權，必須將行政、立法、司法三權分立並互相制衡。",
                  "1787年美國聯邦憲法是史上首度將三權分立完整落實於成文憲法的國家體制。"
                ],
                conceptBasis: "孟德斯鳩三權分立學說奠定現代憲政權力制衡架構。",
                optionAnalysis: {
                  A: "錯誤：霍布斯主張為避免自然狀態混亂，人民應將權力讓渡給絕對強權君主。",
                  B: "正確：孟德斯鳩三權分立理論直接成為美國聯邦憲法的核心原則。",
                  C: "錯誤：馬克思為19世紀工業時代社會主義思想家，晚於美國制憲。",
                  D: "錯誤：馬基維利為文藝復興時期學者，論述君主維持權力的現實手段。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "1789 年法國國民議會發表《人權與公民權宣言》，第一條即宣告：「在權利方面，人們生來是而且始終是自由平等的……整個主權的本原主要是寄託於國民。」這份文獻最直接摧毀了法國哪一項傳統制度的合法性？",
              options: [
                { label: "A", text: "拿破崙帝國的大陸封鎖政策" },
                { label: "B", text: "中世紀行會對蒸氣火車的壟斷" },
                { label: "C", text: "君權神授專制與教士、貴族享免稅特權的三等級舊制度" },
                { label: "D", text: "歐盟對法國農業的共同市場補貼" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "法國大革命前實行「舊制度」（Ancien Régime）：國王宣稱君權神授，第一等級（教士）與第二等級（貴族）免納重稅卻掌握特權，第三等級（平民與中產階級）承擔主要稅負。",
                  "《人權宣言》以「生來自由平等」與「主權在民」徹底否定等級特權與君權神授。"
                ],
                conceptBasis: "法國《人權宣言》是啟蒙思想對歐洲舊封建專制體制的總清算。",
                optionAnalysis: {
                  A: "錯誤：拿破崙大陸封鎖為1806年以後事件，晚於1789年人權宣言。",
                  B: "錯誤：蒸汽火車在19世紀初才問世，且非1789年宣言針對目標。",
                  C: "正確：自由平等與主權在民直接瓦解君權神授與三等級特權制度。",
                  D: "錯誤：歐盟成立於20世紀末，年代完全不符。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "關於 18 世紀後期發端於英國的「第一次工業革命」與 19 世紀後期的「第二次工業革命」，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "第一次工業革命以棉紡織業與瓦特改良蒸汽機為代表，帶動工廠制與鐵路普及" },
                { label: "B", text: "第二次工業革命以電力、內燃機、石油化工與鋼鐵為主軸，德國與美國扮演重要領航角色" },
                { label: "C", text: "工業化造成都市人口激增與勞資對立，催生工會運動與馬克思社會主義思潮" },
                { label: "D", text: "兩次工業革命使歐洲各國迅速實現完全和平與自給自足，因此放棄了對海外殖民地的爭奪" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "工業革命反而大幅提高了列強對橡膠、石油、礦產原料與海外傾銷市場、資本輸出的渴求，直接推動 19 世紀末的「新帝國主義」殖民狂潮與列強軍備衝突，最終埋下一戰導火線。"
                ],
                conceptBasis: "工業化與壟斷資本擴張是 19 世紀末新帝國主義與國際緊張升溫的主因。",
                optionAnalysis: {
                  A: "不選（敘述正確）：英國第一次工業革命核心確為棉紡織機械化與煤炭蒸汽動力。",
                  B: "不選（敘述正確）：德美在電力、化工與汽車工業上於19世紀末迅速超車英國。",
                  C: "不選（敘述正確）：工業無產階級的惡劣勞動條件催生工會與社會主義思想。",
                  D: "正確（本敘述錯誤）：工業革命反而激化列強對亞非殖民地與市場的激烈瓜分。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "新帝國主義素養",
              stem: "1884 至 1885 年，歐美列強在德國柏林召開會議，確立「有效占領」原則，在未邀請任何非洲原住民代表的情況下，直接在歐洲地圖上以直線劃分非洲勢力範圍。此會議對當代非洲造成的深遠遺毒為何？",
              options: [
                { label: "A", text: "人為國界無視非洲原有族群與文化分布，導致戰後獨立國家長期爆發族群衝突與邊界紛爭" },
                { label: "B", text: "柏林會議宣布立即終結所有歐洲國家在非洲的殖民統治" },
                { label: "C", text: "非洲各國藉此會議獲得了與歐洲強權完全對等的關稅與工業技術" },
                { label: "D", text: "徹底消除了非洲大陸的單一經濟作物依賴，建立完整重工業體系" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1884–1885 年柏林會議為列強協調瓜分非洲的「分贓會議」。",
                  "列強照經緯度切分殖民地，將同一族群硬生生拆散於不同殖民地，或將世仇族群硬塞在同一疆界內，埋下二戰後非洲去殖民化動盪與內戰的結構性禍根。"
                ],
                conceptBasis: "柏林會議的任意劃界是當代非洲政治邊界與族群衝突的歷史根源。",
                optionAnalysis: {
                  A: "正確：無視族群分布的直線邊界造成獨立後非洲長期族群與領土衝突。",
                  B: "錯誤：柏林會議是「加速瓜分非洲」的起點，而非終結殖民。",
                  C: "錯誤：非洲代表完全被排除在會議之外，更無對等權益可言。",
                  D: "錯誤：殖民統治反而強迫非洲轉為單一經濟作物與礦產原料供應地。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀題",
              stem: "1776 年蘇格蘭學者亞當・斯密出版《國富論》，主張每個人在追求自身利益時會受「一隻看不見的手」引導，進而增進社會整體福祉，政府應減少對貿易與生產的干預。這套學說主要是在批判當時歐洲盛行的哪一種經濟政策？",
              options: [
                { label: "A", text: "蘇聯史達林的五年計畫經濟" },
                { label: "B", text: "16 至 18 世紀歐洲國家高度干預與特許壟斷的「重商主義」" },
                { label: "C", text: "1930 年代美國羅斯福新政的社會安全制度" },
                { label: "D", text: "21 世紀世界貿易組織的零關稅協定" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "16–18世紀歐洲絕對君主國盛行「重商主義」，透過高關稅壁壘、特許東印度公司壟斷與國家管制來積累貴金屬。",
                  "亞當・斯密在《國富論》中提倡自由放任與市場分工，正是針對重商主義的國家壟斷進行系統性批判。"
                ],
                conceptBasis: "古典經濟學自由主義（亞當・斯密）是對近代早期重商主義的反動。",
                optionAnalysis: {
                  A: "錯誤：蘇聯五年計畫為20世紀1928年後產物，晚於《國富論》百餘年。",
                  B: "正確：《國富論》直接批判重商主義的關稅壁壘與特許公司壟斷。",
                  C: "錯誤：羅斯福新政屬1930年代凱因斯主義政府干預背景。",
                  D: "錯誤：WTO倡導自由貿易，與重商主義相反且年代為現代。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 歷史學者彭慕蘭在《大分流》中主張，18 世紀中葉中國江南與英國的經濟水準原本相近，但 1800 年後英國卻率先邁入工業化。彭慕蘭認為促成此「大分流」最關鍵的兩項生態與地理紅利為何？",
              options: [
                { label: "A", text: "英國氣候比江南更適合種植稻米與茶葉，且完全不需進口棉花" },
                { label: "B", text: "中國江南完全缺乏商品市場與手工業分工，僅存原始部落經濟" },
                { label: "C", text: "英國煤礦鄰近工業水運核心區，加上美洲殖民地提供龐大棉花與糧食的「幽靈耕地」" },
                { label: "D", text: "英國早在 15 世紀便廢除君主制度並實施社會主義國有工廠" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "彭慕蘭反對單純的歐洲文化優越論，透過比較長江三角洲與西歐，發現兩地在 1750 年前皆具成熟市場。",
                  "他指出英國能突破「土地與能源生態瓶頸」，關鍵在於鄰近工業區的煤炭資源，以及透過美洲殖民地輸入棉花、蔗糖與木材（相當於額外增加數千萬英畝「幽靈耕地」）。"
                ],
                conceptBasis: "「大分流」論戰強調生態資源區位與海外殖民對英國工業革命的關鍵作用。",
                optionAnalysis: {
                  A: "錯誤：英國氣候不適合種稻與棉花，原棉高度仰賴美洲與印度進口。",
                  B: "錯誤：彭慕蘭恰恰強調18世紀江南擁有極度發達的市場與絲棉手工業。",
                  C: "正確：煤礦區位與美洲「幽靈耕地」正是彭慕蘭《大分流》的兩大核心支柱。",
                  D: "錯誤：英國保留君主立憲制且以私有資本主義為主導，非社會主義國有制。"
                }
              }
            },
            {
              id: "hist-h2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 19 世紀末，部分歐美知識分子將達爾文的生物演化論曲解套用於國家與族群競爭，結合吉卜林「白人的負擔」詩作，宣稱先進民族統治亞非是「文明教化使命」。這股思潮在歷史上的主要政治作用為何？",
              options: [
                { label: "A", text: "促使歐洲列強立即撤出所有非洲殖民地並賠償黑奴貿易損失" },
                { label: "B", text: "證明亞非各民族天生具備比歐洲更先進的現代工業技術" },
                { label: "C", text: "成為聯合國《世界人權宣言》反對種族歧視的理論基礎" },
                { label: "D", text: "為新帝國主義的武力侵略、種族階序與資源掠奪披上「科學與道德」的合理化外衣" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "社會達爾文主義將「適者生存」曲解為「強權即公理」，認為弱小民族被征服是自然淘汰的必然。",
                  "搭配「白人的負擔」文明使命說，成為 19 世紀末列強正當化殖民統治與種族優越論的核心意識形態工具。"
                ],
                conceptBasis: "社會達爾文主義與「白人負擔」是新帝國主義的重要意識形態支撐。",
                optionAnalysis: {
                  A: "錯誤：此思潮是用來「鼓吹與辯護」殖民擴張，而非促成撤出殖民地。",
                  B: "錯誤：該論述本質上充滿歐洲中心與種族優越偏見，貶抑亞非文明。",
                  C: "錯誤：聯合國人權宣言主張人人平等，與社會達爾文主義的種族階序完全對立。",
                  D: "正確：將暴力殖民包裝成自然法則與文明教化，為帝國主義提供合理化話語。"
                }
              }
            }
          ]
        },

        // ============================================================
        // Ch6: h2-2-u3 兩次世界大戰、冷戰格局與全球化挑戰
        // ============================================================
        {
          id: "h2-2-u3",
          gradeId: "h2",
          gradeLabel: "高二",
          semesterId: "h2-2",
          semesterLabel: "二下",
          bookLabel: "必修世界史",
          track: "世界史",
          code: "Ch6",
          title: "兩次世界大戰、冷戰格局與全球化挑戰",
          subtitle: "一戰凡爾賽體系、極權與二戰、美蘇冷戰、去殖民化與當代全球化",
          examTags: ["一戰與凡爾賽和約", "經濟大恐慌與極權主義", "二戰與聯合國", "美蘇冷戰與第三世界", "蘇聯解體、歐盟與反全球化"],
          summary:
            "本單元綜覽 20 世紀至今的劇烈動盪與重組：從同盟協約對峙引爆一戰與埋下二戰火種的《凡爾賽和約》；1929 年經濟大恐慌促成法西斯、納粹等極權政權崛起並導致二戰爆發；戰後進入美蘇兩極冷戰與亞非去殖民化「不結盟運動」；最終解析 1991 年蘇聯解體後的單極／多極化轉型、歐洲聯盟整合，以及當代全球化與反全球化（民粹、貧富差距、氣候危機）的張力。",
          lessons: {
            basic: {
              focus: "掌握一戰與二戰的因果演變、1929 經濟大恐慌對極權主義的催化，以及冷戰兩大陣營對峙結構。",
              keyPoints: [
                {
                  heading: "一戰、凡爾賽體系與極權主義引爆二戰",
                  content:
                    "19 世紀末列強因帝國主義競爭、極端民族主義與軍備競賽形成「三國同盟（德奧義）」與「三國協約（英法俄）」，1914 年塞拉耶佛事件引爆第一次世界大戰（1914–1918）。戰後 1919 年《凡爾賽和約》對德國施以苛刻割地、裁軍與天價賠款，激發德國復仇情緒；1929 年華爾街股災引發「經濟大恐慌」，重創資本主義民主，使義大利墨索里尼法西斯、德國希特勒納粹與日本軍國主義崛起。英法採「姑息政策」無效，1939 年德軍入侵波蘭引爆二戰，直至 1945 年軸心國投降，戰後成立聯合國（UN）。",
                  formula: "1914一戰 → 1919凡爾賽苛約 → 1929經濟大恐慌 → 德義日極權崛起 ＋ 英法姑息 → 1939二戰 → 1945聯合國",
                  svgCaption: "一戰至二戰爆發因果連鎖時間軸圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一戰至二戰爆發因果連鎖時間軸圖">
  <defs>
    <marker id="hist-h2-2-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#fef2f2" stroke="#fecaca" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#7f1d1d">20世紀上半葉：從一戰凡爾賽到二戰爆發</text>
  <rect x="20" y="46" width="128" height="70" rx="6" fill="#ffffff" stroke="#dc2626"/>
  <text x="84" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">1914–1918 一戰</text>
  <text x="84" y="84" text-anchor="middle" font-size="10.5" fill="#334155">塞拉耶佛事件</text>
  <text x="84" y="102" text-anchor="middle" font-size="10.5" fill="#334155">1917 俄革命・美參戰</text>

  <line x1="150" y1="81" x2="172" y2="81" stroke="#b91c1c" stroke-width="2" marker-end="url(#hist-h2-2-u3-arr1)"/>

  <rect x="176" y="46" width="128" height="70" rx="6" fill="#ffffff" stroke="#d97706"/>
  <text x="240" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">1919 凡爾賽體系</text>
  <text x="240" y="84" text-anchor="middle" font-size="10.5" fill="#334155">嚴懲德國巨額賠款</text>
  <text x="240" y="102" text-anchor="middle" font-size="10.5" fill="#334155">國聯缺乏武力制裁</text>

  <line x1="306" y1="81" x2="328" y2="81" stroke="#b91c1c" stroke-width="2" marker-end="url(#hist-h2-2-u3-arr1)"/>

  <rect x="332" y="46" width="128" height="70" rx="6" fill="#ffffff" stroke="#7c3aed"/>
  <text x="396" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6d28d9">1929 經濟大恐慌</text>
  <text x="396" y="84" text-anchor="middle" font-size="10.5" fill="#334155">全球失業貿易崩盤</text>
  <text x="396" y="102" text-anchor="middle" font-size="10.5" fill="#334155">美國行羅斯福新政</text>

  <path d="M396 118 L396 138 L84 138 L84 152" fill="none" stroke="#b91c1c" stroke-width="2" marker-end="url(#hist-h2-2-u3-arr1)"/>

  <g class="svg-anno">
    <rect x="20" y="156" width="196" height="82" rx="6" fill="#991b1b"/>
    <text x="118" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">極權主義與姑息失靈</text>
    <text x="118" y="198" text-anchor="middle" font-size="10.5" fill="#fecaca">1933 希特勒納粹上臺</text>
    <text x="118" y="216" text-anchor="middle" font-size="10.5" fill="#fecaca">1938 慕尼黑會議姑息妥協</text>

    <line x1="218" y1="197" x2="254" y2="197" stroke="#b91c1c" stroke-width="2" marker-end="url(#hist-h2-2-u3-arr1)"/>

    <rect x="258" y="156" width="202" height="82" rx="6" fill="#1e293b"/>
    <text x="359" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1939–1945 第二次世界大戰</text>
    <text x="359" y="198" text-anchor="middle" font-size="10.5" fill="#cbd5e1">德侵波蘭→歐亞非全球決戰</text>
    <text x="359" y="216" text-anchor="middle" font-size="10.5" fill="#93c5fd">1945 軸心國敗降・成立聯合國</text>
  </g>
</svg>`
                },
                {
                  heading: "美蘇冷戰兩極體系與軍事經濟對峙",
                  content:
                    "二戰後舊歐洲列強衰落，美國與蘇聯成為兩大超級強權，因意識形態（自由民主資本主義 vs 共產計畫經濟）與地緣利益陷入長達四十餘年的「冷戰」（1947–1991）。美國於 1947 年提出杜魯門主義（圍堵政策）與馬歇爾計畫（歐援），1949 年成立北大西洋公約組織（NATO）；蘇聯則於 1949 年設經互會、1955 年成立華沙公約組織（WTO）。雙方雖未在歐洲直接全面開火，卻在柏林封鎖、1962 年古巴飛彈危機以及韓戰、越戰等代理人戰爭中頻臨核戰邊緣。",
                  formula: "美國陣營（杜魯門主義＋馬歇爾計畫＋北約 NATO） ⇄ 蘇聯陣營（鐵幕衛星國＋經互會＋華約）＝ 核恐怖平衡",
                  svgCaption: "冷戰時期美蘇兩大陣營政治經濟軍事對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冷戰時期美蘇兩大陣營政治經濟軍事對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">冷戰兩極對峙（1947–1991）：鐵幕東西兩大陣營</text>
  <rect x="20" y="44" width="202" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="20" y="44" width="202" height="30" rx="8" fill="#1d4ed8"/>
  <text x="121" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">美國主導：西方民主陣營</text>
  <g class="svg-anno">
    <text x="32" y="94" font-size="11" fill="#1e3a8a">• 政治：1947 杜魯門主義圍堵</text>
    <text x="32" y="116" font-size="11" fill="#334155">• 經濟：馬歇爾計畫復興西歐</text>
    <text x="32" y="138" font-size="11" fill="#334155">• 軍事：1949 北大西洋公約</text>
    <text x="32" y="160" font-size="11" fill="#334155">• 體制：自由民主・市場經濟</text>
    <text x="32" y="182" font-size="10.5" font-weight="600" fill="#1d4ed8">西德・西歐・日韓澳紐</text>
  </g>
  <line x1="240" y1="44" x2="240" y2="192" stroke="#475569" stroke-width="3" stroke-dasharray="6,4"/>
  <text x="240" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a" transform="rotate(-90 240 122)">鐵幕／柏林圍牆</text>
  <rect x="258" y="44" width="202" height="148" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <rect x="258" y="44" width="202" height="30" rx="8" fill="#b91c1c"/>
  <text x="359" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">蘇聯主導：共產集團</text>
  <g class="svg-anno">
    <text x="270" y="94" font-size="11" fill="#7f1d1d">• 政治：共產黨情報局控制東歐</text>
    <text x="270" y="116" font-size="11" fill="#334155">• 經濟：1949 經濟互助委員會</text>
    <text x="270" y="138" font-size="11" fill="#334155">• 軍事：1955 華沙公約組織</text>
    <text x="270" y="160" font-size="11" fill="#334155">• 體制：一黨專政・計畫經濟</text>
    <text x="270" y="182" font-size="10.5" font-weight="600" fill="#b91c1c">東德・波蘭・匈牙利・古巴</text>
  </g>
  <rect x="20" y="204" width="440" height="38" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">冷戰高潮危機：1948柏林封鎖 ｜ 1961柏林圍牆 ｜ 1962古巴飛彈危機（核戰邊緣）</text>
</svg>`
                }
              ],
              quickCheck: "為何說 1919 年《凡爾賽和約》不是二十年的和平，反而被後世稱為「二十年的休戰」？"
            },
            standard: {
              focus: "分析二戰後亞非去殖民化與「第三世界」興起，以及 1991 年蘇聯解體、歐洲聯盟整合與當代全球化挑戰。",
              keyPoints: [
                {
                  heading: "戰後去殖民化浪潮與「第三世界」不結盟運動",
                  content:
                    "二戰重創英、法、荷等老牌殖民帝國，同時《大西洋憲章》與聯合國宣揚民族自決，引爆戰後亞非「去殖民化」浪潮：1947 年印度與巴基斯坦獨立（印巴分治遺留喀什米爾衝突）、1949 年印尼獨立、1960 年更有 17 個非洲國家同一年獨立（「非洲獨立年」）。面對美蘇拉攏，1955 年亞非 29 國召開「萬隆會議」，並於 1961 年成立「不結盟運動」，形成獨立於美蘇之外的「第三世界」政治力量。",
                  formula: "二戰削弱歐洲母國 ＋ 民族自決 → 亞非去殖民化（1947印巴・1960非洲年）→ 1955萬隆會議 → 第三世界不結盟",
                  svgCaption: "二戰後亞非去殖民化與第三世界興起歷程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二戰後亞非去殖民化與第三世界興起歷程圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">戰後亞非去殖民化與「第三世界」崛起</text>
  <rect x="20" y="44" width="136" height="106" rx="7" fill="#ffffff" stroke="#059669" stroke-width="1.4"/>
  <text x="88" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">亞洲獨立浪潮</text>
  <g class="svg-anno">
    <text x="88" y="86" text-anchor="middle" font-size="10.5" fill="#334155">1947 印巴分治獨立</text>
    <text x="88" y="106" text-anchor="middle" font-size="10.5" fill="#334155">1949 印尼脫離荷蘭</text>
    <text x="88" y="126" text-anchor="middle" font-size="10.5" fill="#334155">1954 法撤中南半島</text>
  </g>
  <rect x="172" y="44" width="136" height="106" rx="7" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
  <text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">非洲與中東獨立</text>
  <g class="svg-anno">
    <text x="240" y="86" text-anchor="middle" font-size="10.5" fill="#334155">1956 埃及收回運河</text>
    <text x="240" y="106" text-anchor="middle" font-size="10.5" fill="#334155">1960 非洲獨立年(17國)</text>
    <text x="240" y="126" text-anchor="middle" font-size="10.5" fill="#334155">1994 南非終結隔離</text>
  </g>
  <rect x="324" y="44" width="136" height="106" rx="7" fill="#047857"/>
  <text x="392" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">第三世界集結</text>
  <g class="svg-anno">
    <text x="392" y="86" text-anchor="middle" font-size="10.5" fill="#d1fae5">1955 萬隆會議</text>
    <text x="392" y="106" text-anchor="middle" font-size="10.5" fill="#d1fae5">1961 不結盟運動</text>
    <text x="392" y="126" text-anchor="middle" font-size="10.5" fill="#d1fae5">拒當美蘇附庸</text>
  </g>
  <rect x="20" y="168" width="440" height="72" rx="7" fill="#ffffff" stroke="#10b981"/>
  <text x="240" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">獨立後的結構挑戰</text>
  <g class="svg-anno">
    <text x="240" y="208" text-anchor="middle" font-size="10.5" fill="#334155">• 殖民遺留人為邊界 → 印巴宗教衝突、非洲族群內戰、中東以阿紛爭</text>
    <text x="240" y="228" text-anchor="middle" font-size="10.5" fill="#334155">• 經濟仍依賴初級原料出口，在國際貿易面臨不平等「南北差距」</text>
  </g>
</svg>`
                },
                {
                  heading: "蘇聯解體、歐洲聯盟整合與當代全球化張力",
                  content:
                    "1980 年代蘇聯因計畫經濟僵化、軍備競賽與阿富汗戰爭陷入危機，戈巴契夫推動「經濟重建」與「政治開放」卻引發東歐劇變（1989 柏林圍牆倒塌）與 1991 年蘇聯解體，冷戰落幕。歐洲方面，從 1951 年歐洲煤鋼共同體起步，經 1957 歐共體，於 1993 年《馬斯垂克條約》成立「歐洲聯盟（EU）」並發行歐元（1999），實現經濟與政治高度整合。1995 年世界貿易組織（WTO）成立加速全球化，但也衍生跨國貧富擴大、工作外移、2008 金融海嘯、英國脫歐（Brexit）與反全球化民粹浪潮。",
                  formula: "1989柏林圍牆倒塌 → 1991蘇聯解體（冷戰終結）｜1951煤鋼共同體→1993歐盟（EU）｜1995 WTO全球化 ⇄ 反全球化民粹",
                  svgCaption: "後冷戰時代歐盟整合、全球化與反全球化張力圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="後冷戰時代歐盟整合全球化與反全球化張力圖">
  <defs>
    <marker id="hist-h2-2-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">後冷戰世界：歐洲整合與全球化雙面刃</text>
  <rect x="20" y="42" width="440" height="72" rx="7" fill="#ffffff" stroke="#3b82f6"/>
  <text x="240" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">歐洲區域整合演進（化宿敵法德為和平夥伴）</text>
  <g class="svg-anno">
    <rect x="30" y="72" width="96" height="32" rx="4" fill="#dbeafe"/>
    <text x="78" y="92" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">1951 煤鋼共同體</text>
    <line x1="128" y1="88" x2="144" y2="88" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#hist-h2-2-u3-arr2)"/>
    <rect x="148" y="72" width="90" height="32" rx="4" fill="#dbeafe"/>
    <text x="193" y="92" text-anchor="middle" font-size="10" font-weight="600" fill="#1e40af">1957 歐洲共同體</text>
    <line x1="240" y1="88" x2="256" y2="88" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#hist-h2-2-u3-arr2)"/>
    <rect x="260" y="72" width="88" height="32" rx="4" fill="#1d4ed8"/>
    <text x="304" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">1993 歐盟 EU</text>
    <line x1="350" y1="88" x2="366" y2="88" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#hist-h2-2-u3-arr2)"/>
    <rect x="370" y="72" width="80" height="32" rx="4" fill="#fef3c7"/>
    <text x="410" y="92" text-anchor="middle" font-size="10" font-weight="600" fill="#92400e">1999 歐元問世</text>
  </g>
  <rect x="20" y="128" width="212" height="112" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="126" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">全球化紅利（1990s起）</text>
  <g class="svg-anno">
    <text x="32" y="170" font-size="10.5" fill="#334155">• 1995 WTO 降低關稅壁壘</text>
    <text x="32" y="190" font-size="10.5" fill="#334155">• 網際網路與跨國供應鏈成形</text>
    <text x="32" y="210" font-size="10.5" fill="#334155">• 帶動新興經濟體減貧成長</text>
    <text x="32" y="230" font-size="10.5" fill="#334155">• 資訊、文化與人才高度流動</text>
  </g>
  <rect x="248" y="128" width="212" height="112" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="354" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">反全球化與當代挑戰</text>
  <g class="svg-anno">
    <text x="260" y="170" font-size="10.5" fill="#334155">• 製造業外移與貧富差距擴大</text>
    <text x="260" y="190" font-size="10.5" fill="#334155">• 2008 金融海嘯與難民危機</text>
    <text x="260" y="210" font-size="10.5" fill="#334155">• 英國脫歐・保護主義・民粹</text>
    <text x="260" y="230" font-size="10.5" fill="#334155">• 氣候變遷與全球疫情考驗</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "歐洲整合從 1951 年『煤鋼共同體』起步，背後除了經濟考量外，最核心的政治與和平設計目的為何？"
            },
            advanced: {
              focus: "[超綱延伸] 評析法蘭西斯・福山「歷史終結論」與杭亭頓「文明衝突論」的後冷戰思辨，以及布列敦森林體系到新自由主義的全球經濟轉型。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 後冷戰思辨：「歷史終結論」 vs 「文明衝突論」",
                  content:
                    "[超綱延伸] 1991 年蘇聯解體後，美國學者福山（Francis Fukuyama）發表《歷史之終結與最後之人》，樂觀預言自由民主與市場資本主義已取得最終勝利；然而杭亭頓（Samuel Huntington）旋即提出《文明的衝突》，警告冷戰後全球衝突將不再是意識形態對立，而是西方、伊斯蘭、中華、東正教等不同文明斷層線的摩擦。2001 年 911 事件、俄烏戰爭與民粹回潮，使學界重新反思單一現代化敘事的侷限。",
                  formula: "1991冷戰終結 → 福山「歷史終結論」（自由民主單一終點） ⇄ 杭亭頓「文明衝突論」（文化認同斷層衝突）",
                  svgCaption: "後冷戰國際政治兩大典範：歷史終結論與文明衝突論對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="後冷戰國際政治兩大典範歷史終結論與文明衝突論對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#faf5ff" stroke="#e9d5ff" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#581c87">[超綱延伸] 後冷戰世界秩序爭論：福山 vs 杭亭頓</text>
  <rect x="20" y="44" width="212" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="20" y="44" width="212" height="30" rx="8" fill="#1d4ed8"/>
  <text x="126" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">福山：歷史終結論（1992）</text>
  <g class="svg-anno">
    <text x="32" y="94" font-size="10.5" font-weight="700" fill="#1e40af">• 時代背景：蘇聯解體・冷戰結束</text>
    <text x="32" y="116" font-size="10.5" fill="#334155">• 核心觀點：自由民主＋市場經濟</text>
    <text x="42" y="134" font-size="10.5" fill="#334155">是人類意識形態演化終極形態</text>
    <text x="32" y="156" font-size="10.5" fill="#334155">• 預測：全球趨同和平與民主化</text>
    <text x="32" y="178" font-size="10.5" font-weight="600" fill="#b91c1c">考驗：威權復辟與民主倒退</text>
  </g>
  <rect x="248" y="44" width="212" height="148" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <rect x="248" y="44" width="212" height="30" rx="8" fill="#b45309"/>
  <text x="354" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">杭亭頓：文明衝突論（1996）</text>
  <g class="svg-anno">
    <text x="260" y="94" font-size="10.5" font-weight="700" fill="#92400e">• 時代背景：南斯拉夫內戰・原教旨</text>
    <text x="260" y="116" font-size="10.5" fill="#334155">• 核心觀點：文化宗教認同取代</text>
    <text x="270" y="134" font-size="10.5" fill="#334155">冷戰意識形態成衝突主軸</text>
    <text x="260" y="156" font-size="10.5" fill="#334155">• 預測：文明斷層線爆發區域戰</text>
    <text x="260" y="178" font-size="10.5" font-weight="600" fill="#b45309">批評：過度簡化文明內部多元性</text>
  </g>
  <rect x="24" y="204" width="432" height="38" rx="6" fill="#ede9fe" stroke="#8b5cf6"/>
  <text x="240" y="227" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">21世紀現實：地緣大國競逐、供應鏈重組與跨國文化認同交織的「多極不確定時代」</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 從「布列敦森林體系」到新自由主義全球化",
                  content:
                    "[超綱延伸] 1944 年盟國建立「布列敦森林體系」，成立國際貨幣基金（IMF）與世界銀行，確立「美元與黃金掛鉤、各國貨幣與美元掛鉤」的穩定匯率機制，配合凱因斯福利國家政策，締造 1950–1960 年代西方經濟黃金時代。1971 年尼克森宣布美元與黃金脫鉤、1973 年石油危機引發停滯性通膨後，1980 年代美英雷根與柴契爾推行「新自由主義」（減稅、去管制、國企民營化、資本自由流動），推動全球金融化，卻也加劇 2008 年次貸金融海嘯與國內階級分化。",
                  formula: "1944布列敦森林（美元金本位＋凱因斯福利國）→ 1971脫鉤＋1973石油危機 → 1980s新自由主義（去管制・全球金融化）",
                  svgCaption: "二戰後全球經濟治理從凱因斯主義轉向新自由主義演變圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二戰後全球經濟治理從凱因斯主義轉向新自由主義演變圖">
  <defs>
    <marker id="hist-h2-2-u3-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 1 L10 5 L0 9 Z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f0fdfa" stroke="#99f6e4" stroke-width="1.2"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#115e59">[超綱延伸] 戰後全球經濟典範轉移（1944–2008+）</text>
  <rect x="20" y="48" width="132" height="122" rx="7" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="86" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">布列敦森林時期</text>
  <text x="86" y="84" text-anchor="middle" font-size="10" fill="#64748b">1944–1971</text>
  <g class="svg-anno">
    <text x="86" y="106" text-anchor="middle" font-size="10.5" fill="#334155">美元與黃金掛鉤</text>
    <text x="86" y="124" text-anchor="middle" font-size="10.5" fill="#334155">IMF・世界銀行</text>
    <text x="86" y="142" text-anchor="middle" font-size="10.5" fill="#334155">凱因斯福利國家</text>
    <text x="86" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="#0f766e">戰後黃金成長期</text>
  </g>
  <line x1="154" y1="109" x2="174" y2="109" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h2-2-u3-arr3)"/>
  <rect x="178" y="48" width="124" height="122" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">1970s 轉折危機</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#64748b">1971–1979</text>
  <g class="svg-anno">
    <text x="240" y="106" text-anchor="middle" font-size="10.5" fill="#334155">美元與黃金脫鉤</text>
    <text x="240" y="124" text-anchor="middle" font-size="10.5" fill="#334155">兩次石油危機</text>
    <text x="240" y="142" text-anchor="middle" font-size="10.5" fill="#334155">停滯性通貨膨脹</text>
    <text x="240" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="#b45309">凱因斯政策失靈</text>
  </g>
  <line x1="304" y1="109" x2="324" y2="109" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h2-2-u3-arr3)"/>
  <rect x="328" y="48" width="132" height="122" rx="7" fill="#1e3a8a"/>
  <text x="394" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">新自由主義時代</text>
  <text x="394" y="84" text-anchor="middle" font-size="10" fill="#bfdbfe">1980s–2008+</text>
  <g class="svg-anno">
    <text x="394" y="106" text-anchor="middle" font-size="10.5" fill="#e0f2fe">雷根・柴契爾改革</text>
    <text x="394" y="124" text-anchor="middle" font-size="10.5" fill="#e0f2fe">減稅・民營・去管制</text>
    <text x="394" y="142" text-anchor="middle" font-size="10.5" fill="#e0f2fe">資本跨國高速流動</text>
    <text x="394" y="160" text-anchor="middle" font-size="10" font-weight="600" fill="#fcd34d">2008海嘯引發反思</text>
  </g>
  <rect x="24" y="186" width="432" height="54" rx="6" fill="#ffffff" stroke="#14b8a6"/>
  <text x="240" y="207" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">當代歷史脈絡連結</text>
  <text x="240" y="226" text-anchor="middle" font-size="10.5" fill="#334155">2008 金融危機後，各國重新重視產業韌性、社會安全網與金融監理</text>
</svg>`
                }
              ],
              quickCheck: "1970 年代兩次石油危機引發的『停滯性通膨』如何促使歐美主流經濟政策從凱因斯主義轉向新自由主義？"
            }
          },
          confusions: [
            {
              title: "國際聯盟（一戰後）與聯合國（二戰後）制度對比",
              compareTable: {
                headers: ["比較項目", "國際聯盟（1920成立）", "聯合國（1945成立）"],
                rows: [
                  ["發起與參與", "美國威爾遜倡議，但美國國會拒加入；蘇聯長期被排除", "美蘇英中法皆為創始常任理事國，具全球普遍性"],
                  ["決議機制", "採「全體一致決」，決議極易遭單一國家癱瘓", "安理會五大常任理事國擁有否決權，餘採多數決"],
                  ["制裁手段", "缺乏常設武裝維持和平部隊，無法阻止日德義侵略", "設維和部隊與授權武力制裁機制（如韓戰出兵）"]
                ]
              },
              trapAlert: "陷阱提醒：國際聯盟雖由美國總統威爾遜於《十四點原則》提出，但美國參議院基於孤立主義最終「沒有加入」國際聯盟。"
            },
            {
              title: "冷戰三大關鍵經濟與軍事機構辨析（馬歇爾計畫、北約、華約）",
              compareTable: {
                headers: ["名稱（年份）", "所屬陣營與性質", "核心目標"],
                rows: [
                  ["馬歇爾計畫（1947）", "美國主導・經濟援助", "提供逾百億美元助西歐戰後經濟復興，防共產黨藉貧困掌權"],
                  ["北大西洋公約組織（1949）", "美歐主導・集體軍事防禦", "防範蘇聯軍事擴張，締約國遇襲視同全體受攻擊"],
                  ["華沙公約組織（1955）", "蘇聯主導・東歐軍事同盟", "回應西德加入北約，並作為蘇聯控制東歐衛星國工具（1991解散）"]
                ]
              },
              trapAlert: "陷阱提醒：馬歇爾計畫名義上曾邀請蘇聯與東歐參加，但蘇聯視為美國經濟滲透而拒絕，並另立「經濟互助委員會（經互會）」反制。"
            }
          ],
          questions: [
            {
              id: "hist-h2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "1919 年巴黎和會簽訂《凡爾賽和約》結束第一次世界大戰，但許多歷史學家指出此和約反而埋下了第二次世界大戰的種子。最主要的原因為何？",
              options: [
                { label: "A", text: "和約對德國施以苛刻的割地、裁軍與巨額賠款，激發德國強烈民族復仇情緒並助長納粹崛起" },
                { label: "B", text: "和約將德國全部領土無條件贈與蘇聯紅軍統治" },
                { label: "C", text: "和約免除德國所有戰爭責任並資助德國重建龐大空軍" },
                { label: "D", text: "和約強制美國必須永久駐軍歐洲並接管英法殖民地" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "《凡爾賽和約》第231條要求德國承擔全部戰爭罪責，並割讓領土、喪失所有殖民地、限制陸軍十萬人及背負天價賠款。",
                  "這使威瑪共和國長期背負屈辱與經濟重擔，1929年大恐慌爆發後，希特勒遂利用復仇民族主義迅速掌權。"
                ],
                conceptBasis: "《凡爾賽和約》的報復性條款未能建立持久和平，反而成為納粹動員的溫床。",
                optionAnalysis: {
                  A: "正確：嚴苛賠款與羞辱條款激化德國社會不滿，為納粹上臺提供土壤。",
                  B: "錯誤：蘇俄在巴黎和會被排除在外，並未獲得德國領土。",
                  C: "錯誤：和約反而要求德國承擔戰爭罪責並禁止其擁有空軍與潛艇。",
                  D: "錯誤：戰後美國迅速回歸孤立主義，連國際聯盟都未加入。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心觀念",
              stem: "1947 年美國國務卿馬歇爾提出「歐洲復興計畫」（馬歇爾計畫），向西歐提供逾百億美元的經濟與物資援助。美國推動這項計畫最核心的冷戰戰略目的為何？",
              options: [
                { label: "A", text: "要求西歐各國廢除資本主義並全面實施蘇聯式集體農莊" },
                { label: "B", text: "協助西歐迅速恢復經濟與民生穩定，防止共產主義藉戰後貧困在西歐擴張" },
                { label: "C", text: "強制西歐解散所有議會並併入美國成為聯邦新州" },
                { label: "D", text: "資助英法兩國發動新戰爭以重新奪回印度與印尼殖民地" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "二戰剛結束時西歐基礎設施毀損、經濟蕭條，法、義等國共產黨聲勢大漲。",
                  "美國認為「貧困是共產主義的溫床」，因此透過馬歇爾計畫提供金援振興西歐市場，同時穩固西方反共陣營並擴大美國出口。"
                ],
                conceptBasis: "馬歇爾計畫是美國冷戰初期「圍堵政策」的經濟支柱。",
                optionAnalysis: {
                  A: "錯誤：美國旨在防堵共產主義，絕非推廣集體農莊。",
                  B: "正確：藉經濟復興穩固西歐民主政體與反共防線，是馬歇爾計畫核心戰略。",
                  C: "錯誤：美國並未企圖將西歐併入美國領土。",
                  D: "錯誤：美國對戰後歐洲傳統殖民帝國多採勸退或不支持態度，重點在抗蘇。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "1938 年 9 月，英、法、德、義四國領袖召開慕尼黑會議，在未邀請捷克斯洛伐克代表的情況下，同意將捷克的蘇台德區割讓給納粹德國以換取「我們時代的和平」。這段歷史後來常被用來反思哪一種外交策略的失敗？",
              options: [
                { label: "A", text: "美蘇冷戰時期的核武相互保證毀滅策略" },
                { label: "B", text: "美國獨立初期的門羅主義孤立外交" },
                { label: "C", text: "英法面對極權侵略者步步退讓的「姑息政策（綏靖政策）」" },
                { label: "D", text: "戰後亞非新興國家的萬隆不結盟外交" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "1930年代英法因歷經一戰創傷與經濟大恐慌，不願輕啟戰端，對希特勒擴軍與併吞奧地利、蘇台德區一再妥協。",
                  "慕尼黑協定成為「姑息政策」的頂點，結果非但未換來和平，反而助長希特勒野心，隔年便併吞全捷克並入侵波蘭引爆二戰。"
                ],
                conceptBasis: "慕尼黑會議代表英法姑息政策的徹底破產。",
                optionAnalysis: {
                  A: "錯誤：相互保證毀滅為二戰後美蘇冷戰核威懾概念。",
                  B: "錯誤：門羅主義為1823年美國反對歐洲干預美洲的外交宣示。",
                  C: "正確：犧牲他國領土以安撫侵略者的姑息政策，反加速了二戰全面爆發。",
                  D: "錯誤：萬隆會議召開於1955年冷戰時期，與1938年歐洲局勢無關。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "關於二戰後「去殖民化」與「第三世界」興起的歷史發展，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "1947 年印度與巴基斯坦脫離英國獨立，卻因宗教分治埋下喀什米爾領土爭端" },
                { label: "B", text: "1955 年亞非 29 國於印尼召開萬隆會議，呼籲反殖民並推動不結盟和平共處" },
                { label: "C", text: "1960 年有高達 17 個非洲國家相繼宣告獨立，史稱「非洲獨立年」" },
                { label: "D", text: "「第三世界」國家因一律加入華沙公約組織，成為蘇聯在冷戰中的核心軍事附庸" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述。",
                  "「第三世界」與 1961 年成立的「不結盟運動」核心精神正是拒絕依附第一世界（美國陣營）或第二世界（蘇聯華約陣營），追求獨立自主的外交立場。"
                ],
                conceptBasis: "第三世界與不結盟運動旨在冷戰兩極夾縫中爭取自主與發展空間。",
                optionAnalysis: {
                  A: "不選（敘述正確）：印巴分治伴隨大規模宗教衝突與長期喀什米爾爭端。",
                  B: "不選（敘述正確）：萬隆會議是戰後亞非新興獨立國家首度自主集會的里程碑。",
                  C: "不選（敘述正確）：1960年非洲法屬與英屬殖民地湧現獨立潮，稱非洲獨立年。",
                  D: "正確（本敘述錯誤）：第三世界強調不結盟自主，並非加入華沙公約成為蘇聯附庸。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "當代歐洲史素養",
              stem: "二戰後西歐各國從 1951 年的「歐洲煤鋼共同體」起步，歷經歐洲共同體，最終於 1993 年成立「歐洲聯盟（EU）」並發行歐元。當初法、德等六國選擇從「煤、鋼」這兩項產業開始進行超國家整合，最深層的政治和平用意為何？",
              options: [
                { label: "A", text: "煤與鋼是製造現代軍火的關鍵戰略原料，將其納入共同體共管可從源頭消除法德再度開戰的可能" },
                { label: "B", text: "當時歐洲已經完全沒有煤炭與鋼鐵產出，藉此共同向非洲採購" },
                { label: "C", text: "為了配合蘇聯史達林的要求，在西歐建立統一的共產計畫經濟" },
                { label: "D", text: "企圖利用煤鋼組織發動第三次世界大戰以收復美洲殖民地" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "法德兩國在 1870 年普法戰爭、一戰與二戰三度兵戎相見，造成歐洲浩劫。",
                  "法國外長舒曼與莫內提出「舒曼計畫」，將法德邊境最敏感的煤鐵軍工基礎原料交由超國家機構共同管理，使兩國在物質上與利益上不可能再發動戰爭，奠定歐洲長期和平基石。"
                ],
                conceptBasis: "歐洲煤鋼共同體是以「經濟功能整合」達成「永久政治和平」的典範。",
                optionAnalysis: {
                  A: "正確：共管軍工核心原料煤與鋼，讓法德宿敵轉為命運共同體，杜絕歐陸大戰。",
                  B: "錯誤：德國魯爾區與法德邊境正是歐洲最重要煤鋼產區。",
                  C: "錯誤：西歐整合獲美國支持，與蘇聯計畫經濟體系立場相反。",
                  D: "錯誤：煤鋼共同體宗旨正是終結歐洲戰爭，而非發動戰爭。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "當代全球化素養",
              stem: "1995 年世界貿易組織（WTO）成立後，全球化進入高速擴張期；然而 2008 年全球金融海嘯以後，歐美多國卻相繼浮現「英國脫歐（Brexit）」、貿易保護主義與反全球化民粹政治。下列哪一組結構因素最能解釋這波反全球化反彈？",
              options: [
                { label: "A", text: "網際網路全面中斷導致跨國資訊與金融完全無法流通" },
                { label: "B", text: "跨國資本流動與製造業外移加劇歐美內部貧富差距、傳統工業區失業與文化認同焦慮" },
                { label: "C", text: "蘇聯在 2016 年重新建立華沙公約組織並強迫英國退出歐盟" },
                { label: "D", text: "歐美各國已全面消滅失業與貧窮，民眾不再需要國際貿易" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "全球化雖提升整體經濟效率與跨國企業利潤，但在已開發國家內部卻產生明顯的「贏家與輸家」。",
                  "製造業外移導致傳統藍領工薪停滯（如美國鐵鏽帶、英國工業城鎮），疊加 2008 金融海嘯與難民潮，催生反建制、反全球化與保護主義民粹浪潮。"
                ],
                conceptBasis: "全球化的紅利分配不均是 21 世紀反全球化與民粹興起的核心結構動因。",
                optionAnalysis: {
                  A: "錯誤：網際網路與數位資訊流動並未中斷，反而持續深化。",
                  B: "正確：產業空洞化、分配惡化與移民認同焦慮正是歐美反全球化民粹的溫床。",
                  C: "錯誤：蘇聯已於1991年解體，與英國脫歐公投無關。",
                  D: "錯誤：歐美內部貧富分化擴大才是反全球化的主因，非消滅貧窮。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 1991 年蘇聯解體後，美國學者福山提出「歷史終結論」，杭亭頓則提出「文明衝突論」，兩者成為解讀後冷戰世界的經典對照。下列哪一敘述最準確區分兩人的核心預測？",
              options: [
                { label: "A", text: "福山主張共產計畫經濟將統一全球；杭亭頓則主張未來不再有任何戰爭" },
                { label: "B", text: "兩人皆主張 21 世紀起所有主權國家將立即解散並合併為單一世界政府" },
                { label: "C", text: "福山預期自由民主與市場經濟將成為全球意識形態終點；杭亭頓則警告不同宗教文化文明斷層線將成為衝突主軸" },
                { label: "D", text: "福山聚焦於中世紀十字軍東征；杭亭頓則只研究 18 世紀英國工業革命" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "福山在冷戰剛結束的樂觀氛圍中，認為人類在法西斯與共產主義先後失敗後，自由民主體制已無意識形態對手。",
                  "杭亭頓則指出，冷戰意識形態退場後，深層的宗教、語言與文明認同將重新浮現，成為後冷戰地緣衝突的焦點。"
                ],
                conceptBasis: "福山「趨同樂觀論」與杭亭頓「文明斷層衝突論」構成後冷戰國際政治思辨雙軸。",
                optionAnalysis: {
                  A: "錯誤：福山主張的是自由民主與資本主義勝出，杭亭頓更未主張不再有戰爭。",
                  B: "錯誤：兩人皆未預測主權國家立即解散為單一世界政府。",
                  C: "正確：精準對照福山與杭亭頓對後冷戰世界走向的根本分歧。",
                  D: "錯誤：兩者皆是針對 1990 年代後冷戰當代國際格局提出的理論。"
                }
              }
            },
            {
              id: "hist-h2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗延伸",
              stem: "[超綱延伸] 二戰後歐美資本主義經濟治理經歷重大典範轉移：1944 至 1971 年以「布列敦森林體系」與凱因斯福利國家為主軸；1980 年代起則由美英雷根、柴契爾政府主導轉向「新自由主義」。促成此典範轉折的 1970 年代關鍵經濟危機為何？",
              options: [
                { label: "A", text: "1929 年紐約華爾街股災引發的通貨緊縮" },
                { label: "B", text: "1997 年亞洲金融風暴導致歐元崩盤" },
                { label: "C", text: "16 世紀美洲白銀湧入歐洲引發的價格革命" },
                { label: "D", text: "1971 年美元與黃金脫鉤及 1973 年石油危機引發「高通膨與高失業並存」的停滯性通膨" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "傳統凱因斯主義認為通膨與失業存在抵換關係，可藉擴大政府支出刺激就業。",
                  "但 1971 年布列敦森林金本位瓦解與 1973、1979 年兩次中東石油危機，使西方陷入經濟停滯與物價飛漲並存的「停滯性通膨」，凱因斯政策束手無策，遂促使 1980 年代雷根與柴契爾改採減稅、去管制、民營化的新自由主義。"
                ],
                conceptBasis: "1970年代停滯性通膨促成戰後西方經濟治理從凱因斯主義轉向新自由主義。",
                optionAnalysis: {
                  A: "錯誤：1929年大恐慌是促使凱因斯主義與羅斯福新政「興起」的原因，而非其退場原因。",
                  B: "錯誤：1997年亞洲金融風暴晚於1980年代雷根與柴契爾改革，且當時歐元尚未發行。",
                  C: "錯誤：16世紀價格革命年代相差四百年。",
                  D: "正確：美元脫鉤與石油危機引發停滯性通膨，直接開啟新自由主義浪潮。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
