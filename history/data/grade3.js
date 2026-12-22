/* 台灣高中歷史科 v2 — 高三選修歷史 I & II (window.HISTORY_DATA_G3)
 * 100% 原創講義、題庫、詳解與互動 SVG（符合 108 課綱選修歷史 I & II）
 */
window.HISTORY_DATA_G3 = {
  gradeId: "h3",
  gradeLabel: "高三選修歷史（專題與史學方法）",
  semesters: [
    {
      semesterId: "h3-1",
      semesterLabel: "三上",
      bookTitle: "選修歷史 I：族群、性別與國家的歷史",
      units: [
        {
          id: "h3-1-u1",
          gradeId: "h3",
          gradeLabel: "高三",
          semesterId: "h3-1",
          semesterLabel: "三上",
          bookLabel: "選修歷史I",
          track: "選修I",
          code: "Ch1",
          title: "性別史與家庭婚姻變遷",
          subtitle: "傳統父權禮教與嫁妝財產權、近代歐美女權與參政運動、臺灣婦運與民法親屬編修法",
          examTags: ["分科測驗", "性別史", "嫁妝財產權", "女性參政權", "民法親屬編修法"],
          summary:
            "從前近代東亞與歐洲父權體制下的婚姻、禮教與財產規範出發，檢視女性在制度縫隙中的經濟能動性（如宋代嫁妝與清代婦女財產處分）；進而分析近代歐美三波女性主義與參政權運動的推進，最後聚焦戰後臺灣婦女運動如何透過司法釋憲與多次民法親屬編修法，逐步落實婚姻平權與性別平等。",
          lessons: {
            basic: {
              focus: "掌握傳統父權禮教的核心規範、嫁妝在女性財產權中的角色，以及近代女性參政權的里程碑。",
              keyPoints: [
                {
                  heading: "傳統父權禮教與女性財產縫隙",
                  content:
                    "傳統東亞宗法社會以「男主外、女主內」與「三從四德」界定性別分工，明清時期更透過官府旌表「貞節牌坊」強化貞節觀念。然而女性並非毫無經濟地位：宋代法律承認「妝奩（嫁妝）」歸妻方所有，夫家不得任意侵奪；明清以降雖將嫁妝併入夫家共財傾向增強，但寡婦若守志立嗣，仍具相當程度的家產管理權。",
                  formula: "宗法父權禮教（三從四德／旌表貞節） ⇄ 制度縫隙（宋代嫁妝私產／寡婦掌財）",
                  svgCaption: "傳統中國女性地位的「禮教規範」與「財產實踐」雙軸比較",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="傳統父權禮教與女性財產權變遷圖">
  <defs>
    <marker id="hist-h3-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">傳統中國禮教規範與女性財產權演變</text>
  <rect x="24" y="48" width="204" height="156" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">禮教與宗法規範</text>
  <rect x="252" y="48" width="204" height="156" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">財產權與實踐縫隙</text>
  <line x1="228" y1="126" x2="250" y2="126" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-1-u1-b1-arr)"/>
  <g class="svg-anno">
    <text x="36" y="96" font-size="11" fill="#334155">• 漢代：《女誡》倡三從四德</text>
    <text x="36" y="120" font-size="11" fill="#334155">• 宋明理學：強化貞節倫理</text>
    <text x="36" y="144" font-size="11" fill="#334155">• 明清：官府旌表貞節牌坊</text>
    <text x="36" y="168" font-size="11" fill="#334155">• 繼承：以男性宗祧繼承為主</text>
    <text x="36" y="192" font-size="10.5" fill="#b91c1c">※ 禮教要求高度依附夫家</text>

    <text x="264" y="96" font-size="11" fill="#334155">• 宋代：厚嫁風氣，嫁妝歸妻</text>
    <text x="264" y="120" font-size="11" fill="#334155">• 宋代：女子可分部分奩產</text>
    <text x="264" y="144" font-size="11" fill="#334155">• 元明清：寡婦改嫁不得帶產</text>
    <text x="264" y="168" font-size="11" fill="#334155">• 實務：守節寡婦掌管家庭財產</text>
    <text x="264" y="192" font-size="10.5" fill="#1d4ed8">※ 規範與現實生活存在落差</text>
  </g>
  <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">性別史強調「制度條文」與「實際生活能動性」並重觀察</text>
</svg>`
                },
                {
                  heading: "近代歐美女權啟蒙與參政權突破",
                  content:
                    "法國大革命《人權宣言》未涵蓋女性公民權，激起奧蘭普・德古熱發表《女權宣言》（1791），英國吳爾史東克拉芙特亦著《女權辯護》（1792）倡議女子受教權。19世紀後期至20世紀初形成「第一波女性主義」，核心訴求為法律平等與投票權：紐西蘭於1893年率先賦予女性全國投票權，一次大戰因女性投入後方軍工與醫護動員，促成英（1918局部、1928全面）、美（1920憲法第19修正案）相繼通過女性參政權。",
                  formula: "啟蒙女權論述（1790s） → 工業化與一戰動員 → 紐（1893）／英（1918）／美（1920）參政權",
                  svgCaption: "近代全球女性參政權關鍵年份時間軸",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="近代女性參政權時間軸">
  <defs>
    <marker id="hist-h3-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">近代女性參政權突破時間軸（1791–1945）</text>
  <line x1="36" y1="132" x2="444" y2="132" stroke="#2563eb" stroke-width="2.6" marker-end="url(#hist-h3-1-u1-b2-arr)"/>
  <circle cx="66" cy="132" r="5" fill="#1d4ed8"/>
  <circle cx="152" cy="132" r="5" fill="#047857"/>
  <circle cx="240" cy="132" r="5" fill="#d97706"/>
  <circle cx="326" cy="132" r="5" fill="#7c3aed"/>
  <circle cx="408" cy="132" r="5" fill="#dc2626"/>
  <g class="svg-anno">
    <text x="66" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1791–1792</text>
    <text x="66" y="90" text-anchor="middle" font-size="10.5" fill="#334155">德古熱女權宣言</text>
    <text x="66" y="106" text-anchor="middle" font-size="10.5" fill="#334155">女權辯護出版</text>

    <text x="152" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1893</text>
    <text x="152" y="178" text-anchor="middle" font-size="10.5" fill="#334155">紐西蘭全球首創</text>
    <text x="152" y="194" text-anchor="middle" font-size="10.5" fill="#334155">女性全國投票權</text>

    <text x="240" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1918</text>
    <text x="240" y="90" text-anchor="middle" font-size="10.5" fill="#334155">英國30歲以上</text>
    <text x="240" y="106" text-anchor="middle" font-size="10.5" fill="#334155">女性獲投票權</text>

    <text x="326" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1920</text>
    <text x="326" y="178" text-anchor="middle" font-size="10.5" fill="#334155">美國憲法第19</text>
    <text x="326" y="194" text-anchor="middle" font-size="10.5" fill="#334155">修正案生效</text>

    <text x="408" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1944–1945</text>
    <text x="408" y="90" text-anchor="middle" font-size="10.5" fill="#334155">法國、日本戰後</text>
    <text x="408" y="106" text-anchor="middle" font-size="10.5" fill="#334155">確立女性普選權</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">兩次世界大戰的後方動員，大幅加速歐美與東亞女性取得參政權</text>
</svg>`
                }
              ],
              quickCheck: "紐西蘭於 1893 年成為全球第一個賦予女性全國性投票權的自治領；一次大戰後方動員則促成英美相繼修法。"
            },
            standard: {
              focus: "比較歐美三波女性主義訴求演進，並掌握臺灣婦運與民法親屬編修法的關鍵里程碑。",
              keyPoints: [
                {
                  heading: "歐美三波女性主義訴求演進",
                  content:
                    "第一波（19世紀末至20世紀初）聚焦投票權、財產權與高等教育機會。第二波（1960–1980年代）以西蒙・波娃《第二性》（「女人不是天生的，而是被塑造的」）與貝蒂・傅瑞丹《女性的奧秘》為思想先聲，提出「個人即政治」，爭取同工同酬、身體自主與反對家庭性別分工。第三波（1990年代起）反思白人中產階級視角，強調種族、階級與性傾向交織性（Intersectionality）的多元解放。",
                  formula: "第一波（公民投票權） → 第二波（個人即政治／同工同酬） → 第三波（多元交織性）",
                  svgCaption: "歐美三波女性主義核心議題與代表思想對照",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="歐美三波女性主義演進圖">
  <defs>
    <linearGradient id="hist-h3-1-u1-s1-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="50%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">歐美三波女性主義核心訴求演進</text>
  <rect x="28" y="42" width="424" height="8" rx="4" fill="url(#hist-h3-1-u1-s1-grad)"/>
  <g class="svg-anno">
    <rect x="24" y="62" width="136" height="154" rx="8" fill="#eff6ff" stroke="#60a5fa"/>
    <text x="92" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">第一波（19C末）</text>
    <text x="92" y="108" text-anchor="middle" font-size="10.5" fill="#334155">• 爭取女性投票權</text>
    <text x="92" y="130" text-anchor="middle" font-size="10.5" fill="#334155">• 法律與財產平等</text>
    <text x="92" y="152" text-anchor="middle" font-size="10.5" fill="#334155">• 女子高等教育權</text>
    <text x="92" y="184" text-anchor="middle" font-size="10" fill="#1d4ed8">關鍵：公領域法權</text>

    <rect x="172" y="62" width="136" height="154" rx="8" fill="#f5f3ff" stroke="#a78bfa"/>
    <text x="240" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">第二波（1960s）</text>
    <text x="240" y="108" text-anchor="middle" font-size="10.5" fill="#334155">• 口號：個人即政治</text>
    <text x="240" y="130" text-anchor="middle" font-size="10.5" fill="#334155">• 同工同酬與職場權</text>
    <text x="240" y="152" text-anchor="middle" font-size="10.5" fill="#334155">• 生育與身體自主</text>
    <text x="240" y="184" text-anchor="middle" font-size="10" fill="#6d28d9">代表：波娃《第二性》</text>

    <rect x="320" y="62" width="136" height="154" rx="8" fill="#fdf2f8" stroke="#f472b6"/>
    <text x="388" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">第三波（1990s起）</text>
    <text x="388" y="108" text-anchor="middle" font-size="10.5" fill="#334155">• 反思白人中產視角</text>
    <text x="388" y="130" text-anchor="middle" font-size="10.5" fill="#334155">• 種族階級交織性</text>
    <text x="388" y="152" text-anchor="middle" font-size="10.5" fill="#334155">• 多元性別與酷兒</text>
    <text x="388" y="184" text-anchor="middle" font-size="10" fill="#be185d">關鍵：差異與多元</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">從「形式法律平權」深化至「私領域結構批判」與「多元身分交織」</text>
</svg>`
                },
                {
                  heading: "臺灣婦女運動與民法親屬編修法歷程",
                  content:
                    "1970年代呂秀蓮提倡「新女性主義」，1982年李元貞創辦《婦女新知》雜誌並在解嚴後推動多波修法。1994年大法官釋字第365號宣告《民法》第1089條「父權優先條款」違憲，開啟民法親屬編大修：1996年改採子女最佳利益原則；1998年廢除妻以夫之住所為住所；2002年改制法定夫妻財產制（各自保有所有權與管理權，離婚得請求剩餘財產差額分配）；2007年子女姓氏改由父母書面約定，2019年更成為亞洲首個同婚法制化國家。",
                  formula: "釋字365號（1994父權優先違憲） → 1996–2007民法親屬編修法 → 2019同婚專法",
                  svgCaption: "臺灣民法親屬編平權修法與重要里程碑",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="臺灣民法親屬編修法歷程圖">
  <defs>
    <marker id="hist-h3-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">戰後臺灣性別平權與民法親屬編修法歷程</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="96" height="72" rx="7" fill="#ecfeff" stroke="#06b6d4"/>
    <text x="72" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0e7490">1970s–1982</text>
    <text x="72" y="88" text-anchor="middle" font-size="10.5" fill="#334155">新女性主義</text>
    <text x="72" y="106" text-anchor="middle" font-size="10.5" fill="#334155">婦女新知創刊</text>

    <line x1="120" y1="84" x2="142" y2="84" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h3-1-u1-s2-arr)"/>

    <rect x="144" y="48" width="144" height="72" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="216" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1994 釋字第365號</text>
    <text x="216" y="88" text-anchor="middle" font-size="10.5" fill="#334155">民法1089條父權優先</text>
    <text x="216" y="106" text-anchor="middle" font-size="10.5" fill="#b45309">宣告違憲（關鍵轉折）</text>

    <line x1="288" y1="84" x2="310" y2="84" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h3-1-u1-s2-arr)"/>

    <rect x="312" y="48" width="144" height="72" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="384" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1996–2002 大修法</text>
    <text x="384" y="88" text-anchor="middle" font-size="10.5" fill="#334155">監護權改子女最佳利益</text>
    <text x="384" y="106" text-anchor="middle" font-size="10.5" fill="#334155">夫妻住所協議與財產自主</text>

    <rect x="44" y="144" width="184" height="72" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="136" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">2007 姓氏與結婚登記制</text>
    <text x="136" y="184" text-anchor="middle" font-size="10.5" fill="#334155">子女姓氏父母書面約定</text>
    <text x="136" y="202" text-anchor="middle" font-size="10.5" fill="#334155">儀式婚改採登記婚制</text>

    <line x1="228" y1="180" x2="250" y2="180" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h3-1-u1-s2-arr)"/>

    <rect x="252" y="144" width="184" height="72" rx="7" fill="#fdf2f8" stroke="#ec4899"/>
    <text x="344" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">2017–2019 婚姻平權</text>
    <text x="344" y="184" text-anchor="middle" font-size="10.5" fill="#334155">釋字748號保障同性婚姻</text>
    <text x="344" y="202" text-anchor="middle" font-size="10.5" fill="#334155">亞洲首個同婚法制化</text>
  </g>
  <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">民間婦運倡議、憲法解釋與立法修訂三力協力推進性別平權</text>
</svg>`
                }
              ],
              quickCheck: "1994 年大法官釋字第 365 號宣告《民法》「父權優先條款」違憲，帶動 1996 至 2007 年民法親屬編全面平權化。"
            },
            advanced: {
              focus: "剖析日治時期臺灣家庭法制改革的雙面性，並引入史學理論「社會性別（Gender）」作為分析範疇。",
              keyPoints: [
                {
                  heading: "日治臺灣婚姻法制現代化與殖民限制",
                  content:
                    "日治初期總督府透過「舊慣調查」尊重漢人習慣，但 1923 年起逐步以日本民法原則介入臺灣親屬繼承：如承認女性具離婚請求權、逐步禁止買賣人口與「媳婦仔（童養媳）」虐待、並推動廢止纏足（天然足會）。然而日本《明治民法》本身仍具濃厚「家父長制（戶主權）」，故殖民現代化雖削弱部分傳統宗族束縛，卻也將臺灣家庭納編進帝國戶籍與家父長治理體制中。",
                  formula: "日治舊慣調查 → 廢纏足／禁蓄婢／女性離婚權 ⇄ 日本明治民法家父長戶主制",
                  svgCaption: "日治時期臺灣家庭與女性法制變遷的雙面結構",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="日治臺灣家庭法制雙面性圖">
  <defs>
    <marker id="hist-h3-1-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">日治臺灣性別與家庭法制改革的雙面性</text>
  <rect x="165" y="42" width="150" height="34" rx="6" fill="#1e293b"/>
  <text x="240" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">殖民現代性與法制介入</text>
  <line x1="190" y1="76" x2="128" y2="104" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-1-u1-a1-arr)"/>
  <line x1="290" y1="76" x2="352" y2="104" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-1-u1-a1-arr)"/>
  <g class="svg-anno">
    <rect x="24" y="108" width="204" height="114" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="126" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">解放與現代化面向</text>
    <text x="36" y="150" font-size="10.5" fill="#334155">• 放足運動解放女性身體</text>
    <text x="36" y="170" font-size="10.5" fill="#334155">• 司法承認女性訴請離婚權</text>
    <text x="36" y="190" font-size="10.5" fill="#334155">• 女子公學校與產婆等新職業</text>
    <text x="36" y="210" font-size="10.5" fill="#334155">• 逐步限制蓄婢與買賣婚姻</text>

    <rect x="252" y="108" width="204" height="114" rx="8" fill="#fff7ed" stroke="#f97316"/>
    <text x="354" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">殖民控制與父權延續</text>
    <text x="264" y="150" font-size="10.5" fill="#334155">• 導入日本「家制度」戶主權</text>
    <text x="264" y="170" font-size="10.5" fill="#334155">• 女子教育以「良妻賢母」為旨</text>
    <text x="264" y="190" font-size="10.5" fill="#334155">• 參政權排除女性與多數臺人</text>
    <text x="264" y="210" font-size="10.5" fill="#334155">• 戰爭期動員婦女參與後勤</text>
  </g>
  <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">殖民法制並非單純解放，而是現代化與父權帝國治理並存</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 瓊安・史考特與「作為歷史分析範疇的性別」",
                  content:
                    "美國歷史學家瓊安・史考特（Joan W. Scott）於 1986 年發表經典論文〈性別：一個有用的歷史分析範疇〉，指出性別史不應只停留在「補寫女性生平（婦女史）」，而應將「社會性別（Gender）」視為建構權力關係的核心語言。舉凡國家徵兵、殖民統治、福利制度或戰爭宣傳，常借用「陽剛／陰柔」的性別隱喻來正當化統治秩序；透過性別視角，能重寫政治史與軍事史的權力邏輯。",
                  formula: "婦女史（補寫女性經驗） ⊂ 性別史（Joan Scott：Gender 作為權力關係分析範疇）",
                  svgCaption: "[超綱延伸] 從「婦女史」走向「性別史」的史學方法論轉向",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="婦女史與性別史分析架構圖">
  <defs>
    <marker id="hist-h3-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] Joan Scott：社會性別作為歷史分析範疇</text>
  <g class="svg-anno">
    <rect x="24" y="54" width="176" height="148" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="112" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">早期婦女史</text>
    <text x="36" y="102" font-size="10.5" fill="#475569">• 目標：發掘被遺忘的女性</text>
    <text x="36" y="126" font-size="10.5" fill="#475569">• 做法：補寫女政治家與</text>
    <text x="36" y="144" font-size="10.5" fill="#475569">  日常家庭生活史料</text>
    <text x="36" y="170" font-size="10.5" fill="#64748b">• 侷限：易被視為主流史</text>
    <text x="36" y="188" font-size="10.5" fill="#64748b">  學外的附屬章節</text>

    <line x1="200" y1="128" x2="232" y2="128" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#hist-h3-1-u1-a2-arr)"/>

    <rect x="236" y="54" width="220" height="148" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="346" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">性別史（Gender History）</text>
    <text x="248" y="102" font-size="10.5" fill="#334155">• 區分生理性別（Sex）與</text>
    <text x="248" y="120" font-size="10.5" fill="#334155">  社會建構性別（Gender）</text>
    <text x="248" y="144" font-size="10.5" fill="#334155">• 解析陽剛／陰柔如何建構</text>
    <text x="248" y="162" font-size="10.5" fill="#334155">  國家、戰爭與殖民權力</text>
    <text x="248" y="186" font-size="10.5" fill="#6d28d9">• 目標：改寫整體歷史敘事</text>
  </g>
  <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">性別不只是「女性議題」，而是理解一切社會權力運作的鑰匙</text>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 瓊安・史考特主張將社會性別（Gender）視為分析權力關係的核心範疇，而非僅補寫女性傳記。"
            }
          },
          confusions: [
            {
              title: "宋代 vs 明清婦女嫁妝與貞節觀差異",
              compareTable: {
                headers: ["比較項目", "宋代", "明清時期"],
                rows: [
                  ["嫁妝（妝奩）歸屬", "法律明文保障歸妻方私產，再嫁可攜出", "法律趨向併入夫家共財，寡婦改嫁不得帶走原夫家與部分奩產"],
                  ["寡婦再嫁態度", "士大夫雖倡守節，民間與法律仍普遍容許再嫁", "官府大力旌表貞節牌坊，強化守節與烈女榮譽"],
                  ["財產管理實務", "女子分產與奩產訴訟頻繁", "守節立嗣之寡婦在實務上常掌管夫家財產與分家大權"]
                ]
              },
              trapAlert: "切勿以為「傳統中國三千年女性毫無財產權」或「宋代就已全面禁止再嫁」；宋代女性嫁妝權反而是傳統時期相對寬鬆的高峰。"
            },
            {
              title: "第一波 vs 第二波女性主義核心訴求辨析",
              compareTable: {
                headers: ["比較項目", "第一波（19世紀末–20世紀初）", "第二波（1960–1980年代）"],
                rows: [
                  ["核心訴求", "投票權、財產權、受教權（公領域法權）", "同工同酬、家務分工、身體與生育自主（私領域結構）"],
                  ["代表口號／著作", "參政權運動（Suffragettes）", "「個人即政治」、波娃《第二性》、傅瑞丹《女性的奧秘》"],
                  ["歷史推力", "工業化與一次大戰女性投入軍工動員", "戰後嬰兒潮家庭主婦困境與民權運動浪潮"]
                ]
              },
              trapAlert: "若題幹出現「個人即政治」、「挑戰家務分工」或「批判家庭主婦角色」，屬第二波女性主義，不可誤選第一波參政權運動。"
            }
          ],
          questions: [
            {
              id: "hist-h3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "19世紀末至20世紀初，全球第一個透過正式立法賦予女性「全國性國會投票權」的政治實體為何？",
              options: [
                { label: "A", text: "紐西蘭" },
                { label: "B", text: "法國" },
                { label: "C", text: "英國" },
                { label: "D", text: "美國" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1893年紐西蘭自治領通過《選舉法》，成為全球第一個賦予女性全國性投票權的政體。",
                  "英國於1918年局部開放、美國於1920年憲法第19修正案通過、法國則遲至1944年才確立女性投票權。"
                ],
                conceptBasis: "近代全球女性參政權運動之關鍵年份與先驅國家。",
                optionAnalysis: {
                  A: "正確：紐西蘭在1893年率先賦予女性全國性投票權。",
                  B: "錯誤：法國雖有大革命女權宣言，但女性遲至1944年才獲投票權。",
                  C: "錯誤：英國於1918年才局部賦予30歲以上女性投票權，晚於紐西蘭。",
                  D: "錯誤：美國於1920年才通過憲法第19修正案賦予全國女性投票權。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "法國大革命期間，因不滿《人權宣言》將女性排除在公民權利之外，而於1791年發表《女權與女公民權宣言》的法國女性思想家是誰？",
              options: [
                { label: "A", text: "西蒙・波娃" },
                { label: "B", text: "奧蘭普・德古熱" },
                { label: "C", text: "貝蒂・傅瑞丹" },
                { label: "D", text: "瓊安・史考特" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1789年法國《人權宣言》實際上僅保障男性公民權。",
                  "1791年奧蘭普・德古熱（Olympe de Gouges）起草《女權與女公民權宣言》，主張女性生而自由且在權利上與男性平等。"
                ],
                conceptBasis: "法國大革命時期的啟蒙女權論述。",
                optionAnalysis: {
                  A: "錯誤：西蒙・波娃為20世紀法國存在主義哲學家，著《第二性》。",
                  B: "正確：奧蘭普・德古熱於1791年發表《女權宣言》，後於恐怖統治期遇害。",
                  C: "錯誤：貝蒂・傅瑞丹為1960年代美國第二波女性主義代表，著《女性的奧秘》。",
                  D: "錯誤：瓊安・史考特為當代美國性別史學家。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀",
              stem: "某部南宋判牘集記載：一名寡婦因夫家企圖私吞其出嫁時帶來的田產「妝奩」，向官府提起訴訟；地方官審理後援引律例，裁定該批田產乃「妻家隨嫁之物」，夫家親屬不得染指。此判決最能反映宋代何種歷史現象？",
              options: [
                { label: "A", text: "宋代已全面廢除男性宗祧繼承，改採男女平分家產制" },
                { label: "B", text: "宋代理學已完全掌控司法，禁止寡婦向官府興訟" },
                { label: "C", text: "宋代法律承認女性對嫁妝具相當獨立的財產權利" },
                { label: "D", text: "宋代朝廷為鼓勵寡婦守節，規定所有田產均須充公" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹呈現宋代地方官裁定「隨嫁妝奩」歸妻方所有，夫家不得侵奪。",
                  "這反映宋代法律在父權體制下，仍保障女性對嫁妝（奩產）的個人財產權。"
                ],
                conceptBasis: "宋代婦女嫁妝財產權與司法實務。",
                optionAnalysis: {
                  A: "錯誤：宋代仍以男性諸子均分為繼承主體，並未實行男女完全平分。",
                  B: "錯誤：題幹恰顯示寡婦可向官府訴訟並獲得勝訴保障。",
                  C: "正確：宋代厚嫁風氣盛行，律法與判例普遍保障女性對嫁妝的所有與處分權。",
                  D: "錯誤：官府並未將田產充公，而是判歸寡婦本人所有。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣法制史",
              stem: "1994年司法院大法官作成釋字第365號解釋，宣告《民法》第1089條「父母對未成年子女權利行使意思不一致時，由父行使之」違憲。該號解釋對戰後臺灣家庭法制帶來何種關鍵影響？",
              options: [
                { label: "A", text: "促使立法院立即廢除所有婚姻登記規定，改回傳統儀式婚" },
                { label: "B", text: "促成婦女取得中華民國首次縣市議員選舉投票權" },
                { label: "C", text: "確立夫妻財產必須全數歸夫名下統一管理之原則" },
                { label: "D", text: "推翻民法「父權優先條款」，啟動1996至2007年一連串親屬編平權修法" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "釋字第365號是臺灣性別平權史的里程碑，宣告「父權優先條款」違反憲法第7條性別平等原則。",
                  "此解釋迫使立法院限期修法，進而帶動監護權改採「子女最佳利益」、夫妻住所協議、法定財產制改革與子女姓氏約定等一系列平權修法。"
                ],
                conceptBasis: "臺灣婦女運動、釋字第365號與民法親屬編修法歷程。",
                optionAnalysis: {
                  A: "錯誤：臺灣是在2007年修法（2008年施行）由儀式婚改採登記婚，與此相反。",
                  B: "錯誤：臺灣女性早在1946年戰後初期地方選舉即已具投票權。",
                  C: "錯誤：修法方向是廢除夫對聯合財產的單方管理權，改採各自保有所有權與管理權。",
                  D: "正確：釋字第365號打破父權優先，啟動後續十餘年民法親屬編全面平權修法。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "觀念辨析",
              stem: "關於20世紀歐美女性主義發展的敘述，下列何者「錯誤」？",
              options: [
                { label: "A", text: "第一波女性主義以爭取投票權與法律地位平等為核心目標" },
                { label: "B", text: "第二波女性主義提出「個人即政治」，將家務分工與身體自主納入公共議題" },
                { label: "C", text: "西蒙・波娃在《第二性》中主張女性特質純粹由先天生理基因決定，無法改變" },
                { label: "D", text: "第三波女性主義重視種族、階級與性傾向交織的多元壓迫經驗" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤者。",
                  "西蒙・波娃在《第二性》（1949）的名言是「女人不是天生的，而是被塑造出來的」，強調性別角色是社會文化建構，而非先天生理決定。"
                ],
                conceptBasis: "歐美三波女性主義思想核心與西蒙・波娃《第二性》。",
                optionAnalysis: {
                  A: "不選（敘述正確）：第一波聚焦投票權與公領域法權平等。",
                  B: "不選（敘述正確）：第二波將私領域家務與身體自主政治化。",
                  C: "正確（本敘述錯誤）：波娃恰恰反對生理決定論，主張女性氣質是社會文化塑造的結果。",
                  D: "不選（敘述正確）：第三波反思單一白人中產視角，強調交織性與多元認同。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "戰爭與性別",
              stem: "一次世界大戰期間，英、德、美等參戰國的女性大量進入兵工廠、交通運輸與醫療護理部門工作。這段歷史對戰後歐美性別結構產生的最直接影響為何？",
              options: [
                { label: "A", text: "直接促使英國與美國在戰後不久相繼通過女性參政權法案" },
                { label: "B", text: "戰後各國立即全面實施同工同酬，徹底消除性別薪資落差" },
                { label: "C", text: "歐洲各國從此將女性全面納入前線義務徵兵體制" },
                { label: "D", text: "導致所有已婚女性永久退出家庭，歐洲核心家庭徹底解體" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "一戰總體戰動員使女性證明其對國家存亡的公共貢獻，瓦解「女性無力參與公共事務」的傳統藉口。",
                  "戰後英國於1918年局部開放女性投票權、美國於1920年通過憲法第19修正案。"
                ],
                conceptBasis: "一次大戰後方動員與歐美女性參政權突破的因果關係。",
                optionAnalysis: {
                  A: "正確：一戰女性的戰時貢獻成為推動英美戰後通過女性投票權的關鍵催化劑。",
                  B: "錯誤：戰後多數女性仍被迫讓出高薪工廠職位給返鄉男性，同工同酬遲至數十年後才逐步立法。",
                  C: "錯誤：歐美並未因一戰而對女性實施前線義務徵兵。",
                  D: "錯誤：戰後反而出現鼓勵女性回歸家庭的浪潮，核心家庭並未解體。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科探究",
              stem: "研究者檢視日治時期臺北地方法院的民事判決書，發現1920年代後期臺灣女性以「夫之虐待」或「重婚」為由主動訴請離婚並獲准的案例顯著增加。對此現象的歷史詮釋，何者最為周延？",
              options: [
                { label: "A", text: "顯示總督府已徹底廢除家父長制，使臺灣女性享有完全的政治與家庭平權" },
                { label: "B", text: "反映近代司法體制引入提供女性新的救濟管道，但仍須置於殖民戶主制與良妻賢母教育脈絡下綜合評估" },
                { label: "C", text: "證明傳統漢人社會在清代原本完全不存在任何形式的離婚或和離制度" },
                { label: "D", text: "說明日治時期臺灣已全面實施與戰後1996年相同的子女最佳利益監護原則" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "日治時期近代法院體制與日本民法原則引入，確實讓女性獲得比傳統宗族調解更具強制力的司法離婚管道。",
                  "然而日本明治民法仍採戶主權與家制度，且殖民當局推動良妻賢母教育並排除女性參政權，故須同時看見「法制現代化」與「父權／殖民限制」的雙面性。"
                ],
                conceptBasis: "日治臺灣殖民現代性與家庭法制改革的雙面評估。",
                optionAnalysis: {
                  A: "錯誤：日治時期導入日本家制度仍具家父長權威，且女性並無平等參政權。",
                  B: "正確：兼顧近代司法賦權與殖民家父長結構的雙重面向，最符合歷史實證。",
                  C: "錯誤：傳統漢人社會雖以休妻為主，仍存在「和離」與特定「義絕」規範。",
                  D: "錯誤：子女最佳利益監護原則是1996年臺灣民法修法才確立的現代標準。"
                }
              }
            },
            {
              id: "hist-h3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 歷史學者瓊安・史考特（Joan W. Scott）主張將「社會性別（Gender）」作為核心歷史分析範疇。若依其方法論重新研究「19世紀歐洲帝國主義殖民擴張」，下列哪一項研究提問最符合史考特的取徑？",
              options: [
                { label: "A", text: "單純統計19世紀隨夫移居印度的英國貴族女性總人數" },
                { label: "B", text: "僅整理殖民地女性服飾剪裁與歐洲時尚潮流的演變年表" },
                { label: "C", text: "專注比較殖民母國與被殖民地男女平均身高的生理遺傳差異" },
                { label: "D", text: "分析帝國論述如何將殖民母國塑造成「陽剛理性」、將被殖民民族描繪為「陰柔依附」，藉以正當化統治權力" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "瓊安・史考特強調 Gender 不只是研究女性生平，而是分析「性別化的語言與符號」如何建構並正當化政治與社會權力關係。",
                  "檢視帝國如何運用陽剛／陰柔的性別隱喻來合理化殖民統治，正是最典型的性別史權力分析。"
                ],
                conceptBasis: "[超綱延伸] Joan Scott「作為歷史分析範疇的性別」方法論。",
                optionAnalysis: {
                  A: "錯誤：純粹人口統計尚未進入性別符號建構權力關係的分析層次。",
                  B: "錯誤：僅整理服飾年表屬器物或生活史描述，未觸及權力邏輯。",
                  C: "錯誤：生理身高屬生物體質（Sex/體質人類學）而非社會性別（Gender）權力建構。",
                  D: "正確：精準運用「陽剛／陰柔」性別修辭解構帝國殖民統治的正當性機制。"
                }
              }
            }
          ]
        },
        {
          id: "h3-1-u2",
          gradeId: "h3",
          gradeLabel: "高三",
          semesterId: "h3-1",
          semesterLabel: "三上",
          bookLabel: "選修歷史I",
          track: "選修I",
          code: "Ch2",
          title: "戰爭、和平與近代國家認同建構",
          subtitle: "民族主義興起與想像的共同體、總體戰動員、國際組織與戰後人權轉型正義",
          examTags: ["分科測驗", "民族主義", "總體戰", "聯合國", "轉型正義"],
          summary:
            "探討近代民族國家的興起如何透過印刷資本主義、義務教育與徵兵制形塑共同體認同；進而分析兩次世界大戰「總體戰」如何打破前線與後方的界線、擴張國家統制力；最後檢視國際聯盟至聯合國的集體安全演變，以及紐倫堡審判以降的人權法制與戰後轉型正義實踐。",
          lessons: {
            basic: {
              focus: "認識民族主義的兩種類型（公民型 vs 族群文化型）、總體戰特徵，以及國際聯盟與聯合國的差異。",
              keyPoints: [
                {
                  heading: "近代民族主義與國家認同塑造",
                  content:
                    "18世紀末法國大革命宣告「主權在民」，將效忠對象從君主轉向「全體國民（Nation）」，開啟近代民族主義。19世紀歐洲呈現兩種典型路徑：西歐（如法、美）偏向以憲政與公民契約為核心的「公民民族主義」；中東歐（如德意志、義大利統一運動）則側重共同語言、血緣與歷史文化的「族群文化民族主義」。國家透過國旗國歌、國民小學、標準國語與普遍徵兵制，將地方居民轉化為國家公民。",
                  formula: "王朝忠誠 → 法國大革命主權在民 → 教育＋徵兵＋媒體 → 近代民族國家認同",
                  svgCaption: "公民民族主義與族群文化民族主義比較",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="兩種民族主義類型比較圖">
  <defs>
    <marker id="hist-h3-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">近代民族主義兩大類型與建構工具</text>
  <g class="svg-anno">
    <rect x="24" y="46" width="206" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">公民民族主義（Civic）</text>
    <text x="36" y="92" font-size="10.5" fill="#334155">• 基礎：憲法、公民契約與法治</text>
    <text x="36" y="114" font-size="10.5" fill="#334155">• 成員：認同政治價值即可加入</text>
    <text x="36" y="136" font-size="10.5" fill="#334155">• 典型：法國大革命、美國建國</text>
    <text x="36" y="156" font-size="10" fill="#1d4ed8">※ 強調「先有國家，後塑國族」</text>

    <rect x="250" y="46" width="206" height="122" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">族群文化民族主義（Ethnic）</text>
    <text x="262" y="92" font-size="10.5" fill="#334155">• 基礎：共同語言、血緣、歷史</text>
    <text x="262" y="114" font-size="10.5" fill="#334155">• 成員：以先賦文化身分為核心</text>
    <text x="262" y="136" font-size="10.5" fill="#334155">• 典型：19世紀德義統一運動</text>
    <text x="262" y="156" font-size="10" fill="#b45309">※ 強調「先有民族，再建國家」</text>

    <rect x="24" y="184" width="432" height="52" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">共同建構工具（現代國家機器）</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#334155">義務教育與標準國語 ／ 普遍徵兵制 ／ 報刊廣播 ／ 國旗國歌與紀念碑</text>
  </g>
</svg>`
                },
                {
                  heading: "國際聯盟與聯合國集體安全演變",
                  content:
                    "一次大戰後依美國總統威爾遜十四點原則成立「國際聯盟」（1920），但因美國未加入、欠缺常備武力與採「全體一致決」，無力阻止1930年代德義日侵略。二戰後於1945年成立「聯合國」，改由美蘇中英法五國任安理會常任理事國（具否決權）、授權安理會動用武力維持和平，並於1948年通過《世界人權宣言》，建立戰後國際人權與集體安全框架。",
                  formula: "國聯（1920：全體一致／無武力／美未加入） → 聯合國（1945：安理會五常／維和授權／人權宣言）",
                  svgCaption: "國際聯盟（1920）與聯合國（1945）制度設計對照",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="國際聯盟與聯合國制度對照圖">
  <defs>
    <marker id="hist-h3-1-u2-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">國際聯盟（1920）與聯合國（1945）機制比較</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="194" height="162" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="121" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">國際聯盟（一戰後）</text>
    <text x="36" y="96" font-size="10.5" fill="#334155">• 總部：瑞士日內瓦</text>
    <text x="36" y="118" font-size="10.5" fill="#334155">• 會員：美國國會拒絕加入</text>
    <text x="36" y="140" font-size="10.5" fill="#334155">• 表決：原則採全體一致決</text>
    <text x="36" y="162" font-size="10.5" fill="#334155">• 制裁：僅經濟制裁無武力</text>
    <text x="36" y="190" font-size="10" fill="#b91c1c">結果：無力阻九一八與二戰</text>

    <line x1="218" y1="129" x2="258" y2="129" stroke="#0284c7" stroke-width="2.4" marker-end="url(#hist-h3-1-u2-b2-arr)"/>
    <text x="238" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">改制</text>

    <rect x="262" y="48" width="194" height="162" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="359" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">聯合國（二戰後）</text>
    <text x="274" y="96" font-size="10.5" fill="#334155">• 總部：美國紐約</text>
    <text x="274" y="118" font-size="10.5" fill="#334155">• 會員：美蘇大國皆參與</text>
    <text x="274" y="140" font-size="10.5" fill="#334155">• 表決：安理會五常否決權</text>
    <text x="274" y="162" font-size="10.5" fill="#334155">• 制裁：可授權武力與維和</text>
    <text x="274" y="190" font-size="10" fill="#1d4ed8">延伸：1948世界人權宣言</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">聯合國雖改善國聯缺陷，冷戰期仍受美蘇五常否決權掣肘</text>
</svg>`
                }
              ],
              quickCheck: "國際聯盟因美國未加入、採全體一致決且無常備武力而失敗；聯合國改設安理會並授權維和行動，同時奠定現代國際人權法制。"
            },
            standard: {
              focus: "分析「總體戰」對社會、經濟與殖民地動員的深遠衝擊，並比較各國戰後轉型正義模式。",
              keyPoints: [
                {
                  heading: "總體戰（Total War）與國家全面動員",
                  content:
                    "20世紀兩次世界大戰演變為「總體戰」，戰爭勝負不再只取決於前線軍隊，更取決於全國工業產能、糧食配給、科技研發、宣傳心理戰與殖民地資源動員。政府大幅擴張對物價、勞動力與言論的統制（如日治末期臺灣的皇民化運動與志願兵、徵兵制），模糊了軍人與平民的界線，但也意外促成戰後福利國家體制與殖民地民族自決意識高漲。",
                  formula: "前線軍事＋後方軍工配給＋輿論宣傳＋殖民地動員 ＝ 總體戰（打破軍民界線）",
                  svgCaption: "總體戰四大動員支柱與戰後外溢效應",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="總體戰動員結構圖">
  <defs>
    <marker id="hist-h3-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">20世紀「總體戰」動員架構與歷史效應</text>
  <circle cx="240" cy="128" r="40" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="240" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">總體戰</text>
  <text x="240" y="140" text-anchor="middle" font-size="10" fill="#b91c1c">Total War</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="142" height="58" rx="7" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="95" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">經濟統制與配給</text>
    <text x="95" y="88" text-anchor="middle" font-size="10" fill="#334155">軍工轉產、物資統制</text>

    <rect x="314" y="48" width="142" height="58" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="385" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">全面人力動員</text>
    <text x="385" y="88" text-anchor="middle" font-size="10" fill="#334155">普遍徵兵、婦女與殖民地</text>

    <rect x="24" y="150" width="142" height="58" rx="7" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="95" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">宣傳與思想控制</text>
    <text x="95" y="190" text-anchor="middle" font-size="10" fill="#334155">新聞審查、愛國海報</text>

    <rect x="314" y="150" width="142" height="58" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="385" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">科技與平民傷亡</text>
    <text x="385" y="190" text-anchor="middle" font-size="10" fill="#334155">無差別轟炸、核武研發</text>

    <line x1="166" y1="84" x2="202" y2="108" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#hist-h3-1-u2-s1-arr)"/>
    <line x1="314" y1="84" x2="278" y2="108" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#hist-h3-1-u2-s1-arr)"/>
    <line x1="166" y1="172" x2="202" y2="148" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#hist-h3-1-u2-s1-arr)"/>
    <line x1="314" y1="172" x2="278" y2="148" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#hist-h3-1-u2-s1-arr)"/>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">戰時國家介入促成戰後福利國家擴張，也加速戰後殖民地獨立浪潮</text>
</svg>`
                },
                {
                  heading: "國際人權法制與戰後轉型正義模式",
                  content:
                    "二戰後的紐倫堡審判與東京審判首度確立「個人須為戰爭罪與危害人類罪負國際刑責」（不得以服從上級命令免責），並催生1948年《防止及懲治滅絕種族罪公約》。面對威權或衝突遺留的歷史創傷，各國發展出多元「轉型正義」路徑：德國採「究責＋紀念教育＋去納粹化」，南非採「真相與和解委員會（以坦白換取特赦）」，臺灣則在解嚴後推動二二八與白色恐怖賠償、檔案開放、平復司法不法與不當黨產處理。",
                  formula: "真相調查 ＋ 司法究責／平反 ＋ 賠償與紀念 ＋ 制度改革 ＝ 轉型正義四大支柱",
                  svgCaption: "轉型正義四大核心支柱與國際案例對照",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="轉型正義四大支柱與案例圖">
  <defs>
    <linearGradient id="hist-h3-1-u2-s2-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#0ea5e9"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">戰後人權法制與轉型正義實踐光譜</text>
  <rect x="30" y="42" width="420" height="8" rx="4" fill="url(#hist-h3-1-u2-s2-grad)"/>
  <g class="svg-anno">
    <rect x="24" y="60" width="136" height="154" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="92" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">德國模式</text>
    <text x="92" y="106" text-anchor="middle" font-size="10.5" fill="#334155">• 紐倫堡審判究責</text>
    <text x="92" y="128" text-anchor="middle" font-size="10.5" fill="#334155">• 兩德統一開放史塔</text>
    <text x="92" y="146" text-anchor="middle" font-size="10.5" fill="#334155">  西秘密警察檔案</text>
    <text x="92" y="170" text-anchor="middle" font-size="10.5" fill="#334155">• 立法禁止納粹符號</text>
    <text x="92" y="198" text-anchor="middle" font-size="10" fill="#1d4ed8">重心：究責與歷史教育</text>

    <rect x="172" y="60" width="136" height="154" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">南非模式</text>
    <text x="240" y="106" text-anchor="middle" font-size="10.5" fill="#334155">• 終結種族隔離制度</text>
    <text x="240" y="128" text-anchor="middle" font-size="10.5" fill="#334155">• 設真相與和解委員會</text>
    <text x="240" y="150" text-anchor="middle" font-size="10.5" fill="#334155">• 完整坦白罪行者</text>
    <text x="240" y="168" text-anchor="middle" font-size="10.5" fill="#334155">  可申請有條件特赦</text>
    <text x="240" y="198" text-anchor="middle" font-size="10" fill="#047857">重心：修復式正義和解</text>

    <rect x="320" y="60" width="136" height="154" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="388" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">臺灣模式</text>
    <text x="388" y="106" text-anchor="middle" font-size="10.5" fill="#334155">• 二二八與白恐賠償</text>
    <text x="388" y="128" text-anchor="middle" font-size="10.5" fill="#334155">• 政治檔案徵集開放</text>
    <text x="388" y="150" text-anchor="middle" font-size="10.5" fill="#334155">• 撤銷威權不法判決</text>
    <text x="388" y="172" text-anchor="middle" font-size="10.5" fill="#334155">• 國家人權博物館</text>
    <text x="388" y="198" text-anchor="middle" font-size="10" fill="#b45309">重心：平反檔案與紀念</text>
  </g>
  <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">各國依民主轉型方式不同，在「司法懲罰」與「社會和解」間取得平衡</text>
</svg>`
                }
              ],
              quickCheck: "紐倫堡審判確立「危害人類罪」個人刑責原則；南非真相與和解委員會則以完整揭露真相換取有條件特赦，代表修復式正義。"
            },
            advanced: {
              focus: "深入探討班納迪克・安德森《想像的共同體》理論與冷戰後國際刑事司法演變。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 安德森《想像的共同體》與印刷資本主義",
                  content:
                    "學者班納迪克・安德森（Benedict Anderson）指出，民族並非自古即存的血緣實體，而是近代「被想像出來的政治共同體」——成員彼此絕大多數素未謀面，卻在心中共享同袍情誼。其關鍵推手為「印刷資本主義」：16世紀以降方言報紙與小說大量流通，讓讀者在每天清晨同步閱讀相同新聞，產生「同時性」與共同語言空間；19世紀殖民政府的人口普查、地圖測繪與博物館，更進一步固化了民族疆界與認同。",
                  formula: "印刷資本主義（方言報刊＋小說） ＋ 人口普查／地圖／博物館 → 想像的共同體",
                  svgCaption: "[超綱延伸] 印刷資本主義形塑民族想像的機制",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="想像的共同體建構機制圖">
  <defs>
    <marker id="hist-h3-1-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 安德森《想像的共同體》核心機制</text>
  <g class="svg-anno">
    <rect x="24" y="54" width="128" height="146" rx="8" fill="#eef2ff" stroke="#6366f1"/>
    <text x="88" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">印刷資本主義</text>
    <text x="88" y="102" text-anchor="middle" font-size="10.5" fill="#334155">• 商業印刷追求銷量</text>
    <text x="88" y="124" text-anchor="middle" font-size="10.5" fill="#334155">• 以地方方言取代</text>
    <text x="88" y="142" text-anchor="middle" font-size="10.5" fill="#334155">  拉丁文神聖語言</text>
    <text x="88" y="166" text-anchor="middle" font-size="10.5" fill="#334155">• 報紙與小說普及</text>

    <line x1="152" y1="127" x2="178" y2="127" stroke="#4f46e5" stroke-width="2" marker-end="url(#hist-h3-1-u2-a1-arr)"/>

    <rect x="182" y="54" width="128" height="146" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="246" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">同質空洞時間</text>
    <text x="246" y="102" text-anchor="middle" font-size="10.5" fill="#334155">• 每日晨間讀報儀式</text>
    <text x="246" y="124" text-anchor="middle" font-size="10.5" fill="#334155">• 感知萬千素昧平生</text>
    <text x="246" y="142" text-anchor="middle" font-size="10.5" fill="#334155">  者正同步閱讀同文</text>
    <text x="246" y="166" text-anchor="middle" font-size="10.5" fill="#334155">• 結合地圖與博物館</text>

    <line x1="310" y1="127" x2="336" y2="127" stroke="#4f46e5" stroke-width="2" marker-end="url(#hist-h3-1-u2-a1-arr)"/>

    <rect x="340" y="54" width="116" height="146" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="398" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">想像共同體</text>
    <text x="398" y="102" text-anchor="middle" font-size="10.5" fill="#334155">• 有限的疆界</text>
    <text x="398" y="124" text-anchor="middle" font-size="10.5" fill="#334155">• 主權獨立</text>
    <text x="398" y="146" text-anchor="middle" font-size="10.5" fill="#334155">• 水平同胞情誼</text>
    <text x="398" y="172" text-anchor="middle" font-size="10" fill="#047857">※「想像」非虛假</text>
  </g>
  <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">民族認同是近代科技、市場與制度交織的歷史建構，而非永恆不變的血緣</text>
</svg>`
                },
                {
                  heading: "從臨時戰犯法庭到常設國際刑事法院（ICC）",
                  content:
                    "紐倫堡與東京審判屬勝戰國設立的臨時法庭；冷戰結束後，1990年代前南斯拉夫與盧安達種族滅絕促成聯合國設立特設刑庭，進而於 1998 年通過《羅馬規約》、2002 年正式成立常設「國際刑事法院（ICC）」，專門追訴滅絕種族罪、危害人類罪、戰爭罪與侵略罪之個人責任。然而美、俄、中等大國未加入《羅馬規約》，凸顯國家主權與普世人權之間的長期張力。",
                  formula: "紐倫堡／東京（1945–46） → 南斯拉夫／盧安達特設庭（1990s） → 常設ICC（2002）",
                  svgCaption: "現代國際戰爭罪審判體制的演進與主權張力",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="國際刑事司法演進圖">
  <defs>
    <marker id="hist-h3-1-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">國際戰爭罪審判演進與主權張力（1945–2002）</text>
  <g class="svg-anno">
    <rect x="24" y="54" width="128" height="110" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="88" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1945–1948</text>
    <text x="88" y="96" text-anchor="middle" font-size="10.5" fill="#334155">紐倫堡與東京審判</text>
    <text x="88" y="116" text-anchor="middle" font-size="10" fill="#64748b">確立個人國際刑責</text>
    <text x="88" y="136" text-anchor="middle" font-size="10" fill="#b45309">限制：勝者臨時法庭</text>

    <line x1="152" y1="109" x2="174" y2="109" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h3-1-u2-a2-arr)"/>

    <rect x="176" y="54" width="128" height="110" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1993–1994</text>
    <text x="240" y="96" text-anchor="middle" font-size="10.5" fill="#334155">前南斯拉夫與</text>
    <text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#334155">盧安達特設刑庭</text>
    <text x="240" y="136" text-anchor="middle" font-size="10" fill="#1d4ed8">聯合國安理會決議設立</text>

    <line x1="304" y1="109" x2="326" y2="109" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h3-1-u2-a2-arr)"/>

    <rect x="328" y="54" width="128" height="110" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="392" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">2002 常設 ICC</text>
    <text x="392" y="96" text-anchor="middle" font-size="10.5" fill="#334155">依1998羅馬規約成立</text>
    <text x="392" y="116" text-anchor="middle" font-size="10" fill="#334155">管轄種族滅絕與戰爭罪</text>
    <text x="392" y="136" text-anchor="middle" font-size="10" fill="#047857">海牙常設獨立運作</text>

    <rect x="44" y="182" width="392" height="44" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
    <text x="240" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">當代挑戰：普世人權 vs 國家主權</text>
    <text x="240" y="218" text-anchor="middle" font-size="10.5" fill="#334155">美、俄、中等大國未加入羅馬規約，且 ICC 缺乏獨立逮捕警力</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 安德森《想像的共同體》指出，方言印刷資本主義與報紙同步閱讀，是形塑近代民族認同的核心歷史動力。"
            }
          },
          confusions: [
            {
              title: "國際法院（ICJ）vs 國際刑事法院（ICC）管轄差異",
              compareTable: {
                headers: ["比較項目", "國際法院（ICJ）", "國際刑事法院（ICC）"],
                rows: [
                  ["隸屬關係", "聯合國主要司法機關（1945設立）", "依《羅馬規約》獨立設立（2002運作），非聯合國下轄機構"],
                  ["審理對象", "「國家與國家」之間的領土、條約等國際法爭端", "「個人」犯下之滅絕種族罪、危害人類罪、戰爭罪、侵略罪"],
                  ["地點", "荷蘭海牙", "荷蘭海牙"]
                ]
              },
              trapAlert: "兩者總部都在荷蘭海牙，極易混淆！記住：ICJ 審「國家」爭端，ICC 審「個人」重罪。"
            },
            {
              title: "安德森「想像的共同體」中的「想像」誤解",
              compareTable: {
                headers: ["常見誤解", "正確史學意涵"],
                rows: [
                  ["誤以為「想像」等於「捏造、虛假、不存在」", "「想像」是指因成員過多無法一一見面，須透過媒介在腦海中建構同胞連結，其政治情感與行動力無比真實"],
                  ["誤以為前近代帝國也有現代民族主義", "前近代多為王朝效忠或宗教社群，近代民族主義建立在主權在民與水平平等的公民想像上"]
                ]
              },
              trapAlert: "考題若稱安德森主張「民族純屬毫無影響力的虛構幻覺」，必為錯誤選項。"
            }
          ],
          questions: [
            {
              id: "hist-h3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "一次世界大戰後成立的「國際聯盟」最終無法阻止1930年代法西斯侵略與二戰爆發。下列何者是國聯最核心的制度缺陷？",
              options: [
                { label: "A", text: "美國未加入、欠缺常備武力，且重大決議原則上須採全體一致決" },
                { label: "B", text: "總部設於美國紐約，導致歐洲國家完全拒絕派遣代表參與" },
                { label: "C", text: "給予所有會員國獨立核武指揮權，引發軍備失控" },
                { label: "D", text: "明文禁止會員國之間進行任何形式的外交調停與經濟制裁" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "國際聯盟雖由美國總統威爾遜倡議，但美國參議院因孤立主義拒絕批准《凡爾賽條約》，使美國缺席。",
                  "此外國聯無武裝制裁能力，且全體一致決導致侵略國可直接癱瘓決議。"
                ],
                conceptBasis: "國際聯盟之結構性缺陷與集體安全失靈。",
                optionAnalysis: {
                  A: "正確：美國缺席、無武力與全體一致決是國聯失效的三大主因。",
                  B: "錯誤：國聯總部設在瑞士日內瓦，聯合國總部才在美國紐約。",
                  C: "錯誤：核武至1945年二戰末期才問世。",
                  D: "錯誤：國聯設有外交調停與經濟制裁條款，問題在於缺乏強制執行力。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "1945年二戰結束後，同盟國在德國舉行「紐倫堡審判」，對納粹戰犯進行國際審判。此審判在現代國際法史上最重要的突破為何？",
              options: [
                { label: "A", text: "確立所有戰時軍人只要奉上級命令即可完全免除刑事責任" },
                { label: "B", text: "首度確立「危害人類罪」與個人須對戰爭暴行負國際刑責的原則" },
                { label: "C", text: "宣布永久廢除全球各國的常備軍隊與國防預算" },
                { label: "D", text: "由國際聯盟大會直接主導並將德國領土全數併入蘇聯" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "紐倫堡審判駁回被告「僅是服從上級命令」的辯護，確立個人須對反和平罪、戰爭罪與危害人類罪負起國際刑事責任。",
                  "該原則成為戰後《世界人權宣言》與當代國際刑事法院的重要法理基石。"
                ],
                conceptBasis: "紐倫堡審判與現代國際人權刑法原則。",
                optionAnalysis: {
                  A: "錯誤：紐倫堡原則明確否定「服從上級命令即可免責」。",
                  B: "正確：確立危害人類罪與個人國際刑責，突破傳統僅追究國家責任的框架。",
                  C: "錯誤：審判並未廢除全球常備軍隊。",
                  D: "錯誤：審判由美英蘇法四國主導，且德國是採四國分區占領而非全數併入蘇聯。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "總體戰分析",
              stem: "相較於18世紀歐洲由少數職業傭兵在特定戰場進行的王朝戰爭，20世紀兩次世界大戰被歷史學家稱為「總體戰（Total War）」。下列何者最不符合「總體戰」的特徵？",
              options: [
                { label: "A", text: "政府實施糧食與能源配給，並將民用工廠全面轉為軍工生產" },
                { label: "B", text: "運用廣播、海報與新聞審查進行全民愛國動員與敵愾宣傳" },
                { label: "C", text: "嚴格遵守戰場界線，平民與後方工業城市完全不受空襲波及" },
                { label: "D", text: "宗主國大規模徵召殖民地人力與物資投入前線及後方補給" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "本題為反向題，要求選出「最不符合」總體戰特徵者。",
                  "總體戰的核心正是打破前線與後方的界線，後方工業城鎮與平民因承擔生產補給任務，反而成為戰略轟炸的目標。"
                ],
                conceptBasis: "20世紀總體戰之全面動員與軍民界線模糊化。",
                optionAnalysis: {
                  A: "不選（敘述正確）：經濟統制與軍工轉產為總體戰典型特徵。",
                  B: "不選（敘述正確）：輿論審查與宣傳動員是總體戰維繫士氣的關鍵。",
                  C: "正確（本敘述錯誤）：總體戰恰恰打破軍民界線，導致大規模無差別空襲與慘重平民傷亡。",
                  D: "不選（敘述正確）：英法日等帝國皆大規模動員殖民地人力與物資參戰。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "比較史學",
              stem: "1990年代南非結束種族隔離制度後，曼德拉政府並未全面比照紐倫堡審判將所有舊政權官員送上絞刑臺，而是設立由屠圖大主教主持的「真相與和解委員會（TRC）」。此機制的核心精神為何？",
              options: [
                { label: "A", text: "禁止受害者公開陳述過往創傷，以全面遺忘換取經濟成長" },
                { label: "B", text: "將所有白人公民強制驅逐出境以徹底消除族群衝突" },
                { label: "C", text: "僅由聯合國軍事法庭秘密審判，不對南非國內公開過程" },
                { label: "D", text: "透過公開聽證揭露政治暴力真相，並對完整坦白者給予有條件特赦以促成社會和解" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "南非面對種族隔離後極度撕裂的社會，選擇以「修復式正義」為主軸的真相與和解委員會。",
                  "其原則是「以真相換特赦」：加害者須公開完整交代出於政治動機的暴行，方能申請特赦，同時給予受害者發聲與補償。"
                ],
                conceptBasis: "南非真相與和解委員會（TRC）與轉型正義模式。",
                optionAnalysis: {
                  A: "錯誤：TRC 恰恰透過公開聽證讓受害者講述創傷、還原歷史真相。",
                  B: "錯誤：曼德拉主張建立多元族群共存的「彩虹之國」，反對報復驅逐。",
                  C: "錯誤：TRC 是南非國內高度公開透明（甚至電視轉播）的聽證機制。",
                  D: "正確：完整掌握真相揭露、有條件特赦與修復式和解的核心精神。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "民族主義",
              stem: "19世紀歐洲各地湧現民族主義浪潮。若比較法國大革命後的民族認同與19世紀德意志統一運動的民族認同，下列敘述何者最為準確？",
              options: [
                { label: "A", text: "前者較強調憲政契約與公民身分的公民民族主義；後者較側重共同語言、歷史與文化的族群民族主義" },
                { label: "B", text: "前者完全排斥公民平等觀念；後者則以海外移民多語共存作為統一基礎" },
                { label: "C", text: "兩者皆主張廢除所有民族國家，恢復中世紀羅馬教廷的普遍統治" },
                { label: "D", text: "前者由普魯士首相俾斯麥主導；後者由拿破崙三世以全民公投完成" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "法國大革命在既有統一王國架構下，以《人權宣言》與公民身分重塑「法蘭西民族」，屬典型公民民族主義。",
                  "德意志地區原為數百個邦國，浪漫主義與統一運動遂強調德語、日耳曼文化與歷史淵源，屬族群文化民族主義。"
                ],
                conceptBasis: "公民民族主義（西歐）與族群文化民族主義（中東歐）之比較。",
                optionAnalysis: {
                  A: "正確：精準區辨西歐公民契約型與德意志語言文化型民族主義的歷史脈絡。",
                  B: "錯誤：兩者特徵正好顛倒。",
                  C: "錯誤：民族主義恰是挑戰中世紀跨國教權與王朝帝國的現代思潮。",
                  D: "錯誤：俾斯麥是透過鐵血政策主導1871年德意志統一，與法國大革命無關。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣轉型正義",
              stem: "戰後臺灣在1987年解嚴後逐步推動轉型正義工程。下列哪一項措施「不屬於」臺灣處理二二八事件與白色恐怖威權時期歷史遺緒的具體作為？",
              options: [
                { label: "A", text: "成立二二八事件紀念基金會並訂定2月28日為國定和平紀念日" },
                { label: "B", text: "制定《促進轉型正義條例》，徵集開放政治檔案並平復威權時期司法不法" },
                { label: "C", text: "比照南非模式，設立對所有戒嚴時期加害者一律免除任何調查的全面遺忘法案" },
                { label: "D", text: "設立國家人權博物館（景美與綠島園區）保存歷史現場與推動人權教育" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "本題為反向題，須找出不屬於臺灣轉型正義作為者。",
                  "臺灣推動政治檔案徵集開放、真相調查與司法不法平復，並未通過「免除調查的全面遺忘法案」（且南非TRC亦是強調揭露真相而非遺忘）。"
                ],
                conceptBasis: "戰後臺灣二二八與白色恐怖轉型正義歷程。",
                optionAnalysis: {
                  A: "不選（敘述正確）：1995年制定賠償條例並設立基金會與和平紀念日。",
                  B: "不選（敘述正確）：2017年通過《促進轉型正義條例》推動檔案開放與平復司法不法。",
                  C: "正確（本敘述錯誤）：臺灣並未制定全面遺忘法案，且南非模式核心是揭露真相而非免除調查。",
                  D: "不選（敘述正確）：2018年國家人權博物館正式掛牌，保存白色恐怖不義遺址。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 班納迪克・安德森在《想像的共同體》中指出，18至19世紀報紙與小說的大量發行，對民族主義興起產生關鍵作用。其核心理由為何？",
              options: [
                { label: "A", text: "印刷術普及使拉丁文重新成為歐洲平民日常口語，促成全歐洲統一為單一帝國" },
                { label: "B", text: "方言報刊透過市場流通創造共同語言空間，並讓素昧平生的讀者因每日同步讀報而形成「同時性」的共同體意識" },
                { label: "C", text: "報社規定每位訂戶必須出示血緣族譜才能購買報紙，藉以篩選純種民族" },
                { label: "D", text: "小說內容皆由各國君主親自撰寫，成功阻止了任何反抗王朝的革命思潮" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "安德森提出「印刷資本主義」概念：出版商為追求最大市場，改以地方方言（如法語、德語、英語）取代拉丁文印製報紙與小說。",
                  "民眾每天早晨同步閱讀相同語言的新聞，在「同質、空洞的時間」裡想像成千上萬未曾謀面的同胞正與自己共感同悲，從而建構出民族共同體。"
                ],
                conceptBasis: "[超綱延伸] 安德森《想像的共同體》與印刷資本主義理論。",
                optionAnalysis: {
                  A: "錯誤：印刷資本主義是削弱拉丁文壟斷、促成方言民族分化，而非恢復拉丁文帝國。",
                  B: "正確：準確說明方言市場與「同步讀報」形塑共同體想像的核心論點。",
                  C: "錯誤：報紙市場是開放銷售的，正因不靠血緣相識才稱為「想像的共同體」。",
                  D: "錯誤：報刊與小說反而經常成為傳播啟蒙與反專制民族意識的媒介。"
                }
              }
            },
            {
              id: "hist-h3-1-u2-q8",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科探究",
              stem: "關於2002年正式運作的常設「國際刑事法院（ICC）」與1945年成立的「國際法院（ICJ）」之比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "ICJ 擁有獨立跨國武裝警隊，可直接派兵進入會員國逮捕違約元首" },
                { label: "B", text: "兩者皆為聯合國安理會下轄機構，所有聯合國會員國均自動受 ICC 強制管轄" },
                { label: "C", text: "ICC 僅限審理1945年以前發生的二戰戰犯，對21世紀衝突無管轄權" },
                { label: "D", text: "ICJ 負責審理國家間的國際法爭端，而 ICC 依《羅馬規約》專門追訴犯下滅絕種族罪或戰爭罪之「個人」責任" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "ICJ 是聯合國主要司法機關，管轄「國家對國家」的法律爭端（如海域劃界、條約解釋）。",
                  "ICC 是依1998年《羅馬規約》獨立設立的常設刑事法庭，專門審理2002年7月以後的「個人」重大國際罪行，且非所有聯合國會員國皆加入。"
                ],
                conceptBasis: "國際法院（ICJ）與國際刑事法院（ICC）的職權與法理差異。",
                optionAnalysis: {
                  A: "錯誤：ICJ 與 ICC 皆無獨立跨國軍警，判決與逮捕令執行須仰賴各國配合。",
                  B: "錯誤：ICC 非聯合國機構，且美、俄、中等國未批准《羅馬規約》不受其自動管轄。",
                  C: "錯誤：ICC 採不溯及既往原則，僅管轄2002年規約生效後發生的罪行。",
                  D: "正確：準確區分 ICJ（審理國家爭端）與 ICC（追訴個人國際重罪）。"
                }
              }
            }
          ]
        },
        {
          id: "h3-1-u3",
          gradeId: "h3",
          gradeLabel: "高三",
          semesterId: "h3-1",
          semesterLabel: "三上",
          bookLabel: "選修歷史I",
          track: "選修I",
          code: "Ch3",
          title: "近代醫療、疫病史與現代身體治理",
          subtitle: "黑死病與哥倫布疫病交換、西方醫學傳入與日治臺灣公衛體系、全球防疫合作史",
          examTags: ["分科測驗", "黑死病", "哥倫布交換", "日治公衛", "WHO全球防疫"],
          summary:
            "從14世紀黑死病重塑歐洲勞動力與宗教心態、16世紀哥倫布大交換中的天花重創美洲原住民出發，解析19世紀細菌學革命（巴斯德、柯霍）如何將疫病從「瘴氣說」轉向「病原體防治」；進而檢視西方傳教醫療與日治時期臺灣現代公衛、檢疫與身體治理體系的建立，最後回顧WHO成立以降全球合作根除天花與對抗新興傳染病的歷史。",
          lessons: {
            basic: {
              focus: "掌握黑死病與哥倫布疫病交換的歷史衝擊，以及近代細菌學與疫苗發展的關鍵突破。",
              keyPoints: [
                {
                  heading: "黑死病與哥倫布大交換的歷史轉折",
                  content:
                    "14世紀中葉（1347–1351）鼠疫（黑死病）沿絲路與海運席捲歐洲，奪走約三分之一人口，引發勞動力短缺、農奴工資上漲與莊園制鬆動，同時促使威尼斯創設「檢疫隔離（Quarantine，原指40天隔離）」制度。16世紀歐洲人抵達美洲後，舊大陸的天花、麻疹等傳染病傳入缺乏免疫力的美洲原住民社群，造成人口銳減九成以上，加速阿茲提克與印加帝國崩潰，並間接引發跨大西洋黑奴貿易以彌補勞力缺口。",
                  formula: "14C黑死病（莊園制鬆動＋檢疫隔離起源） ／ 16C哥倫布疫病交換（天花→美洲人口劇減→黑奴貿易）",
                  svgCaption: "前近代兩大跨洲疫病對世界史結構的衝擊",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="黑死病與哥倫布疫病交換衝擊圖">
  <defs>
    <marker id="hist-h3-1-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">兩大跨洲疫病如何改寫世界史結構</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="206" height="164" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">14世紀 歐亞黑死病</text>
    <text x="36" y="96" font-size="10.5" fill="#334155">• 病原：鼠疫桿菌（鼠蚤傳播）</text>
    <text x="36" y="118" font-size="10.5" fill="#334155">• 歐洲喪失約1/3人口</text>
    <text x="36" y="140" font-size="10.5" fill="#334155">• 勞力短缺→農奴解放、工資漲</text>
    <text x="36" y="162" font-size="10.5" fill="#334155">• 威尼斯首創40天海港檢疫</text>
    <text x="36" y="192" font-size="10" fill="#b91c1c">影響：加速中世紀封建瓦解</text>

    <rect x="250" y="48" width="206" height="164" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">16世紀 哥倫布疫病交換</text>
    <text x="262" y="96" font-size="10.5" fill="#334155">• 舊大陸天花、麻疹傳入美洲</text>
    <text x="262" y="118" font-size="10.5" fill="#334155">• 原住民無免疫、人口銳減</text>
    <text x="262" y="140" font-size="10.5" fill="#334155">• 促成阿茲提克、印加迅速亡國</text>
    <text x="262" y="162" font-size="10.5" fill="#334155">• 勞力崩潰→引進非洲黑奴</text>
    <text x="262" y="192" font-size="10" fill="#b45309">影響：改寫美洲族群與經濟版圖</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">疫病不僅是生物事件，更是牽動勞力、制度與帝國興衰的歷史力量</text>
</svg>`
                },
                {
                  heading: "從瘴氣說到細菌學革命與現代疫苗",
                  content:
                    "19世紀以前，歐洲與東亞主流皆以「體液失衡」或「惡臭瘴氣（Miasma）」解釋傳染病。1796年英國金納發明牛痘接種法預防天花；1854年約翰・史諾（John Snow）以地圖繪製倫敦寬街水泵霍亂病例，開啟現代流行病學；19世紀後期巴斯德（微生物致病說、狂犬病疫苗）與柯霍（發現結核與霍亂桿菌）完成「細菌學革命」，奠定消毒、滅菌、抗生素（1928弗萊明發現盤尼西林）與精準公衛防疫的科學基礎。",
                  formula: "瘴氣說／體液說 → 1796牛痘 → 1854史諾霍亂地圖 → 巴斯德＆柯霍細菌學革命 → 1928盤尼西林",
                  svgCaption: "近代西方醫學從「瘴氣說」走向「細菌學革命」的關鍵里程碑",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="近代醫學與細菌學革命時間軸">
  <defs>
    <marker id="hist-h3-1-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">近代西方醫學與防疫科學突破時間軸</text>
  <line x1="34" y1="132" x2="446" y2="132" stroke="#0f766e" stroke-width="2.6" marker-end="url(#hist-h3-1-u3-b2-arr)"/>
  <circle cx="72" cy="132" r="5" fill="#0284c7"/>
  <circle cx="176" cy="132" r="5" fill="#0f766e"/>
  <circle cx="290" cy="132" r="5" fill="#7c3aed"/>
  <circle cx="402" cy="132" r="5" fill="#dc2626"/>
  <g class="svg-anno">
    <text x="72" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1796 金納</text>
    <text x="72" y="90" text-anchor="middle" font-size="10.5" fill="#334155">牛痘接種法</text>
    <text x="72" y="106" text-anchor="middle" font-size="10.5" fill="#334155">安全預防天花</text>

    <text x="176" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">1854 約翰・史諾</text>
    <text x="176" y="178" text-anchor="middle" font-size="10.5" fill="#334155">倫敦寬街水泵地圖</text>
    <text x="176" y="194" text-anchor="middle" font-size="10.5" fill="#334155">證明霍亂經水傳染</text>

    <text x="290" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1860s–1880s</text>
    <text x="290" y="90" text-anchor="middle" font-size="10.5" fill="#334155">巴斯德與柯霍</text>
    <text x="290" y="106" text-anchor="middle" font-size="10.5" fill="#334155">確立細菌致病理論</text>

    <text x="402" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1928 弗萊明</text>
    <text x="402" y="178" text-anchor="middle" font-size="10.5" fill="#334155">發現盤尼西林</text>
    <text x="402" y="194" text-anchor="middle" font-size="10.5" fill="#334155">開啟抗生素時代</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">細菌學革命使公共衛生從「清理惡臭」升級為「精準阻斷病原體」</text>
</svg>`
                }
              ],
              quickCheck: "14 世紀黑死病促成歐洲莊園制鬆動與威尼斯檢疫制度；19 世紀巴斯德與柯霍的細菌學革命則取代瘴氣說，奠定現代公衛基礎。"
            },
            standard: {
              focus: "解析清末傳教醫療至日治臺灣公衛防疫體系的建置，以及二戰後全球防疫合作史。",
              keyPoints: [
                {
                  heading: "西方醫療傳入與日治臺灣公衛防疫體系",
                  content:
                    "清末開港通商後，西方長老教會醫師（如馬雅各在臺南設看西街醫館、馬偕在淡水設滬尾偕醫館）率先在臺引進西醫外科與醫療傳道。1895年日本領臺初期，日軍因瘧疾、霍亂與鼠疫病死人數遠高於戰死；民政長官後藤新平（醫師出身）乃以「生物學原則」建置現代公衛：聘巴爾頓設計臺北水道與下水道、設臺北醫院與總督府醫學校（培養臺籍西醫如杜聰明）、結合警察與保甲推動大掃除、隔離與強制種痘，使臺灣粗死亡率於1920年代顯著下降。",
                  formula: "清末傳教醫療（馬雅各／馬偕） → 日治後藤新平公衛（水道＋醫學校＋警政保甲防疫）",
                  svgCaption: "清末至日治時期臺灣現代醫療與公衛體系建構",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="日治臺灣公衛防疫體系圖">
  <defs>
    <marker id="hist-h3-1-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">清末至日治臺灣現代醫療與公衛體系演進</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="136" height="156" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="92" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">清末開港（1860s）</text>
    <text x="34" y="94" font-size="10.5" fill="#334155">• 醫療傳道先驅</text>
    <text x="34" y="116" font-size="10.5" fill="#334155">• 南：馬雅各醫館</text>
    <text x="34" y="138" font-size="10.5" fill="#334155">• 北：馬偕偕醫館</text>
    <text x="34" y="160" font-size="10.5" fill="#334155">• 導入外科與奎寧</text>
    <text x="34" y="188" font-size="10" fill="#b45309">屬民間教會點狀服務</text>

    <line x1="160" y1="126" x2="184" y2="126" stroke="#0369a1" stroke-width="2.2" marker-end="url(#hist-h3-1-u3-s1-arr)"/>

    <rect x="188" y="48" width="268" height="156" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="322" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">日治國家公衛體系（後藤新平以降）</text>
    <text x="200" y="94" font-size="10.5" fill="#334155">1. 基礎設施：巴爾頓規劃自來水道、下水道</text>
    <text x="200" y="116" font-size="10.5" fill="#334155">2. 醫學教育：總督府醫學校培養臺籍菁英西醫</text>
    <text x="200" y="138" font-size="10.5" fill="#334155">3. 行政強制：警察＋保甲執行衛生檢查與檢疫</text>
    <text x="200" y="160" font-size="10.5" fill="#334155">4. 疫病控制：撲滅鼠疫霍亂、大幅壓低瘧疾</text>
    <text x="200" y="188" font-size="10" fill="#1d4ed8">成效：1920s後死亡率驟降，人口快速成長</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">日治衛生警察制度雖壓低傳染病，但也伴隨強制的身體規訓與監控</text>
</svg>`
                },
                {
                  heading: "全球防疫合作與新興傳染病挑戰",
                  content:
                    "1918年「西班牙流感」（H1N1）藉一次大戰運兵船迅速蔓延全球，造成數千萬人喪生，凸顯跨國疫情通報的迫切性。1948年聯合國下設「世界衛生組織（WHO）」，協調全球疫苗接種與疫情監測，並於1980年正式宣告人類完全根除「天花」——迄今唯一徹底消滅的人類傳染病。然而21世紀全球化航空網絡加速病原跨國擴散（如2003年SARS、2019年底COVID-19），疫苗分配不均與地緣政治干擾仍考驗全球公衛治理。",
                  formula: "1918全球大流感 → 1948 WHO成立 → 1980全球根除天花 → 21C SARS / COVID-19挑戰",
                  svgCaption: "20世紀以來全球防疫合作與重大疫情挑戰",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="全球防疫合作史圖">
  <defs>
    <linearGradient id="hist-h3-1-u3-s2-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ef4444"/>
      <stop offset="50%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">現代全球防疫合作史與當代公衛課題</text>
  <rect x="30" y="42" width="420" height="8" rx="4" fill="url(#hist-h3-1-u3-s2-grad)"/>
  <g class="svg-anno">
    <rect x="24" y="60" width="102" height="148" rx="7" fill="#fef2f2" stroke="#f87171"/>
    <text x="75" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1918 大流感</text>
    <text x="75" y="106" text-anchor="middle" font-size="10" fill="#334155">一戰運兵加速</text>
    <text x="75" y="124" text-anchor="middle" font-size="10" fill="#334155">全球蔓延</text>
    <text x="75" y="148" text-anchor="middle" font-size="10" fill="#334155">數千萬人喪生</text>
    <text x="75" y="182" text-anchor="middle" font-size="9.5" fill="#b91c1c">催生國際通報</text>

    <rect x="134" y="60" width="102" height="148" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="185" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1948 WHO</text>
    <text x="185" y="106" text-anchor="middle" font-size="10" fill="#334155">聯合國專門機構</text>
    <text x="185" y="124" text-anchor="middle" font-size="10" fill="#334155">制定國際衛生</text>
    <text x="185" y="142" text-anchor="middle" font-size="10" fill="#334155">條例（IHR）</text>
    <text x="185" y="182" text-anchor="middle" font-size="9.5" fill="#047857">協調跨國防疫</text>

    <rect x="244" y="60" width="102" height="148" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="295" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1980 根除天花</text>
    <text x="295" y="106" text-anchor="middle" font-size="10" fill="#334155">全球環狀接種</text>
    <text x="295" y="124" text-anchor="middle" font-size="10" fill="#334155">跨越冷戰合作</text>
    <text x="295" y="148" text-anchor="middle" font-size="10" fill="#334155">唯一徹底消滅</text>
    <text x="295" y="182" text-anchor="middle" font-size="9.5" fill="#1d4ed8">全球公衛高峰</text>

    <rect x="354" y="60" width="102" height="148" rx="7" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="405" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">21世紀新疫情</text>
    <text x="405" y="106" text-anchor="middle" font-size="10" fill="#334155">2003 SARS</text>
    <text x="405" y="124" text-anchor="middle" font-size="10" fill="#334155">2019 COVID-19</text>
    <text x="405" y="148" text-anchor="middle" font-size="10" fill="#334155">航空高速擴散</text>
    <text x="405" y="182" text-anchor="middle" font-size="9.5" fill="#6d28d9">疫苗與政治張力</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">戰後臺灣亦在美援與WHO協助下於1965年獲認證為亞洲首個瘧疾根除區</text>
</svg>`
                }
              ],
              quickCheck: "日治臺灣透過後藤新平規劃之自來水道、總督府醫學校與警察保甲防疫網壓低傳染病；戰後則於 1965 年獲 WHO 認證根除瘧疾。"
            },
            advanced: {
              focus: "結合傅柯「生命政治」理論分析現代國家對身體的治理，並探討醫療化與殖民權力關係。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 傅柯「生命政治（Biopolitics）」與現代身體治理",
                  content:
                    "法國思想家傅柯（Michel Foucault）指出，前近代君主權力展現於「使人死或讓人活」（處決犯人），而18世紀以降現代國家發展出「生命政治」——透過出生率統計、強制種痘、檢疫隔離、醫院診所與衛生教育，直接介入並管理全體國民的「生老病死與身體健康」。公共衛生一方面提升平均壽命，另一方面也使國家權力深入最私密的身體日常，並界定何謂「正常」與「不潔／病態」。",
                  formula: "前近代君主權力（奪取生命） → 現代生命政治（人口統計＋公衛防疫＋身體規訓）",
                  svgCaption: "[超綱延伸] 傅柯生命政治：現代國家治理身體的雙重面貌",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="生命政治與現代身體治理圖">
  <defs>
    <marker id="hist-h3-1-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#6d28d9"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 傅柯「生命政治」與現代身體治理</text>
  <g class="svg-anno">
    <rect x="24" y="50" width="186" height="156" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="117" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">前近代主權權力</text>
    <text x="36" y="98" font-size="10.5" fill="#475569">• 核心：使人死或讓人活</text>
    <text x="36" y="122" font-size="10.5" fill="#475569">• 手段：公開刑罰與徵稅</text>
    <text x="36" y="146" font-size="10.5" fill="#475569">• 醫療：多由家族、民間</text>
    <text x="36" y="164" font-size="10.5" fill="#475569">  醫師與宗教寺廟承擔</text>
    <text x="36" y="190" font-size="10" fill="#64748b">國家對日常身體介入較少</text>

    <line x1="210" y1="128" x2="246" y2="128" stroke="#6d28d9" stroke-width="2.4" marker-end="url(#hist-h3-1-u3-a1-arr)"/>

    <rect x="250" y="50" width="206" height="156" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="353" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">現代生命政治（Biopolitics）</text>
    <text x="262" y="98" font-size="10.5" fill="#334155">• 核心：使人活且管理生命品質</text>
    <text x="262" y="122" font-size="10.5" fill="#334155">• 手段：人口統計、強制種痘、</text>
    <text x="262" y="140" font-size="10.5" fill="#334155">  檢疫隔離、健康檢查</text>
    <text x="262" y="164" font-size="10.5" fill="#334155">• 雙面性：延長壽命 vs 規訓監控</text>
    <text x="262" y="190" font-size="10" fill="#6d28d9">實例：日治衛生警察與隔離院</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">防疫政策如何在「公共安全」與「個人身體自由」間取得平衡，乃現代核心課題</text>
</svg>`
                },
                {
                  heading: "熱帶醫學、殖民統治與在地醫療文化互動",
                  content:
                    "19世紀末歐美與日本大力發展「熱帶醫學」（如羅納德・羅斯發現瘧原蟲由瘧蚊傳播），最初目的是保護殖民官員、軍隊與種植園勞力免於熱帶疫病折損。在日治臺灣，總督府一度限制漢醫執照發放以獨尊西醫，同時將霍亂、鼠疫與漢生病（樂生療養院）納入強制隔離；臺灣社會對此既有因恐懼隔離而隱匿疫情的抵抗，也逐步培養出如蔣渭水、賴和等兼具西醫專業與社會改革意識的本土知識分子。",
                  formula: "熱帶醫學（帝國擴張工具） → 壓抑傳統漢醫＋強制隔離 ⇄ 催生臺籍西醫知識菁英（蔣渭水／賴和）",
                  svgCaption: "殖民熱帶醫學與臺灣在地社會的互動與轉化",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="殖民熱帶醫學與在地互動圖">
  <defs>
    <marker id="hist-h3-1-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">殖民熱帶醫學在臺灣的權力運作與文化轉化</text>
  <g class="svg-anno">
    <rect x="24" y="50" width="132" height="154" rx="8" fill="#fff7ed" stroke="#f97316"/>
    <text x="90" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">帝國殖民需求</text>
    <text x="34" y="96" font-size="10.5" fill="#334155">• 保障軍政人員安全</text>
    <text x="34" y="118" font-size="10.5" fill="#334155">• 維持糖米勞動力</text>
    <text x="34" y="140" font-size="10.5" fill="#334155">• 管制漢醫執照</text>
    <text x="34" y="162" font-size="10.5" fill="#334155">• 樂生院強制隔離</text>

    <line x1="156" y1="127" x2="178" y2="127" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h3-1-u3-a2-arr)"/>

    <rect x="180" y="50" width="124" height="154" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="242" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">民間摩擦與適應</text>
    <text x="190" y="96" font-size="10.5" fill="#334155">• 畏懼隔離隱匿病患</text>
    <text x="190" y="118" font-size="10.5" fill="#334155">• 傳統祭煞與西醫</text>
    <text x="190" y="136" font-size="10.5" fill="#334155">  並存的多元求醫</text>
    <text x="190" y="162" font-size="10.5" fill="#334155">• 逐步接受種痘衛生</text>

    <line x1="304" y1="127" x2="326" y2="127" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h3-1-u3-a2-arr)"/>

    <rect x="328" y="50" width="128" height="154" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="392" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">意外的本土轉化</text>
    <text x="338" y="96" font-size="10.5" fill="#334155">• 總督府醫學校培育</text>
    <text x="338" y="114" font-size="10.5" fill="#334155">  臺籍西醫領袖</text>
    <text x="338" y="138" font-size="10.5" fill="#334155">• 蔣渭水〈臨床講義〉</text>
    <text x="338" y="160" font-size="10.5" fill="#334155">  以醫喻政啟蒙社會</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">殖民醫療原本服務帝國治理，卻意外孕育出反殖民文化運動的醫生領袖</text>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 傅柯「生命政治」揭示現代公衛兼具提升壽命與身體規訓的雙面性；日治醫學校更意外孕育蔣渭水等社會改革醫師。"
            }
          },
          confusions: [
            {
              title: "瘴氣說（Miasma）vs 細菌致病說（Germ Theory）對防疫策略的影響",
              compareTable: {
                headers: ["比較項目", "瘴氣說（19世紀中期以前）", "細菌致病說（19世紀後期起）"],
                rows: [
                  ["致病原因", "認為腐敗物質散發的惡臭空氣直接致病", "特定微生物（細菌、病毒、原蟲）經接觸、飛沫、飲水或病媒傳播"],
                  ["防疫手段", "清除垃圾、排乾沼澤、通風驅臭（間接改善環境）", "飲水消毒、滅菌、疫苗接種、撲滅病媒蚊鼠、精準隔離病原"],
                  ["代表人物", "傳統醫家與早期衛生改革者", "巴斯德、柯霍、約翰・史諾（先驅）"]
                ]
              },
              trapAlert: "瘴氣說雖然科學病因錯誤，但其推動的「清運垃圾與興建下水道」在客觀上仍有助改善環境衛生，不可誤稱瘴氣說毫無公衛作為。"
            },
            {
              title: "日治時期臺灣「西醫體系」vs「傳統漢醫」地位演變",
              compareTable: {
                headers: ["比較項目", "西醫體系", "傳統漢醫"],
                rows: [
                  ["總督府政策", "設臺北醫院與醫學校重點扶植，視為現代化象徵", "1901年實施漢醫執照考試後停發新照，採「自然淘汰」政策"],
                  ["民間實際狀況", "最初因語言與隔離恐懼受排斥，後逐漸普及", "民間仍廣泛求診中藥房與漢醫，形成多元醫療並存格局"]
                ]
              },
              trapAlert: "日治政府並非於1895年就立即立法全面禁止所有漢醫看診，而是透過發放限期執照、不再核發新照的方式逐步邊緣化漢醫。"
            }
          ],
          questions: [
            {
              id: "hist-h3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "14世紀中葉黑死病（鼠疫）席捲歐洲後，為防止外來船隻夾帶疫病入港，首創要求船隻在港外隔離40天（Quarantine 字源）之海港檢疫制度的城市為何？",
              options: [
                { label: "A", text: "威尼斯" },
                { label: "B", text: "柏林" },
                { label: "C", text: "莫斯科" },
                { label: "D", text: "馬德里" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "威尼斯是中世紀地中海貿易樞紐，面對隨商船而來的鼠疫，於14至15世紀實施40天（義大利語 quaranta）入港隔離檢疫。",
                  "此詞演變為現代英文的 Quarantine（檢疫隔離）。"
                ],
                conceptBasis: "黑死病與近代海港檢疫制度（Quarantine）的起源。",
                optionAnalysis: {
                  A: "正確：威尼斯（與鄰近拉古薩）為海港40天檢疫隔離制度的發源地。",
                  B: "錯誤：柏林為內陸城市，非中世紀地中海海港檢疫起源。",
                  C: "錯誤：莫斯科位於東歐內陸，與地中海檢疫制度無關。",
                  D: "錯誤：馬德里為西班牙內陸首都，14世紀尚未成為重要海港。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "1980年世界衛生組織（WHO）正式宣布人類透過全球跨國疫苗接種合作，徹底根除了哪一種致死率極高、歷史上曾重創歐亞與美洲原住民的傳染病？",
              options: [
                { label: "A", text: "流行性感冒" },
                { label: "B", text: "天花" },
                { label: "C", text: "愛滋病" },
                { label: "D", text: "登革熱" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "天花自1796年金納發明牛痘疫苗後逐步受控，二戰後WHO推動全球環狀接種計畫。",
                  "1980年WHO正式宣告全球根除天花，成為迄今唯一徹底消滅的人類傳染病。"
                ],
                conceptBasis: "WHO全球防疫合作史與1980年根除天花里程碑。",
                optionAnalysis: {
                  A: "錯誤：流感病毒變異快，至今仍每年季節性流行。",
                  B: "正確：天花於1980年經WHO宣告全球完全根除。",
                  C: "錯誤：愛滋病於1980年代初才被正式辨識，迄今尚未根除。",
                  D: "錯誤：登革熱由病媒蚊傳播，至今仍流行於熱帶與亞熱帶地區。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料判讀",
              stem: "1854年倫敦蘇活區爆發嚴重霍亂，醫師約翰・史諾（John Snow）將所有死亡病例標記在街道地圖上，發現病例高度集中於寬街（Broad Street）的一口公用水泵周圍；拆除水泵把手後，疫情迅速平息。此事件在醫學史上最大的意義為何？",
              options: [
                { label: "A", text: "證實了中世紀體液失衡理論是霍亂爆發的唯一原因" },
                { label: "B", text: "發明了第一款口服抗生素，直接治癒所有霍亂患者" },
                { label: "C", text: "以空間統計實證動搖「惡臭瘴氣說」，指出霍亂經污染飲水傳播並開啟現代流行病學" },
                { label: "D", text: "證明霍亂是由熱帶蚊蟲叮咬傳播，促使倫敦全面排乾泰晤士河" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "當時主流醫界深信霍亂是吸入惡臭空氣（瘴氣）所致。",
                  "史諾運用病例地圖（空間流行病學方法）鎖定受污染的寬街水泵，實證霍亂為水源傳染病，是現代流行病學的起點。"
                ],
                conceptBasis: "約翰・史諾倫敦霍亂地圖與現代流行病學誕生。",
                optionAnalysis: {
                  A: "錯誤：史諾的研究恰恰挑戰了傳統體液說與瘴氣說。",
                  B: "錯誤：盤尼西林遲至1928年才由弗萊明發現。",
                  C: "正確：透過地圖疫調證明水源傳染，撼動瘴氣說並奠定流行病學基礎。",
                  D: "錯誤：由蚊蟲傳播的是瘧疾與黃熱病，且倫敦不可能排乾泰晤士河。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣醫療史",
              stem: "日治初期臺灣總督府民政長官後藤新平推動一系列公共衛生建設，使臺灣在1920年代後粗死亡率明顯下降、人口加速成長。下列何者「不屬於」日治時期臺灣的公衛與醫療措施？",
              options: [
                { label: "A", text: "聘請英國衛生工程師巴爾頓規劃臺北自來水道與下水道系統" },
                { label: "B", text: "設立總督府醫學校培養本土西醫，並由警察與保甲執行定期清潔與檢疫" },
                { label: "C", text: "推行強制種痘、撲滅鼠疫與霍亂，並設立隔離病院管制傳染病" },
                { label: "D", text: "在1905年即全面開辦全民健康保險，讓全臺居民免費享有住院給付" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，要求找出不屬於日治時期的醫療措施。",
                  "臺灣的「全民健康保險」是在戰後1995年（民國84年）才正式開辦，日治時期並無全民健保。"
                ],
                conceptBasis: "日治臺灣現代公衛防疫體系與戰後全民健保的時間斷代。",
                optionAnalysis: {
                  A: "不選（敘述正確）：巴爾頓與濱野彌四郎規劃臺灣現代自來水與下水道工程。",
                  B: "不選（敘述正確）：醫學校培訓臺籍西醫、警察保甲落實基層衛生檢查為日治公衛核心。",
                  C: "不選（敘述正確）：種痘與隔離檢疫是日治壓制天花、鼠疫、霍亂的重要手段。",
                  D: "正確（本敘述錯誤）：全民健康保險於1995年開辦，不可能出現於1905年日治時期。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "哥倫布交換",
              stem: "16世紀西班牙征服者僅以數百名士兵便推翻人口數百萬的阿茲提克與印加帝國，現代歷史學者普遍指出「生物武器（舊大陸傳染病）」扮演決定性角色。這場疫病浩劫在世界史上進一步引發何種連鎖後果？",
              options: [
                { label: "A", text: "歐洲各國因美洲疫病過於致命而全面撤出美洲殖民地" },
                { label: "B", text: "美洲原住民勞動力崩潰，促使歐洲殖民者大規模自非洲輸入黑奴至美洲種植園與礦場" },
                { label: "C", text: "天花病毒自美洲首度傳入歐亞大陸，導致中國明朝立即亡國" },
                { label: "D", text: "促使西班牙國王在1550年於美洲全面建立免費現代公衛水道系統" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "美洲原住民因長期與歐亞非大陸隔離，對天花、麻疹毫無免疫，人口在百年內銳減八至九成。",
                  "為彌補美洲甘蔗園與銀礦嚴重短缺的勞動力，歐洲人展開長達三世紀的跨大西洋黑奴貿易。"
                ],
                conceptBasis: "哥倫布疫病交換與跨大西洋黑奴貿易的因果連鎖。",
                optionAnalysis: {
                  A: "錯誤：歐洲人對天花具一定免疫力，反而趁原住民崩潰加速擴張殖民。",
                  B: "正確：原住民勞力驟減是促成跨大西洋黑奴貿易激增的關鍵結構因素。",
                  C: "錯誤：天花是從舊大陸（歐亞非）傳入美洲，而非美洲傳入歐亞。",
                  D: "錯誤：現代公衛水道系統至19世紀工業化與細菌學發展後才出現。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "戰後公衛史",
              stem: "二戰後臺灣在1950至1960年代面臨嚴重的瘧疾威脅，最終於1965年獲得世界衛生組織（WHO）正式頒發「瘧疾根除登錄證書」，成為亞洲第一個根除瘧疾的地區。當年促成此成就的關鍵組合為何？",
              options: [
                { label: "A", text: "全面禁止民眾於夜間外出，並將所有稻田改建為乾燥沙漠" },
                { label: "B", text: "全靠民間寺廟迎神賽會驅逐瘟神，未使用任何現代化學藥物" },
                { label: "C", text: "結合美援資金、WHO技術指導、全島家戶噴灑DDT與基層衛生所追蹤投藥" },
                { label: "D", text: "臺灣已於1960年研發出全球首支單劑終身免疫的瘧疾基因疫苗" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "戰後臺灣在美援（農復會）與WHO技術顧問協助下，動員基層衛生所與民眾，對全島家戶室內牆面系統性噴灑DDT撲滅矮小瘧蚊，並配合血片篩檢與投藥。",
                  "1965年獲WHO認證為亞洲首個瘧疾根除區（當時尚未全面認知DDT生態毒性）。"
                ],
                conceptBasis: "戰後臺灣國際公衛合作與1965年根除瘧疾歷程。",
                optionAnalysis: {
                  A: "錯誤：臺灣並未禁止夜間外出或將稻田改為沙漠。",
                  B: "錯誤：根除瘧疾是高度系統化的現代公衛與科學防治工程。",
                  C: "正確：美援＋WHO技術＋DDT室內噴灑＋基層衛生所網絡是1965年根除瘧疾的關鍵。",
                  D: "錯誤：1960年代並無單劑終身免疫之瘧疾基因疫苗。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 若運用法國學者傅柯（Michel Foucault）的「生命政治（Biopolitics）」概念來分析日治時期臺灣的警察衛生檢查、定期大掃除、強制種痘與樂生療養院隔離政策，下列哪一項解讀最能切中核心？",
              options: [
                { label: "A", text: "國家權力透過現代醫學與公衛制度介入人民身體與人口管理，在降低死亡率的同時也強化了對被統治者的規訓與監控" },
                { label: "B", text: "顯示殖民政府完全放棄對人民日常生活的介入，將健康責任全數交給市場自由決定" },
                { label: "C", text: "代表前近代君主「公開斬首處決」的傳統懲罰方式在20世紀的全面回歸" },
                { label: "D", text: "證明醫療科技本身完全客觀中立，從未與任何殖民統治或社會標籤產生關聯" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "傅柯「生命政治」強調現代國家透過統計、公衛與醫療規訓來「管理生命」，將權力滲透進日常清潔、接種與隔離制度中。",
                  "日治臺灣公衛確實降低傳染病死亡率，但也藉由衛生警察與強制隔離（如漢生病患者隔離）達成細密的身體監控與殖民治理。"
                ],
                conceptBasis: "[超綱延伸] 傅柯生命政治與現代／殖民身體治理的雙面性。",
                optionAnalysis: {
                  A: "正確：同時指出生命政治「保護生命（降死亡率）」與「規訓監控」的雙重權力本質。",
                  B: "錯誤：生命政治恰恰是國家高度主動介入人口與身體管理，而非放任不管。",
                  C: "錯誤：公開處決屬前近代「主權奪命權力」，不同於現代生命政治。",
                  D: "錯誤：醫療與公衛制度常與殖民治理、污名化（如漢生病隔離）深度交織。"
                }
              }
            },
            {
              id: "hist-h3-1-u3-q8",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科探究",
              stem: "1921年臺籍西醫蔣渭水在《臺灣文化協會會報》發表〈臨床講義〉，以醫師看診病歷的格式，診斷「臺灣」罹患「知識營養不良症」，開立正規學校教育、圖書館與讀報社等處方。此史料最能反映日治臺灣醫療史的何種歷史意涵？",
              options: [
                { label: "A", text: "總督府醫學校禁止畢業生接觸任何報刊與文化活動" },
                { label: "B", text: "日治時期臺灣已經爆發大規模神經系統傳染病，迫使文化協會全面停辦講座" },
                { label: "C", text: "蔣渭水主張廢除所有西醫診所，全面回歸清代傳統符水與漢醫治療" },
                { label: "D", text: "殖民當局為培訓基層醫療人力而設的西醫教育，意外造就具高度社會聲望與現代診斷思維的臺籍知識分子，進而領導反殖民啟蒙運動" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "日治時期臺人就讀政治、法律科系受限，許多頂尖臺籍青年轉讀總督府醫學校，成為經濟獨立且具社會聲望的專業菁英。",
                  "蔣渭水〈臨床講義〉巧妙借用西醫「診斷—開藥」的話語框架批判殖民社會問題，展現殖民醫療教育的意外政治轉化。"
                ],
                conceptBasis: "日治臺籍西醫菁英與臺灣文化協會的社會啟蒙運動。",
                optionAnalysis: {
                  A: "錯誤：蔣渭水正是總督府醫學校畢業生並積極投入文化啟蒙。",
                  B: "錯誤：〈臨床講義〉是將臺灣社會擬人化為病人的政治文化隱喻，非真實神經傳染病。",
                  C: "錯誤：蔣渭水本人即執業西醫（大安醫院），並未主張回歸符水。",
                  D: "正確：準確指出殖民醫學校培育出的西醫菁英，如何以現代醫學思維轉化為社會改革力量。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "h3-2",
      semesterLabel: "三下",
      bookTitle: "選修歷史 II：科技、環境與藝術的歷史與史學方法",
      units: [
        {
          id: "h3-2-u1",
          gradeId: "h3",
          gradeLabel: "高三",
          semesterId: "h3-2",
          semesterLabel: "三下",
          bookLabel: "選修歷史II",
          track: "選修II",
          code: "Ch4",
          title: "科技變遷、能源轉型與環境史",
          subtitle: "印刷術／蒸汽機／電力／資訊革命、大加速時代與環境保育史、臺灣水利開發與環境運動",
          examTags: ["分科測驗", "能源轉型", "工業革命", "環境史", "臺灣環境運動"],
          summary:
            "從古騰堡活字印刷、蒸汽機煤炭時代、電力與石油內燃機到當代資訊革命，剖析科技與能源轉型如何重塑人類生產與生活節奏；接著檢視1950年代後「大加速時代」與《寂靜的春天》催生的全球環境保育運動，最後回顧臺灣從清代民間築圳、日治嘉南大圳到戰後工業化公害與反杜邦、反國光石化等本土環境運動的歷史轉折。",
          lessons: {
            basic: {
              focus: "掌握人類四波關鍵科技與能源轉型階段，以及近代環境保育運動的起點。",
              keyPoints: [
                {
                  heading: "四大科技與能源轉型世代",
                  content:
                    "15世紀中葉古騰堡改良金屬活字印刷術，大幅降低書籍成本，加速文藝復興、宗教改革與科學革命傳播。18世紀後期英國開啟「第一次工業革命」，以煤炭與瓦特改良蒸汽機取代人力畜力，帶動紡織工廠與鐵路運輸。19世紀末「第二次工業革命」進入電力、石油內燃機、鋼鐵與化工時代，出現福特流水線量產。20世紀後期則由半導體、網際網路與數位運算開啟「第三次（資訊）工業革命」。",
                  formula: "15C印刷術 → 18C末煤炭＋蒸汽機 → 19C末電力＋石油內燃機 → 20C末半導體＋資訊網路",
                  svgCaption: "近代四大科技與能源轉型世代演進表",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="四大科技與能源轉型圖">
  <defs>
    <marker id="hist-h3-2-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">近代四大科技變遷與能源轉型世代</text>
  <g class="svg-anno">
    <rect x="22" y="52" width="98" height="154" rx="7" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="71" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">15C 資訊先聲</text>
    <text x="71" y="98" text-anchor="middle" font-size="10.5" fill="#334155">古騰堡印刷術</text>
    <text x="71" y="122" text-anchor="middle" font-size="10" fill="#64748b">能源：人力水風</text>
    <text x="71" y="148" text-anchor="middle" font-size="10" fill="#334155">助推宗教改革</text>
    <text x="71" y="166" text-anchor="middle" font-size="10" fill="#334155">與科學革命</text>

    <line x1="120" y1="129" x2="132" y2="129" stroke="#475569" stroke-width="1.6" marker-end="url(#hist-h3-2-u1-b1-arr)"/>

    <rect x="134" y="52" width="98" height="154" rx="7" fill="#fee2e2" stroke="#ef4444"/>
    <text x="183" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">18C末 一工</text>
    <text x="183" y="98" text-anchor="middle" font-size="10.5" fill="#334155">瓦特蒸汽機</text>
    <text x="183" y="122" text-anchor="middle" font-size="10" fill="#b91c1c">能源：煤炭</text>
    <text x="183" y="148" text-anchor="middle" font-size="10" fill="#334155">工廠制、鐵路</text>
    <text x="183" y="166" text-anchor="middle" font-size="10" fill="#334155">與汽船興起</text>

    <line x1="232" y1="129" x2="244" y2="129" stroke="#475569" stroke-width="1.6" marker-end="url(#hist-h3-2-u1-b1-arr)"/>

    <rect x="246" y="52" width="98" height="154" rx="7" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="295" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">19C末 二工</text>
    <text x="295" y="98" text-anchor="middle" font-size="10.5" fill="#334155">電力與內燃機</text>
    <text x="295" y="122" text-anchor="middle" font-size="10" fill="#1d4ed8">能源：電＋石油</text>
    <text x="295" y="148" text-anchor="middle" font-size="10" fill="#334155">汽車、電報電話</text>
    <text x="295" y="166" text-anchor="middle" font-size="10" fill="#334155">流水線量產</text>

    <line x1="344" y1="129" x2="356" y2="129" stroke="#475569" stroke-width="1.6" marker-end="url(#hist-h3-2-u1-b1-arr)"/>

    <rect x="358" y="52" width="100" height="154" rx="7" fill="#ecfdf5" stroke="#10b981"/>
    <text x="408" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">20C末 資訊</text>
    <text x="408" y="98" text-anchor="middle" font-size="10.5" fill="#334155">半導體與網路</text>
    <text x="408" y="122" text-anchor="middle" font-size="10" fill="#047857">核能／再生能源</text>
    <text x="408" y="148" text-anchor="middle" font-size="10" fill="#334155">自動化、AI與</text>
    <text x="408" y="166" text-anchor="middle" font-size="10" fill="#334155">全球即時通訊</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">化石燃料突破傳統有機經濟的能量天花板，卻也帶來高碳排與氣候危機</text>
</svg>`
                },
                {
                  heading: "《寂靜的春天》與現代環境保育運動興起",
                  content:
                    "二戰後石化工業與合成農藥大量普及，1962年美國海洋生物學家瑞秋・卡森（Rachel Carson）出版《寂靜的春天》，揭露DDT等化學農藥透過食物鏈累積，導致鳥類消失與生態危機，震撼歐美社會，促成美國成立環保署（EPA）與1970年首屆「世界地球日」。此後國際環境合作從1972年斯德哥爾摩人類環境會議，進展至1987年《蒙特婁議定書》（禁用氟氯碳化物護臭氧層）、1997年《京都議定書》與2015年《巴黎協定》。",
                  formula: "1962《寂靜的春天》 → 1970世界地球日 → 1987蒙特婁議定書 → 2015巴黎協定",
                  svgCaption: "當代全球環境保育運動與國際氣候公約演進",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="現代環境保育運動時間軸">
  <defs>
    <marker id="hist-h3-2-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">現代全球環境保育與氣候治理里程碑</text>
  <line x1="34" y1="132" x2="446" y2="132" stroke="#059669" stroke-width="2.6" marker-end="url(#hist-h3-2-u1-b2-arr)"/>
  <circle cx="72" cy="132" r="5" fill="#059669"/>
  <circle cx="176" cy="132" r="5" fill="#0284c7"/>
  <circle cx="290" cy="132" r="5" fill="#d97706"/>
  <circle cx="402" cy="132" r="5" fill="#7c3aed"/>
  <g class="svg-anno">
    <text x="72" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1962 卡森</text>
    <text x="72" y="90" text-anchor="middle" font-size="10.5" fill="#334155">《寂靜的春天》</text>
    <text x="72" y="106" text-anchor="middle" font-size="10.5" fill="#334155">批判DDT農藥</text>

    <text x="176" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">1970–1972</text>
    <text x="176" y="178" text-anchor="middle" font-size="10.5" fill="#334155">首屆世界地球日</text>
    <text x="176" y="194" text-anchor="middle" font-size="10.5" fill="#334155">斯德哥爾摩會議</text>

    <text x="290" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1987 蒙特婁</text>
    <text x="290" y="90" text-anchor="middle" font-size="10.5" fill="#334155">管制氟氯碳化物</text>
    <text x="290" y="106" text-anchor="middle" font-size="10.5" fill="#334155">修補臭氧層破洞</text>

    <text x="402" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1997 / 2015</text>
    <text x="402" y="178" text-anchor="middle" font-size="10.5" fill="#334155">京都議定書至</text>
    <text x="402" y="194" text-anchor="middle" font-size="10.5" fill="#334155">巴黎協定減碳</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">環境史從早期「資源保育」轉向「生態系統整體永續與氣候正義」</text>
</svg>`
                }
              ],
              quickCheck: "1962 年瑞秋・卡森《寂靜的春天》揭露化學農藥 DDT 生態危害，成為當代環境保育運動的關鍵起點。"
            },
            standard: {
              focus: "比較臺灣水利開發史的組織演變，並掌握戰後臺灣環境運動與反公害抗爭的歷史脈絡。",
              keyPoints: [
                {
                  heading: "臺灣水利開發史：從民間合資到官營現代工程",
                  content:
                    "清代臺灣水利工程（如彰化八堡圳、臺北瑠公圳、高雄曹公圳）多由民間豪族出資或官民合辦，以傳統竹籠蛇籠攔水，主要灌溉河谷平原並收取水租。日治時期總督府為達成「工業日本、農業臺灣」目標，將水利收歸公共化並導入現代土木水泥技術，最著名為八田與一設計之「嘉南大圳」（1920–1930），配合烏山頭水庫與「三年輪作制」（水稻、甘蔗、雜糧輪作），使看天田化為良田，卻也納編農民配合糖廠原料採收區。",
                  formula: "清代民間築圳（八堡／瑠公／曹公） → 日治嘉南大圳（烏山頭水庫＋三年輪作） → 戰後多目標水庫",
                  svgCaption: "清代與日治時期臺灣水利工程體制比較",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="臺灣水利開發史演變圖">
  <defs>
    <marker id="hist-h3-2-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">臺灣水利開發與環境改造三階段</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="134" height="156" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="91" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">清代：民間築圳</text>
    <text x="34" y="94" font-size="10.5" fill="#334155">• 彰化八堡圳</text>
    <text x="34" y="116" font-size="10.5" fill="#334155">• 臺北瑠公圳</text>
    <text x="34" y="138" font-size="10.5" fill="#334155">• 高雄曹公圳</text>
    <text x="34" y="162" font-size="10" fill="#64748b">民間出資收水租</text>
    <text x="34" y="182" font-size="10" fill="#b45309">竹籠土石工法</text>

    <line x1="158" y1="126" x2="174" y2="126" stroke="#0284c7" stroke-width="2" marker-end="url(#hist-h3-2-u1-s1-arr)"/>

    <rect x="176" y="48" width="134" height="156" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="243" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">日治：嘉南大圳</text>
    <text x="186" y="94" font-size="10.5" fill="#334155">• 八田與一設計</text>
    <text x="186" y="116" font-size="10.5" fill="#334155">• 烏山頭水庫蓄水</text>
    <text x="186" y="138" font-size="10.5" fill="#334155">• 實施三年輪作制</text>
    <text x="186" y="162" font-size="10" fill="#64748b">水利公共化管理</text>
    <text x="186" y="182" font-size="10" fill="#1d4ed8">服務米糖殖民經濟</text>

    <line x1="310" y1="126" x2="326" y2="126" stroke="#0284c7" stroke-width="2" marker-end="url(#hist-h3-2-u1-s1-arr)"/>

    <rect x="328" y="48" width="128" height="156" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="392" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">戰後：多目標水庫</text>
    <text x="338" y="94" font-size="10.5" fill="#334155">• 石門、曾文水庫</text>
    <text x="338" y="116" font-size="10.5" fill="#334155">• 兼具灌溉發電防洪</text>
    <text x="338" y="138" font-size="10.5" fill="#334155">• 支援工業與都會</text>
    <text x="338" y="162" font-size="10" fill="#64748b">伴隨淤積與生態</text>
    <text x="338" y="182" font-size="10" fill="#047857">爭議（如美濃水庫）</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">水利設施改變地景與作物結構，也反映國家權力對自然資源的掌控</text>
</svg>`
                },
                {
                  heading: "戰後臺灣經濟奇蹟的環境代價與環保運動",
                  content:
                    "1960至1970年代臺灣全力衝刺工業化與重化工業，長期忽略環境管制，導致1980年代公害頻傳（如二仁溪廢五金戴奧辛污染、桃園觀音鎘米事件、高雄後勁五輕污染）。1986年彰化鹿港居民發起「反杜邦設廠運動」，成功迫使美商撤案，成為臺灣史上首次以地方公民動員阻止重大工業開發的里程碑。解嚴後環保運動走向制度化，促成《環境影響評估法》（1994）、反美濃水庫與2011年反國光石化（保護彰化大城濕地）等公民行動。",
                  formula: "重化工業公害（鎘米／廢五金） → 1986鹿港反杜邦 → 1994環評法 → 濕地保育與能源轉型",
                  svgCaption: "戰後臺灣環境運動從「受害自救」走向「預防性環評與保育」",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="戰後臺灣環境運動演進圖">
  <defs>
    <marker id="hist-h3-2-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">戰後臺灣環境運動演變與重要事件</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="132" height="154" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="90" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1980s初 公害自救</text>
    <text x="34" y="96" font-size="10.5" fill="#334155">• 桃園觀音鎘米</text>
    <text x="34" y="118" font-size="10.5" fill="#334155">• 二仁溪廢五金</text>
    <text x="34" y="140" font-size="10.5" fill="#334155">• 臺中大里三晃農藥</text>
    <text x="34" y="172" font-size="10" fill="#b91c1c">性質：事後受害抗議</text>

    <line x1="156" y1="125" x2="176" y2="125" stroke="#047857" stroke-width="2" marker-end="url(#hist-h3-2-u1-s2-arr)"/>

    <rect x="178" y="48" width="132" height="154" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="244" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1986 鹿港反杜邦</text>
    <text x="188" y="96" font-size="10.5" fill="#334155">• 設廠前預防動員</text>
    <text x="188" y="118" font-size="10.5" fill="#334155">• 我愛鹿港不要杜邦</text>
    <text x="188" y="140" font-size="10.5" fill="#334155">• 首度迫使外商撤案</text>
    <text x="188" y="172" font-size="10" fill="#b45309">性質：事前預防抗爭</text>

    <line x1="310" y1="125" x2="330" y2="125" stroke="#047857" stroke-width="2" marker-end="url(#hist-h3-2-u1-s2-arr)"/>

    <rect x="332" y="48" width="124" height="154" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="394" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">1994後 制度與保育</text>
    <text x="342" y="96" font-size="10.5" fill="#334155">• 1994 環評法施行</text>
    <text x="342" y="118" font-size="10.5" fill="#334155">• 反美濃水庫護客庄</text>
    <text x="342" y="140" font-size="10.5" fill="#334155">• 2011 反國光石化</text>
    <text x="342" y="172" font-size="10" fill="#047857">性質：公民參與永續</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">臺灣解嚴與環境運動相互激盪，促成「經濟發展」與「環境正義」的再平衡</text>
</svg>`
                }
              ],
              quickCheck: "1986 年彰化鹿港「反杜邦運動」是臺灣環保運動由「事後受害自救」轉向「事前預防設廠」的重要分水嶺。"
            },
            advanced: {
              focus: "引入「人類世與大加速時代」環境史觀點，並剖析科技發展的社會建構與數位落差。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 人類世（Anthropocene）與「大加速時代」",
                  content:
                    "環境史家麥克尼爾（J. R. McNeill）與大氣化學家克魯岑提出「人類世」與「大加速（Great Acceleration）」概念，指出自 1950 年代起，全球人口、化石能源消耗、合成氮肥（哈伯法）、塑膠產量與大氣二氧化碳濃度皆呈指數型飆升，人類活動已取代自然地質作用成為主導地球系統變遷的力量。環境史因此主張打破「自然是靜止背景」的假設，將氣候、土壤與物種納入歷史行動者。",
                  formula: "1950s大加速（化石能源＋哈伯法氮肥＋塑膠＋核試） → 人類成為地質級環境改變力量",
                  svgCaption: "[超綱延伸] 1950年代後「大加速時代」多項地球指標指數攀升示意",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="大加速時代指標攀升曲線圖">
  <defs>
    <marker id="hist-h3-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 「大加速時代（1950s起）」環境衝擊曲線</text>
  <line x1="60" y1="205" x2="60" y2="48" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-2-u1-a1-arr)"/>
  <line x1="60" y1="205" x2="295" y2="205" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-2-u1-a1-arr)"/>
  <line x1="185" y1="54" x2="185" y2="205" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
  <path d="M68,196 Q140,192 185,180 T240,115 T280,58" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <path d="M68,198 Q145,195 185,186 T245,132 T284,78" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <g class="svg-anno">
    <text x="54" y="54" text-anchor="end" font-size="10.5" fill="#334155">強度</text>
    <text x="80" y="220" text-anchor="middle" font-size="10" fill="#475569">1750</text>
    <text x="185" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">1950 拐點</text>
    <text x="276" y="220" text-anchor="middle" font-size="10" fill="#475569">2020</text>
    <text x="242" y="64" font-size="10" font-weight="700" fill="#dc2626">CO2與能耗</text>
    <text x="245" y="96" font-size="10" font-weight="700" fill="#2563eb">塑膠與人口</text>

    <rect x="310" y="52" width="148" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="384" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">大加速核心推力</text>
    <text x="320" y="96" font-size="10.5" fill="#334155">• 石油與煤炭暴增</text>
    <text x="320" y="118" font-size="10.5" fill="#334155">• 哈伯法化學氮肥</text>
    <text x="320" y="140" font-size="10.5" fill="#334155">• 塑膠與合成材料</text>
    <text x="320" y="162" font-size="10.5" fill="#334155">• 全球消費與航空</text>
    <text x="384" y="192" text-anchor="middle" font-size="10" fill="#b91c1c">人類活動＝地質力量</text>
  </g>
  <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">環境史強調人類經濟繁榮與地球承載力之間的雙向互動</text>
</svg>`
                },
                {
                  heading: "生態帝國主義與開發中國家的環境正義",
                  content:
                    "史家克羅斯比（Alfred Crosby）提出「生態帝國主義」，指出歐洲人在溫帶殖民地（如北美、澳紐）的成功，仰賴歐亞作物品種、家畜、雜草與病原體組成的「生態包裹」重塑當地地景。當代全球化則衍生新的「環境不正義」：高污染產業與電子廢棄物往往外移至開發中國家，且歷史累計碳排最少的島嶼與南方國家卻承受最嚴重的氣候變遷海平面上升衝擊，引發「共同但有區別的責任」之國際談判爭議。",
                  formula: "生態帝國主義（溫帶物種置換） → 當代環境正義（污染外移／氣候責任不對等）",
                  svgCaption: "從歷史「生態帝國主義」到當代「全球環境正義」課題",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="生態帝國主義與環境正義圖">
  <defs>
    <marker id="hist-h3-2-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">生態帝國主義與當代全球環境正義</text>
  <g class="svg-anno">
    <rect x="24" y="50" width="204" height="156" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="126" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">16–19C 生態帝國主義</text>
    <text x="36" y="96" font-size="10.5" fill="#334155">• 學者：克羅斯比（Crosby）</text>
    <text x="36" y="118" font-size="10.5" fill="#334155">• 歐亞小麥、牛馬、雜草與</text>
    <text x="36" y="136" font-size="10.5" fill="#334155">  病菌改造溫帶新歐洲</text>
    <text x="36" y="160" font-size="10.5" fill="#334155">• 單一經濟作物（糖、橡膠）</text>
    <text x="36" y="180" font-size="10.5" fill="#334155">  破壞熱帶原生生態</text>

    <line x1="228" y1="128" x2="250" y2="128" stroke="#b45309" stroke-width="2" marker-end="url(#hist-h3-2-u1-a2-arr)"/>

    <rect x="252" y="50" width="204" height="156" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="354" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">當代全球環境正義</text>
    <text x="264" y="96" font-size="10.5" fill="#334155">• 高污染與電子垃圾外移</text>
    <text x="264" y="118" font-size="10.5" fill="#334155">• 歷史累計碳排集中北方</text>
    <text x="264" y="140" font-size="10.5" fill="#334155">• 低排島國先受海平面威脅</text>
    <text x="264" y="164" font-size="10.5" fill="#334155">• 爭論：共同但有區別責任</text>
    <text x="264" y="186" font-size="10" fill="#b91c1c">※ 氣候損失與損害基金議題</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">環境問題往往與南北貧富差距、殖民歷史結構緊密相連</text>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 1950 年代後的「大加速時代」顯示人類能耗、氮肥與碳排呈指數飆升，使人類活動成為主導地球系統變遷的力量。"
            }
          },
          confusions: [
            {
              title: "第一次工業革命 vs 第二次工業革命核心特徵對照",
              compareTable: {
                headers: ["比較項目", "第一次工業革命（18世紀末–19世紀中）", "第二次工業革命（19世紀末–20世紀初）"],
                rows: [
                  ["發源與重心", "英國一枝獨秀，從紡織業起步", "德國、美國領先，重工業與化學工業為主"],
                  ["能源與動力", "煤炭 ＋ 瓦特蒸汽機", "電力 ＋ 石油內燃機"],
                  ["技術來源", "多為工匠經驗改良，科學與技術結合尚淺", "高度仰賴大學實驗室與科學理論（電磁、有機化學）"]
                ]
              },
              trapAlert: "汽車內燃機、電話、電燈與流水線皆屬「第二次工業革命」，切勿誤歸為18世紀末的第一次工業革命。"
            },
            {
              title: "《蒙特婁議定書》vs《京都議定書》／《巴黎協定》管制目標",
              compareTable: {
                headers: ["國際公約", "簽署年份", "核心管制目標"],
                rows: [
                  ["蒙特婁議定書", "1987年", "禁用氟氯碳化物（CFCs），保護平流層臭氧層（成效極佳）"],
                  ["京都議定書", "1997年", "對已開發國家設定具法律約束力的溫室氣體減排目標"],
                  ["巴黎協定", "2015年", "全球各國皆須提出國家自定貢獻（NDC），力拼升溫控制在1.5°C–2°C內"]
                ]
              },
              trapAlert: "臭氧層破洞（蒙特婁議定書）與全球暖化減碳（京都／巴黎協定）是兩組不同議題，考題常刻意混淆。"
            }
          ],
          questions: [
            {
              id: "hist-h3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "1962年美國生物學家瑞秋・卡森出版一部震撼全球的環境科普名著，揭露DDT等合成化學農藥對鳥類與生態食物鏈的毀滅性影響，直接催生現代環境保育運動。該書書名為下列何者？",
              options: [
                { label: "A", text: "《寂靜的春天》" },
                { label: "B", text: "《物種起源》" },
                { label: "C", text: "《國富論》" },
                { label: "D", text: "《第二性》" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1962年瑞秋・卡森（Rachel Carson）出版《寂靜的春天》（Silent Spring），描繪因過度噴灑DDT而聽不見鳥鳴的春天。",
                  "該書喚醒大眾環保意識，促使美國禁用DDT並設立環境保護署。"
                ],
                conceptBasis: "瑞秋・卡森《寂靜的春天》與現代環保運動興起。",
                optionAnalysis: {
                  A: "正確：《寂靜的春天》為1962年現代環境保育運動的開山之作。",
                  B: "錯誤：《物種起源》為1859年達爾文闡述演化論的著作。",
                  C: "錯誤：《國富論》為1776年亞當・斯密的古典經濟學著作。",
                  D: "錯誤：《第二性》為1949年西蒙・波娃的女性主義名著。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "1986年彰化縣鹿港鎮居民發起大規模抗議，打出「我愛鹿港，不要杜邦」口號，最終迫使美國杜邦公司取消二氧化鈦設廠計畫。這場運動在臺灣環境史上的關鍵地位為何？",
              options: [
                { label: "A", text: "是清代臺灣最早的民間合資築圳抗爭" },
                { label: "B", text: "標誌臺灣環保運動首度從「事後公害救濟」轉向「事前預防高污染設廠」" },
                { label: "C", text: "促成臺灣全面禁止所有外商企業在臺投資設廠" },
                { label: "D", text: "直接導致臺灣在1986年當年度立即停用所有燃煤電廠" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1980年代初期臺灣公害抗爭多是在居民受害（如鎘米、農藥廠毒氣）後才發起自救。",
                  "1986年鹿港反杜邦運動則在工廠動工前便結合地方文史與環保意識成功擋下設廠，成為臺灣反公害運動的分水嶺。"
                ],
                conceptBasis: "1986年鹿港反杜邦運動與戰後臺灣環境運動轉型。",
                optionAnalysis: {
                  A: "錯誤：鹿港反杜邦發生於1986年戒嚴末期，非清代築圳。",
                  B: "正確：首度於設廠前透過公民動員成功預防污染，開啟臺灣事前環保抗爭模式。",
                  C: "錯誤：臺灣並未禁止所有外商投資，而是推動更嚴格的環境影響評估。",
                  D: "錯誤：1986年並未停用所有燃煤電廠。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣水利史",
              stem: "比較清代「彰化八堡圳」與日治時期「嘉南大圳」兩項重大水利工程，下列哪一項差異分析最為正確？",
              options: [
                { label: "A", text: "八堡圳由日本技師八田與一設計；嘉南大圳由清代施世榜出資興建" },
                { label: "B", text: "八堡圳全面採用鋼筋混凝土水庫；嘉南大圳完全未興建任何蓄水設施" },
                { label: "C", text: "八堡圳由民間豪族主導投資並收取水租；嘉南大圳則由殖民政府主導公共化，並配合三年輪作制兼顧米糖生產" },
                { label: "D", text: "兩者皆只種植單一稻米作物，嚴格禁止農民在灌區內種植甘蔗" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "清代八堡圳由施世榜出資、引濁水溪水灌溉，屬民間資本投資經營並收水租。",
                  "日治嘉南大圳由總督府與水利組合主導、八田與一設計（配烏山頭水庫），並實施水稻、甘蔗、雜糧「三年輪作制」以平均分配水源並配合新式糖廠。"
                ],
                conceptBasis: "清代民間築圳與日治官營嘉南大圳的組織與經濟目標差異。",
                optionAnalysis: {
                  A: "錯誤：人物與時代正好完全顛倒。",
                  B: "錯誤：清代採傳統竹籠蛇籠引水，日治嘉南大圳才建有烏山頭水庫（半水力填築壩）。",
                  C: "正確：精準對比民間水租體制與日治公共水利、三年輪作制之差異。",
                  D: "錯誤：嘉南大圳三年輪作制刻意將甘蔗納入輪作以供應製糖會社原料。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "工業革命比較",
              stem: "關於18世紀末「第一次工業革命」與19世紀末「第二次工業革命」的比較，下列敘述何者「錯誤」？",
              options: [
                { label: "A", text: "第一次工業革命以煤炭與蒸汽機為核心動力，並由英國棉紡織業率先起飛" },
                { label: "B", text: "第二次工業革命以電力、石油內燃機與化學工業為核心，德國與美國扮演重要領航角色" },
                { label: "C", text: "第二次工業革命較第一次更高度依賴近代科學實驗室理論與技術的緊密結合" },
                { label: "D", text: "第一次工業革命已廣泛使用電動馬達、汽車流水線與無線電廣播來組織工廠生產" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤者。",
                  "電動馬達、汽車（內燃機）流水線與無線電皆為19世紀末至20世紀初「第二次工業革命」的產物，不屬於第一次工業革命。"
                ],
                conceptBasis: "第一、二次工業革命能源動力與科技特徵辨析。",
                optionAnalysis: {
                  A: "不選（敘述正確）：英國紡織業、煤炭與蒸汽機為第一次工業革命典型標誌。",
                  B: "不選（敘述正確）：德美在電力、石化與內燃機領域於19世紀末超越英國。",
                  C: "不選（敘述正確）：電磁學與有機化學理論直接帶動第二次工業革命。",
                  D: "正確（本敘述錯誤）：電動馬達、汽車流水線與無線電屬於第二次工業革命，而非第一次。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "環境公約",
              stem: "1987年國際社會簽署的一項環境公約，透過分階段全面淘汰冷媒與噴霧劑中的氟氯碳化物（CFCs），成功阻止平流層臭氧層持續擴大破洞，被公認為史上執行最成功的國際環境條約。此條約為何？",
              options: [
                { label: "A", text: "《蒙特婁議定書》" },
                { label: "B", text: "《凡爾賽條約》" },
                { label: "C", text: "《羅馬規約》" },
                { label: "D", text: "《關稅暨貿易總協定》" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "1987年《蒙特婁議定書》針對破壞臭氧層的氟氯碳化物（CFCs）訂定嚴格淘汰時程，獲全球各國普遍批准落實。",
                  "近年觀測顯示南極臭氧層破洞正逐步復原。"
                ],
                conceptBasis: "1987年《蒙特婁議定書》與國際環境治理史。",
                optionAnalysis: {
                  A: "正確：《蒙特婁議定書》專門管制CFCs以保護臭氧層。",
                  B: "錯誤：《凡爾賽條約》為1919年一次大戰戰後和約。",
                  C: "錯誤：《羅馬規約》為1998年設立國際刑事法院的條約。",
                  D: "錯誤：GATT為1947年推動國際自由貿易降稅的協定。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "印刷術影響",
              stem: "15世紀中葉德意志工匠古騰堡改良金屬活字印刷術與印刷機，在隨後一世紀內徹底改變歐洲的知識傳播結構。下列哪一項歷史事件與古騰堡印刷術的普及「關聯最直接」？",
              options: [
                { label: "A", text: "羅馬帝國在西元前1世紀統一地中海盆地" },
                { label: "B", text: "馬丁・路德的〈九十五條論綱〉與德文聖經在數週內傳遍德意志，引爆宗教改革" },
                { label: "C", text: "蒙古帝國在13世紀建立橫跨歐亞的驛站系統" },
                { label: "D", text: "埃及古王國興建吉薩大金字塔" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "古騰堡活字印刷術約在1450年代問世，使小冊子與聖經得以廉價大量印製。",
                  "1517年馬丁・路德提出宗教改革主張後，其論綱與德文版《聖經》藉印刷術迅速擴散，使教廷無法像中世紀般輕易封鎖異端思想。"
                ],
                conceptBasis: "15世紀古騰堡印刷術與16世紀宗教改革、知識革命的因果關係。",
                optionAnalysis: {
                  A: "錯誤：時間早於古騰堡印刷術一千五百年以上。",
                  B: "正確：印刷術是1517年宗教改革迅速燎原的關鍵媒介科技。",
                  C: "錯誤：13世紀蒙古西征早於古騰堡約兩百年。",
                  D: "錯誤：古埃及金字塔建於西元前26世紀，完全無關。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 環境史學者麥克尼爾將1950年以來的世界史稱為「大加速時代（The Great Acceleration）」，認為人類已進入「人類世」。下列哪一組指標變化最能支撐此一史學論斷？",
              options: [
                { label: "A", text: "全球人口自1950年起持續大幅負成長，農田全面退回原始森林" },
                { label: "B", text: "化石燃料使用量自1950年起歸零，各國全數改回水車與風車生產" },
                { label: "C", text: "1950年後全球一次能源消耗、化學氮肥施用、塑膠產量與大氣二氧化碳濃度皆出現近乎垂直的指數級攀升" },
                { label: "D", text: "地球大氣與海洋化學組成自1950年以來完全維持冰河時期的靜止狀態" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "「大加速」是指二戰後（1950年起）人類社會經濟活動與地球系統指標同步呈現戲劇性的指數成長曲線。",
                  "石油與煤炭消耗、哈伯法合成氮肥、塑膠微粒與CO2濃度激增，使人類成為地質尺度的改變力量。"
                ],
                conceptBasis: "[超綱延伸] 環境史「大加速時代」與「人類世」核心證據。",
                optionAnalysis: {
                  A: "錯誤：1950年後全球人口由25億暴增至逾80億，非負成長。",
                  B: "錯誤：1950年後反而是石油與煤炭消耗暴增的高峰期。",
                  C: "正確：精準描述大加速時代多項地球與社經指標同步指數攀升的實證特徵。",
                  D: "錯誤：大氣CO2濃度與海洋酸化程度在1950年後發生劇烈變動。"
                }
              }
            },
            {
              id: "hist-h3-2-u1-q8",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科探究",
              stem: "在聯合國氣候變遷談判中，許多開發中國家與太平洋小島國強烈主張落實「共同但有區別的責任」並設立氣候「損失與損害基金」。從環境史與全球史的視角分析，其核心歷史論據為何？",
              options: [
                { label: "A", text: "開發中國家在18至19世紀是最早發動燃煤工業革命的地區" },
                { label: "B", text: "太平洋小島國擁有全球最多重化工業與化石能源蘊藏" },
                { label: "C", text: "氣候變遷純屬太陽黑子週期變化，與工業革命以來的碳排放無關" },
                { label: "D", text: "歐美等早期工業化國家在過去兩百年間累積了絕大部分歷史碳排放並藉此致富，卻由歷史排放極低的脆弱國家率先承擔海平面上升與極端氣候代價" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "全球環境正義強調「歷史累計碳排責任」與「氣候衝擊脆弱度」的高度不對稱。",
                  "早期工業化國家自18世紀末累積大量溫室氣體並取得經濟優勢，而低排的島嶼與南方國家卻承受最迫切的生存威脅，故主張已開發國家應提供減碳資金與氣候補償。"
                ],
                conceptBasis: "全球環境正義與氣候談判中的歷史責任不對等。",
                optionAnalysis: {
                  A: "錯誤：18至19世紀最早發動工業革命的是英國與歐美先進國。",
                  B: "錯誤：太平洋小島國工業規模極小、碳排微乎其微。",
                  C: "錯誤：氣候科學與環境史共識確認近代暖化主因是人為溫室氣體排放。",
                  D: "正確：完整點出歷史累計碳排與當代受害程度不對等的核心環境正義論據。"
                }
              }
            }
          ]
        },
        {
          id: "h3-2-u2",
          gradeId: "h3",
          gradeLabel: "高三",
          semesterId: "h3-2",
          semesterLabel: "三下",
          bookLabel: "選修歷史II",
          track: "選修II",
          code: "Ch5",
          title: "物質文化、貿易商品與跨文化藝術史",
          subtitle: "茶葉／糖／白銀／香料與世界史、東西方繪畫建築流派交融、臺灣美術史與文化資產保存",
          examTags: ["分科測驗", "白銀貿易", "糖茶香料", "跨文化藝術", "臺灣美術史"],
          summary:
            "以「物」的流動串聯全球史：解析香料、美洲白銀、蔗糖與中國茶葉如何編織16至19世紀跨洋貿易網並牽動帝國興衰與社會變遷；進而探討文藝復興至印象派、浮世繪「日本主義」等東西方藝術與建築跨文化交融，最後聚焦日治官展（臺展／府展）下的臺灣美術史與當代文化資產保存觀念演進。",
          lessons: {
            basic: {
              focus: "掌握白銀、香料、蔗糖與茶葉四大跨國商品如何連結16至19世紀全球貿易網絡。",
              keyPoints: [
                {
                  heading: "香料、白銀與大帆船貿易全球化",
                  content:
                    "15至16世紀歐洲對東南亞摩鹿加群島（香料群島）丁香、肉豆蔻與胡椒的渴求，驅動大航海時代。西班牙在美洲（墨西哥與秘魯波托西）開採巨量白銀，經由「馬尼拉大帆船貿易」橫渡太平洋，換取中國絲綢、瓷器與茶葉；明代「一條鞭法」以白銀納稅，更使中國成為全球白銀最終吸納地（白銀帝國），正式串聯歐、亞、美三大洲的早期全球化。",
                  formula: "美洲波托西白銀 → 馬尼拉大帆船 → 明清中國（一條鞭法） ⇄ 絲綢、瓷器、茶葉",
                  svgCaption: "16–18世紀白銀與商品流動的早期全球化網絡",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="16至18世紀全球白銀與商品貿易網">
  <defs>
    <marker id="hist-h3-2-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0369a1"/>
    </marker>
    <marker id="hist-h3-2-u2-b1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">16–18世紀跨洋商品與白銀流動網絡</text>
  <g class="svg-anno">
    <rect x="24" y="54" width="118" height="72" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="83" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">美洲（西屬）</text>
    <text x="83" y="98" text-anchor="middle" font-size="10.5" fill="#334155">波托西／墨西哥</text>
    <text x="83" y="114" text-anchor="middle" font-size="10" fill="#b45309">盛產白銀、蔗糖</text>

    <rect x="180" y="150" width="120" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">歐洲（西／荷／英）</text>
    <text x="240" y="192" text-anchor="middle" font-size="10.5" fill="#334155">消費香料、糖與茶</text>
    <text x="240" y="208" text-anchor="middle" font-size="10" fill="#1d4ed8">東印度公司運轉</text>

    <rect x="338" y="54" width="118" height="72" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="397" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">東亞與東南亞</text>
    <text x="397" y="98" text-anchor="middle" font-size="10.5" fill="#334155">中國絲瓷茶＋香料</text>
    <text x="397" y="114" text-anchor="middle" font-size="10" fill="#047857">一條鞭法吸納白銀</text>

    <line x1="142" y1="80" x2="334" y2="80" stroke="#0369a1" stroke-width="2" marker-end="url(#hist-h3-2-u2-b1-arr)"/>
    <text x="238" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">馬尼拉大帆船（白銀東流）</text>

    <line x1="338" y1="102" x2="146" y2="102" stroke="#b45309" stroke-width="2" marker-end="url(#hist-h3-2-u2-b1-arr2)"/>
    <text x="238" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">絲綢、瓷器、茶葉西輸</text>

    <line x1="110" y1="126" x2="180" y2="162" stroke="#0369a1" stroke-width="1.6" marker-end="url(#hist-h3-2-u2-b1-arr)"/>
    <line x1="370" y1="126" x2="300" y2="162" stroke="#b45309" stroke-width="1.6" marker-end="url(#hist-h3-2-u2-b1-arr2)"/>
  </g>
  <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">單一日常商品的跨洲供需，深刻串聯起美洲礦場、非洲奴隸與亞洲手工業</text>
</svg>`
                },
                {
                  heading: "蔗糖、茶葉與近代資本主義日常生活",
                  content:
                    "17至18世紀，原屬貴族奢侈品的蔗糖因加勒比海黑奴種植園大量生產而降價，與自中國進口的茶葉結合，形成英國工人的日常「加糖紅茶」——既補充高工時熱量又減少飲水生病，成為工業革命的「無產階級能量飲」。而英國為扭轉購茶對華龐大白銀逆差，將印度鴉片輸入中國，引爆1840年鴉片戰爭，並於19世紀中後期將茶樹移植印度阿薩姆與錫蘭，徹底改寫全球茶業版圖。",
                  formula: "加勒比海黑奴種植園（糖） ＋ 中國武夷茶 → 英國工業工人熱量來源 → 鴉片逆差與殖民茶園",
                  svgCaption: "糖與茶如何串起黑奴貿易、工業革命與鴉片戰爭",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="糖與茶串聯世界史因果圖">
  <defs>
    <marker id="hist-h3-2-u2-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">一杯「加糖紅茶」背後的全球史連鎖</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="132" height="76" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="90" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">加勒比海蔗糖</text>
    <text x="90" y="88" text-anchor="middle" font-size="10" fill="#334155">非洲黑奴種植園</text>
    <text x="90" y="106" text-anchor="middle" font-size="10" fill="#b45309">糖價大跌平民化</text>

    <rect x="24" y="138" width="132" height="76" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="90" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">中國茶葉輸出</text>
    <text x="90" y="178" text-anchor="middle" font-size="10" fill="#334155">英東印度公司專賣</text>
    <text x="90" y="196" text-anchor="middle" font-size="10" fill="#047857">造成英對華白銀逆差</text>

    <line x1="156" y1="86" x2="188" y2="116" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-b2-arr)"/>
    <line x1="156" y1="176" x2="188" y2="146" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-b2-arr)"/>

    <rect x="192" y="86" width="116" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="250" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">英國日常茶飲</text>
    <text x="250" y="132" text-anchor="middle" font-size="10" fill="#334155">工人提神與熱量</text>
    <text x="250" y="150" text-anchor="middle" font-size="10" fill="#334155">支撐工業化作息</text>

    <line x1="308" y1="131" x2="332" y2="131" stroke="#475569" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-b2-arr)"/>

    <rect x="336" y="64" width="120" height="134" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="396" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">帝國擴張連鎖</text>
    <text x="396" y="112" text-anchor="middle" font-size="10" fill="#334155">• 輸印鴉片平衡逆差</text>
    <text x="396" y="134" text-anchor="middle" font-size="10" fill="#334155">• 1840 鴉片戰爭</text>
    <text x="396" y="156" text-anchor="middle" font-size="10" fill="#334155">• 印度／錫蘭移植</text>
    <text x="396" y="174" text-anchor="middle" font-size="10" fill="#b91c1c">  打破中國茶業獨占</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">臺灣開港後亦以「茶、糖、樟腦」納入此全球消費市場（如大稻埕烏龍茶）</text>
</svg>`
                }
              ],
              quickCheck: "16 至 18 世紀美洲白銀經馬尼拉大帆船與歐洲流入中國換取絲瓷茶；英國則因茶葉貿易逆差衍生三角鴉片貿易並移植茶樹至印度。"
            },
            standard: {
              focus: "辨析東西方跨文化藝術建築交融，並理解日治臺灣美術史與現代文化資產保存理念。",
              keyPoints: [
                {
                  heading: "東西方繪畫與建築的跨文化交融",
                  content:
                    "藝術史並非孤立發展，而是跨文化對話的結晶。18世紀歐洲上層掀起「中國風（Chinoiserie）」，模仿青花瓷與洛可可園林；同時清宮傳教士畫家郎世寧結合西洋焦點透視、明暗法與中國工筆畫風。19世紀下半葉日本浮世繪傳入歐洲，其平塗色塊、大膽截景與非對稱構圖深深啟發梵谷、莫內等印象派與後印象派畫家，形成「日本主義（Japonisme）」浪潮。建築上則從歌德、巴洛克、新古典演變至20世紀包浩斯現代主義（形隨機能）。",
                  formula: "18C歐洲中國風 ⇄ 清宮郎世寧中西合璧 ／ 19C浮世繪 → 歐洲印象派「日本主義」",
                  svgCaption: "18–20世紀東西方藝術與建築跨文化互動光譜",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="東西方跨文化藝術交融圖">
  <defs>
    <marker id="hist-h3-2-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">近代東西方藝術與建築跨文化雙向交流</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="136" height="156" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="92" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">18C 中西互鑑</text>
    <text x="34" y="94" font-size="10.5" fill="#334155">• 歐洲「中國風」</text>
    <text x="34" y="112" font-size="10" fill="#64748b">  青花瓷與洛可可</text>
    <text x="34" y="136" font-size="10.5" fill="#334155">• 清宮郎世寧畫風</text>
    <text x="34" y="154" font-size="10" fill="#64748b">  透視明暗＋工筆</text>
    <text x="34" y="182" font-size="10" fill="#b45309">宮廷與瓷器貿易帶動</text>

    <line x1="160" y1="126" x2="174" y2="126" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-s1-arr)"/>

    <rect x="176" y="48" width="136" height="156" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>
    <text x="244" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">19C末 日本主義</text>
    <text x="186" y="94" font-size="10.5" fill="#334155">• 浮世繪傳入巴黎</text>
    <text x="186" y="114" font-size="10.5" fill="#334155">• 平塗色塊與截景</text>
    <text x="186" y="134" font-size="10.5" fill="#334155">• 啟發莫內、梵谷</text>
    <text x="186" y="154" font-size="10.5" fill="#334155">• 攝影發明促使繪畫</text>
    <text x="186" y="172" font-size="10" fill="#6d28d9">  擺脫單純寫實模仿</text>

    <line x1="312" y1="126" x2="326" y2="126" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-s1-arr)"/>

    <rect x="328" y="48" width="128" height="156" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="392" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">20C 現代主義</text>
    <text x="338" y="94" font-size="10.5" fill="#334155">• 德國包浩斯學派</text>
    <text x="338" y="114" font-size="10.5" fill="#334155">• 「形隨機能」原則</text>
    <text x="338" y="134" font-size="10.5" fill="#334155">• 鋼筋混凝土與玻璃</text>
    <text x="338" y="154" font-size="10.5" fill="#334155">• 去除繁複古典裝飾</text>
    <text x="338" y="182" font-size="10" fill="#1d4ed8">重塑當代都會天際線</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">照相術普及與跨文化接觸，共同推動現代藝術走向光影、抽象與機能美學</text>
</svg>`
                },
                {
                  heading: "臺灣美術史（臺展三少年）與文化資產保存",
                  content:
                    "日治時期日籍教師石川欽一郎引進西洋水彩與寫生，1927年總督府開辦「臺灣美術展覽會（臺展）」（後改府展），分東洋畫（膠彩）與西洋畫兩部，鼓勵描繪「地方色彩（鄉土風貌）」。首屆臺展東洋畫部由三位臺灣年輕畫家——林玉山、陳進、郭雪湖——入選，史稱「臺展三少年」；西洋畫則有陳澄波（嘉義街外）、黃土水（雕塑《甘露水》）等巨擘。當代文化資產保存也從早期僅重視「帝王宮殿古蹟」，擴展至1972年聯合國《世界遺產公約》與臺灣《文資法》下的常民歷史建築、聚落與無形文化資產。",
                  formula: "石川欽一郎水彩啟蒙 → 1927臺展（東洋／西洋畫＋地方色彩） → 臺展三少年＆陳澄波／黃土水",
                  svgCaption: "日治臺灣美術運動與現代文化資產保存觀念演進",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="臺灣美術史與文化資產保存圖">
  <defs>
    <marker id="hist-h3-2-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">臺灣美術史代表流派與文化資產保存理念</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="210" height="156" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="129" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">日治臺灣美術（1927臺展起）</text>
    <text x="36" y="94" font-size="10.5" fill="#334155">• 東洋畫（膠彩）：林玉山、陳進、</text>
    <text x="36" y="112" font-size="10.5" fill="#334155">  郭雪湖（「臺展三少年」）</text>
    <text x="36" y="136" font-size="10.5" fill="#334155">• 西洋油畫：陳澄波、李梅樹</text>
    <text x="36" y="158" font-size="10.5" fill="#334155">• 現代雕塑：黃土水《甘露水》</text>
    <text x="36" y="186" font-size="10" fill="#047857">特色：寫生入畫、捕捉臺灣地方色彩</text>

    <line x1="234" y1="126" x2="250" y2="126" stroke="#0f766e" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-s2-arr)"/>

    <rect x="252" y="48" width="204" height="156" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="354" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">文化資產保存觀念演進</text>
    <text x="264" y="94" font-size="10.5" fill="#334155">• 早期：偏重宏偉宮殿與古蹟</text>
    <text x="264" y="116" font-size="10.5" fill="#334155">• 1972 UNESCO 世界遺產公約</text>
    <text x="264" y="138" font-size="10.5" fill="#334155">• 擴及常民街屋、工業遺址</text>
    <text x="264" y="160" font-size="10.5" fill="#334155">• 納無形文資（戲曲、祭典）</text>
    <text x="264" y="186" font-size="10" fill="#1d4ed8">原則：修舊如舊與活化再利用</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">戰後林玉山與本土畫家推動正統國畫論戰，見證政治認同與藝術美學的互動</text>
</svg>`
                }
              ],
              quickCheck: "1927 年首屆「臺展」東洋畫部入選的林玉山、陳進、郭雪湖合稱「臺展三少年」；19 世紀歐洲印象派則深受日本浮世繪「日本主義」啟發。"
            },
            advanced: {
              focus: "探討物質文化史的「物的社會生命」視角，以及殖民建築權力象徵與文資保存爭議。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 物質文化史與阿帕杜萊「物的社會生命」",
                  content:
                    "人類學家阿帕杜萊（Arjun Appadurai）提出「物的社會生命（The Social Life of Things）」，主張器物與商品在不同時空流轉時，其文化意義會不斷被重新定義。例如中國明清青花瓷原本是日常或宮廷用器，流傳至17世紀荷蘭後被鑲上銀框成為貴族炫耀財富的珍玩，進入20世紀博物館又化為「國寶」；同樣地，日治時期具殖民統治象徵的「總督府」建築，在戰後轉化為中華民國「總統府」與國定古蹟，展現物質空間意義的歷史再詮釋。",
                  formula: "器物跨時空流動 → 實用器 → 異國奢侈品 → 博物館文物（意義隨社會脈絡重塑）",
                  svgCaption: "[超綱延伸] 青花瓷與殖民建築的「物的社會生命」意義流變",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="物的社會生命意義轉化圖">
  <defs>
    <marker id="hist-h3-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#6366f1"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 阿帕杜萊「物的社會生命」意義流變</text>
  <g class="svg-anno">
    <rect x="24" y="54" width="124" height="142" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="86" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">階段一：原產地</text>
    <text x="86" y="102" text-anchor="middle" font-size="10.5" fill="#334155">景德鎮外銷青花瓷</text>
    <text x="86" y="126" text-anchor="middle" font-size="10" fill="#64748b">商品／實用器皿</text>
    <text x="86" y="156" text-anchor="middle" font-size="10" fill="#334155">（日治總督府：</text>
    <text x="86" y="172" text-anchor="middle" font-size="10" fill="#1d4ed8">帝國權力威儀）</text>

    <line x1="148" y1="125" x2="174" y2="125" stroke="#6366f1" stroke-width="2" marker-end="url(#hist-h3-2-u2-a1-arr)"/>

    <rect x="178" y="54" width="124" height="142" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="240" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">階段二：跨文化移轉</text>
    <text x="240" y="102" text-anchor="middle" font-size="10.5" fill="#334155">歐洲貴族鑲銀收藏</text>
    <text x="240" y="126" text-anchor="middle" font-size="10" fill="#64748b">異國情調奢侈品</text>
    <text x="240" y="156" text-anchor="middle" font-size="10" fill="#334155">（戰後總統府：</text>
    <text x="240" y="172" text-anchor="middle" font-size="10" fill="#b45309">威權統治核心）</text>

    <line x1="302" y1="125" x2="328" y2="125" stroke="#6366f1" stroke-width="2" marker-end="url(#hist-h3-2-u2-a1-arr)"/>

    <rect x="332" y="54" width="124" height="142" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="394" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">階段三：當代再詮釋</text>
    <text x="394" y="102" text-anchor="middle" font-size="10.5" fill="#334155">博物館世界遺產</text>
    <text x="394" y="126" text-anchor="middle" font-size="10" fill="#64748b">全球貿易歷史見證</text>
    <text x="394" y="156" text-anchor="middle" font-size="10" fill="#334155">（民主時代古蹟：</text>
    <text x="394" y="172" text-anchor="middle" font-size="10" fill="#047857">開放參觀公共資產）</text>
  </g>
  <text x="240" y="228" text-anchor="middle" font-size="11" fill="#475569">物質文化史不只看器物本身，更追蹤它在不同社會脈絡中被賦予的新價值</text>
</svg>`
                },
                {
                  heading: "臺灣建築史中的「辰野風格」與折衷主義美學",
                  content:
                    "日治時期臺灣官署建築（如臺灣總督府、臺北賓館、臺南州廳、臺中州廳）大量運用日本建築師辰野金吾引入的「紅磚搭配白灰飾帶」（辰野式風格）以及西洋古典柱式、巴洛克圓頂，藉宏偉的歐風語彙向島民展示日本「脫亞入歐」的現代帝國權威；1930年代起則轉向強調垂直線條與防空耐震的現代主義與「興亞帝冠式」（如高雄州廳／舊高雄車站屋頂），反映帝國意識形態與技術材料的雙重變遷。",
                  formula: "日治初期西洋古典／辰野紅白磚（脫亞入歐威儀） → 1930s現代主義與帝冠式（防空與國族）",
                  svgCaption: "日治臺灣官方建築風格演變與政治意涵",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="日治臺灣建築風格演變圖">
  <defs>
    <marker id="hist-h3-2-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">日治臺灣官署建築風格與時代意識形態演變</text>
  <g class="svg-anno">
    <rect x="24" y="50" width="134" height="154" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="91" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1900s–1920s</text>
    <text x="91" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">西洋古典／辰野式</text>
    <text x="34" y="116" font-size="10" fill="#334155">• 紅磚配白灰飾帶</text>
    <text x="34" y="136" font-size="10" fill="#334155">• 巴洛克圓頂與列柱</text>
    <text x="34" y="156" font-size="10" fill="#334155">• 例：總統府、臺大醫院</text>
    <text x="34" y="184" font-size="9.5" fill="#b91c1c">象徵：脫亞入歐威儀</text>

    <line x1="158" y1="127" x2="174" y2="127" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-a2-arr)"/>

    <rect x="176" y="50" width="134" height="154" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="243" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">1930s 現代折衷</text>
    <text x="243" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">鋼筋混凝土與防空</text>
    <text x="186" y="116" font-size="10" fill="#334155">• 簡化繁複裝飾</text>
    <text x="186" y="136" font-size="10" fill="#334155">• 貼國防色面磚防空</text>
    <text x="186" y="156" font-size="10" fill="#334155">• 例：臺北中山堂</text>
    <text x="186" y="184" font-size="9.5" fill="#1d4ed8">重視耐震與實用機能</text>

    <line x1="310" y1="127" x2="326" y2="127" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#hist-h3-2-u2-a2-arr)"/>

    <rect x="328" y="50" width="128" height="154" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="392" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1930s末 帝冠式</text>
    <text x="392" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">西式樓身＋日式屋頂</text>
    <text x="338" y="116" font-size="10" fill="#334155">• 現代混凝土主體</text>
    <text x="338" y="136" font-size="10" fill="#334155">• 覆東方傳統屋瓦</text>
    <text x="338" y="156" font-size="10" fill="#334155">• 例：舊高雄車站</text>
    <text x="338" y="184" font-size="9.5" fill="#b45309">象徵：戰時東亞認同</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">建築是凝固的歷史史料，忠實折射出殖民政權的美學與權力轉折</text>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 阿帕杜萊「物的社會生命」強調同一器物或建築在不同時空與文化流轉中，會被賦予全新的社會與政治意義。"
            }
          },
          confusions: [
            {
              title: "歐洲「中國風（Chinoiserie）」vs「日本主義（Japonisme）」時間與影響比較",
              compareTable: {
                headers: ["比較項目", "中國風（Chinoiserie）", "日本主義（Japonisme）"],
                rows: [
                  ["盛行時間", "17世紀末至18世紀（洛可可時期為主）", "19世紀下半葉（日本開港與巴黎萬博後）"],
                  ["代表媒介", "青花瓷、漆器、絲綢壁紙與園林建築", "江戶浮世繪木版畫（如葛飾北齋、歌川廣重）"],
                  ["對歐洲藝術影響", "啟發洛可可輕盈華麗的宮廷與室內裝飾美學", "啟發莫內、梵谷、竇加等印象派與後印象派的平塗構圖與色彩表現"]
                ]
              },
              trapAlert: "切勿將「梵谷臨摹浮世繪」誤歸為18世紀中國風，或將「洛可可青花瓷熱潮」誤歸為19世紀日本主義。"
            },
            {
              title: "日治「東洋畫（膠彩畫）」vs 傳統水墨「國畫」辨析",
              compareTable: {
                headers: ["比較項目", "日治臺展「東洋畫」（膠彩畫）", "傳統文人水墨畫"],
                rows: [
                  ["媒材與技法", "礦物顏料加動物膠，著重對實景寫生與細膩設色", "水墨與淡彩，偏重筆墨意境與臨摹古法"],
                  ["臺灣代表人物", "林玉山、陳進、郭雪湖（臺展三少年）", "戰後渡海名家（如張大千、溥心畬、黃君璧）"],
                  ["戰後歷史爭議", "戰後初期引發「正統國畫之爭」，後由林之助正名為「膠彩畫」", "被戰後初期官方視為「正統國畫」主流"]
                ]
              },
              trapAlert: "日治「東洋畫」不等於傳統水墨畫，其強調現場寫生與臺灣鄉土色彩，戰後因政治因素一度遭排擠，後來正名為膠彩畫。"
            }
          ],
          questions: [
            {
              id: "hist-h3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "16世紀後期西班牙佔領菲律賓馬尼拉後，開啟橫跨太平洋的「馬尼拉大帆船貿易」，將美洲波托西與墨西哥開採的大量白銀運往東亞。此白銀最終主要流向哪一地區以換取絲綢與瓷器？",
              options: [
                { label: "A", text: "明清中國" },
                { label: "B", text: "鄂圖曼帝國" },
                { label: "C", text: "俄羅斯帝國" },
                { label: "D", text: "澳洲內陸" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "明代張居正推行「一條鞭法」以白銀計徵賦稅，加上商品經濟發達，使中國對白銀產生龐大需求。",
                  "美洲白銀遂透過馬尼拉大帆船與歐洲東印度公司源源不絕流入中國，換取生絲、瓷器與茶葉。"
                ],
                conceptBasis: "16–18世紀馬尼拉大帆船貿易與明清中國白銀吸納。",
                optionAnalysis: {
                  A: "正確：明清中國因一條鞭法與絲瓷出口優勢，成為當時全球白銀最大終點站。",
                  B: "錯誤：鄂圖曼帝國位於西亞地中海，非馬尼拉大帆船太平洋航線終點。",
                  C: "錯誤：俄羅斯並非太平洋大帆船貿易的主要絲瓷供應地。",
                  D: "錯誤：16世紀歐洲人尚未在澳洲建立殖民地。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "1927年臺灣總督府舉辦首屆「臺灣美術展覽會（臺展）」，三位年僅二十歲左右的臺灣本土年輕畫家同時入選東洋畫部，震撼畫壇，史稱「臺展三少年」。這三位畫家是下列何組？",
              options: [
                { label: "A", text: "陳澄波、黃土水、李梅樹" },
                { label: "B", text: "林玉山、陳進、郭雪湖" },
                { label: "C", text: "張大千、溥心畬、黃君璧" },
                { label: "D", text: "石川欽一郎、鹽月桃甫、鄉原古統" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "1927年第一屆臺展東洋畫部中，多數傳統文人水墨畫家落選，反而由擅長寫生與膠彩技法的三位年輕臺籍畫家林玉山、陳進、郭雪湖脫穎而出。",
                  "當時報刊遂譽為「臺展三少年」，開啟臺灣現代繪畫重視在地寫生的新局。"
                ],
                conceptBasis: "1927年首屆臺展與「臺展三少年」臺灣美術史里程碑。",
                optionAnalysis: {
                  A: "錯誤：陳澄波與李梅樹為西洋油畫家，黃土水為雕塑家。",
                  B: "正確：林玉山、陳進、郭雪湖即為1927年首屆臺展東洋畫部入選之「臺展三少年」。",
                  C: "錯誤：張大千、溥心畬、黃君璧為戰後渡海來臺的傳統國畫三大家。",
                  D: "錯誤：石川欽一郎等人為推動臺展與臺灣美術教育的日籍教師。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨文化藝術",
              stem: "19世紀下半葉，荷蘭後印象派畫家梵谷曾多次臨摹歌川廣重的版畫，法國印象派畫家莫內也在家鄉吉維尼打造日式拱橋與睡蓮池，並在構圖中吸收平塗色塊與不對稱截景。此股席捲歐洲藝壇的跨文化風潮稱為什麼？",
              options: [
                { label: "A", text: "拜占庭鑲嵌風潮" },
                { label: "B", text: "巴洛克反宗教改革運動" },
                { label: "C", text: "日本主義（Japonisme）" },
                { label: "D", text: "包浩斯機能主義" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "1854年日本開港並參加巴黎萬國博覽會後，江戶浮世繪版畫大量傳入歐洲。",
                  "浮世繪大膽的色彩平塗與非傳統西洋焦點透視構圖，激發印象派與後印象派革新，史稱「日本主義（Japonisme）」。"
                ],
                conceptBasis: "19世紀浮世繪傳入歐洲與印象派「日本主義」交融。",
                optionAnalysis: {
                  A: "錯誤：拜占庭藝術為中世紀東羅馬宗教馬賽克風格。",
                  B: "錯誤：巴洛克盛行於17世紀歐洲宮廷與天主教會。",
                  C: "正確：19世紀後期歐洲畫壇受日本浮世繪啟發的浪潮即稱「日本主義」。",
                  D: "錯誤：包浩斯為20世紀德國現代建築與工業設計學派。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "商品與帝國",
              stem: "18至19世紀，英國平民階層養成飲用「加糖紅茶」的習慣。若從全球物質文化史的視角檢視這杯飲料，下列哪一項敘述「錯誤」？",
              options: [
                { label: "A", text: "蔗糖的廉價普及與加勒比海地區大規模非洲黑奴種植園經濟息息相關" },
                { label: "B", text: "加糖熱茶提供高熱量與提神效果，有助英國工廠勞工適應高工時工業紀律" },
                { label: "C", text: "英國為彌補購買中國茶葉造成的巨額白銀逆差，轉而向中國傾銷印度鴉片" },
                { label: "D", text: "由於英國氣候寒冷非常適合種植熱帶甘蔗與武夷茶樹，因此糖與茶皆由英國本土自給自足" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，要求找出敘述錯誤者。",
                  "英國屬溫帶海洋性氣候，無法大規模種植熱帶甘蔗與茶樹，正因如此才高度依賴跨洲殖民地種植園（加勒比海糖、印度茶）與對華貿易。"
                ],
                conceptBasis: "蔗糖、茶葉與近代跨洲殖民貿易網絡。",
                optionAnalysis: {
                  A: "不選（敘述正確）：加勒比海黑奴種植園是近代廉價蔗糖的關鍵產地。",
                  B: "不選（敘述正確）：加糖紅茶成為工業革命時期英國工人重要的廉價能量飲。",
                  C: "不選（敘述正確）：茶葉貿易逆差直接促成英印中三角鴉片貿易。",
                  D: "正確（本敘述錯誤）：英國本土氣候無法自產甘蔗與茶葉，全賴跨洋貿易與殖民地供應。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "建築史判讀",
              stem: "20世紀初德國「包浩斯（Bauhaus）」設計與建築學派提出「形隨機能（Form follows function）」原則，廣泛運用鋼筋混凝土、大面積平板玻璃與簡潔幾何線條，摒棄繁複的古典雕花。此學派興起的主要歷史背景為何？",
              options: [
                { label: "A", text: "因應現代工業化量產技術、新建材普及與戰後都會大眾住宅的實用需求" },
                { label: "B", text: "為了完全恢復中世紀歐洲哥德式教堂的飛扶壁與彩繪玻璃傳統" },
                { label: "C", text: "因1920年代德國嚴格禁止建築物使用任何玻璃與鋼鐵材料" },
                { label: "D", text: "為了迎合歐洲君主專制宮廷追求巴洛克極致奢華裝飾的品味" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "包浩斯學派（1919創立）主張藝術與工業生產結合，善用鋼骨、玻璃與混凝土等工業新材料，去除昂貴手工雕花以服務現代都會大眾。",
                  "此理念成為20世紀全球現代主義建築與工業設計的基石。"
                ],
                conceptBasis: "20世紀包浩斯現代主義建築與工業量產時代背景。",
                optionAnalysis: {
                  A: "正確：工業建材革新與戰後大眾平價住宅需求催生包浩斯機能美學。",
                  B: "錯誤：包浩斯反對盲目復古模仿中世紀教堂裝飾。",
                  C: "錯誤：鋼鐵與平板玻璃正是包浩斯最核心的代表建材。",
                  D: "錯誤：巴洛克追求華麗動態裝飾，與包浩斯極簡機能理念正好相反。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "文化資產保存",
              stem: "1972年聯合國教科文組織（UNESCO）通過《保護世界文化和自然遺產公約》，而臺灣近年《文化資產保存法》也歷經多次修訂。下列何者最符合當代文化資產保存的核心演進趨勢？",
              options: [
                { label: "A", text: "只保存年代超過五百年的帝王宮殿，其餘近代建築一律拆除改建高樓" },
                { label: "B", text: "保存範圍從單棟宏偉古蹟擴及常民歷史街區、工業遺址，並將傳統戲曲與民俗祭典納入「無形文化資產」" },
                { label: "C", text: "規定所有古蹟修復時必須全面換成全新塑膠與磁磚，不須保留原貌" },
                { label: "D", text: "將文化資產全數封閉禁止民眾親近，反對任何形式的教育或文化活化利用" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "當代文資保存已擺脫「只重王公貴族古建築」的菁英視角，擴展到常民記憶、聚落景觀、近代工業與殖民遺產。",
                  "同時重視語言、表演藝術、工藝與祭典等「無形文化資產」，並強調「修舊如舊」與「活化再利用」。"
                ],
                conceptBasis: "1972《世界遺產公約》與當代有形／無形文化資產保存趨勢。",
                optionAnalysis: {
                  A: "錯誤：當代保存標準不限於五百年宮殿，近代歷史建築與常民空間亦受保護。",
                  B: "正確：完整反映從單點古蹟擴展至聚落、工業遺址與無形文資的現代保存理念。",
                  C: "錯誤：古蹟修復強調真實性與原有工法材料（「修舊如舊」），不可隨意以塑膠覆蓋。",
                  D: "錯誤：當代文資強調兼顧保存與公共教育、文化場域活化。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 學者阿帕杜萊（Arjun Appadurai）提出「物的社會生命」概念，強調物質的意義會隨流轉脈絡而改變。若將此觀點應用於「臺灣總統府（原臺灣總督府）」這棟辰野式紅磚建築，下列詮釋何者最貼切？",
              options: [
                { label: "A", text: "建築物的物理磚瓦百年未變，因此它在日治、戒嚴與當代民主時期的政治文化意義也完全靜止不變" },
                { label: "B", text: "因為曾是日本殖民官署，所以它在建築史上完全不具任何西洋古典或辰野式美學價值" },
                { label: "C", text: "同一座空間載體在不同政權與時代下，依序承載了「日本殖民帝國威儀」、「戰後威權國家核心」到「當代民主國定古蹟與公民參觀場域」的多重歷史意義" },
                { label: "D", text: "證明建築風格只受建築師個人喜好影響，與殖民統治或政權更迭毫無關係" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "「物的社會生命」核心在於追蹤同一物質載體在不同歷史階段被賦予的新意義與新用途。",
                  "原臺灣總督府從殖民威儀、戰後戒嚴權力中心轉化為今日開放參觀的國定古蹟，正是空間意義隨時代重塑的最佳實例。"
                ],
                conceptBasis: "[超綱延伸] 阿帕杜萊「物的社會生命」與殖民建築再詮釋。",
                optionAnalysis: {
                  A: "錯誤：物理結構雖存續，但其承載的政治與社會意義已歷經多次重大轉化。",
                  B: "錯誤：歷史建築的藝術美學價值與其曾服務的政治政權可分層分析，不應一概否定。",
                  C: "正確：精準展現同一物質空間跨政權的意義流變，完全契合「物的社會生命」理論。",
                  D: "錯誤：官方建築風格高度反映政權意識形態與時代政治需求。"
                }
              }
            },
            {
              id: "hist-h3-2-u2-q8",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科探究",
              stem: "1950年代臺灣藝壇曾爆發激烈的「正統國畫之爭」：部分戰後渡海來臺的傳統水墨畫家批評日治時期臺展出身的膠彩畫家（如林玉山、郭雪湖）作品屬於「日本畫」，不具「國畫」資格。這場藝術論戰背後最深層的歷史脈絡為何？",
              options: [
                { label: "A", text: "日治時期臺灣畫家完全不懂得使用任何顏料與紙張" },
                { label: "B", text: "當時聯合國教科文組織下令全球禁止使用礦物膠彩作畫" },
                { label: "C", text: "純粹是因為水墨顏料價格比礦物膠彩昂貴十倍所引發的商業糾紛" },
                { label: "D", text: "戰後政權轉換與「去日本化、中華文化正統論」的政治氛圍，連帶引發對日治本土美術傳統歸屬與文化認同的權力角力" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "日治時期臺展「東洋畫」吸收日本膠彩寫生技法並融合臺灣地方色彩。",
                  "戰後初期在國府去日本化與爭奪文化正統的脈絡下，日治膠彩畫遭貼上「日本畫」標籤，直到1970年代由林之助提出「膠彩畫」正名，才逐步回歸多元本土美術史定位。"
                ],
                conceptBasis: "戰後臺灣「正統國畫之爭」與政治認同對藝術史的影響。",
                optionAnalysis: {
                  A: "錯誤：臺展三少年等畫家技法純熟精湛，並非不懂媒材。",
                  B: "錯誤：UNESCO從未禁止膠彩畫。",
                  C: "錯誤：論戰核心是文化正統與國族政治認同，而非顏料價格糾紛。",
                  D: "正確：點出戰後去日本化與中華正統政治脈絡如何衝擊本土美術史評價。"
                }
              }
            }
          ]
        },
        {
          id: "h3-2-u3",
          gradeId: "h3",
          gradeLabel: "高三",
          semesterId: "h3-2",
          semesterLabel: "三下",
          bookLabel: "選修歷史II",
          track: "選修II",
          code: "Ch6",
          title: "史料證據、史學方法與歷史解釋",
          subtitle: "一手／二手史料辨析、內外考證、歷史因果與時代錯置防誤、年鑑學派與口述歷史",
          examTags: ["分科測驗", "一手與二手史料", "內外考證", "時代錯置", "年鑑學派"],
          summary:
            "聚焦歷史學作為一門實證學科的核心方法論：釐清一手史料與二手研究的動態界線，學習辨別真偽的「外考證」與解讀立場偏見的「內考證」；訓練區分多元歷史因果與識破「時代錯置（Anachronism）」謬誤，最後延伸至20世紀法國「年鑑學派」長中短三時段理論與「口述歷史」如何補寫底層大眾記憶。",
          lessons: {
            basic: {
              focus: "區分一手史料與二手史料，並掌握歷史考證中「外考證」與「內考證」的基本任務。",
              keyPoints: [
                {
                  heading: "一手史料（直接證據）vs 二手史料（間接研究）",
                  content:
                    "「一手史料（原始史料）」指歷史事件發生當時或當事人親歷所留下的直接紀錄或實物，包括公文檔案、書信日記、報紙、契約、碑刻、照片、遺址器物與當事人口述。「二手史料」則是後人根據一手史料整理、分析與詮釋而成的作品（如歷史專書、學術論文、教科書）。關鍵觀念：一手與二手並非絕對固定，而是取決於「研究提問」——例如1950年代的歷史教科書，對研究清代史而言是二手史料，但對研究「1950年代政府意識形態」而言就是絕佳的一手史料。",
                  formula: "研究提問決定屬性：當時直接遺留／親歷 ＝ 一手史料 ； 後人詮釋研究 ＝ 二手史料",
                  svgCaption: "一手史料與二手史料的判定邏輯與動態轉換",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="一手史料與二手史料辨析圖">
  <defs>
    <marker id="hist-h3-2-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">一手史料與二手史料的判定與動態轉換</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="204" height="124" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">一手史料（Primary）</text>
    <text x="36" y="94" font-size="10.5" fill="#334155">• 當時官府檔案、地契、條約</text>
    <text x="36" y="116" font-size="10.5" fill="#334155">• 當事人書信、日記、回憶錄</text>
    <text x="36" y="138" font-size="10.5" fill="#334155">• 出土器物、碑刻、老照片</text>
    <text x="36" y="160" font-size="10" fill="#1d4ed8">※ 貼近現場，但仍可能具偏見</text>

    <rect x="252" y="48" width="204" height="124" rx="8" fill="#fef3c7" stroke="#f59e0b"/>
    <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">二手史料（Secondary）</text>
    <text x="264" y="94" font-size="10.5" fill="#334155">• 後代學者撰寫之專書與論文</text>
    <text x="264" y="116" font-size="10.5" fill="#334155">• 百科全書、高中歷史課本</text>
    <text x="264" y="138" font-size="10.5" fill="#334155">• 現代紀錄片與歷史評論</text>
    <text x="264" y="160" font-size="10" fill="#b45309">※ 提供架構與多元觀點比較</text>

    <rect x="24" y="186" width="432" height="50" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">關鍵原則：史料屬性隨「研究問題」而轉換</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#334155">例：1960年代課本 → 研究唐朝是「二手」；研究1960年代教育政策則是「一手」</text>
  </g>
</svg>`
                },
                {
                  heading: "史料批判：外考證（辨真偽）與內考證（審可信度）",
                  content:
                    "德國史學家蘭克（Leopold von Ranke）奠定近代科學史學的「史料批判」規範。史家運用史料前須經兩關：「外考證（外部批判）」檢驗史料本身是否偽造，方法包括檢視紙張墨水、字體避諱、印章與年代矛盾（如〈君士坦丁贈禮〉經語文學考證揭露為8世紀偽造）；「內考證（內部批判）」則審查真品史料的內容是否可信，分析作者立場、記憶誤差、政治宣傳動機，並交叉比對多方史料（孤證不立）。",
                  formula: "外考證（判別史料真偽：紙墨／字體／年代） → 內考證（評估內容可信度：立場／偏見／交叉比對）",
                  svgCaption: "史料批判雙重檢驗流程：外考證與內考證",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="外考證與內考證流程圖">
  <defs>
    <marker id="hist-h3-2-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">近代史學「史料批判」雙重檢驗流程</text>
  <g class="svg-anno">
    <rect x="24" y="54" width="132" height="148" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="90" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">第一關：外考證</text>
    <text x="90" y="94" text-anchor="middle" font-size="10" fill="#b91c1c">（辨別物件真偽）</text>
    <text x="34" y="118" font-size="10.5" fill="#334155">• 碳14／紙墨材質</text>
    <text x="34" y="138" font-size="10.5" fill="#334155">• 避諱字與古語法</text>
    <text x="34" y="158" font-size="10.5" fill="#334155">• 官印與年代查核</text>
    <text x="34" y="182" font-size="10" fill="#64748b">例：揭穿偽造古文書</text>

    <line x1="156" y1="128" x2="176" y2="128" stroke="#475569" stroke-width="2" marker-end="url(#hist-h3-2-u3-b2-arr)"/>

    <rect x="178" y="54" width="132" height="148" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="244" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">第二關：內考證</text>
    <text x="244" y="94" text-anchor="middle" font-size="10" fill="#1d4ed8">（審核內容可信度）</text>
    <text x="188" y="118" font-size="10.5" fill="#334155">• 作者立場與利益</text>
    <text x="188" y="138" font-size="10.5" fill="#334155">• 距離事件時間長短</text>
    <text x="188" y="158" font-size="10.5" fill="#334155">• 誇飾或宣傳動機</text>
    <text x="188" y="182" font-size="10" fill="#64748b">原則：孤證不立</text>

    <line x1="310" y1="128" x2="330" y2="128" stroke="#475569" stroke-width="2" marker-end="url(#hist-h3-2-u3-b2-arr)"/>

    <rect x="332" y="54" width="124" height="148" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="394" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">建構歷史解釋</text>
    <text x="394" y="94" text-anchor="middle" font-size="10" fill="#047857">（多元證據互證）</text>
    <text x="342" y="118" font-size="10.5" fill="#334155">• 比對敵我雙方紀錄</text>
    <text x="342" y="138" font-size="10.5" fill="#334155">• 文獻＋考古互證</text>
    <text x="342" y="158" font-size="10.5" fill="#334155">• 合理推論因果關係</text>
    <text x="342" y="182" font-size="10" fill="#64748b">偽書亦具研究價值</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">注意：即使外考證確認為「偽書」，仍可作為研究「偽造者時代心態」的史料</text>
</svg>`
                }
              ],
              quickCheck: "外考證辨別史料「真偽」（紙墨、語法、避諱）；內考證審查真品內容的「可信度與立場偏見」，並以多方證據交叉比對。"
            },
            standard: {
              focus: "識破「時代錯置（Anachronism）」與單一因果謬誤，並理解「歷史事實」與「歷史解釋」的區分。",
              keyPoints: [
                {
                  heading: "時代錯置（Anachronism）與歷史同理心",
                  content:
                    "「時代錯置」是指將不屬於該歷史時期的器物、詞彙、制度或現代價值觀，錯誤套用在過去的歷史情境中。例如古裝劇讓漢朝將軍吃玉米、辣椒或坐高腳椅（玉米辣椒須16世紀哥倫布交換後才傳入中國），或以21世紀普選民主標準苛責中世紀農民。史學方法強調「歷史神入（Historical Empathy）」——將古人放回當時的知識與制度脈絡中理解其選擇，而非以今非古。",
                  formula: "器物／制度跨代錯置 ＋ 現代價值強加古人 ＝ 時代錯置（須以歷史脈絡與神入避免）",
                  svgCaption: "常見「時代錯置（Anachronism）」類型與檢核準則",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="時代錯置類型與防誤圖">
  <defs>
    <marker id="hist-h3-2-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">史料鑑別必考：兩大「時代錯置」陷阱</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="206" height="156" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="127" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">一、器物與制度錯置</text>
    <text x="36" y="96" font-size="10.5" fill="#334155">• 錯誤：三國演義軍隊吃蕃薯</text>
    <text x="36" y="114" font-size="10" fill="#b91c1c">  （蕃薯明末才經美洲傳入）</text>
    <text x="36" y="138" font-size="10.5" fill="#334155">• 錯誤：唐代書生寫八股文</text>
    <text x="36" y="156" font-size="10" fill="#b91c1c">  （八股文確立於明代科舉）</text>
    <text x="36" y="184" font-size="10" fill="#64748b">揪錯法：核對物種／制度年代</text>

    <rect x="250" y="48" width="206" height="156" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="353" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">二、觀念與價值錯置</text>
    <text x="262" y="96" font-size="10.5" fill="#334155">• 錯誤：以現代「民族國家」</text>
    <text x="262" y="114" font-size="10" fill="#b45309">  硬套戰國或中世紀封建領主</text>
    <text x="262" y="138" font-size="10.5" fill="#334155">• 錯誤：苛責古人不懂細菌學</text>
    <text x="262" y="156" font-size="10" fill="#b45309">  而未能注射現代抗生素</text>
    <text x="262" y="184" font-size="10" fill="#64748b">防誤法：採「歷史神入」視角</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">「時代錯置」也是外考證識破偽造文書最有力的線索之一</text>
</svg>`
                },
                {
                  heading: "歷史事實 vs 歷史解釋與多元因果",
                  content:
                    "英國史家卡爾（E. H. Carr）在《歷史是什麼？》指出：「歷史是現在與過去永無止境的對話」。「歷史事實」指客觀發生過且可驗證的時空事件（如1914年6月28日奧匈王儲於塞拉耶佛遇刺）；「歷史解釋」則是史家依據史料與當代問題意識，賦予事件意義與因果權重（如將一戰歸因於同盟體系、軍備競賽或帝國主義爭奪）。歷史事件多由「長期結構遠因＋中期催化＋短期導火線」交織而成，絕非單一原因決定，也不可將「時間先後」直接等同於「因果關係（後此謬誤）」。",
                  formula: "歷史事實（客觀發生） ＋ 史家提問與詮釋 ＝ 歷史解釋（多元因果：結構遠因＋導火線）",
                  svgCaption: "歷史事實、多元因果與歷史解釋的層次關係",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="歷史事實與歷史解釋架構圖">
  <defs>
    <marker id="hist-h3-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">從「歷史事實」到「多元因果歷史解釋」</text>
  <g class="svg-anno">
    <rect x="24" y="50" width="132" height="154" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="90" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">歷史事實</text>
    <text x="34" y="98" font-size="10.5" fill="#475569">• 客觀時空紀錄</text>
    <text x="34" y="120" font-size="10.5" fill="#475569">• 1914.6.28</text>
    <text x="34" y="138" font-size="10.5" fill="#475569">  塞拉耶佛遇刺</text>
    <text x="34" y="168" font-size="10" fill="#64748b">可驗證之基礎磚塊</text>

    <line x1="156" y1="127" x2="176" y2="127" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h3-2-u3-s2-arr)"/>

    <rect x="178" y="50" width="134" height="154" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="245" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">多元因果剖析</text>
    <text x="188" y="98" font-size="10.5" fill="#334155">• 遠因：殖民與軍備</text>
    <text x="188" y="120" font-size="10.5" fill="#334155">• 結構：兩大軍事同盟</text>
    <text x="188" y="142" font-size="10.5" fill="#334155">• 近因：巴爾幹火藥庫</text>
    <text x="188" y="168" font-size="10" fill="#047857">避「先後即因果」謬誤</text>

    <line x1="312" y1="127" x2="332" y2="127" stroke="#0f766e" stroke-width="2" marker-end="url(#hist-h3-2-u3-s2-arr)"/>

    <rect x="334" y="50" width="122" height="154" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="395" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">歷史解釋</text>
    <text x="344" y="98" font-size="10.5" fill="#334155">• 具時代與立場視角</text>
    <text x="344" y="120" font-size="10.5" fill="#334155">• 隨新史料而修正</text>
    <text x="344" y="142" font-size="10.5" fill="#334155">• 允許合理多元並存</text>
    <text x="344" y="168" font-size="10" fill="#1d4ed8">※ 須有史料證據支撐</text>
  </g>
  <text x="240" y="234" text-anchor="middle" font-size="11" fill="#475569">多元解釋不等於「怎麼說都行」，所有解釋皆須受史料證據與邏輯檢驗</text>
</svg>`
                }
              ],
              quickCheck: "「時代錯置」是將後世器物或現代價值套用於前代；「歷史解釋」則是在客觀事實基礎上，結合多元因果與證據所作的詮釋。"
            },
            advanced: {
              focus: "深入理解法國「年鑑學派」長中短三時段史觀，以及「口述歷史」的方法價值與限制。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 法國年鑑學派與布勞岱爾「三時段理論」",
                  content:
                    "1929年布洛克與費夫賀創辦《年鑑》期刊，開創「年鑑學派」，反對傳統史學只寫帝王將相與政治事件（「事件史」），主張結合地理、經濟、社會與心態史書寫「總體史」。第二代領袖布勞岱爾（Fernand Braudel）在《菲利普二世時代的地中海》提出著名的「三時段理論」：(1) 長時段（Longue durée）：緩慢變遷的地理、氣候與生態結構；(2) 中時段（Conjoncture）：數十年至百年的經濟景氣、人口與物價週期；(3) 短時段（Événement）：瞬間起落的戰役、條約與政治人物事件。",
                  formula: "長時段（地理氣候結構） ＞ 中時段（經濟人口週期） ＞ 短時段（政治戰役事件）",
                  svgCaption: "[超綱延伸] 布勞岱爾年鑑學派「長、中、短三時段」海洋分層比喻",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="年鑑學派三時段理論分層圖">
  <defs>
    <linearGradient id="hist-h3-2-u3-a1-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="50%" stop-color="#93c5fd"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 布勞岱爾（年鑑學派）歷史時間三層次</text>
  <rect x="28" y="46" width="424" height="168" rx="8" fill="url(#hist-h3-2-u3-a1-sea)" stroke="#3b82f6"/>
  <line x1="28" y1="100" x2="452" y2="100" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="5 3"/>
  <line x1="28" y1="156" x2="452" y2="156" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="5 3"/>
  <g class="svg-anno">
    <text x="42" y="68" font-size="11.5" font-weight="700" fill="#0369a1">表層浪花：短時段（事件史）</text>
    <text x="42" y="88" font-size="10.5" fill="#1e293b">戰役勝負、外交條約、君主更迭 — 喧囂奪目但轉瞬即逝</text>

    <text x="42" y="122" font-size="11.5" font-weight="700" fill="#1e3a8a">中層洋流：中時段（局勢週期）</text>
    <text x="42" y="142" font-size="10.5" fill="#0f172a">數十至百年之人口增減、物價波動、貿易路線與社會制度演變</text>

    <text x="42" y="178" font-size="11.5" font-weight="700" fill="#ffffff">深層海底：長時段（結構史）</text>
    <text x="42" y="198" font-size="10.5" fill="#e0f2fe">山川地形、季風氣候、飲食與深層集體心態 — 緩慢卻決定底層格局</text>
  </g>
  <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">年鑑學派將歷史視野從帝王將相拓展至「由下而上」的社會、經濟與生態結構</text>
</svg>`
                },
                {
                  heading: "[超綱延伸] 口述歷史的史學價值與方法限制",
                  content:
                    "「口述歷史（Oral History）」是透過系統性訪談與錄音記錄親歷者的記憶，特別適用於保存官方檔案稀缺的邊緣群體聲音（如臺灣原住民部落史、二二八與白色恐怖受難者家屬、基層女工與眷村記憶）。然而口述史料具有「記憶隨時間衰退」、「受當下政治氣氛與訪談者引導影響」及「主觀建構」等限制；因此史家不應將口述視為絕對真相，而應與官方檔案交叉比對，同時重視「為何受訪者如此記憶（記憶背後的創傷與認同）」。",
                  formula: "口述歷史（補白官方盲區＋呈現主觀情感） ⇄ 限制（記憶誤差／事後修飾） → 須與文獻交叉互證",
                  svgCaption: "[超綱延伸] 口述歷史的優勢、侷限與交叉檢驗原則",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="口述歷史價值與限制圖">
  <defs>
    <marker id="hist-h3-2-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#047857"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 口述歷史的方法價值與史料批判</text>
  <g class="svg-anno">
    <rect x="24" y="48" width="204" height="122" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="126" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">獨特史學價值</text>
    <text x="36" y="94" font-size="10.5" fill="#334155">• 補寫無文字或底層群體史</text>
    <text x="36" y="116" font-size="10.5" fill="#334155">• 揭露威權官方檔案掩蓋真相</text>
    <text x="36" y="138" font-size="10.5" fill="#334155">• 捕捉當事人情感與記憶意義</text>
    <text x="36" y="158" font-size="10" fill="#047857">例：原民口傳、白恐受難口述</text>

    <rect x="252" y="48" width="204" height="122" rx="8" fill="#fef2f2" stroke="#f87171"/>
    <text x="354" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">方法限制與風險</text>
    <text x="264" y="94" font-size="10.5" fill="#334155">• 隨年代久遠出現記憶錯置</text>
    <text x="264" y="116" font-size="10.5" fill="#334155">• 受事後社會輿論重塑敘事</text>
    <text x="264" y="138" font-size="10.5" fill="#334155">• 可能自我美化或迴避創傷</text>
    <text x="264" y="158" font-size="10" fill="#b91c1c">※ 須警惕單一受訪者孤證</text>

    <rect x="24" y="184" width="432" height="52" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">實務操作準則：口述 × 官方檔案 × 物質遺存 交叉比對</text>
    <text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#334155">即使記憶與檔案有出入，其「落差本身」亦能揭示當事人的心理與集體認同</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 年鑑學派布勞岱爾將歷史分為長（地理結構）、中（經濟週期）、短（政治事件）三時段；口述歷史則須與文獻檔案交叉互證。"
            }
          },
          confusions: [
            {
              title: "「一手史料」是否一定比「二手史料」更客觀可靠？",
              compareTable: {
                headers: ["常見迷思", "正確史學方法觀念"],
                rows: [
                  ["迷思：一手史料是當事人寫的，一定 100% 真實客觀", "當事人常帶強烈政治立場、自我辯護或誇大戰功（如交戰雙方各自發布的戰報），仍須經內考證檢驗"],
                  ["迷思：偽造文書毫無任何歷史價值，應直接丟棄", "偽書雖不能用來證明其宣稱的年代事實，卻是研究「偽造者所處時代的政治動機與思想心態」的一手史料"]
                ]
              },
              trapAlert: "分科測驗最愛考「一手史料不等於絕對客觀」與「偽造史料對偽造年代仍具研究價值」兩大觀念！"
            },
            {
              title: "「外考證」vs「內考證」判斷關鍵",
              compareTable: {
                headers: ["考證階段", "核心問題", "典型實作案例"],
                rows: [
                  ["外考證（外部批判）", "這份史料是真的還是偽造的？何時何地誰寫的？", "檢查紙墨年代、避諱字、拉丁語詞彙演變（如揭穿〈君士坦丁贈禮〉）"],
                  ["內考證（內部批判）", "這份真品史料說的內容可信嗎？有無偏見或誇飾？", "分析戰報是否誇大敵軍傷亡、對照多國外交電報交叉驗證"]
                ]
              },
              trapAlert: "看到「檢測紙質／字體／避諱／年代偽造」選外考證；看到「評估作者立場／偏見／宣傳動機」選內考證。"
            }
          ],
          questions: [
            {
              id: "hist-h3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "歷史學家在採用一份古代手稿前，先透過碳十四測年檢驗羊皮紙年代、核對文中古代官職名稱與避諱用字，以確認該文件並非後世偽造。這道史料批判程序稱為何者？",
              options: [
                { label: "A", text: "外考證（外部批判）" },
                { label: "B", text: "內考證（內部批判）" },
                { label: "C", text: "口述歷史訪談" },
                { label: "D", text: "長時段結構分析" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢驗史料物質載體（羊皮紙年代）、官職稱謂與避諱字以辨別文件「真偽」，屬於「外考證（外部批判）」。",
                  "確認文件為真品後，進一步審查內容可信度與作者立場才屬於「內考證」。"
                ],
                conceptBasis: "史料批判之外考證（辨真偽）與內考證（審可信度）區分。",
                optionAnalysis: {
                  A: "正確：辨別史料年代、材質與真偽的程序即為外考證。",
                  B: "錯誤：內考證是在確認真偽後，進一步評估作者立場與內容可信度。",
                  C: "錯誤：口述歷史是透過訪談紀錄當事人記憶，非檢驗古代羊皮紙。",
                  D: "錯誤：長時段分析為年鑑學派檢視地理氣候變遷的史觀。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "某部以「漢武帝出征匈奴」為背景的歷史戲劇中，出現漢朝士兵在營帳裡大口吃著「辣椒炒玉米與烤蕃薯」的畫面。歷史老師指出這犯了哪一種史學錯誤？",
              options: [
                { label: "A", text: "孤證不立" },
                { label: "B", text: "時代錯置（Anachronism）" },
                { label: "C", text: "長時段決定論" },
                { label: "D", text: "史料內考證過度" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辣椒、玉米與蕃薯皆原產於美洲，須待16世紀哥倫布大交換後（中國明朝中後期）才陸續傳入東亞。",
                  "將明代以後才出現的作物誤植於西漢漢武帝時期，屬於典型的器物「時代錯置（Anachronism）」。"
                ],
                conceptBasis: "時代錯置（Anachronism）之定義與美洲作物傳入斷代。",
                optionAnalysis: {
                  A: "錯誤：孤證不立指不可僅憑單一史料就下定論。",
                  B: "正確：將16世紀後才傳入中國的美洲作物放進西漢場景，正是典型時代錯置。",
                  C: "錯誤：與年鑑學派長時段理論無關。",
                  D: "錯誤：此為明確的物種年代錯誤，並非內考證過度。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料屬性",
              stem: "某位大學生取得一本「1965年臺灣編印的高中中國歷史教科書」。關於這本教科書的史料屬性，下列哪一項判斷最符合史學方法原則？",
              options: [
                { label: "A", text: "教科書永遠只能是二手史料，在任何研究題目下都無法成為一手史料" },
                { label: "B", text: "只要年代超過五十年，這本教科書對研究秦漢史而言就會自動變成一手史料" },
                { label: "C", text: "若研究「唐朝安史之亂」，它屬於二手史料；但若研究「1960年代冷戰時期臺灣官方的歷史教育與反共意識形態」，它就是關鍵的一手史料" },
                { label: "D", text: "因為教科書含有政治立場，所以在任何歷史研究中都完全不具史料價值" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "一手史料與二手史料的區分取決於研究者的「提問對象」。",
                  "對唐朝而言，1965年課本是後人二手改寫；對1960年代臺灣教育政策與意識形態而言，該課本正是當時官方直接頒布的一手文本。"
                ],
                conceptBasis: "一手與二手史料依研究問題動態轉換之核心方法論。",
                optionAnalysis: {
                  A: "錯誤：史料屬性並非僵化固定，可隨研究問題轉換。",
                  B: "錯誤：時間久遠不會把後代二手書變成秦漢一手史料。",
                  C: "正確：精準示範同一文本因研究主題不同而在一手與二手間轉換。",
                  D: "錯誤：帶有立場的文本恰恰是研究該時代意識形態最寶貴的史料。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料批判",
              stem: "文藝復興人文學者瓦拉（Lorenzo Valla）在1440年檢視號稱4世紀羅馬皇帝君士坦丁所頒布的〈君士坦丁贈禮〉，發現內文竟出現4世紀尚未問世的拉丁詞彙「封邑（feudum）」以及數百年後才改名的地名「君士坦丁堡」，進而推斷其為中世紀偽造文書。關於此案，下列敘述何者「錯誤」？",
              options: [
                { label: "A", text: "瓦拉運用語文學與歷史地理知識進行了極為經典的「外考證」" },
                { label: "B", text: "文件中出現晚於宣稱年代的詞彙與地名，屬於暴露偽造的「時代錯置」破綻" },
                { label: "C", text: "該案顯示檢驗史料真偽是建立可靠歷史推論的重要前提" },
                { label: "D", text: "既然已證明該文件是8世紀偽造的，這份文件在現代史學界便徹底失去任何研究價值，應該銷毀" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤者。",
                  "偽造文書雖不能證明4世紀君士坦丁贈地，但它仍是研究「8世紀羅馬教廷為何需要偽造文件以爭奪世俗領土權力」的珍貴一手史料，絕非毫無價值。"
                ],
                conceptBasis: "瓦拉考證〈君士坦丁贈禮〉與「偽書亦具研究價值」史學原則。",
                optionAnalysis: {
                  A: "不選（敘述正確）：透過詞彙與地名辨別文件真偽屬經典外考證。",
                  B: "不選（敘述正確）：4世紀文書出現中世紀封建詞彙即典型時代錯置破綻。",
                  C: "不選（敘述正確）：外考證是確保後續歷史解釋可靠的基石。",
                  D: "正確（本敘述錯誤）：偽書對研究「偽造者所處時代（8世紀）的政治動機」極具價值。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "因果與解釋",
              stem: "關於「歷史事實」與「歷史解釋」的敘述，下列何者最符合現代史學的共識？",
              options: [
                { label: "A", text: "「1945年8月15日日本裕仁天皇發表終戰詔書」屬歷史事實；「究竟是原子彈還是蘇聯出兵對日本投降更具決定性」則屬歷史解釋" },
                { label: "B", text: "只要所有史學家拿到同一批檔案，就必定會寫出完全一模一樣的唯一標準歷史解釋" },
                { label: "C", text: "既然歷史解釋允許不同觀點，史家便可以任意捏造史料而不必受證據檢驗" },
                { label: "D", text: "只要事件甲發生在事件乙之前，就必定可以斷定事件甲是導致事件乙的唯一原因" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "具體可查證的日期與事件屬於歷史事實；評估不同因素權重與因果推論則屬歷史解釋。",
                  "歷史解釋受史家視角與新史料影響而具多元性，但仍須嚴格遵守證據與邏輯檢驗。"
                ],
                conceptBasis: "歷史事實與歷史解釋的區分，以及後此謬誤防範。",
                optionAnalysis: {
                  A: "正確：清楚劃分可驗證的客觀時空事實與史家因果權重評估之解釋。",
                  B: "錯誤：不同時代與視角的史家對同一批史料常提出不同側重的合理解釋。",
                  C: "錯誤：多元解釋須立基於嚴謹史料證據，不可任意捏造。",
                  D: "錯誤：將時間先後直接等同因果屬於「後此謬誤（Post hoc fallacy）」。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "史料交叉比對",
              stem: "研究1895年乙未戰爭時，史家同時檢視「日本參謀本部官方戰史」、「臺灣地方仕紳日記」與「當時西方駐臺領事館外交報告」，發現三者對同一場戰役的傷亡人數與民眾態度記載頗有出入。史家最恰當的處理方式為何？",
              options: [
                { label: "A", text: "直接採信日本官方戰史，將另外兩份史料全數視為無效" },
                { label: "B", text: "先分析三方作者的政治立場、資訊來源與寫作對象（內考證），再交叉比對共同交集並解釋敘事差異的原因" },
                { label: "C", text: "將三份史料記載的傷亡人數直接相加除以三，當作絕對精準的歷史真相" },
                { label: "D", text: "因為三份一手史料彼此矛盾，直接宣布乙未戰爭在歷史上從未發生" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "不同立場的一手史料對同一事件常呈現不同視角：軍方戰報可能美化戰績、地方日記反映民間恐懼、外國領事則從旁觀利益觀察。",
                  "史家應透過內考證剖析各方立場，並以交叉比對還原較接近實貌的立體歷史圖像。"
                ],
                conceptBasis: "多方一手史料之內考證與交叉比對原則。",
                optionAnalysis: {
                  A: "錯誤：官方檔案同樣具有宣傳與立場偏見，不可盲從單一來源。",
                  B: "正確：結合內考證立場分析與多方交叉互證，是最嚴謹的史學方法。",
                  C: "錯誤：史料數據不可機械式取算術平均。",
                  D: "錯誤：記載細節有出入代表視角差異，不能因此否定戰爭存在。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 法國年鑑學派大師布勞岱爾（Fernand Braudel）將歷史時間分為「長時段、中時段、短時段」三個層次。若以「清代臺灣社會經濟史」為例，下列哪一組對應完全正確？",
              options: [
                { label: "A", text: "長時段：1786年林爽文起兵攻打彰化縣城 ／ 短時段：臺灣海峽黑潮與季風氣候" },
                { label: "B", text: "長時段：某年某月某日巡撫發布單道公文 ／ 中時段：中央山脈地形板塊隆起" },
                { label: "C", text: "長時段：臺灣海峽季風氣候與山地平原地形 ／ 中時段：18至19世紀米糖出口與人口成長週期 ／ 短時段：1884年清法戰爭淡水戰役" },
                { label: "D", text: "中時段：單場戰役勝負 ／ 短時段：數百年緩慢演變的海洋生態結構" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "長時段（結構）：極為緩慢變遷的地理、氣候、地形（如海峽季風與山地平原）。",
                  "中時段（局勢週期）：數十年至百年的經濟貿易、物價與人口波動（如清代米糖貿易與人口週期）。",
                  "短時段（事件）：短期爆發的軍事戰役與政治事件（如1884年清法戰爭淡水戰役）。"
                ],
                conceptBasis: "[超綱延伸] 年鑑學派布勞岱爾長、中、短三時段理論應用。",
                optionAnalysis: {
                  A: "錯誤：長時段與短時段的實例正好顛倒。",
                  B: "錯誤：單道公文屬短時段，地形板塊屬長時段。",
                  C: "正確：地理氣候（長）、米糖人口週期（中）、單一戰役（短）三層次完全對應。",
                  D: "錯誤：單場戰役屬短時段，海洋生態結構屬長時段。"
                }
              }
            },
            {
              id: "hist-h3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸",
              stem: "[超綱延伸] 近年臺灣學界廣泛運用「口述歷史」訪談1970年代加工出口區女工與白色恐怖受難者家屬。關於史家在運用口述史料時的專業態度，下列何者最為適切？",
              options: [
                { label: "A", text: "口述記憶容易失真，因此歷史學應該完全禁止使用口述訪談資料" },
                { label: "B", text: "受訪者親身經歷所說的每個年代與細節必定百分之百精確，無須與任何官方檔案比對" },
                { label: "C", text: "訪談時應由研究者直接替受訪者撰寫標準答案，以確保所有受訪者說法一致" },
                { label: "D", text: "珍視口述補寫官方檔案盲區與呈現主觀創傷的價值，同時與當時檔案文獻交叉比對，並進一步解讀記憶落差背後的時代心理" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "口述歷史能搶救文字檔案中缺席的底層與受難者視角，極具不可替代的史學價值。",
                  "同時須認知人類記憶會隨歲月與當代處境重組，故應與官方文書、報紙交叉互證，並把「記憶如何被講述」本身也視為歷史分析線索。"
                ],
                conceptBasis: "[超綱延伸] 口述歷史之史學價值、記憶限制與交叉互證方法。",
                optionAnalysis: {
                  A: "錯誤：全面排斥口述將使無文字或受壓迫群體的歷史永遠失聲。",
                  B: "錯誤：受訪者記憶仍可能有年代誤差或事後重塑，仍須進行史料批判與比對。",
                  C: "錯誤：引導或代寫答案嚴重違反口述歷史研究倫理與客觀原則。",
                  D: "正確：兼顧口述史的補白價值、交叉互證原則與記憶主觀性解讀。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
