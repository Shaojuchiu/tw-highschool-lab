/* 國中生物七年級（七上＋七下・細胞、養分恆定、遺傳演化與生態永續）完整講義與題庫 — 108 課綱會考導向 */
window.JH_BIO_EARTH_DATA_G7 = {
  gradeId: "jh7",
  gradeLabel: "七年級生物",
  semesters: [
    {
      semesterId: "jh7-1",
      semesterLabel: "七上",
      bookTitle: "國中生物七上：細胞、養分運輸與人體協調恆定",
      units: [
        /* ==================== Unit 1: jh7-1-u1 (Ch1) ==================== */
        {
          id: "jh7-1-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中生物",
          track: "生物",
          code: "Ch1",
          title: "顯微鏡、細胞構造與物質進出",
          subtitle: "複式與解剖顯微鏡成像、動植物胞器比較、擴散滲透與細胞膨壓",
          examTags: ["複式顯微鏡", "解剖顯微鏡", "動植物細胞", "滲透作用", "膨壓質離", "會考必考"],
          summary:
            "建立生命世界由細胞構成的核心概念，熟練複式顯微鏡與解剖顯微鏡的成像差異與操作原則，比較動植物細胞構造與胞器分工，並理解擴散、滲透與細胞膜選擇通透性如何影響細胞形態。",
          seniorBridge: {
            title: "銜接高中：流體鑲嵌模型與主動運輸",
            desc: "七上掌握顯微鏡成像、胞器功能與被動擴散滲透後，高一必修生物將深入磷脂雙層流體鑲嵌模型、鈉鉀幫浦主動運輸與測微器定量校準。",
            href: "../../bio/index.html"
          },
          lessons: {
            basic: {
              focus: "認識複式顯微鏡與解剖顯微鏡的成像特性、放大倍率計算與操作步驟。",
              keyPoints: [
                {
                  heading: "複式顯微鏡與解剖顯微鏡的成像比較",
                  content:
                    "複式顯微鏡適合觀察透光薄片（如洋蔥表皮、口腔皮膜細胞），所見影像與實物呈「上下顛倒、左右相反」（旋轉 180 度），因此若目標偏向視野右上方，玻片須往「右上方」移動才能置中。解剖顯微鏡適合觀察立體不透光標本（如昆蟲、花蕊），呈現「立體正立」影像，物體偏右上時，標本須往「左下方」移動才能回到視野中央。",
                  formula: "總放大倍率 ＝ 目鏡倍率 × 物鏡倍率 ｜ 複式：倒立平面 ｜ 解剖：正立立體",
                  svgCaption: "複式顯微鏡（倒立平面）與解剖顯微鏡（正立立體）成像與移片方向對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="複式顯微鏡與解剖顯微鏡成像比較圖">
  <defs>
    <marker id="jhbe7-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">複式顯微鏡 vs. 解剖顯微鏡成像與移片原則</text>
  <rect x="18" y="42" width="214" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">複式顯微鏡（透光薄片）</text>
  <circle cx="72" cy="112" r="28" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
  <text x="72" y="118" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">b</text>
  <line x1="104" y1="112" x2="140" y2="112" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u1-m1)"/>
  <circle cx="176" cy="112" r="28" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
  <text x="176" y="118" text-anchor="middle" font-size="22" font-weight="700" fill="#047857">q</text>
  <text x="72" y="156" text-anchor="middle" font-size="10.5" fill="#334155">實物</text>
  <text x="176" y="156" text-anchor="middle" font-size="10.5" fill="#047857">成像（轉 180°）</text>
  <text x="125" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">偏哪裡就往哪裡移玻片</text>
  <rect x="248" y="42" width="214" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
  <text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">解剖顯微鏡（立體實物）</text>
  <circle cx="302" cy="112" r="28" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="302" y="118" text-anchor="middle" font-size="22" font-weight="700" fill="#0f172a">b</text>
  <line x1="334" y1="112" x2="370" y2="112" stroke="#0284c7" stroke-width="2" marker-end="url(#jhbe7-u1-m2)"/>
  <circle cx="406" cy="112" r="28" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
  <text x="406" y="118" text-anchor="middle" font-size="22" font-weight="700" fill="#0369a1">b</text>
  <text x="302" y="156" text-anchor="middle" font-size="10.5" fill="#334155">實物</text>
  <text x="406" y="156" text-anchor="middle" font-size="10.5" fill="#0369a1">正立立體像</text>
  <text x="355" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">偏右上須往左下移標本</text>
  <g class="svg-anno">
    <rect x="18" y="200" width="444" height="44" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">操作口訣：先低倍後高倍；高倍鏡只轉細調節輪，光線變暗時改用凹面鏡或大光圈</text>
    <text x="240" y="237" text-anchor="middle" font-size="10.5" fill="#713f12">倍率越高 → 視野越暗、範圍越小、單一細胞越大、看到細胞數目越少</text>
  </g>
</svg>`
                },
                {
                  heading: "動物細胞與植物細胞的基本構造",
                  content:
                    "生物體構造與功能的基本單位是「細胞」。動、植物細胞共同擁有細胞膜（控制物質進出）、細胞質（代謝反應場所）、細胞核（含遺傳物質 DNA，控制生命活動）與粒線體（進行呼吸作用產生能量）。植物細胞額外具有細胞壁（纖維素構成，支持與保護細胞）與大型中央液胞（儲水與維持膨壓），綠色植物葉肉與保衛細胞還含有葉綠體（進行光合作用）。",
                  formula: "共同構造：細胞膜＋細胞質＋細胞核＋粒線體 ｜ 植物特有：細胞壁、葉綠體（綠色部位）、大液胞",
                  svgCaption: "動物細胞與植物細胞核心胞器位置與功能對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="動物細胞與植物細胞構造對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">動物細胞 vs. 植物細胞構造對比</text>
  <rect x="18" y="42" width="212" height="148" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.5"/>
  <text x="124" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">動物細胞（如口腔皮膜）</text>
  <ellipse cx="124" cy="124" rx="76" ry="48" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
  <circle cx="114" cy="122" r="20" fill="#fda4af" stroke="#be123c" stroke-width="1.6"/>
  <ellipse cx="164" cy="108" rx="14" ry="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <circle cx="78" cy="138" r="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
  <rect x="250" y="42" width="212" height="148" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.5"/>
  <text x="356" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">植物細胞（如葉肉細胞）</text>
  <rect x="276" y="74" width="160" height="100" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="3.2"/>
  <rect x="283" y="81" width="146" height="86" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
  <rect x="334" y="96" width="76" height="54" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="308" cy="122" r="16" fill="#fda4af" stroke="#be123c" stroke-width="1.5"/>
  <ellipse cx="306" cy="94" rx="13" ry="6" fill="#22c55e" stroke="#15803d" stroke-width="1.2"/>
  <ellipse cx="394" cy="160" rx="13" ry="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <g class="svg-anno">
    <text x="114" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">細胞核</text>
    <text x="164" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">粒線體</text>
    <text x="372" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">大型液胞</text>
    <text x="308" y="152" text-anchor="middle" font-size="9.5" font-weight="700" fill="#881337">核</text>
    <text x="348" y="92" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">葉綠體</text>
    <rect x="18" y="200" width="444" height="44" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">會考陷阱：植物「表皮細胞」與「根部細胞」無葉綠體；「保衛細胞」有葉綠體！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10.5" fill="#334155">所有活細胞幾乎皆含粒線體（細胞發電廠），以分解養分釋放能量</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在複式顯微鏡下觀察寫有「pd」字樣的玻片標本，視野中會看到什麼字樣？若目標偏向左下方，玻片應往哪個方向移動？"
            },
            standard: {
              focus: "掌握擴散作用、滲透作用與細胞膜選擇通透性，分析動植物細胞在不同濃度食鹽水中的變化。",
              keyPoints: [
                {
                  heading: "擴散作用與物質進出細胞膜的方式",
                  content:
                    "物質分子由「高濃度」往「低濃度」自然移動的現象稱為擴散作用（不需消耗能量）。細胞膜具有選擇通透性：氣體（O₂、CO₂）與水可直接通過細胞膜；葡萄糖、胺基酸與礦物質離子需藉助細胞膜上的「特殊運輸蛋白質」進出；澱粉、蛋白質等大分子則無法直接通過細胞膜，必須先經消化分解為小分子才能被吸收。",
                  formula: "直接通過：O₂、CO₂、H₂O ｜ 需運輸蛋白：葡萄糖、胺基酸、離子 ｜ 無法直接通過：澱粉、蛋白質",
                  svgCaption: "三類物質進出細胞膜的路徑與大小分級示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="物質進出細胞膜方式分類圖">
  <defs>
    <marker id="jhbe7-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhbe7-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">細胞膜選擇通透性：三類物質進出方式</text>
  <rect x="20" y="106" width="440" height="36" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>
  <text x="240" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">細胞膜（選擇通透性）</text>
  <circle cx="88" cy="64" r="6" fill="#0284c7"/>
  <circle cx="104" cy="70" r="6" fill="#0284c7"/>
  <line x1="94" y1="80" x2="94" y2="164" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhbe7-u1-m3)"/>
  <rect x="218" y="98" width="16" height="52" rx="6" fill="#059669"/>
  <rect x="246" y="98" width="16" height="52" rx="6" fill="#059669"/>
  <rect x="233" y="60" width="14" height="14" rx="3" fill="#10b981" stroke="#047857"/>
  <line x1="240" y1="78" x2="240" y2="164" stroke="#059669" stroke-width="2.4" marker-end="url(#jhbe7-u1-m4)"/>
  <polygon points="384,56 402,66 402,84 384,94 366,84 366,66" fill="#fda4af" stroke="#e11d48" stroke-width="1.8"/>
  <line x1="384" y1="96" x2="384" y2="104" stroke="#e11d48" stroke-width="2.4"/>
  <line x1="374" y1="100" x2="394" y2="100" stroke="#e11d48" stroke-width="2.4"/>
  <g class="svg-anno" text-anchor="middle">
    <text x="94" y="48" font-size="11.5" font-weight="700" fill="#0369a1">1. 直接擴散通過</text>
    <text x="94" y="182" font-size="10.5" fill="#334155">O₂、CO₂、水（H₂O）</text>
    <text x="240" y="48" font-size="11.5" font-weight="700" fill="#047857">2. 經運輸蛋白通過</text>
    <text x="240" y="182" font-size="10.5" fill="#334155">葡萄糖、胺基酸、礦物質</text>
    <text x="384" y="48" font-size="11.5" font-weight="700" fill="#be123c">3. 大分子無法通過</text>
    <text x="384" y="182" font-size="10.5" fill="#be123c">澱粉、蛋白質、脂質</text>
    <rect x="20" y="200" width="440" height="42" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">考點提醒：水分子既可直接通過細胞膜，也能經由膜上的水通道蛋白快速進出</text>
    <text x="240" y="235" text-anchor="middle" font-size="10.5" fill="#334155">擴散方向一律由「該物質高濃度 → 低濃度」，直到內外濃度達動態平衡</text>
  </g>
</svg>`
                },
                {
                  heading: "滲透作用與細胞在不同濃度溶液中的形態",
                  content:
                    "水分子透過細胞膜進行的擴散稱為「滲透作用」。將紅血球置於清水中（水多溶質少），水大量進入細胞導致脹破；置於濃食鹽水中則失水萎縮；生理食鹽水（約 0.9%）與血漿濃度相當，紅血球維持雙凹圓盤狀。植物細胞因有堅韌的「細胞壁」，置於清水中僅會吸水膨脹維持堅挺（不會脹破）；置於濃食鹽水中則因水分流失，細胞膜內縮與細胞壁分離（質離現象）。",
                  formula: "水分子淨移動：低溶質濃度（清水） → 高溶質濃度（濃鹽水）",
                  svgCaption: "紅血球與植物細胞於清水、生理食鹽水、濃食鹽水中的形態變化",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滲透作用對紅血球與植物細胞形態影響圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">滲透作用：三種溶液中的動植物細胞形態</text>
  <rect x="18" y="42" width="140" height="162" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <rect x="170" y="42" width="140" height="162" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <rect x="322" y="42" width="140" height="162" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="88" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">清水（低溶質）</text>
  <text x="240" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">生理食鹽水</text>
  <text x="392" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">濃食鹽水（高溶質）</text>
  <circle cx="88" cy="96" r="19" fill="#fca5a5" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
  <ellipse cx="240" cy="96" rx="20" ry="13" fill="#ef4444" stroke="#b91c1c" stroke-width="1.8"/>
  <ellipse cx="240" cy="96" rx="8" ry="4" fill="#fecaca"/>
  <path d="M376,96 Q382,82 392,86 Q404,79 408,94 Q412,108 398,107 Q384,112 376,96 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
  <rect x="58" y="140" width="60" height="40" rx="5" fill="#bbf7d0" stroke="#15803d" stroke-width="2.6"/>
  <rect x="63" y="145" width="50" height="30" rx="3" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/>
  <rect x="210" y="140" width="60" height="40" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="2.6"/>
  <rect x="216" y="146" width="48" height="28" rx="3" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.2"/>
  <rect x="362" y="140" width="60" height="40" rx="5" fill="#fef2f2" stroke="#15803d" stroke-width="2.6"/>
  <rect x="376" y="150" width="32" height="20" rx="6" fill="#86efac" stroke="#16a34a" stroke-width="1.4"/>
  <g class="svg-anno" text-anchor="middle">
    <text x="88" y="130" font-size="10.5" font-weight="700" fill="#dc2626">紅血球：脹破</text>
    <text x="240" y="130" font-size="10.5" font-weight="700" fill="#047857">紅血球：正常</text>
    <text x="392" y="130" font-size="10.5" font-weight="700" fill="#be123c">紅血球：萎縮</text>
    <text x="88" y="196" font-size="10.5" font-weight="700" fill="#0369a1">植物：膨脹不破</text>
    <text x="240" y="196" font-size="10.5" font-weight="700" fill="#047857">植物：正常維持</text>
    <text x="392" y="196" font-size="10.5" font-weight="700" fill="#be123c">植物：細胞膜內縮</text>
    <rect x="18" y="212" width="444" height="34" rx="7" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="233" font-size="11" font-weight="700" fill="#854d0e">生活應用：醃漬青菜加鹽會出水、施肥過濃造成「燒根」皆因細胞滲透失水</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將紅血球與洋蔥表皮細胞分別滴入清水中，為何紅血球會破裂而洋蔥表皮細胞不會破裂？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中生物：主動運輸、鈉鉀幫浦與細胞層次分工演進。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 主動運輸與鈉鉀幫浦（Na⁺-K⁺ 幫浦）",
                  isExtended: true,
                  content:
                    "國中階段聚焦不耗能的擴散與滲透，但真實細胞常需「逆濃度梯度」（由低濃度往高濃度）累積特定離子或養分，例如植物根毛吸收土壤中稀薄的礦物質，或動物神經細胞維持膜內外離子電位。此過程稱為「主動運輸」，必須消耗能量分子 ATP 並透過幫浦蛋白運作。經典例子「鈉鉀幫浦」每消耗 1 分子 ATP，即把 3 個 Na⁺ 送出細胞、同時將 2 個 K⁺ 送入細胞。",
                  formula: "主動運輸：低濃度 → 高濃度（須消耗 ATP ＋ 幫浦蛋白）｜ 鈉鉀幫浦：3 Na⁺ 出、2 K⁺ 進",
                  svgCaption: "[超綱延伸] 被動擴散與耗能主動運輸（鈉鉀幫浦）機制對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="被動運輸與主動運輸鈉鉀幫浦對照圖">
  <defs>
    <marker id="jhbe7-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhbe7-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 被動運輸 vs. 主動運輸（鈉鉀幫浦）</text>
  <rect x="20" y="42" width="208" height="156" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="124" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">被動運輸（擴散／滲透）</text>
  <rect x="36" y="106" width="176" height="28" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <circle cx="88" cy="82" r="5" fill="#2563eb"/>
  <circle cx="104" cy="78" r="5" fill="#2563eb"/>
  <circle cx="120" cy="84" r="5" fill="#2563eb"/>
  <circle cx="136" cy="79" r="5" fill="#2563eb"/>
  <line x1="124" y1="90" x2="124" y2="156" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhbe7-u1-m5)"/>
  <circle cx="124" cy="170" r="5" fill="#2563eb"/>
  <text x="124" y="190" text-anchor="middle" font-size="10.5" fill="#1e3a8a">順濃度梯度・不耗 ATP</text>
  <rect x="252" y="42" width="208" height="156" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="356" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">主動運輸（鈉鉀幫浦）</text>
  <rect x="268" y="106" width="176" height="28" rx="5" fill="#fef3c7" stroke="#f59e0b"/>
  <rect x="332" y="96" width="48" height="48" rx="10" fill="#e11d48"/>
  <line x1="344" y1="158" x2="344" y2="82" stroke="#e11d48" stroke-width="2.4" marker-end="url(#jhbe7-u1-m6)"/>
  <line x1="368" y1="82" x2="368" y2="158" stroke="#059669" stroke-width="2.4" marker-end="url(#jhbe7-u1-m5)"/>
  <rect x="386" y="148" width="46" height="20" rx="5" fill="#fef08a" stroke="#ca8a04"/>
  <text x="409" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">耗 ATP</text>
  <text x="302" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">3 Na⁺ 出</text>
  <text x="410" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">2 K⁺ 進</text>
  <text x="356" y="190" text-anchor="middle" font-size="10.5" fill="#9f1239">逆濃度梯度・需幫浦蛋白</text>
  <g class="svg-anno">
    <rect x="20" y="208" width="440" height="38" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="231" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">實驗判別：若加入呼吸抑制劑（阻斷 ATP 合成）導致吸收停止，即證實為主動運輸</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 顯微鏡視野面積與細胞數定量換算",
                  isExtended: true,
                  content:
                    "當複式顯微鏡由低倍物鏡切換為高倍物鏡，若總放大倍率增為 k 倍（例如由 100× 切換為 400×，k ＝ 4），視野直徑縮小為原來的 1/k，因此「排成一直線」的細胞數量約縮為原來的 1/k；而「均勻平鋪滿整個圓形視野」的細胞數量與視野面積成正比，會縮小為原來的 1/k²（例中縮為 1/16）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>N</mi><mtext>直線</mtext></msub><mo>∝</mo><mfrac><mn>1</mn><mi>k</mi></mfrac><mtext>　｜　</mtext><msub><mi>N</mi><mtext>滿視野面積</mtext></msub><mo>∝</mo><mfrac><mn>1</mn><msup><mi>k</mi><mn>2</mn></msup></mfrac></mrow></math>`,
                  svgCaption: "[超綱延伸] 顯微鏡倍率增為 k 倍時，直線細胞數與滿視野細胞數換算模型",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="顯微鏡倍率與視野細胞數換算示意圖">
  <defs>
    <marker id="jhbe7-u1-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 倍率倍增（k ＝ 2）視野直徑與面積變化</text>
  <circle cx="116" cy="116" r="56" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <circle cx="116" cy="116" r="28" fill="#bbf7d0" stroke="#047857" stroke-width="1.6" stroke-dasharray="4 3"/>
  <g fill="#059669">
    <circle cx="76" cy="116" r="5"/><circle cx="92" cy="116" r="5"/><circle cx="108" cy="116" r="5"/>
    <circle cx="124" cy="116" r="5"/><circle cx="140" cy="116" r="5"/><circle cx="156" cy="116" r="5"/>
  </g>
  <line x1="184" y1="116" x2="244" y2="116" stroke="#0f766e" stroke-width="2.4" marker-end="url(#jhbe7-u1-m7)"/>
  <text x="214" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">倍率 × 2</text>
  <circle cx="348" cy="116" r="56" fill="#dcfce7" stroke="#047857" stroke-width="2"/>
  <g fill="#059669">
    <circle cx="316" cy="116" r="10"/><circle cx="348" cy="116" r="10"/><circle cx="380" cy="116" r="10"/>
  </g>
  <g class="svg-anno" text-anchor="middle">
    <text x="116" y="190" font-size="11" font-weight="700" fill="#047857">低倍（100×）：直線 6 個／滿視野 32 個</text>
    <text x="348" y="190" font-size="11" font-weight="700" fill="#065f46">高倍（200×）：直線 3 個／滿視野 8 個</text>
    <rect x="20" y="206" width="440" height="40" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="230" font-size="11" font-weight="700" fill="#854d0e">計算核心：倍率變 k 倍 → 直線排數除以 k，均勻滿布總數除以 k²</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 在 100× 複式顯微鏡下看到均勻分布滿視野的細胞共 64 個，若換成 400× 物鏡，估計視野內可見多少個細胞？"
            }
          },
          confusions: [
            {
              title: "複式顯微鏡 vs. 解剖顯微鏡操作與成像比較",
              subtitle: "會考常以「視野偏位如何移片」與「標本是否透光」設題",
              headers: ["比較項目", "複式顯微鏡", "解剖顯微鏡"],
              rows: [
                ["適用標本", "薄而透光的玻片（如細胞、洋蔥表皮）", "立體、不需透光的實物（如蚊子、花蕊）"],
                ["成像性質", "平面、上下顛倒且左右相反（轉 180°）", "立體、上下左右與實物完全相同（正立）"],
                ["目標偏右上如何置中", "玻片往「右上方」移動（偏哪移哪）", "標本往「左下方」移動（往中央拉回）"],
                ["高倍調焦禁忌", "只可轉動細調節輪，嚴禁轉粗調節輪", "轉動調節輪對焦，可調眼距與眼焦"]
              ],
              tip: "口訣：「複式倒、偏哪移哪；解剖正、往中拉回」。高倍鏡下切勿亂轉粗調節輪以免壓碎玻片！"
            },
            {
              title: "動物細胞 vs. 植物表皮細胞 vs. 植物葉肉／保衛細胞",
              subtitle: "別以為「所有植物細胞都有葉綠體」！",
              headers: ["細胞類型", "細胞壁", "葉綠體", "粒線體"],
              rows: [
                ["動物細胞（口腔皮膜）", "無", "無", "有"],
                ["植物表皮／根部細胞", "有（保護支持）", "無（呈透明無色）", "有"],
                ["植物葉肉／保衛細胞", "有", "有（行光合作用）", "有"]
              ],
              tip: "看到洋蔥表皮細胞或葉片表皮細胞，記得「有細胞壁、無葉綠體」；葉片表皮中只有「保衛細胞」含葉綠體！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u1-q1",
              unitId: "jh7-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・顯微鏡操作",
              stem: "小安使用複式顯微鏡觀察水蘊草葉片細胞時，發現目標細胞位於視野的「左上方」。為了將該細胞移至視野正中央，他應該將載玻片往哪一個方向移動？",
              options: [
                { label: "A", text: "左上方" },
                { label: "B", text: "右下方" },
                { label: "C", text: "左下方" },
                { label: "D", text: "右上方" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "複式顯微鏡的成像為上下顛倒、左右相反。",
                  "因此影像偏向哪個方位，載玻片就要往相同方位移動（偏左上 → 移左上）。"
                ],
                conceptBasis: "複式顯微鏡成像倒立，移片方向與影像偏移方向一致。",
                formula: "複式顯微鏡：影像偏左上 ⇒ 玻片移左上",
                optionAnalysis: {
                  A: "正確！複式顯微鏡下偏哪裡就往哪裡移動玻片。",
                  B: "這是解剖顯微鏡（正立像）的移片方向。",
                  C: "僅修正上下未修正左右，無法移至中央。",
                  D: "僅修正左右未修正上下，反而更偏離中央。"
                }
              }
            },
            {
              id: "jh7-1-u1-q2",
              unitId: "jh7-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・細胞構造",
              stem: "比較人類口腔皮膜細胞與洋蔥表皮細胞的構造，下列哪一組構造是「兩者皆具有」的？",
              options: [
                { label: "A", text: "細胞膜、細胞核、粒線體" },
                { label: "B", text: "細胞壁、細胞膜、細胞核" },
                { label: "C", text: "葉綠體、細胞質、粒線體" },
                { label: "D", text: "細胞壁、大型液胞、葉綠體" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "口腔皮膜細胞屬動物細胞，洋蔥表皮細胞屬植物非綠色細胞。",
                  "兩者皆有細胞膜、細胞質、細胞核與粒線體；洋蔥表皮雖有細胞壁但無葉綠體，動物細胞則皆無細胞壁與葉綠體。"
                ],
                conceptBasis: "動植物細胞共同構造為細胞膜、細胞質、細胞核與粒線體。",
                formula: "口腔皮膜 ∩ 洋蔥表皮 ＝ 細胞膜、細胞質、細胞核、粒線體",
                optionAnalysis: {
                  A: "正確！三者均為動植物細胞共有構造。",
                  B: "動物口腔皮膜細胞沒有細胞壁。",
                  C: "口腔皮膜與洋蔥表皮細胞皆沒有葉綠體。",
                  D: "動物細胞無細胞壁與葉綠體，且洋蔥表皮亦無葉綠體。"
                }
              }
            },
            {
              id: "jh7-1-u1-q3",
              unitId: "jh7-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・滲透作用",
              stem: "將四片大小相同的馬鈴薯條分別放入甲（蒸餾水）、乙（0.9% 食鹽水）、丙（5% 食鹽水）、丁（15% 食鹽水）四杯溶液中浸泡 1 小時後取出測量長度。下列哪一杯中的馬鈴薯條最可能明顯「變長且堅挺」？",
              options: [
                { label: "A", text: "甲杯（蒸餾水）" },
                { label: "B", text: "乙杯（0.9% 食鹽水）" },
                { label: "C", text: "丙杯（5% 食鹽水）" },
                { label: "D", text: "丁杯（15% 食鹽水）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "蒸餾水溶質濃度為 0%，低於馬鈴薯細胞內濃度。",
                  "水分子經滲透作用大量進入馬鈴薯細胞，細胞因具細胞壁而不會脹破，膨壓增大使馬鈴薯條變長且堅挺。"
                ],
                conceptBasis: "植物細胞置於低溶質濃度的蒸餾水中會吸水膨脹且因細胞壁保護而不破裂。",
                formula: "蒸餾水（水多） → 馬鈴薯細胞（水少） ⇒ 吸水膨壓增加",
                optionAnalysis: {
                  A: "正確！蒸餾水使植物細胞吸水膨脹最明顯。",
                  B: "0.9% 食鹽水接近等張，長度變化極微。",
                  C: "5% 濃食鹽水會使馬鈴薯失水變軟縮短。",
                  D: "15% 極濃食鹽水會使細胞嚴重失水質離而明顯縮短。"
                }
              }
            },
            {
              id: "jh7-1-u1-q4",
              unitId: "jh7-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・顯微鏡倍率",
              stem: "以複式顯微鏡觀察同一片洋蔥表皮玻片，由「目鏡 10×、物鏡 10×」切換為「目鏡 10×、物鏡 40×」後，視野中的變化下列何者正確？",
              options: [
                { label: "A", text: "視野變暗、細胞體積變大、看到的細胞數目變少" },
                { label: "B", text: "視野變亮、細胞體積變大、看到的細胞數目變多" },
                { label: "C", text: "視野變暗、細胞體積變小、看到的細胞數目變多" },
                { label: "D", text: "視野亮度不變，但須先轉動粗調節輪重新對焦" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "總放大倍率由 100× 提高為 400×（變為 4 倍）。",
                  "高倍物鏡進光量少故視野變暗，單一細胞放大故體積變大，視野實際範圍縮小故細胞數目變少。"
                ],
                conceptBasis: "倍率越高，視野越暗、細胞越大、數目越少，且高倍下只調細調節輪。",
                formula: "100× → 400× ⇒ 暗、大、少",
                optionAnalysis: {
                  A: "正確！完全符合高倍鏡視野特徵。",
                  B: "高倍鏡進光量減少且範圍縮小，不會變亮也不會變多。",
                  C: "倍率提高時細胞影像應變大而非變小。",
                  D: "高倍鏡視野會變暗，且不可轉動粗調節輪以免壓破玻片。"
                }
              }
            },
            {
              id: "jh7-1-u1-q5",
              unitId: "jh7-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・主動運輸",
              stem: "[超綱延伸] 研究人員測量某海藻細胞內外鉀離子（K⁺）濃度，發現細胞內 K⁺ 濃度高達海水的 40 倍，且當加入呼吸作用抑制劑阻斷 ATP 生成後，海藻便停止吸收 K⁺。據此判斷該海藻吸收 K⁺ 的主要方式為何？",
              options: [
                { label: "A", text: "消耗能量的主動運輸" },
                { label: "B", text: "不耗能的簡單擴散" },
                { label: "C", text: "水分驅動的滲透作用" },
                { label: "D", text: "順濃度梯度的促進性擴散" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "細胞內 K⁺ 濃度遠高於海水（40 倍），持續吸收屬於「由低濃度往高濃度」的逆濃度運輸。",
                  "阻斷 ATP 生成後吸收停止，證實該過程必須消耗細胞能量，屬於主動運輸。"
                ],
                conceptBasis: "逆濃度梯度且需消耗 ATP 的跨膜運輸為主動運輸。",
                formula: "低濃度（海水） → 高濃度（胞內）＋ 耗 ATP ＝ 主動運輸",
                optionAnalysis: {
                  A: "正確！兼具逆濃度梯度與耗能兩大主動運輸特徵。",
                  B: "簡單擴散僅能由高濃度往低濃度且不耗 ATP。",
                  C: "滲透作用專指水分子的擴散，非 K⁺ 離子。",
                  D: "促進性擴散雖需膜蛋白，但仍為順濃度且不耗 ATP。"
                }
              }
            },
            {
              id: "jh7-1-u1-q6",
              unitId: "jh7-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・視野定量換算",
              stem: "[超綱延伸] 在 100× 複式顯微鏡下，觀察到某均勻單層細胞鋪滿整個圓形視野共 48 個。若保持玻片不動並改換為 200× 觀察，則新視野中大約可見幾個細胞？",
              options: [
                { label: "A", text: "12 個" },
                { label: "B", text: "24 個" },
                { label: "C", text: "6 個" },
                { label: "D", text: "96 個" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "總放大倍率由 100× 增為 200×，倍率比 k ＝ 2。",
                  "均勻鋪滿整個視野的細胞數與視野面積成正比，面積縮為原來的 1/k² ＝ 1/4。",
                  "48 ÷ 4 ＝ 12 個。"
                ],
                conceptBasis: "滿視野細胞數與倍率平方成反比（N₂ ＝ N₁ ÷ k²）。",
                formula: "48 ÷ 2² ＝ 48 ÷ 4 ＝ 12 個",
                optionAnalysis: {
                  A: "正確！倍率變 2 倍，面積縮為 1/4，48 ÷ 4 ＝ 12。",
                  B: "24 個是「直線排列」才除以 k（48 ÷ 2），本題為均勻鋪滿視野。",
                  C: "誤將面積除以 8 而非 4。",
                  D: "倍率提高應減少可見細胞數，非增加。"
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
          bookLabel: "國中生物",
          track: "生物",
          code: "Ch2",
          title: "養分酵素、光合作用與動植物運輸",
          subtitle: "酵素溫度 pH 活性、葉片光暗反應、維管束木質部韌皮部、人體體肺循環",
          examTags: ["酵素專一性", "光合作用", "維管束運輸", "消化系統", "體循環肺循環", "會考必考"],
          summary:
            "整合生物獲取與運送養分的完整歷程：理解酵素（蛋白質）的專一性及溫度／pH 影響、掌握植物葉片光合作用的光反應與暗反應及維管束運輸方向，並熟練人體消化道分解與心臟雙循環路徑。",
          seniorBridge: {
            title: "銜接高中：卡爾文循環與細胞呼吸 ATP 產能",
            desc: "七上建立酵素特性、光合作用總式與體肺循環基礎後，高一生物將深化葉綠體類囊體光反應、基質卡爾文循環與粒線體有氧呼吸產生 ATP 的生化途徑。",
            href: "../../bio/index.html"
          },
          lessons: {
            basic: {
              focus: "認識六大類養分檢測、酵素（酶）的專一性與溫度酸鹼值對酵素活性的影響。",
              keyPoints: [
                {
                  heading: "養分檢測與酵素的專一性、溫度與 pH 特性",
                  content:
                    "食物中能提供能量的三大養分為醣類、蛋白質與脂質（每公克分別約產 4、4、9 大卡）。實驗室常用「碘液」測澱粉（黃褐變藍黑），用「本氏液加熱」測葡萄糖（藍→綠→黃→橙→紅，越偏紅濃度越高）。酵素主要成分為「蛋白質」，具有專一性（如澱粉酶只分解澱粉）且可重複使用；在低溫時活性暫停但恢復適溫仍具活性，若遇高溫（如煮沸）則蛋白質結構破壞「永久失去活性」。不同酵素亦有各自最適 pH（如胃蛋白酶偏酸、唾液澱粉酶中性、胰液酵素偏鹼）。",
                  formula: "碘液測澱粉（藍黑）｜ 本氏液加熱測葡萄糖（綠黃橙紅）｜ 酵素：低溫暫停（可逆）vs. 高溫破壞（不可逆）",
                  svgCaption: "酵素活性隨溫度與酸鹼值（pH）變化的特徵曲線對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酵素活性受溫度與pH影響曲線圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">酵素（蛋白質）活性受溫度與 pH 值影響</text>
  <rect x="18" y="42" width="212" height="148" rx="8" fill="#ffffff" stroke="#059669"/>
  <text x="124" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">溫度對人體酵素活性影響</text>
  <line x1="42" y1="164" x2="214" y2="164" stroke="#334155" stroke-width="1.6"/>
  <line x1="42" y1="74" x2="42" y2="164" stroke="#334155" stroke-width="1.6"/>
  <path d="M 48 160 Q 98 148 124 84 Q 144 84 166 162" fill="none" stroke="#059669" stroke-width="2.6"/>
  <line x1="124" y1="84" x2="124" y2="164" stroke="#059669" stroke-dasharray="3 3"/>
  <text x="124" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">約 37°C</text>
  <text x="68" y="142" text-anchor="middle" font-size="9.5" fill="#0284c7">低溫暫停</text>
  <text x="184" y="142" text-anchor="middle" font-size="9.5" fill="#dc2626">高溫變性</text>
  <rect x="250" y="42" width="212" height="148" rx="8" fill="#ffffff" stroke="#0284c7"/>
  <text x="356" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">三種消化酵素的最適 pH</text>
  <line x1="274" y1="164" x2="446" y2="164" stroke="#334155" stroke-width="1.6"/>
  <line x1="274" y1="74" x2="274" y2="164" stroke="#334155" stroke-width="1.6"/>
  <path d="M 282 162 Q 302 82 322 162" fill="none" stroke="#e11d48" stroke-width="2.2"/>
  <path d="M 332 162 Q 358 82 384 162" fill="none" stroke="#059669" stroke-width="2.2"/>
  <path d="M 380 162 Q 408 82 436 162" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="302" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#e11d48">胃(pH2)</text>
  <text x="358" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">唾液(7)</text>
  <text x="412" y="178" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">小腸(8)</text>
  <g class="svg-anno">
    <rect x="18" y="200" width="444" height="44" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">必考區分：0°C 冰浴後回溫至 37°C 仍能作用；100°C 煮沸後冷卻至 37°C 活性為 0！</text>
    <text x="240" y="237" text-anchor="middle" font-size="10.5" fill="#713f12">膽汁由肝臟分泌、膽囊儲存，不含消化酵素，僅負責「乳化脂質」增加表面積</text>
  </g>
</svg>`
                },
                {
                  heading: "植物光合作用的光反應與暗反應",
                  content:
                    "植物葉肉細胞的葉綠體進行光合作用，分為兩階段：第一階段「光反應」需光照，葉綠素吸收太陽能將水（H₂O）分解，釋出氧氣（O₂）並產生能量供下一階段使用；第二階段「暗反應（碳反應）」不直接需光但依賴光反應產生的能量，將由氣孔進入的二氧化碳（CO₂）轉化為葡萄糖（C₆H₁₂O₆）與水。多餘的葡萄糖常合成澱粉暫存於葉片中。",
                  formula: "6 CO₂ ＋ 12 H₂O →（光能・葉綠體）→ C₆H₁₂O₆ ＋ 6 O₂ ＋ 6 H₂O",
                  svgCaption: "葉綠體內光合作用兩階段：光反應分解水釋氧、暗反應固定二氧化碳製糖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="植物光合作用光反應與暗反應流程圖">
  <defs>
    <marker id="jhbe7-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">葉綠體光合作用：光反應與暗反應流程</text>
  <rect x="24" y="46" width="432" height="142" rx="18" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <rect x="52" y="70" width="140" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="122" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">光反應</text>
  <text x="122" y="116" text-anchor="middle" font-size="10.5" fill="#78350f">葉綠素吸光分解 H₂O</text>
  <text x="122" y="136" text-anchor="middle" font-size="10.5" fill="#047857">釋出 O₂（由氣孔排出）</text>
  <text x="122" y="154" text-anchor="middle" font-size="10" fill="#92400e">產生能量供應暗反應</text>
  <line x1="194" y1="116" x2="278" y2="116" stroke="#d97706" stroke-width="2.4" marker-end="url(#jhbe7-u2-m2)"/>
  <text x="236" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">提供能量</text>
  <rect x="284" y="70" width="144" height="92" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="356" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">暗反應（碳反應）</text>
  <text x="356" y="116" text-anchor="middle" font-size="10.5" fill="#1e3a8a">酵素參與固定 CO₂</text>
  <text x="356" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">合成葡萄糖（C₆H₁₂O₆）</text>
  <text x="356" y="154" text-anchor="middle" font-size="10" fill="#1e3a8a">並產生 H₂O</text>
  <g class="svg-anno">
    <rect x="24" y="198" width="432" height="46" rx="8" fill="#ffffff" stroke="#10b981"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">測葉片澱粉實驗步驟：沸水軟化 → 酒精隔水加熱去葉綠素 → 熱水漂洗 → 滴碘液</text>
    <text x="240" y="236" text-anchor="middle" font-size="10.5" fill="#334155">遮光部位呈黃褐色（無澱粉），照光部位呈藍黑色（有澱粉）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "測葉片是否行光合作用時，為何必須將葉片放入「酒精中隔水加熱」而不能直接用酒精燈加熱酒精？"
            },
            standard: {
              focus: "掌握植物維管束（木質部、韌皮部、形成層）與人體雙循環（體循環、肺循環）及血管比較。",
              keyPoints: [
                {
                  heading: "植物維管束運輸與環狀剝皮原理",
                  content:
                    "維管束植物以「木質部」（在內側）由下而上單向運輸水分與礦物質，主要動力為葉片氣孔的「蒸散作用」；以「韌皮部」（在外側）雙向運輸光合作用製造的養分（蔗糖等）。雙子葉木本植物維管束呈環狀排列，木質部與韌皮部之間具「形成層」，可向內分裂新增木質部（形成年輪）、向外新增韌皮部。若對樹幹進行「環狀剝皮」會破壞外層韌皮部，導致根部缺乏養分而枯死，全株隨之死亡。",
                  formula: "木質部（內・水與礦物質・由下往上）｜ 韌皮部（外・養分・上下雙向）｜ 年輪 ＝ 舊木質部",
                  svgCaption: "雙子葉木本植物莖橫切面維管束排列與年輪形成示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="木本植物維管束與年輪結構圖">
  <defs>
    <marker id="jhbe7-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhbe7-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">雙子葉木本莖維管束構造與運輸方向</text>
  <circle cx="132" cy="124" r="74" fill="#d97706" stroke="#92400e" stroke-width="2"/>
  <circle cx="132" cy="124" r="64" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/>
  <circle cx="132" cy="124" r="54" fill="#dcfce7" stroke="#059669" stroke-width="2.2"/>
  <circle cx="132" cy="124" r="46" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4"/>
  <circle cx="132" cy="124" r="32" fill="#bae6fd" stroke="#0369a1" stroke-width="1.2"/>
  <circle cx="132" cy="124" r="18" fill="#7dd3fc" stroke="#075985" stroke-width="1.2"/>
  <rect x="234" y="48" width="226" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="347" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">由外而內構造與運輸方向</text>
  <text x="248" y="92" font-size="11" font-weight="700" fill="#92400e">1. 樹皮（含韌皮部）</text>
  <text x="248" y="110" font-size="10.5" fill="#78350f">　運輸養分：可向上也可向下</text>
  <text x="248" y="132" font-size="11" font-weight="700" fill="#047857">2. 形成層（細胞分裂）</text>
  <text x="248" y="150" font-size="10.5" fill="#065f46">　向內長木質部、向外長韌皮部</text>
  <text x="248" y="172" font-size="11" font-weight="700" fill="#0369a1">3. 木質部（木材／年輪）</text>
  <text x="248" y="188" font-size="10.5" fill="#075985">　運輸水分礦物質：僅由下往上</text>
  <g class="svg-anno">
    <rect x="18" y="206" width="444" height="40" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">年輪判讀：春夏溫暖多雨 → 細胞大顏色淺；秋冬寒冷乾燥 → 細胞小顏色深</text>
    <text x="240" y="240" text-anchor="middle" font-size="10" fill="#334155">老樹中空仍能存活，因外圍靠近形成層的新木質部與韌皮部仍具運輸功能</text>
  </g>
</svg>`
                },
                {
                  heading: "人體心臟四腔室與體循環、肺循環路徑",
                  content:
                    "人體為閉鎖式循環系統，心臟分左心房、左心室、右心房、右心室，房室間與心室動脈間具瓣膜防止血液逆流。血管依血流方向分：動脈（離心、壁厚彈性佳）、微血管（單層細胞、物質交換場所）、靜脈（回心、具瓣膜）。「體循環」：左心室（充氧血）→主動脈→全身微血管（氣體與養分交換）→上下大靜脈（減氧血）→右心房。「肺循環」：右心室（減氧血）→肺動脈→肺泡微血管（獲 O₂ 排 CO₂）→肺靜脈（充氧血）→左心房。",
                  formula: "體循環：左心室 → 主動脈 → 全身 → 大靜脈 → 右心房 ｜ 肺循環：右心室 → 肺動脈 → 肺 → 肺靜脈 → 左心房",
                  svgCaption: "人體心臟四腔室、充氧血（紅）與減氧血（藍）雙循環路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人體體循環與肺循環路徑圖">
  <defs>
    <marker id="jhbe7-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
    <marker id="jhbe7-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人體雙循環：肺循環（上）與體循環（下）</text>
  <rect x="176" y="38" width="128" height="32" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
  <text x="240" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">肺泡微血管（換氣）</text>
  <rect x="150" y="92" width="90" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="240" y="92" width="90" height="44" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
  <rect x="150" y="136" width="90" height="44" rx="6" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>
  <rect x="240" y="136" width="90" height="44" rx="6" fill="#fecdd3" stroke="#be123c" stroke-width="1.6"/>
  <text x="195" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">右心房</text>
  <text x="285" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">左心房</text>
  <text x="195" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">右心室</text>
  <text x="285" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">左心室</text>
  <rect x="166" y="204" width="148" height="34" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">全身組織微血管</text>
  <path d="M 150 158 L 76 158 L 76 54 L 172 54" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#jhbe7-u2-m6)"/>
  <path d="M 304 54 L 404 54 L 404 114 L 334 114" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#jhbe7-u2-m5)"/>
  <path d="M 330 158 L 404 158 L 404 221 L 318 221" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#jhbe7-u2-m5)"/>
  <path d="M 166 221 L 76 221 L 76 114 L 146 114" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#jhbe7-u2-m6)"/>
  <g class="svg-anno">
    <text x="44" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">肺動脈</text>
    <text x="44" y="116" text-anchor="middle" font-size="9.5" fill="#1d4ed8">(減氧)</text>
    <text x="436" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">肺靜脈</text>
    <text x="436" y="98" text-anchor="middle" font-size="9.5" fill="#be123c">(充氧)</text>
    <text x="436" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">主動脈</text>
    <text x="44" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">大靜脈</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "會考必考陷阱：肺動脈中流的是充氧血還是減氧血？肺靜脈呢？為何不能直接說「動脈都流充氧血」？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中生物：卡爾文循環、有氧呼吸產生 ATP 與小腸絨毛吸收雙路徑。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 細胞呼吸作用（有氧呼吸 vs. 發酵作用）",
                  isExtended: true,
                  content:
                    "不論植物或動物，活細胞每時每刻都需進行呼吸作用以釋放能量（ATP）。「有氧呼吸」先於細胞質將葡萄糖分解為丙酮酸，再進入「粒線體」徹底氧化為 CO₂ 與 H₂O，每分子葡萄糖可產約 30–32 個 ATP；缺氧時（如人類劇烈運動肌肉細胞或酵母菌無氧環境）僅在細胞質進行「乳酸發酵」或「酒精發酵」，產能極少（僅 2 個 ATP），這也是劇烈運動後肌肉痠痛（乳酸堆積）的主因。",
                  formula: "有氧呼吸（粒線體）：C₆H₁₂O₆ ＋ 6 O₂ → 6 CO₂ ＋ 6 H₂O ＋ 大量 ATP（約 32 個）",
                  svgCaption: "[超綱延伸] 有氧呼吸（粒線體高產能）與發酵作用（細胞質低產能）對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有氧呼吸與發酵作用對照圖">
  <defs>
    <marker id="jhbe7-u2-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u2-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 葡萄糖分解：有氧呼吸 vs. 發酵作用</text>
  <rect x="176" y="42" width="128" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">葡萄糖（細胞質）</text>
  <line x1="204" y1="78" x2="124" y2="112" stroke="#059669" stroke-width="2.2" marker-end="url(#jhbe7-u2-m7)"/>
  <line x1="276" y1="78" x2="356" y2="112" stroke="#d97706" stroke-width="2.2" marker-end="url(#jhbe7-u2-m8)"/>
  <rect x="20" y="116" width="208" height="78" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="124" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">有氧呼吸（進入粒線體）</text>
  <text x="124" y="158" text-anchor="middle" font-size="10.5" fill="#065f46">需 O₂ → 產 CO₂ ＋ H₂O</text>
  <text x="124" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">產能極高（約 30–32 ATP）</text>
  <rect x="252" y="116" width="208" height="78" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="356" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">發酵作用（留於細胞質）</text>
  <text x="356" y="158" text-anchor="middle" font-size="10.5" fill="#78350f">無氧 → 乳酸（肌）或酒精（酵母）</text>
  <text x="356" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">產能極低（僅 2 ATP）</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="38" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">破除迷思：植物白天同時進行光合作用與呼吸作用；夜晚無光僅進行呼吸作用！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 小腸絨毛吸收雙路徑：水溶性 vs. 脂溶性",
                  isExtended: true,
                  content:
                    "小腸是人體最主要的消化與吸收器官，內壁布滿皺褶與大量「絨毛」以大幅增加表面積。分解後的小分子養分經絨毛吸收後分兩條路徑運送：「水溶性養分」（葡萄糖、胺基酸、水溶性維生素、水與礦物質）直接進入絨毛內的微血管，匯入肝門靜脈送往肝臟調節；「脂溶性養分」（脂肪酸、甘油與維生素 A、D、E、K）則進入絨毛中央的「乳糜管」（淋巴管），經淋巴循環再匯入靜脈回到心臟。",
                  formula: "水溶性養分 → 微血管 → 肝門靜脈 → 肝臟 ｜ 脂溶性養分 → 乳糜管（淋巴） → 靜脈 → 心臟",
                  svgCaption: "[超綱延伸] 小腸絨毛內微血管（水溶性）與乳糜管（脂溶性）雙路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小腸絨毛雙路徑吸收圖">
  <defs>
    <marker id="jhbe7-u2-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 小腸絨毛吸收雙路徑比較</text>
  <path d="M 76 184 L 76 92 Q 76 52 116 52 Q 156 52 156 92 L 156 184" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <rect x="108" y="82" width="16" height="102" rx="8" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>
  <path d="M 92 184 L 92 84 Q 116 62 140 84 L 140 184" fill="none" stroke="#e11d48" stroke-width="2.2"/>
  <text x="116" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">小腸絨毛縱切</text>
  <rect x="196" y="48" width="264" height="66" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="328" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">路徑一：絨毛微血管（水溶性養分）</text>
  <text x="328" y="90" text-anchor="middle" font-size="10.5" fill="#881337">葡萄糖、胺基酸 → 肝門靜脈 → 肝臟儲存調控</text>
  <text x="328" y="106" text-anchor="middle" font-size="10" fill="#9f1239">飯後肝門靜脈血糖濃度為全身血管最高</text>
  <rect x="196" y="126" width="264" height="66" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="328" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">路徑二：中央乳糜管（脂溶性養分）</text>
  <text x="328" y="168" text-anchor="middle" font-size="10.5" fill="#065f46">脂肪酸、甘油、維生素 A/D/E/K → 淋巴管</text>
  <text x="328" y="184" text-anchor="middle" font-size="10" fill="#065f46">經胸管匯入鎖骨下靜脈 → 右心房</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="38" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">消化起點口訣：澱粉始於口腔、蛋白質始於胃、脂質始於小腸；三者皆在小腸徹底分解吸收</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 剛吃完高糖分早餐後 30 分鐘，人體哪一條血管內的葡萄糖濃度最高？（提示：腸道收完養分先送往哪個器官？）"
            }
          },
          confusions: [
            {
              title: "人體三大消化管起點與消化液酵素對照",
              subtitle: "膽汁不含酵素、胃不分解澱粉是會考超高頻陷阱",
              headers: ["養分種類", "開始分解部位", "最終小分子產物", "參與消化液"],
              rows: [
                ["澱粉（醣類）", "口腔（唾液）", "葡萄糖", "唾液、胰液、腸液"],
                ["蛋白質", "胃（胃液・強酸）", "胺基酸", "胃液、胰液、腸液"],
                ["脂質", "小腸", "脂肪酸＋甘油", "膽汁（僅乳化無酵素）、胰液"]
              ],
              tip: "記住「肝臟製膽汁、膽囊存膽汁、小腸用膽汁」，且膽汁內完全沒有消化酵素！"
            },
            {
              title: "動脈、靜脈、微血管與充氧血辨析",
              subtitle: "血管命名依「進出心臟方向」，非依含氧量！",
              headers: ["血管類型", "血流方向", "管壁與流速", "常見誤區提醒"],
              rows: [
                ["動脈", "離開心臟", "管壁最厚、彈性最佳、流速最快", "肺動脈流的是「減氧血」，非充氧血"],
                ["靜脈", "流回心臟", "管壁較薄、具防逆流瓣膜", "肺靜脈流的是「充氧血」，非減氧血"],
                ["微血管", "連接動脈與靜脈", "僅單層細胞、流速最慢、總截面積最大", "唯一可進行氣體與養分交換的血管"]
              ],
              tip: "口訣：「動離心、靜回心；左心充氧、右心減氧」。只要記得肺循環相反，所有血管含氧量一秒判斷！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u2-q1",
              unitId: "jh7-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・酵素特性",
              stem: "將裝有唾液與澱粉液的甲試管先煮沸 5 分鐘後冷卻至 37°C，乙試管先置於 0°C 冰水 5 分鐘後回溫至 37°C，靜置 20 分鐘後兩管皆滴入本氏液並隔水加熱。結果最可能為何？",
              options: [
                { label: "A", text: "甲維持藍色、乙變為橙紅色" },
                { label: "B", text: "甲變為橙紅色、乙維持藍色" },
                { label: "C", text: "甲、乙兩管皆變為橙紅色" },
                { label: "D", text: "甲、乙兩管皆維持藍色" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "甲試管經 100°C 煮沸，唾液澱粉酶（蛋白質）結構遭破壞而永久失活，冷卻後無法分解澱粉產糖，本氏液維持藍色。",
                  "乙試管在 0°C 僅活性暫停未破壞結構，回溫至 37°C 恢復活性並分解澱粉產生還原糖，本氏液加熱變橙紅色。"
                ],
                conceptBasis: "酵素高溫變性不可逆，低溫暫停活性具可逆性。",
                formula: "煮沸 → 永久失活（藍）；冰浴回溫 → 恢復活性（橙紅）",
                optionAnalysis: {
                  A: "正確！完全反映酵素高溫不可逆、低溫可逆之特性。",
                  B: "將高溫與低溫的影響顛倒。",
                  C: "煮沸後的酵素已變性，冷卻無法恢復活性。",
                  D: "低溫並不會破壞酵素結構，回溫至 37°C 仍可分解澱粉。"
                }
              }
            },
            {
              id: "jh7-1-u2-q2",
              unitId: "jh7-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・光合作用",
              stem: "關於綠色植物進行光合作用的「光反應」與「暗反應（碳反應）」，下列敘述何者正確？",
              options: [
                { label: "A", text: "光反應分解水並釋放氧氣，暗反應消耗二氧化碳合成葡萄糖" },
                { label: "B", text: "光反應消耗二氧化碳，暗反應分解水並釋放氧氣" },
                { label: "C", text: "暗反應完全不需要光反應提供能量，故植物在連續黑暗中可長期合成葡萄糖" },
                { label: "D", text: "光合作用僅在葉片表皮細胞中進行" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "光反應由葉綠素吸光分解 H₂O，釋出 O₂ 並提供能量。",
                  "暗反應利用光反應產生的能量固定 CO₂ 合成葡萄糖。"
                ],
                conceptBasis: "光反應：H₂O → O₂＋能量；暗反應：CO₂＋能量 → 葡萄糖。",
                formula: "O₂ 來自水（光反應）；葡萄糖碳原子來自 CO₂（暗反應）",
                optionAnalysis: {
                  A: "正確！清楚區分兩階段的原料與產物。",
                  B: "將光反應與暗反應的原料及產物對調。",
                  C: "暗反應須依賴光反應提供的能量，長期黑暗無法持續進行。",
                  D: "葉片表皮細胞無葉綠體，光合作用主要在葉肉細胞進行。"
                }
              }
            },
            {
              id: "jh7-1-u2-q3",
              unitId: "jh7-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・維管束環狀剝皮",
              stem: "果農為了讓枝條上方的果實更甜美，常在結果枝條下方進行窄幅「環狀剝皮」（剝除樹皮至形成層外側）。若剝皮過寬且無法癒合，最終導致整棵果樹死亡的關鍵原因為何？",
              options: [
                { label: "A", text: "韌皮部被切斷，葉片製造的養分無法下運至根部，根部死亡後無法吸水" },
                { label: "B", text: "木質部立刻完全被切斷，葉片當天即因缺水乾枯" },
                { label: "C", text: "形成層過度分裂導致樹幹脹裂" },
                { label: "D", text: "氣孔無法開啟，植物停止呼吸作用" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "樹皮內側包含韌皮部，環狀剝皮會切斷韌皮部但暫不傷害內側木質部。",
                  "葉片光合作用產生的養分無法向下運送至根部，根部缺養分枯死後，全株才因無法吸水而死。"
                ],
                conceptBasis: "韌皮部位於外側負責運養分，環狀剝皮先餓死根部再渴死全株。",
                formula: "環狀剝皮 → 斷韌皮部 → 養分不下運 → 根死 → 全株死",
                optionAnalysis: {
                  A: "正確！精準呈現環狀剝皮致死的因果順序。",
                  B: "木質部在內側，環狀剝皮並未切斷木質部。",
                  C: "與形成層分裂無關。",
                  D: "剝皮部位在莖幹，不會直接封閉葉片氣孔。"
                }
              }
            },
            {
              id: "jh7-1-u2-q4",
              unitId: "jh7-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・人體循環",
              stem: "若從右手臂靜脈注射一劑退燒藥水，藥水隨血液循環流經心臟並最終到達腦部微血管發揮作用，則藥水經過心臟各腔室與肺部的正確順序為何？",
              options: [
                { label: "A", text: "右心房 → 右心室 → 肺部 → 左心房 → 左心室" },
                { label: "B", text: "左心房 → 左心室 → 肺部 → 右心房 → 右心室" },
                { label: "C", text: "右心室 → 右心房 → 肺部 → 左心室 → 左心房" },
                { label: "D", text: "右心房 → 左心房 → 右心室 → 左心室" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "手臂靜脈血經上大靜脈先回流至「右心房」，再至「右心室」。",
                  "由右心室經肺動脈送至「肺部」完成肺循環，再由肺靜脈回「左心房」→「左心室」泵入主動脈送達腦部。"
                ],
                conceptBasis: "靜脈回右心房，必經肺循環再由左心室打向全身。",
                formula: "上大靜脈 → 右房 → 右室 → 肺 → 左房 → 左室 → 主動脈 → 腦",
                optionAnalysis: {
                  A: "正確！完全符合體肺循環路徑。",
                  B: "全身靜脈回流入口為右心房，非左心房。",
                  C: "血液由心房流向心室，不可逆流。",
                  D: "心臟左右兩側由中膈完全隔開，血液不會直接由右心房流至左心房。"
                }
              }
            },
            {
              id: "jh7-1-u2-q5",
              unitId: "jh7-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・光合與呼吸淨交換",
              stem: "[超綱延伸] 將一株健康綠色盆栽置於密閉透明玻璃罩內，在白天強光下測得罩內 O₂ 濃度持續上升、CO₂ 濃度下降。關於此時該植物細胞的代謝狀態，下列敘述何者最正確？",
              options: [
                { label: "A", text: "植物同時進行光合作用與呼吸作用，且光合作用速率大於呼吸作用速率" },
                { label: "B", text: "植物白天僅進行光合作用，完全停止呼吸作用" },
                { label: "C", text: "植物此時呼吸作用速率大於光合作用速率" },
                { label: "D", text: "植物僅於葉肉細胞進行呼吸作用，根部細胞白天不呼吸" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "活細胞無論白天黑夜皆需進行呼吸作用（耗 O₂ 產 CO₂）以維持生命所需 ATP。",
                  "白天強光下光合作用（耗 CO₂ 產 O₂）速率遠大於呼吸作用速率，故整體淨表現為釋放 O₂、吸收 CO₂。"
                ],
                conceptBasis: "淨氧氣釋放量 ＝ 光合作用產氧速率 − 呼吸作用耗氧速率。",
                formula: "光合速率 ＞ 呼吸速率 ⇒ 淨釋放 O₂、淨吸收 CO₂",
                optionAnalysis: {
                  A: "正確！活植物全天候呼吸，強光下光合超越呼吸而呈現淨產氧。",
                  B: "活細胞停止呼吸作用即死亡，白天依然持續呼吸。",
                  C: "若呼吸大於光合，罩內應是 CO₂ 上升、O₂ 下降。",
                  D: "根部與所有活細胞一樣全天候都在進行呼吸作用。"
                }
              }
            },
            {
              id: "jh7-1-u2-q6",
              unitId: "jh7-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・小腸絨毛雙路徑",
              stem: "[超綱延伸] 某人午餐攝取富含橄欖油（脂質）與白飯（澱粉）的餐點，經消化後由小腸絨毛吸收。下列哪一組養分最主要透過絨毛中央的「乳糜管（淋巴管）」運送，而非直接進入微血管匯入肝門靜脈？",
              options: [
                { label: "A", text: "脂肪酸、甘油與脂溶性維生素" },
                { label: "B", text: "葡萄糖與胺基酸" },
                { label: "C", text: "葡萄糖與水溶性維生素 C" },
                { label: "D", text: "澱粉與完整蛋白質大分子" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "小腸絨毛吸收分為微血管路徑（水溶性：葡萄糖、胺基酸、水溶性維生素）與乳糜管路徑（脂溶性：脂肪酸、甘油、維生素 A/D/E/K）。",
                  "因此橄欖油分解後的脂肪酸、甘油與脂溶性維生素主要走乳糜管進入淋巴系統。"
                ],
                conceptBasis: "乳糜管負責吸收運送脂溶性養分，微血管負責水溶性養分。",
                formula: "脂溶性（脂肪酸＋甘油） → 乳糜管 → 淋巴循環 → 靜脈",
                optionAnalysis: {
                  A: "正確！脂溶性養分經乳糜管運送。",
                  B: "葡萄糖與胺基酸屬水溶性，直接進入絨毛微血管。",
                  C: "葡萄糖與維生素 C 均為水溶性，走微血管與肝門靜脈。",
                  D: "澱粉與蛋白質為大分子，須先分解成小分子才能被小腸吸收。"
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
          bookLabel: "國中生物",
          track: "生物",
          code: "Ch3",
          title: "神經內分泌協調與人體恆定性",
          subtitle: "中樞神經反射弧、胰島素升糖素腎上腺素、呼吸運動、排泄與體溫血糖水分恆定",
          examTags: ["神經反射弧", "內分泌激素", "血糖恆定", "呼吸運動", "泌尿排泄", "會考必考"],
          summary:
            "理解動物如何透過神經系統（快速短暫）與內分泌系統（緩慢持久）協調反應，掌握中樞神經分工與反射路徑，並整合人體呼吸、排泄、體溫、血糖與水分恆定的負回饋調節機制。",
          seniorBridge: {
            title: "銜接高中：下視丘—腦垂腺軸線與腎元過濾再吸收",
            desc: "七上建立神經反射、血糖激素與泌尿系統概念後，高一及選修生物將深化負回饋內分泌軸線（下視丘→腦垂腺→甲狀腺）與腎元過濾、再吸收及分泌作用。",
            href: "../../bio/index.html"
          },
          lessons: {
            basic: {
              focus: "辨識中樞神經系統（大腦、小腦、腦幹、脊髓）功能分工與意識反應、反射路徑的差異。",
              keyPoints: [
                {
                  heading: "中樞神經系統分工與反射弧路徑",
                  content:
                    "中樞神經包含「腦」與「脊髓」：大腦負責意識、思考、記憶與感覺（左腦控右半身、右腦控左半身）；小腦協調肌肉平衡；腦幹是「生命中樞」，控管呼吸、心跳、體溫及頭頸部反射（如眨眼、吞嚥、瞳孔縮放）；脊髓連接腦與四肢軀幹，並負責頸部以下反射（如手觸熱鍋立刻縮回、膝跳反射）。反應路徑：受器 → 感覺神經元 → 中樞（腦或脊髓）→ 運動神經元 → 動器（肌肉或腺體）。反射不經大腦，可爭取時間保護身體。",
                  formula: "意識反應（經大腦）vs. 頸部以下反射（脊髓中樞：受器→感覺神經→脊髓→運動神經→動器）",
                  svgCaption: "中樞神經四大部位功能分工與手觸熱物縮手反射路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中樞神經分工與縮手反射路徑圖">
  <defs>
    <marker id="jhbe7-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">中樞神經功能分工與反射弧路徑</text>
  <rect x="18" y="42" width="196" height="148" rx="8" fill="#ffffff" stroke="#0284c7"/>
  <text x="116" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">四大中樞核心職責</text>
  <text x="30" y="84" font-size="10.5" font-weight="700" fill="#1d4ed8">大腦：意識思考、感覺運動</text>
  <text x="30" y="106" font-size="10.5" font-weight="700" fill="#047857">小腦：身體平衡、協調肌肉</text>
  <text x="30" y="128" font-size="10.5" font-weight="700" fill="#be123c">腦幹：呼吸心跳（生命中樞）</text>
  <text x="30" y="148" font-size="10" fill="#9f1239">　　　瞳孔縮放、眨眼、吞嚥</text>
  <text x="30" y="172" font-size="10.5" font-weight="700" fill="#b45309">脊髓：四肢反射（縮手、膝跳）</text>
  <rect x="228" y="42" width="234" height="148" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="345" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">手觸熱鍋縮手反射路徑</text>
  <rect x="242" y="76" width="84" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="284" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">皮膚受器</text>
  <rect x="366" y="76" width="84" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="408" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">脊髓中樞</text>
  <rect x="242" y="140" width="84" height="32" rx="6" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="284" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">手臂肌肉</text>
  <rect x="366" y="140" width="84" height="32" rx="6" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="408" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">大腦（後痛）</text>
  <line x1="326" y1="92" x2="362" y2="92" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u3-m1)"/>
  <line x1="388" y1="108" x2="314" y2="138" stroke="#e11d48" stroke-width="2" marker-end="url(#jhbe7-u3-m2)"/>
  <line x1="408" y1="108" x2="408" y2="136" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#jhbe7-u3-m1)"/>
  <g class="svg-anno">
    <rect x="18" y="200" width="444" height="44" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">必考解析：手觸熱鍋會「先縮手（脊髓反射），再感到燙痛（訊號傳到大腦）」</text>
    <text x="240" y="237" text-anchor="middle" font-size="10.5" fill="#713f12">接尺實驗屬「意識反應」（眼→大腦→脊髓→手），經練習可縮短反應時間</text>
  </g>
</svg>`
                },
                {
                  heading: "內分泌系統與主要激素功能",
                  content:
                    "內分泌腺無導管，所分泌的「激素（荷爾蒙）」直接進入血液循環，運送至特定目標器官發揮調節作用，作用較神經緩慢但範圍廣、時間長。重要腺體包括：腦垂腺（分泌生長激素，且調控其他內分泌腺）、甲狀腺（促進細胞代謝與生長發育）、副甲狀腺（調節血鈣濃度）、胰島（分泌胰島素降血糖、升糖素升血糖）、腎上腺（緊急時分泌腎上腺素使心跳呼吸加速、血糖上升、腸胃蠕動減慢）與性腺（調節第二性徵）。",
                  formula: "腦垂腺（主腺）｜ 甲狀腺（代謝）｜ 胰島（血糖）｜ 腎上腺（緊急應變）",
                  svgCaption: "人體主要內分泌腺與血糖／緊急應變激素作用對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人體內分泌激素與血糖調節圖">
  <defs>
    <marker id="jhbe7-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人體血糖恆定：胰島素、升糖素與腎上腺素</text>
  <rect x="172" y="44" width="136" height="36" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">血糖濃度過高（飯後）</text>
  <rect x="172" y="156" width="136" height="36" rx="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="240" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">血糖濃度過低（飢餓）</text>
  <path d="M 308 62 Q 396 62 396 118 Q 396 174 312 174" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#jhbe7-u3-m3)"/>
  <path d="M 172 174 Q 84 174 84 118 Q 84 62 168 62" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#jhbe7-u3-m4)"/>
  <rect x="320" y="92" width="144" height="52" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="392" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">胰島素分泌增加</text>
  <text x="392" y="132" text-anchor="middle" font-size="10" fill="#065f46">血糖 → 肝醣（降血糖）</text>
  <rect x="16" y="92" width="144" height="52" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="88" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">升糖素／腎上腺素</text>
  <text x="88" y="132" text-anchor="middle" font-size="10" fill="#9f1239">肝醣 → 血糖（升血糖）</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">唯一降低血糖的激素：胰島素 ｜ 可升高血糖的激素：升糖素與腎上腺素</text>
    <text x="240" y="238" text-anchor="middle" font-size="10" fill="#475569">胰臟身兼雙職：外分泌「胰液」（經導管入小腸）＋ 內分泌「胰島素／升糖素」（入血液）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "胰臟既是消化腺也是內分泌腺，請問它分泌的「胰液」與「胰島素」在運送途徑上有什麼差別？"
            },
            standard: {
              focus: "掌握人體呼吸運動（肋骨與橫膈肌變化）、含氮廢物排泄（肝轉尿素、腎造尿）與體溫水分恆定。",
              keyPoints: [
                {
                  heading: "人體吸氣與呼氣的胸腔力學機制",
                  content:
                    "肺臟本身沒有肌肉，須靠肋骨與橫膈肌改變胸腔體積來完成呼吸運動。「吸氣」時：肋骨上舉外擴、橫膈收縮下降 → 胸腔體積變大 → 肺內氣壓小於外界大氣壓 → 空氣流入肺泡。「呼氣」時：肋骨下降內縮、橫膈舒張上升 → 胸腔體積變小 → 肺內氣壓大於外界大氣壓 → 空氣排出。控制呼吸頻率的主要刺激物是血液中的「CO₂ 濃度」刺激腦幹呼吸中樞。",
                  formula: "吸氣：肋骨上舉＋橫膈下降 → 胸腔變大 → 肺內壓變小 → 氣體進入",
                  svgCaption: "吸氣與呼氣時肋骨、橫膈移動方向與胸腔氣壓變化對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="吸氣與呼氣呼吸運動力學比較圖">
  <defs>
    <marker id="jhbe7-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhbe7-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">呼吸運動機制：吸氣（左）vs. 呼氣（右）</text>
  <rect x="20" y="42" width="208" height="154" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="124" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">吸氣（胸腔體積變大）</text>
  <line x1="124" y1="68" x2="124" y2="96" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhbe7-u3-m5)"/>
  <ellipse cx="96" cy="118" rx="22" ry="30" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
  <ellipse cx="152" cy="118" rx="22" ry="30" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
  <path d="M 60 162 Q 124 156 188 162" fill="none" stroke="#0369a1" stroke-width="3"/>
  <line x1="124" y1="158" x2="124" y2="176" stroke="#0284c7" stroke-width="2" marker-end="url(#jhbe7-u3-m5)"/>
  <text x="124" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">橫膈收縮下降・肺壓＜大氣壓</text>
  <rect x="252" y="42" width="208" height="154" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="356" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">呼氣（胸腔體積變小）</text>
  <line x1="356" y1="96" x2="356" y2="68" stroke="#e11d48" stroke-width="2.4" marker-end="url(#jhbe7-u3-m6)"/>
  <ellipse cx="332" cy="116" rx="16" ry="24" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8"/>
  <ellipse cx="380" cy="116" rx="16" ry="24" fill="#fecdd3" stroke="#e11d48" stroke-width="1.8"/>
  <path d="M 292 164 Q 356 138 420 164" fill="none" stroke="#be123c" stroke-width="3"/>
  <line x1="356" y1="168" x2="356" y2="150" stroke="#e11d48" stroke-width="2" marker-end="url(#jhbe7-u3-m6)"/>
  <text x="356" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">橫膈舒張上升・肺壓＞大氣壓</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="38" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">因果重點：是「胸腔先擴大」才導致肺膨脹吸氣，而非吸氣把胸腔撐大！</text>
  </g>
</svg>`
                },
                {
                  heading: "含氮廢物排泄與體溫、水分恆定",
                  content:
                    "細胞代謝蛋白質會產生劇毒的「氨」，不同動物演化出不同排除方式：水生單細胞與魚類直接排氨；昆蟲與鳥類轉為不溶於水的「尿酸」隨糞便排出（最省水）；哺乳類（人類）由「肝臟」將氨轉為毒性較低的「尿素」，再由血液送至「腎臟」過濾形成尿液，經輸尿管→膀胱儲存→尿道排出。人體屬內溫動物，天冷時肌肉顫抖產熱、皮膚微血管收縮減少散熱；天熱時流汗蒸發散熱、皮膚微血管擴張。缺水時腦幹觸發口渴並減少排尿。",
                  formula: "肝臟（氨 → 尿素）→ 腎臟（過濾造尿）→ 輸尿管 → 膀胱 → 尿道",
                  svgCaption: "人體含氮廢物轉換排泄路徑與三類動物含氮廢物比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="含氮廢物排泄與泌尿系統路徑圖">
  <defs>
    <marker id="jhbe7-u3-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人體含氮廢物排泄路徑與三類動物對比</text>
  <rect x="18" y="48" width="92" height="58" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="64" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">全身細胞</text>
  <text x="64" y="92" text-anchor="middle" font-size="10" fill="#881337">代謝產生氨</text>
  <line x1="110" y1="77" x2="132" y2="77" stroke="#0f766e" stroke-width="2" marker-end="url(#jhbe7-u3-m7)"/>
  <rect x="136" y="48" width="100" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="186" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">肝臟轉換</text>
  <text x="186" y="92" text-anchor="middle" font-size="10" fill="#78350f">氨 → 尿素</text>
  <line x1="236" y1="77" x2="258" y2="77" stroke="#0f766e" stroke-width="2" marker-end="url(#jhbe7-u3-m7)"/>
  <rect x="262" y="48" width="96" height="58" rx="8" fill="#dcfce7" stroke="#059669"/>
  <text x="310" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">腎臟造尿</text>
  <text x="310" y="92" text-anchor="middle" font-size="10" fill="#065f46">過濾成尿液</text>
  <line x1="358" y1="77" x2="378" y2="77" stroke="#0f766e" stroke-width="2" marker-end="url(#jhbe7-u3-m7)"/>
  <rect x="382" y="48" width="80" height="58" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="422" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">膀胱尿道</text>
  <text x="422" y="92" text-anchor="middle" font-size="10" fill="#1e3a8a">暫存排出</text>
  <rect x="18" y="122" width="444" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="240" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">三類動物主要含氮廢物毒性與耗水量比較</text>
  <text x="92" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">氨（魚／單細胞）</text>
  <text x="92" y="182" text-anchor="middle" font-size="10" fill="#475569">毒性最高・耗水最多</text>
  <text x="240" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">尿素（人類／蛙）</text>
  <text x="240" y="182" text-anchor="middle" font-size="10" fill="#475569">毒性中等・耗水中等</text>
  <text x="388" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">尿酸（鳥／昆蟲）</text>
  <text x="388" y="182" text-anchor="middle" font-size="10" fill="#475569">毒性最低・最省水</text>
  <g class="svg-anno">
    <rect x="18" y="202" width="444" height="42" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">必考陷阱：「排便」是排出未消化殘渣（排遺），不是細胞代謝廢物的「排泄」！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#881337">真正排泄器官：腎臟（尿素水分）、肺臟（CO₂ 水氣）、皮膚汗腺（少量尿素鹽水）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "剛跑完 800 公尺大隊接力，人體呼吸急促的主因是血液中哪一種氣體濃度升高，刺激了哪一個腦部中樞？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中生物：負回饋下視丘—腦垂腺—甲狀腺軸線與腎元尿液形成三步驟。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 負回饋調節：下視丘—腦垂腺—甲狀腺軸",
                  isExtended: true,
                  content:
                    "人體恆定多採「負回饋（Negative Feedback）」機制：當環境寒冷或血中甲狀腺素偏低時，下視丘分泌 TRH 刺激腦垂腺前葉分泌促甲狀腺素（TSH），進而促使甲狀腺分泌甲狀腺素以提高細胞代謝產熱；一旦血中甲狀腺素濃度升高至足夠水準，就會反過來「抑制」下視丘與腦垂腺繼續分泌，避免激素無限飆升。若飲食長期缺碘導致無法合成甲狀腺素，因缺乏負回饋抑制，TSH 持續過高便會造成甲狀腺腫大（大脖子病）。",
                  formula: "下視丘（TRH）→ 腦垂腺（TSH）→ 甲狀腺（甲狀腺素）⊣ 負回饋抑制上游",
                  svgCaption: "[超綱延伸] 下視丘—腦垂腺—甲狀腺負回饋調控軸線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="下視丘腦垂腺甲狀腺負回饋調控圖">
  <defs>
    <marker id="jhbe7-u3-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u3-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 內分泌負回饋：下視丘—腦垂腺—甲狀腺軸</text>
  <rect x="172" y="42" width="136" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">下視丘（分泌 TRH）</text>
  <line x1="240" y1="78" x2="240" y2="100" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u3-m8)"/>
  <rect x="172" y="104" width="136" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="240" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">腦垂腺（分泌 TSH）</text>
  <line x1="240" y1="140" x2="240" y2="162" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u3-m8)"/>
  <rect x="164" y="166" width="152" height="36" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="240" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">甲狀腺（分泌甲狀腺素）</text>
  <path d="M 316 184 L 412 184 L 412 60 L 312 60" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#jhbe7-u3-m9)"/>
  <path d="M 412 122 L 312 122" fill="none" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#jhbe7-u3-m9)"/>
  <text x="412" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c" transform="rotate(-90 426 158)">負回饋抑制</text>
  <g class="svg-anno">
    <text x="74" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">促進代謝產熱</text>
    <rect x="18" y="212" width="444" height="34" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="233" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">缺碘時甲狀腺素不足 → 負回饋減弱 → TSH 居高不下 → 過度刺激甲狀腺腫大</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 腎元尿液形成三步驟與血尿／糖尿判讀",
                  isExtended: true,
                  content:
                    "腎臟由百萬個「腎元」組成，尿液形成分三步驟：1. 過濾作用（絲球體→鮑氏囊）：血漿中的水、葡萄糖、胺基酸與尿素濾出成為濾液，但「血球與大分子血漿蛋白」過大無法濾出；2. 再吸收作用（腎小管）：將全部葡萄糖、胺基酸與約 99% 水分回收回血液；3. 分泌作用：將殘餘藥物、氫離子主動排入腎小管。因此健康人尿液應無血球、無蛋白質、無葡萄糖。",
                  formula: "尿液形成 ＝ 過濾（攔截血球與蛋白）＋ 再吸收（100% 回收葡萄糖）＋ 分泌",
                  svgCaption: "[超綱延伸] 腎元過濾、再吸收與分泌三步驟及濾液成分變化圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="腎元尿液形成三步驟圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 腎元造尿三步驟：過濾・再吸收・分泌</text>
  <rect x="20" y="46" width="136" height="142" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="88" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">1. 過濾作用</text>
  <text x="88" y="88" text-anchor="middle" font-size="10.5" fill="#881337">絲球體 → 鮑氏囊</text>
  <text x="88" y="114" text-anchor="middle" font-size="10.5" fill="#334155">濾出：水、尿素、</text>
  <text x="88" y="132" text-anchor="middle" font-size="10.5" fill="#334155">葡萄糖、無機鹽</text>
  <text x="88" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">攔截：血球與大蛋白</text>
  <text x="88" y="176" text-anchor="middle" font-size="9.5" fill="#9f1239">（受損會出現蛋白尿）</text>
  <rect x="172" y="46" width="136" height="142" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">2. 再吸收作用</text>
  <text x="240" y="88" text-anchor="middle" font-size="10.5" fill="#065f46">腎小管 → 微血管</text>
  <text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#334155">100% 回收葡萄糖、</text>
  <text x="240" y="132" text-anchor="middle" font-size="10.5" fill="#334155">胺基酸與 99% 水分</text>
  <text x="240" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">尿素濃度大幅上升</text>
  <text x="240" y="176" text-anchor="middle" font-size="9.5" fill="#065f46">（過高血糖則成糖尿）</text>
  <rect x="324" y="46" width="136" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="392" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">3. 分泌與集尿</text>
  <text x="392" y="88" text-anchor="middle" font-size="10.5" fill="#075985">微血管 → 腎小管</text>
  <text x="392" y="114" text-anchor="middle" font-size="10.5" fill="#334155">主動排除殘留藥物、</text>
  <text x="392" y="132" text-anchor="middle" font-size="10.5" fill="#334155">H⁺ 與多餘離子</text>
  <text x="392" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">匯入集尿管→輸尿管</text>
  <text x="392" y="176" text-anchor="middle" font-size="9.5" fill="#1e3a8a">形成最終尿液排出</text>
  <g class="svg-anno">
    <rect x="20" y="200" width="440" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">流出腎臟的「腎靜脈」是人體尿素濃度最低的血管；尿液中尿素濃度最高</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#475569">抗利尿激素（ADH）增加時，腎小管與集尿管回收更多水分，尿量變少且變濃</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若健檢尿液常規檢查發現含有大量血球與蛋白質，最可能是腎元哪一個構造受損？"
            }
          },
          confusions: [
            {
              title: "神經系統 vs. 內分泌系統協調特性對照",
              subtitle: "常考「速度、路徑、範圍、持久度」四項比較",
              headers: ["比較項目", "神經系統", "內分泌系統"],
              rows: [
                ["訊息傳遞路徑", "神經元（電訊號與神經傳導物）", "血液循環運送激素（化學物質）"],
                ["反應速度與時間", "極快、作用短暫", "較慢、作用持久"],
                ["作用範圍", "局部特定肌肉或腺體", "範圍較廣（達全身特定目標器官）"],
                ["典型生活例子", "手摸熱水縮回、看到紅燈踩煞車", "青春期發育、飯後胰島素調節血糖"]
              ],
              tip: "記法：神經像「專線電話」（快、準、短）；內分泌像「全城廣播」（慢、廣、久）！"
            },
            {
              title: "人體在「酷熱」vs.「嚴寒」環境的體溫調節反應",
              subtitle: "別把血管收縮／擴張與散熱方向搞反！",
              headers: ["生理反應", "環境炎熱（增加散熱）", "環境寒冷（增加產熱、減少散熱）"],
              rows: [
                ["皮膚表面微血管", "擴張（血流量增加，臉紅散熱）", "收縮（血流量減少，臉色蒼白保溫）"],
                ["汗腺分泌", "增加（汗液蒸發帶走熱量）", "減少（幾乎不出汗）"],
                ["骨骼肌與食慾", "活動減緩、食慾下降", "肌肉顫抖（發抖產熱）、食慾上升"]
              ],
              tip: "口訣：「熱脹（血管擴張）流汗散熱；冷縮（血管收縮）發抖產熱」！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u3-q1",
              unitId: "jh7-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・神經系統",
              stem: "當眼睛突然被強光照射時，瞳孔會立刻縮小以減少進光量。控制這項反射反應的神經中樞位於下列何處？",
              options: [
                { label: "A", text: "腦幹" },
                { label: "B", text: "大腦" },
                { label: "C", text: "小腦" },
                { label: "D", text: "脊髓" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "頭頸部的反射（如瞳孔縮放、眨眼、吞嚥、打噴嚏、分泌唾液）由「腦幹」控制。",
                  "頸部以下的四肢反射（如縮手、膝跳）才由脊髓控制。"
                ],
                conceptBasis: "腦幹掌管呼吸心跳與頭頸部反射，脊髓掌管頸部以下反射。",
                formula: "強光 → 瞳孔縮小 ＝ 頭頸部反射 → 腦幹",
                optionAnalysis: {
                  A: "正確！瞳孔對光反射中樞位於腦幹。",
                  B: "大腦負責意識與感覺，非瞳孔反射中樞。",
                  C: "小腦負責平衡與肌肉協調。",
                  D: "脊髓負責四肢與軀幹（頸部以下）反射。"
                }
              }
            },
            {
              id: "jh7-1-u3-q2",
              unitId: "jh7-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・內分泌",
              stem: "小華深夜走進暗巷時突然被衝出的野狗嚇到，瞬間心跳加速、呼吸急促、手心冒汗且力量倍增跑離現場。此時體內哪一種激素分泌量最可能大幅上升？",
              options: [
                { label: "A", text: "腎上腺素" },
                { label: "B", text: "胰島素" },
                { label: "C", text: "生長激素" },
                { label: "D", text: "副甲狀腺素" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "面對緊急危險、恐懼或憤怒時，腎上腺會大量分泌「腎上腺素」。",
                  "腎上腺素能促使心跳加快、血壓上升、氣管擴張、肝醣分解升高血糖，讓肌肉獲得充足氧氣與能量應變。"
                ],
                conceptBasis: "腎上腺素是人體面對緊急危難的「戰或逃」應變激素。",
                formula: "受驚嚇／緊急狀態 → 腎上腺素↑ → 心跳↑、血糖↑、腸胃蠕動↓",
                optionAnalysis: {
                  A: "正確！完全吻合腎上腺素的緊急生理效應。",
                  B: "胰島素負責飯後降低血糖，非緊急應變激素。",
                  C: "生長激素由腦垂腺分泌，調控長期身高與骨骼成長。",
                  D: "副甲狀腺素主要調節血液中鈣離子濃度。"
                }
              }
            },
            {
              id: "jh7-1-u3-q3",
              unitId: "jh7-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・呼吸運動",
              stem: "利用寶特瓶、Y 形管、小氣球（代表肺）與底部橡皮膜（代表橫膈）製作人體呼吸模型。當用手「向下拉動」底部橡皮膜時，下列敘述何者正確？",
              options: [
                { label: "A", text: "模擬吸氣：瓶內空間變大、瓶內氣壓變小，外界空氣進入使小氣球膨脹" },
                { label: "B", text: "模擬呼氣：瓶內空間變大、瓶內氣壓變大，小氣球縮小" },
                { label: "C", text: "模擬吸氣：瓶內空間變小、瓶內氣壓變大，小氣球膨脹" },
                { label: "D", text: "模擬呼氣：橡皮膜舒張上升，小氣球內空氣被擠出" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "向下拉動底部橡皮膜模擬「橫膈收縮下降」。",
                  "瓶內（胸腔）體積擴大導致內部氣壓低於外界大氣壓，空氣經 Y 形管流入使小氣球（肺）膨脹，即吸氣過程。"
                ],
                conceptBasis: "橫膈下降 → 胸腔體積↑ → 內部氣壓↓ → 吸氣。",
                formula: "拉下橡皮膜 ＝ 橫膈下降 ⇒ 吸氣（氣球脹大）",
                optionAnalysis: {
                  A: "正確！完整對應體積、氣壓與氣球膨脹因果關係。",
                  B: "體積變大時氣壓應變小，且屬吸氣而非呼氣。",
                  C: "向下拉橡皮膜會使瓶內空間變大而非變小。",
                  D: "向下拉是模擬橫膈收縮下降（吸氣），鬆手回彈才是呼氣。"
                }
              }
            },
            {
              id: "jh7-1-u3-q4",
              unitId: "jh7-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・排泄系統",
              stem: "關於人體蛋白質代謝產生之含氮廢物的處理與排出過程，下列配對與敘述何者正確？",
              options: [
                { label: "A", text: "肝臟將毒性高的氨轉變為尿素，再由腎臟過濾形成尿液排出" },
                { label: "B", text: "腎臟將氨轉變為尿素，再由肝臟形成尿液送往膀胱" },
                { label: "C", text: "直腸將食物殘渣排出體外屬於含氮廢物的排泄作用" },
                { label: "D", text: "人體與鳥類相同，皆以不溶於水的尿酸為主要含氮廢物" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "人體細胞分解蛋白質產生的氨先由血液送往「肝臟」轉為尿素。",
                  "尿素再隨血液送至「腎臟」過濾並與多餘水分、鹽類形成尿液排出。"
                ],
                conceptBasis: "肝臟轉氨成尿素；腎臟過濾尿素造尿；排便為排遺非排泄。",
                formula: "氨 →（肝臟）→ 尿素 →（腎臟）→ 尿液",
                optionAnalysis: {
                  A: "正確！清楚區分肝臟轉換與腎臟造尿的分工。",
                  B: "將肝臟與腎臟的功能對調了。",
                  C: "排便排出的是未消化的食物殘渣，屬於「排遺」而非排泄。",
                  D: "人類與哺乳類主要排尿素，鳥類與昆蟲才主要排尿酸。"
                }
              }
            },
            {
              id: "jh7-1-u3-q5",
              unitId: "jh7-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・負回饋內分泌",
              stem: "[超綱延伸] 某山區居民因長期飲食嚴重缺乏「碘」（合成甲狀腺素的必要原料），導致血液中甲狀腺素濃度過低並出現甲狀腺腫大。依據負回饋調節機制，此時患者血液中的「促甲狀腺素（TSH）」濃度與一般健康人相比最可能呈現何種狀態？",
              options: [
                { label: "A", text: "明顯偏高，因為甲狀腺素過低使負回饋抑制減弱，腦垂腺持續大量分泌 TSH" },
                { label: "B", text: "明顯偏低，因為缺碘會直接摧毀腦垂腺細胞" },
                { label: "C", text: "維持完全正常，TSH 不受甲狀腺素濃度影響" },
                { label: "D", text: "降為零，因為甲狀腺腫大會抑制腦垂腺分泌" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "甲狀腺素正常時會負回饋抑制下視丘與腦垂腺分泌 TSH。",
                  "當缺碘造成甲狀腺素無法合成而濃度過低時，對腦垂腺的抑制解除，腦垂腺便不斷分泌過量 TSH，持續刺激甲狀腺增生腫大。"
                ],
                conceptBasis: "負回饋機制：下游產物不足 → 上游刺激激素代償性升高。",
                formula: "缺碘 → 甲狀腺素↓ → 負回饋減弱 → TSH↑↑ → 甲狀腺腫大",
                optionAnalysis: {
                  A: "正確！精準運用下視丘—腦垂腺—甲狀腺負回饋原理。",
                  B: "缺碘影響的是甲狀腺素合成，不會直接摧毀腦垂腺。",
                  C: "TSH 分泌強烈受血中甲狀腺素濃度的負回饋調控。",
                  D: "甲狀腺腫大是 TSH 過高刺激的結果，並非抑制腦垂腺。"
                }
              }
            },
            {
              id: "jh7-1-u3-q6",
              unitId: "jh7-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・腎元造尿",
              stem: "[超綱延伸] 比較健康成年人進入腎臟的「腎動脈」與離開腎臟的「腎靜脈」兩條血管內的血液成分，下列哪一項比較最正確？",
              options: [
                { label: "A", text: "腎靜脈的尿素濃度與含氧量皆低於腎動脈，但兩者血漿蛋白濃度幾乎相同" },
                { label: "B", text: "腎靜脈的尿素濃度高於腎動脈，因為腎臟製造了大量尿素" },
                { label: "C", text: "腎靜脈完全不含葡萄糖，因為葡萄糖全部隨尿液排出" },
                { label: "D", text: "腎靜脈的含氧量高於腎動脈，因為腎臟會進行氣體交換" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "血液流經腎臟時，尿素被濾出形成尿液排出，故腎靜脈尿素濃度大幅降低；同時腎臟細胞耗氧，故腎靜脈含氧量亦較低。",
                  "大分子血漿蛋白無法通過絲球體過濾，葡萄糖雖濾出但經腎小管 100% 再吸收回血液。"
                ],
                conceptBasis: "腎靜脈為全身尿素濃度最低之血管，且屬體循環減氧靜脈血。",
                formula: "腎動脈 → 腎臟（排尿素、耗 O₂、留蛋白）→ 腎靜脈（尿素↓、O₂↓）",
                optionAnalysis: {
                  A: "正確！完全符合腎臟過濾、再吸收與細胞耗氧的生理事實。",
                  B: "尿素是由肝臟製造，腎臟負責將其濾出排除而非製造。",
                  C: "健康人腎小管會將濾液中的葡萄糖 100% 再吸收回血液。",
                  D: "氣體交換充氧僅發生於肺部，流經腎臟後含氧量應下降。"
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
      bookTitle: "國中生物七下：生殖遺傳、演化分類與生態永續",
      units: [
        /* ==================== Unit 4: jh7-2-u1 (Ch4) ==================== */
        {
          id: "jh7-2-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中生物",
          track: "生物",
          code: "Ch4",
          title: "細胞分裂、生殖與孟德爾遺傳法則",
          subtitle: "細胞分裂 vs. 減數分裂、無性與有性生殖、棋盤方格顯隱性、ABO 血型與性別決定",
          examTags: ["減數分裂", "同源染色體", "孟德爾遺傳", "棋盤方格", "ABO血型", "會考必考"],
          summary:
            "從染色體與基因的微觀架構切入，徹底區分細胞分裂（產生體細胞）與減數分裂（產生配子）的染色體變化，熟練無性與有性生殖比較，並運用棋盤方格計算顯隱性遺傳、ABO 血型與人類性別機率。",
          seniorBridge: {
            title: "銜接高中：性聯遺傳、DNA 複製與哈溫平衡",
            desc: "七下建立減數分裂與孟德爾單性狀遺傳基礎後，高中生物將延伸至 X 染色體性聯遺傳（紅綠色盲、血友病）、DNA 半保留複製與族群基因頻率分析。",
            href: "../../bio/index.html"
          },
          lessons: {
            basic: {
              focus: "區分染色體、DNA 與基因的層次關係，並掌握細胞分裂與減數分裂的過程與結果。",
              keyPoints: [
                {
                  heading: "細胞分裂（體細胞）vs. 減數分裂（配子）",
                  content:
                    "生物體細胞的染色體成對存在，稱為「同源染色體」（如人類體細胞有 23 對＝46 條，2n）。「細胞分裂」用於生長、修補與無性生殖：染色體複製 1 次、細胞分裂 1 次，產生 2 個與母細胞染色體數目相同（2n）的子細胞。「減數分裂」用於有性生殖產生配子（精子、卵）：染色體複製 1 次、細胞連續分裂 2 次（第一次分離同源染色體，第二次分離複製染色體），產生 4 個染色體數目減半（n，不含成對同源染色體）的配子，讓受精卵恢復 2n。",
                  formula: "細胞分裂：2n → 2 個 2n（複製 1、分 1）｜ 減數分裂：2n → 4 個 n（複製 1、分 2）",
                  svgCaption: "細胞分裂與減數分裂的染色體複製次數、分裂次數與子細胞數目對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="細胞分裂與減數分裂流程比較圖">
  <defs>
    <marker id="jhbe7-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">細胞分裂（體細胞）vs. 減數分裂（配子）</text>
  <rect x="18" y="42" width="208" height="154" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="122" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">細胞分裂（2n → 2n）</text>
  <circle cx="54" cy="116" r="22" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
  <text x="54" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2n</text>
  <line x1="76" y1="116" x2="112" y2="116" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u4-m1)"/>
  <text x="94" y="106" text-anchor="middle" font-size="9.5" fill="#065f46">複1分1</text>
  <circle cx="152" cy="92" r="20" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="152" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2n</text>
  <circle cx="152" cy="142" r="20" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="152" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2n</text>
  <text x="122" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">產生 2 個相同體細胞（生長修補）</text>
  <rect x="242" y="42" width="220" height="154" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="352" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">減數分裂（2n → n）</text>
  <circle cx="274" cy="116" r="20" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="274" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">2n</text>
  <line x1="294" y1="116" x2="322" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#jhbe7-u4-m2)"/>
  <circle cx="344" cy="94" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="344" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">n</text>
  <circle cx="344" cy="138" r="15" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="344" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">n</text>
  <line x1="360" y1="116" x2="386" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#jhbe7-u4-m2)"/>
  <circle cx="408" cy="82" r="12" fill="#bfdbfe" stroke="#1d4ed8"/>
  <text x="408" y="86" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">n</text>
  <circle cx="408" cy="108" r="12" fill="#bfdbfe" stroke="#1d4ed8"/>
  <text x="408" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">n</text>
  <circle cx="408" cy="134" r="12" fill="#bfdbfe" stroke="#1d4ed8"/>
  <text x="408" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">n</text>
  <circle cx="408" cy="160" r="12" fill="#bfdbfe" stroke="#1d4ed8"/>
  <text x="408" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">n</text>
  <text x="352" y="184" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">產生 4 個減半配子（複1分2）</text>
  <g class="svg-anno">
    <rect x="18" y="206" width="444" height="38" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">必考重點：減數分裂「只複製 1 次、分裂 2 次」，受精卵染色體才不會代代加倍！</text>
  </g>
</svg>`
                },
                {
                  heading: "無性生殖與有性生殖的差異與植物營養器官繁殖",
                  content:
                    "「無性生殖」不經過配子結合，僅靠細胞分裂產生新個體，子代與親代性狀幾乎完全相同（適合快速保存優良品種，但缺乏遺傳變異，環境劇變易遭淘汰），常見方式有分裂生殖（變形蟲）、出芽生殖（酵母菌、水螅）、斷裂生殖（渦蟲）、孢子繁殖（黴菌、蕨類）與植物營養器官繁殖（馬鈴薯塊莖、番薯塊根、落地生根葉、草莓匍匐莖）。「有性生殖」經減數分裂產生配子並受精，子代具遺傳變異，較能適應環境變遷。",
                  formula: "無性生殖（無配子結合・性狀相同）vs. 有性生殖（配子受精・遺傳變異高）",
                  svgCaption: "無性生殖常見方式與有性生殖（受精與遺傳多樣性）對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="無性生殖與有性生殖比較圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">無性生殖 vs. 有性生殖核心特徵對照</text>
  <rect x="18" y="44" width="214" height="148" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="125" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">無性生殖（細胞分裂）</text>
  <text x="32" y="88" font-size="10.5" fill="#78350f">• 分裂生殖：變形蟲、草履蟲</text>
  <text x="32" y="108" font-size="10.5" fill="#78350f">• 出芽生殖：酵母菌、水螅</text>
  <text x="32" y="128" font-size="10.5" fill="#78350f">• 孢子繁殖：黑黴菌、菇類、蕨</text>
  <text x="32" y="148" font-size="10.5" fill="#78350f">• 營養繁殖：塊莖／塊根／葉</text>
  <text x="125" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">優：保留優良性狀｜缺：無變異</text>
  <rect x="248" y="44" width="214" height="148" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="355" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">有性生殖（減數分裂＋受精）</text>
  <text x="262" y="88" font-size="10.5" fill="#065f46">• 動物：精子（n）＋ 卵（n）</text>
  <text x="262" y="108" font-size="10.5" fill="#065f46">• 被子植物：開花授粉→種子</text>
  <text x="262" y="128" font-size="10.5" fill="#065f46">• 子房→果實；胚珠→種子</text>
  <text x="262" y="148" font-size="10.5" fill="#065f46">• 體內受精卵少護幼；體外多</text>
  <text x="355" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">優：遺傳變異大，利於演化適應</text>
  <g class="svg-anno">
    <rect x="18" y="202" width="444" height="42" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">考點提醒：看到「種子播種」必屬有性生殖；看到「扦插、嫁接、組織培養」必屬無性生殖！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#334155">一顆西瓜內有許多種子，代表該西瓜花的子房內原本有許多「胚珠」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "農夫想讓今年種出的特甜高麗菜或無子葡萄維持完全相同的甜度與品質，應該採用種子播種還是營養器官繁殖？為什麼？"
            },
            standard: {
              focus: "熟練孟德爾單性狀顯隱性棋盤方格計算、人類 ABO 血型遺傳與性染色體性別決定機率。",
              keyPoints: [
                {
                  heading: "孟德爾單性狀遺傳與棋盤方格推算",
                  content:
                    "控制同一性狀的等位基因成對位於同源染色體上，顯性以大寫（如 T）表示、隱性以小寫（如 t）表示。只要帶有至少一個顯性基因（TT 或 Tt），表現型即為顯性；必須兩個皆為隱性（tt）才會表現隱性性狀。當兩位皆為異基因型（Tt × Tt）的親代交配時，透過棋盤方格可得子代基因型比例為 TT : Tt : tt ＝ 1 : 2 : 1，表現型比例為「顯性 : 隱性 ＝ 3 : 1」。",
                  formula: "Tt × Tt ⇒ 基因型 TT : Tt : tt ＝ 1 : 2 : 1 ｜ 表現型 顯性 : 隱性 ＝ 3 : 1",
                  svgCaption: "孟德爾單性狀遺傳 Tt × Tt 棋盤方格推導與表現型 3:1 比例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孟德爾遺傳棋盤方格示意圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">孟德爾棋盤方格：Tt × Tt（高莖 × 高莖）</text>
  <rect x="34" y="48" width="180" height="144" rx="6" fill="#ffffff" stroke="#059669" stroke-width="1.6"/>
  <line x1="94" y1="48" x2="94" y2="192" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="154" y1="48" x2="154" y2="192" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="34" y1="96" x2="214" y2="96" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="34" y1="144" x2="214" y2="144" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="64" y="77" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">配子</text>
  <text x="124" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">T</text>
  <text x="184" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="#0284c7">t</text>
  <text x="64" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">T</text>
  <text x="64" y="173" text-anchor="middle" font-size="13" font-weight="700" fill="#0284c7">t</text>
  <rect x="95" y="97" width="58" height="46" fill="#dcfce7"/>
  <rect x="155" y="97" width="58" height="46" fill="#dcfce7"/>
  <rect x="95" y="145" width="58" height="46" fill="#dcfce7"/>
  <rect x="155" y="145" width="58" height="46" fill="#fee2e2"/>
  <text x="124" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">TT</text>
  <text x="184" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">Tt</text>
  <text x="124" y="173" text-anchor="middle" font-size="13" font-weight="700" fill="#047857">Tt</text>
  <text x="184" y="173" text-anchor="middle" font-size="13" font-weight="700" fill="#be123c">tt</text>
  <rect x="238" y="48" width="222" height="144" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="349" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">子代機率統計與反推口訣</text>
  <text x="252" y="98" font-size="11" font-weight="700" fill="#047857">• 基因型比 ＝ TT : Tt : tt ＝ 1 : 2 : 1</text>
  <text x="252" y="122" font-size="11" font-weight="700" fill="#0369a1">• 表現型比 ＝ 高莖 : 矮莖 ＝ 3 : 1</text>
  <text x="252" y="146" font-size="10.5" fill="#be123c">• 「無中生有」必為隱性：</text>
  <text x="252" y="166" font-size="10.5" fill="#334155">　父母皆顯性卻生出隱性子代，</text>
  <text x="252" y="184" font-size="10.5" fill="#334155">　代表父母必皆為異基因型 Tt！</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">測交快速記：Tt × tt → 顯性 : 隱性 ＝ 1 : 1（50% 各半）</text>
  </g>
</svg>`
                },
                {
                  heading: "人類 ABO 血型遺傳與性染色體性別決定",
                  content:
                    "人類 ABO 血型屬於複等位基因遺傳，由 Iᴬ、Iᴮ（兩者對 i 皆為顯性，且彼此為等顯性）與 i（隱性）三種基因決定，共 6 種基因型對應 4 種血型：A 型（IᴬIᴬ、Iᴬi）、B 型（IᴮIᴮ、Iᴮi）、AB 型（IᴬIᴮ）、O 型（ii）。人類 23 對染色體含 22 對體染色體＋1 對性染色體（女性 XX、男性 XY）；母親卵子必帶 X，父親精子帶 X 或 Y 各占 1/2，故生男生女由父親精子決定，且「每一胎」生男或生女的獨立機率恆為 1/2。",
                  formula: "A 型（IᴬIᴬ/Iᴬi）｜ B 型（IᴮIᴮ/Iᴮi）｜ AB 型（IᴬIᴮ）｜ O 型（ii）｜ 每胎生男機率 ＝ 1/2",
                  svgCaption: "人類 ABO 血型基因型對照表與性別決定（XX × XY）機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ABO血型與性別決定示意圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">人類 ABO 血型基因型與性染色體性別決定</text>
  <rect x="18" y="44" width="230" height="148" rx="8" fill="#ffffff" stroke="#e11d48"/>
  <text x="133" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">ABO 血型（Iᴬ、Iᴮ 等顯性，i 隱性）</text>
  <text x="32" y="90" font-size="11" font-weight="700" fill="#be123c">• A 型：IᴬIᴬ 或 Iᴬi</text>
  <text x="32" y="114" font-size="11" font-weight="700" fill="#1d4ed8">• B 型：IᴮIᴮ 或 Iᴮi</text>
  <text x="32" y="138" font-size="11" font-weight="700" fill="#7c3aed">• AB 型：IᴬIᴮ（僅一種）</text>
  <text x="32" y="162" font-size="11" font-weight="700" fill="#047857">• O 型：ii（僅一種）</text>
  <text x="133" y="184" text-anchor="middle" font-size="10" fill="#475569">例：Iᴬi × Iᴮi 四種血型各 1/4</text>
  <rect x="262" y="44" width="200" height="148" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="362" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">人類性別決定（XX × XY）</text>
  <text x="362" y="90" text-anchor="middle" font-size="11" fill="#1e3a8a">母（44＋XX）→ 卵皆 22＋X</text>
  <text x="362" y="112" text-anchor="middle" font-size="11" fill="#1e3a8a">父（44＋XY）→ 22＋X 或 22＋Y</text>
  <rect x="278" y="126" width="76" height="36" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="316" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#9d174d">XX 女 1/2</text>
  <rect x="370" y="126" width="76" height="36" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="408" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">XY 男 1/2</text>
  <text x="362" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">獨立事件：生第三胎仍各 1/2</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">必考組合機率：「生出 O 型男孩」機率 ＝（O 型機率）×（生男機率 1/2）！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "父親為 A 型（Iᴬi）、母親為 B 型（Iᴮi），他們下一胎生出「AB 型女孩」的機率是多少？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中生物：X 染色體性聯遺傳（紅綠色盲）與突變、遺傳工程應用。",
              keyPoints: [
                {
                  heading: "[超綱延伸] X 染色體隱性性聯遺傳（紅綠色盲與血友病）",
                  isExtended: true,
                  content:
                    "紅綠色盲與血友病的致病基因（如 Xʰ）位於 X 染色體上，且 Y 染色體上無對應等位基因。女性具兩條 X 染色體，須兩條皆帶隱性基因（XʰXʰ）才會發病，帶一條者為視覺正常的「帶因者（XᴴXʰ）」；男性僅有一條 X 染色體，只要從母親遺傳到一條 Xʰ（即 XʰY）就會發病，因此這類隱性性聯遺傳疾病在族群中「男性發病率顯著高於女性」，且父親的 X 染色體只傳給女兒、絕不傳給兒子。",
                  formula: "男性患者（XʰY）＞ 女性患者（XʰXʰ）｜ 母親帶因（XᴴXʰ）× 正常父（XᴴY）⇒ 兒子發病率 1/2、女兒 0",
                  svgCaption: "[超綱延伸] 紅綠色盲（X 染色體隱性性聯遺傳）親代傳遞路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="X染色體性聯遺傳紅綠色盲示意圖">
  <defs>
    <marker id="jhbe7-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] X 染色體隱性性聯遺傳（紅綠色盲）</text>
  <rect x="76" y="44" width="136" height="42" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="144" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">正常父親：XᴴY</text>
  <text x="144" y="79" text-anchor="middle" font-size="10" fill="#1e3a8a">Y 傳給子、Xᴴ 傳給女</text>
  <rect x="268" y="44" width="136" height="42" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="336" y="63" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">帶因母親：XᴴXʰ</text>
  <text x="336" y="79" text-anchor="middle" font-size="10" fill="#831843">視覺正常但帶色盲基因</text>
  <line x1="144" y1="86" x2="90" y2="120" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhbe7-u4-m3)"/>
  <line x1="144" y1="86" x2="290" y2="120" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhbe7-u4-m3)"/>
  <line x1="336" y1="86" x2="190" y2="120" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhbe7-u4-m3)"/>
  <line x1="336" y1="86" x2="390" y2="120" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#jhbe7-u4-m3)"/>
  <rect x="24" y="124" width="100" height="58" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="74" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">XᴴXᴴ</text>
  <text x="74" y="168" text-anchor="middle" font-size="10" fill="#065f46">正常女兒</text>
  <rect x="136" y="124" width="100" height="58" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="186" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">XᴴXʰ</text>
  <text x="186" y="168" text-anchor="middle" font-size="10" fill="#78350f">帶因女兒（正常）</text>
  <rect x="248" y="124" width="100" height="58" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="298" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">XᴴY</text>
  <text x="298" y="168" text-anchor="middle" font-size="10" fill="#065f46">正常兒子</text>
  <rect x="360" y="124" width="100" height="58" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="410" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">XʰY</text>
  <text x="410" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">色盲兒子！</text>
  <g class="svg-anno">
    <rect x="18" y="198" width="444" height="44" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">交叉遺傳規律：若母親為色盲（XʰXʰ），所生兒子「100% 必為色盲」；</text>
    <text x="240" y="235" text-anchor="middle" font-size="10.5" fill="#881337">若女兒為色盲（XʰXʰ），其父親「100% 必為色盲（XʰY）」！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 突變遺傳條件與重組 DNA 生物技術",
                  isExtended: true,
                  content:
                    "基因或染色體發生改變稱為「突變」，自然突變機率極低，但紫外線、X 光與亞硝酸等誘變劑會大幅提高突變率；唯有發生在「生殖細胞（精子、卵）」的突變才會遺傳給下一代，體細胞突變（如皮膚曬傷致癌）不會遺傳給子女。現代「基因轉殖技術」可將人類胰島素基因接入細菌質體，讓細菌大量合成人類胰島素救治糖尿病患；「複製動物（如桃莉羊）」則是將體細胞核植入去核卵細胞，屬於無性生殖，遺傳特徵與提供「細胞核」的個體相同。",
                  formula: "生殖細胞突變 → 可遺傳 ｜ 體細胞突變 → 不遺傳 ｜ 複製羊性狀 ＝ 核供體親代",
                  svgCaption: "[超綱延伸] 複製動物核移植（桃莉羊）與細菌重組 DNA 生產胰島素示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核移植複製動物與基因轉殖示意圖">
  <defs>
    <marker id="jhbe7-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 複製羊核移植與基因轉殖技術</text>
  <rect x="18" y="44" width="222" height="148" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="129" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">複製羊（無性生殖・核移植）</text>
  <rect x="30" y="76" width="90" height="36" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="75" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">甲羊：體細胞核</text>
  <rect x="136" y="76" width="90" height="36" rx="6" fill="#ffffff" stroke="#0284c7"/>
  <text x="181" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">乙羊：去核卵</text>
  <line x1="129" y1="112" x2="129" y2="136" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u4-m4)"/>
  <rect x="44" y="140" width="170" height="40" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="129" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">植入丙羊（代理孕母）子宮</text>
  <text x="129" y="174" text-anchor="middle" font-size="10" fill="#14532d">生出小羊性狀同「甲羊」</text>
  <rect x="252" y="44" width="210" height="148" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="357" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">基因轉殖（重組 DNA）</text>
  <circle cx="300" cy="112" r="24" fill="#ffffff" stroke="#2563eb" stroke-width="2" stroke-dasharray="10 3"/>
  <text x="300" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">細菌質體</text>
  <line x1="326" y1="112" x2="358" y2="112" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u4-m4)"/>
  <rect x="364" y="92" width="86" height="42" rx="6" fill="#dbeafe" stroke="#1d4ed8"/>
  <text x="407" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">大量量產</text>
  <text x="407" y="126" text-anchor="middle" font-size="10" fill="#1e3a8a">人類胰島素</text>
  <text x="357" y="168" text-anchor="middle" font-size="10.5" fill="#1e3a8a">接入人類基因 → 細菌轉譯蛋白</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">必考判斷：複製動物決定毛色與性別的是「細胞核供體」，代理孕母僅提供發育養分！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若一對視覺完全正常的夫妻生出一位紅綠色盲兒子，請問這個色盲基因是來自父親還是母親？"
            }
          },
          confusions: [
            {
              title: "細胞分裂 vs. 減數分裂關鍵數據比較",
              subtitle: "會考常考「染色體複製次數、分裂次數與子細胞含同源染色體與否」",
              headers: ["比較項目", "細胞分裂（體細胞）", "減數分裂（配子）"],
              rows: [
                ["染色體複製次數", "1 次", "1 次（不是 2 次！）"],
                ["細胞分裂次數", "1 次", "連續分裂 2 次"],
                ["產生子細胞數與染色體", "2 個，皆為 2n（與母細胞相同）", "4 個，皆為 n（數目減半）"],
                ["子細胞有無同源染色體", "有（成對存在）", "無（同源染色體已分離）"]
              ],
              tip: "最大陷阱：減數分裂染色體一樣「只複製 1 次」，分裂 2 次才讓染色體減半！"
            },
            {
              title: "人類體細胞 vs. 精子／卵子染色體組成",
              subtitle: "區分「總條數、對數與性染色體寫法」",
              headers: ["細胞類型", "染色體總數", "體染色體＋性染色體寫法"],
              rows: [
                ["男性體細胞（如皮膚）", "46 條（23 對）", "44 ＋ XY（22 對體＋1 對性）"],
                ["女性體細胞（如口腔）", "46 條（23 對）", "44 ＋ XX（22 對體＋1 對性）"],
                ["人類精子（配子）", "23 條（不成對）", "22 ＋ X 或 22 ＋ Y（各 1/2）"],
                ["人類卵細胞（配子）", "23 條（不成對）", "22 ＋ X（100% 帶 X）"]
              ],
              tip: "切記！人類成熟的紅血球「沒有細胞核」，故不含染色體；體細胞才含 23 對（46 條）！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u1-q1",
              unitId: "jh7-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・減數分裂",
              stem: "某種哺乳動物的肌肉細胞含有 36 條染色體（18 對）。則該動物的「受精卵」與「成熟精子」內的染色體數目依序為何？",
              options: [
                { label: "A", text: "受精卵 36 條、精子 18 條" },
                { label: "B", text: "受精卵 72 條、精子 36 條" },
                { label: "C", text: "受精卵 18 條、精子 18 條" },
                { label: "D", text: "受精卵 36 條、精子 9 條" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "肌肉細胞屬體細胞（2n ＝ 36 條），精子經減數分裂染色體減半（n ＝ 18 條）。",
                  "精子（18 條）與卵（18 條）結合形成受精卵，染色體恢復為 2n ＝ 36 條。"
                ],
                conceptBasis: "體細胞與受精卵皆為 2n，配子（精子、卵）為 n。",
                formula: "精子 n ＝ 18；受精卵 ＝ 18 ＋ 18 ＝ 36（2n）",
                optionAnalysis: {
                  A: "正確！配子減半為 18 條，受精卵恢復為 36 條。",
                  B: "未經減數分裂才會導致受精卵加倍為 72 條。",
                  C: "受精卵為精卵結合後的 2n，非 18 條。",
                  D: "精子僅減半一次為 18 條，不會減為 9 條。"
                }
              }
            },
            {
              id: "jh7-2-u1-q2",
              unitId: "jh7-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・無性生殖",
              stem: "下列哪一種生物的繁殖方式屬於「有性生殖」，因此產生的子代與親代之間具有較高的遺傳變異？",
              options: [
                { label: "A", text: "將木瓜果實內的黑色種子播種發芽長成新植株" },
                { label: "B", text: "將落地生根的葉片平放於濕土上長出新芽" },
                { label: "C", text: "利用馬鈴薯塊莖上的芽眼切塊種植" },
                { label: "D", text: "將名貴蘭花的生長點進行組織培養大量繁殖" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "種子是由花朵經授粉、精卵受精後由胚珠發育而成，屬於「有性生殖」。",
                  "葉片繁殖、塊莖繁殖與組織培養皆不經配子結合，屬於無性生殖。"
                ],
                conceptBasis: "種子繁殖屬有性生殖；營養器官繁殖與組織培養屬無性生殖。",
                formula: "種子 ＝ 授粉受精產物 ⇒ 有性生殖",
                optionAnalysis: {
                  A: "正確！種子繁殖經由減數分裂與受精，屬有性生殖。",
                  B: "落地生根葉片繁殖屬營養器官無性生殖。",
                  C: "馬鈴薯塊莖屬營養器官無性生殖。",
                  D: "組織培養僅行細胞分裂，屬無性生殖。"
                }
              }
            },
            {
              id: "jh7-2-u1-q3",
              unitId: "jh7-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・孟德爾遺傳",
              stem: "人類捲舌為顯性（R），不捲舌為隱性（r）。一對皆能捲舌的夫妻生下了一位不能捲舌的兒子。若他們計畫再生第二胎，則第二胎為「能捲舌的女兒」的機率是多少？",
              options: [
                { label: "A", text: "3/8" },
                { label: "B", text: "3/4" },
                { label: "C", text: "1/4" },
                { label: "D", text: "1/8" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "夫妻皆能捲舌卻生出不捲舌（rr）兒子，代表夫妻基因型必皆為 Rr。",
                  "Rr × Rr 子代中能捲舌（RR、Rr）機率為 3/4；生女兒機率為 1/2。",
                  "兩獨立事件同時發生機率 ＝ 3/4 × 1/2 ＝ 3/8。"
                ],
                conceptBasis: "顯性親代生隱性子代必為 Rr × Rr；複合機率採相乘法。",
                formula: "3/4（捲舌） × 1/2（女孩） ＝ 3/8",
                optionAnalysis: {
                  A: "正確！3/4 × 1/2 ＝ 3/8。",
                  B: "3/4 忘記乘上生女兒的機率 1/2。",
                  C: "1/4 是生出不捲舌孩子的機率，未考慮性別與捲舌條件。",
                  D: "1/8 是生出「不捲舌女兒」的機率（1/4 × 1/2）。"
                }
              }
            },
            {
              id: "jh7-2-u1-q4",
              unitId: "jh7-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・ABO血型",
              stem: "已知小明的血型為 O 型，其母親為 A 型、父親為 B 型。若父母再生下一胎，請問這名弟妹的血型可能有哪些？且為「B 型」的機率是多少？",
              options: [
                { label: "A", text: "A、B、AB、O 四種皆可能，B 型機率為 1/4" },
                { label: "B", text: "僅可能為 A 型或 B 型，B 型機率為 1/2" },
                { label: "C", text: "僅可能為 AB 型或 O 型，B 型機率為 0" },
                { label: "D", text: "四種皆可能，B 型機率為 1/2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "小明為 O 型（ii），分別從父母各獲得一個 i 基因，因此母親必為 Iᴬi、父親必為 Iᴮi。",
                  "Iᴬi × Iᴮi 棋盤方格產生 IᴬIᴮ（AB）、Iᴬi（A）、Iᴮi（B）、ii（O）各占 1/4。"
                ],
                conceptBasis: "Iᴬi × Iᴮi 可生出全部四種 ABO 血型，且各占 1/4。",
                formula: "Iᴬi × Iᴮi ⇒ AB : A : B : O ＝ 1 : 1 : 1 : 1",
                optionAnalysis: {
                  A: "正確！四種血型均可能且各為 1/4。",
                  B: "未考慮 IᴬIᴮ（AB 型）與 ii（O 型）的組合。",
                  C: "Iᴬ 與 i、Iᴮ 與 i 組合仍會生出 A 型與 B 型。",
                  D: "四種血型均分，B 型機率為 1/4 而非 1/2。"
                }
              }
            },
            {
              id: "jh7-2-u1-q5",
              unitId: "jh7-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・性聯遺傳",
              stem: "[超綱延伸] 紅綠色盲為 X 染色體隱性性聯遺傳（正常 Xᴴ、色盲 Xʰ）。若母親為紅綠色盲患者，父親視覺正常，則關於他們所生子女的視覺狀況，下列敘述何者正確？",
              options: [
                { label: "A", text: "所生兒子 100% 為紅綠色盲，所生女兒 100% 視覺正常（皆為帶因者）" },
                { label: "B", text: "所生女兒 100% 為紅綠色盲，所生兒子 100% 視覺正常" },
                { label: "C", text: "無論兒子或女兒，罹患紅綠色盲的機率皆為 1/2" },
                { label: "D", text: "所有子女皆為視覺正常且完全不帶色盲基因" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "母親為色盲，基因型必為 XʰXʰ（卵細胞 100% 帶 Xʰ）；父親正常，基因型為 XᴴY。",
                  "生兒子時獲得母親的 Xʰ 與父親的 Y → XʰY（100% 色盲）；生女兒時獲得母親的 Xʰ 與父親的 Xᴴ → XᴴXʰ（100% 視覺正常之帶因者）。"
                ],
                conceptBasis: "母 XʰXʰ × 父 XᴴY ⇒ 兒子全色盲（XʰY）、女兒全帶因正常（XᴴXʰ）。",
                formula: "XʰXʰ × XᴴY ⇒ 女 XᴴXʰ（正常）、男 XʰY（色盲）",
                optionAnalysis: {
                  A: "正確！完整符合 X 染色體交叉遺傳規律。",
                  B: "將兒子與女兒的遺傳結果完全顛倒。",
                  C: "男女發病率並非各 1/2，而是兒子 100%、女兒 0%。",
                  D: "母親必然將 Xʰ 傳給每位子女，不可能無人帶因。"
                }
              }
            },
            {
              id: "jh7-2-u1-q6",
              unitId: "jh7-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・複製動物技術",
              stem: "[超綱延伸] 科學家進行複製羊實驗：取出「白臉甲母羊」的乳腺細胞核，植入「黑臉乙母羊」已去除細胞核的卵細胞中，再將發育的早期胚胎植入「棕臉丙母羊」的子宮內懷孕分娩。生出的小羊其性別與臉部毛色最可能與哪一隻羊相同？",
              options: [
                { label: "A", text: "雌性、白臉（與提供細胞核的甲母羊相同）" },
                { label: "B", text: "雌性、黑臉（與提供去核卵的乙母羊相同）" },
                { label: "C", text: "雌性、棕臉（與代孕分娩的丙母羊相同）" },
                { label: "D", text: "黑白花臉（同時表現甲羊與乙羊的性狀）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "控制生物主要遺傳性狀（臉色、性別）的染色體與基因位於「細胞核」內。",
                  "因此生出的複製羊基因組幾乎完全來自提供細胞核的白臉甲母羊，故為雌性白臉。"
                ],
                conceptBasis: "核移植複製動物屬無性生殖，主要遺傳性狀由細胞核供體決定。",
                formula: "遺傳主控 ＝ 細胞核供體（甲母羊：雌性、白臉）",
                optionAnalysis: {
                  A: "正確！細胞核含絕大部分 DNA，決定毛色與性別。",
                  B: "乙母羊的卵細胞核已移除，僅提供細胞質與粒線體。",
                  C: "丙母羊為代理孕母，僅提供胎兒發育場所與養分，不提供核基因。",
                  D: "未經過乙羊核基因受精，不會呈現甲乙混合性狀。"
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
          bookLabel: "國中生物",
          track: "生物",
          code: "Ch5",
          title: "生物演化、化石證據與五界分類系統",
          subtitle: "達爾文天擇說、拉馬克用進廢退、地層化石演替、二名法學名與五界動植物分類",
          examTags: ["天擇說", "化石地層", "學名二名法", "五界分類", "動植物分類", "會考必考"],
          summary:
            "理解達爾文「天擇說」如何透過個體差異、過度繁殖、生存競爭與適者生存推動演化，認識化石與地質年代的演化證據，熟練林奈二名法與「界門綱目科屬種」分類階層，並掌握五界與動植物主要分類特徵。",
          seniorBridge: {
            title: "銜接高中：三域系統、分子親緣樹與種化機制",
            desc: "七下掌握天擇演化與五界分類後，高中生物將擴展至「三域系統（真細菌、古細菌、真核生物）」、DNA 序列親緣關係樹與地理隔離種化機制。",
            href: "../../bio/index.html"
          },
          lessons: {
            basic: {
              focus: "區分達爾文天擇說與拉馬克用進廢退說的核心差異，並認識地層化石紀錄。",
              keyPoints: [
                {
                  heading: "達爾文天擇說四步驟 vs. 用進廢退說",
                  content:
                    "拉馬克主張「用進廢退說」（認為長頸鹿因努力伸長脖子而變長，且此後天特徵可遺傳給下一代），但現代遺傳學證實後天鍛鍊的體細胞改變不會遺傳。達爾文提出「天擇說」，核心四步驟為：1. 個體差異（原本族群中就同時存在長頸與短頸的遺傳變異）；2. 過度繁殖；3. 生存競爭（高樹葉資源有限）；4. 適者生存（長頸個體較易存活並繁衍，數代後長頸比例大幅提高）。注意：環境「只負責篩選」，不會為了適應環境而定向誘發有利突變！",
                  formula: "天擇四步驟：個體差異 → 過度繁殖 → 生存競爭 → 適者生存（環境是篩選者，非突變製造者）",
                  svgCaption: "達爾文天擇說（族群原有變異受環境篩選）演化過程示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="達爾文天擇說演化四步驟流程圖">
  <defs>
    <marker id="jhbe7-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">達爾文「天擇說」演化機制（以抗藥性細菌為例）</text>
  <rect x="18" y="46" width="132" height="132" rx="8" fill="#ffffff" stroke="#059669"/>
  <text x="84" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">1. 原有個體差異</text>
  <circle cx="52" cy="96" r="9" fill="#93c5fd" stroke="#2563eb"/>
  <circle cx="82" cy="96" r="9" fill="#93c5fd" stroke="#2563eb"/>
  <circle cx="112" cy="96" r="9" fill="#f87171" stroke="#dc2626"/>
  <circle cx="66" cy="124" r="9" fill="#93c5fd" stroke="#2563eb"/>
  <circle cx="98" cy="124" r="9" fill="#93c5fd" stroke="#2563eb"/>
  <text x="84" y="152" text-anchor="middle" font-size="10" fill="#334155">原本已含少數</text>
  <text x="84" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">紅：抗藥性突變菌</text>
  <line x1="150" y1="112" x2="170" y2="112" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u5-m1)"/>
  <rect x="174" y="46" width="132" height="132" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">2. 環境選擇（投藥）</text>
  <circle cx="208" cy="100" r="9" fill="#e2e8f0" stroke="#94a3b8" stroke-dasharray="2 2"/>
  <circle cx="240" cy="100" r="9" fill="#f87171" stroke="#dc2626"/>
  <circle cx="272" cy="100" r="9" fill="#e2e8f0" stroke="#94a3b8" stroke-dasharray="2 2"/>
  <text x="240" y="136" text-anchor="middle" font-size="10" fill="#78350f">抗生素殺死無抗藥菌</text>
  <text x="240" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">抗藥性個體存活下來</text>
  <line x1="306" y1="112" x2="326" y2="112" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u5-m1)"/>
  <rect x="330" y="46" width="132" height="132" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="396" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">3. 繁衍演化結果</text>
  <circle cx="364" cy="96" r="9" fill="#f87171" stroke="#dc2626"/>
  <circle cx="394" cy="96" r="9" fill="#f87171" stroke="#dc2626"/>
  <circle cx="424" cy="96" r="9" fill="#f87171" stroke="#dc2626"/>
  <circle cx="378" cy="124" r="9" fill="#f87171" stroke="#dc2626"/>
  <circle cx="410" cy="124" r="9" fill="#f87171" stroke="#dc2626"/>
  <text x="396" y="152" text-anchor="middle" font-size="10" fill="#881337">後代幾乎全為</text>
  <text x="396" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">抗藥性菌株（演化）</text>
  <g class="svg-anno">
    <rect x="18" y="194" width="444" height="48" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">會考破題：不是「抗生素讓細菌產生抗藥性」，而是「原本就有抗藥菌，抗生素把它篩出來」！</text>
    <text x="240" y="233" text-anchor="middle" font-size="10" fill="#334155">化石證據：古生代（三葉蟲／魚類）→ 中生代（恐龍／菊石／裸子）→ 新生代（哺乳類／被子）</text>
  </g>
</svg>`
                },
                {
                  heading: "林奈二名法學名與分類七階層",
                  content:
                    "生物分類由大到小分為七階層：「界、門、綱、目、科、屬、種」。階層越低（越靠近「種」），包含生物種類越少、彼此親緣關係越近、共同特徵越多。「同種」定義為在自然狀態下能交配並產生「具生殖能力後代」的生物（例：馬與驢交配生出無生殖力的騾，故馬與驢不同種）。林奈建立「二名法」拉丁文學名＝「屬名（首字大寫）＋種小名（全小寫）」，印刷採斜體或加底線；只要「屬名」相同，代表兩者同屬，親緣關係極近。",
                  formula: "分類七階層：界 ＞ 門 ＞ 綱 ＞ 目 ＞ 科 ＞ 屬 ＞ 種 ｜ 學名 ＝ 屬名（大寫開頭）＋ 種小名（小寫）",
                  svgCaption: "分類七階層包含範圍與林奈二名法學名判讀規則示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生物分類七階層與二名法學名規則圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">分類七階層與林奈二名法學名判讀</text>
  <rect x="20" y="44" width="196" height="148" rx="8" fill="#ffffff" stroke="#0284c7"/>
  <text x="118" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">界 → 種（由大到小）</text>
  <polygon points="38,76 198,76 142,178 94,178" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
  <text x="118" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">界・門・綱</text>
  <text x="118" y="114" text-anchor="middle" font-size="10" fill="#0369a1">種類多、親緣遠</text>
  <text x="118" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">目・科・屬</text>
  <text x="118" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">種（最親近）</text>
  <rect x="232" y="44" width="228" height="148" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="346" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">二名法學名拆解範例</text>
  <rect x="248" y="76" width="90" height="44" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="293" y="96" text-anchor="middle" font-size="12" font-weight="700" font-style="italic" fill="#1e40af">Canis</text>
  <text x="293" y="113" text-anchor="middle" font-size="9.5" fill="#1e3a8a">屬名（首字大寫）</text>
  <rect x="350" y="76" width="94" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="397" y="96" text-anchor="middle" font-size="12" font-weight="700" font-style="italic" fill="#92400e">lupus</text>
  <text x="397" y="113" text-anchor="middle" font-size="9.5" fill="#78350f">種小名（全小寫）</text>
  <text x="346" y="142" text-anchor="middle" font-size="10.5" fill="#065f46">Canis lupus（狼）與 Canis latrans（郊狼）</text>
  <text x="346" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">屬名相同 ⇒ 同屬、同科、同目、同綱！</text>
  <text x="346" y="178" text-anchor="middle" font-size="10" fill="#be123c">僅種小名相同不代表親緣近！</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="40" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">會考必考：同「屬」必同「科、目、綱、門、界」；吉娃娃與黃金獵犬可生有生殖力後代 → 同種！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "三種植物學名分別為甲（Prunus mume）、乙（Prunus persica）、丙（Morus alba），哪兩種親緣關係最近？為什麼？"
            },
            standard: {
              focus: "掌握五界分類系統特徵（含病毒非五界）以及植物界四大類群、動物界主要門綱特徵。",
              keyPoints: [
                {
                  heading: "五界分類系統與病毒定位",
                  content:
                    "現生生物分為五界：1. 原核生物界（細菌、藍綠菌：唯一「無核膜」的原核生物）；2. 原生生物界（藻類、原生動物、黏菌：最簡單真核生物，多單細胞或構造簡單）；3. 真菌界（酵母菌、黴菌、菇類：具幾丁質細胞壁、無葉綠體、多由菌絲組成，行異營分解）；4. 植物界（苔蘚、蕨類、裸子、被子：具葉綠體行光合作用、纖維素細胞壁）；5. 動物界（無細胞壁、多細胞異營）。注意：「病毒」不具細胞構造，僅由蛋白質外殼與遺傳物質組成，須寄生在活細胞內才能繁殖，不屬於五界任何一界！",
                  formula: "五界：原核（無核膜）｜ 原生（簡真核）｜ 真菌（菌絲無葉綠體）｜ 植物 ｜ 動物 ｜ 病毒不屬五界",
                  svgCaption: "五界分類系統核心鑑別樹（核膜、細胞壁、葉綠體與菌絲）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五界分類系統鑑別樹狀圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">生物五界核心分類特徵對照</text>
  <rect x="16" y="44" width="84" height="142" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="58" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">原核生物界</text>
  <text x="58" y="88" text-anchor="middle" font-size="10" fill="#78350f">無核膜</text>
  <text x="58" y="108" text-anchor="middle" font-size="10" fill="#78350f">細菌</text>
  <text x="58" y="128" text-anchor="middle" font-size="10" fill="#78350f">藍綠菌</text>
  <text x="58" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">唯一原核</text>
  <rect x="108" y="44" width="84" height="142" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="150" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">原生生物界</text>
  <text x="150" y="88" text-anchor="middle" font-size="10" fill="#075985">最簡真核</text>
  <text x="150" y="108" text-anchor="middle" font-size="10" fill="#075985">藻類(昆布)</text>
  <text x="150" y="128" text-anchor="middle" font-size="10" fill="#075985">草履蟲黏菌</text>
  <text x="150" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">多樣性高</text>
  <rect x="200" y="44" width="84" height="142" rx="7" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="242" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">真菌界</text>
  <text x="242" y="88" text-anchor="middle" font-size="10" fill="#4c1d95">無葉綠體</text>
  <text x="242" y="108" text-anchor="middle" font-size="10" fill="#4c1d95">多具菌絲</text>
  <text x="242" y="128" text-anchor="middle" font-size="10" fill="#4c1d95">黴菌菇類</text>
  <text x="242" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6d28d9">酵母菌單細胞</text>
  <rect x="292" y="44" width="84" height="142" rx="7" fill="#dcfce7" stroke="#059669"/>
  <text x="334" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">植物界</text>
  <text x="334" y="88" text-anchor="middle" font-size="10" fill="#065f46">多細胞自營</text>
  <text x="334" y="108" text-anchor="middle" font-size="10" fill="#065f46">苔蘚・蕨類</text>
  <text x="334" y="128" text-anchor="middle" font-size="10" fill="#065f46">裸子・被子</text>
  <text x="334" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">具葉綠體壁</text>
  <rect x="384" y="44" width="80" height="142" rx="7" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="424" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">動物界</text>
  <text x="424" y="88" text-anchor="middle" font-size="10" fill="#881337">無細胞壁</text>
  <text x="424" y="108" text-anchor="middle" font-size="10" fill="#881337">無脊椎動物</text>
  <text x="424" y="128" text-anchor="middle" font-size="10" fill="#881337">脊椎動物</text>
  <text x="424" y="166" text-anchor="middle" font-size="9.5" font-weight="700" fill="#be123c">多細胞異營</text>
  <g class="svg-anno">
    <rect x="16" y="200" width="448" height="44" rx="8" fill="#fff1f2" stroke="#f43f5e"/>
    <text x="240" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">超高頻陷阱：昆布／石花菜屬「原生生物界」；藍綠菌屬「原核生物界」；病毒不屬五界！</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#881337">酵母菌雖屬真菌界但為「單細胞、無菌絲」，以出芽生殖與發酵作用著稱</text>
  </g>
</svg>`
                },
                {
                  heading: "植物界四大類群與動物界重要分類特徵",
                  content:
                    "植物界依「維管束、種子、開花結果」分為四類：1. 苔蘚植物（無維管束、矮小、孢子繁殖）；2. 蕨類植物（有維管束、無種子、葉背孢子囊堆）；3. 裸子植物（有維管束與裸露種子、毬果無花果，如松柏蘇鐵）；4. 被子植物（開花結果、種子包覆於果實內，分單子葉平行脈／3 倍數花瓣與雙子葉網狀脈／4或5倍數花瓣）。動物界無脊椎中「節肢動物門」種類最多（具外骨骼與分節附肢，須蛻皮成長）；脊椎動物中僅「鳥類與哺乳類」為內溫動物，餘（魚、兩生、爬蟲）皆外溫。",
                  formula: "植物演進：苔蘚（無管）→ 蕨類（有管孢子）→ 裸子（毬果種子）→ 被子（開花結果）",
                  svgCaption: "植物界四大類群二分檢索表與脊椎動物內外溫分類圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="植物四大類群演進與檢索對照圖">
  <defs>
    <marker id="jhbe7-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">植物界四大類群特徵遞進比較</text>
  <rect x="18" y="46" width="96" height="128" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="66" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">苔蘚植物</text>
  <text x="66" y="92" text-anchor="middle" font-size="10" fill="#78350f">無維管束</text>
  <text x="66" y="112" text-anchor="middle" font-size="10" fill="#78350f">孢子繁殖</text>
  <text x="66" y="132" text-anchor="middle" font-size="10" fill="#78350f">假根貼地</text>
  <text x="66" y="158" text-anchor="middle" font-size="9.5" fill="#b45309">例：地錢、土馬騌</text>
  <line x1="114" y1="110" x2="128" y2="110" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u5-m2)"/>
  <rect x="132" y="46" width="96" height="128" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="180" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">蕨類植物</text>
  <text x="180" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">＋有維管束</text>
  <text x="180" y="112" text-anchor="middle" font-size="10" fill="#14532d">孢子繁殖</text>
  <text x="180" y="132" text-anchor="middle" font-size="10" fill="#14532d">幼葉捲旋狀</text>
  <text x="180" y="158" text-anchor="middle" font-size="9.5" fill="#166534">例：腎蕨、筆筒樹</text>
  <line x1="228" y1="110" x2="242" y2="110" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u5-m2)"/>
  <rect x="246" y="46" width="96" height="128" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="294" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">裸子植物</text>
  <text x="294" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#0284c7">＋有種子</text>
  <text x="294" y="112" text-anchor="middle" font-size="10" fill="#075985">毬果無花果</text>
  <text x="294" y="132" text-anchor="middle" font-size="10" fill="#075985">多針狀葉</text>
  <text x="294" y="158" text-anchor="middle" font-size="9.5" fill="#0369a1">例：松柏、蘇鐵</text>
  <line x1="342" y1="110" x2="356" y2="110" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u5-m2)"/>
  <rect x="360" y="46" width="102" height="128" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="411" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9d174d">被子植物</text>
  <text x="411" y="92" text-anchor="middle" font-size="10" font-weight="700" fill="#be185d">＋開花結果</text>
  <text x="411" y="112" text-anchor="middle" font-size="10" fill="#831843">種子包果實</text>
  <text x="411" y="132" text-anchor="middle" font-size="10" fill="#831843">單／雙子葉</text>
  <text x="411" y="158" text-anchor="middle" font-size="9.5" fill="#9d174d">例：稻米、榕樹</text>
  <g class="svg-anno">
    <rect x="18" y="190" width="444" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">動物界易錯分類：鯨魚、海豚、蝙蝠為「哺乳類」（肺呼吸、胎生哺乳、內溫）</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#334155">烏龜、鱷魚、蛇為「爬蟲類」（體表鱗片骨板、產羊膜卵、外溫）；企鵝為「鳥類」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "紅檜、台灣百合、筆筒樹與土馬騌四種台灣原生植物中，哪兩種是靠「種子」繁殖？哪一種連維管束都沒有？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中生物：三域分類系統、同源構造與親緣關係樹判讀。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 三域系統與分子親緣關係樹（Cladogram）",
                  isExtended: true,
                  content:
                    "現代分子生物學透過比對核糖體 RNA（rRNA）與 DNA 序列，將所有細胞生物劃分為比「界」更高的「三域」：真細菌域（一般細菌、藍綠菌）、古細菌域（多棲息極端高溫高鹽環境，基因表現機制竟較接近真核生物！）與真核生物域（原生、真菌、植物、動物四界）。在親緣關係樹上，兩物種「最近共同祖先的分支節點越靠近樹梢（右側）」，代表分化時間越晚、親緣關係越近。",
                  formula: "三域系統：真細菌域 ｜ 古細菌域（親緣反較近真核）｜ 真核生物域（原生＋真菌＋植物＋動物）",
                  svgCaption: "[超綱延伸] 生命三域系統親緣關係樹與最近共同祖先節點判讀圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生命三域系統親緣關係樹">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 現代生命「三域系統」親緣關係樹</text>
  <line x1="56" y1="154" x2="128" y2="154" stroke="#334155" stroke-width="2.6"/>
  <line x1="128" y1="154" x2="210" y2="68" stroke="#d97706" stroke-width="2.4"/>
  <line x1="128" y1="154" x2="210" y2="154" stroke="#059669" stroke-width="2.4"/>
  <line x1="210" y1="154" x2="296" y2="112" stroke="#7c3aed" stroke-width="2.4"/>
  <line x1="210" y1="154" x2="296" y2="178" stroke="#0284c7" stroke-width="2.4"/>
  <circle cx="128" cy="154" r="5" fill="#0f172a"/>
  <circle cx="210" cy="154" r="5" fill="#059669"/>
  <rect x="216" y="48" width="234" height="36" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="333" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">真細菌域（一般細菌、藍綠菌）</text>
  <rect x="302" y="94" width="148" height="36" rx="7" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="376" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">古細菌域（極端環境）</text>
  <rect x="302" y="152" width="148" height="44" rx="7" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="376" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">真核生物域</text>
  <text x="376" y="187" text-anchor="middle" font-size="9.5" fill="#075985">原生・真菌・植物・動物</text>
  <g class="svg-anno">
    <text x="72" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">共同祖先</text>
    <text x="208" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">較近共同祖先</text>
    <rect x="20" y="208" width="440" height="36" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">關鍵結論：古細菌雖屬原核生物，但在演化親緣上比真細菌更接近真核生物！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 同源器官（趨異演化）vs. 同功器官（趨同演化）",
                  isExtended: true,
                  content:
                    "解剖學比較提供重要演化證據：「同源構造（Homologous structure）」指胚胎起源與內部骨骼構造相同，但因適應不同環境演化出不同功能（例：人類手臂、鯨魚胸鰭、蝙蝠翅膀皆為五指型前肢骨骼），反映「共同祖先＋趨異演化」；「同功構造（Analogous structure）」則是起源不同、內部構造迥異，卻因適應相似環境演化出相似功能（例：鳥類翅膀有骨骼羽毛 vs. 昆蟲翅膀為幾丁質薄膜），反映「趨同演化」，不能作為親緣相近的證據。",
                  formula: "同源構造（起源同、功能異 → 親緣近）vs. 同功構造（起源異、功能同 → 趨同演化）",
                  svgCaption: "[超綱延伸] 同源器官（人手、鯨鰭、蝙蝠翼）與同功器官（鳥翼、蝶翼）對比圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同源器官與同功器官比較圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 演化解剖證據：同源構造 vs. 同功構造</text>
  <rect x="18" y="44" width="214" height="148" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="125" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">同源構造（趨異演化）</text>
  <text x="125" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">共同祖先・內部骨骼相同</text>
  <text x="32" y="114" font-size="10.5" fill="#334155">• 人類手臂（抓取工具）</text>
  <text x="32" y="134" font-size="10.5" fill="#334155">• 鯨魚胸鰭（海中划水）</text>
  <text x="32" y="154" font-size="10.5" fill="#334155">• 蝙蝠翅膀（空中飛翔）</text>
  <text x="125" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">可證明三者具共同哺乳類祖先</text>
  <rect x="248" y="44" width="214" height="148" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="355" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">同功構造（趨同演化）</text>
  <text x="355" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">不同起源・僅外觀功能相似</text>
  <text x="262" y="114" font-size="10.5" fill="#334155">• 鳥類翅膀（脊椎動物前肢）</text>
  <text x="262" y="134" font-size="10.5" fill="#334155">• 蝴蝶翅膀（節肢外骨骼薄膜）</text>
  <text x="262" y="154" font-size="10.5" fill="#334155">• 鯊魚流線體型 vs. 海豚體型</text>
  <text x="355" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">不可單憑功能相似推斷親緣近</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">口訣：同源＝「同骨異功（一家人分頭發展）」；同功＝「異骨同功（陌生人撞造型）」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 蝙蝠的翅膀與老鷹的翅膀作為前肢骨骼屬於同源構造，但昆蟲的翅膀與老鷹的翅膀屬於哪一種構造？"
            }
          },
          confusions: [
            {
              title: "達爾文「天擇說」vs. 拉馬克「用進廢退說」語句辨析",
              subtitle: "會考極愛以「細菌抗藥性、長頸鹿脖子、洞穴盲魚」出辨析題",
              headers: ["情境描述", "拉馬克（錯誤觀點）", "達爾文天擇說（正確觀點）"],
              rows: [
                ["細菌產生抗藥性", "使用抗生素促使細菌「突變出」抗藥性", "族群「原本就有」抗藥突變個體，抗生素篩選使其存活繁衍"],
                ["長頸鹿長脖子", "常伸長脖子吃高葉變長，並遺傳給後代", "原本有長短頸差異，長頸較易取得食物存活並留下較多後代"],
                ["環境扮演角色", "直接誘發有利的定向改變", "僅扮演「篩選者」，突變本身是隨機無方向性的"]
              ],
              tip: "選項只要出現「為了適應環境而主動演化／定向突變」，一律違背天擇說，立刻刪除！"
            },
            {
              title: "常被誤分類的「偽裝生物」五界與動物綱別速查",
              subtitle: "別被中文俗名（魚、菌、藻、蟲）騙了！",
              headers: ["易錯生物名稱", "常見誤判", "正確歸屬與關鍵理由"],
              rows: [
                ["藍綠菌（藍綠藻）", "誤以為植物界或原生界", "原核生物界（無核膜，具葉綠素行光合作用）"],
                ["昆布、紫菜、石花菜", "誤以為植物界", "原生生物界（藻類無真根莖葉與維管束構造）"],
                ["海馬、彈塗魚、鯊魚", "易混淆哺乳類或兩生類", "魚類（鰓呼吸、有鰭、外溫）"],
                ["鯨魚、海豚、蝙蝠", "誤以為魚類或鳥類", "哺乳類（肺呼吸、體溫恆定、胎生哺乳）"]
              ],
              tip: "中文名字帶「魚」不一定是魚（鯨魚＝哺乳、章魚＝軟體、鱷魚＝爬蟲、衣魚＝昆蟲）！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u2-q1",
              unitId: "jh7-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・天擇說",
              stem: "某農田長期噴灑同一種殺蟲劑，最初能殺死 99% 的害蟲，但三年後該殺蟲劑幾乎失效。依據達爾文「天擇說」，最合理的解釋為何？",
              options: [
                { label: "A", text: "害蟲族群原本就存在少數具抗藥性的個體，噴藥篩選使抗藥個體存活並大量繁衍" },
                { label: "B", text: "殺蟲劑刺激害蟲為了存活而定向突變出抗藥基因" },
                { label: "C", text: "害蟲習慣殺蟲劑毒性後將後天免疫力遺傳給下一代" },
                { label: "D", text: "殺蟲劑隨時間自動分解，與害蟲遺傳無關" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "天擇說強調變異（抗藥性）在環境壓力出現前就已隨機存在於族群中。",
                  "殺蟲劑作為環境篩選因子，淘汰無抗藥性個體，讓原有抗藥個體大量繁殖。"
                ],
                conceptBasis: "突變隨機且早已存在，環境（殺蟲劑）僅進行自然選擇。",
                formula: "原有抗藥變異 → 殺蟲劑篩選 → 抗藥個體存活繁衍",
                optionAnalysis: {
                  A: "正確！完全符合達爾文天擇說的邏輯。",
                  B: "突變不具方向性，環境不會誘發定向有利突變。",
                  C: "後天獲得性狀不會遺傳，此為拉馬克錯誤觀點。",
                  D: "題幹為同一種藥劑長期施用失效，屬抗藥性演化現象。"
                }
              }
            },
            {
              id: "jh7-2-u2-q2",
              unitId: "jh7-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・學名二名法",
              stem: "已知四種生物的學名如下：甲 Felis catus、乙 Panthera leo、丙 Panthera tigris、丁 Canis lupus。請問哪兩種生物的親緣關係最接近？",
              options: [
                { label: "A", text: "乙與丙" },
                { label: "B", text: "甲與乙" },
                { label: "C", text: "甲與丁" },
                { label: "D", text: "丙與丁" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "二名法學名第一個字為「屬名」，第二個字為「種小名」。",
                  "乙（Panthera leo，獅子）與丙（Panthera tigris，老虎）具有相同屬名 Panthera，代表同屬，親緣最接近。"
                ],
                conceptBasis: "學名屬名相同代表同屬，親緣關係比不同屬者更近。",
                formula: "同屬名 Panthera ⇒ 乙（獅）與丙（虎）親緣最近",
                optionAnalysis: {
                  A: "正確！乙與丙同屬 Panthera（豹屬）。",
                  B: "甲屬 Felis、乙屬 Panthera，屬名不同。",
                  C: "甲為貓科、丁為犬科，屬名不同且親緣較遠。",
                  D: "丙屬 Panthera、丁屬 Canis，不同屬。"
                }
              }
            },
            {
              id: "jh7-2-u2-q3",
              unitId: "jh7-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・五界分類",
              stem: "小美在顯微鏡下觀察到四種未知生物：甲無核膜且可行光合作用；乙具核膜、菌絲且無葉綠體；丙無細胞結構僅具蛋白質外殼與核酸；丁具核膜與葉綠體且有維管束但無種子。則甲、乙、丙、丁依序最可能為何？",
              options: [
                { label: "A", text: "藍綠菌、黴菌、病毒、蕨類" },
                { label: "B", text: "綠藻、酵母菌、細菌、苔蘚" },
                { label: "C", text: "藍綠菌、菇類、細菌、裸子植物" },
                { label: "D", text: "變形蟲、黴菌、病毒、被子植物" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "甲無核膜＋光合作用 → 原核生物界的藍綠菌；乙有核膜＋菌絲＋無葉綠體 → 真菌界黴菌。",
                  "丙無細胞構造 → 病毒；丁有維管束但無種子 → 蕨類植物。"
                ],
                conceptBasis: "整合原核、真菌、病毒與植物四大類群鑑別特徵。",
                formula: "無核光合＝藍綠菌；菌絲＝黴菌；無細胞＝病毒；有管無籽＝蕨類",
                optionAnalysis: {
                  A: "正確！四項特徵與對應生物完全吻合。",
                  B: "綠藻有核膜；酵母菌無菌絲；細菌有細胞構造；苔蘚無維管束。",
                  C: "細菌具細胞構造；裸子植物具有種子。",
                  D: "變形蟲有核膜且不行光合作用；被子植物具種子與花果。"
                }
              }
            },
            {
              id: "jh7-2-u2-q4",
              unitId: "jh7-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・植物分類",
              stem: "小華在郊山撿到一片具有「平行葉脈」的葉子，並觀察到該植物開出 6 片花瓣的花朵且結有果實。請問該植物最可能屬於哪一類群，且其莖部維管束排列方式為何？",
              options: [
                { label: "A", text: "單子葉被子植物，維管束呈散生排列" },
                { label: "B", text: "雙子葉被子植物，維管束呈環狀排列" },
                { label: "C", text: "裸子植物，維管束呈環狀排列" },
                { label: "D", text: "蕨類植物，不具維管束" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "開花結果代表屬於「被子植物」。",
                  "平行脈與花瓣為 3 的倍數（6 片）是「單子葉植物」典型特徵，其莖內維管束呈散生排列。"
                ],
                conceptBasis: "單子葉被子植物：平行脈、3 倍數花瓣、鬚根、莖維管束散生。",
                formula: "開花結果＋平行脈＋6 花瓣 ⇒ 單子葉植物（散生維管束）",
                optionAnalysis: {
                  A: "正確！完全吻合單子葉被子植物特徵。",
                  B: "雙子葉植物為網狀脈、4 或 5 倍數花瓣、環狀維管束。",
                  C: "裸子植物不開花也不結果，而是長毬果。",
                  D: "蕨類不開花結果，且具有維管束。"
                }
              }
            },
            {
              id: "jh7-2-u2-q5",
              unitId: "jh7-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・同源與同功構造",
              stem: "[超綱延伸] 比較下列各組生物構造，哪一組屬於演化上的「同功構造（趨同演化）」，雖功能相似但解剖起源不同，無法作為親緣相近的證據？",
              options: [
                { label: "A", text: "麻雀的翅膀與蜻蜓的翅膀" },
                { label: "B", text: "人類的手臂與鯨魚的胸鰭" },
                { label: "C", text: "蝙蝠的翅膀與貓的前肢" },
                { label: "D", text: "馬的前腿與人類的手臂" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "麻雀屬脊椎動物鳥類，翅膀由前肢骨骼與羽毛特化；蜻蜓屬節肢動物昆蟲，翅膀為幾丁質外骨骼薄膜，兩者起源完全不同，僅因適應飛行而演化出相似功能，屬同功構造。",
                  "人手、鯨鰭、蝙蝠翼、貓與馬前肢皆為哺乳類五指型前肢骨骼特化，屬同源構造。"
                ],
                conceptBasis: "同功構造：起源與內部結構不同，功能相似（趨同演化）。",
                formula: "麻雀翼（骨骼）vs. 蜻蜓翼（幾丁質）＝ 同功構造",
                optionAnalysis: {
                  A: "正確！鳥類與昆蟲翅膀為經典同功構造。",
                  B: "人手與鯨鰭皆為哺乳類前肢骨骼，屬同源構造。",
                  C: "蝙蝠翼與貓前肢皆為哺乳類前肢骨骼，屬同源構造。",
                  D: "馬前腿與人手皆為哺乳類前肢骨骼，屬同源構造。"
                }
              }
            },
            {
              id: "jh7-2-u2-q6",
              unitId: "jh7-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・三域分類系統",
              stem: "[超綱延伸] 現代生物學依據分子基因序列建立「三域系統（真細菌域、古細菌域、真核生物域）」。關於這三域的親緣關係與細胞特徵，下列敘述何者正確？",
              options: [
                { label: "A", text: "古細菌域雖無核膜，但在分子演化親緣上較真細菌域更接近真核生物域" },
                { label: "B", text: "古細菌域與真細菌域皆具核膜，僅棲息環境不同" },
                { label: "C", text: "真菌界與植物界分屬不同的域" },
                { label: "D", text: "病毒因具 DNA 或 RNA 而被歸類於古細菌域" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "分子系統樹顯示真細菌域最早分支，古細菌域與真核生物域擁有較近的共同祖先。",
                  "原生、真菌、植物、動物四界皆歸於真核生物域；病毒非細胞生物，仍不在三域內。"
                ],
                conceptBasis: "三域親緣：古細菌與真核生物親緣較近，兩者同晚於真細菌分支。",
                formula: "親緣距離：古細菌—真核 ＜ 古細菌—真細菌",
                optionAnalysis: {
                  A: "正確！此為三域分類系統最重要的演化發現。",
                  B: "古細菌與真細菌皆為原核生物，均無核膜。",
                  C: "真菌界與植物界同屬真核生物域。",
                  D: "病毒不具細胞構造，不屬於三域任何一域。"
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
          bookLabel: "國中生物",
          track: "生物",
          code: "Ch6",
          title: "族群群集、食物網能量流與生態永續",
          subtitle: "捉放法估算族群、生物交互作用、食物網 10% 能量金字塔、生物放大與碳循環保育",
          examTags: ["捉放法估算", "生物交互作用", "能量金字塔", "生物放大作用", "碳循環永續", "會考必考"],
          summary:
            "建立個體→族群→群集→生態系的生態層次觀念，熟練捉放法估算族群數量與種間交互作用判讀，掌握食物網的 10% 能量單向遞減與有毒物質生物放大作用，並理解碳循環與台灣生物多樣性保育。",
          seniorBridge: {
            title: "銜接高中：族群成長曲線（J/S 型）與初級生產力",
            desc: "七下建立捉放法、10% 能量金字塔與生物放大基礎後，高中生物將深入探討環境負荷量（K 值）、邏輯斯蒂 S 型族群成長曲線與生態系初級生產力定量計算。",
            href: "../../bio/index.html"
          },
          lessons: {
            basic: {
              focus: "區分族群、群集與生態系層次，熟練捉放法估算公式與五種生物交互作用。",
              keyPoints: [
                {
                  heading: "生態層次與捉放法估算族群大小",
                  content:
                    "「族群」指同一時間、同一棲地的「同種」生物總合（如曾文溪口的黑面琵鷺）；「群集（群落）」指同棲地內「所有不同種」生物的總合；「生態系」＝ 群集 ＋ 無生物環境（陽光、水、空氣、土壤）。估算會移動的動物族群大小常用「捉放法」：先捕捉 M 隻做標記後放回，待均勻混合後再捕捉 n 隻，若其中有 m 隻帶有標記，則總族群數 N 滿足比例式 M / N ＝ m / n，故 N ＝ (M × n) ÷ m。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mo>×</mo><mi>n</mi></mrow><mi>m</mi></mfrac><mtext>（</mtext><mi>M</mi><mtext>：首捉標記數，</mtext><mi>n</mi><mtext>：再捉總數，</mtext><mi>m</mi><mtext>：再捉帶標記數）</mtext></mrow></math>`,
                  svgCaption: "生態四層次包含關係與捉放法族群估算比例原理圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生態層次與捉放法估算原理圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">生態層次架構與捉放法估算族群公式</text>
  <rect x="18" y="44" width="204" height="148" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="120" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">生態四層次（由小到大）</text>
  <rect x="34" y="74" width="172" height="106" rx="8" fill="#d1fae5" stroke="#10b981"/>
  <text x="120" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">生態系（群集＋非生物環境）</text>
  <rect x="48" y="100" width="144" height="72" rx="7" fill="#a7f3d0" stroke="#059669"/>
  <text x="120" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#064e3b">群集（多種生物）</text>
  <rect x="64" y="126" width="112" height="38" rx="6" fill="#ffffff" stroke="#047857"/>
  <text x="120" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">族群（同種個體）</text>
  <rect x="236" y="44" width="226" height="148" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="349" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">捉放法（Capture-Recapture）</text>
  <text x="250" y="88" font-size="10.5" fill="#1e3a8a">步驟 1：首捉 M 隻標記放回</text>
  <text x="250" y="108" font-size="10.5" fill="#1e3a8a">步驟 2：均勻混合後再捉 n 隻</text>
  <text x="250" y="128" font-size="10.5" fill="#1e3a8a">步驟 3：計數帶標記個體 m 隻</text>
  <rect x="254" y="140" width="190" height="40" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="349" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">總數 N ＝ (M × n) ÷ m</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">誤差必考：若標記脫落導致重捕標記數 m 偏少，算出的總族群估計值 N 會「偏高」！</text>
  </g>
</svg>`
                },
                {
                  heading: "生物間的五種交互作用",
                  content:
                    "群集內不同物種間常見五種交互作用：1. 掠食（＋/−）：一方捕食另一方（如老鷹吃蛇）；2. 競爭（−/−）：爭奪相同有限資源，雙方皆耗損（如稻田雜草與水稻）；3. 寄生（＋/−）：寄生物依附宿主吸取養分，通常不立即致宿主於死（如菟絲子與寄主植物、蛔蟲與人）；4. 互利共生（＋/＋）：雙方皆獲益（如小丑魚與海葵、根瘤菌與豆科植物、白蟻與鞭毛蟲）；5. 片利共生（＋/0）：一方獲益、另一方無明顯利害（如鮣魚吸附鯊魚搭便車、附生蘭花附於樹幹）。",
                  formula: "互利（＋/＋）｜ 片利（＋/0）｜ 寄生・掠食（＋/−）｜ 競爭（−/−）",
                  svgCaption: "群集內五種生物交互作用的利害符號與經典台灣生態案例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五種生物交互作用對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">群集內五種生物交互作用速查</text>
  <rect x="18" y="44" width="214" height="66" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="125" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">互利共生（＋ / ＋）</text>
  <text x="125" y="86" text-anchor="middle" font-size="10.5" fill="#065f46">根瘤菌＋豆科、小丑魚＋海葵</text>
  <text x="125" y="102" text-anchor="middle" font-size="10" fill="#065f46">雙方皆得利，彼此互助</text>
  <rect x="248" y="44" width="214" height="66" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="355" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">片利共生（＋ / 0）</text>
  <text x="355" y="86" text-anchor="middle" font-size="10.5" fill="#075985">鮣魚＋鯊魚、山蘇附生樹幹</text>
  <text x="355" y="102" text-anchor="middle" font-size="10" fill="#075985">一方得利，另一方無影響</text>
  <rect x="18" y="122" width="140" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="88" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">寄生（＋ / −）</text>
  <text x="88" y="164" text-anchor="middle" font-size="10" fill="#78350f">菟絲子、跳蚤</text>
  <text x="88" y="180" text-anchor="middle" font-size="9.5" fill="#92400e">依附宿主吸養分</text>
  <rect x="170" y="122" width="140" height="68" rx="8" fill="#ffe4e6" stroke="#e11d48"/>
  <text x="240" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">掠食（＋ / −）</text>
  <text x="240" y="164" text-anchor="middle" font-size="10" fill="#881337">老鷹捕蛇、豹吃鹿</text>
  <text x="240" y="180" text-anchor="middle" font-size="9.5" fill="#be123c">直接獵殺食用</text>
  <rect x="322" y="122" width="140" height="68" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="392" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">競爭（− / −）</text>
  <text x="392" y="164" text-anchor="middle" font-size="10" fill="#4c1d95">雜草與稻、獅與鬣狗</text>
  <text x="392" y="180" text-anchor="middle" font-size="9.5" fill="#6d28d9">爭資源雙方受損</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">易錯辨析：山蘇、蘭花附生於大樹僅借高處照光不吸樹液（片利）；菟絲子吸樹液（寄生）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "生態調查員捉了 50 隻招潮蟹做記號後放回，隔週再捉 60 隻發現其中有 10 隻有記號，估算該區招潮蟹總數約多少隻？"
            },
            standard: {
              focus: "掌握食物網能量 10% 單向遞減金字塔、有毒物質生物放大作用與碳循環。",
              keyPoints: [
                {
                  heading: "能量 10% 金字塔 vs. 生物放大作用（倒金字塔）",
                  content:
                    "生態系中「能量」是單向流動且逐層遞減的：生產者固定太陽能後，每一營養階層僅約有「10%」的能量能傳遞到下一階層，其餘約 90% 經由呼吸作用以熱能散失或流向分解者，因此形成底寬頂窄的「能量金字塔」，食物鏈通常不超過 4–5 層。相反地，不易分解且脂溶性的有毒物質（如重金屬汞、戴奧辛、DDT）會沿食物鏈在體內累積濃縮，營養階層越高的「高級消費者」體內濃度越高，此現象稱為「生物放大作用」。",
                  formula: "能量流動：單向遞減（每層僅傳遞約 10%）｜ 生物放大：重金屬／毒素隨階層「遞增」",
                  svgCaption: "能量金字塔（每層剩 10% 遞減）與生物放大作用（毒素逐層濃縮）雙向對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="能量金字塔與生物放大作用對照圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">能量金字塔（10% 遞減）vs. 生物放大（毒素遞增）</text>
  <text x="128" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">能量金字塔（單位：kcal）</text>
  <polygon points="102,58 154,58 168,88 88,88" fill="#fef08a" stroke="#ca8a04"/>
  <polygon points="84,92 172,92 188,122 68,122" fill="#bbf7d0" stroke="#16a34a"/>
  <polygon points="64,126 192,126 208,156 48,156" fill="#86efac" stroke="#059669"/>
  <polygon points="44,160 212,160 228,190 28,190" fill="#34d399" stroke="#047857"/>
  <text x="128" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">三級 10</text>
  <text x="128" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">二級 100</text>
  <text x="128" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">初級 1000</text>
  <text x="128" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#064e3b">生產者 10000</text>
  <text x="352" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">生物放大：重金屬濃度（ppm）</text>
  <polygon points="256,58 448,58 430,88 274,88" fill="#f43f5e" stroke="#be123c"/>
  <polygon points="278,92 426,92 410,122 294,122" fill="#fb7185" stroke="#e11d48"/>
  <polygon points="298,126 406,126 390,156 314,156" fill="#fda4af" stroke="#f43f5e"/>
  <polygon points="318,160 386,160 374,190 330,190" fill="#ffe4e6" stroke="#fb7185"/>
  <text x="352" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">大型掠食魚 100 ppm</text>
  <text x="352" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">中型魚 10 ppm</text>
  <text x="352" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#881337">浮游動物 1 ppm</text>
  <text x="352" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9f1239">浮游藻 0.1</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">核心對比：能量「不能循環（單向耗損）」；物質（碳、水、氮）則可在生態系中「循環再利用」！</text>
  </g>
</svg>`
                },
                {
                  heading: "碳循環、外來入侵種與生物多樣性保育",
                  content:
                    "大氣中的 CO₂ 透過生產者「光合作用」進入生物體（轉為有機物），再沿食物鏈傳遞，並經由生產者、消費者與分解者的「呼吸作用」以及人類燃燒化石燃料重新釋放回大氣，構成「碳循環」；過度燃燒化石燃料與濫伐森林打破碳平衡，加劇溫室效應與氣候變遷。維護生物多樣性包含三層次：遺傳多樣性、物種多樣性與生態系多樣性；外來入侵種（如福壽螺、小花蔓澤蘭、綠鬣蜥）因缺乏天敵且繁殖力強，會排擠台灣本土物種，故切勿任意棄養放生。",
                  formula: "碳循環核心：大氣 CO₂ ⇄（光合作用進／呼吸與燃燒出）⇄ 生物體與化石燃料",
                  svgCaption: "生態系碳循環路徑（光合、呼吸、分解與燃燒）示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生態系碳循環路徑圖">
  <defs>
    <marker id="jhbe7-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">生態系物質循環：碳循環核心路徑</text>
  <rect x="164" y="42" width="152" height="38" rx="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="240" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">大氣中的 CO₂</text>
  <rect x="26" y="132" width="124" height="52" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="88" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">生產者（植物）</text>
  <text x="88" y="172" text-anchor="middle" font-size="10" fill="#065f46">固定碳成有機物</text>
  <rect x="178" y="132" width="124" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <text x="240" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">消費者＋分解者</text>
  <text x="240" y="172" text-anchor="middle" font-size="10" fill="#78350f">攝食分解行呼吸</text>
  <rect x="330" y="132" width="124" height="52" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/>
  <text x="392" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">化石燃料燃燒</text>
  <text x="392" y="172" text-anchor="middle" font-size="10" fill="#881337">煤、石油、天然氣</text>
  <path d="M 164 62 Q 88 62 88 128" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#jhbe7-u6-m1)"/>
  <line x1="150" y1="158" x2="174" y2="158" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u6-m1)"/>
  <line x1="240" y1="132" x2="240" y2="84" stroke="#e11d48" stroke-width="2.2" marker-end="url(#jhbe7-u6-m2)"/>
  <path d="M 392 132 Q 392 62 320 62" fill="none" stroke="#e11d48" stroke-width="2.4" marker-end="url(#jhbe7-u6-m2)"/>
  <g class="svg-anno">
    <text x="86" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">光合作用</text>
    <text x="274" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">呼吸作用</text>
    <text x="396" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">大量排碳</text>
    <rect x="20" y="202" width="440" height="42" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">分解者（細菌、真菌）是生態系「清道夫」，將遺體有機物分解為無機物回歸環境</text>
    <text x="240" y="236" text-anchor="middle" font-size="10" fill="#334155">淨零減碳策略：節能減碳（減少燃燒排放）＋ 植樹造林護濕地（增加光合固碳）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "在「浮游藻 → 浮游動物 → 小魚 → 大魚」的海洋食物鏈中，哪一個階層擁有的總能量最多？哪一個階層體內的重金屬汞濃度最高？"
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中生物：族群成長曲線（J 型 vs. S 型與負荷量 K）與生態系穩定度。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 族群成長曲線：J 型曲線 vs. S 型曲線與環境負荷量（K）",
                  isExtended: true,
                  content:
                    "族群大小隨時間變化取決於「（出生＋遷入）−（死亡＋遷出）」。在資源無限、無天敵的理想環境下（如剛入侵的新外來種或培養基初期細菌），族群呈指數爆發的「J 型曲線」；但真實自然界中空間與食物有限、競爭與天敵隨密度升高而加劇（環境阻力），族群成長會趨緩並在「環境負荷量（K 值）」附近動態波動，形成「S 型曲線」。漁業永續管理常將捕撈量維持在 K/2 附近以獲得最大再生速率。",
                  formula: "族群變化 ＝ (出生＋遷入) − (死亡＋遷出) ｜ 真實自然族群呈 S 型曲線並穩定於負荷量 K",
                  svgCaption: "[超綱延伸] 理想指數成長（J 型）與受環境負荷量限制（S 型）族群曲線比較圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="族群J型與S型成長曲線圖">
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 族群成長模型：J 型曲線 vs. S 型曲線</text>
  <rect x="34" y="42" width="412" height="152" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="68" y1="176" x2="424" y2="176" stroke="#334155" stroke-width="1.8"/>
  <line x1="68" y1="54" x2="68" y2="176" stroke="#334155" stroke-width="1.8"/>
  <line x1="68" y1="92" x2="424" y2="92" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="6 4"/>
  <path d="M 72 172 Q 164 166 206 58" fill="none" stroke="#d97706" stroke-width="2.6"/>
  <path d="M 72 172 C 154 170 198 96 276 92 L 414 92" fill="none" stroke="#059669" stroke-width="2.8"/>
  <g class="svg-anno">
    <text x="58" y="96" text-anchor="end" font-size="11" font-weight="700" fill="#be123c">K</text>
    <text x="246" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">時間 →</text>
    <text x="192" y="72" text-anchor="end" font-size="10.5" font-weight="700" fill="#b45309">J 型（理想無阻力）</text>
    <text x="344" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">環境負荷量 K（上限）</text>
    <text x="344" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">S 型（受空間食物限制）</text>
    <rect x="20" y="206" width="440" height="38" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">達環境負荷量 K 時：出生＋遷入 ＝ 死亡＋遷出，族群淨成長率為 0（動態平衡）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 食物網複雜度、關鍵物種與生態系穩定性",
                  isExtended: true,
                  content:
                    "生態系中食物鏈彼此交織成「食物網」。當食物網結構越複雜、物種多樣性越高時，若單一物種數量銳減，其他掠食者仍能轉移捕食替代獵物，因此生態系抵抗干擾與恢復平衡的能力（穩定度）越高。然而某些「關鍵物種（Keystone species）」（如海獺捕食海膽以保護海藻林）雖數量不多，一旦消失卻會引發連鎖崩潰（營養級聯效應），顯著改變整個群集結構。",
                  formula: "食物網越複雜 → 替代路徑越多 → 生態系越穩定 ｜ 關鍵物種移除 → 引發營養級聯崩潰",
                  svgCaption: "[超綱延伸] 關鍵物種（海獺→海膽→海藻林）營養級聯穩定機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="關鍵物種海獺營養級聯效應圖">
  <defs>
    <marker id="jhbe7-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhbe7-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 關鍵物種與營養級聯效應（海藻林案例）</text>
  <rect x="18" y="44" width="212" height="146" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="124" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">有海獺（生態平衡）</text>
  <rect x="64" y="74" width="120" height="26" rx="6" fill="#ffffff" stroke="#059669"/>
  <text x="124" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">海獺（關鍵掠食者）</text>
  <line x1="124" y1="100" x2="124" y2="114" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u6-m3)"/>
  <rect x="64" y="116" width="120" height="26" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="124" y="133" text-anchor="middle" font-size="10.5" fill="#92400e">海膽數量受控</text>
  <line x1="124" y1="142" x2="124" y2="156" stroke="#059669" stroke-width="2" marker-end="url(#jhbe7-u6-m3)"/>
  <rect x="52" y="158" width="144" height="24" rx="6" fill="#bbf7d0" stroke="#16a34a"/>
  <text x="124" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">海藻林繁茂・魚群豐富</text>
  <rect x="250" y="44" width="212" height="146" rx="8" fill="#fff1f2" stroke="#e11d48"/>
  <text x="356" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">海獺消失（級聯崩潰）</text>
  <rect x="296" y="74" width="120" height="26" rx="6" fill="#ffffff" stroke="#e11d48" stroke-dasharray="4 3"/>
  <text x="356" y="91" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">海獺遭濫捕消失</text>
  <line x1="356" y1="100" x2="356" y2="114" stroke="#e11d48" stroke-width="2" marker-end="url(#jhbe7-u6-m4)"/>
  <rect x="296" y="116" width="120" height="26" rx="6" fill="#fecdd3" stroke="#e11d48"/>
  <text x="356" y="133" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">海膽無天敵大爆發</text>
  <line x1="356" y1="142" x2="356" y2="156" stroke="#e11d48" stroke-width="2" marker-end="url(#jhbe7-u6-m4)"/>
  <rect x="284" y="158" width="144" height="24" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="356" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">海藻林啃光成海底荒漠</text>
  <g class="svg-anno">
    <rect x="18" y="204" width="444" height="40" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">永續啟示：保護高階掠食者與棲地多樣性，是維持整座生態系穩定的關鍵！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若一湖泊中的頂級掠食者遭過度捕撈，為何原本作為其獵物的次級消費者短期暴增後，反而可能導致浮游藻類大量減少或水質劇變？"
            }
          },
          confusions: [
            {
              title: "能量流動 vs. 物質循環核心差異比較",
              subtitle: "會考常考「誰能循環、誰只能單向遞減」",
              headers: ["比較項目", "能量流動", "物質循環（碳、氮、水）"],
              rows: [
                ["最初來源", "太陽能（經生產者光合作用進入）", "非生物環境（大氣、水圈、岩石圈）"],
                ["流向特性", "單向流動、逐層遞減（約 10% 傳遞）", "可透過分解者不斷循環再利用"],
                ["最終去向", "多數經呼吸作用以熱能散失至環境", "回歸大氣或土壤，供生產者再次吸收"]
              ],
              tip: "一句記死：「能量單向會用完（要靠太陽一直補），物質循環不消失（靠分解者回收）」！"
            },
            {
              title: "生產者、消費者與分解者的角色與常見誤判",
              subtitle: "禿鷹、蚯蚓、屎殼郎是「消費者（清除者）」，不是分解者！",
              headers: ["生態角色", "營養方式", "代表生物與常見誤區"],
              rows: [
                ["生產者", "自營（行光合作用製造有機物）", "綠色植物、藻類、藍綠菌"],
                ["消費者", "異營（攝食其他生物或屍體碎屑）", "動物（含食腐的禿鷹、蚯蚓、馬陸）"],
                ["分解者", "異營（體外分泌酵素分解遺體為無機物）", "腐生細菌、真菌（黴菌、菇類）"]
              ],
              tip: "蚯蚓吃腐植土仍是「吞入體內消化」，屬食碎屑消費者；能徹底將有機物分解為無機物回歸環境的是「細菌與真菌」！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u3-q1",
              unitId: "jh7-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・捉放法估算",
              stem: "研究人員想估算某池塘中吳郭魚的族群大小，先捕捉 40 條做記號後放回池中；一週後隨機再捕捉 50 條，發現其中有 8 條帶有記號。推估該池塘約有多少條吳郭魚？",
              options: [
                { label: "A", text: "250 條" },
                { label: "B", text: "200 條" },
                { label: "C", text: "320 條" },
                { label: "D", text: "160 條" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "套用捉放法公式 N ＝ (M × n) ÷ m。",
                  "代入 M ＝ 40、n ＝ 50、m ＝ 8，得 N ＝ (40 × 50) ÷ 8 ＝ 2000 ÷ 8 ＝ 250 條。"
                ],
                conceptBasis: "首捉標記比例（M/N）約等於再捉帶標記比例（m/n）。",
                formula: "N ＝ (40 × 50) ÷ 8 ＝ 250 條",
                optionAnalysis: {
                  A: "正確！2000 ÷ 8 ＝ 250 條。",
                  B: "計算錯誤，誤將分子當作 1600。",
                  C: "誤算為 40 × 8 ＝ 320。",
                  D: "誤將 m 放大計算。"
                }
              }
            },
            {
              id: "jh7-2-u3-q2",
              unitId: "jh7-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念・生物交互作用",
              stem: "豆科植物的根部常長有根瘤，內含「根瘤菌」能將空氣中的氮氣轉變為植物可吸收的含氮養分，而豆科植物則提供光合作用產生的有機養分給根瘤菌。兩者之間的關係屬於下列何者？",
              options: [
                { label: "A", text: "互利共生" },
                { label: "B", text: "片利共生" },
                { label: "C", text: "寄生" },
                { label: "D", text: "競爭" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "根瘤菌幫豆科植物固氮（植物獲益＋），植物提供根瘤菌有機養分與居所（細菌獲益＋）。",
                  "雙方共同獲益屬於「互利共生（＋/＋）」。"
                ],
                conceptBasis: "互利共生指兩種生物共同生活且雙方皆獲益。",
                formula: "根瘤菌（＋）＋ 豆科植物（＋）＝ 互利共生",
                optionAnalysis: {
                  A: "正確！經典互利共生案例。",
                  B: "片利共生僅一方獲益、另一方無利害。",
                  C: "寄生會使宿主受損，與題意不符。",
                  D: "競爭會使雙方皆受損。"
                }
              }
            },
            {
              id: "jh7-2-u3-q3",
              unitId: "jh7-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・能量金字塔",
              stem: "在一條「草 → 蝗蟲 → 青蛙 → 蛇」的食物鏈中，若每一營養階層僅能將 10% 的能量傳遞至下一階層，當草固定了 50000 大卡的能量時，理論上「蛇」最多可獲得多少大卡能量？",
              options: [
                { label: "A", text: "50 大卡" },
                { label: "B", text: "500 大卡" },
                { label: "C", text: "5000 大卡" },
                { label: "D", text: "5 大卡" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "草（生產者）50000 → 蝗蟲（初級）5000 → 青蛙（次級）500 → 蛇（三級）50 大卡。",
                  "共經過 3 次能量轉換：50000 × 0.1 × 0.1 × 0.1 ＝ 50 大卡。"
                ],
                conceptBasis: "能量金字塔每往上一階層約剩原來的 10%（1/10）。",
                formula: "50000 × (1/10) × (1/10) × (1/10) ＝ 50 大卡",
                optionAnalysis: {
                  A: "正確！經過 3 次 10% 傳遞得 50 大卡。",
                  B: "500 大卡是青蛙（次級消費者）獲得的能量。",
                  C: "5000 大卡是蝗蟲（初級消費者）獲得的能量。",
                  D: "多乘了一次 1/10，為四級消費者能量。"
                }
              }
            },
            {
              id: "jh7-2-u3-q4",
              unitId: "jh7-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟・生物放大作用",
              stem: "某海域遭工廠排放微量且不易分解的有機汞廢水汙染，生態學家檢測該海域「浮游藻類、浮游動物、沙丁魚、鮪魚」四種生物體內的汞濃度。依「生物放大作用」，哪一種生物體內的單位重量汞濃度最高？",
              options: [
                { label: "A", text: "鮪魚（最高階消費者）" },
                { label: "B", text: "浮游藻類（生產者）" },
                { label: "C", text: "浮游動物（初級消費者）" },
                { label: "D", text: "四種生物體內汞濃度完全相同" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "有機汞脂溶性高、不易代謝排出，會沿「浮游藻 → 浮游動物 → 沙丁魚 → 鮪魚」逐層累積濃縮。",
                  "位於食物鏈最頂端的高階掠食者「鮪魚」體內濃度最高。"
                ],
                conceptBasis: "生物放大作用使不易分解之有毒物質在最高階消費者體內濃度最高。",
                formula: "汞濃度：浮游藻 ＜ 浮游動物 ＜ 沙丁魚 ＜ 鮪魚",
                optionAnalysis: {
                  A: "正確！高階消費者攝食大量下層生物而累積最高濃度毒素。",
                  B: "生產者位於食物鏈底層，濃度最低。",
                  C: "初級消費者濃度低於更高階的魚類。",
                  D: "毒素會逐層放大濃縮，不會相同。"
                }
              }
            },
            {
              id: "jh7-2-u3-q5",
              unitId: "jh7-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・族群負荷量K",
              stem: "[超綱延伸] 某島嶼引入一群梅花鹿後，初期族群數量快速攀升，但十年後數量逐漸穩定在約 800 隻上下微幅波動（呈現 S 型成長曲線）。當族群維持在 800 隻的環境負荷量（K）時，下列推論何者最正確？",
              options: [
                { label: "A", text: "此時「出生數＋遷入數」約等於「死亡數＋遷出數」，受食物與空間限制達動態平衡" },
                { label: "B", text: "此時島上梅花鹿已完全停止繁殖，出生率降為零" },
                { label: "C", text: "此時環境阻力為零，族群正處於 J 型指數成長期" },
                { label: "D", text: "若島上草地面積擴大一倍，環境負荷量 K 仍必然維持 800 隻不變" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "S 型曲線到達環境負荷量 K 時並非停止出生與死亡，而是「出生＋遷入 ＝ 死亡＋遷出」，使總數維持動態平衡。",
                  "環境負荷量 K 隨食物、空間與棲地品質而變，草地擴大時 K 值可隨之提高。"
                ],
                conceptBasis: "到達環境負荷量 K 時族群呈動態平衡（淨成長率 ＝ 0）。",
                formula: "K 值平衡：出生＋遷入 ＝ 死亡＋遷出",
                optionAnalysis: {
                  A: "正確！準確描述環境負荷量的動態平衡本質。",
                  B: "族群仍有新生命出生與老病死亡，只是兩者速率相當。",
                  C: "達 K 值時環境阻力顯著，已脫離無阻力的 J 型成長。",
                  D: "資源與棲地增加會提高環境負荷量 K。"
                }
              }
            },
            {
              id: "jh7-2-u3-q6",
              unitId: "jh7-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・關鍵物種級聯",
              stem: "[超綱延伸] 北太平洋近岸生態系中，海獺主要捕食海膽，而海膽以大型海藻為食。當人類過度獵捕海獺導致海獺族群崩潰後，該海域最可能發生下列哪一種連鎖生態劇變？",
              options: [
                { label: "A", text: "海膽因缺乏天敵而數量暴增，過度啃食海藻導致海藻林大幅萎縮、棲地多樣性崩跌" },
                { label: "B", text: "海膽失去食物來源而立刻滅絕，海藻林大幅擴張" },
                { label: "C", text: "海藻林不受影響，因為海獺不直接吃海藻" },
                { label: "D", text: "該海域所有生物數量皆同步增加" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "食物鏈為「海藻 → 海膽 → 海獺」，海獺是控制海膽密度的關鍵物種。",
                  "海獺消失 → 海膽失去天敵而暴增 → 海藻被大量啃光 → 依賴海藻林棲息的魚蝦貝類隨之銳減。"
                ],
                conceptBasis: "關鍵物種消失會透過營養級聯效應衝擊下層生產者與整個生態系。",
                formula: "海獺↓↓ → 海膽↑↑ → 海藻林↓↓（營養級聯崩潰）",
                optionAnalysis: {
                  A: "正確！完整呈現關鍵物種消失引發的營養級聯效應。",
                  B: "海膽吃海藻而非海獺，海獺消失反而讓海膽失去天敵而暴增。",
                  C: "海獺透過抑制海膽間接保護海藻林，影響極為劇烈。",
                  D: "海藻林棲地遭破壞會導致物種多樣性與魚群銳減。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
