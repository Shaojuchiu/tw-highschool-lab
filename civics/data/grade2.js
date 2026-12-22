/* ==========================================================================
   台灣高中公民與社會（108課綱）— 高二必修公民（社會與經濟）核心講義與題庫
   掛載全域變數：window.CIVICS_DATA_G2
   涵蓋範圍：二上（Ch1~Ch3：社會規範、階層福利、勞動與市場）與二下（Ch4~Ch6：市場失靈、總體經濟、貨幣財政與國際貿易）
   版權聲明：100% 原創講義、素養題、解析與 SVG 教學圖解（CC BY-NC-SA 4.0）
   ========================================================================== */

window.CIVICS_DATA_G2 = {
  gradeId: "c2",
  gradeLabel: "高二必修公民（社會與經濟）",
  semesters: [
    {
      semesterId: "c2-1",
      semesterLabel: "二上",
      bookTitle: "必修公民：社會規範、階層福利與市場經濟基礎",
      units: [
        /* ==================================================================
           二上 Ch1 (c2-1-u1)：社會規範、文化多樣性與性別平權
           ================================================================== */
        {
          id: "c2-1-u1",
          gradeId: "c2",
          gradeLabel: "高二",
          semesterId: "c2-1",
          semesterLabel: "二上",
          bookLabel: "必修公民",
          track: "必修",
          code: "Ch1",
          title: "社會規範、文化多樣性與性別平權",
          subtitle: "性別主流化、同婚專法、性別平等工作法與數位性別暴力防制",
          examTags: ["108課綱核心", "性別平等工作法修法", "多元文化主義", "數位性暴力防制"],
          summary: "探討社會規範與文化位階如何形塑日常秩序，並從實質平等與性別主流化視角，解析台灣同婚專法、性別平等工作法職場防治義務及數位性別暴力防制四法。",
          lessons: {
            basic: {
              focus: "辨別四大社會規範強制力、理解多元文化主義與文化相對論，掌握生理性別與社會性別差異。",
              keyPoints: [
                {
                  heading: "四大社會規範與內外在強制力光譜",
                  content: "社會規範維持群體秩序，依約束來源可分為風俗習慣、倫理道德、宗教信仰與法律。前兩者主要依靠社會輿論與內在良知形成非正式制裁；法律則由國家公權力制定並具明確外在強制力，是維持社會運作的最低道德底線。",
                  formula: "非正式規範（風俗習慣、倫理道德、宗教） → 漸進制度化 → 正式規範（法律：具公權力強制制裁）",
                  svgCaption: "四大社會規範強制力與制裁來源光譜",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大社會規範強制力光譜">' +
                    '<defs><marker id="civics-c2-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">社會規範強制力與制裁來源光譜</text>' +
                    '<line x1="36" y1="62" x2="438" y2="62" stroke="#1d4ed8" stroke-width="2.5" marker-end="url(#civics-c2-1-u1-b1-arr)"/>' +
                    '<text x="36" y="52" font-size="11" fill="#475569">內在自省・非正式制裁</text>' +
                    '<text x="444" y="52" text-anchor="end" font-size="11" fill="#1d4ed8" font-weight="700">外在公權力・正式制裁</text>' +
                    '<rect x="20" y="84" width="102" height="108" rx="8" fill="#eff6ff" stroke="#93c5fd"/>' +
                    '<text x="71" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">風俗習慣</text>' +
                    '<rect x="132" y="84" width="102" height="108" rx="8" fill="#f0fdfa" stroke="#5eead4"/>' +
                    '<text x="183" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">倫理道德</text>' +
                    '<rect x="244" y="84" width="102" height="108" rx="8" fill="#fffbeb" stroke="#fcd34d"/>' +
                    '<text x="295" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">宗教信仰</text>' +
                    '<rect x="356" y="84" width="104" height="108" rx="8" fill="#fff1f2" stroke="#fda4af"/>' +
                    '<text x="408" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">國家法律</text>' +
                    '<g class="svg-anno">' +
                    '<text x="71" y="130" text-anchor="middle" font-size="10.5" fill="#334155">約定俗成禮儀</text>' +
                    '<text x="71" y="150" text-anchor="middle" font-size="10.5" fill="#334155">輿論評價為主</text>' +
                    '<text x="71" y="172" text-anchor="middle" font-size="10" fill="#1d4ed8">例：節慶祭祀</text>' +
                    '<text x="183" y="130" text-anchor="middle" font-size="10.5" fill="#334155">良知與善惡觀</text>' +
                    '<text x="183" y="150" text-anchor="middle" font-size="10.5" fill="#334155">內在自責約束</text>' +
                    '<text x="183" y="172" text-anchor="middle" font-size="10" fill="#0f766e">例：誠實互助</text>' +
                    '<text x="295" y="130" text-anchor="middle" font-size="10.5" fill="#334155">教義與戒律</text>' +
                    '<text x="295" y="150" text-anchor="middle" font-size="10.5" fill="#334155">超自然賞罰觀</text>' +
                    '<text x="295" y="172" text-anchor="middle" font-size="10" fill="#b45309">例：齋戒祈福</text>' +
                    '<text x="408" y="130" text-anchor="middle" font-size="10.5" fill="#334155">立法程序制定</text>' +
                    '<text x="408" y="150" text-anchor="middle" font-size="10.5" fill="#334155">刑罰／行政罰</text>' +
                    '<text x="408" y="172" text-anchor="middle" font-size="10" fill="#be123c">最低道德底線</text>' +
                    '</g>' +
                    '<rect x="20" y="206" width="440" height="36" rx="6" fill="#e2e8f0"/>' +
                    '<text x="240" y="229" text-anchor="middle" font-size="10" fill="#1e293b">核心關係：法律與道德多有重疊，但規範隨時代演變，如性騷擾已由道德譴責升格為法律處罰</text>' +
                    '</svg>'
                },
                {
                  heading: "文化多樣性：我族中心主義、文化相對論與多元文化主義",
                  content: "面對不同族群文化，以自身文化為唯一標準去貶抑他者屬於「我族中心主義」；主張應在各文化自身脈絡中理解其價值則是「文化相對論」；進一步透過制度保障弱勢族群文化傳承與平等參與，即為「多元文化主義」（但仍受普世基本人權底線拘束）。",
                  formula: "文化相對論（態度尊重） ＋ 制度資源保障（差異性公民權） ＝ 多元文化主義",
                  svgCaption: "文化互動三種立場與普世人權界線",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="文化互動三立場比較">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">面對文化差異的三種立場與界線</text>' +
                    '<rect x="18" y="48" width="138" height="140" rx="8" fill="#fff1f2" stroke="#fda4af"/>' +
                    '<text x="87" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">我族中心主義</text>' +
                    '<rect x="171" y="48" width="138" height="140" rx="8" fill="#eff6ff" stroke="#93c5fd"/>' +
                    '<text x="240" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">文化相對論</text>' +
                    '<rect x="324" y="48" width="138" height="140" rx="8" fill="#f0fdfa" stroke="#5eead4"/>' +
                    '<text x="393" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115e59">多元文化主義</text>' +
                    '<g class="svg-anno">' +
                    '<text x="87" y="98" text-anchor="middle" font-size="10.5" fill="#334155">以主流文化為準</text>' +
                    '<text x="87" y="120" text-anchor="middle" font-size="10.5" fill="#334155">產生優劣位階</text>' +
                    '<text x="87" y="142" text-anchor="middle" font-size="10.5" fill="#be123c">易致同化與歧視</text>' +
                    '<text x="87" y="168" text-anchor="middle" font-size="10" fill="#64748b">例：貶抑他國飲食</text>' +
                    '<text x="240" y="98" text-anchor="middle" font-size="10.5" fill="#334155">依脈絡理解文化</text>' +
                    '<text x="240" y="120" text-anchor="middle" font-size="10.5" fill="#334155">反對文化優劣論</text>' +
                    '<text x="240" y="142" text-anchor="middle" font-size="10.5" fill="#1d4ed8">重態度包容尊重</text>' +
                    '<text x="240" y="168" text-anchor="middle" font-size="10" fill="#64748b">須防極端相對化</text>' +
                    '<text x="393" y="98" text-anchor="middle" font-size="10.5" fill="#334155">承認文化差異</text>' +
                    '<text x="393" y="120" text-anchor="middle" font-size="10.5" fill="#334155">國家積極制度保障</text>' +
                    '<text x="393" y="142" text-anchor="middle" font-size="10.5" fill="#0f766e">推動語言與參政權</text>' +
                    '<text x="393" y="168" text-anchor="middle" font-size="10" fill="#64748b">例：國家語言發展法</text>' +
                    '</g>' +
                    '<rect x="18" y="202" width="444" height="40" rx="6" fill="#fef3c7" stroke="#f59e0b"/>' +
                    '<text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">普世人權紅線</text>' +
                    '<text x="240" y="236" text-anchor="middle" font-size="10.5" fill="#78350f">文化尊重不得凌駕生命權、身體自主與性別平權（如反對童婚、榮譽處決）</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "若某國以傳統習俗為由禁止女性接受高等教育，我們可否援引「文化相對論」要求外界完全不得批評？",
                answer: "不可。文化相對論雖反對我族中心主義，但多元文化主義仍以普世基本人權（如受教權與性別平等）作為不可退讓的底線。"
              }
            },
            standard: {
              focus: "掌握性別主流化工具、同婚專法與多元家庭演進，以及 2024 年全面施行之《性別平等工作法》職場性騷擾新制。",
              keyPoints: [
                {
                  heading: "性別主流化六大工具與同婚專法制度演進",
                  content: "性別主流化要求政府在所有政策規劃、執行與評估階段納入性別視角，核心工具包含性別統計、性別分析、性別預算、性別影響評估、性別意識培力與任一性別不少於三分之一之性別比例原則。另我國透過《司法院釋字第748號解釋施行法》保障同性婚姻，並於 2023 年修法開放同性配偶共同收養無血緣子女，落實多元家庭平等。",
                  formula: "性別主流化 ＝ 性別統計 ＋ 性別分析 ＋ 性別影響評估 ＋ 性別預算 ＋ 1/3 性別比例原則",
                  svgCaption: "性別主流化政策循環與多元家庭制度保障",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="性別主流化六大工具">' +
                    '<defs><marker id="civics-c2-1-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">性別主流化運作循環與核心工具</text>' +
                    '<rect x="22" y="50" width="128" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="86" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1. 性別統計分析</text>' +
                    '<rect x="176" y="50" width="128" height="58" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">2. 性別影響評估</text>' +
                    '<rect x="330" y="50" width="128" height="58" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>' +
                    '<text x="394" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">3. 性別預算配置</text>' +
                    '<line x1="150" y1="79" x2="173" y2="79" stroke="#0f766e" stroke-width="2" marker-end="url(#civics-c2-1-u1-s1-arr)"/>' +
                    '<line x1="304" y1="79" x2="327" y2="79" stroke="#0f766e" stroke-width="2" marker-end="url(#civics-c2-1-u1-s1-arr)"/>' +
                    '<rect x="22" y="130" width="208" height="56" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="126" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">性別比例原則（1/3 門檻）</text>' +
                    '<rect x="250" y="130" width="208" height="56" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="354" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">同婚專法與多元家庭</text>' +
                    '<g class="svg-anno">' +
                    '<text x="86" y="94" text-anchor="middle" font-size="10" fill="#334155">發掘隱性處境差異</text>' +
                    '<text x="240" y="94" text-anchor="middle" font-size="10" fill="#334155">法案事前檢視衝擊</text>' +
                    '<text x="394" y="94" text-anchor="middle" font-size="10" fill="#334155">資源回應不同需求</text>' +
                    '<text x="126" y="174" text-anchor="middle" font-size="10.5" fill="#78350f">委員會任一性別不得少於 1/3</text>' +
                    '<text x="354" y="174" text-anchor="middle" font-size="10.5" fill="#881337">釋字748施行法・2023開放共同收養</text>' +
                    '</g>' +
                    '<rect x="22" y="202" width="436" height="40" rx="6" fill="#e0f2fe"/>' +
                    '<text x="240" y="226" text-anchor="middle" font-size="11" fill="#0c4a6e">實質平等核心：不是齊頭式相同對待，而是針對結構差異設計積極平權措施</text>' +
                    '</svg>'
                },
                {
                  heading: "《性別平等工作法》職場性騷擾新制與數位性暴力防制",
                  content: "2024 年 3 月全面施行的《性別平等工作法》強化雇主「知悉」即須採取立即有效糾正及補救措施之責任：僱用 10 人以上未達 30 人須設申訴管道，30 人以上須訂定防治措施、申訴及懲戒規範；增訂「權勢性騷擾」加重懲罰性賠償（最高負責人可處 3 至 5 倍），且行為人為最高負責人時被害人得逕向地方主管機關申訴。另「數位性暴力防制四法」於《刑法》增訂第 28 章之 1，嚴懲未經同意攝錄、散布性影像及深偽（Deepfake）不實性影像。",
                  formula: "職場規模門檻：10–29人（設申訴管道）｜30人以上（訂防治與懲戒規範）｜最高負責人涉案 → 逕向地方政府申訴",
                  svgCaption: "性別平等工作法職場防治義務與外部申訴機制",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="性別平等工作法職場性騷擾申訴與防治">' +
                    '<defs><marker id="civics-c2-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#be123c"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">《性別平等工作法》職場性騷擾新制（2024 施行）</text>' +
                    '<rect x="20" y="48" width="206" height="86" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="123" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">雇主事前防治與知悉義務</text>' +
                    '<rect x="254" y="48" width="206" height="86" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="357" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">外部公權力申訴與加重處罰</text>' +
                    '<line x1="226" y1="91" x2="251" y2="91" stroke="#be123c" stroke-width="2" marker-end="url(#civics-c2-1-u1-s2-arr)"/>' +
                    '<rect x="20" y="150" width="440" height="90" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">數位性別暴力防制四法（刑法第28章之1）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="123" y="90" text-anchor="middle" font-size="10.5" fill="#334155">10–29人：設申訴管道</text>' +
                    '<text x="123" y="108" text-anchor="middle" font-size="10.5" fill="#334155">30人以上：訂防治懲戒規範</text>' +
                    '<text x="123" y="125" text-anchor="middle" font-size="10" fill="#1d4ed8">知悉即應立即糾正補救</text>' +
                    '<text x="357" y="90" text-anchor="middle" font-size="10.5" fill="#334155">行為人為最高負責人</text>' +
                    '<text x="357" y="108" text-anchor="middle" font-size="10.5" fill="#be123c">逕向地方主管機關申訴</text>' +
                    '<text x="357" y="125" text-anchor="middle" font-size="10" fill="#9f1239">權勢性騷懲罰賠償 1–5 倍</text>' +
                    '<text x="130" y="198" text-anchor="middle" font-size="10.5" fill="#334155">未經同意攝錄／散布性影像</text>' +
                    '<text x="350" y="198" text-anchor="middle" font-size="10.5" fill="#334155">深偽 Deepfake 合成不實影像</text>' +
                    '<text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">網路平台業者負限時限制瀏覽與移除下架義務，逾期處罰鍰並得封網</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "某 20 人新創公司員工遭總經理（最高負責人）權勢性騷擾，被害人該如何救濟？",
                answer: "依《性別平等工作法》，行為人為最高負責人或僱用人時，被害人得不經公司內部程序，逕向地方主管機關（縣市勞工局）提出申訴，並可請求 3 至 5 倍之懲罰性賠償金。"
              }
            },
            advanced: {
              focus: "從文化霸權、交織性（Intersectionality）與法社會學視角，剖析形式平等與實質平等的制度張力。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 交織性理論與多重結構壓迫",
                  content: "法律學者金伯莉・克倫肖（Kimberlé Crenshaw）提出「交織性」（Intersectionality），指出性別、族群、階級、性傾向、年齡與身心障礙等社會身分並非獨立相加，而是相互交錯並放大不利處境。例如原住民女性移工或新住民單親母親，在勞動市場與福利制度中所面臨的阻礙，無法僅靠單一維度的反歧視條款完全消弭。",
                  formula: "結構不利處境 ≠ 單一身分疊加；而是 性別 × 族群 × 階級 × 國籍 之交織效應",
                  svgCaption: "交織性理論：多重社會身分交叉重疊之結構效應",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="交織性理論三圓維恩圖">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">交織性（Intersectionality）多重結構處境</text>' +
                    '<circle cx="195" cy="112" r="58" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="2"/>' +
                    '<circle cx="285" cy="112" r="58" fill="#fce7f3" fill-opacity="0.65" stroke="#db2777" stroke-width="2"/>' +
                    '<circle cx="240" cy="176" r="58" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="2"/>' +
                    '<text x="165" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">性別</text>' +
                    '<text x="315" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#9d174d">族群／國籍</text>' +
                    '<text x="240" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">經濟階級</text>' +
                    '<g class="svg-anno">' +
                    '<text x="240" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">交織核心</text>' +
                    '<text x="240" y="154" text-anchor="middle" font-size="9.5" fill="#334155">複合弱勢處境</text>' +
                    '<rect x="18" y="176" width="132" height="58" rx="6" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="84" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">政策啟示</text>' +
                    '<text x="84" y="213" text-anchor="middle" font-size="10" fill="#334155">單一指標易漏接</text>' +
                    '<text x="84" y="227" text-anchor="middle" font-size="10" fill="#334155">須跨維度統計</text>' +
                    '<rect x="330" y="176" width="132" height="58" rx="6" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="396" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">台灣案例</text>' +
                    '<text x="396" y="213" text-anchor="middle" font-size="10" fill="#334155">外籍女性看護工</text>' +
                    '<text x="396" y="227" text-anchor="middle" font-size="10" fill="#334155">面臨性別×移工限制</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "[超綱延伸] 性別薪資差距與同酬日量化分析",
                  content: "主計總處與勞動部每年依受僱員工平均時薪計算兩性薪資差距，並推算隔年「同酬日」（女性須多工作幾天才能追平男性前一年薪資）。除了同工不同酬外，更深層成因包含「水平隔離」（職業性別分布不均）、「垂直隔離」（玻璃天花板使女性較難進入高階管理層）以及無償家務照顧負擔。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>性別薪資差距(%)</mtext><mo>=</mo><mfrac><mrow><msub><mi>W</mi><mi>男</mi></msub><mo>−</mo><msub><mi>W</mi><mi>女</mi></msub></mrow><msub><mi>W</mi><mi>男</mi></msub></mfrac><mo>×</mo><mn>100</mn><mo>%</mo><mo>,</mo><mspace width="0.6em"/><mtext>多工作天數</mtext><mo>=</mo><mn>365</mn><mo>×</mo><mfrac><mrow><msub><mi>W</mi><mi>男</mi></msub><mo>−</mo><msub><mi>W</mi><mi>女</mi></msub></mrow><msub><mi>W</mi><mi>男</mi></msub></mfrac></mrow></math>',
                  svgCaption: "職場性別隔離結構與同酬日計算邏輯",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="職場性別隔離與同酬日結構">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">性別薪資差距之三大結構因素</text>' +
                    '<rect x="20" y="50" width="136" height="106" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="88" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">水平隔離</text>' +
                    '<rect x="172" y="50" width="136" height="106" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">垂直隔離</text>' +
                    '<rect x="324" y="50" width="136" height="106" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="392" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">無償照顧負擔</text>' +
                    '<g class="svg-anno">' +
                    '<text x="88" y="96" text-anchor="middle" font-size="10.5" fill="#334155">產業與職業分流</text>' +
                    '<text x="88" y="116" text-anchor="middle" font-size="10" fill="#475569">科技製造 vs 服務照護</text>' +
                    '<text x="88" y="138" text-anchor="middle" font-size="10" fill="#1d4ed8">薪資結構起點差異</text>' +
                    '<text x="240" y="96" text-anchor="middle" font-size="10.5" fill="#334155">玻璃天花板效應</text>' +
                    '<text x="240" y="116" text-anchor="middle" font-size="10" fill="#475569">高階主管女性偏低</text>' +
                    '<text x="240" y="138" text-anchor="middle" font-size="10" fill="#be123c">升遷與決策權落差</text>' +
                    '<text x="392" y="96" text-anchor="middle" font-size="10.5" fill="#334155">育兒長照集中女性</text>' +
                    '<text x="392" y="116" text-anchor="middle" font-size="10" fill="#475569">中斷職涯與母職懲罰</text>' +
                    '<text x="392" y="138" text-anchor="middle" font-size="10" fill="#b45309">工時彈性受限</text>' +
                    '</g>' +
                    '<rect x="20" y="172" width="440" height="68" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>' +
                    '<text x="240" y="194" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">改善對策：雙親共擔育嬰留停 ＋ 公共托育 ＋ 薪資透明揭露</text>' +
                    '<text x="240" y="216" text-anchor="middle" font-size="10.5" fill="#334155">同酬日越早代表差距越小（如差距約 15%，女性隔年須多工作約 55 天）</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "為何即使法律明文禁止「同工不同酬」，整體統計上男女平均時薪仍存在十餘個百分點的差距？",
                answer: "因整體差距反映的不只是單一職位薪資，還包含水平隔離（女性集中於平均薪資較低之服務照護業）、垂直隔離（高階管理職女性比率低）以及無償家庭照顧導致的職涯中斷。"
              }
            }
          },
          confusions: [
            {
              title: "文化相對論 vs 多元文化主義 vs 我族中心主義",
              compareTable: {
                headers: ["比較維度", "我族中心主義", "文化相對論", "多元文化主義"],
                rows: [
                  ["核心態度", "以自身文化為最高標準評斷他者", "尊重各文化脈絡，不預設優劣", "肯定差異並以制度積極保障弱勢文化"],
                  ["國家角色", "傾向同化主流文化", "消極不干預、保持理解態度", "積極立法與資源傾斜（如原民語言權）"],
                  ["常見盲點", "易產生刻板印象與文化歧視", "若無限上綱可能合理化侵害人權習俗", "須拿捏群體權利與個人基本人權的平衡"]
                ]
              },
              trapAlert: "考題若強調「國家立法保障少數族群語言、設立專屬電視台或保留席次」，應選多元文化主義而非僅停留在態度的文化相對論。"
            },
            {
              title: "《性別平等工作法》雇主規模與性騷擾申訴管道辨析",
              compareTable: {
                headers: ["情境類型", "適用規範重點", "申訴對象與救濟"],
                rows: [
                  ["僱用 10–29 人事業單位", "須設立性騷擾申訴管道並公開揭示", "員工向雇主申訴；雇主知悉即須立即糾正補救"],
                  ["僱用 30 人以上事業單位", "須訂定性騷擾防治措施、申訴及懲戒規範", "雇主須依規範調查懲戒，並通報地方主管機關"],
                  ["行為人為最高負責人／僱用人", "屬權勢性騷擾加重態樣", "被害人得逕向地方主管機關申訴，並可請求 3–5 倍懲罰性賠償"]
                ]
              },
              trapAlert: "修法後無論公司是否滿 30 人，只要雇主「知悉」職場性騷擾，即使被害人未正式提出申訴，雇主仍有採取立即有效糾正及補救措施的法定義務。"
            }
          ],
          questions: [
            {
              id: "civics-c2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於社會規範中「風俗習慣」、「倫理道德」與「法律」的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "法律是國家公權力保障的最低道德底線，具備明確的外在強制制裁力" },
                { label: "B", text: "倫理道德的規範範圍比法律更狹窄，因此不違法的行為必然合乎道德" },
                { label: "C", text: "風俗習慣一旦形成便永久固定不變，完全不受法律制度或社會變遷影響" },
                { label: "D", text: "所有宗教戒律皆由立法院三讀通過，違反者將由法院直接科處刑事罰金" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視各類社會規範的制裁來源與範圍：法律由國家制定並具外在強制力，是社會秩序的最低底線。",
                  "道德涵蓋範圍通常廣於法律，許多未觸法行為（如不讓座、背信棄義）仍可能受到道德譴責。"
                ],
                conceptBasis: "四大社會規範（風俗習慣、倫理道德、宗教信仰、法律）之強制力與交互演變。",
                optionAnalysis: {
                  A: "正確：法律透過公權力確保最低限度的社會秩序，具正式外在強制力。",
                  B: "錯誤：道德規範範圍比法律更廣，不違法不代表合乎道德。",
                  C: "錯誤：風俗習慣會隨時代演變，如喪葬禮俗與性別分工觀念皆持續轉型。",
                  D: "錯誤：宗教戒律屬於非正式規範，不由立法院制定，亦不由法院直接科處刑罰。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "台灣某大學為營造友善校園，除了鼓勵學生理解各國留學生飲食習慣，更在餐廳設立清真認證餐檯與祈禱室，並提供原住民族語學習資源。上述作法最符合下列哪一概念？",
              options: [
                { label: "A", text: "我族中心主義" },
                { label: "B", text: "多元文化主義" },
                { label: "C", text: "文化同化政策" },
                { label: "D", text: "社會達爾文主義" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題幹呈現學校不僅在態度上尊重差異，更投入實質硬體與制度資源（清真餐檯、祈禱室、族語資源）保障少數族群需求。",
                  "積極以制度與資源肯定文化差異並促成平等參與，即為多元文化主義的核心精神。"
                ],
                conceptBasis: "多元文化主義與文化多樣性的制度落實。",
                optionAnalysis: {
                  A: "錯誤：我族中心主義是以主流文化貶抑他者，與題意相反。",
                  B: "正確：透過實質空間與制度配置保障不同族群文化實踐，正是多元文化主義。",
                  C: "錯誤：同化政策要求少數群體放棄原有文化以融入主流。",
                  D: "錯誤：社會達爾文主義主張優勝劣敗，與文化平權無關。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "某市政府規劃新建大型運動中心，於設計階段先蒐集不同性別與年齡市民的使用時間統計，分析女性夜間運動安全顧慮與育兒家長托育需求，進而編列經費增設夜間照明、無障礙親子廁所與臨托空間。此規劃流程最能體現下列何種理念？",
              options: [
                { label: "A", text: "形式平等與齊頭式分配" },
                { label: "B", text: "文化相對論與放任原則" },
                { label: "C", text: "性別主流化與性別預算" },
                { label: "D", text: "私法自治與市場最小干預" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹依序運用了「性別統計」（使用時間）、「性別分析」（夜間安全與育兒需求）與「性別預算」（編列經費增設親子與照明設施）。",
                  "將性別觀點系統性納入政策規劃與預算編列，屬於標準的性別主流化實踐。"
                ],
                conceptBasis: "性別主流化工具（性別統計、性別分析、性別預算、性別影響評估）。",
                optionAnalysis: {
                  A: "錯誤：形式平等僅機械式給予相同設施，未考量不同群體的結構性需求差異。",
                  B: "錯誤：文化相對論探討跨文化理解，與公共設施性別友善設計無直接關聯。",
                  C: "正確：完整展現以性別統計與分析為基礎，並以性別預算回應差異需求的性別主流化流程。",
                  D: "錯誤：本案為政府主導之公共建設規劃，非私法自治領域。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "最新修法實務",
              stem: "依據 2024 年全面施行之《性別平等工作法》最新規定，關於職場性騷擾防治與救濟機制，下列敘述何者正確？",
              options: [
                { label: "A", text: "僱用未滿 30 人之企業完全免除設立申訴管道與知悉後補救的義務" },
                { label: "B", text: "被害人必須先向公司人資部門提出正式書面申訴，雇主才須採取補救措施" },
                { label: "C", text: "若行為人為公司總經理（最高負責人），被害人仍只能循公司內部申訴委員會處理" },
                { label: "D", text: "若行為人為最高負責人，被害人得逕向地方主管機關申訴，且法院得酌定 3 至 5 倍懲罰性賠償金" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視《性別平等工作法》修法重點：10 人以上未達 30 人須設申訴管道，30 人以上須訂定防治與懲戒規範。",
                  "雇主只要「知悉」即須採取立即有效糾正補救措施，不以被害人提出正式申訴為前提。",
                  "行為人為最高負責人或僱用人時，為避免球員兼裁判，允許被害人逕向地方主管機關申訴，並加重民事懲罰性賠償金至 3 至 5 倍。"
                ],
                conceptBasis: "《性別平等工作法》2023 年修法（2024 年 3 月施行）之雇主防治義務與權勢性騷擾加重責任。",
                optionAnalysis: {
                  A: "錯誤：10 至 29 人企業須設申訴管道，且所有規模雇主「知悉」時皆有補救義務。",
                  B: "錯誤：修法明定雇主「知悉」即須採取立即有效之糾正及補救措施，不待正式申訴。",
                  C: "錯誤：行為人為最高負責人時，被害人可直接向地方主管機關提出外部申訴。",
                  D: "正確：符合新法外部申訴機制與最高負責人 3 至 5 倍懲罰性賠償規定。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "甲男未經前女友同意，利用人工智慧深偽（Deepfake）技術將其臉部合成至不雅影片並上傳至付費群組牟利。依我國現行「數位性別暴力防制四法」修法後之規定，下列處置何者正確？",
              options: [
                { label: "A", text: "甲男涉犯《刑法》妨害性隱私及不實性影像罪，且平台業者接獲通知後負有限時移除下架義務" },
                { label: "B", text: "因影片身體並非前女友本人，故完全不構成犯罪，僅能循民事管道請求道歉" },
                { label: "C", text: "因屬個人言論與科技創作自由，政府與網路平台均無權要求限制瀏覽該影片" },
                { label: "D", text: "須待法院三審定讞後，主管機關始得命網際網路接取服務提供者採取限制接取措施" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "2023 年我國通過數位性暴力防制四法，於《刑法》增訂第 28 章之 1「妨害性隱私及不實性影像罪」。",
                  "製作及散布深偽不實性影像（尤以營利為目的者）將面臨加重刑責，且被害人可透過性影像處理中心要求平台業者限時限制瀏覽或移除下架。"
                ],
                conceptBasis: "《刑法》妨害性隱私及不實性影像罪與平台即時下架機制。",
                optionAnalysis: {
                  A: "正確：符合《刑法》第 319 條之 4 製作散布不實性影像罪與行政即時下架規定。",
                  B: "錯誤：修法已明確將深偽不實性影像納入刑罰規範，不以真實裸照為限。",
                  C: "錯誤：侵害他人人格權與性隱私不受言論自由保障，平台須依法配合移除。",
                  D: "錯誤：為防性影像快速擴散造成不可回復損害，無須等到三審定讞即可依法先行限制瀏覽或移除。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "制度法規辨析",
              stem: "關於我國婚姻平權與多元家庭制度之發展，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "我國於 2019 年施行《司法院釋字第748號解釋施行法》，保障同性二人成立具親密性及排他性之永久結合關係" },
                { label: "B", text: "目前同性配偶依專法規定，仍僅能收養他方親生子女，完全不得共同收養無血緣關係之兒童" },
                { label: "C", text: "現代家庭型態已趨於多元，除傳統核心家庭外，亦包含單親家庭、隔代教養家庭與同性配偶家庭" },
                { label: "D", text: "推動婚姻平權與友善家庭政策，有助於從制度面減少因性傾向所導致的法律權益落差" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤之選項。",
                  "立法院已於 2023 年 5 月修正《司法院釋字第748號解釋施行法》第 20 條，準用民法收養規定，正式開放同性配偶共同收養無血緣關係子女。"
                ],
                conceptBasis: "《司法院釋字第748號解釋施行法》2023 年共同收養修法與多元家庭平權。",
                optionAnalysis: {
                  A: "不選（敘述正確）：2019 年專法施行使台灣成為亞洲首個同婚合法國家。",
                  B: "正確（本敘述錯誤）：2023 年 5 月已修法通過，開放同性配偶準用民法共同收養無血緣子女。",
                  C: "不選（敘述正確）：當代台灣社會家庭組成多元，法律與福利政策亦逐步涵蓋各類家庭。",
                  D: "不選（敘述正確）：婚姻平權保障醫療代理、財產繼承與稅賦等平等權利。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 社會學者研究外籍女性家庭看護工在台灣的處境時指出，她們同時受到「跨國移工聘僱法規限制（不得任意轉換雇主）」、「高工時無適用勞基法之照護勞動低估」以及「身處私領域雇主家中較易面臨性騷擾卻求助困難」三重壓力。上述分析最貼近下列何種社會學觀點？",
              options: [
                { label: "A", text: "功能論的社會分工和諧觀" },
                { label: "B", text: "純粹文化相對論的非干預原則" },
                { label: "C", text: "交織性（Intersectionality）多重結構壓迫視角" },
                { label: "D", text: "古典自由主義的契約完全對等假設" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹指出外籍女性看護工同時承擔國籍／移工身分、性別照護分工與私領域勞動階級三層交錯的結構性限制。",
                  "此種強調多項社會身分彼此交疊並產生獨特複合壓迫的分析框架，即為克倫肖提出的「交織性」理論。"
                ],
                conceptBasis: "交織性（Intersectionality）理論與多重弱勢處境分析。",
                optionAnalysis: {
                  A: "錯誤：功能論強調分工對維持社會穩定的正向貢獻，未著重批判結構性壓迫。",
                  B: "錯誤：文化相對論探討跨文化價值理解，無法解釋制度與勞動法規造成的複合不利。",
                  C: "正確：準確指出性別、國籍與職業階級交織所產生的複合結構性弱勢。",
                  D: "錯誤：古典自由主義假設勞雇議約對等，正好忽略了題幹中不對等的結構限制。"
                }
              }
            },
            {
              id: "civics-c2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 勞動部統計顯示某年台灣兩性平均時薪差距約為 15%，推算隔年同酬日落於 2 月下旬。若政策目標在於從根本縮減性別薪資差距，下列哪一組措施最能同時回應「垂直隔離」與「無償照顧負擔」兩項結構性成因？",
              options: [
                { label: "A", text: "全面禁止女性從事夜間輪班工作，並將產假費用改由雇主全額單獨負擔" },
                { label: "B", text: "強制所有產業一律採行單一固定薪資標準，取消績效獎金與職等制度" },
                { label: "C", text: "僅加強宣導個人職場談判技巧，避免國家介入托育服務與企業治理" },
                { label: "D", text: "推動企業揭露高階主管性別比例與薪資結構，並擴大平價公共托育與男性育嬰留停誘因" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "「垂直隔離」指女性晉升至高階管理層的玻璃天花板，需靠企業治理透明化（揭露高階主管性別比與薪資結構）與反歧視升遷制度改善。",
                  "「無償照顧負擔」集中於女性，需透過公共化托育服務與鼓勵雙親共擔（提高男性育嬰留停比率）來減輕母職懲罰。"
                ],
                conceptBasis: "性別薪資差距成因（水平／垂直隔離、無償照顧）與公共政策對策。",
                optionAnalysis: {
                  A: "錯誤：片面禁止夜間工作與將產假成本轉嫁雇主，反而會強化雇主不願僱用女性的統計歧視。",
                  B: "錯誤：取消職等與績效違反市場激勵原則，且未觸及照顧分工與升遷障礙。",
                  C: "錯誤：將結構性問題完全個人化，無法解決托育不足與企業玻璃天花板。",
                  D: "正確：同時針對企業高階性別透明化（破除垂直隔離）與公共托育、雙親育嬰假（分擔照顧責任）提出制度解方。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           二上 Ch2 (c2-1-u2)：社會階層、社會流動與社會安全網
           ================================================================== */
        {
          id: "c2-1-u2",
          gradeId: "c2",
          gradeLabel: "高二",
          semesterId: "c2-1",
          semesterLabel: "二上",
          bookLabel: "必修公民",
          track: "必修",
          code: "Ch2",
          title: "社會階層、社會流動與社會安全網",
          subtitle: "所得分配指標、貧窮界定、社會福利三支柱與長照年金改革",
          examTags: ["吉尼係數與羅倫茲曲線", "絕對與相對貧窮", "社會安全網三支柱", "高齡化與年金長照"],
          summary: "分析社會階層化與代間／代內社會流動機制，運用五等分位倍數與吉尼係數判讀所得分配不均，並掌握台灣社會保險、社會救助與福利服務三大支柱及高齡社會挑戰。",
          lessons: {
            basic: {
              focus: "區分社會階層與社會流動類型、理解絕對貧窮與相對貧窮差異，認識社會安全網三大支柱。",
              keyPoints: [
                {
                  heading: "社會階層化與社會流動四象限",
                  content: "社會成員依財富、權力與聲望等稀少資源分配不均形成「社會階層」。個人或群體在社會位置間移動稱為「社會流動」：依方向分為「垂直流動」（向上或向下跨越階層）與「水平流動」（同階層轉職）；依時間尺度分為「代內流動」（個人一生變化）與「代間流動」（子女與父母階層比較）。",
                  formula: "社會流動 ＝ 方向（垂直向上／向下 vs 水平） × 時間（代內 vs 代間）",
                  svgCaption: "社會流動類型矩陣與結構流動示意",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="社會流動類型矩陣">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">社會流動四大類型矩陣</text>' +
                    '<rect x="20" y="48" width="212" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">垂直流動（向上／向下）</text>' +
                    '<rect x="248" y="48" width="212" height="84" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">水平流動（同階層轉移）</text>' +
                    '<rect x="20" y="148" width="212" height="88" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="126" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">代內流動（個人職涯）</text>' +
                    '<rect x="248" y="148" width="212" height="88" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>' +
                    '<text x="354" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">代間流動（親子世代）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="94" text-anchor="middle" font-size="10.5" fill="#334155">社經地位發生高低變化</text>' +
                    '<text x="126" y="114" text-anchor="middle" font-size="10" fill="#1d4ed8">例：基層員工晉升為經理</text>' +
                    '<text x="354" y="94" text-anchor="middle" font-size="10.5" fill="#334155">職業或地點變動但階層不變</text>' +
                    '<text x="354" y="114" text-anchor="middle" font-size="10" fill="#0f766e">例：甲校教師調任乙校教師</text>' +
                    '<text x="126" y="194" text-anchor="middle" font-size="10.5" fill="#334155">同一人不同生命階段比較</text>' +
                    '<text x="126" y="214" text-anchor="middle" font-size="10" fill="#b45309">例：學徒創業成為企業主</text>' +
                    '<text x="354" y="194" text-anchor="middle" font-size="10.5" fill="#334155">子女與父母階層位置對照</text>' +
                    '<text x="354" y="214" text-anchor="middle" font-size="10" fill="#6d28d9">檢驗階級世襲與機會均等</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "台灣社會安全網三大支柱：保險、救助與福利服務",
                  content: "現代國家建構社會安全網以分散風險並保障基本尊嚴。第一支柱「社會保險」（健保、勞保、國保）採強制納保與共同分擔保費原則；第二支柱「社會救助」（低收入戶補助）採資產調查且免繳保費，作為最後防線；第三支柱「福利服務與津貼」（長照 2.0、托育、身障服務）則針對特定群體提供實物照顧與支持。",
                  formula: "社會安全網 ＝ 社會保險（風險分攤・繳保費） ＋ 社會救助（資產調查・最後防線） ＋ 福利服務（實物照顧）",
                  svgCaption: "台灣社會安全網三大支柱比較圖",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="社會安全網三大支柱">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">社會安全網三大支柱架構</text>' +
                    '<rect x="24" y="44" width="432" height="28" rx="6" fill="#1e293b"/>' +
                    '<text x="240" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">保障國民基本生活尊嚴與風險分攤</text>' +
                    '<rect x="24" y="84" width="134" height="132" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="91" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">社會保險</text>' +
                    '<rect x="173" y="84" width="134" height="132" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="240" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">社會救助</text>' +
                    '<rect x="322" y="84" width="134" height="132" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="389" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115e59">福利服務與津貼</text>' +
                    '<g class="svg-anno">' +
                    '<text x="91" y="130" text-anchor="middle" font-size="10.5" fill="#334155">強制納保・風險共擔</text>' +
                    '<text x="91" y="150" text-anchor="middle" font-size="10.5" fill="#334155">保費＋政府補助</text>' +
                    '<text x="91" y="170" text-anchor="middle" font-size="10" fill="#1d4ed8">不設資產門檻</text>' +
                    '<text x="91" y="196" text-anchor="middle" font-size="10" fill="#475569">例：健保、勞保、國保</text>' +
                    '<text x="240" y="130" text-anchor="middle" font-size="10.5" fill="#334155">國家稅收全額支應</text>' +
                    '<text x="240" y="150" text-anchor="middle" font-size="10.5" fill="#be123c">須經嚴格資產調查</text>' +
                    '<text x="240" y="170" text-anchor="middle" font-size="10" fill="#9f1239">最後一道防貧防線</text>' +
                    '<text x="240" y="196" text-anchor="middle" font-size="10" fill="#475569">例：低收入戶生活補助</text>' +
                    '<text x="389" y="130" text-anchor="middle" font-size="10.5" fill="#334155">依特定生命需求提供</text>' +
                    '<text x="389" y="150" text-anchor="middle" font-size="10.5" fill="#334155">實物照顧與現金津貼</text>' +
                    '<text x="389" y="170" text-anchor="middle" font-size="10" fill="#0f766e">補足市場照顧缺口</text>' +
                    '<text x="389" y="196" text-anchor="middle" font-size="10" fill="#475569">例：長照2.0、育兒津貼</text>' +
                    '</g>' +
                    '<rect x="24" y="226" width="432" height="20" rx="4" fill="#e2e8f0"/>' +
                    '<text x="240" y="240" text-anchor="middle" font-size="10.5" fill="#1e293b">社會安全網搭配累進稅制，共同發揮「所得重分配」功能</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "全民健康保險與低收入戶生活扶助，何者需要進行家庭動產與不動產的「資產調查」？",
                answer: "低收入戶生活扶助（屬社會救助）需要進行嚴格資產調查；全民健保（屬社會保險）採強制納保與繳費原則，不設資產排除門檻。"
              }
            },
            standard: {
              focus: "判讀羅倫茲曲線、吉尼係數與五等分位所得倍數，理解絕對／相對貧窮與政府移轉收支的重分配效果。",
              keyPoints: [
                {
                  heading: "羅倫茲曲線、吉尼係數與五等分位所得倍數",
                  content: "衡量所得分配不均最常用兩項指標：(1) 五等分位所得倍數：將全國家庭依可支配所得由低至高分為五組，計算最高 20% 與最低 20% 平均所得之比值；(2) 吉尼係數（Gini Coefficient）：由羅倫茲曲線與完全均等線間的面積 A，除以完全均等線下方總面積（A＋B）。吉尼係數介於 0 與 1 之間，數值越大代表所得分配越不均（國際警戒線常以 0.4 為參考）。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>G</mi><mo>=</mo><mfrac><mi>A</mi><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><mn>0</mn><mo>≤</mo><mi>G</mi><mo>≤</mo><mn>1</mn><mo>)</mo></mrow></math>',
                  svgCaption: "羅倫茲曲線與吉尼係數幾何面積示意圖",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="羅倫茲曲線與吉尼係數">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">羅倫茲曲線與吉尼係數 G = A / (A + B)</text>' +
                    '<line x1="66" y1="216" x2="246" y2="216" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="66" y1="216" x2="66" y2="48" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="246" y1="216" x2="246" y2="48" stroke="#cbd5e1" stroke-dasharray="4 3"/>' +
                    '<line x1="66" y1="48" x2="246" y2="48" stroke="#cbd5e1" stroke-dasharray="4 3"/>' +
                    '<path d="M66,216 L246,48 Q198,162 66,216 Z" fill="#bfdbfe" fill-opacity="0.75"/>' +
                    '<path d="M66,216 Q198,162 246,48 L246,216 Z" fill="#ccfbf1" fill-opacity="0.7"/>' +
                    '<line x1="66" y1="216" x2="246" y2="48" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="5 3"/>' +
                    '<path d="M66,216 Q198,162 246,48" fill="none" stroke="#be123c" stroke-width="2.5"/>' +
                    '<text x="156" y="238" text-anchor="middle" font-size="10.5" fill="#334155">家庭戶數累積百分比 (%)</text>' +
                    '<text x="34" y="136" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 34 136)">所得累積百分比 (%)</text>' +
                    '<text x="56" y="220" text-anchor="end" font-size="10" fill="#475569">0</text>' +
                    '<text x="246" y="229" text-anchor="middle" font-size="10" fill="#475569">100%</text>' +
                    '<text x="58" y="52" text-anchor="end" font-size="10" fill="#475569">100%</text>' +
                    '<g class="svg-anno">' +
                    '<text x="148" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">A</text>' +
                    '<text x="210" y="192" text-anchor="middle" font-size="13" font-weight="700" fill="#115e59">B</text>' +
                    '<text x="140" y="96" text-anchor="middle" font-size="10" fill="#1d4ed8">完全均等線</text>' +
                    '<text x="206" y="144" text-anchor="middle" font-size="10" fill="#be123c">羅倫茲曲線</text>' +
                    '<rect x="272" y="54" width="186" height="162" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="365" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">判讀要點</text>' +
                    '<text x="284" y="100" font-size="10.5" fill="#334155">• 曲線越彎向右下方：</text>' +
                    '<text x="294" y="117" font-size="10.5" fill="#be123c">A 擴大 → G 越接近 1</text>' +
                    '<text x="294" y="134" font-size="10.5" fill="#be123c">（貧富差距擴大）</text>' +
                    '<text x="284" y="158" font-size="10.5" fill="#334155">• 累進稅與社福移轉：</text>' +
                    '<text x="294" y="175" font-size="10.5" fill="#0f766e">曲線往對角線拉近</text>' +
                    '<text x="294" y="192" font-size="10.5" fill="#0f766e">→ 吉尼係數下降</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "絕對貧窮、相對貧窮與高齡化長照年金改革",
                  content: "「絕對貧窮」以維持最低生理生存所需費用為門檻（如世界銀行每日固定美元標準）；「相對貧窮」則依社會整體所得水準界定，我國《社會救助法》即以當地每人可支配所得中位數 60% 作為最低生活費（貧窮線）。面對少子化與超高齡社會，台灣推動長照 2.0（稅收制為主）並進行軍公教與勞保年金檢討，核心課題在於維持「世代正義」與基金財務永續。",
                  formula: "我國最低生活費（相對貧窮線） ＝ 當地每人可支配所得中位數 × 60%",
                  svgCaption: "絕對與相對貧窮界定及高齡社會財務壓力",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="貧窮界定與高齡化社會挑戰">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">貧窮線界定與高齡社會福利挑戰</text>' +
                    '<rect x="20" y="48" width="212" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">絕對貧窮 vs 相對貧窮</text>' +
                    '<rect x="248" y="48" width="212" height="90" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">低收入戶資格審核</text>' +
                    '<rect x="20" y="152" width="440" height="90" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">超高齡社會雙重課題：年金永續與長照 2.0</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="94" text-anchor="middle" font-size="10.5" fill="#334155">絕對：基本生存溫飽標準</text>' +
                    '<text x="126" y="114" text-anchor="middle" font-size="10.5" fill="#1d4ed8">相對：所得中位數 60%</text>' +
                    '<text x="126" y="130" text-anchor="middle" font-size="10" fill="#64748b">反映社會參與與相對剝奪</text>' +
                    '<text x="354" y="94" text-anchor="middle" font-size="10.5" fill="#334155">須同時符合三項條件：</text>' +
                    '<text x="354" y="114" text-anchor="middle" font-size="10" fill="#78350f">1. 每人每月所得低於最低生活費</text>' +
                    '<text x="354" y="130" text-anchor="middle" font-size="10" fill="#78350f">2. 動產與 3. 不動產不逾限額</text>' +
                    '<text x="132" y="200" text-anchor="middle" font-size="10.5" fill="#334155">年金改革：多繳、少領、延後退</text>' +
                    '<text x="132" y="222" text-anchor="middle" font-size="10" fill="#0f766e">平衡在職青壯與退休世代負擔</text>' +
                    '<text x="348" y="200" text-anchor="middle" font-size="10.5" fill="#334155">長照 2.0：在地老化・ABC 據點</text>' +
                    '<text x="348" y="222" text-anchor="middle" font-size="10" fill="#0f766e">財源採房地合一稅、遺贈稅、菸稅</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "為何台北市的低收入戶「最低生活費」門檻高於非六都縣市？",
                answer: "因為我國採「相對貧窮」概念，依各地區每人可支配所得中位數之 60% 訂定最低生活費，台北市所得中位數與生活物價較高，故貧窮線標準隨之較高。"
              }
            },
            advanced: {
              focus: "剖析布迪厄三種資本與階級再製機制，並比較社會福利體制模式與移轉收支對貧富差距的量化影響。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 布迪厄三種資本與教育階級再製",
                  content: "法國社會學家布迪厄（Pierre Bourdieu）指出，社會階層不僅取決於「經濟資本」（金錢與資產），還包含「文化資本」（語言品味、教育文憑、家庭閱讀氛圍）與「社會資本」（人脈網絡與社會關係）。優勢階級能將經濟資本轉化為子女的課外學習與文化資本，使教育體制在看似公平的競爭下，無形中強化「階級再製」（Class Reproduction）。",
                  formula: "經濟資本 ⇄ 文化資本（體現／客體／制度化） ⇄ 社會資本 → 影響代間社會流動",
                  svgCaption: "布迪厄三種資本相互轉換與階級再製模型",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="布迪厄三種資本轉換模型">' +
                    '<defs><marker id="civics-c2-1-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">布迪厄（Bourdieu）三種資本與階級再製</text>' +
                    '<rect x="172" y="46" width="136" height="54" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">經濟資本</text>' +
                    '<rect x="30" y="142" width="156" height="58" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>' +
                    '<text x="108" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">文化資本</text>' +
                    '<rect x="294" y="142" width="156" height="58" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="372" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">社會資本</text>' +
                    '<line x1="194" y1="100" x2="142" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#civics-c2-1-u2-a1-arr)"/>' +
                    '<line x1="286" y1="100" x2="338" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#civics-c2-1-u2-a1-arr)"/>' +
                    '<line x1="186" y1="171" x2="290" y2="171" stroke="#475569" stroke-width="2" marker-end="url(#civics-c2-1-u2-a1-arr)"/>' +
                    '<g class="svg-anno">' +
                    '<text x="240" y="88" text-anchor="middle" font-size="10" fill="#334155">財富、不動產、可支配所得</text>' +
                    '<text x="108" y="186" text-anchor="middle" font-size="10" fill="#334155">學歷、語言能力、藝文素養</text>' +
                    '<text x="372" y="186" text-anchor="middle" font-size="10" fill="#334155">人脈網絡、校友與家族資源</text>' +
                    '<text x="240" y="162" text-anchor="middle" font-size="9.5" fill="#475569">相互轉換</text>' +
                    '</g>' +
                    '<rect x="24" y="214" width="432" height="30" rx="6" fill="#fef3c7" stroke="#f59e0b"/>' +
                    '<text x="240" y="233" text-anchor="middle" font-size="10.5" fill="#92400e">破除階級再製：獎助學金、繁星與希望入學、偏鄉數位與免費課輔</text>' +
                    '</svg>'
                },
                {
                  heading: "[超綱延伸] 福利國家三類型與政府移轉收支效果",
                  content: "學者艾斯平-安德森（Esping-Andersen）依「去商品化」程度將福利體制分為：(1) 自由主義模式（如美英，重視市場與資產調查救助）；(2) 保守統合主義模式（如德法，依職業社會保險分層）；(3) 社會民主模式（如北歐，高稅賦與普及式公民福利）。主計總處統計亦顯示，台灣透過「政府移轉收支」（累進所得稅扣減高所得＋社福補助挹注低所得），每年可使五等分位所得倍數顯著縮小。",
                  formula: "可支配所得 ＝ 市場原始所得 － 直接稅與保費 ＋ 政府移轉給付（社福補助）",
                  svgCaption: "政府移轉收支縮減五等分位所得倍數示意",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="政府移轉收支縮減所得差距">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">福利國家三模式與政府移轉收支效果</text>' +
                    '<rect x="20" y="44" width="138" height="74" rx="8" fill="#fff1f2" stroke="#fda4af"/>' +
                    '<text x="89" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">自由主義模式</text>' +
                    '<rect x="171" y="44" width="138" height="74" rx="8" fill="#fffbeb" stroke="#fcd34d"/>' +
                    '<text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">保守統合模式</text>' +
                    '<rect x="322" y="44" width="138" height="74" rx="8" fill="#f0fdfa" stroke="#5eead4"/>' +
                    '<text x="391" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115e59">社會民主模式</text>' +
                    '<rect x="20" y="132" width="440" height="110" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="240" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">台灣家庭五等分位所得倍數縮減示意</text>' +
                    '<rect x="44" y="168" width="260" height="22" rx="4" fill="#fca5a5"/>' +
                    '<rect x="44" y="202" width="206" height="22" rx="4" fill="#6ee7b7"/>' +
                    '<g class="svg-anno">' +
                    '<text x="89" y="84" text-anchor="middle" font-size="10" fill="#334155">市場優先・補殘救助</text>' +
                    '<text x="89" y="102" text-anchor="middle" font-size="10" fill="#be123c">去商品化程度低</text>' +
                    '<text x="240" y="84" text-anchor="middle" font-size="10" fill="#334155">職業別社會保險</text>' +
                    '<text x="240" y="102" text-anchor="middle" font-size="10" fill="#b45309">去商品化程度中</text>' +
                    '<text x="391" y="84" text-anchor="middle" font-size="10" fill="#334155">高稅賦・普及公民權</text>' +
                    '<text x="391" y="102" text-anchor="middle" font-size="10" fill="#0f766e">去商品化程度高</text>' +
                    '<text x="52" y="183" font-size="10.5" font-weight="700" fill="#7f1d1d">移轉前原始所得倍數（約 7.5 倍）</text>' +
                    '<text x="314" y="183" font-size="10" fill="#be123c">未含稅賦與補助</text>' +
                    '<text x="52" y="217" font-size="10.5" font-weight="700" fill="#065f46">移轉後可支配倍數（約 6.1 倍）</text>' +
                    '<text x="260" y="217" font-size="10" fill="#0f766e">累進稅＋社福縮減約 1.4 倍</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "「去商品化」（Decommodification）程度越高代表什麼意義？",
                answer: "代表國民即使暫時離開勞動市場（如失業、育兒、生病或年老），仍能透過國家普及式社會福利維持有尊嚴的生活，而不必完全依賴出賣勞動力維生。"
              }
            }
          },
          confusions: [
            {
              title: "社會保險 vs 社會救助 vs 福利津貼",
              compareTable: {
                headers: ["比較項目", "社會保險", "社會救助", "福利服務／津貼"],
                rows: [
                  ["財源方式", "被保險人、雇主、政府三方分擔保費", "完全由政府稅收支應", "政府稅收編列專款或指定稅源"],
                  ["資產調查", "不需資產調查（強制納保）", "須嚴格資產與所得調查", "多數不需資產調查（部分設排富）"],
                  ["台灣實例", "全民健保、勞工保險、國民年金", "低收入戶／中低收入戶生活扶助", "長照 2.0 居家服務、育兒津貼"]
                ]
              },
              trapAlert: "切勿將「國民年金保險」誤歸類為社會救助！國民年金須繳納保費並具強制納保特性，屬於社會保險；僅免繳保費且經資產審查的低收入戶補助才屬社會救助。"
            },
            {
              title: "絕對貧窮 vs 相對貧窮",
              compareTable: {
                headers: ["比較項目", "絕對貧窮", "相對貧窮"],
                rows: [
                  ["衡量標準", "維持基本生理生存（食物、居所）之固定費用", "低於該社會整體所得水準一定比例（如中位數 60%）"],
                  ["隨經濟成長變化", "基準線固定，經濟成長時貧窮率通常下降", "隨所得中位數上移而調升，反映社會相對剝奪感"],
                  ["主要用途", "跨國開發中國家極端貧窮比較", "已開發國家與台灣各縣市低收入戶認定基準"]
                ]
              },
              trapAlert: "相對貧窮線關注的不僅是「吃得飽」，更重視是否能維持該社會基本尊嚴與參與能力；即使經濟全面成長，若分配惡化，相對貧窮人口仍可能增加。"
            }
          ],
          questions: [
            {
              id: "civics-c2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "小陳原本在台北擔任公立高中公民科教師，今年透過教師介聘調動至高雄某公立高中繼續任教公民科。若以社會流動的類型分析，小陳的職位變動最符合下列何者？",
              options: [
                { label: "A", text: "向上垂直流動" },
                { label: "B", text: "水平流動" },
                { label: "C", text: "代間向下流動" },
                { label: "D", text: "結構性垂直流動" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "小陳僅更換服務地點（台北至高雄），職業類別、薪資級距與社會聲望並未發生高低階層變化。",
                  "社經地位不變的職業或地理移動屬於水平流動。"
                ],
                conceptBasis: "社會流動之垂直流動與水平流動辨析。",
                optionAnalysis: {
                  A: "錯誤：未發生社經地位或職級之上升。",
                  B: "正確：同職類、同階層之地理與職務轉換屬於水平流動。",
                  C: "錯誤：題幹未比較小陳與其父母的世代階層，不屬代間流動。",
                  D: "錯誤：未涉及產業轉型帶來的整體階層升降。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "下列台灣各項社會福利措施中，何者屬於「社會救助」而非「社會保險」？",
              options: [
                { label: "A", text: "全民健康保險" },
                { label: "B", text: "勞工職業災害保險" },
                { label: "C", text: "低收入戶家庭生活扶助金" },
                { label: "D", text: "國民年金保險" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "社會保險需定期繳納保費並具風險分攤特性，如健保、勞保、職災保險與國民年金。",
                  "社會救助由國家稅收全額支應、免繳保費，並須通過家庭所得與動產不動產之資產調查，如低收入戶生活扶助。"
                ],
                conceptBasis: "社會安全網三大支柱（社會保險、社會救助、福利服務）分類。",
                optionAnalysis: {
                  A: "錯誤：全民健保須繳納保費，屬於社會保險。",
                  B: "錯誤：勞工職災保險由雇主投保繳費，屬於社會保險。",
                  C: "正確：低收入戶生活扶助採資產調查、國家稅收支應，屬於社會救助。",
                  D: "錯誤：國民年金保險須按期繳納保費，屬於社會保險。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "某國主計單位公布年度家庭收支調查報告：該國今年羅倫茲曲線相較於五年前明顯向右下方彎曲，且吉尼係數由 0.34 上升至 0.42。根據上述數據，下列推論何者最為合理？",
              options: [
                { label: "A", text: "該國整體國民平均所得必然呈現大幅衰退" },
                { label: "B", text: "該國所得分配趨於平均，已達成完全均等狀態" },
                { label: "C", text: "該國五等分位所得倍數必然大幅下降" },
                { label: "D", text: "該國所得分配不均程度惡化，貧富差距已逾 0.4 國際警戒參考值" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "羅倫茲曲線越向右下方凹陷，代表曲線與 45 度完全均等線之間夾出的面積 A 越大。",
                  "吉尼係數 G = A / (A + B) 由 0.34 升至 0.42，意味所得分配不均惡化並超過 0.4 警戒線。"
                ],
                conceptBasis: "羅倫茲曲線形狀變化與吉尼係數判讀。",
                optionAnalysis: {
                  A: "錯誤：吉尼係數衡量的是「分配均等程度」，無法單獨推論平均所得水準升降。",
                  B: "錯誤：曲線越靠近對角線、吉尼係數越接近 0 才代表分配越平均。",
                  C: "錯誤：所得分配惡化時，最高 20% 與最低 20% 之所得倍數通常同步擴大而非下降。",
                  D: "正確：曲線右移且吉尼係數升破 0.4，顯示貧富差距擴大。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "依我國《社會救助法》規定，直轄市與各縣市主管機關訂定「最低生活費」作為審核低收入戶的所得基準。關於該基準的訂定原則，下列敘述何者正確？",
              options: [
                { label: "A", text: "採相對貧窮概念，以當地最近一年每人可支配所得中位數 60% 訂定" },
                { label: "B", text: "採絕對貧窮概念，全國各縣市統一適用完全相同的固定金額" },
                { label: "C", text: "只要家庭平均每人每月所得低於最低生活費，不問名下房產價值一律核定為低收入戶" },
                { label: "D", text: "僅以當地最高 20% 家庭平均所得的 10% 作為基準，不受物價變動影響" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "台灣低收入戶所得門檻「最低生活費」係依各地區最近一年每人可支配所得中位數 60% 計算，屬相對貧窮指標。",
                  "因此物價與所得較高的直轄市（如台北市）最低生活費高於其他縣市；且實務審核除所得外，尚須審查動產與不動產限額。"
                ],
                conceptBasis: "我國《社會救助法》相對貧窮線（中位數 60%）與資產調查要件。",
                optionAnalysis: {
                  A: "正確：精準描述我國以當地每人可支配所得中位數 60% 訂定最低生活費之相對貧窮標準。",
                  B: "錯誤：各地區所得水準不同，各縣市最低生活費金額並不相同。",
                  C: "錯誤：除所得低於最低生活費外，家庭動產（存款投資）與不動產皆須不超過公告限額。",
                  D: "錯誤：計算基準為可支配所得「中位數」之 60%，非最高組平均所得之 10%。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "政策實務分析",
              stem: "台灣將於近年邁入「超高齡社會」（65 歲以上人口逾 20%），政府推動「長照 2.0」並檢討各類退休年金制度。關於我國長照 2.0 與年金改革之敘述，下列何者正確？",
              options: [
                { label: "A", text: "長照 2.0 財源完全採用強制薪資扣繳之社會保險制，與稅收完全無關" },
                { label: "B", text: "長照 2.0 強調社區整體照顧與在地老化，主要財源包含遺贈稅、菸稅及房地合一稅等指定稅收" },
                { label: "C", text: "年金改革旨在讓退休人員全面領取高於在職薪資的所得替代率" },
                { label: "D", text: "高齡化與少子化會使扶老比逐年下降，減輕年輕受僱世代的保費負擔" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "台灣長照 2.0 採「稅收制」，指定遺產及贈與稅、菸稅、房地合一稅等作為長照基金主要財源，並建立社區 ABC 三級據點推動在地老化。",
                  "高齡少子化使扶老比持續攀升，年金改革的核心在於適度調降過高所得替代率、微調費率與延後請領年齡以維繫世代正義。"
                ],
                conceptBasis: "長照 2.0 稅收制財源架構與高齡化年金改革課題。",
                optionAnalysis: {
                  A: "錯誤：我國現行長照 2.0 採稅收制而非社會保險制。",
                  B: "正確：符合我國長照 2.0 指定稅源與在地老化服務模式。",
                  C: "錯誤：年金改革是為了避免基金破產而合理化過高的所得替代率。",
                  D: "錯誤：高齡少子化會使扶老比上升，加重青壯年工作人口負擔。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "觀念辨析",
              stem: "關於政府「移轉收支」對所得分配的影響，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "對高所得家庭課徵累進綜合所得稅，有助於縮小移轉後之五等分位所得倍數" },
                { label: "B", text: "政府發放低收入戶扶助金與弱勢育兒津貼，屬於對家庭的正向移轉給付" },
                { label: "C", text: "政府全面調高無差別的營業稅（消費稅）稅率，其縮減貧富差距的效果必優於累進所得稅" },
                { label: "D", text: "比較移轉前與移轉後的吉尼係數，可評估政府財稅與社福制度的重分配成效" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤之選項。",
                  "營業稅屬於間接消費稅，由於低所得家庭將較高比例所得用於日常消費，因此營業稅實質上具有「累退」效果，不利於縮減貧富差距。"
                ],
                conceptBasis: "直接累進稅 vs 間接消費稅之所得重分配效果。",
                optionAnalysis: {
                  A: "不選（敘述正確）：累進直接稅使高所得者負擔較高稅率，有效縮減差距。",
                  B: "不選（敘述正確）：針對弱勢群體之現金補助能直接提升低所得組可支配所得。",
                  C: "正確（本敘述錯誤）：營業稅對低所得家庭負擔比例較重（具累退性），縮減貧富差距效果遠遜於累進所得稅。",
                  D: "不選（敘述正確）：移轉前後吉尼係數差額即反映財稅與社福政策的重分配力道。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 社會學研究發現，即使大學入學測驗形式上對所有考生採相同計分標準，來自高社經背景家庭的學生仍因從小擁有雙語環境、豐富藏書、多元營隊與熟悉學術表達方式，而更容易進入頂尖科系。此現象最能印證布迪厄（Bourdieu）所提出的哪一概念？",
              options: [
                { label: "A", text: "水平社會流動" },
                { label: "B", text: "絕對貧窮陷阱" },
                { label: "C", text: "福利依賴文化" },
                { label: "D", text: "文化資本與教育階級再製" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題幹中「雙語環境、藏書、藝文營隊與學術表達能力」皆屬於優勢家庭傳遞給子女的「文化資本」。",
                  "學校與入學評量往往偏好主流優勢階級的文化品味與能力，使原初階級優勢透過教育文憑合法化並代代延續，即為布迪厄所稱的「階級再製」。"
                ],
                conceptBasis: "布迪厄文化資本（體現、客體、制度化）與階級再製理論。",
                optionAnalysis: {
                  A: "錯誤：水平流動指同階層職業轉換，與教育優勢傳遞無關。",
                  B: "錯誤：題幹聚焦優勢階級如何透過文化資源維持地位，非基本生存層面的絕對貧窮。",
                  C: "錯誤：福利依賴指過度仰賴政府救助而降低工作意願之爭議，與題意無關。",
                  D: "正確：完整對應布迪厄經濟資本轉化為文化資本並造成階級再製的核心論點。"
                }
              }
            },
            {
              id: "civics-c2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 依艾斯平-安德森（Esping-Andersen）的福利體制分類，北歐國家（如瑞典、丹麥）通常課徵較高個人所得稅與消費稅，並以此提供全民普及式免費高等教育、公托與高水準育嬰津貼，大幅降低國民對勞動市場的生存依賴。此一模式稱為何者？",
              options: [
                { label: "A", text: "社會民主模式（高去商品化程度）" },
                { label: "B", text: "自由主義模式（低去商品化程度）" },
                { label: "C", text: "補殘式企業福利模式" },
                { label: "D", text: "完全放任夜警國家模式" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "北歐體制以「公民權」為給付基礎、強調普及式公共服務與高稅賦重分配，使人民在失業、育兒或求學期間仍能維持高品質生活。",
                  "此種「去商品化」程度最高、強調普遍團結的體制即為「社會民主模式」。"
                ],
                conceptBasis: "艾斯平-安德森福利資本主義三個世界（自由、保守統合、社會民主）與去商品化概念。",
                optionAnalysis: {
                  A: "正確：北歐高稅賦、普及福利與高去商品化特徵正是社會民主模式。",
                  B: "錯誤：自由主義模式（如美英）強調市場機制與針對窮人的資產調查式補殘救助，去商品化程度低。",
                  C: "錯誤：企業福利依附於受僱身分，非北歐以國家普及公民權為核心之體制。",
                  D: "錯誤：夜警國家主張政府僅負責國防治安，不介入社會福利。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           二上 Ch3 (c2-1-u3)：勞動三權、市場經濟與資源分配
           ================================================================== */
        {
          id: "c2-1-u3",
          gradeId: "c2",
          gradeLabel: "高二",
          semesterId: "c2-1",
          semesterLabel: "二上",
          bookLabel: "必修公民",
          track: "必修",
          code: "Ch3",
          title: "勞動三權、市場經濟與資源分配",
          subtitle: "機會成本、比較利益、供需均衡、經濟剩餘與勞動法制",
          examTags: ["機會成本與比較利益", "需求供給與市場均衡", "消費者與生產者剩餘", "勞基法與勞動三權"],
          summary: "從資源稀少性出發，掌握機會成本、比較利益專業分工、供需均衡與經濟剩餘（CS/PS）分析，並結合我國《勞動基準法》、《最低工資法》與勞動三法理解集體勞動權保障。",
          lessons: {
            basic: {
              focus: "理解資源稀少性與機會成本、區分絕對利益與比較利益，並認識勞基法工時與最低工資基本保障。",
              keyPoints: [
                {
                  heading: "資源稀少性、機會成本與比較利益法則",
                  content: "因資源有限而慾望無窮，任何選擇必伴隨代價：「機會成本」是指在所有被放棄的選項中，價值最高者的代價（包含外顯支出與隱含放棄之所得）。在分工合作中，應依「比較利益法則」——由生產該財貨機會成本較低者專業生產並進行交換，即使某方在兩項產品皆具絕對利益，雙方仍可透過專業分工創造總產出增加與雙贏。",
                  formula: "機會成本 ＝ 外顯成本（實際支出） ＋ 隱含成本（放棄之最高潛在收益）",
                  svgCaption: "機會成本構成與比較利益分工邏輯",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="機會成本與比較利益分工">' +
                    '<defs><marker id="civics-c2-1-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">機會成本結構與比較利益專業分工</text>' +
                    '<rect x="20" y="48" width="210" height="114" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="125" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">機會成本（經濟成本）</text>' +
                    '<rect x="250" y="48" width="210" height="114" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="355" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">比較利益法則</text>' +
                    '<line x1="230" y1="105" x2="247" y2="105" stroke="#1d4ed8" stroke-width="2" marker-end="url(#civics-c2-1-u3-b1-arr)"/>' +
                    '<g class="svg-anno">' +
                    '<rect x="34" y="82" width="182" height="30" rx="5" fill="#ffffff" stroke="#93c5fd"/>' +
                    '<text x="125" y="101" text-anchor="middle" font-size="10.5" fill="#1e3a8a">外顯成本：租金、原料、學費</text>' +
                    '<rect x="34" y="120" width="182" height="30" rx="5" fill="#ffffff" stroke="#93c5fd"/>' +
                    '<text x="125" y="139" text-anchor="middle" font-size="10.5" fill="#be123c">隱含成本：放棄之最高薪資</text>' +
                    '<text x="355" y="96" text-anchor="middle" font-size="10.5" fill="#334155">不看誰產量絕對多（絕對利益）</text>' +
                    '<text x="355" y="118" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">看誰的「機會成本較低」</text>' +
                    '<text x="355" y="140" text-anchor="middle" font-size="10" fill="#475569">專攻低機會成本項目再貿易</text>' +
                    '</g>' +
                    '<rect x="20" y="178" width="440" height="64" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="240" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">關鍵計算：經濟利潤 vs 會計利潤</text>' +
                    '<text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#78350f">會計利潤 ＝ 總收益 － 外顯成本 ｜ 經濟利潤 ＝ 總收益 －（外顯成本 ＋ 隱含成本）</text>' +
                    '</svg>'
                },
                {
                  heading: "《勞動基準法》工時底線與《最低工資法》保障",
                  content: "為平衡勞雇議約權不對等，我國以《勞動基準法》訂定勞動條件最低標準：每日正常工時不得逾 8 小時、每週不得逾 40 小時，採「一例一休」（每 7 日中須有 1 日例假與 1 日休息日），每月延長工時（加班）原則上限 46 小時（經工會或勞資會議同意單月得至 54 小時，每三個月不得逾 138 小時）。另《最低工資法》自 2024 年施行，明定審議指標（以 CPI 年增率為應參採指標），2025 年最低工資為月薪 28,590 元、時薪 190 元（2026 年起調整為月薪 29,500 元、時薪 196 元）。",
                  formula: "正常工時：8 小時/日、40 小時/週｜加班上限：46 小時/月（彈性 54 小時/月、138 小時/3 月）",
                  svgCaption: "台灣勞基法工時規範與勞動三權保障架構",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勞基法工時與最低工資規範">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">個別勞動法底線：工時與最低工資保障</text>' +
                    '<rect x="20" y="48" width="136" height="106" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">正常工時上限</text>' +
                    '<rect x="172" y="48" width="136" height="106" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">加班工時上限</text>' +
                    '<rect x="324" y="48" width="136" height="106" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">最低工資法</text>' +
                    '<g class="svg-anno">' +
                    '<text x="88" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">8 小時／日</text>' +
                    '<text x="88" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">40 小時／週</text>' +
                    '<text x="88" y="138" text-anchor="middle" font-size="10" fill="#475569">落實一例一休</text>' +
                    '<text x="240" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">原則 46 小時／月</text>' +
                    '<text x="240" y="116" text-anchor="middle" font-size="10" fill="#334155">勞資同意可至 54 時</text>' +
                    '<text x="240" y="138" text-anchor="middle" font-size="10" fill="#334155">3 個月不逾 138 時</text>' +
                    '<text x="392" y="96" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">2024 專法施行</text>' +
                    '<text x="392" y="116" text-anchor="middle" font-size="10" fill="#334155">應參採 CPI 年增率</text>' +
                    '<text x="392" y="138" text-anchor="middle" font-size="10" fill="#334155">維持基本購買力</text>' +
                    '</g>' +
                    '<rect x="20" y="170" width="440" height="70" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>' +
                    '<text x="240" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">休息日 vs 例假日核心差異</text>' +
                    '<text x="240" y="214" text-anchor="middle" font-size="10" fill="#334155">休息日：經勞工同意可加班並加給加班費｜例假日：非因天災事變突發事件，原則不得出勤</text>' +
                    '<text x="240" y="232" text-anchor="middle" font-size="10" fill="#475569">勞基法為最低門檻，勞雇約定優於法令有效、低於法令則無效</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "甲生放棄月薪 36,000 元的工作去創業，每月店租與原料支出 40,000 元，月營收 80,000 元。其會計利潤與經濟利潤各是多少？",
                answer: "會計利潤 ＝ 80,000 － 40,000 ＝ 40,000 元；經濟利潤 ＝ 80,000 －（40,000 ＋ 36,000）＝ 4,000 元。"
              }
            },
            standard: {
              focus: "熟練供需法則與均衡移動分析、計算消費者剩餘（CS）與生產者剩餘（PS），並掌握勞動三法運作要件。",
              keyPoints: [
                {
                  heading: "需求供給均衡與經濟剩餘（CS 與 PS）",
                  content: "市場價格由需求曲線（D，負斜率）與供給曲線（S，正斜率）交點決定均衡價格 P* 與均衡數量 Q*。必須嚴格區分「需求量變動」（自身價格改變，沿同一曲線點移動）與「需求變動」（所得、偏好、替代品或互補品價格改變，整條曲線左右平移）。均衡時，消費者願付最高價與實付市價之差額總和為「消費者剩餘（CS）」，實收市價與廠商邊際成本之差額總和為「生產者剩餘（PS）」，兩者之和即社會總剩餘。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>CS</mi><mo>=</mo><mfrac><mrow><mo>(</mo><msub><mi>P</mi><mo>max</mo></msub><mo>−</mo><msup><mi>P</mi><mo>*</mo></msup><mo>)</mo><mo>×</mo><msup><mi>Q</mi><mo>*</mo></msup></mrow><mn>2</mn></mfrac><mo>,</mo><mspace width="0.8em"/><mi>PS</mi><mo>=</mo><mfrac><mrow><mo>(</mo><msup><mi>P</mi><mo>*</mo></msup><mo>−</mo><msub><mi>P</mi><mo>min</mo></msub><mo>)</mo><mo>×</mo><msup><mi>Q</mi><mo>*</mo></msup></mrow><mn>2</mn></mfrac></mrow></math>',
                  svgCaption: "完全競爭市場供需均衡與 CS／PS 幾何面積",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="供需均衡與消費者生產者剩餘">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">市場均衡（P*, Q*）與消費者／生產者剩餘</text>' +
                    '<line x1="62" y1="216" x2="270" y2="216" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="62" y1="216" x2="62" y2="44" stroke="#334155" stroke-width="2"/>' +
                    '<polygon points="62,64 166,132 62,132" fill="#bfdbfe" fill-opacity="0.75"/>' +
                    '<polygon points="62,200 166,132 62,132" fill="#bbf7d0" fill-opacity="0.75"/>' +
                    '<line x1="62" y1="64" x2="250" y2="188" stroke="#1d4ed8" stroke-width="2.5"/>' +
                    '<line x1="62" y1="200" x2="250" y2="76" stroke="#0f766e" stroke-width="2.5"/>' +
                    '<line x1="62" y1="132" x2="166" y2="132" stroke="#64748b" stroke-dasharray="4 3"/>' +
                    '<line x1="166" y1="132" x2="166" y2="216" stroke="#64748b" stroke-dasharray="4 3"/>' +
                    '<circle cx="166" cy="132" r="4.5" fill="#be123c"/>' +
                    '<text x="52" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#334155">P</text>' +
                    '<text x="276" y="220" font-size="11" font-weight="700" fill="#334155">Q</text>' +
                    '<text x="54" y="136" text-anchor="end" font-size="10.5" font-weight="700" fill="#be123c">P*</text>' +
                    '<text x="166" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">Q*</text>' +
                    '<text x="252" y="196" font-size="11" font-weight="700" fill="#1d4ed8">D</text>' +
                    '<text x="252" y="72" font-size="11" font-weight="700" fill="#0f766e">S</text>' +
                    '<g class="svg-anno">' +
                    '<text x="102" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">CS</text>' +
                    '<text x="102" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">PS</text>' +
                    '<text x="180" y="128" font-size="10.5" font-weight="700" fill="#be123c">E(均衡點)</text>' +
                    '<rect x="294" y="52" width="166" height="164" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="377" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">市場效率極大化</text>' +
                    '<text x="304" y="98" font-size="10.5" fill="#1e3a8a">• CS＝願付價－實付價</text>' +
                    '<text x="304" y="118" font-size="10.5" fill="#065f46">• PS＝實售價－邊際成本</text>' +
                    '<text x="304" y="142" font-size="10.5" fill="#334155">• 無外部性與管制時：</text>' +
                    '<text x="312" y="160" font-size="10.5" fill="#be123c" font-weight="700">CS＋PS 達社會極大</text>' +
                    '<text x="304" y="184" font-size="10" fill="#475569">P＞P*：超額供給（過剩）</text>' +
                    '<text x="304" y="202" font-size="10" fill="#475569">P＜P*：超額需求（短缺）</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "勞動三權與勞動三法運作要件",
                  content: "除個別勞動法外，民主國家更以「勞動三法」保障集體勞動權：(1) 團結權（《工會法》）：勞工得籌組企業工會、產業工會或職業工會，雇主不得打壓不當勞動行為；(2) 協商權（《團體協約法》）：工會與雇主依誠信原則簽訂優於勞基法之團體協約；(3) 爭議權（《勞資爭議處理法》）：調解不成立後，工會須經會員直接、無記名投票且「全體過半數同意」方得合法罷工；教師與國防部所屬機關學校禁止罷工，水電燃氣與醫院等須約定必要服務條款。",
                  formula: "勞動三權 ＝ 團結權（工會法） ＋ 協商權（團體協約法） ＋ 爭議權（勞資爭議處理法）",
                  svgCaption: "勞動三權對應法規與合法罷工程序圖",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勞動三權與合法罷工程序">' +
                    '<defs><marker id="civics-c2-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">集體勞動三權與合法罷工法定程序</text>' +
                    '<rect x="20" y="48" width="134" height="86" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="87" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">團結權</text>' +
                    '<rect x="173" y="48" width="134" height="86" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">集體協商權</text>' +
                    '<rect x="326" y="48" width="134" height="86" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="393" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">爭議權（罷工）</text>' +
                    '<line x1="154" y1="91" x2="170" y2="91" stroke="#475569" stroke-width="2" marker-end="url(#civics-c2-1-u3-s2-arr)"/>' +
                    '<line x1="307" y1="91" x2="323" y2="91" stroke="#475569" stroke-width="2" marker-end="url(#civics-c2-1-u3-s2-arr)"/>' +
                    '<rect x="20" y="150" width="440" height="90" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="240" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">合法罷工必備要件與限制（勞資爭議處理法）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="87" y="92" text-anchor="middle" font-size="10.5" fill="#334155">《工會法》</text>' +
                    '<text x="87" y="112" text-anchor="middle" font-size="10" fill="#1d4ed8">企業／產業／職業工會</text>' +
                    '<text x="240" y="92" text-anchor="middle" font-size="10.5" fill="#334155">《團體協約法》</text>' +
                    '<text x="240" y="112" text-anchor="middle" font-size="10" fill="#0f766e">誠信協商・優於勞基法</text>' +
                    '<text x="393" y="92" text-anchor="middle" font-size="10.5" fill="#334155">《勞資爭議處理法》</text>' +
                    '<text x="393" y="112" text-anchor="middle" font-size="10" fill="#be123c">爭取調整事項權益</text>' +
                    '<text x="240" y="196" text-anchor="middle" font-size="10.5" fill="#334155">1. 須為「調整事項」且先經調解不成立 → 2. 會員直接無記名投票「全體過半」同意</text>' +
                    '<text x="240" y="218" text-anchor="middle" font-size="10" fill="#78350f">禁止罷工：教師、國防部機關學校｜須約定必要服務條款：水電燃氣、醫院、金融清算</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "若某航空業工會不滿年終獎金分配（調整事項），未經勞資調解就直接發動全體會員投票並過半通過罷工，該罷工是否合法？",
                answer: "不合法。依《勞資爭議處理法》，調整事項之爭議須「先經調解不成立」，再經會員以直接、無記名投票且全體過半數同意，始得宣告合法罷工。"
              }
            },
            advanced: {
              focus: "運用需求價格彈性（Ed）分析總收益變化與租稅轉嫁歸宿，並從比較利益區間推導雙贏貿易條件。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 需求價格彈性（Ed）與廠商總收益策略",
                  content: "需求價格彈性衡量價格變動 1% 時需求量變動的百分比（取絕對值）。當 |Ed| > 1（富有彈性，如替代品多的奢侈品或飲料品牌），降價可使銷量大增、總收益 TR = P × Q 上升；當 |Ed| < 1（缺乏彈性，如民生必需品或無替代品藥物），漲價反而使總收益上升。彈性概念也決定從量稅在買賣雙方的「租稅歸宿」：彈性越小的一方，越難以退出市場，負擔的稅負比例越重。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mrow><mo>|</mo><msub><mi>E</mi><mi>d</mi></msub><mo>|</mo></mrow><mo>=</mo><mrow><mo>|</mo><mfrac><mrow><mo>%</mo><mi>Δ</mi><msub><mi>Q</mi><mi>d</mi></msub></mrow><mrow><mo>%</mo><mi>Δ</mi><mi>P</mi></mrow></mfrac><mo>|</mo></mrow><mspace width="0.8em"/><mo>(</mo><mrow><mo>|</mo><msub><mi>E</mi><mi>d</mi></msub><mo>|</mo></mrow><mo>&gt;</mo><mn>1</mn><mo>⇒</mo><mtext>薄利多銷增收</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "需求彈性大小對總收益與租稅轉嫁之影響",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="需求價格彈性與總收益比較">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">需求價格彈性 |Ed| 與總收益／租稅歸宿</text>' +
                    '<rect x="20" y="44" width="212" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">富有彈性（|Ed| ＞ 1）</text>' +
                    '<line x1="46" y1="146" x2="206" y2="146" stroke="#475569" stroke-width="1.5"/>' +
                    '<line x1="46" y1="146" x2="46" y2="76" stroke="#475569" stroke-width="1.5"/>' +
                    '<line x1="56" y1="90" x2="196" y2="128" stroke="#1d4ed8" stroke-width="2.5"/>' +
                    '<rect x="248" y="44" width="212" height="122" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">缺乏彈性（|Ed| ＜ 1）</text>' +
                    '<line x1="274" y1="146" x2="434" y2="146" stroke="#475569" stroke-width="1.5"/>' +
                    '<line x1="274" y1="146" x2="274" y2="76" stroke="#475569" stroke-width="1.5"/>' +
                    '<line x1="306" y1="80" x2="364" y2="140" stroke="#be123c" stroke-width="2.5"/>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="84" text-anchor="middle" font-size="10" fill="#1d4ed8">曲線較平緩（替代品多）</text>' +
                    '<text x="126" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">降價 → 總收益 TR 上升</text>' +
                    '<text x="386" y="102" text-anchor="middle" font-size="10" fill="#be123c">曲線較陡峭</text>' +
                    '<text x="386" y="118" text-anchor="middle" font-size="10" fill="#be123c">（必需品）</text>' +
                    '<text x="354" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">漲價 → 總收益 TR 上升</text>' +
                    '</g>' +
                    '<rect x="20" y="180" width="440" height="62" rx="8" fill="#fef3c7" stroke="#f59e0b"/>' +
                    '<text x="240" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">租稅歸宿黃金法則（誰彈性小，誰承擔重稅）</text>' +
                    '<text x="240" y="224" text-anchor="middle" font-size="10.5" fill="#78350f">對香菸或汽油課徵從量稅，因需求彈性極小，大部分稅負將轉嫁由消費者承擔</text>' +
                    '</svg>'
                },
                {
                  heading: "[超綱延伸] 雙贏貿易條件區間與生產可能線（PPC）外移",
                  content: "兩國依比較利益專業分工後，欲使雙方皆願參與貿易，商品的國際交換比例（貿易條件 Terms of Trade）必須嚴格介於兩國各自的國內機會成本之間。透過在此區間內進行交換，兩國消費組合皆可突破原本的「生產可能線」（PPC），達成消費可能線外移的雙贏效果。",
                  formula: "雙贏貿易條件：出口國之國內機會成本 ＜ 國際交換比例 ＜ 進口國之國內機會成本",
                  svgCaption: "比較利益與貿易條件區間示意圖",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙贏貿易條件區間數線">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">雙贏貿易條件（Terms of Trade）區間判讀</text>' +
                    '<line x1="44" y1="112" x2="436" y2="112" stroke="#334155" stroke-width="2.5"/>' +
                    '<rect x="148" y="96" width="184" height="32" rx="6" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>' +
                    '<circle cx="148" cy="112" r="5" fill="#1d4ed8"/>' +
                    '<circle cx="332" cy="112" r="5" fill="#be123c"/>' +
                    '<text x="148" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">甲國生產 X 的機會成本</text>' +
                    '<text x="148" y="91" text-anchor="middle" font-size="10" fill="#475569">（較低 → 甲國出口 X）</text>' +
                    '<text x="332" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">乙國生產 X 的機會成本</text>' +
                    '<text x="332" y="91" text-anchor="middle" font-size="10" fill="#475569">（較高 → 乙國進口 X）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="240" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">雙贏交換比例區間</text>' +
                    '<text x="92" y="146" text-anchor="middle" font-size="10" fill="#64748b">甲國不願出口</text>' +
                    '<text x="240" y="146" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">甲賣得比成本高、乙買得比自製便宜</text>' +
                    '<text x="392" y="146" text-anchor="middle" font-size="10" fill="#64748b">乙國不願進口</text>' +
                    '</g>' +
                    '<rect x="24" y="170" width="432" height="68" rx="8" fill="#eff6ff" stroke="#93c5fd"/>' +
                    '<text x="240" y="194" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">數值範例：甲國 1 單位 X ＝ 2Y；乙國 1 單位 X ＝ 5Y</text>' +
                    '<text x="240" y="218" text-anchor="middle" font-size="10.5" fill="#334155">當國際換匯比例定為「1X 換 3Y 或 4Y」時，甲國多賺 Y、乙國省下 Y，雙方同享貿易利得</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "甲國生產 1 台晶片需放棄 2 噸小麥，乙國生產 1 台晶片需放棄 6 噸小麥。請問哪一國應出口晶片？1 台晶片換幾噸小麥能雙贏？",
                answer: "甲國生產晶片的機會成本較低（2 ＜ 6），具比較利益應出口晶片；只要交換比例介於「1 台晶片換 2 噸至 6 噸小麥之間」（不含端點），兩國皆能獲利。"
              }
            }
          },
          confusions: [
            {
              title: "「需求量變動」vs「需求變動」",
              compareTable: {
                headers: ["比較項目", "需求量變動（點的移動）", "需求變動（整條線平移）"],
                rows: [
                  ["變動原因", "僅因「該財貨自身價格」改變", "「非自身價格」因素改變（所得、偏好、替代品／互補品價格、預期心理）"],
                  ["圖形表現", "沿著同一條需求曲線向左上或右下移動", "整條需求曲線向右移（需求增加）或向左移（需求減少）"],
                  ["經典例題", "鮮奶降價促銷使消費者多買鮮奶", "咖啡豆大漲使互補品鮮奶需求線左移；豆漿漲價使替代品鮮奶需求線右移"]
                ]
              },
              trapAlert: "學測常考「某財貨供給減少導致價格上漲，進而使消費者購買量減少」——此時需求曲線本身並沒有移動，只是均衡點沿著原需求線向左上移動（需求量減少）。"
            },
            {
              title: "企業工會 vs 產業工會 vs 職業工會",
              compareTable: {
                headers: ["工會類型", "組成方式", "代表實例與特徵"],
                rows: [
                  ["企業工會", "結合同一廠場或同一事業單位勞工", "如某航空公司企業工會、台鐵企業工會（直接與單一雇主協商）"],
                  ["產業工會", "結合相關產業內之勞工（可跨企業）", "如台灣鐵路產業工會、電子電機資訊產業工會"],
                  ["職業工會", "結合相關職業技能之勞工（常含自營作業者）", "如桃園市空服員職業工會、餐飲業職業工會（常具勞保投保功能）"]
                ]
              },
              trapAlert: "依據我國《工會法》，發起籌組工會之最低連署人數為 30 人以上；同一企業內不得重複組織兩個以上企業工會，但勞工可同時加入企業工會與跨企業的職業或產業工會。"
            }
          ],
          questions: [
            {
              id: "civics-c2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "小美大學畢業後收到三份錄取通知：科技業月薪 48,000 元、銀行業月薪 42,000 元、出版業月薪 36,000 元。若小美最後選擇進入銀行業工作（假設其他非金錢條件相同），則她選擇銀行業的機會成本為何？",
              options: [
                { label: "A", text: "36,000 元" },
                { label: "B", text: "42,000 元" },
                { label: "C", text: "48,000 元" },
                { label: "D", text: "84,000 元" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "機會成本的定義為「所有被放棄的替代選項中，價值最高者」。",
                  "小美選擇銀行業，放棄了科技業（48,000 元）與出版業（36,000 元），兩者中價值最高者為 48,000 元。"
                ],
                conceptBasis: "機會成本＝被放棄選項中之最高價值（非所有放棄選項加總）。",
                optionAnalysis: {
                  A: "錯誤：36,000 元是被放棄選項中價值較低者，非最高代價。",
                  B: "錯誤：42,000 元是小美選擇銀行業所獲得的薪資，非機會成本。",
                  C: "正確：被放棄選項中最高價值為科技業的 48,000 元。",
                  D: "錯誤：切勿將所有被放棄的選項金額相加，機會成本僅取最高者。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "依據我國現行《勞動基準法》關於工作時間與休假的規定，下列哪一項雇主的安排已明顯違法？",
              options: [
                { label: "A", text: "與勞工約定每日正常工時 8 小時、每週正常工時 40 小時" },
                { label: "B", text: "每 7 日排定 1 日例假日與 1 日休息日，落實一例一休" },
                { label: "C", text: "經勞工同意於休息日出勤 4 小時，並依法加給休息日加班費" },
                { label: "D", text: "未經天災事變或突發事件，為趕出貨強迫勞工於「例假日」出勤工作" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視《勞動基準法》例假日與休息日規範：例假日具強制性，除因天災、事變或突發事件外，雇主不得使勞工於例假日工作。",
                  "休息日則可在徵得勞工同意後出勤，並依規定給付較高倍率加班費。"
                ],
                conceptBasis: "《勞動基準法》正常工時與一例一休（例假日 vs 休息日）規範。",
                optionAnalysis: {
                  A: "錯誤：符合每日 8 小時、每週 40 小時法定正常工時上限。",
                  B: "錯誤：符合《勞動基準法》第 36 條一例一休規定。",
                  C: "錯誤：休息日經勞工同意出勤並依法給加班費屬於合法安排。",
                  D: "正確：非因天災、事變或突發事件不得要求勞工於例假日出勤，該雇主已違法。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "近年極端氣候重創巴西咖啡豆產區，導致全球咖啡豆大幅減產。假設其他條件不變，針對「手沖咖啡市場」與其互補品「奶精／鮮奶市場」之均衡影響，下列敘述何者正確？",
              options: [
                { label: "A", text: "手沖咖啡供給線左移使價格上漲、均衡量減少；鮮奶需求線左移使價格與均衡量皆下降" },
                { label: "B", text: "手沖咖啡需求線左移使價格下跌；鮮奶供給線右移使價格下跌" },
                { label: "C", text: "手沖咖啡供給線右移使價格下跌；鮮奶需求線右移使價格上漲" },
                { label: "D", text: "手沖咖啡與鮮奶之供給線同時左移，兩者價格皆大幅上漲" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟一：咖啡豆為手沖咖啡之關鍵原料，減產使原料成本上升 → 手沖咖啡「供給線左移」 → 均衡價格 P* 上漲、均衡數量 Q* 減少。",
                  "步驟二：鮮奶為咖啡之互補品，當咖啡變貴且飲用量減少，消費者對鮮奶的意願隨之下降 → 鮮奶「需求線左移」 → 均衡價格下跌、均衡數量減少。"
                ],
                conceptBasis: "原料成本變動影響供給線、互補品價格變動影響需求線之跨市場連動分析。",
                optionAnalysis: {
                  A: "正確：精準推導原料成本上升（供給左移）與互補品價格上升（需求左移）之雙重結果。",
                  B: "錯誤：咖啡豆減產影響的是咖啡供給面而非需求面。",
                  C: "錯誤：原料短缺會使供給減少（左移），而非增加（右移）。",
                  D: "錯誤：咖啡豆減產並未直接減少鮮奶牧場的供給，而是透過互補關係減少鮮奶需求。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "計算應用",
              stem: "某文創手作市集之帆布包需求函數為 Qd = 100 − 2P，供給函數為 Qs = −20 + 2P（P 為單價元，Q 為個數）。在市場達成完全競爭均衡時，消費者剩餘（CS）與生產者剩餘（PS）各為多少元？",
              options: [
                { label: "A", text: "CS = 200 元，PS = 200 元" },
                { label: "B", text: "CS = 400 元，PS = 400 元" },
                { label: "C", text: "CS = 600 元，PS = 400 元" },
                { label: "D", text: "CS = 800 元，PS = 800 元" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "令 Qd = Qs：100 − 2P = −20 + 2P → 4P = 120 → 均衡價格 P* = 30 元，均衡數量 Q* = 100 − 60 = 40 個。",
                  "需求線縱軸截距（Qd = 0 時）：P_max = 50 元 → CS = (50 − 30) × 40 / 2 = 400 元。",
                  "供給線縱軸截距（Qs = 0 時）：P_min = 10 元 → PS = (30 − 10) × 40 / 2 = 400 元。"
                ],
                conceptBasis: "線性供需均衡解與消費者剩餘、生產者剩餘三角形面積計算。",
                optionAnalysis: {
                  A: "錯誤：面積計算漏算或誤將底邊取半。",
                  B: "正確：P* = 30、Q* = 40，CS = (50 − 30)×40÷2 = 400，PS = (30 − 10)×40÷2 = 400。",
                  C: "錯誤：本題需求與供給斜率絕對值相同，截距距均衡價皆為 20，故 CS 必等於 PS。",
                  D: "錯誤：計算三角形面積時忘記除以 2。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "勞動法規實務",
              stem: "關於我國「勞動三權」與《勞資爭議處理法》罷工規範之敘述，下列何者正確？",
              options: [
                { label: "A", text: "企業內勞工只要超過 5 人連署，即可依法成立企業工會" },
                { label: "B", text: "所有公私立學校教師與國防部所屬員工，皆可經會員投票過半後合法發動罷工" },
                { label: "C", text: "工會欲發動合法罷工，須為調整事項且先經調解不成立，再經會員直接無記名投票全體過半數同意" },
                { label: "D", text: "自來水、電力與醫院等攸關大眾生命安全事業，依法完全禁止勞工籌組工會" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依《工會法》籌組工會須有勞工 30 人以上之連署發起。",
                  "依《勞資爭議處理法》，教師及國防部與其所屬機關學校勞工不得罷工；自來水、電力燃氣、醫院等事業仍可組工會，但罷工須約定「必要服務條款」。",
                  "合法罷工程序必為「調整事項 → 調解不成立 → 會員直接無記名投票全體過半數同意」。"
                ],
                conceptBasis: "《工會法》發起人數與《勞資爭議處理法》罷工法定程序及限制。",
                optionAnalysis: {
                  A: "錯誤：《工會法》規定籌組工會須有 30 人以上連署發起。",
                  B: "錯誤：教師與國防部所屬機關學校依法禁止罷工。",
                  C: "正確：完全符合《勞資爭議處理法》第 53、54 條合法罷工之法定程序。",
                  D: "錯誤：水電燃氣與醫院勞工仍享有團結權可組工會，僅於發動罷工時須約定必要服務條款。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "觀念辨析",
              stem: "關於比較利益法則與專業分工，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "甲、乙兩國在兩項財貨的機會成本只要不同，就存在各自具備比較利益的產品" },
                { label: "B", text: "即使甲國在所有產品的單位小時產量皆高於乙國，甲國仍可能與乙國分工貿易而獲利" },
                { label: "C", text: "比較利益的判定依據是「生產某財貨所放棄另一財貨的機會成本較低者」" },
                { label: "D", text: "在兩國兩財貨模型中，同一國家可能同時在兩種財貨上皆擁有比較利益" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤之選項。",
                  "在兩國兩財貨模型中，生產 X 與生產 Y 的機會成本互為倒數，因此若甲國在 X 的機會成本較低，則乙國在 Y 的機會成本必然較低，不可能同一國同時在兩種財貨都具有比較利益。"
                ],
                conceptBasis: "比較利益倒數性質（一國可全具絕對利益，但不可能全具比較利益）。",
                optionAnalysis: {
                  A: "不選（敘述正確）：只要兩國機會成本不同，即各自在其中一項財貨擁有比較利益。",
                  B: "不選（敘述正確）：全面擁有絕對利益的國家，透過專攻機會成本更低的產品再交換仍可增進福祉。",
                  C: "不選（敘述正確）：比較利益的核心定義即為機會成本較低者。",
                  D: "正確（本敘述錯誤）：兩財貨機會成本互為倒數，同一國絕不可能同時在兩種財貨均具比較利益。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 某國政府為籌措長照財源，決定對「胰島素救命藥劑」（需求價格彈性極小）與「高檔精品手錶」（需求價格彈性極大）同時課徵相同金額的從量貨物稅。若其他條件不變，關於兩市場之租稅歸宿與銷量變化，下列推論何者正確？",
              options: [
                { label: "A", text: "胰島素市場的大部分稅負將轉嫁由消費者承擔，且交易量減幅相對較小" },
                { label: "B", text: "胰島素市場的大部分稅負將由藥廠自行吸收，售價幾乎不會上漲" },
                { label: "C", text: "精品手錶市場因消費者對價格極度不敏感，售價將上漲達全額稅金" },
                { label: "D", text: "只要法律規定向賣方徵稅，兩個市場的稅負便 100% 由賣方承擔，與彈性無關" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "租稅歸宿取決於買賣雙方的相對價格彈性，而非法律形式上的納稅義務人。",
                  "胰島素屬高度必需品，需求價格彈性極小（|Ed| 趨近 0），消費者幾乎無法減少購買，因此藥廠可將大部分稅負轉嫁反映於售價上，且交易量縮減極小。"
                ],
                conceptBasis: "需求價格彈性決定租稅轉嫁比例（彈性越小者負擔稅負越重）。",
                optionAnalysis: {
                  A: "正確：需求彈性極小時，消費者難以轉向替代品，因而承擔大部分稅負且購買量降幅小。",
                  B: "錯誤：藥廠在消費者需求極缺乏彈性時具有高度轉嫁能力，不會自行吸收大部分稅負。",
                  C: "錯誤：精品手錶需求彈性大，消費者對價格敏感，漲價會導致銷量大減，難以全額轉嫁。",
                  D: "錯誤：經濟學上租稅歸宿與法定課稅對象無關，關鍵在於供需相對彈性。"
                }
              }
            },
            {
              id: "civics-c2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 假設台灣每小時可生產 4 單位晶片或 8 單位農產，乙國每小時可生產 1 單位晶片或 5 單位農產。兩國依比較利益分工並進行貿易，則下列哪一個「1 單位晶片」的國際交換比例能使兩國同時獲利？",
              options: [
                { label: "A", text: "1 單位晶片交換 1.5 單位農產" },
                { label: "B", text: "1 單位晶片交換 3.5 單位農產" },
                { label: "C", text: "1 單位晶片交換 5.5 單位農產" },
                { label: "D", text: "1 單位晶片交換 6 單位農產" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "計算生產 1 單位晶片的國內機會成本：台灣為 8 ÷ 4 = 2 單位農產；乙國為 5 ÷ 1 = 5 單位農產。",
                  "台灣生產晶片機會成本較低（2 ＜ 5），故台灣專業生產並出口晶片、乙國出口農產。",
                  "雙贏貿易條件須嚴格介於 2 與 5 單位農產之間（2 ＜ 交換比例 ＜ 5），僅 3.5 單位農產落於此區間。"
                ],
                conceptBasis: "比較利益機會成本計算與雙贏貿易條件區間判定。",
                optionAnalysis: {
                  A: "錯誤：1.5 低於台灣自製晶片的機會成本 2，台灣不願出口。",
                  B: "正確：3.5 介於 2 與 5 之間，台灣出口晶片多賺 1.5 農產、乙國進口晶片省下 1.5 農產。",
                  C: "錯誤：5.5 高於乙國自製晶片的機會成本 5，乙國不如自己生產。",
                  D: "錯誤：6 高於乙國自製成本 5，乙國無貿易利得。"
                }
              }
            }
          ]
        }
      ]
    },

    {
      semesterId: "c2-2",
      semesterLabel: "二下",
      bookTitle: "必修公民：市場失靈、總體經濟與國際貿易",
      units: [
        /* ==================================================================
           二下 Ch4 (c2-2-u1)：價格管制、市場失靈與政府干預
           ================================================================== */
        {
          id: "c2-2-u1",
          gradeId: "c2",
          gradeLabel: "高二",
          semesterId: "c2-2",
          semesterLabel: "二下",
          bookLabel: "必修公民",
          track: "必修",
          code: "Ch4",
          title: "價格管制、市場失靈與政府干預",
          subtitle: "價格上下限與無謂損失、外部性內部化／碳費、公共財與資訊不對稱",
          examTags: ["價格上限與無謂損失", "外部性與碳費徵收", "公共財與搭便車", "資訊不對稱"],
          summary: "分析政府價格管制造成的短缺、過剩與無謂損失（DWL），並深入探討外部性（台灣 2025 年碳費新制）、公共財搭便車問題與資訊不對稱引發的逆選擇及道德風險。",
          lessons: {
            basic: {
              focus: "辨別有效價格上限與下限造成的失衡結果，並依排他性與敵對性區分四類財貨。",
              keyPoints: [
                {
                  heading: "價格上限（天花板）與價格下限（地板）的市場失衡",
                  content: "政府為保護弱勢消費者常設「價格上限」（如租金管制、口罩限價），必須設在均衡價格 P*「下方」才具約束力（有效），但會導致需求量大於供給量（短缺）、排隊搶購與黑市；為保護生產者或勞工設「價格下限」（如農產品保證收購價、最低工資），須設在 P*「上方」才有效，會導致供給量大於需求量（過剩）。兩者皆會縮減交易量並造成社會總剩餘減少，稱為「無謂損失（DWL）」。",
                  formula: "有效價格上限（Pc ＜ P*）→ 短缺（Qd ＞ Qs）｜有效價格下限（Pf ＞ P*）→ 過剩（Qs ＞ Qd）",
                  svgCaption: "有效價格上限造成的短缺與無謂損失（DWL）",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="價格上限與無謂損失圖解">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">有效價格上限（Pc ＜ P*）之短缺與無謂損失</text>' +
                    '<line x1="60" y1="216" x2="270" y2="216" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="60" y1="216" x2="60" y2="44" stroke="#334155" stroke-width="2"/>' +
                    '<polygon points="120,102 164,132 120,162" fill="#fecdd3" stroke="#be123c" stroke-width="1.5"/>' +
                    '<line x1="60" y1="62" x2="252" y2="192" stroke="#1d4ed8" stroke-width="2.5"/>' +
                    '<line x1="60" y1="202" x2="252" y2="72" stroke="#0f766e" stroke-width="2.5"/>' +
                    '<line x1="60" y1="162" x2="242" y2="162" stroke="#be123c" stroke-width="2" stroke-dasharray="5 3"/>' +
                    '<line x1="120" y1="102" x2="120" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>' +
                    '<line x1="164" y1="132" x2="164" y2="216" stroke="#94a3b8" stroke-dasharray="3 3"/>' +
                    '<line x1="208" y1="162" x2="208" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>' +
                    '<circle cx="164" cy="132" r="4" fill="#334155"/>' +
                    '<text x="50" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#334155">P</text>' +
                    '<text x="276" y="220" font-size="11" font-weight="700" fill="#334155">Q</text>' +
                    '<text x="54" y="136" text-anchor="end" font-size="10" fill="#475569">P*</text>' +
                    '<text x="54" y="166" text-anchor="end" font-size="10.5" font-weight="700" fill="#be123c">Pc</text>' +
                    '<text x="120" y="232" text-anchor="middle" font-size="10" fill="#0f766e">Qs</text>' +
                    '<text x="164" y="232" text-anchor="middle" font-size="10" fill="#475569">Q*</text>' +
                    '<text x="208" y="232" text-anchor="middle" font-size="10" fill="#1d4ed8">Qd</text>' +
                    '<text x="254" y="196" font-size="11" font-weight="700" fill="#1d4ed8">D</text>' +
                    '<text x="254" y="72" font-size="11" font-weight="700" fill="#0f766e">S</text>' +
                    '<g class="svg-anno">' +
                    '<text x="136" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">DWL</text>' +
                    '<line x1="120" y1="176" x2="208" y2="176" stroke="#be123c" stroke-width="2"/>' +
                    '<text x="164" y="191" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">短缺量 = Qd - Qs</text>' +
                    '<rect x="292" y="52" width="168" height="166" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="376" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">管制後果檢核</text>' +
                    '<text x="302" y="98" font-size="10.5" fill="#334155">• 實際成交量由短邊決定</text>' +
                    '<text x="310" y="116" font-size="10.5" fill="#0f766e">成交量縮減為 Qs</text>' +
                    '<text x="302" y="140" font-size="10.5" fill="#334155">• 衍生排隊與黑市交易</text>' +
                    '<text x="302" y="164" font-size="10.5" fill="#be123c" font-weight="700">• 出現無謂損失 DWL：</text>' +
                    '<text x="310" y="182" font-size="10" fill="#9f1239">社會總剩餘永久減損</text>' +
                    '<text x="302" y="204" font-size="10" fill="#64748b">若 Pc ＞ P* 則為無效上限</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "財貨四象限分類與公共財「搭便車」問題",
                  content: "依「排他性」（能否低成本排除未付費者使用）與「敵對性／共享性」（一人消費是否減少他人可用數量）可將財貨分為四類：私有財、準公共財（俱樂部財）、共有資源與純公共財。純公共財（如國防、燈塔、路燈）具「非排他性」與「非敵對性」，人們易產生「搭便車心態」（不付費卻享受利益），導致民間廠商無利可圖而供給不足，須由政府課稅提供。",
                  formula: "純公共財 ＝ 非排他性 ＋ 非敵對性（共享性） → 搭便車問題 → 政府提供",
                  svgCaption: "排他性與敵對性財貨四象限分類圖",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="財貨四象限分類">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">依排他性與敵對性區分四類財貨</text>' +
                    '<text x="176" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">具敵對性（獨享）</text>' +
                    '<text x="366" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">非敵對性（共享）</text>' +
                    '<text x="48" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">具排他性</text>' +
                    '<text x="48" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">非排他性</text>' +
                    '<rect x="86" y="60" width="180" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="176" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">私有財</text>' +
                    '<rect x="276" y="60" width="180" height="84" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="366" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115e59">俱樂部財（準公共財）</text>' +
                    '<rect x="86" y="154" width="180" height="84" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="176" y="178" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">共有資源</text>' +
                    '<rect x="276" y="154" width="180" height="84" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="366" y="178" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">純公共財</text>' +
                    '<g class="svg-anno">' +
                    '<text x="176" y="108" text-anchor="middle" font-size="10.5" fill="#334155">例：便當、手機、衣物</text>' +
                    '<text x="176" y="128" text-anchor="middle" font-size="10" fill="#1d4ed8">市場機制運作最有效率</text>' +
                    '<text x="366" y="108" text-anchor="middle" font-size="10.5" fill="#334155">例：串流影音、收費高速公路</text>' +
                    '<text x="366" y="128" text-anchor="middle" font-size="10" fill="#0f766e">未擁擠時共享，可收費排除</text>' +
                    '<text x="176" y="202" text-anchor="middle" font-size="10.5" fill="#334155">例：公海漁業、地下水</text>' +
                    '<text x="176" y="222" text-anchor="middle" font-size="10" fill="#b45309">易發生「共有財悲歌」過度開採</text>' +
                    '<text x="366" y="202" text-anchor="middle" font-size="10.5" fill="#334155">例：國防安全、燈塔、路燈</text>' +
                    '<text x="366" y="222" text-anchor="middle" font-size="10" fill="#be123c">易生搭便車，須由政府提供</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "未收費的公海遠洋漁場與國防安全分別屬於哪一種財貨？各自面臨什麼市場失靈？",
                answer: "公海漁場具「非排他性＋敵對性」，屬共有資源，易面臨過度捕撈的「共有財悲歌」；國防安全具「非排他性＋非敵對性」，屬純公共財，易面臨「搭便車」導致民間供給不足。"
              }
            },
            standard: {
              focus: "掌握外部成本／外部效益的矯正工具（含台灣 2025 年碳費徵收制度），以及資訊不對稱下的逆選擇與道德風險。",
              keyPoints: [
                {
                  heading: "外部性內部化：庇古稅、台灣碳費新制與寇斯定理",
                  content: "當生產或消費對第三方造成未計入市場價格的損害（如工廠排碳與空污），即「外部成本（負外部性）」，導致市場均衡產量過多；反之疫苗接種具「外部效益（正外部性）」，導致市場產量過少。政府可課徵「庇古稅」將外部成本內部化——我國依《氣候變遷因應法》於 2025 年正式開徵「碳費」（針對年排放逾 2.5 萬公噸 CO2e 企業，一般費率每公噸 300 元，提出自主減量計畫享 50 或 100 元優惠費率），促使社會邊際成本（SMC）反映於企業決策。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>SMC</mi><mo>=</mo><mi>PMC</mi><mo>+</mo><mi>EMC</mi><mspace width="0.8em"/><mo>(</mo><mtext>庇古稅／碳費目標：</mtext><msub><mi>t</mi><mi>碳費</mi></msub><mo>=</mo><mi>EMC</mi><mo>)</mo></mrow></math>',
                  svgCaption: "負外部性與課徵碳費（庇古稅）外部成本內部化",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="負外部性與碳費內部化圖解">' +
                    '<defs><marker id="civics-c2-2-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#be123c"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">負外部性（碳排放）與庇古稅／碳費內部化</text>' +
                    '<line x1="60" y1="216" x2="268" y2="216" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="60" y1="216" x2="60" y2="44" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="68" y1="62" x2="246" y2="196" stroke="#1d4ed8" stroke-width="2.5"/>' +
                    '<line x1="68" y1="196" x2="246" y2="96" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3"/>' +
                    '<line x1="68" y1="154" x2="246" y2="54" stroke="#be123c" stroke-width="2.5"/>' +
                    '<line x1="142" y1="114" x2="142" y2="216" stroke="#be123c" stroke-dasharray="3 3"/>' +
                    '<line x1="176" y1="138" x2="176" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>' +
                    '<line x1="216" y1="112" x2="216" y2="76" stroke="#be123c" stroke-width="2" marker-end="url(#civics-c2-2-u1-s1-arr)"/>' +
                    '<circle cx="142" cy="114" r="4" fill="#be123c"/>' +
                    '<circle cx="176" cy="138" r="4" fill="#475569"/>' +
                    '<text x="50" y="50" text-anchor="end" font-size="11" font-weight="700" fill="#334155">P</text>' +
                    '<text x="274" y="220" font-size="11" font-weight="700" fill="#334155">Q</text>' +
                    '<text x="136" y="232" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">Qs</text>' +
                    '<text x="182" y="232" text-anchor="middle" font-size="10" fill="#475569">Qm</text>' +
                    '<g class="svg-anno">' +
                    '<text x="248" y="200" font-size="10.5" font-weight="700" fill="#1d4ed8">D=MB</text>' +
                    '<text x="248" y="102" font-size="10" fill="#475569">PMC</text>' +
                    '<text x="248" y="56" font-size="10.5" font-weight="700" fill="#be123c">SMC</text>' +
                    '<text x="228" y="96" font-size="9.5" font-weight="700" fill="#be123c">碳費</text>' +
                    '<rect x="292" y="48" width="168" height="172" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="376" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">台灣 2025 碳費制度</text>' +
                    '<text x="302" y="94" font-size="10" fill="#334155">• 法源：氣候變遷因應法</text>' +
                    '<text x="302" y="114" font-size="10" fill="#334155">• 對象：年排逾2.5萬噸</text>' +
                    '<text x="302" y="134" font-size="10" fill="#be123c">• 一般費率：300 元/噸</text>' +
                    '<text x="302" y="154" font-size="10" fill="#0f766e">• 自主減量：50/100 元</text>' +
                    '<text x="302" y="178" font-size="10" fill="#1e3a8a" font-weight="700">效果：PMC 上移至 SMC</text>' +
                    '<text x="302" y="196" font-size="10" fill="#334155">產量由 Qm 降至 Qs</text>' +
                    '<text x="302" y="212" font-size="10" fill="#334155">消除過量排放損失</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "資訊不對稱：逆選擇（事前）與道德風險（事後）",
                  content: "當交易雙方掌握的資訊不對等時即產生「資訊不對稱」，分為兩種典型失靈：(1) 逆選擇（Adverse Selection，事前隱藏資訊）：如二手車「檸檬市場」或保險投保前隱匿病史，導致劣幣驅逐良幣；對策為提供保固、第三方認證（訊號發射）與強制納保。(2) 道德風險（Moral Hazard，事後隱藏行為）：如投保失竊險後疏於鎖車、簽約後偷懶；對策為設定自負額（部分負擔）、無肇事折扣與績效獎酬。",
                  formula: "資訊不對稱 ＝ 事前隱藏資訊（逆選擇） ＋ 事後隱藏行為（道德風險）",
                  svgCaption: "逆選擇與道德風險發生時點與制度解方對照",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="逆選擇與道德風險比較">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">資訊不對稱雙重失靈：逆選擇 vs 道德風險</text>' +
                    '<rect x="20" y="48" width="212" height="190" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">逆選擇（交易簽約前）</text>' +
                    '<rect x="248" y="48" width="212" height="190" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="354" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">道德風險（交易簽約後）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="98" text-anchor="middle" font-size="10.5" fill="#1d4ed8" font-weight="700">核心：事前隱藏特徵資訊</text>' +
                    '<text x="126" y="122" text-anchor="middle" font-size="10.5" fill="#334155">例：二手車檸檬市場、帶病投保</text>' +
                    '<text x="126" y="144" text-anchor="middle" font-size="10.5" fill="#334155">後果：好車／健康者退出市場</text>' +
                    '<rect x="34" y="162" width="184" height="62" rx="6" fill="#ffffff" stroke="#93c5fd"/>' +
                    '<text x="126" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">制度解方</text>' +
                    '<text x="126" y="200" text-anchor="middle" font-size="10" fill="#334155">品質檢驗認證、原廠保固</text>' +
                    '<text x="126" y="216" text-anchor="middle" font-size="10" fill="#334155">健康檢查、全民健保強制納保</text>' +
                    '<text x="354" y="98" text-anchor="middle" font-size="10.5" fill="#be123c" font-weight="700">核心：事後隱藏行為鬆懈</text>' +
                    '<text x="354" y="122" text-anchor="middle" font-size="10.5" fill="#334155">例：投保竊盜險後不鎖車</text>' +
                    '<text x="354" y="144" text-anchor="middle" font-size="10.5" fill="#334155">後果：理賠暴增、浪費醫療</text>' +
                    '<rect x="262" y="162" width="184" height="62" rx="6" fill="#ffffff" stroke="#fda4af"/>' +
                    '<text x="354" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">制度解方</text>' +
                    '<text x="354" y="200" text-anchor="middle" font-size="10" fill="#334155">保險自負額、健保部分負擔</text>' +
                    '<text x="354" y="216" text-anchor="middle" font-size="10" fill="#334155">無出險保費折扣、績效分紅</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "全民健保採「強制納保」與就醫收取「部分負擔」，分別是為了防範哪兩種資訊不對稱問題？",
                answer: "「強制納保」避免健康者退出而只剩重症者投保，防範「逆選擇」；「就醫部分負擔」讓民眾看診承擔部分成本以減少逛醫院浪費，防範「道德風險」。"
              }
            },
            advanced: {
              focus: "理解寇斯定理（Coase Theorem）的私有協商條件與限制，以及政府失靈（尋租、管制俘虜）的制度成因。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 寇斯定理與碳權總量管制交易（Cap-and-Trade）",
                  content: "經濟學家寇斯（Ronald Coase）指出：只要「財產權界定清楚」且「交易成本為零（或極低）」，無論財產權初始歸屬污染者或受害者，雙方透過私下協商都能達成社會最適的污染水準，未必需要政府課稅。然而當受害民眾高達數百萬人時，協商交易成本極高，寇斯定理難以直接運作，因此現代減碳常結合「碳費（價格工具）」與「總量管制碳權交易（數量工具）」雙軌並進。",
                  formula: "寇斯定理成立前提：財產權明確 ＋ 交易成本趨近於 0 ⇒ 私有協商達成社會最適效率",
                  svgCaption: "寇斯定理成立條件與碳費／碳權交易比較",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="寇斯定理與減碳政策工具比較">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">解決外部性三路徑：寇斯協商・碳費・碳權交易</text>' +
                    '<rect x="20" y="48" width="136" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">寇斯私有協商</text>' +
                    '<rect x="172" y="48" width="136" height="122" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">庇古稅／碳費</text>' +
                    '<rect x="324" y="48" width="136" height="122" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">總量碳權交易</text>' +
                    '<g class="svg-anno">' +
                    '<text x="88" y="96" text-anchor="middle" font-size="10" fill="#334155">前提：財產權明確</text>' +
                    '<text x="88" y="116" text-anchor="middle" font-size="10" fill="#334155">且交易成本極低</text>' +
                    '<text x="88" y="138" text-anchor="middle" font-size="10" fill="#1d4ed8">適用人數少之糾紛</text>' +
                    '<text x="88" y="156" text-anchor="middle" font-size="9.5" fill="#64748b">例：兩鄰戶噪音協商</text>' +
                    '<text x="240" y="96" text-anchor="middle" font-size="10" fill="#334155">政府訂定單位價格</text>' +
                    '<text x="240" y="116" text-anchor="middle" font-size="10" fill="#334155">（固定每噸碳價）</text>' +
                    '<text x="240" y="138" text-anchor="middle" font-size="10" fill="#be123c">減量總量由市場決定</text>' +
                    '<text x="240" y="156" text-anchor="middle" font-size="9.5" fill="#64748b">例：台灣 2025 碳費</text>' +
                    '<text x="392" y="96" text-anchor="middle" font-size="10" fill="#334155">政府鎖定排放總量</text>' +
                    '<text x="392" y="116" text-anchor="middle" font-size="10" fill="#334155">核發額度自由買賣</text>' +
                    '<text x="392" y="138" text-anchor="middle" font-size="10" fill="#0f766e">碳價由市場供需決定</text>' +
                    '<text x="392" y="156" text-anchor="middle" font-size="9.5" fill="#64748b">例：歐盟 EU ETS</text>' +
                    '</g>' +
                    '<rect x="20" y="184" width="440" height="56" rx="8" fill="#fef3c7" stroke="#f59e0b"/>' +
                    '<text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">為何減碳同時具效率優勢？</text>' +
                    '<text x="240" y="226" text-anchor="middle" font-size="10.5" fill="#78350f">碳費與碳權皆讓「減排成本低的廠商多減排」，比齊頭式法規限排更具經濟效率</text>' +
                    '</svg>'
                },
                {
                  heading: "[超綱延伸] 市場失靈之外：政府失靈與尋租行為",
                  content: "公共選擇學派提醒，市場失靈雖提供政府干預理由，但政府本身並非全知無私，也可能產生「政府失靈」：(1) 資訊不足與政策時滯，導致訂錯價格或補貼失準；(2) 尋租行為（Rent-seeking）與管制俘虜，少數利益團體遊說政府設立高門檻特許執照以獲取超額獨占利潤，代價由廣大納稅人承擔；(3) 選舉短視，偏好討好選民的短期現金發放而忽略長期財政永續。",
                  formula: "公共選擇視角：政策評估須比較「市場失靈成本」與「政府失靈成本」",
                  svgCaption: "政府失靈三大成因與制度制衡機制",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="政府失靈三大成因">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">公共選擇理論：政府失靈三大成因</text>' +
                    '<rect x="20" y="48" width="136" height="114" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">利益團體尋租</text>' +
                    '<rect x="172" y="48" width="136" height="114" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">資訊不完全與時滯</text>' +
                    '<rect x="324" y="48" width="136" height="114" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>' +
                    '<text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">選舉短視效應</text>' +
                    '<g class="svg-anno">' +
                    '<text x="88" y="96" text-anchor="middle" font-size="10" fill="#334155">遊說獨占特許權</text>' +
                    '<text x="88" y="116" text-anchor="middle" font-size="10" fill="#be123c">利益集中・成本分散</text>' +
                    '<text x="88" y="138" text-anchor="middle" font-size="9.5" fill="#64748b">易致管制俘虜</text>' +
                    '<text x="240" y="96" text-anchor="middle" font-size="10" fill="#334155">難以精準估算 EMC</text>' +
                    '<text x="240" y="116" text-anchor="middle" font-size="10" fill="#b45309">行政立法耗時延誤</text>' +
                    '<text x="240" y="138" text-anchor="middle" font-size="9.5" fill="#64748b">恐加劇景氣波動</text>' +
                    '<text x="392" y="96" text-anchor="middle" font-size="10" fill="#334155">受限任期與選票考量</text>' +
                    '<text x="392" y="116" text-anchor="middle" font-size="10" fill="#6d28d9">偏好短期補貼支出</text>' +
                    '<text x="392" y="138" text-anchor="middle" font-size="9.5" fill="#64748b">輕忽長期財政赤字</text>' +
                    '</g>' +
                    '<rect x="20" y="178" width="440" height="62" rx="8" fill="#e0f2fe" stroke="#38bdf8"/>' +
                    '<text x="240" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">防範政府失靈：資訊公開、遊說法透明化、獨立審議委員會與公民監督</text>' +
                    '<text x="240" y="222" text-anchor="middle" font-size="10" fill="#334155">市場失靈是政府介入的「必要條件」而非「充分條件」</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "為何鄰居半夜練鋼琴的噪音糾紛可用「寇斯定理」私下協商，但全台燃煤電廠造成的跨縣市空污卻難以只靠私下協商解決？",
                answer: "鄰居糾紛涉及人數僅兩人，協商與簽約的交易成本極低；全台空污涉及數百萬受害民眾，協調溝通與防堵搭便車的交易成本過高，故需政府以碳費或法規介入。"
              }
            }
          },
          confusions: [
            {
              title: "有效價格上限 vs 無效價格上限（與價格下限對照）",
              compareTable: {
                headers: ["管制類型", "設定位置", "是否有效", "市場結果"],
                rows: [
                  ["價格上限（天花板）", "設在均衡價 P* 下方", "有效（具約束力）", "短缺（Qd ＞ Qs）、排隊、黑市、DWL"],
                  ["價格上限（天花板）", "設在均衡價 P* 上方", "無效（無約束力）", "市場維持原均衡（P*, Q*），無短缺"],
                  ["價格下限（地板）", "設在均衡價 P* 上方", "有效（具約束力）", "過剩（Qs ＞ Qd）、庫存或失業、DWL"],
                  ["價格下限（地板）", "設在均衡價 P* 下方", "無效（無約束力）", "市場維持原均衡（P*, Q*），無過剩"]
                ]
              },
              trapAlert: "畫圖口訣：「上限壓在均衡下方才擋得住漲價；下限撐在均衡上方才擋得住跌價」。若題目給的最低工資低於市場均衡時薪，則屬於無效下限，不會造成失業。"
            },
            {
              title: "逆選擇（事前）vs 道德風險（事後）",
              compareTable: {
                headers: ["比較維度", "逆選擇（Adverse Selection）", "道德風險（Moral Hazard）"],
                rows: [
                  ["發生時間", "交易或簽約「之前」", "交易或簽約「之後」"],
                  ["隱藏內容", "隱藏商品品質或個人健康風險（資訊）", "隱藏簽約後的努力程度或謹慎行為（行動）"],
                  ["實務解方", "強制納保、健檢分級、第三方檢驗保固", "自負額、健保部分負擔、無肇事保費減免"]
                ]
              },
              trapAlert: "看到「簽約前隱匿車況／病史」必選逆選擇；看到「投保後開車變粗心／聘僱後偷懶」必選道德風險。"
            }
          ],
          questions: [
            {
              id: "civics-c2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "某都會區租屋市場原本均衡月租為 15,000 元。若市政府為減輕青年負擔，強制規定該區同等級套房月租不得超過 11,000 元（價格上限），在短期其他條件不變下，下列何種現象最可能出現？",
              options: [
                { label: "A", text: "該租金管制屬於無效價格上限，市場租金維持 15,000 元" },
                { label: "B", text: "套房供給量大幅增加，導致大量空屋租不出去（超額供給）" },
                { label: "C", text: "房東與房客的社會總剩餘必然比管制前更大" },
                { label: "D", text: "套房出現超額需求（短缺），可能衍生排隊看房、私下加收費用等黑市現象與無謂損失" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "政府設定價格上限 11,000 元低於原均衡租金 15,000 元，屬於「有效價格上限」。",
                  "在 11,000 元時，租屋需求量大增而房東出租意願下降（供給量縮減），造成短缺、黑市與無謂損失。"
                ],
                conceptBasis: "有效價格上限（Pc < P*）之短缺效應與無謂損失。",
                optionAnalysis: {
                  A: "錯誤：11,000 元低於均衡價 15,000 元，已具約束力為有效上限。",
                  B: "錯誤：租金被壓低會使供給量減少、需求量增加，產生短缺而非過剩。",
                  C: "錯誤：交易量低於均衡量，社會總剩餘因無謂損失而減少。",
                  D: "正確：有效價格上限造成超額需求（短缺）、黑市交易與無謂損失。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "下列各種財貨或服務中，何者同時具備「非排他性」與「非敵對性」，最容易產生「搭便車問題」而需由政府提供？",
              options: [
                { label: "A", text: "國家領空防禦系統與沿岸導航燈塔" },
                { label: "B", text: "需購票入場的職棒總冠軍賽座位" },
                { label: "C", text: "免費開放但魚群資源會因捕撈而減少的公海漁場" },
                { label: "D", text: "需月付訂閱費方能觀看的線上影音串流平台" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "純公共財須同時滿足「非排他性」（難以排除不付費者享用）與「非敵對性」（多一人享用不減損他人效用）。",
                  "國防安全與導航燈塔完全符合上述兩項要件，屬於典型純公共財。"
                ],
                conceptBasis: "財貨四象限分類（私有財、俱樂部財、共有資源、純公共財）。",
                optionAnalysis: {
                  A: "正確：國防與燈塔皆無法排除未付費者，且可多人共享不減損效用，屬純公共財。",
                  B: "錯誤：職棒座位須購票（排他）且一人坐下他人即無法坐（敵對），屬私有財。",
                  C: "錯誤：公海漁場無法排除捕撈（非排他），但魚量會減少（具敵對性），屬共有資源。",
                  D: "錯誤：串流平台可憑帳號密碼收費排除（具排他性），屬俱樂部財（準公共財）。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "最新法規實務",
              stem: "台灣依《氣候變遷因應法》於 2025 年正式對年碳排放量達 2.5 萬公噸以上之電力、燃氣及製造業開徵「碳費」，並提供提出自主減量計畫之企業適用優惠費率。從經濟學外部性理論觀之，開徵碳費最主要的目的為何？",
              options: [
                { label: "A", text: "將氣候暖化的外部效益轉化為企業補貼，鼓勵擴大高耗能產能" },
                { label: "B", text: "將碳排放造成之外部成本內部化，使廠商私人邊際成本趨近社會邊際成本並減少過度排放" },
                { label: "C", text: "透過設定價格上限壓低工業電價，協助高排碳產業增加出口競爭力" },
                { label: "D", text: "強制將所有民營電力與鋼鐵廠收歸國營，徹底消滅市場價格機制" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "溫室氣體排放屬於典型的「外部成本（負外部性）」，因廠商原本不必為氣候損害付費，導致私人邊際成本（PMC）低於社會邊際成本（SMC），市場產量過多。",
                  "開徵碳費落實庇古稅精神，將外部成本計入企業生產成本（內部化），促使供給線上移並引導企業投資減碳技術。"
                ],
                conceptBasis: "負外部性內部化（庇古稅）與我國《氣候變遷因應法》碳費機制。",
                optionAnalysis: {
                  A: "錯誤：碳排放屬於負外部性（外部成本），非外部效益。",
                  B: "正確：精準指出碳費藉由庇古稅機制將外部成本內部化，校正過量碳排。",
                  C: "錯誤：碳費會提高高排碳生產成本，而非設定價格上限壓低價格。",
                  D: "錯誤：碳費是運用價格誘因修正市場失靈，並非取消市場機制或收歸國營。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "某產物保險公司推出「全額理賠、零自負額」的汽車失竊險後，發現投保車主在投保後普遍變得較不重視停車地點安全，也懶得加裝防盜鎖，導致失竊理賠金額暴增。該保險公司決定改版保單，規定車主每次出險須自行負擔 20% 損失。關於上述現象與對策，下列敘述何者正確？",
              options: [
                { label: "A", text: "投保後疏於防盜屬於逆選擇；改收自負額屬於外部效益內部化" },
                { label: "B", text: "投保後疏於防盜屬於共有財悲歌；改收自負額屬於價格下限管制" },
                { label: "C", text: "投保後疏於防盜屬於道德風險；改收自負額可讓車主分擔損失以誘發謹慎防盜行為" },
                { label: "D", text: "投保後疏於防盜屬於正外部性；改收自負額是為鼓勵高風險車主退出市場" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "車主在「簽訂保單之後」改變行為、降低防盜謹慎度，屬於事後隱藏行為之「道德風險」。",
                  "設計「自負額」讓被保險人共同承擔部分損失，可重新建立謹慎保管車輛的經濟誘因。"
                ],
                conceptBasis: "資訊不對稱中之道德風險與自負額制度設計。",
                optionAnalysis: {
                  A: "錯誤：簽約後的行為鬆懈是道德風險，而非簽約前的逆選擇。",
                  B: "錯誤：與共有資源及價格下限管制無關。",
                  C: "正確：準確區分事後道德風險與自負額激勵相容解方。",
                  D: "錯誤：疏於防盜會增加社會與保險損失，絕非正外部性。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "計算應用",
              stem: "某民生農產市場需求函數為 Qd = 120 − 2P，供給函數為 Qs = 2P（原均衡 P* = 30 元，Q* = 60 公斤）。若政府為保障農民設定「價格下限」Pf = 40 元，且未收購過剩量，則市場將出現多少公斤過剩？無謂損失（DWL）為多少元？",
              options: [
                { label: "A", text: "過剩 20 公斤，DWL = 100 元" },
                { label: "B", text: "過剩 40 公斤，DWL = 100 元" },
                { label: "C", text: "過剩 20 公斤，DWL = 400 元" },
                { label: "D", text: "過剩 40 公斤，DWL = 200 元" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "代入價格下限 Pf = 40：需求量 Qd = 120 − 2(40) = 40 公斤；供給量 Qs = 2(40) = 80 公斤。",
                  "過剩量 ＝ Qs − Qd ＝ 80 − 40 ＝ 40 公斤；實際成交量由短邊決定為 Q = 40 公斤。",
                  "在成交量 Q = 40 時，需求線對應價格為 40 元，供給線對應邊際成本價格為 40 ÷ 2 = 20 元。",
                  "DWL 三角形面積 ＝ (40 − 20) × (60 − 40) ÷ 2 ＝ 20 × 20 ÷ 2 ＝ 200 元。"
                ],
                conceptBasis: "有效價格下限之過剩量與無謂損失（DWL）面積計算。",
                optionAnalysis: {
                  A: "錯誤：過剩量為 80 − 40 = 40 公斤，且 DWL 計算有誤。",
                  B: "錯誤：DWL 縱邊高為 40 − 20 = 20，橫邊底為 60 − 40 = 20，面積應為 200 元而非 100 元。",
                  C: "錯誤：過剩量應為 40 公斤，且計算三角形面積時忘記除以 2 才誤得 400 元。",
                  D: "正確：過剩 40 公斤，DWL = (40 − 20) × (60 − 40) / 2 = 200 元。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "觀念辨析",
              stem: "關於市場失靈與政府矯正工具的敘述，下列何者錯誤？",
              options: [
                { label: "A", text: "接種傳染病疫苗具有正外部性，因此在完全放任的市場下，均衡接種人數會「過多」，政府應課徵庇古稅抑制接種" },
                { label: "B", text: "二手車買家因難以辨別車況好壞而只願出低價，導致優質車主退出市場，屬於逆選擇現象" },
                { label: "C", text: "公海漁業資源因缺乏排他性卻具敵對性，漁民競相捕撈易造成資源枯竭的共有財悲歌" },
                { label: "D", text: "對於自然獨占事業（如自來水與輸配電網），政府常透過費率審議管制以防廠商濫用獨占力" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤之選項。",
                  "接種疫苗具群體免疫之「正外部性（外部效益）」，市場私人均衡量會低於社會最適量（供給／消費不足），政府應透過「補貼」或公費接種鼓勵，而非課徵庇古稅。"
                ],
                conceptBasis: "正外部性（市場過少 → 補貼）與負外部性（市場過多 → 課稅）對照。",
                optionAnalysis: {
                  A: "正確（本敘述錯誤）：正外部性會導致市場均衡量「過少」，政府應給予補貼（如公費疫苗），而非課稅抑制。",
                  B: "不選（敘述正確）：二手車檸檬市場是事前資訊不對稱引發逆選擇的經典案例。",
                  C: "不選（敘述正確）：共有資源因非排他性與敵對性易引發過度開採的共有財悲歌。",
                  D: "不選（敘述正確）：自然獨占具規模經濟，由政府管制費率可避免獨占定價過高。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 一條清澈溪流上游有一家小型染整廠，下游僅有一戶養殖漁民。若染整廠減排廢水的成本低於漁民受污染的損失，且雙方溝通簽約的交易成本極低。依據「寇斯定理」（Coase Theorem），下列敘述何者正確？",
              options: [
                { label: "A", text: "只有當法律將溪流清潔權判給下游漁民時，才可能達成減排的社會最適效率" },
                { label: "B", text: "只要財產權明確且交易成本極低，無論權利初始歸屬染整廠或漁民，雙方私下協商皆可達成相同之社會最適減排效率" },
                { label: "C", text: "寇斯定理主張任何外部性問題都不應界定財產權，以免增加商業糾紛" },
                { label: "D", text: "即使溪流下游有十萬名受影響居民，寇斯定理仍保證私下協商交易成本為零" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "寇斯定理指出：在財產權明確且交易成本趨近於零的前提下，私下協商就能將外部性內部化並達成資源配置效率，且該效率結果與財產權初始歸屬無關（但初始歸屬會影響雙方的所得分配）。",
                  "若權利歸漁民，染整廠須自費減排或賠償；若權利歸染整廠，漁民願出高於減排成本但低於自身損失的金額請染整廠減排，兩種情況最終都會選擇減排。"
                ],
                conceptBasis: "寇斯定理之財產權配置、交易成本前提與效率／分配區分。",
                optionAnalysis: {
                  A: "錯誤：即使權利判給染整廠，只要漁民受害損失大於減排成本，漁民也會出錢協商請廠方減排，同樣達成效率。",
                  B: "正確：完整符合寇斯定理核心命題（效率結果獨立於初始產權歸屬，但以明確產權與低交易成本為前提）。",
                  C: "錯誤：明確界定財產權正是寇斯定理成立的首要前提。",
                  D: "錯誤：人數達十萬人時，談判協調與防搭便車的交易成本極高，寇斯協商將失效。"
                }
              }
            },
            {
              id: "civics-c2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 某國國內少數傳統業者長期耗費鉅額資金遊說國會，促使政府立法禁止新創共享平台進入市場，藉以維持既有業者的超額利潤，卻使全國數百萬消費者承擔更高的服務價格與較少選擇。公共選擇學派將此種現象稱為何者？",
              options: [
                { label: "A", text: "正向外部效益擴散" },
                { label: "B", text: "純公共財搭便車效應" },
                { label: "C", text: "利益團體尋租行為與政府失靈" },
                { label: "D", text: "完全競爭市場的自動出清" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "既有業者投入資源遊說政府設立人為進入障礙（獨占特許）以攫取既得利益，而非透過創新提升生產力，經濟學稱為「尋租行為」（Rent-seeking）。",
                  "由於利益高度集中於少數業者而成本分散於廣大消費者，易形成「管制俘虜」並導致政府失靈。"
                ],
                conceptBasis: "公共選擇理論：尋租行為（Rent-seeking）、管制俘虜與政府失靈。",
                optionAnalysis: {
                  A: "錯誤：人為排斥競爭減損消費者福祉，非正向外部效益。",
                  B: "錯誤：題幹呈現的是積極遊說法規保護，非搭便車現象。",
                  C: "正確：精準對應公共選擇理論中尋租行為與利益集中、成本分散之政府失靈機制。",
                  D: "錯誤：禁止新創進入破壞了市場自由競爭機制。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           二下 Ch5 (c2-2-u2)：國民所得（GDP）、景氣循環與物價失業
           ================================================================== */
        {
          id: "c2-2-u2",
          gradeId: "c2",
          gradeLabel: "高二",
          semesterId: "c2-2",
          semesterLabel: "二下",
          bookLabel: "必修公民",
          track: "必修",
          code: "Ch5",
          title: "國民所得（GDP）、景氣循環與物價失業",
          subtitle: "名目與實質 GDP、CPI 通膨、三大失業類型與綠色 GDP",
          examTags: ["支出法 GDP", "名目與實質 GDP", "CPI 與通貨膨脹", "摩擦結構循環失業"],
          summary: "建立總體經濟核心觀測儀表板：解析支出法 GDP 構成與計入原則、剔除物價干擾的實質 GDP 與 CPI 通膨率、勞動參與率與三類失業成因，以及綠色 GDP 對永續福祉的反思。",
          lessons: {
            basic: {
              focus: "掌握支出法 GDP 四大項目與計入原則（最終財、當期、屬地），並認識景氣循環四階段。",
              keyPoints: [
                {
                  heading: "國內生產毛額（GDP）定義與支出法公式",
                  content: "GDP 衡量「一國境內（屬地原則）於特定期間（當期流量）所生產之所有最終財貨與勞務的市場總價值」。最常用支出法計算：GDP = C（民間消費）+ I（民間投資，含廠房設備與存貨變動）+ G（政府消費與投資支出，不含社福移轉支付）+ (X − M)（淨出口＝出口減進口）。須嚴防重複計算，故中間財、二手貨交易、股票債券轉手、無償家務勞動與地下經濟皆不計入 GDP。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>GDP</mi><mo>=</mo><mi>C</mi><mo>+</mo><mi>I</mi><mo>+</mo><mi>G</mi><mo>+</mo><mo>(</mo><mi>X</mi><mo>−</mo><mi>M</mi><mo>)</mo></mrow></math>',
                  svgCaption: "支出法 GDP 四大構成項目與排除項目紅線",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="支出法GDP四大項目">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">支出法 GDP = C + I + G + (X − M)</text>' +
                    '<rect x="18" y="48" width="104" height="92" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="70" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">C 民間消費</text>' +
                    '<rect x="132" y="48" width="104" height="92" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="184" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">I 民間投資</text>' +
                    '<rect x="246" y="48" width="104" height="92" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="298" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">G 政府支出</text>' +
                    '<rect x="360" y="48" width="102" height="92" rx="8" fill="#f5f3ff" stroke="#8b5cf6"/>' +
                    '<text x="411" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">X−M 淨出口</text>' +
                    '<g class="svg-anno">' +
                    '<text x="70" y="94" text-anchor="middle" font-size="10" fill="#334155">家庭購買食衣</text>' +
                    '<text x="70" y="112" text-anchor="middle" font-size="10" fill="#334155">醫療教育服務</text>' +
                    '<text x="70" y="130" text-anchor="middle" font-size="9.5" fill="#1d4ed8">佔比通常最高</text>' +
                    '<text x="184" y="94" text-anchor="middle" font-size="10" fill="#334155">新廠房新機器</text>' +
                    '<text x="184" y="112" text-anchor="middle" font-size="10" fill="#334155">新建房屋存貨</text>' +
                    '<text x="184" y="130" text-anchor="middle" font-size="9.5" fill="#be123c">不含買賣股票</text>' +
                    '<text x="298" y="94" text-anchor="middle" font-size="10" fill="#334155">公教薪資建設</text>' +
                    '<text x="298" y="112" text-anchor="middle" font-size="10" fill="#334155">採購公共設備</text>' +
                    '<text x="298" y="130" text-anchor="middle" font-size="9.5" fill="#be123c">不含社福移轉</text>' +
                    '<text x="411" y="94" text-anchor="middle" font-size="10" fill="#334155">出口減去進口</text>' +
                    '<text x="411" y="112" text-anchor="middle" font-size="10" fill="#334155">出超(順差)＞0</text>' +
                    '<text x="411" y="130" text-anchor="middle" font-size="9.5" fill="#6d28d9">台灣長期出超</text>' +
                    '</g>' +
                    '<rect x="18" y="156" width="444" height="84" rx="8" fill="#fff1f2" stroke="#fda4af"/>' +
                    '<text x="240" y="178" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9f1239">嚴禁計入 GDP 的五大陷阱項目</text>' +
                    '<text x="240" y="200" text-anchor="middle" font-size="10.5" fill="#334155">1. 中間財（防重複計算） 2. 二手貨轉售（非當期生產） 3. 股票債券金融轉手</text>' +
                    '<text x="240" y="222" text-anchor="middle" font-size="10.5" fill="#334155">4. 政府移轉給付（如低收入補助、年金） 5. 無償家務與地下非法交易</text>' +
                    '</svg>'
                },
                {
                  heading: "景氣循環四階段與台灣景氣對策信號燈",
                  content: "總體經濟產出隨時間呈波浪狀起伏，稱為「景氣循環」，依序為擴張期（復甦）、高峰期（繁榮）、收縮期（衰退）與谷底期（蕭條）。我國國發會每月綜合股價、工業生產、海關出口等 9 項指標編製「景氣對策信號」，以五種燈號直觀反映景氣冷熱：藍燈（低迷）、黃藍燈（轉向）、綠燈（穩定）、黃紅燈（轉向熱絡）與紅燈（過熱）。",
                  formula: "景氣燈號由冷至熱：藍燈（9–16分）→ 黃藍燈 → 綠燈（23–31分）→ 黃紅燈 → 紅燈（38–45分）",
                  svgCaption: "景氣循環波形四階段與五色景氣燈號對照",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="景氣循環四階段與燈號">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">景氣循環四階段與國發會景氣燈號</text>' +
                    '<line x1="48" y1="186" x2="438" y2="186" stroke="#334155" stroke-width="1.8"/>' +
                    '<line x1="48" y1="186" x2="48" y2="48" stroke="#334155" stroke-width="1.8"/>' +
                    '<line x1="48" y1="138" x2="432" y2="96" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 3"/>' +
                    '<path d="M56,160 C108,160 132,64 184,64 C236,64 260,154 312,154 C364,154 388,58 430,58" fill="none" stroke="#1d4ed8" stroke-width="3"/>' +
                    '<circle cx="184" cy="64" r="5" fill="#dc2626"/>' +
                    '<circle cx="312" cy="154" r="5" fill="#2563eb"/>' +
                    '<text x="36" y="118" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 36 118)">實質 GDP</text>' +
                    '<text x="442" y="190" font-size="10.5" fill="#334155">時間</text>' +
                    '<g class="svg-anno">' +
                    '<text x="116" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">擴張期</text>' +
                    '<text x="184" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">高峰（紅燈）</text>' +
                    '<text x="248" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">收縮期</text>' +
                    '<text x="312" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">谷底（藍燈）</text>' +
                    '<text x="386" y="120" text-anchor="middle" font-size="10" fill="#64748b">長期成長趨勢線</text>' +
                    '</g>' +
                    '<rect x="26" y="204" width="428" height="38" rx="6" fill="#ffffff" stroke="#cbd5e1"/>' +
                    '<circle cx="66" cy="223" r="7" fill="#2563eb"/><text x="79" y="227" font-size="10.5" fill="#334155">藍燈低迷</text>' +
                    '<circle cx="152" cy="223" r="7" fill="#38bdf8"/><text x="165" y="227" font-size="10.5" fill="#334155">黃藍轉向</text>' +
                    '<circle cx="236" cy="223" r="7" fill="#16a34a"/><text x="249" y="227" font-size="10.5" fill="#334155">綠燈穩定</text>' +
                    '<circle cx="320" cy="223" r="7" fill="#f59e0b"/><text x="333" y="227" font-size="10.5" fill="#334155">黃紅熱絡</text>' +
                    '<circle cx="400" cy="223" r="7" fill="#dc2626"/><text x="413" y="227" font-size="10.5" fill="#334155">紅燈過熱</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "小王花 300 萬元向屋主購買一間 15 年屋齡的中古屋，並支付房仲 6 萬元仲介服務費。請問此交易應計入今年台灣 GDP 多少元？",
                answer: "僅計入 6 萬元。中古屋 300 萬元為過去年度生產的二手財產轉手，不計入當期 GDP；但房仲今年提供的仲介服務 6 萬元屬於當期勞務產出，應計入 GDP。"
              }
            },
            standard: {
              focus: "區分名目與實質 GDP、計算 CPI 通膨率與實質薪資，並精準辨識摩擦性、結構性與循環性三大失業。",
              keyPoints: [
                {
                  heading: "名目 GDP vs 實質 GDP 與 CPI 通貨膨脹率",
                  content: "「名目 GDP」以當期市價計算，受產量與物價雙重影響；「實質 GDP」以固定基期價格（我國主計總處現以 2021 年為基期）計算，能真實衡量產出與經濟成長率。衡量民生生活成本則以「消費者物價指數（CPI）」年增率計算通貨膨脹率：當通膨率高於名目薪資漲幅時，受薪階級的「實質薪資（實質購買力）」將呈現負成長。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>實質 GDP</mtext><mo>=</mo><mfrac><mtext>名目 GDP</mtext><mtext>GDP 平減指數</mtext></mfrac><mo>×</mo><mn>100</mn><mo>,</mo><mspace width="0.8em"/><mtext>通膨率</mtext><mo>=</mo><mfrac><mrow><msub><mi>CPI</mi><mi>t</mi></msub><mo>−</mo><msub><mi>CPI</mi><mrow><mi>t</mi><mo>−</mo><mn>1</mn></mrow></msub></mrow><msub><mi>CPI</mi><mrow><mi>t</mi><mo>−</mo><mn>1</mn></mrow></msub></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "名目與實質換算及通膨對債權人／債務人影響",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="名目實質GDP與通膨重分配">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">實質指標換算與通貨膨脹的所得重分配</text>' +
                    '<rect x="20" y="48" width="212" height="106" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">名目 vs 實質（剔除物價）</text>' +
                    '<rect x="248" y="48" width="212" height="106" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">未預期通膨的重分配效果</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="94" text-anchor="middle" font-size="10.5" fill="#334155">名目成長 ≈ 實質成長 ＋ 通膨</text>' +
                    '<text x="126" y="116" text-anchor="middle" font-size="10.5" fill="#1d4ed8">經濟成長率必採「實質 GDP」</text>' +
                    '<text x="126" y="138" text-anchor="middle" font-size="10" fill="#475569">實質薪資＝名目薪資 ÷ CPI × 100</text>' +
                    '<text x="354" y="94" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">有利：固定利率債務人（借錢者）</text>' +
                    '<text x="354" y="116" text-anchor="middle" font-size="10.5" fill="#be123c" font-weight="700">不利：債權人與固定薪資族群</text>' +
                    '<text x="354" y="138" text-anchor="middle" font-size="10" fill="#475569">因貨幣實質購買力縮水</text>' +
                    '</g>' +
                    '<rect x="20" y="170" width="440" height="70" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115e59">台灣 CPI 編算實務（主計總處）</text>' +
                    '<text x="240" y="214" text-anchor="middle" font-size="10" fill="#334155">涵蓋食物、居住、交通、醫藥、教養等七大類固定消費籃；剔除蔬果能源稱「核心 CPI」</text>' +
                    '<text x="240" y="232" text-anchor="middle" font-size="10" fill="#0f766e">通膨類型：需求拉動型（總需求過熱） vs 成本推動型（原物料油電大漲）</text>' +
                    '</svg>'
                },
                {
                  heading: "勞動力結構、失業率計算與三大失業類型",
                  content: "15 歲以上民間人口分為「勞動力」（就業者＋失業者，須有工作意願與能力且積極尋職）與「非勞動力」（在學學生、全職家管、退休者與怯志工作者）。失業依成因分為：(1) 摩擦性失業（轉職或畢業尋職之短期資訊媒合空窗）；(2) 結構性失業（產業升級、AI 自動化導致技能不符，時間較長）；(3) 循環性失業（景氣衰退導致總需求不足）。前兩者之和即「自然失業率」。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>失業率</mtext><mo>=</mo><mfrac><mtext>失業人口</mtext><mrow><mtext>就業</mtext><mo>+</mo><mtext>失業</mtext></mrow></mfrac><mo>×</mo><mn>100</mn><mo>%</mo><mo>,</mo><mspace width="0.8em"/><mtext>勞參率</mtext><mo>=</mo><mfrac><mtext>勞動力</mtext><mtext>15歲以上民間人口</mtext></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "勞動力人口架構與三大失業類型對策",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勞動力架構與三大失業類型">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">15 歲以上民間人口架構與三大失業類型</text>' +
                    '<rect x="20" y="42" width="276" height="48" rx="7" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="158" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">勞動力 ＝ 就業人口 ＋ 失業人口</text>' +
                    '<rect x="308" y="42" width="152" height="48" rx="7" fill="#f1f5f9" stroke="#94a3b8"/>' +
                    '<text x="384" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">非勞動力</text>' +
                    '<rect x="20" y="106" width="136" height="134" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="88" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">摩擦性失業</text>' +
                    '<rect x="172" y="106" width="136" height="134" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="240" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">結構性失業</text>' +
                    '<rect x="324" y="106" width="136" height="134" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="392" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">循環性失業</text>' +
                    '<g class="svg-anno">' +
                    '<text x="158" y="80" text-anchor="middle" font-size="9.5" fill="#1d4ed8">有工作意願與能力且積極尋找工作</text>' +
                    '<text x="384" y="80" text-anchor="middle" font-size="9.5" fill="#64748b">學生、家管、退休、怯志者</text>' +
                    '<text x="88" y="152" text-anchor="middle" font-size="10" fill="#334155">畢業轉職短期媒合</text>' +
                    '<text x="88" y="172" text-anchor="middle" font-size="10" fill="#0f766e">屬自然失業一部分</text>' +
                    '<text x="88" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#115e59">對策：就業資訊平台</text>' +
                    '<text x="240" y="152" text-anchor="middle" font-size="10" fill="#334155">產業外移與技能落差</text>' +
                    '<text x="240" y="172" text-anchor="middle" font-size="10" fill="#b45309">屬自然失業一部分</text>' +
                    '<text x="240" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">對策：職業訓練轉型</text>' +
                    '<text x="392" y="152" text-anchor="middle" font-size="10" fill="#334155">景氣衰退總需求不足</text>' +
                    '<text x="392" y="172" text-anchor="middle" font-size="10" fill="#be123c">充分就業時應為零</text>' +
                    '<text x="392" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#9f1239">對策：擴張財政貨幣</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "長期失業的阿明灰心喪志，決定完全放棄尋找工作改在家休養。請問此舉會讓官方統計的「失業率」上升還是下降？",
                answer: "下降。阿明放棄尋職後成為「怯志工作者」，由失業人口移出並歸類為「非勞動力」，使失業率分子與分母同步減少相同人數（原失業率＜1），統計失業率反而下降，此即失業率指標的盲點之一。"
              }
            },
            advanced: {
              focus: "反思傳統 GDP 衡量福祉的盲點（綠色 GDP 與人類發展指數 HDI），並解析停滯性通膨與菲利浦曲線。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 傳統 GDP 侷限、綠色 GDP 與永續福祉指標",
                  content: "傳統 GDP 無法反映所得分配、休閒價值、無償家務勞動與環境破壞——甚至工廠排污與後續清除污染的花費還會雙重推高 GDP。因此國際發展出「綠色 GDP」（傳統 GDP 扣除自然資源折耗與環境污染成本），以及聯合國「人類發展指數（HDI）」（整合預期壽命、教育年數與實質人均 GNI），更全面衡量永續與人類福祉。",
                  formula: "綠色 GDP ＝ 傳統 GDP － 自然資源折耗成本 － 環境品質退化與污染治理成本",
                  svgCaption: "傳統 GDP 盲點與綠色 GDP／HDI 修正架構",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="傳統GDP與綠色GDP比較">' +
                    '<defs><marker id="civics-c2-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">從傳統 GDP 到綠色 GDP 與永續福祉指標</text>' +
                    '<rect x="20" y="48" width="136" height="104" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="88" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">傳統 GDP</text>' +
                    '<rect x="172" y="48" width="136" height="104" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">扣除環境折耗</text>' +
                    '<rect x="324" y="48" width="136" height="104" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="392" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">綠色 GDP</text>' +
                    '<line x1="156" y1="100" x2="170" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#civics-c2-2-u2-a1-arr)"/>' +
                    '<line x1="308" y1="100" x2="322" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#civics-c2-2-u2-a1-arr)"/>' +
                    '<g class="svg-anno">' +
                    '<text x="88" y="96" text-anchor="middle" font-size="10" fill="#334155">僅計市場交易產值</text>' +
                    '<text x="88" y="116" text-anchor="middle" font-size="10" fill="#be123c">忽略分配與休閒</text>' +
                    '<text x="88" y="136" text-anchor="middle" font-size="10" fill="#be123c">漏計無償家務</text>' +
                    '<text x="240" y="96" text-anchor="middle" font-size="10" fill="#334155">－森林礦產耗竭</text>' +
                    '<text x="240" y="116" text-anchor="middle" font-size="10" fill="#334155">－空污碳排損害</text>' +
                    '<text x="240" y="136" text-anchor="middle" font-size="10" fill="#be123c">反映真實生態代價</text>' +
                    '<text x="392" y="96" text-anchor="middle" font-size="10" fill="#334155">衡量環境永續產出</text>' +
                    '<text x="392" y="116" text-anchor="middle" font-size="10" fill="#0f766e">避免透支後代資源</text>' +
                    '<text x="392" y="136" text-anchor="middle" font-size="10" fill="#0f766e">檢視淨零轉型成效</text>' +
                    '</g>' +
                    '<rect x="20" y="168" width="440" height="72" rx="8" fill="#fef3c7" stroke="#f59e0b"/>' +
                    '<text x="240" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">聯合國人類發展指數（HDI）三大構面</text>' +
                    '<text x="240" y="212" text-anchor="middle" font-size="10" fill="#334155">1. 健康長壽（預期壽命）＋ 2. 知識教育（就學年數）＋ 3. 體面生活（PPP 人均 GNI）</text>' +
                    '<text x="240" y="230" text-anchor="middle" font-size="10" fill="#78350f">補充指標：OECD 美好生活指數（BLI）、國民幸福指數</text>' +
                    '</svg>'
                },
                {
                  heading: "[超綱延伸] 短期菲利浦曲線與「停滯性通貨膨脹」",
                  content: "短期內若景氣波動來自總需求變動，通膨率與失業率常呈現反向抵換關係（短期菲利浦曲線：景氣過熱時失業降、通膨升）。但若發生重大負面供給衝擊（如石油危機、戰爭推升能源糧食成本），會導致總供給線左移，同時出現「高通貨膨脹」與「高失業／經濟停滯」並存的困境，即「停滯性通貨膨脹（Stagflation）」，使央行與政府陷入抗通膨與救失業的兩難。",
                  formula: "負面供給衝擊（能源糧食暴漲） → 總供給 AS 左移 → 物價上漲（高通膨）＋ 產出下降（高失業）＝ 停滯性通膨",
                  svgCaption: "短期菲利浦曲線與供給衝擊造成停滯性通膨",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="菲利浦曲線與停滯性通膨">' +
                    '<defs><marker id="civics-c2-2-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#be123c"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">短期菲利浦曲線抵換關係與停滯性通膨外移</text>' +
                    '<line x1="62" y1="214" x2="258" y2="214" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="62" y1="214" x2="62" y2="48" stroke="#334155" stroke-width="2"/>' +
                    '<path d="M84,74 Q114,162 224,190" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>' +
                    '<path d="M124,62 Q154,142 252,164" fill="none" stroke="#be123c" stroke-width="2.5" stroke-dasharray="5 3"/>' +
                    '<line x1="138" y1="150" x2="174" y2="122" stroke="#be123c" stroke-width="2" marker-end="url(#civics-c2-2-u2-a2-arr)"/>' +
                    '<text x="34" y="132" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 34 132)">通貨膨脹率 (%)</text>' +
                    '<text x="160" y="236" text-anchor="middle" font-size="10.5" fill="#334155">失業率 (%)</text>' +
                    '<g class="svg-anno">' +
                    '<text x="228" y="204" font-size="10" font-weight="700" fill="#1d4ed8">PC1</text>' +
                    '<text x="252" y="154" font-size="10" font-weight="700" fill="#be123c">PC2</text>' +
                    '<text x="192" y="114" font-size="9.5" font-weight="700" fill="#be123c">供給衝擊</text>' +
                    '<rect x="282" y="52" width="178" height="164" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="371" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">政策兩難解析</text>' +
                    '<text x="292" y="98" font-size="10.5" fill="#1e3a8a">• 沿 PC1（需求變動）：</text>' +
                    '<text x="300" y="116" font-size="10" fill="#334155">通膨與失業呈反向抵換</text>' +
                    '<text x="292" y="142" font-size="10.5" fill="#be123c" font-weight="700">• 移至 PC2（停滯通膨）：</text>' +
                    '<text x="300" y="160" font-size="10" fill="#334155">高通膨與高失業並存</text>' +
                    '<text x="300" y="180" font-size="10" fill="#334155">升息壓通膨恐加重衰退</text>' +
                    '<text x="300" y="198" font-size="10" fill="#0f766e">須靠供給面降成本解套</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "當一國陷入「停滯性通貨膨脹」時，為何單純採取擴大政府支出的擴張性財政政策難以徹底解決？",
                answer: "擴張性財政政策雖有助提振需求與降低失業，但同時會進一步推升物價、惡化原本就嚴重的通貨膨脹；反之緊縮政策雖壓抑通膨卻會加重失業，因此必須搭配緩解能源與供應鏈瓶頸等供給面政策。"
              }
            }
          },
          confusions: [
            {
              title: "GDP（屬地原則）vs GNP / GNI（屬人原則）",
              compareTable: {
                headers: ["比較項目", "GDP（國內生產毛額）", "GNI（國民所得毛額，舊稱 GNP）"],
                rows: [
                  ["計算基準", "屬地原則：凡在「台灣境內」生產皆計入", "屬人原則：凡具「本國籍國民」生產皆計入"],
                  ["外籍移工在台產值", "計入台灣 GDP", "不計入台灣 GNI（計入其母國 GNI）"],
                  ["台商在海外設廠利潤", "不計入台灣 GDP（計入當地國 GDP）", "匯回或歸屬本國要素所得計入台灣 GNI"]
                ]
              },
              trapAlert: "GNI ＝ GDP ＋ 國外要素所得淨額（本國國民在海外賺取之要素所得 － 外國人在本國賺取之要素所得）。"
            },
            {
              title: "三種失業類型快速判讀與對策",
              compareTable: {
                headers: ["失業類型", "主要成因", "是否屬自然失業", "政府核心對策"],
                rows: [
                  ["摩擦性失業", "畢業初入職場或自願轉職之尋職空窗", "是", "健全求職媒合平台、降低資訊成本"],
                  ["結構性失業", "產業轉型、AI 取代導致技能不符", "是", "提供職業訓練、在職進修與轉型輔導"],
                  ["循環性失業", "景氣衰退、全球訂單縮減致需求不足", "否（景氣因素）", "採擴張性財政政策與寬鬆貨幣政策"]
                ]
              },
              trapAlert: "「充分就業」並非失業率等於 0%，而是指「循環性失業率等於 0%」，此時經濟體仍存在摩擦性與結構性構成的自然失業率。"
            }
          ],
          questions: [
            {
              id: "civics-c2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "下列各項經濟活動發生於今年台灣境內，依國民所得會計準則，何者應計入今年台灣的國內生產毛額（GDP）？",
              options: [
                { label: "A", text: "外籍工程師受僱於新竹科學園區半導體廠所領取的年度薪資" },
                { label: "B", text: "張先生在集中交易市場買進市價 100 萬元的台積電既有股票" },
                { label: "C", text: "政府發放給中低收入戶家庭的 2 萬元現金生活補助" },
                { label: "D", text: "林太太在家為全家人免費烹煮三餐與打掃居家環境的勞動" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "GDP 採「屬地原則」，只要是在本國境內當期新創造的最終財貨與勞務產值，不分國籍皆計入台灣 GDP。",
                  "金融資產買賣（非新實質生產）、政府移轉給付（未交換當期商品勞務）及未經市場交易的無償家務均不計入 GDP。"
                ],
                conceptBasis: "GDP 屬地原則、當期生產與市場交易排除項目。",
                optionAnalysis: {
                  A: "正確：外籍工程師在台灣境內提供當期生產勞務，依屬地原則計入台灣 GDP。",
                  B: "錯誤：買賣既有股票屬於金融財產權移轉，未創造新的實質產出，不計入 GDP（僅券商手續費計入）。",
                  C: "錯誤：政府社福移轉給付未對應當期勞務產出，不計入 GDP 中的 G。",
                  D: "錯誤：未透過市場交易的無償家務勞動不計入傳統 GDP。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "老李原本在傳統紡織廠擔任手工織布技師，但因該廠全面導入自動化智慧機台並將傳統產線外移，老李因缺乏數位操作技能而遭資遣，求職半年仍難找到相符工作。老李目前面臨的失業最符合下列哪一類型？",
              options: [
                { label: "A", text: "摩擦性失業" },
                { label: "B", text: "季節性失業" },
                { label: "C", text: "結構性失業" },
                { label: "D", text: "循環性失業" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "老李失業的原因並非短期景氣循環衰退，也不是剛畢業的短暫尋職空窗，而是自動化與產業外移造成勞工既有技能與市場新需求不符。",
                  "因技術變遷與產業結構轉型所引發之失業屬於結構性失業。"
                ],
                conceptBasis: "結構性失業（產業升級與技能錯配）之辨識。",
                optionAnalysis: {
                  A: "錯誤：摩擦性失業為短期轉職或尋職資訊媒合空窗。",
                  B: "錯誤：季節性失業與氣候淡旺季有關，與自動化無涉。",
                  C: "正確：自動化與產業轉型造成的技能落差屬於典型結構性失業。",
                  D: "錯誤：循環性失業源於整體景氣衰退導致總需求不足。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "計算應用",
              stem: "某國以 2021 年為基期（基期 CPI = 100）。已知 2024 年 CPI 為 106，2025 年 CPI 上升至 111.3；同期間阿華的月薪由 40,000 元調升至 41,200 元（名目漲幅 3%）。下列關於 2025 年通膨率與阿華實質薪資變化的敘述，何者正確？",
              options: [
                { label: "A", text: "2025 年通膨率為 5.3%，阿華實質薪資上升" },
                { label: "B", text: "2025 年通膨率為 5%，因低於名目薪資漲幅 3% 不成立，阿華實質薪資下降（購買力縮水）" },
                { label: "C", text: "2025 年通膨率為 11.3%，阿華實質薪資持平" },
                { label: "D", text: "2025 年通膨率為 5%，因名目薪資增加 1,200 元，阿華實質購買力必然上升" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "計算 2025 年通貨膨脹率 ＝ (111.3 − 106) ÷ 106 × 100% ＝ 5.3 ÷ 106 × 100% ＝ 5%。",
                  "比較薪資與物價漲幅：阿華名目薪資僅調升 3%，低於物價上漲率 5%，因此阿華的實質薪資（實質購買力）反呈下降（約減少 1.9%）。"
                ],
                conceptBasis: "CPI 年增率（通膨率）計算與名目薪資 vs 實質薪資購買力判讀。",
                optionAnalysis: {
                  A: "錯誤：不可直接將 111.3 − 106 當成通膨率，須再除以前期指數 106 才得 5%。",
                  B: "正確：2025 年通膨率為 5%，大於名目薪資漲幅 3%，故實質薪資縮水。",
                  C: "錯誤：11.3% 是相較於 2021 基期的累計漲幅，非 2025 年單年通膨率。",
                  D: "錯誤：名目薪資雖增加 3%，但追不上 5% 的物價漲幅，實質購買力下降。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "計算應用",
              stem: "某國某年度總體經濟統計如下（單位：億元）：民間消費 C = 1,200、民間實質投資 I = 400、政府消費與投資支出 G = 350、政府社福移轉給付 = 150、商品與勞務出口 X = 600、商品與勞務進口 M = 500。請問該國該年度之 GDP 為多少億元？",
              options: [
                { label: "A", text: "1,950 億元" },
                { label: "B", text: "2,200 億元" },
                { label: "C", text: "2,650 億元" },
                { label: "D", text: "2,050 億元" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "套用支出法公式：GDP = C + I + G + (X − M)。",
                  "注意：政府社福移轉給付（150 億元）未對應當期新商品或勞務生產，不得計入 GDP。",
                  "代入計算：GDP = 1,200 + 400 + 350 + (600 − 500) = 1,950 + 100 = 2,050 億元。"
                ],
                conceptBasis: "支出法 GDP 計算與排除政府移轉給付。",
                optionAnalysis: {
                  A: "錯誤：漏計淨出口（X − M = 100 億元）。",
                  B: "錯誤：誤將不應計入的政府社福移轉給付 150 億元加入計算。",
                  C: "錯誤：誤將出口與進口直接相加而非相減。",
                  D: "正確：1,200 + 400 + 350 + (600 − 500) = 2,050 億元。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "若某國發生未預期的高通貨膨脹（年通膨率驟升至 8%），在利率與薪資契約皆已事先鎖定的情況下，下列哪一類群體在實質財富重分配中相對受惠？",
              options: [
                { label: "A", text: "向銀行申貸 20 年固定低利率房貸的購屋族（債務人）" },
                { label: "B", text: "將全部退休金存放於固定低利銀行定存的退休長者（債權人）" },
                { label: "C", text: "薪資依多年期契約固定不變的受僱員工" },
                { label: "D", text: "持有大量現金現鈔於家中保險箱的民眾" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "未預期通膨會導致貨幣實質購買力下降。",
                  "固定利率債務人未來償還本息的實質負擔減輕（用變薄的錢還債），因而成為相對受惠者；反之債權人、固定薪資者與現金持有者實質財富皆縮水。"
                ],
                conceptBasis: "未預期通貨膨脹對債務人、債權人與固定所得者之財富重分配效應。",
                optionAnalysis: {
                  A: "正確：固定利率房貸債務人得以購買力貶值的貨幣償還原先固定債務，實質負擔減輕。",
                  B: "錯誤：銀行定存者屬債權人，固定利息追不上高通膨，實質購買力受損。",
                  C: "錯誤：固定薪資族群實質薪資隨通膨上升而縮水。",
                  D: "錯誤：持有現鈔完全無利息補償，在高通膨下實質價值直接蒸發。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "觀念辨析",
              stem: "關於勞動統計與失業率指標的判讀，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "全職在學大學生因未投入就業市場且未積極尋職，屬於非勞動力" },
                { label: "B", text: "失業率的計算分母為「勞動力（就業人口＋失業人口）」，而非全國總人口" },
                { label: "C", text: "當景氣低迷導致大批長期失業者放棄尋職成為怯志工作者時，官方統計失業率必會大幅飆升" },
                { label: "D", text: "若某國達到充分就業狀態，仍會存在摩擦性與結構性構成的自然失業率" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤之選項。",
                  "怯志工作者放棄尋職後將退出勞動力並歸入「非勞動力」，導致失業人口與勞動力同額減少，在原失業率低於 100% 時，官方統計失業率反而會因此「下降」而低估實際就業困境。"
                ],
                conceptBasis: "勞動力定義、怯志工作者對失業率統計之扭曲效應。",
                optionAnalysis: {
                  A: "不選（敘述正確）：未就業亦未尋職之全職學生歸類為非勞動力。",
                  B: "不選（敘述正確）：失業率 ＝ 失業人數 ÷ 勞動力 × 100%。",
                  C: "正確（本敘述錯誤）：失業者轉為怯志工作者退出勞動力後，反而會使官方失業率數字下降而非飆升。",
                  D: "不選（敘述正確）：充分就業指循環性失業為零，摩擦性與結構性失業依然存在。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 某國為衝刺經濟成長，大量砍伐原始森林出口木材，同時因化工廠排放廢水引發沿岸漁業枯竭，政府再編列鉅額預算進行清淤與醫療補助。若改以「綠色 GDP」而非傳統 GDP 評估該國真實經濟表現，下列推論何者最準確？",
              options: [
                { label: "A", text: "該國綠色 GDP 必遠高於傳統 GDP，因清淤支出與醫療費用都增加了國民福祉" },
                { label: "B", text: "傳統 GDP 可能因木材出口與災後清理支出而虛增，但綠色 GDP 扣除森林資源耗竭與污染損害後將顯著低於傳統 GDP" },
                { label: "C", text: "綠色 GDP 與傳統 GDP 數值完全相同，因自然資源屬於免費共有財不具經濟價值" },
                { label: "D", text: "只要該國人均傳統 GDP 上升，就必然代表環境品質與國民幸福感同步提升" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "傳統 GDP 只計算市場交易產值，伐木出口與事後清淤醫療反而被視為正向產出而推高 GDP。",
                  "綠色 GDP ＝ 傳統 GDP − 自然資源折耗 − 環境污染成本，因此能揭露以破壞生態換取短期帳面成長的假象。"
                ],
                conceptBasis: "傳統 GDP 衡量福祉盲點與綠色 GDP 修正邏輯。",
                optionAnalysis: {
                  A: "錯誤：清淤與醫療是彌補環境災害的防衛性支出，綠色 GDP 須扣除環境損害成本，故會低於傳統 GDP。",
                  B: "正確：準確指出傳統 GDP 虛增問題與綠色 GDP 扣除資源折耗及污染損害之意義。",
                  C: "錯誤：自然資源與生態服務具高度經濟價值，綠色 GDP 正是為了將其折耗納入核算。",
                  D: "錯誤：人均 GDP 未反映環境惡化、所得分配與健康壽命，不能直接等同國民幸福感。"
                }
              }
            },
            {
              id: "civics-c2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 1970 年代兩次石油危機與近年地緣政治衝突引發能源、穀物及航運成本暴漲，使多國同時面臨物價飆升與失業率攀升的「停滯性通貨膨脹」。在總體經濟圖形中，此現象的成因最主要是下列何者？",
              options: [
                { label: "A", text: "民間消費信心爆棚使總需求曲線大幅右移" },
                { label: "B", text: "央行過度降息使總供給曲線大幅右移" },
                { label: "C", text: "科技創新突破大幅降低企業生產成本" },
                { label: "D", text: "原物料與能源成本劇增造成負面供給衝擊，使短期總供給曲線向左上方移動" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "總需求右移會帶來「高通膨、低失業」；唯有負面供給衝擊（能源、原料成本大漲）使短期總供給曲線（SRAS）向左上方移動，才會同時造成物價水準上漲（通膨）與實質產出萎縮（失業攀升）。",
                  "在菲利浦曲線上，這也表現為短期菲利浦曲線向右上方外移。"
                ],
                conceptBasis: "成本推動型通膨、負面供給衝擊與停滯性通貨膨脹成因。",
                optionAnalysis: {
                  A: "錯誤：總需求右移會使產出增加、失業率下降，屬需求拉動型通膨而非停滯性通膨。",
                  B: "錯誤：降息主要影響總需求面，且總供給右移會使物價下跌、產出增加。",
                  C: "錯誤：科技進步降低成本會使總供給右移，帶來低通膨與高成長。",
                  D: "正確：能源與原料價格暴漲屬負面供給衝擊，使總供給左移並同時引發高通膨與高失業。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           二下 Ch6 (c2-2-u3)：貨幣銀行、財政政策與國際貿易匯率
           ================================================================== */
        {
          id: "c2-2-u3",
          gradeId: "c2",
          gradeLabel: "高二",
          semesterId: "c2-2",
          semesterLabel: "二下",
          bookLabel: "必修公民",
          track: "必修",
          code: "Ch6",
          title: "貨幣銀行、財政政策與國際貿易匯率",
          subtitle: "央行三大貨幣工具、擴張／緊縮財政政策、匯率升貶與 WTO 區域整合",
          examTags: ["央行三大貨幣政策", "財政政策與乘數", "匯率升貶與進出口", "關稅與 WTO／區域整合"],
          summary: "掌握中央銀行重貼現率、存款準備率與公開市場操作對貨幣供給的影響，區分財政與貨幣政策搭配，並分析匯率升貶對進出口商的影響與 WTO、區域經濟整合運作原則。",
          lessons: {
            basic: {
              focus: "認識中央銀行三大貨幣政策工具與存款貨幣創造乘數，並掌握政府財政政策（租稅與支出）調控方向。",
              keyPoints: [
                {
                  heading: "中央銀行三大貨幣政策工具與貨幣乘數",
                  content: "中央銀行（銀行中的銀行）負責發行通貨與調節市場貨幣供給量，三大傳統工具為：(1) 公開市場操作（最常用：買進公債釋出資金＝寬鬆；賣出公債收回資金＝緊縮）；(2) 重貼現率（商業銀行向央行融資的利率：降息＝寬鬆、升息＝緊縮）；(3) 法定存款準備率 r（調降準備率可放大銀行放款與存款貨幣乘數 1/r，增加貨幣供給；調升則緊縮）。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>簡單貨幣乘數</mtext><mo>=</mo><mfrac><mn>1</mn><mi>r</mi></mfrac><mspace width="0.8em"/><mo>⇒</mo><mspace width="0.4em"/><mtext>最大創造總存款</mtext><mo>=</mo><mtext>原始超額存款</mtext><mo>×</mo><mfrac><mn>1</mn><mi>r</mi></mfrac></mrow></math>',
                  svgCaption: "央行三大貨幣政策工具：寬鬆（救衰退）vs 緊縮（抗通膨）",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="央行三大貨幣政策工具比較">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">中央銀行三大貨幣政策工具對照表</text>' +
                    '<rect x="20" y="48" width="212" height="142" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="126" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115e59">寬鬆貨幣政策（救景氣衰退）</text>' +
                    '<rect x="248" y="48" width="212" height="142" rx="8" fill="#fff1f2" stroke="#f43f5e"/>' +
                    '<text x="354" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9f1239">緊縮貨幣政策（壓抑高通膨）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="96" text-anchor="middle" font-size="10.5" fill="#334155">1. 公開市場「買進」公債</text>' +
                    '<text x="126" y="118" text-anchor="middle" font-size="10.5" fill="#334155">2. 調「降」重貼現率（降息）</text>' +
                    '<text x="126" y="140" text-anchor="middle" font-size="10.5" fill="#334155">3. 調「降」法定存款準備率</text>' +
                    '<text x="126" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">→ 貨幣供給 ↑・利率 ↓・投資消費 ↑</text>' +
                    '<text x="354" y="96" text-anchor="middle" font-size="10.5" fill="#334155">1. 公開市場「賣出」公債</text>' +
                    '<text x="354" y="118" text-anchor="middle" font-size="10.5" fill="#334155">2. 調「升」重貼現率（升息）</text>' +
                    '<text x="354" y="140" text-anchor="middle" font-size="10.5" fill="#334155">3. 調「升」法定存款準備率</text>' +
                    '<text x="354" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">→ 貨幣供給 ↓・利率 ↑・降溫物價</text>' +
                    '</g>' +
                    '<rect x="20" y="204" width="440" height="38" rx="6" fill="#eff6ff" stroke="#93c5fd"/>' +
                    '<text x="240" y="227" text-anchor="middle" font-size="11" fill="#1e3a8a">速記口訣：買債放錢、賣債收錢；降準降息救衰退，升準升息打通膨</text>' +
                    '</svg>'
                },
                {
                  heading: "擴張性與緊縮性財政政策（政府預算調控）",
                  content: "「財政政策」由行政部門（行政院／財政部）透過調整政府支出（G）與租稅（T）來穩定景氣。景氣低迷時採「擴張性財政政策」：擴大公共建設支出或減稅（常伴隨財政赤字與發行公債）；景氣過熱、通膨高漲時採「緊縮性財政政策」：縮減政府支出或增稅（形成財政盈餘）。此外，累進所得稅與失業給付在景氣波動時無須重新修法即能自動反向緩衝，稱為「內建穩定機能」。",
                  formula: "擴張財政（救衰退）：政府支出 G ↑ 或 減稅 T ↓｜緊縮財政（抗過熱）：G ↓ 或 增稅 T ↑",
                  svgCaption: "財政政策與貨幣政策主管機關及工具對照",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="財政政策與貨幣政策雙引擎對照">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">總體經濟調控雙引擎：財政政策 vs 貨幣政策</text>' +
                    '<rect x="20" y="48" width="212" height="136" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">財政政策（政府部門）</text>' +
                    '<rect x="248" y="48" width="212" height="136" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="354" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">貨幣政策（中央銀行）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="96" text-anchor="middle" font-size="10.5" fill="#334155">機關：行政院提出、立院審查</text>' +
                    '<text x="126" y="118" text-anchor="middle" font-size="10.5" fill="#1d4ed8">工具：公共支出 G、租稅 T</text>' +
                    '<text x="126" y="140" text-anchor="middle" font-size="10" fill="#475569">特點：直接影響總需求與建設</text>' +
                    '<text x="126" y="162" text-anchor="middle" font-size="10" fill="#be123c">限制：預算審議耗時、易生赤字</text>' +
                    '<text x="354" y="96" text-anchor="middle" font-size="10.5" fill="#334155">機關：中央銀行獨立決策</text>' +
                    '<text x="354" y="118" text-anchor="middle" font-size="10.5" fill="#b45309">工具：利率、準備率、公債買賣</text>' +
                    '<text x="354" y="140" text-anchor="middle" font-size="10" fill="#475569">特點：決策迅速、具高度彈性</text>' +
                    '<text x="354" y="162" text-anchor="middle" font-size="10" fill="#be123c">限制：利率近零時易陷流動性陷阱</text>' +
                    '</g>' +
                    '<rect x="20" y="198" width="440" height="44" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="217" text-anchor="middle" font-size="11" font-weight="700" fill="#115e59">內建穩定機能（Automatic Stabilizers）</text>' +
                    '<text x="240" y="234" text-anchor="middle" font-size="10" fill="#334155">衰退時稅收自動減少、失業給付自動增加，無須修法即可減緩景氣跌幅</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "若台灣景氣過熱、CPI 通膨率連續數月突破 3%，中央銀行應如何運用「公開市場操作」與「重貼現率」？",
                answer: "央行應採緊縮貨幣政策：在公開市場「賣出公債」（或發行定存單）收回市場游資，並「調升重貼現率（升息）」以壓抑過熱的消費與投資需求。"
              }
            },
            standard: {
              focus: "精準判讀外匯匯率升貶對進出口與觀光之影響，並掌握關稅貿易壁壘、WTO 兩大原則與區域經濟整合。",
              keyPoints: [
                {
                  heading: "匯率升貶判讀與對進出口、出國旅遊之影響",
                  content: "匯率指兩國貨幣之兌換比率。若 1 美元兌新台幣由 30 元變為 33 元，代表需花更多台幣才換得 1 美元，即「新台幣貶值、美元升值」。新台幣「貶值」使台灣商品以外幣計價變便宜（或同筆美元貨款換回更多台幣），因此「有利出口商、有利外國旅客來台」，但「不利進口商（進口石油原料變貴易推升輸入型通膨）與國人出國旅遊」；新台幣「升值」則效果完全相反。",
                  formula: "1 USD = 30 → 33 TWD（台幣貶值）：有利出口、不利進口｜1 USD = 33 → 30 TWD（台幣升值）：有利進口、不利出口",
                  svgCaption: "新台幣升值與貶值對各類經濟角色之雙向影響",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="匯率升貶對進出口影響">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">新台幣升值 vs 貶值對進出口與觀光之影響</text>' +
                    '<rect x="20" y="48" width="212" height="146" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">新台幣升值（1 USD: 32 → 29）</text>' +
                    '<rect x="248" y="48" width="212" height="146" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">新台幣貶值（1 USD: 29 → 32）</text>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="94" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">有利：進口商、出國留學旅遊</text>' +
                    '<text x="126" y="114" text-anchor="middle" font-size="10" fill="#334155">進口原料油價變便宜、壓低通膨</text>' +
                    '<text x="126" y="138" text-anchor="middle" font-size="10.5" fill="#be123c" font-weight="700">不利：出口廠商（匯損壓力）</text>' +
                    '<text x="126" y="158" text-anchor="middle" font-size="10" fill="#334155">美元營收換回之新台幣縮水</text>' +
                    '<text x="126" y="180" text-anchor="middle" font-size="10" fill="#1d4ed8">成因：外資大舉匯入、貿易出超</text>' +
                    '<text x="354" y="94" text-anchor="middle" font-size="10.5" fill="#0f766e" font-weight="700">有利：出口廠商、外客來台觀光</text>' +
                    '<text x="354" y="114" text-anchor="middle" font-size="10" fill="#334155">台灣貨美元報價更具競爭力</text>' +
                    '<text x="354" y="138" text-anchor="middle" font-size="10.5" fill="#be123c" font-weight="700">不利：進口商、出國旅遊代購</text>' +
                    '<text x="354" y="158" text-anchor="middle" font-size="10" fill="#334155">易推升「輸入型通貨膨脹」</text>' +
                    '<text x="354" y="180" text-anchor="middle" font-size="10" fill="#b45309">成因：外資匯出、美國大幅升息</text>' +
                    '</g>' +
                    '<rect x="20" y="206" width="440" height="36" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>' +
                    '<text x="240" y="228" text-anchor="middle" font-size="10.5" fill="#1e293b">避險提醒：浮動匯率下，外銷企業常利用遠期外匯契約鎖定匯率以降低匯兌風險</text>' +
                    '</svg>'
                },
                {
                  heading: "關稅貿易壁壘、WTO 兩大原則與區域經濟整合",
                  content: "各國雖透過自由貿易享比較利益，但常為保護本國幼稚產業或國安而設「關稅」（進口稅）與「非關稅壁壘」（進口配額、檢疫標準、補貼）。世界貿易組織（WTO）推動多邊自由貿易，其基石為「不歧視原則」，包含：(1) 最惠國待遇（MFN：給予任一會員國的關稅優惠須一體適用於所有會員）；(2) 國民待遇（NT：進口商品完稅進入國內後，不得在國內稅或法規上歧視對待）。另各國亦簽署區域經濟整合協定（如歐盟 EU、CPTPP、RCEP），對內降稅但對非會員維持壁壘。",
                  formula: "WTO 不歧視原則 ＝ 最惠國待遇（對外一視同仁） ＋ 國民待遇（進口後與國貨同等待遇）",
                  svgCaption: "WTO 兩大原則與區域經濟整合深化階梯",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="WTO原則與區域經濟整合階梯">' +
                    '<defs><marker id="civics-c2-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">WTO 兩大核心原則與區域經濟整合程度階梯</text>' +
                    '<rect x="20" y="42" width="212" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="126" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">最惠國待遇（MFN）</text>' +
                    '<rect x="248" y="42" width="212" height="72" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="354" y="62" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115e59">國民待遇（NT）</text>' +
                    '<rect x="20" y="132" width="102" height="96" rx="7" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="71" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1. 自由貿易區</text>' +
                    '<rect x="132" y="132" width="102" height="96" rx="7" fill="#fef3c7" stroke="#d97706"/>' +
                    '<text x="183" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. 關稅同盟</text>' +
                    '<rect x="244" y="132" width="102" height="96" rx="7" fill="#ede9fe" stroke="#8b5cf6"/>' +
                    '<text x="295" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">3. 共同市場</text>' +
                    '<rect x="356" y="132" width="104" height="96" rx="7" fill="#dbeafe" stroke="#2563eb"/>' +
                    '<text x="408" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">4. 經濟同盟</text>' +
                    '<line x1="122" y1="180" x2="130" y2="180" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#civics-c2-2-u3-s2-arr)"/>' +
                    '<line x1="234" y1="180" x2="242" y2="180" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#civics-c2-2-u3-s2-arr)"/>' +
                    '<line x1="346" y1="180" x2="354" y2="180" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#civics-c2-2-u3-s2-arr)"/>' +
                    '<g class="svg-anno">' +
                    '<text x="126" y="84" text-anchor="middle" font-size="10" fill="#334155">給甲國低關稅優惠，須同等給予所有會員</text>' +
                    '<text x="126" y="102" text-anchor="middle" font-size="9.5" fill="#1d4ed8">（區域貿易協定為合法例外）</text>' +
                    '<text x="354" y="84" text-anchor="middle" font-size="10" fill="#334155">外貨繳稅入境後，國內稅與規範同國貨</text>' +
                    '<text x="354" y="102" text-anchor="middle" font-size="9.5" fill="#0f766e">（禁止入境後差別加稅歧視）</text>' +
                    '<text x="71" y="176" text-anchor="middle" font-size="9.5" fill="#334155">對內免關稅</text>' +
                    '<text x="71" y="196" text-anchor="middle" font-size="9.5" fill="#334155">對外各自訂稅</text>' +
                    '<text x="71" y="216" text-anchor="middle" font-size="9.5" fill="#b45309">例：USMCA/RCEP</text>' +
                    '<text x="183" y="176" text-anchor="middle" font-size="9.5" fill="#334155">對內免關稅</text>' +
                    '<text x="183" y="196" text-anchor="middle" font-size="9.5" fill="#334155">對外統一關稅</text>' +
                    '<text x="183" y="216" text-anchor="middle" font-size="9.5" fill="#b45309">例：南方共市</text>' +
                    '<text x="295" y="176" text-anchor="middle" font-size="9.5" fill="#334155">統一關稅＋</text>' +
                    '<text x="295" y="196" text-anchor="middle" font-size="9.5" fill="#334155">人力資本自由</text>' +
                    '<text x="295" y="216" text-anchor="middle" font-size="9.5" fill="#6d28d9">單一內部市場</text>' +
                    '<text x="408" y="176" text-anchor="middle" font-size="9.5" fill="#334155">統一貨幣政策</text>' +
                    '<text x="408" y="196" text-anchor="middle" font-size="9.5" fill="#334155">協調財政規範</text>' +
                    '<text x="408" y="216" text-anchor="middle" font-size="9.5" fill="#1d4ed8">例：歐盟歐元區</text>' +
                    '</g>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "某國對進口自乙國的電動車僅課 5% 關稅，但未與乙國簽署區域貿易協定，卻對同為 WTO 會員的丙國同款電動車課徵 25% 關稅。這違反 WTO 的哪一項原則？",
                answer: "違反「最惠國待遇原則（MFN）」。除非屬於合法的區域貿易協定（如 FTA、關稅同盟）例外，否則給予任一會員國的關稅優惠應一體適用於其他所有 WTO 會員國。"
              }
            },
            advanced: {
              focus: "解析擴張性財政政策的「排擠效應」、進口關稅之福利淨損（無謂損失）以及歐盟碳邊境調整機制（CBAM）等新型綠色貿易規範。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 財政政策排擠效應與進口關稅無謂損失",
                  content: "政府大幅舉債實施擴張性財政政策時，債券發行增加會推升市場利率，導致民間企業借貸成本上升而縮減投資，削弱原本的政策刺激效果，此稱為「排擠效應（Crowding-out Effect）」。在國際貿易方面，對進口品課徵關稅雖可提高國內價格、增加政府關稅收入與國內廠商生產者剩餘，但消費者剩餘的減損大於前兩者之和，淨結果對整體社會仍會造成生產效率損失與消費扭曲兩塊「無謂損失（DWL）」。",
                  formula: "關稅福利變動：ΔCS（大減） ＋ ΔPS（增） ＋ 關稅收入（增） ＝ 社會總剩餘淨減（兩個 DWL 三角形）",
                  svgCaption: "進口關稅造成之國內價格上升與兩塊無謂損失",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="進口關稅福利效果與無謂損失">' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">進口關稅對國內市場與社會福利之影響</text>' +
                    '<line x1="58" y1="216" x2="274" y2="216" stroke="#334155" stroke-width="2"/>' +
                    '<line x1="58" y1="216" x2="58" y2="46" stroke="#334155" stroke-width="2"/>' +
                    '<polygon points="104,174 134,142 134,174" fill="#fecdd3"/>' +
                    '<polygon points="200,142 230,174 200,174" fill="#fecdd3"/>' +
                    '<rect x="134" y="142" width="66" height="32" fill="#fde68a" fill-opacity="0.85"/>' +
                    '<line x1="62" y1="60" x2="260" y2="196" stroke="#1d4ed8" stroke-width="2.5"/>' +
                    '<line x1="62" y1="204" x2="254" y2="66" stroke="#0f766e" stroke-width="2.5"/>' +
                    '<line x1="58" y1="174" x2="258" y2="174" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>' +
                    '<line x1="58" y1="142" x2="258" y2="142" stroke="#be123c" stroke-width="2"/>' +
                    '<text x="50" y="178" text-anchor="end" font-size="10" fill="#475569">Pw</text>' +
                    '<text x="50" y="146" text-anchor="end" font-size="10" font-weight="700" fill="#be123c">Pw+t</text>' +
                    '<text x="260" y="200" font-size="10.5" font-weight="700" fill="#1d4ed8">D</text>' +
                    '<text x="256" y="64" font-size="10.5" font-weight="700" fill="#0f766e">S</text>' +
                    '<text x="167" y="234" text-anchor="middle" font-size="10" fill="#334155">課稅後進口量縮減</text>' +
                    '<g class="svg-anno">' +
                    '<text x="167" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">關稅收入</text>' +
                    '<text x="122" y="169" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9f1239">DWL</text>' +
                    '<text x="212" y="169" text-anchor="middle" font-size="8.5" font-weight="700" fill="#9f1239">DWL</text>' +
                    '<rect x="294" y="50" width="166" height="168" rx="8" fill="#ffffff" stroke="#94a3b8"/>' +
                    '<text x="377" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">關稅福利帳本</text>' +
                    '<text x="304" y="96" font-size="10.5" fill="#0f766e">• 國內廠商 PS 增加</text>' +
                    '<text x="304" y="116" font-size="10.5" fill="#b45309">• 政府關稅收入增加</text>' +
                    '<text x="304" y="136" font-size="10.5" fill="#be123c">• 國內消費者 CS 大減</text>' +
                    '<text x="304" y="162" font-size="10.5" font-weight="700" fill="#9f1239">淨效果：社會總剩餘減少</text>' +
                    '<text x="304" y="182" font-size="10" fill="#475569">（兩塊紅色 DWL 淨損）</text>' +
                    '<text x="304" y="204" font-size="10" fill="#1e3a8a">配額則無政府關稅收入</text>' +
                    '</g>' +
                    '</svg>'
                },
                {
                  heading: "[超綱延伸] 綠色貿易新規範：歐盟 CBAM 與供應鏈減碳",
                  content: "隨著全球邁向淨零排放，傳統關稅之外出現新型「綠色貿易規範」，最具代表性為歐盟「碳邊境調整機制（CBAM）」。CBAM 要求進口至歐盟的高碳排產品（鋼鐵、鋁、水泥、化肥、電力、氫氣）須申報產品碳含量並購買憑證以補齊與歐盟碳價之差額，藉此防止企業外移至環保寬鬆國家的「碳洩漏（Carbon Leakage）」。台灣開徵國內碳費並建立碳盤查制度，正是為了接軌國際綠色供應鏈、避免出口遭課徵高額碳關稅。",
                  formula: "歐盟 CBAM 憑證成本 ＝ 產品碳含量 ×（歐盟 ETS 碳價 － 出口國已繳納之有效碳價）",
                  svgCaption: "歐盟 CBAM 碳邊境調整機制與台灣碳費抵減邏輯",
                  svgDiagram: '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐盟CBAM與台灣碳費接軌">' +
                    '<defs><marker id="civics-c2-2-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs>' +
                    '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1"/>' +
                    '<text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">歐盟 CBAM 碳邊境調整與台灣碳費接軌機制</text>' +
                    '<rect x="20" y="50" width="132" height="100" rx="8" fill="#eff6ff" stroke="#3b82f6"/>' +
                    '<text x="86" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">台灣出口製造商</text>' +
                    '<rect x="174" y="50" width="132" height="100" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>' +
                    '<text x="240" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115e59">國內碳費與減碳</text>' +
                    '<rect x="328" y="50" width="132" height="100" rx="8" fill="#fffbeb" stroke="#f59e0b"/>' +
                    '<text x="394" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">歐盟邊境 CBAM</text>' +
                    '<line x1="152" y1="100" x2="171" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#civics-c2-2-u3-a2-arr)"/>' +
                    '<line x1="306" y1="100" x2="325" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#civics-c2-2-u3-a2-arr)"/>' +
                    '<g class="svg-anno">' +
                    '<text x="86" y="96" text-anchor="middle" font-size="10" fill="#334155">鋼鐵、鋁製品等</text>' +
                    '<text x="86" y="116" text-anchor="middle" font-size="10" fill="#334155">須完成碳足跡盤查</text>' +
                    '<text x="86" y="136" text-anchor="middle" font-size="9.5" fill="#1d4ed8">導入綠電降碳排</text>' +
                    '<text x="240" y="96" text-anchor="middle" font-size="10" fill="#334155">於國內繳納碳費</text>' +
                    '<text x="240" y="116" text-anchor="middle" font-size="10" fill="#0f766e">可折抵歐盟差額</text>' +
                    '<text x="240" y="136" text-anchor="middle" font-size="9.5" fill="#115e59">碳費留在國內減碳</text>' +
                    '<text x="394" y="96" text-anchor="middle" font-size="10" fill="#334155">僅補繳碳價差額</text>' +
                    '<text x="394" y="116" text-anchor="middle" font-size="10" fill="#b45309">防堵「碳洩漏」</text>' +
                    '<text x="394" y="136" text-anchor="middle" font-size="9.5" fill="#92400e">2026 年正式收費</text>' +
                    '</g>' +
                    '<rect x="20" y="168" width="440" height="72" rx="8" fill="#f1f5f9" stroke="#94a3b8"/>' +
                    '<text x="240" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">戰略意義：碳定價已成為全球貿易新門檻</text>' +
                    '<text x="240" y="212" text-anchor="middle" font-size="10" fill="#334155">國內若不建立碳費機制，出口商繳給歐盟的碳關稅將直接外流他國國庫，無法回饋台灣淨零轉型</text>' +
                    '</svg>'
                }
              ],
              quickCheck: {
                question: "為何台灣出口商面對歐盟 CBAM 制度時，在國內開徵碳費反而有助於把稅收留在國內？",
                answer: "依 CBAM 規則，出口國若已對產品徵收有效碳價，進口至歐盟時可扣除該部分僅補繳差額；若國內零碳價，歐盟將全額收取 CBAM 憑證費，資金直接流向歐盟而非留在台灣支持綠色轉型。"
              }
            }
          },
          confusions: [
            {
              title: "財政政策 vs 貨幣政策（救衰退與抗通膨組合）",
              compareTable: {
                headers: ["經濟情境", "財政政策（行政院／財政部）", "貨幣政策（中央銀行）"],
                rows: [
                  ["景氣衰退、失業攀升（藍燈）", "擴張性：增加政府支出 G、減稅 T", "寬鬆性：公開市場買債、降重貼現率、降準備率"],
                  ["景氣過熱、通膨飆升（紅燈）", "緊縮性：減少政府支出 G、增稅 T", "緊縮性：公開市場賣債、升重貼現率、升準備率"]
                ]
              },
              trapAlert: "最常見錯誤是把「中央銀行升息」誤認為財政政策，或把「政府減稅／發放消費券」誤認為貨幣政策！凡涉及利率、存款準備率與公債買賣屬貨幣政策；涉及稅收與政府預算支出屬財政政策。"
            },
            {
              title: "WTO「最惠國待遇」vs「國民待遇」",
              compareTable: {
                headers: ["原則名稱", "適用對象與比較基準", "核心禁止行為"],
                rows: [
                  ["最惠國待遇（MFN）", "不同 WTO 會員國「之間」", "禁止對甲國給低關稅、卻對乙國課高關稅（區域貿易協定除外）"],
                  ["國民待遇（NT）", "進口商品入境後與「本國國產商品」之間", "禁止外國商品繳完關稅入境後，再對其課徵高於國貨的國內貨物稅或歧視法規"]
                ]
              },
              trapAlert: "口訣：「國對國比關稅看最惠國待遇；貨進門比國貨看國民待遇」。"
            }
          ],
          questions: [
            {
              id: "civics-c2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "當某國經濟陷入嚴重衰退、企業投資意願低落且循環性失業攀升時，中央銀行若欲採取「寬鬆性貨幣政策」刺激景氣，下列哪一項操作方向正確？",
              options: [
                { label: "A", text: "在公開市場大量賣出政府公債，收回民間資金" },
                { label: "B", text: "在公開市場買進政府公債，並調降重貼現率與法定存款準備率" },
                { label: "C", text: "由中央銀行直接通過法案調降綜合所得稅率並興建高速鐵路" },
                { label: "D", text: "大幅調升法定存款準備率與重貼現率，緊縮銀行放款規模" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "寬鬆貨幣政策的目標是增加市場貨幣供給、壓低利率以鼓勵企業借貸投資與民間消費。",
                  "央行應採取：公開市場「買進」公債（釋出資金）、調「降」重貼現率、調「降」法定存款準備率。"
                ],
                conceptBasis: "中央銀行三大貨幣政策工具（公開市場操作、重貼現率、法定存款準備率）操作方向。",
                optionAnalysis: {
                  A: "錯誤：公開市場賣出公債會收回市場資金，屬於緊縮性貨幣政策。",
                  B: "正確：買進公債、降息與降準皆能擴大貨幣供給、刺激總需求。",
                  C: "錯誤：減稅與興建高鐵屬於行政與立法部門的「財政政策」，非央行職權。",
                  D: "錯誤：升準與升息屬於抑制通膨的緊縮性貨幣政策。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "若美元兌新台幣匯率由今年初的「1 美元兌 30 元新台幣」變動為年底的「1 美元兌 33 元新台幣」。在商品美元售價不變下，下列哪一類對象最可能因此次匯率變動而受惠？",
              options: [
                { label: "A", text: "向美國採購大量黃豆與石油原料的台灣進口商" },
                { label: "B", text: "計畫於寒假前往美國旅遊與購物的台灣觀光客" },
                { label: "C", text: "需定期匯款美元學費給美國大學的台灣留學生家庭" },
                { label: "D", text: "以美元報價接單、將商品外銷至美國市場的台灣工具機出口商" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "1 美元可換得的新台幣由 30 元增至 33 元，表示「美元升值、新台幣貶值」。",
                  "新台幣貶值時，台灣出口商每賺進 1 美元外銷貨款，可換回更多新台幣（由 30 元增至 33 元），獲利提升且具報價優勢。"
                ],
                conceptBasis: "匯率升貶判讀及對進出口商與留學旅遊之影響。",
                optionAnalysis: {
                  A: "錯誤：新台幣貶值使進口商須花更多新台幣購買美元原料，進口成本大增。",
                  B: "錯誤：台灣觀光客換匯成本提高，出國旅遊變貴。",
                  C: "錯誤：留學生家庭須支付更多新台幣才能湊足相同美元學費。",
                  D: "正確：新台幣貶值有利於以美元收款的台灣出口商增加新台幣營收。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "計算應用",
              stem: "假設銀行體系沒有超額準備、民眾不持有現金，且中央銀行規定法定存款準備率 r = 20%。若甲銀行新吸收一筆 1,000 萬元的原始現金存款，經過整個商業銀行體系反覆放款與轉存後，最多可創造出多少「總存款貨幣」（含原始存款）？其中「新增引申存款」為多少？",
              options: [
                { label: "A", text: "總存款 5,000 萬元；新增引申存款 4,000 萬元" },
                { label: "B", text: "總存款 4,000 萬元；新增引申存款 3,000 萬元" },
                { label: "C", text: "總存款 2,000 萬元；新增引申存款 1,000 萬元" },
                { label: "D", text: "總存款 5,000 萬元；新增引申存款 5,000 萬元" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "計算簡單貨幣乘數 ＝ 1 ÷ r ＝ 1 ÷ 0.2 ＝ 5。",
                  "總存款貨幣 ＝ 原始存款 × (1 ÷ r) ＝ 1,000 萬元 × 5 ＝ 5,000 萬元。",
                  "新增引申存款 ＝ 總存款 − 原始存款 ＝ 5,000 − 1,000 ＝ 4,000 萬元。"
                ],
                conceptBasis: "商業銀行存款貨幣創造與簡單貨幣乘數（1/r）計算。",
                optionAnalysis: {
                  A: "正確：乘數為 5，總存款 5,000 萬元，扣除原始 1,000 萬元後新增引申存款為 4,000 萬元。",
                  B: "錯誤：誤將乘數當成 4。",
                  C: "錯誤：誤將準備率 20% 當成 50%。",
                  D: "錯誤：新增引申存款須扣除原本的 1,000 萬元原始存款，非 5,000 萬元。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養仿作",
              stem: "甲國與乙國皆為世界貿易組織（WTO）會員。乙國進口的氣泡水依法繳納 10% 關稅進入甲國市場後，甲國政府卻另行頒布命令，規定所有「進口氣泡水」在國內通路販售時須加徵 15% 特別環保稅，而甲國本土品牌氣泡水則完全免徵該特別稅。甲國此舉最直接違反 WTO 的哪一項原則？",
              options: [
                { label: "A", text: "最惠國待遇原則" },
                { label: "B", text: "完全浮動匯率原則" },
                { label: "C", text: "國民待遇原則" },
                { label: "D", text: "比較利益保護原則" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "題幹重點在於「進口商品已完稅入境後，國內稅賦卻對進口品與本國國產品採取歧視性差別課稅」。",
                  "WTO 規定外國商品進入國內市場後，應享有不低於本國同類產品的稅賦與法規待遇，即為「國民待遇原則（NT）」。"
                ],
                conceptBasis: "WTO 不歧視原則中之「國民待遇原則」辨析。",
                optionAnalysis: {
                  A: "錯誤：最惠國待遇規範的是「對不同會員國間」的邊境關稅不得差別對待，本題是比較進口品與本國品。",
                  B: "錯誤：WTO 不強制規範會員國之匯率制度。",
                  C: "正確：外貨完稅入境後課以高於國貨之國內特別稅，直接違反國民待遇原則。",
                  D: "錯誤：WTO 並無所謂比較利益保護原則。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "國際經貿整合",
              stem: "關於區域經濟整合由淺至深的四種層級，下列配對與特徵敘述何者正確？",
              options: [
                { label: "A", text: "自由貿易區（FTA）不僅對內免關稅，更要求會員國對外採取完全統一的共同關稅" },
                { label: "B", text: "歐盟（EU）歐元區成員國不僅對內免關稅、對外統一關稅且允許勞動力與資本自由流動，更使用共同貨幣歐元，屬於「經濟同盟」" },
                { label: "C", text: "關稅同盟的整合深度高於共同市場與經濟同盟" },
                { label: "D", text: "區域貿易協定（如 CPTPP、RCEP）因給予會員國低關稅，依 WTO 規定一律屬於違法協定" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "區域經濟整合由淺至深依序為：自由貿易區（僅對內降稅，對外各自訂稅）→ 關稅同盟（加對外統一關稅）→ 共同市場（加人力資本自由移動）→ 經濟同盟（加統一貨幣與協調財政政策）。",
                  "歐元區國家使用共同貨幣歐元並協調總體經濟政策，即為高度整合的經濟同盟。"
                ],
                conceptBasis: "區域經濟整合四層級（FTA、關稅同盟、共同市場、經濟同盟）比較。",
                optionAnalysis: {
                  A: "錯誤：對外採取統一關稅始於「關稅同盟」，自由貿易區各會員對外仍保有獨立關稅。",
                  B: "正確：歐元區完整具備共同市場與統一貨幣政策特徵，屬於經濟同盟。",
                  C: "錯誤：整合深度順序為 自由貿易區 ＜ 關稅同盟 ＜ 共同市場 ＜ 經濟同盟。",
                  D: "錯誤：WTO 條文（GATT 第 24 條）明文允許符合要件的區域貿易協定作為最惠國待遇之合法例外。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "觀念辨析",
              stem: "關於政府財政政策與「內建穩定機能」，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "景氣衰退時政府擴大軌道與能源公共建設支出，屬於擴張性財政政策" },
                { label: "B", text: "累進所得稅制在景氣過熱、國民所得大增時會自動適用較高稅率吸收消費力，具降溫效果" },
                { label: "C", text: "失業給付在景氣低迷時自動增加發放，有助維持失業家庭基本消費，屬於內建穩定機能" },
                { label: "D", text: "政府為了抑制嚴重通貨膨脹，應大幅調降所得稅率並舉債普發現金給全體國民" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須找出敘述錯誤之選項。",
                  "抑制嚴重通貨膨脹應採「緊縮性財政政策」（增稅或縮減政府支出）以替總需求降溫；減稅與普發現金屬擴張性財政政策，只會火上加油推升通膨。"
                ],
                conceptBasis: "擴張／緊縮財政政策適用時機與內建穩定機能。",
                optionAnalysis: {
                  A: "不選（敘述正確）：擴大公共建設支出（G↑）可拉動總需求，屬擴張性財政政策。",
                  B: "不選（敘述正確）：累進稅制在所得上升時邊際稅率自動提高，能自動抑制景氣過熱。",
                  C: "不選（敘述正確）：失業給付無須修法即可隨失業人數自動增減，屬內建穩定機能。",
                  D: "正確（本敘述錯誤）：減稅與普發現金屬擴張性措施，會進一步擴大總需求並惡化通貨膨脹。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 某國政府為刺激景氣而大幅舉債發行公債、擴大公共支出，但同時中央銀行並未配合增發貨幣。結果債券市場資金吃緊導致市場實質利率明顯走升，反而使民間企業縮減原本計畫的廠房投資。經濟學將此現象稱為何者？",
              options: [
                { label: "A", text: "財政政策的排擠效應（Crowding-out Effect）" },
                { label: "B", text: "貨幣政策的流動性陷阱" },
                { label: "C", text: "比較利益的貿易創造效應" },
                { label: "D", text: "自動穩定機能的乘數放大效應" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "政府大幅舉債融資使可貸資金需求增加，在貨幣供給不變下推升市場利率。",
                  "利率上升提高民間投資與房貸成本，導致民間投資（I）被政府支出（G）排擠而縮減，即為「排擠效應」。"
                ],
                conceptBasis: "擴張性財政政策舉債融資引發利率上升與排擠效應。",
                optionAnalysis: {
                  A: "正確：政府舉債推升利率並抑制民間投資，精準對應排擠效應定義。",
                  B: "錯誤：流動性陷阱指利率已降至極低水準、民眾寧願持有現金使貨幣政策失效的狀態。",
                  C: "錯誤：貿易創造效應與區域經濟整合降稅有關，與政府舉債無關。",
                  D: "錯誤：排擠效應會「削弱」而非放大財政支出乘數。"
                }
              }
            },
            {
              id: "civics-c2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科測驗進階",
              stem: "[超綱延伸] 歐盟推出「碳邊境調整機制（CBAM）」，要求輸歐鋼鐵、鋁等高排碳產品依其碳含量購買憑證，但可扣抵在出口國已繳納之有效碳價。下列關於 CBAM 制度意涵與對台灣影響的評估，何者最準確？",
              options: [
                { label: "A", text: "CBAM 旨在鼓勵歐洲高污染鋼鐵廠全面外移至完全不收碳費的國家生產" },
                { label: "B", text: "台灣若維持零碳費政策，國內出口商即可完全免繳歐盟 CBAM 任何費用" },
                { label: "C", text: "CBAM 旨在防止「碳洩漏」並拉平歐盟內外碳成本；台灣開徵國內碳費可使部分碳成本留在國內投入減碳，並倒逼供應鏈低碳轉型" },
                { label: "D", text: "CBAM 僅針對農產品與紡織成衣課徵，對台灣鋼鐵、螺絲扣件及鋁製品產業毫無影響" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "歐盟實施 CBAM 的核心目的是防止歐盟境內高碳排企業外移至無碳定價國家規避環保成本（碳洩漏），並確保進口產品承擔與歐盟碳交易體系（EU ETS）相當的碳價。",
                  "台灣為出口導向經濟體，開徵國內碳費並建立碳盤查制度，不僅可依 CBAM 規則折抵差額把資金留在國內，也促使鋼鐵、扣件等輸歐產業加速減碳。"
                ],
                conceptBasis: "歐盟 CBAM（碳邊境調整機制）、碳洩漏與台灣碳費接軌策略。",
                optionAnalysis: {
                  A: "錯誤：CBAM 正是為了「防止」企業外移造成碳洩漏，與題意相反。",
                  B: "錯誤：若台灣零碳費，出口商反須向歐盟全額繳納 CBAM 憑證費用。",
                  C: "正確：完整說明防範碳洩漏目的、國內碳費抵減效果與產業低碳轉型壓力。",
                  D: "錯誤：CBAM 首批涵蓋即為鋼鐵、鋁、水泥、化肥、電力與氫氣，台灣鋼鐵與螺絲扣件業首當其衝。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
