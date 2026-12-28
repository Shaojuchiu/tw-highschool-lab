/* 國中地球科學九年級講義與題庫資料 — 108 課綱（會考精熟導向・九上＋九下） */
window.JH_BIO_EARTH_DATA_G9 = {
  gradeId: "jh9",
  gradeLabel: "九年級地科",
  semesters: [
    {
      semesterId: "jh9-1",
      semesterLabel: "九上",
      bookTitle: "國中地科九上：水循環地貌、三大岩類與板塊地震",
      units: [
        /* ==================== Unit 1: jh9-1-u1 (Ch1) ==================== */
        {
          id: "jh9-1-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中地科",
          track: "地科",
          code: "Ch1",
          title: "水循環、地下水超抽與河流海岸地貌",
          subtitle: "滲透與受壓地下水、侵蝕搬運沉積平衡、V 型谷／曲流／三角洲、水庫攔沙海岸退縮",
          examTags: ["水循環比例", "地下水面", "受壓自流井", "曲流凸凹岸", "侵蝕基準面", "海岸退縮"],
          summary:
            "本單元從地球水體分布與水循環動力出發，探討地表水滲透形成地下水面與受壓含水層的條件，並分析超抽地下水引發地層下陷與海水入侵的環境危機；進而掌握流水上中下游的侵蝕、搬運、沉積平衡與 V 型谷、曲流、三角洲、海蝕平台等地形演變，並連結水庫攔沙造成海岸線退縮的動態平衡考點。",
          seniorBridge: {
            title: "高中銜接：達西定律、水資源收支平衡與海岸輸沙動力",
            desc: "九上地下水層構造與河流海岸動態平衡，直接銜接高中地科「水圈收支、含水層滲透係數與沿岸流漂沙系統」。",
            href: "../../earth/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握地球水體分布比例、水循環動力來源，以及孔隙率與透水性對地下水的影響。",
              quickCheck: "地球淡水僅占約 2.5%，其中絕大部分鎖在南北極冰川與冰帽；水循環主要動力來自太陽輻射與地球重力。",
              keyPoints: [
                {
                  heading: "地球水體分布與水循環的動力機制",
                  content:
                    "地球表面約 71% 被海洋覆蓋，海水占總水量的 97.5%，淡水僅占 2.5%。在有限的淡水中，約 69% 凍結於冰川與極區冰帽、約 30% 儲存在地下水，人類最易取用的湖泊與河川水不到總水量的 0.01%。水循環主要由太陽輻射提供蒸發與蒸散的熱能，使水氣上升凝結成雲，再受地球重力牽引產生降水、地表逕流與地下滲流，維持全球總水量動態守恆。",
                  formula: "總水量 ＝ 海洋 97.5% ＋ 淡水 2.5%　｜　水循環動力 ＝ 太陽能（蒸發）＋ 重力（降水與逕流）",
                  svgCaption: "水循環四大環節與地球淡水占比示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水循環四大環節示意圖">
  <defs>
    <marker id="jhbe9-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhbe9-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">水循環動力：太陽輻射與地球重力</text>
  <circle cx="426" cy="58" r="20" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
  <path d="M 24 198 L 116 116 L 196 154 L 254 198 L 460 198 L 460 246 L 24 246 Z" fill="#d6d3d1" stroke="#78716c"/>
  <rect x="254" y="198" width="206" height="48" fill="#38bdf8" opacity="0.85"/>
  <ellipse cx="140" cy="64" rx="46" ry="18" fill="#cbd5e1" stroke="#64748b"/>
  <ellipse cx="322" cy="66" rx="42" ry="16" fill="#e2e8f0" stroke="#64748b"/>
  <line x1="340" y1="190" x2="340" y2="92" stroke="#d97706" stroke-width="2.2" marker-end="url(#jhbe9-u1-m2)"/>
  <line x1="274" y1="64" x2="196" y2="64" stroke="#0284c7" stroke-width="2" marker-end="url(#jhbe9-u1-m1)"/>
  <line x1="126" y1="86" x2="126" y2="122" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#jhbe9-u1-m1)"/>
  <path d="M 164 146 Q 212 178 248 196" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#jhbe9-u1-m1)"/>
  <path d="M 102 184 Q 176 226 246 224" fill="none" stroke="#0369a1" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#jhbe9-u1-m1)"/>
  <g class="svg-anno">
    <text x="348" y="142" font-size="11.5" font-weight="700" fill="#b45309">蒸發（太陽能）</text>
    <text x="235" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">水氣輸送</text>
    <text x="72" y="106" font-size="11" font-weight="700" fill="#0369a1">降水（重力）</text>
    <text x="210" y="164" font-size="11" font-weight="700" fill="#1e3a8a">地表逕流</text>
    <text x="148" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">地下滲流與補注</text>
    <text x="358" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">海洋（97.5%）</text>
  </g>
</svg>`
                },
                {
                  heading: "地下水層構造、地下水面與不透水層",
                  content:
                    "雨水降落地面後滲入岩層孔隙，向下移動直到遇見頁岩或緻密岩體等「不透水層」便開始積聚，形成孔隙完全充滿水的「飽和帶」，其上方則為含空氣與少量水分的「未飽和帶」。飽和帶的頂部稱為「地下水面」，其高低起伏通常大致平行於地表地形，並隨乾溼季降雨量而升降。砂岩與礫岩顆粒較粗、孔隙連通佳，屬於優良的「透水層（含水層）」。",
                  formula: "砂岩／礫岩 ＝ 透水層（含水層）　｜　頁岩／黏土層 ＝ 不透水層",
                  svgCaption: "透水層、不透水層與地下水面剖面",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地下水面與透水層剖面圖">
  <defs>
    <marker id="jhbe9-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">地下水面、飽和帶與不透水層構造</text>
  <path d="M 24 88 Q 140 52 248 112 Q 350 156 456 120 L 456 242 L 24 242 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <path d="M 24 134 Q 140 104 248 144 Q 350 176 456 154 L 456 206 L 24 206 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
  <rect x="24" y="206" width="432" height="36" fill="#94a3b8" stroke="#475569"/>
  <rect x="148" y="64" width="12" height="96" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>
  <rect x="149" y="114" width="10" height="45" fill="#38bdf8"/>
  <line x1="76" y1="68" x2="76" y2="108" stroke="#0284c7" stroke-width="2" marker-end="url(#jhbe9-u1-m3)"/>
  <g class="svg-anno">
    <text x="76" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">雨水下滲</text>
    <text x="218" y="88" font-size="11" font-weight="700" fill="#92400e">未飽和帶（含空氣與水）</text>
    <text x="342" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">地下水面（隨地形起伏）</text>
    <text x="240" y="186" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">飽和帶（透水層：砂礫岩）</text>
    <text x="240" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">不透水層（頁岩／緻密岩）</text>
    <text x="154" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">普通水井</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "判別受壓地下水與自流井形成條件，並掌握河流侵蝕、搬運、沉積作用及曲流凸凹岸、海岸線進退平衡。",
              quickCheck: "曲流凹岸流速快、侵蝕強、河床深；凸岸流速慢、沉積強、河床淺。水庫攔沙會導致下游輸沙量減少，引發海岸線退縮。",
              keyPoints: [
                {
                  heading: "受壓地下水、自流井與超抽地下水危害",
                  content:
                    "當傾斜的透水層被上下兩層不透水層夾住時，內部地下水承受來自高處補注區的靜水壓力，稱為「受壓地下水」。若在低處鑿井穿透上層不透水層，且井口高度低於補注區的「受壓地下水面（壓力面）」，地下水便會自動噴湧而出，形成「自流井」。台灣西南沿海（如雲林、彰化、屏東）若過度抽取地下水，將造成地下水面下降、孔隙壓密引發不可逆的「地層下陷」，甚至導致「海水入侵」使井水鹽化。",
                  formula: "自流井條件：上下皆不透水層夾含水層 ＋ 井口高度 ＜ 補注區地下水面",
                  svgCaption: "受壓地下水層、壓力面與自流井條件圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="受壓地下水與自流井示意圖">
  <defs>
    <marker id="jhbe9-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">受壓地下水與自流井湧水判別</text>
  <polygon points="24,62 118,62 248,144 456,144 456,244 24,244" fill="#e2e8f0" stroke="#64748b"/>
  <polygon points="24,96 112,96 248,176 456,176 456,214 248,214 96,128 24,128" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.6"/>
  <polygon points="24,128 96,128 248,214 456,214 456,244 24,244" fill="#64748b"/>
  <polygon points="118,62 248,144 456,144 456,176 248,176 112,96" fill="#94a3b8"/>
  <line x1="24" y1="106" x2="456" y2="106" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/>
  <rect x="296" y="138" width="10" height="58" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
  <path d="M 301 138 L 301 112" stroke="#0284c7" stroke-width="2.5" marker-end="url(#jhbe9-u1-m4)"/>
  <g class="svg-anno">
    <text x="68" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">高處補注區</text>
    <text x="448" y="98" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">壓力面（補注區水位）</text>
    <text x="378" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">自流井（井口低於壓力面）</text>
    <text x="380" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">上不透水層</text>
    <text x="380" y="199" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">受壓透水層</text>
    <text x="380" y="233" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">下不透水層</text>
  </g>
</svg>`
                },
                {
                  heading: "河流上中下游地貌、曲流與水庫對海岸的影響",
                  content:
                    "河流作用受流速主導：上游坡度陡、流速快，以下切侵蝕為主，形成 V 型谷與峽谷，河床多見稜角分明的大礫石；中下游坡度緩，出現側蝕與曲流，河道彎曲處「凹岸流速快、侵蝕強、水深」，「凸岸流速慢、沉積強、水淺」；出海口流速驟減，泥沙堆積成沖積扇或三角洲，沉積物顆粒由上游至下游愈來愈細且圓滑。海平面是河流的「最終侵蝕基準面」；若在河川興建水庫或濫採砂石，攔截泥沙使入海輸沙量小於海浪侵蝕量，將導致下游橋墩裸露與海岸線退縮。",
                  formula: "凹岸：流速快 → 侵蝕（深）　｜　凸岸：流速慢 → 沉積（淺）　｜　水庫攔沙 → 海岸退縮",
                  svgCaption: "曲流凸凹岸流速剖面與水庫攔沙效應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="曲流凸凹岸侵蝕沉積圖解">
  <defs>
    <marker id="jhbe9-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">河道曲流凸凹岸作用與河床剖面</text>
  <path d="M 38 66 Q 148 56 172 130 Q 194 202 88 216" fill="none" stroke="#38bdf8" stroke-width="44" stroke-linecap="round"/>
  <path d="M 46 66 Q 156 58 178 130 Q 198 198 96 216" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#jhbe9-u1-m5)"/>
  <line x1="126" y1="130" x2="212" y2="130" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 3"/>
  <rect x="244" y="64" width="212" height="162" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="350" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">A−B 橫切面河床形狀</text>
  <path d="M 262 126 L 438 126 L 438 176 Q 408 206 376 186 Q 320 150 262 126 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
  <g class="svg-anno">
    <text x="108" y="134" text-anchor="end" font-size="11.5" font-weight="700" fill="#059669">A 凸岸</text>
    <text x="218" y="134" font-size="11.5" font-weight="700" fill="#dc2626">B 凹岸</text>
    <text x="256" y="104" font-size="10.5" font-weight="700" fill="#059669">A 凸岸（淺・沉積）</text>
    <text x="444" y="120" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">B 凹岸（深・侵蝕）</text>
    <text x="350" y="214" text-anchor="middle" font-size="11" fill="#334155">主流偏向凹岸，流速快易掏空堤防</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中水文地質：運用達西定律概念評估地下水滲流速率，並分析突堤效應與海岸動態輸沙平衡。",
              quickCheck: "[超綱延伸] 地下水滲流速度與水力坡度、透水係數成正比；突堤效應會在上游側淤積沙灘、下游側引發嚴重侵蝕。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 達西定律與地下水滲流速率定量",
                  content:
                    "高中水文地質以「達西定律」描述飽和含水層中地下水的滲流體積流率 Q：流率與含水層透水係數 K、截面積 A 及水力坡度（Δh / L，兩點水位差除以距離）成正比，即 Q ＝ K · A · (Δh / L)。砂礫層的 K 值遠高於黏土層，故降雨補注與汙染物擴散速率極快；若在海岸附近大量抽水使水位低於海平面，水力坡度反轉由海指向陸地，海水便會沿含水層加速倒灌入侵。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>Q</mi><mo>=</mo><mi>K</mi><mo>&#xB7;</mo><mi>A</mi><mo>&#xB7;</mo><mfrac><mrow><mi>&#x394;</mi><mi>h</mi></mrow><mi>L</mi></mfrac></math>',
                  svgCaption: "達西定律水力坡度與滲流方向示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="達西定律水力坡度示意圖">
  <defs>
    <marker id="jhbe9-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 達西定律：水力坡度決定地下水流向與速率</text>
  <rect x="34" y="138" width="412" height="72" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="82" y="54" width="16" height="120" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <rect x="83" y="72" width="14" height="101" fill="#38bdf8"/>
  <rect x="372" y="54" width="16" height="120" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <rect x="373" y="114" width="14" height="59" fill="#38bdf8"/>
  <line x1="98" y1="72" x2="372" y2="114" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="98" y1="72" x2="372" y2="72" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="146" y1="176" x2="334" y2="176" stroke="#1d4ed8" stroke-width="2.6" marker-end="url(#jhbe9-u1-m6)"/>
  <g class="svg-anno">
    <text x="90" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">觀測井 1 (h₁)</text>
    <text x="380" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">觀測井 2 (h₂)</text>
    <text x="400" y="96" font-size="11.5" font-weight="700" fill="#dc2626">Δh</text>
    <text x="235" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">滲流方向（由高水頭流向低水頭）</text>
    <text x="240" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">距離 L 愈短、Δh 愈大或透水係數 K 愈大 ⇒ 滲流量 Q 愈大</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 沿岸流、突堤效應與海岸輸沙收支",
                  content:
                    "波浪斜向拍打海岸時，會在碎波帶產生平行於海岸線的「沿岸流」，持續將河口帶出的泥沙沿海岸搬運。若人類興建垂直於海岸的防波堤或漁港突堤，會阻擋沿岸流搬沙，造成「上游側（迎流側）泥沙淤積、沙灘變寬」，而「下游側（背流側）因得不到泥沙補充，遭波浪劇烈侵蝕而海岸後退」，此即著名的「突堤效應」。台灣西部多座漁港南側沙灘流失正是典型案例。",
                  formula: "沿岸流迎流側 → 泥沙淤積（進）　｜　沿岸流背流側 → 輸沙中斷侵蝕（退）",
                  svgCaption: "沿岸流與突堤效應造成海岸一側淤積一側侵蝕",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="沿岸流與突堤效應示意圖">
  <defs>
    <marker id="jhbe9-u1-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 沿岸流與突堤效應（海岸輸沙失衡）</text>
  <rect x="24" y="44" width="432" height="196" fill="#bae6fd"/>
  <path d="M 24 44 L 456 44 L 456 122 L 24 122 Z" fill="#fef3c7"/>
  <path d="M 24 122 Q 160 124 236 168 L 236 122 Z" fill="#fcd34d" stroke="#d97706"/>
  <path d="M 250 122 Q 304 82 456 118 L 456 122 Z" fill="#bae6fd" stroke="#dc2626" stroke-dasharray="4 3"/>
  <rect x="236" y="108" width="14" height="86" fill="#475569" stroke="#0f172a"/>
  <line x1="56" y1="204" x2="188" y2="204" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhbe9-u1-m7)"/>
  <line x1="278" y1="204" x2="410" y2="204" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhbe9-u1-m7)"/>
  <g class="svg-anno">
    <text x="130" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">陸地（原海岸線）</text>
    <text x="148" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">迎流側：泥沙淤積</text>
    <text x="352" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">背流側：海岸侵蝕退縮</text>
    <text x="243" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">突堤</text>
    <text x="122" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">沿岸流搬沙方向 →</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "曲流凸凹岸與河道上下游地貌陷阱",
              subtitle: "避免把「凹岸」直覺誤認為向內凹陷所以水流慢",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["凹岸 vs 凸岸", "誤以為凹岸水淺安全、適合蓋房子", "凹岸受離心慣性沖刷、流速快、侵蝕強、河床深，易崩塌；凸岸才是沉積淺灘"],
                ["鵝卵石分布", "誤以為上游河床石頭最圓滑", "上游搬運距離短，石塊大且稜角分明；愈往下游碰撞磨圓度愈高、顆粒愈細"],
                ["最終侵蝕基準面", "誤以為河川只要有水就能無限向下切蝕", "海平面為最終侵蝕基準面；海平面以下河流流速歸零，無法再下切"]
              ],
              tip: "記口訣：「凸沉（突沉）凹侵」——凸岸沉積、凹岸侵蝕；看彎道箭頭，水流直衝撞擊的那一岸必為凹岸！"
            },
            {
              title: "地下水補注、自流井與海蝕地形混淆點",
              subtitle: "釐清普通井與自流井水位差異及海蝕平台成因",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["自流井成因", "誤以為只要鑿到地下水面以下就會自動噴水", "普通井水只會停在地下水面；自流井必須穿透上不透水層且井口低於高處補注水位"],
                ["地層下陷恢復", "誤以為停止抽水並下雨，下陷地層就會彈回原高度", "黏土層孔隙受壓密實後不可逆，停止抽水僅能減緩下陷，無法恢復原高程"],
                ["水庫與海岸", "誤以為蓋水庫蓄水會讓下游泥沙變多", "水庫攔截上游砂石，使出海口泥沙補給不足，反造成下游橋墩裸露與海岸退縮"]
              ],
              tip: "遇到「海岸退縮」題目，優先檢查兩大主因：① 上游興建水庫或盜採砂石攔沙；② 沿海建突堤阻斷沿岸流補沙。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u1-q1",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "地球水體分布比例",
              stem: "關於地球上各種水體的分布比例與人類可利用淡水資源，下列敘述何者正確？",
              options: [
                { label: "A", text: "地球上淡水約占總水量的 2.5%，其中大部分儲存於極地冰川與冰帽" },
                { label: "B", text: "河川與湖泊水約占地球總水量的 30%，是全球最大的淡水儲存庫" },
                { label: "C", text: "海水因含鹽量高，並不參與全球水循環的蒸發過程" },
                { label: "D", text: "水循環的驅動能量完全來自地球內部的地熱與板塊運動" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "地球總水量中海水占 97.5%，淡水僅占 2.5%。",
                  "淡水中約 69% 位於冰川與極地冰帽、約 30% 為地下水，河川與湖泊僅占極小比例。"
                ],
                conceptBasis: "地球水體分布以海水為主，淡水以冰川占比最高；水循環由太陽輻射與重力驅動。",
                formula: "淡水 2.5% ＝ 冰川約 69% ＋ 地下水約 30% ＋ 地表水 ＜ 1%",
                optionAnalysis: {
                  A: "正確：淡水占 2.5%，且多數凍結在南北極冰川與高山冰帽中。",
                  B: "錯誤：占淡水約 30% 的是地下水，而非河川湖泊。",
                  C: "錯誤：海洋面積廣大，是全球水循環最主要的水氣蒸發來源。",
                  D: "錯誤：水循環動力來自太陽輻射（蒸發）與地球重力（降水與逕流）。"
                }
              }
            },
            {
              id: "jh9-1-u1-q2",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "透水層與地下水面特徵",
              stem: "關於地下水與地下水面（飽和帶頂部）的敘述，下列何者正確？",
              options: [
                { label: "A", text: "頁岩顆粒極細、孔隙不連通，是最優良的地下水含水層" },
                { label: "B", text: "地下水面永遠呈現絕對水平面，不會隨地表地形起伏" },
                { label: "C", text: "同一地區雨季時因降雨補注增加，地下水面通常會上升" },
                { label: "D", text: "未飽和帶的岩石孔隙中完全沒有水分，只含有空氣" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "砂岩與礫岩透水性佳為含水層，頁岩為不透水層。",
                  "地下水面大致平行地表起伏，且隨雨季補注上升、乾季或抽水而下降。"
                ],
                conceptBasis: "地下水面受地形、降雨補注與人為抽取影響而動態升降。",
                formula: "補注量 ＞ 抽水量 ⇒ 地下水面上升",
                optionAnalysis: {
                  A: "錯誤：頁岩透水性極差，屬於不透水層。",
                  B: "錯誤：地下水面會隨地表高低起伏，並非絕對水平。",
                  C: "正確：雨季雨水下滲補注增加，使飽和帶增厚、地下水面上升。",
                  D: "錯誤：未飽和帶孔隙同時含有空氣與下滲中的少量水分。"
                }
              }
            },
            {
              id: "jh9-1-u1-q3",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "曲流凸凹岸侵蝕與沉積",
              stem: "某河川中游形成明顯的曲流地形，甲處位於河道彎曲的外側（凹岸），乙處位於內側（凸岸）。若長期觀察此段河道，下列推論何者最合理？",
              options: [
                { label: "A", text: "甲處流速較快、以侵蝕為主，河道將逐漸向甲處外側偏移" },
                { label: "B", text: "乙處流速較快、以侵蝕為主，河床深度較甲處深" },
                { label: "C", text: "甲處泥沙不斷堆積形成沙洲，最適合興建住宅與工廠" },
                { label: "D", text: "甲、乙兩處流速完全相同，僅因岩性不同才造成彎曲" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "水流流經彎道時因慣性偏向外側凹岸（甲處），使甲處流速快、侵蝕力強、河床較深。",
                  "內側凸岸（乙處）流速慢、泥沙沉積、河床較淺，長期演變使曲流向凹岸外側擴大。"
                ],
                conceptBasis: "曲流遵循「凹岸侵蝕、凸岸沉積」的流水動力規律。",
                formula: "v凹岸 ＞ v凸岸 ⇒ 凹岸侵蝕退縮、凸岸沉積淤長",
                optionAnalysis: {
                  A: "正確：凹岸流速快、側蝕作用強，導致河道逐漸向凹岸外側偏移。",
                  B: "錯誤：乙處為凸岸，流速較慢、以沉積為主且河床較淺。",
                  C: "錯誤：甲處為易崩塌掏空的凹岸，不適合蓋建築物。",
                  D: "錯誤：曲流兩側流速差異明顯，主因是水流慣性偏向凹岸。"
                }
              }
            },
            {
              id: "jh9-1-u1-q4",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "水庫攔沙與海岸動態平衡",
              stem: "台灣西部某主要河川上游興建大型水庫數十年後，研究人員發現下游橋梁橋墩嚴重裸露，且河口附近沙灘海岸線大幅後退。造成此現象最主要的原因為何？",
              options: [
                { label: "A", text: "水庫攔截上游砂石，使下游與河口輸沙量減少，侵蝕大於沉積" },
                { label: "B", text: "水庫蓄水導致全球海平面大幅上升，直接淹沒橋墩" },
                { label: "C", text: "水庫釋放大量冷水流向下游，使泥沙遇冷溶解消失" },
                { label: "D", text: "上游建水庫會讓下游河水流速永久歸零，泥沙全數淤積在河口" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "水庫會使庫區流速減緩，導致大量泥沙沉積於水庫底部（水庫淤積）。",
                  "流出水庫的河水含沙量大幅減少（清水下切），加劇下游河床刷深使橋墩裸露，且河口得不到泥沙補充而海岸線退縮。"
                ],
                conceptBasis: "河川與海岸為動態輸沙系統，上游攔沙將打破下游侵蝕與沉積的平衡。",
                formula: "入海輸沙量 ＜ 波浪侵蝕量 ⇒ 海岸線退縮",
                optionAnalysis: {
                  A: "正確：泥沙被水庫攔截，下游清水侵蝕增強且海岸缺乏泥沙補給。",
                  B: "錯誤：水庫蓄水反而減少入海水量，不會造成全球海平面大幅上升。",
                  C: "錯誤：石英與岩屑等砂石不會因水溫降低而溶解。",
                  D: "錯誤：下游輸沙量減少而非增加，故河口是退縮而非淤長。"
                }
              }
            },
            {
              id: "jh9-1-u1-q5",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・達西定律與地下水滲流 [超綱延伸]",
              stem: "[超綱延伸] 依高中地科達西定律 Q ＝ K · A · (Δh / L)，一砂礫含水層在甲、乙兩觀測井間相距 L ＝ 200 m，測得水位高度差 Δh ＝ 4 m。若透水係數 K ＝ 5 m/日、過水截面積 A ＝ 100 m²，則每日通過此截面的地下水滲流量 Q 約為多少 m³？",
              options: [
                { label: "A", text: "10 m³" },
                { label: "B", text: "25 m³" },
                { label: "C", text: "100 m³" },
                { label: "D", text: "400 m³" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先求水力坡度：Δh / L ＝ 4 / 200 ＝ 0.02。",
                  "代入達西定律：Q ＝ K · A · (Δh / L) ＝ 5 × 100 × 0.02 ＝ 10 m³/日。"
                ],
                conceptBasis: "[超綱延伸] 達西定律指出地下水滲流量與透水係數、截面積及水力坡度三者成正比。",
                formula: "Q ＝ 5 × 100 × (4 / 200) ＝ 10 m³/日",
                optionAnalysis: {
                  A: "正確：5 × 100 × 0.02 ＝ 10 m³。",
                  B: "錯誤：水力坡度分子分母算錯或比例誤算。",
                  C: "錯誤：漏乘水力坡度 0.02，或將 4/200 誤算為 0.2。",
                  D: "錯誤：直接將 100 × 4 當作結果，未除以 L ＝ 200。"
                }
              }
            },
            {
              id: "jh9-1-u1-q6",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・沿岸流與突堤效應判讀 [超綱延伸]",
              stem: "[超綱延伸] 某東西走向海岸長期盛行「由西向東」的沿岸流。若政府於海岸中段興建一座垂直伸入海中的長防波堤（突堤），數年後防波堤東西兩側的沙灘最可能出現何種變化？",
              options: [
                { label: "A", text: "西側（迎流側）泥沙淤積沙灘變寬；東側（背流側）輸沙中斷海岸退縮" },
                { label: "B", text: "西側（迎流側）海岸劇烈退縮；東側（背流側）泥沙淤積沙灘變寬" },
                { label: "C", text: "東西兩側泥沙同時大量淤積，海岸線全面向外海推進" },
                { label: "D", text: "突堤僅改變風向，對水下泥沙搬運與沙灘寬度完全無影響" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "沿岸流由西向東搬運泥沙，遇突堤阻擋後流速驟減，泥沙大量沉積在迎流側（西側）。",
                  "突堤東側（背流側）失去上游泥沙補給，但原有波浪與沿岸流仍持續帶走泥沙，導致侵蝕退縮。"
                ],
                conceptBasis: "[超綱延伸] 突堤效應造成迎流側淤積、背流側侵蝕的海岸不對稱變遷。",
                formula: "沿岸流方向（西 → 東）⇒ 西側淤積、東側侵蝕",
                optionAnalysis: {
                  A: "正確：符合由西向東沿岸流受阻時的突堤效應分布。",
                  B: "錯誤：將迎流側與背流側的淤積／侵蝕結果完全顛倒。",
                  C: "錯誤：泥沙總量未增加，一側攔沙必然導致另一側缺沙侵蝕。",
                  D: "錯誤：突堤直接阻斷沿岸流輸沙，對海岸地貌影響極為顯著。"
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
          bookLabel: "國中地科",
          track: "地科",
          code: "Ch2",
          title: "礦物、三大岩類循環與地質事件先後順序",
          subtitle: "莫氏硬度與礦物性質、火成／沉積／變質岩分類、疊置定律與截切定律判讀剖面",
          examTags: ["礦物鑑定", "莫氏硬度", "三大岩類", "岩石循環", "疊置與截切定律", "化石定年"],
          summary:
            "本單元認識構成地殼的常見造岩礦物（石英、長石、雲母、方解石）與莫氏硬度檢定法，系統比較火成岩、沉積岩與變質岩的成因、結晶特徵與台灣代表岩體（如花岡岩、安山岩、玄武岩、砂頁岩、大理岩）；進而運用水平原始、疊置、截切與化石對比原則，精準還原地質剖面中沉積、褶皺、斷層、岩脈入侵與侵蝕面的時間先後順序。",
          seniorBridge: {
            title: "高中銜接：放射性同位素絕對定年、鮑氏反應系列與地質年代表",
            desc: "九上三大岩類與相對地質事件排序，直接銜接高中地科「半衰期絕對定年計算與岩漿分異結晶」。",
            href: "../../earth/index.html"
          },
          lessons: {
            basic: {
              focus: "辨識常見造岩礦物的物理性質與莫氏硬度比較，並掌握火成岩、沉積岩、變質岩的成因差異。",
              quickCheck: "石英硬度 7（可刻劃玻璃）、方解石硬度 3（滴稀鹽酸冒 CO₂ 氣泡）；三大岩類依成因分為火成岩、沉積岩、變質岩。",
              keyPoints: [
                {
                  heading: "常見礦物鑑定：莫氏硬度、解理與稀鹽酸反應",
                  content:
                    "礦物是天然形成、具固定化學成分與規則結晶構造的無機固體。野外鑑定常測其「硬度（抵抗刮劃的能力）」：莫氏硬度由 1（滑石）至 10（金剛石），常用工具指甲約 2.5、銅幣約 3.5、小刀或玻璃約 5.5。地殼最常見造岩礦物包括：石英（硬度 7，無解理，呈貝殼狀斷口）、長石（硬度 6，地殼含量最多）、雲母（具極佳單方向解理，可剝成薄片）、方解石（硬度 3，具三組菱面體解理，滴稀鹽酸會產生 CO₂ 氣泡）。",
                  formula: "滑石 1 ＜ 指甲 2.5 ＜ 方解石 3 ＜ 小刀 5.5 ＜ 長石 6 ＜ 石英 7 ＜ 金剛石 10",
                  svgCaption: "莫氏硬度階梯與常見礦物鑑定對照表",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="莫氏硬度階梯對照圖">
  <defs>
    <marker id="jhbe9-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">莫氏硬度階梯與常見礦物／測試工具比較</text>
  <line x1="36" y1="208" x2="448" y2="208" stroke="#475569" stroke-width="1.8" marker-end="url(#jhbe9-u2-m1)"/>
  <rect x="44" y="182" width="46" height="26" rx="4" fill="#cbd5e1"/>
  <rect x="108" y="160" width="54" height="48" rx="4" fill="#bae6fd"/>
  <rect x="180" y="136" width="56" height="72" rx="4" fill="#fde68a"/>
  <rect x="254" y="106" width="54" height="102" rx="4" fill="#fed7aa"/>
  <rect x="326" y="78" width="54" height="130" rx="4" fill="#fca5a5"/>
  <rect x="398" y="48" width="48" height="160" rx="4" fill="#c4b5fd"/>
  <g class="svg-anno">
    <text x="67" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">1 滑石</text>
    <text x="135" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">3 方解石</text>
    <text x="208" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">5.5 玻璃</text>
    <text x="281" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">6 長石</text>
    <text x="353" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">7 石英</text>
    <text x="422" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">10 鑽石</text>
    <text x="135" y="232" text-anchor="middle" font-size="11" fill="#0369a1">方解石＋HCl → 冒 CO₂</text>
    <text x="348" y="232" text-anchor="middle" font-size="11" fill="#b91c1c">硬度大者可刮傷硬度小者</text>
  </g>
</svg>`
                },
                {
                  heading: "三大岩類成因與結晶特徵（火成・沉積・變質）",
                  content:
                    "依形成作用岩石分為三大類：(1) 火成岩：由岩漿冷卻凝固而成。岩漿在地底深處「緩慢冷卻」形成粗大結晶顆粒（如金門花岡岩）；噴出地表「快速冷卻」則顆粒細小甚至呈玻璃質或氣孔狀（如澎湖玄武岩、大屯山安山岩）。(2) 沉積岩：碎屑物經搬運沉積、壓密與膠結而成，具明顯「層理」且常含「化石」，依顆粒由粗到細分為礫岩、砂岩、頁岩，另有生物遺骸堆積的石灰岩。(3) 變質岩：原有岩石在地殼深處受「高溫高壓（未熔融）」作用，礦物重新排列形成「葉理」（如頁岩→板岩→片岩；花岡岩→片麻岩），而石灰岩變質成大理岩則無葉理。",
                  formula: "冷卻慢 → 結晶粗（花岡岩）　｜　冷卻快 → 結晶細（玄武岩）　｜　石灰岩 → 大理岩",
                  svgCaption: "三大岩類相互轉化的岩石循環圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="岩石循環與三大岩類關係圖">
  <defs>
    <marker id="jhbe9-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三大岩類循環（地質作用驅動互轉）</text>
  <rect x="184" y="42" width="112" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="240" y="68" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">火成岩</text>
  <rect x="38" y="182" width="118" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="97" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">沉積岩</text>
  <rect x="324" y="182" width="118" height="44" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="383" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="#3730a3">變質岩</text>
  <path d="M 180 72 L 106 176" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#jhbe9-u2-m2)"/>
  <path d="M 162 204 L 316 204" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#jhbe9-u2-m2)"/>
  <path d="M 374 176 L 300 72" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#jhbe9-u2-m2)"/>
  <g class="svg-anno">
    <text x="122" y="116" text-anchor="end" font-size="11" font-weight="700" fill="#b45309">風化侵蝕沉積</text>
    <text x="122" y="134" text-anchor="end" font-size="11" fill="#78716c">壓密膠結</text>
    <text x="240" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">高溫高壓（未熔融）</text>
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#475569">變質作用</text>
    <text x="358" y="116" font-size="11" font-weight="700" fill="#dc2626">高溫熔融成岩漿</text>
    <text x="358" y="134" font-size="11" fill="#78716c">冷卻凝固</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練疊置定律、截切定律與不整合侵蝕面判讀，精準還原地質剖面的事件先後順序，並運用標準化石對比地層。",
              quickCheck: "截切定律核心：「切別人的人比較晚發生！」岩脈切穿甲乙岩層、又被斷層錯開 ⇒ 甲乙最老 → 岩脈 → 斷層最新。",
              keyPoints: [
                {
                  heading: "地質事件先後順序：疊置定律與截切定律",
                  content:
                    "判讀地質剖面歷史有四大法則：(1) 原始水平定律：沉積岩形成時原本呈水平層狀，若出現傾斜或褶皺代表受過擠壓。(2) 疊置定律：未倒轉的地層中，下層較老、上層較新。(3) 截切定律：火成岩脈入侵或斷層錯動切穿其他岩層時，被切穿者較老，切穿者（岩脈或斷層）較新。(4) 不整合面（波浪線侵蝕面）：代表地層曾隆起露出海面遭受風化侵蝕，隨後再下沉沉積新岩層，該處缺少一段地質紀錄。",
                  formula: "老 → 新判別：下層先沉積 → 褶皺傾斜 → 岩脈／斷層切穿 → 侵蝕面 → 上覆水平新層",
                  svgCaption: "地質剖面疊置、截切與不整合侵蝕面判讀範例",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地質剖面事件先後順序圖">
  <defs>
    <marker id="jhbe9-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">地質剖面判讀：疊置、截切與不整合面</text>
  <rect x="26" y="44" width="234" height="36" fill="#fde68a" stroke="#b45309"/>
  <path d="M 26 80 Q 46 74 66 80 T 106 80 T 146 80 T 186 80 T 226 80 T 260 80" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <rect x="26" y="80" width="234" height="52" fill="#fed7aa" stroke="#c2410c"/>
  <rect x="26" y="132" width="234" height="52" fill="#bae6fd" stroke="#0284c7"/>
  <rect x="26" y="184" width="234" height="52" fill="#cbd5e1" stroke="#475569"/>
  <polygon points="104,236 122,236 154,80 136,80" fill="#ef4444" stroke="#991b1b" stroke-width="1.4"/>
  <line x1="76" y1="236" x2="212" y2="80" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="5 3"/>
  <g class="svg-anno">
    <text x="48" y="66" font-size="11.5" font-weight="700" fill="#92400e">丁層（砂岩）</text>
    <text x="48" y="110" font-size="11.5" font-weight="700" fill="#9a3412">丙層</text>
    <text x="48" y="162" font-size="11.5" font-weight="700" fill="#075985">乙層</text>
    <text x="48" y="214" font-size="11.5" font-weight="700" fill="#334155">甲層</text>
    <text x="150" y="112" font-size="11" font-weight="700" fill="#ffffff">戊岩脈</text>
    <rect x="276" y="48" width="184" height="186" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="368" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">事件先後（老 → 新）</text>
    <text x="288" y="100" font-size="11.5" fill="#334155">1. 甲 → 乙 → 丙沉積</text>
    <text x="288" y="126" font-size="11.5" fill="#dc2626">2. 戊岩脈入侵切穿甲乙丙</text>
    <text x="288" y="152" font-size="11.5" fill="#0f172a">3. 斷層切穿甲乙丙與戊</text>
    <text x="288" y="178" font-size="11.5" fill="#0284c7">4. 隆起侵蝕形成不整合面</text>
    <text x="288" y="204" font-size="11.5" fill="#b45309">5. 下沉沉積最上方丁層</text>
  </g>
</svg>`
                },
                {
                  heading: "標準化石、地質年代與古環境重建",
                  content:
                    "化石多保存在沉積岩中，能協助判斷地層相對年代與古沉積環境。適合定年的「標準化石」須具備三大條件：生存年代短、地理分布廣、數量多易辨識。三大地質代代表標準化石為：古生代「三葉蟲」（海相）、中生代「恐龍與菊石」、新生代「哺乳類與貨幣蟲」。此外，珊瑚化石指示當時為「溫暖清澈的淺海環境」，煤層指示古代「潮溼茂密的陸地森林沼澤」。",
                  formula: "古生代：三葉蟲　｜　中生代：恐龍、菊石　｜　新生代：哺乳類",
                  svgCaption: "古生代、中生代、新生代代表標準化石對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地質年代與標準化石對照圖">
  <defs>
    <marker id="jhbe9-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三大地質代與標準化石對比（老 → 新）</text>
  <rect x="34" y="54" width="128" height="148" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="176" y="54" width="128" height="148" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="318" y="54" width="128" height="148" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <line x1="36" y1="226" x2="444" y2="226" stroke="#0f172a" stroke-width="2" marker-end="url(#jhbe9-u2-m4)"/>
  <g class="svg-anno">
    <text x="98" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">古生代</text>
    <text x="98" y="106" text-anchor="middle" font-size="11" fill="#334155">約 5.4〜2.5 億年前</text>
    <text x="98" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">三葉蟲・魚類</text>
    <text x="98" y="168" text-anchor="middle" font-size="11" fill="#475569">海洋無脊椎動物繁盛</text>
    <text x="240" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">中生代</text>
    <text x="240" y="106" text-anchor="middle" font-size="11" fill="#334155">約 2.5〜0.66 億年前</text>
    <text x="240" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">恐龍・菊石</text>
    <text x="240" y="168" text-anchor="middle" font-size="11" fill="#475569">爬蟲類與裸子植物</text>
    <text x="382" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">新生代</text>
    <text x="382" y="106" text-anchor="middle" font-size="11" fill="#334155">約 0.66 億年前〜今</text>
    <text x="382" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">哺乳類・被子植物</text>
    <text x="382" y="168" text-anchor="middle" font-size="11" fill="#475569">現代人類出現</text>
    <text x="240" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">地質時間演化方向（5.4 億年前 → 現今）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中絕對定年與岩石學：掌握放射性同位素半衰期衰變計算，並認識岩漿成分與矽氧含量對岩石色調的影響。",
              quickCheck: "[超綱延伸] 經過 n 個半衰期後，母元素剩餘比例為 (1/2)ⁿ，子元素比例為 1 − (1/2)ⁿ；若母：子 ＝ 1：3，表示經過 2 個半衰期。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 放射性同位素半衰期絕對定年",
                  content:
                    "化石與疊置定律僅能求「相對先後」，欲得知岩石生成的「絕對年齡」，須測定火成岩礦物中放射性母元素衰變成穩定子元素的比例。母元素原子數減半所需的固定時間稱為「半衰期（T）」，不受溫度、壓力或化學反應影響。經過 n 個半衰期後，剩餘母元素為原本的 (1/2)ⁿ，累積子元素為 1 − (1/2)ⁿ。碳−14（T ≈ 5730 年）適用於 5 萬年內有機物定年，鉀−40／氬−40 或鈾−238 則用於億年級古老岩層定年。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mi>N</mi><msub><mi>N</mi><mn>0</mn></msub></mfrac><mo>=</mo><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow><mi>n</mi></msup><mo>,</mo><mspace width="0.8em"/><mi>t</mi><mo>=</mo><mi>n</mi><mo>&#xB7;</mo><mi>T</mi></math>',
                  svgCaption: "放射性同位素母元素衰減與子元素累積曲線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="放射性同位素半衰期衰變曲線">
  <defs>
    <marker id="jhbe9-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 放射性同位素半衰期衰變曲線</text>
  <line x1="64" y1="212" x2="436" y2="212" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u2-m5)"/>
  <line x1="64" y1="212" x2="64" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u2-m5)"/>
  <path d="M 64 62 Q 124 114 174 137 T 284 174 T 394 193" fill="none" stroke="#dc2626" stroke-width="2.4"/>
  <path d="M 64 212 Q 124 160 174 137 T 284 100 T 394 81" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="5 3"/>
  <circle cx="174" cy="137" r="4.5" fill="#0f172a"/>
  <circle cx="284" cy="174" r="4" fill="#dc2626"/>
  <circle cx="394" cy="193" r="4" fill="#dc2626"/>
  <g class="svg-anno">
    <text x="56" y="66" text-anchor="end" font-size="11" fill="#334155">100%</text>
    <text x="56" y="141" text-anchor="end" font-size="11" fill="#334155">50%</text>
    <text x="56" y="178" text-anchor="end" font-size="11" fill="#334155">25%</text>
    <text x="174" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">1T (1:1)</text>
    <text x="284" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">2T (1:3)</text>
    <text x="394" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">3T (1:7)</text>
    <text x="394" y="68" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">穩定子元素（累積）</text>
    <text x="394" y="182" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">放射性母元素（衰減）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 火成岩成分分類與二氧化矽含量",
                  content:
                    "高中岩石學依二氧化矽（SiO₂）含量與鐵鎂礦物比例，將火成岩分為長英質（酸性）、中性與鐵鎂質（基性）。花岡岩屬深成酸性岩，SiO₂ 含量高（＞ 65%）、富含石英與長石，顏色淺且密度較低（約 2.7 g/cm³），為大陸地殼主體；玄武岩屬噴出基性岩，SiO₂ 含量較低（約 50%）、富含深色鐵鎂礦物（輝石、橄欖石），顏色深且密度較高（約 3.0 g/cm³），為海洋地殼主體；安山岩則介於兩者之間。",
                  formula: "SiO₂ 含量：花岡岩（淺色・大陸殼）＞ 安山岩 ＞ 玄武岩（深色・海洋殼）",
                  svgCaption: "火成岩冷卻深度與二氧化矽成分矩陣",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="火成岩成因與成分矩陣圖">
  <defs>
    <linearGradient id="jhbe9-u2-g1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="50%" stop-color="#cbd5e1"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 火成岩成分（SiO₂）與冷卻環境對照</text>
  <rect x="96" y="44" width="350" height="22" rx="4" fill="url(#jhbe9-u2-g1)" stroke="#64748b"/>
  <rect x="96" y="76" width="114" height="72" rx="6" fill="#fef9c3" stroke="#ca8a04"/>
  <rect x="214" y="76" width="114" height="72" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <rect x="332" y="76" width="114" height="72" rx="6" fill="#94a3b8" stroke="#334155"/>
  <rect x="96" y="156" width="114" height="72" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <rect x="214" y="156" width="114" height="72" rx="6" fill="#cbd5e1" stroke="#475569"/>
  <rect x="332" y="156" width="114" height="72" rx="6" fill="#64748b" stroke="#1e293b"/>
  <g class="svg-anno">
    <text x="153" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">高 SiO₂（淺色）</text>
    <text x="389" y="59" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">低 SiO₂（深色鐵鎂）</text>
    <text x="50" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">地表快冷</text>
    <text x="50" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">地下慢冷</text>
    <text x="153" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">流紋岩</text>
    <text x="153" y="132" text-anchor="middle" font-size="10.5" fill="#78716c">結晶細小</text>
    <text x="271" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">安山岩</text>
    <text x="271" y="132" text-anchor="middle" font-size="10.5" fill="#475569">大屯山代表</text>
    <text x="389" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">玄武岩</text>
    <text x="389" y="132" text-anchor="middle" font-size="10.5" fill="#e2e8f0">澎湖・海洋殼</text>
    <text x="153" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">花岡岩</text>
    <text x="153" y="212" text-anchor="middle" font-size="10.5" fill="#78716c">金門・大陸殼</text>
    <text x="271" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">閃長岩</text>
    <text x="271" y="212" text-anchor="middle" font-size="10.5" fill="#475569">結晶粗大</text>
    <text x="389" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">輝長岩</text>
    <text x="389" y="212" text-anchor="middle" font-size="10.5" fill="#e2e8f0">深成基性岩</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "火成岩結晶大小與沉積岩顆粒大小的混淆",
              subtitle: "區分「冷卻速率」與「搬運距離」兩種完全不同的成因",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["火成岩顆粒", "誤以為花岡岩顆粒大是因為水流搬運不遠", "火成岩結晶大小取決於岩漿「冷卻速率」：地下慢冷顆粒粗（花岡岩），地表快冷顆粒細（玄武岩）"],
                ["變質岩狀態", "誤以為岩石必須先完全熔化成岩漿才能變成變質岩", "變質作用是在「固態未熔融」下受高溫高壓重結晶；一旦完全熔融再凝固就變成火成岩"],
                ["石英 vs 方解石", "兩種無色透明晶體常分不清楚", "石英硬度 7 可刻劃玻璃、滴稀鹽酸不冒泡；方解石硬度 3 不能刮玻璃、滴稀鹽酸冒 CO₂ 氣泡"]
              ],
              tip: "考題出現「結晶顆粒粗大、嵌合緊密」必選深成火成岩（花岡岩）；出現「圓滑鵝卵石與泥沙膠結、含化石」必選沉積岩！"
            },
            {
              title: "地質剖面截切定律與不整合面判讀陷阱",
              subtitle: "別漏掉「侵蝕面」與「岩脈未切穿上方岩層」的關鍵線索",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["岩脈與斷層順序", "看到岩脈就以為它一定是最新發生的事件", "若岩脈被斷層錯斷，代表「岩脈先入侵、斷層後錯動」；反之若岩脈完整切過斷層則岩脈較新"],
                ["不整合面意義", "把波浪狀交界線當成一般水平沉積交界", "波浪線代表地層曾隆起露出地表遭侵蝕，之後再下沉沉積新層，中間缺少一段地質時間"],
                ["半衰期母子比", "母：子 ＝ 1：3 時誤以為經過 3 個半衰期", "母元素剩 1/(1+3) ＝ 1/4 ＝ (1/2)²，應為 2 個半衰期，非 3 個"]
              ],
              tip: "排地質事件永遠從「最底層」往上排，遇到切穿線就比較「誰完整、誰被截斷」，完整未斷者較晚發生！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u2-q1",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "常見礦物硬度與性質鑑別",
              stem: "小琪撿到甲、乙兩塊外觀相似的無色透明礦物。她拿硬度約 5.5 的玻璃片測試，發現甲能輕鬆在玻璃上留下刮痕，而乙反而被玻璃刮傷；滴入稀鹽酸後，乙劇烈冒出氣泡，甲則無反應。甲、乙最可能分別為下列何者？",
              options: [
                { label: "A", text: "甲為石英、乙為方解石" },
                { label: "B", text: "甲為方解石、乙為石英" },
                { label: "C", text: "甲為雲母、乙為滑石" },
                { label: "D", text: "甲為滑石、乙為長石" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "甲可刮傷玻璃（硬度 5.5），顯示甲硬度 ＞ 5.5，且不與稀鹽酸反應，符合石英（硬度 7）。",
                  "乙硬度 ＜ 5.5 且遇稀鹽酸冒 CO₂ 氣泡，為碳酸鈣成分的方解石（硬度 3）。"
                ],
                conceptBasis: "莫氏硬度比較與碳酸鹽礦物（方解石）遇酸釋出二氧化碳特性。",
                formula: "石英（7）＞ 玻璃（5.5）＞ 方解石（3，含 CaCO₃）",
                optionAnalysis: {
                  A: "正確：石英硬度 7 可刮玻璃，方解石硬度 3 且滴稀鹽酸冒氣泡。",
                  B: "錯誤：甲乙礦物性質完全顛倒。",
                  C: "錯誤：雲母與滑石硬度皆小於玻璃，且不與稀鹽酸劇烈反應。",
                  D: "錯誤：滑石硬度僅 1，不可能刮傷玻璃。"
                }
              }
            },
            {
              id: "jh9-1-u2-q2",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "火成岩冷卻速率與岩石分類",
              stem: "金門常見的花岡岩礦物結晶顆粒粗大、肉眼清晰可見，而澎湖的玄武岩礦物顆粒細小且常帶氣孔。造成這兩種火成岩顆粒大小明顯差異的最主要原因為何？",
              options: [
                { label: "A", text: "花岡岩在地底深處緩慢冷卻，玄武岩噴出地表快速冷卻" },
                { label: "B", text: "花岡岩經過河流長距離搬運磨蝕，玄武岩未經搬運" },
                { label: "C", text: "花岡岩屬變質岩受高壓重結晶，玄武岩屬沉積岩" },
                { label: "D", text: "花岡岩含大量珊瑚化石，玄武岩完全不含礦物" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "花岡岩與玄武岩皆屬火成岩，由岩漿冷卻凝固形成。",
                  "岩漿在地底深處散熱慢、結晶時間充裕，形成粗粒花岡岩；噴出地表散熱快、結晶來不及長大，形成細粒玄武岩。"
                ],
                conceptBasis: "火成岩礦物結晶顆粒大小取決於岩漿冷卻凝固的速率。",
                formula: "慢冷（深成岩）→ 粗粒花岡岩　｜　快冷（噴出岩）→ 細粒玄武岩",
                optionAnalysis: {
                  A: "正確：深處慢冷與地表快冷決定火成岩結晶顆粒粗細。",
                  B: "錯誤：搬運磨蝕是沉積岩碎屑的圓滑度成因，非火成岩結晶原因。",
                  C: "錯誤：兩者皆為火成岩，並非變質岩或沉積岩。",
                  D: "錯誤：火成岩由高溫岩漿凝固，幾乎不含化石，且玄武岩由細小礦物組成。"
                }
              }
            },
            {
              id: "jh9-1-u2-q3",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "疊置定律與截切定律判讀",
              stem: "某地質剖面由下而上依序為水平沉積的甲（頁岩）、乙（砂岩）、丙（礫岩）三層；一條火成岩脈丁切穿甲與乙，但未進入丙層，且乙與丙之間有一條明顯的波浪狀侵蝕面。請問下列地質事件由「最先發生到最後發生」的順序何者正確？",
              options: [
                { label: "A", text: "甲沉積 → 乙沉積 → 丁岩脈入侵 → 侵蝕面形成 → 丙沉積" },
                { label: "B", text: "甲沉積 → 乙沉積 → 丙沉積 → 丁岩脈入侵 → 侵蝕面形成" },
                { label: "C", text: "丁岩脈入侵 → 甲沉積 → 乙沉積 → 侵蝕面形成 → 丙沉積" },
                { label: "D", text: "侵蝕面形成 → 甲沉積 → 乙沉積 → 丙沉積 → 丁岩脈入侵" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依疊置定律，最底層甲最早沉積，其次為乙。",
                  "丁岩脈切穿甲、乙卻被乙頂部的侵蝕面截斷且未切穿丙，表示順序為丁入侵 → 侵蝕作用削平 → 最後沉積丙層。"
                ],
                conceptBasis: "綜合疊置定律、截切定律與不整合面截斷關係重建地質史。",
                formula: "甲 → 乙 → 丁岩脈 → 侵蝕面 → 丙",
                optionAnalysis: {
                  A: "正確：完整符合下層先沉積、岩脈切穿甲乙後遭侵蝕、最後沉積丙的順序。",
                  B: "錯誤：若丙先沉積，丁岩脈應會切穿丙或侵蝕面不會位於乙丙之間。",
                  C: "錯誤：丁岩脈不可能比被它切穿的甲、乙岩層更早形成。",
                  D: "錯誤：侵蝕面位於乙層上方，必然晚於甲、乙沉積。"
                }
              }
            },
            {
              id: "jh9-1-u2-q4",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "標準化石與古環境判讀",
              stem: "地質學家在甲地頁岩層中挖出三葉蟲化石，在乙地砂岩層中挖出菊石與恐龍足跡化石，並在丙地石灰岩層中發現大量造礁珊瑚化石。下列推論何者最正確？",
              options: [
                { label: "A", text: "甲地岩層形成於古生代，年代早於中生代的乙地岩層" },
                { label: "B", text: "乙地岩層形成於新生代，當時陸地由哺乳類主宰" },
                { label: "C", text: "丙地形成石灰岩時為寒冷深海或高山冰川環境" },
                { label: "D", text: "三葉蟲與恐龍曾於同一時期在陸地上共同生活" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "三葉蟲為古生代海洋標準化石，菊石與恐龍為中生代標準化石，故甲地岩層年代早於乙地。",
                  "造礁珊瑚生長於溫暖、清澈、陽光充足的淺海環境。"
                ],
                conceptBasis: "標準化石可判定相對地質年代，指相化石（如珊瑚）可推斷古沉積環境。",
                formula: "古生代（三葉蟲）早於 中生代（恐龍、菊石）",
                optionAnalysis: {
                  A: "正確：古生代早於中生代，故甲地層比乙地層古老。",
                  B: "錯誤：菊石與恐龍代表中生代，非新生代。",
                  C: "錯誤：造礁珊瑚指示溫暖清澈的淺海環境，非寒冷深海。",
                  D: "錯誤：三葉蟲為古生代海洋生物，於古生代末期滅絕，未與中生代恐龍共存。"
                }
              }
            },
            {
              id: "jh9-1-u2-q5",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・放射性同位素半衰期定年 [超綱延伸]",
              stem: "[超綱延伸] 某火成岩脈中含有一種半衰期為 2 億年的放射性母元素 X（衰變為穩定子元素 Y）。測得該岩脈礦物中現存「母元素 X 與子元素 Y 的原子個數比為 1：7」（假設岩石凝固初期完全不含 Y），則此岩脈的絕對年齡約為多少億年？",
              options: [
                { label: "A", text: "4 億年" },
                { label: "B", text: "6 億年" },
                { label: "C", text: "8 億年" },
                { label: "D", text: "14 億年" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "母元素與子元素比為 1：7，表示母元素剩餘比例為 1 / (1 ＋ 7) ＝ 1/8 ＝ (1/2)³。",
                  "故經過 n ＝ 3 個半衰期，絕對年齡 t ＝ 3 × 2 億年 ＝ 6 億年。"
                ],
                conceptBasis: "[超綱延伸] 剩餘母元素比例 N / N₀ ＝ (1/2)ⁿ，求得半衰期數 n 再乘以 T 得絕對年齡。",
                formula: "1 / (1 ＋ 7) ＝ 1/8 ＝ (1/2)³ ⇒ t ＝ 3 × 2 ＝ 6 億年",
                optionAnalysis: {
                  A: "錯誤：4 億年為 2 個半衰期，此時母：子應為 1：3。",
                  B: "正確：1/8 ＝ (1/2)³，經過 3 個半衰期共 6 億年。",
                  C: "錯誤：8 億年為 4 個半衰期，此時母：子應為 1：15。",
                  D: "錯誤：誤直接將子元素比例 7 乘以半衰期 2 億年。"
                }
              }
            },
            {
              id: "jh9-1-u2-q6",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・火成岩 SiO₂ 成分與地殼密度 [超綱延伸]",
              stem: "[超綱延伸] 比較構成大陸地殼主體的花岡岩與構成海洋地殼主體的玄武岩，下列關於兩者化學成分、色調與密度的敘述何者正確？",
              options: [
                { label: "A", text: "花岡岩 SiO₂ 含量較高、顏色較淺、密度較小" },
                { label: "B", text: "花岡岩鐵鎂礦物含量較高、顏色較深、密度較大" },
                { label: "C", text: "玄武岩 SiO₂ 含量最高、礦物結晶最粗大、密度最小" },
                { label: "D", text: "兩者化學成分完全相同，僅因冷卻深度不同而命名不同" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "花岡岩屬酸性（長英質）深成岩，SiO₂ 含量高（＞65%），富含淺色石英與長石，密度約 2.7 g/cm³。",
                  "玄武岩屬基性（鐵鎂質）噴出岩，富含深色鐵鎂礦物，密度約 3.0 g/cm³。"
                ],
                conceptBasis: "[超綱延伸] 大陸地殼（花岡岩質）富 SiO₂、色淺密度低；海洋地殼（玄武岩質）富鐵鎂、色深密度高。",
                formula: "密度：玄武岩（約 3.0）＞ 花岡岩（約 2.7 g/cm³）",
                optionAnalysis: {
                  A: "正確：花岡岩富 SiO₂、色淺且密度小於玄武岩。",
                  B: "錯誤：富含鐵鎂礦物且色深密度大的是玄武岩，非花岡岩。",
                  C: "錯誤：玄武岩 SiO₂ 較低、地表快冷結晶細小且密度較大。",
                  D: "錯誤：花岡岩與玄武岩的岩漿化學成分（SiO₂ 與鐵鎂比例）並不相同。"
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
          bookLabel: "國中地科",
          track: "地科",
          code: "Ch3",
          title: "地球分層、板塊構造學說與台灣地震防災",
          subtitle: "地殼地函地核軟流圈、張裂／聚合／錯動邊界、地震規模 vs 震度、台灣板塊造山",
          examTags: ["地球內部構造", "岩石圈軟流圈", "三大板塊邊界", "台灣造山運動", "地震規模與震度", "斷層與防災"],
          summary:
            "本單元透過地震波探測認識地球由外而內的地殼、地函、地核分層，以及剛性岩石圈浮於具塑性軟流圈上的板塊構造模型；深入比較張裂、聚合與錯動三類板塊邊界的地質地形（中洋脊、海溝、火山島弧、褶皺山脈），並聚焦台灣位於歐亞板塊與菲律賓海板塊聚合帶的造山與地震成因，釐清「地震規模（M）」與「震度」的本質差異。",
          seniorBridge: {
            title: "高中銜接：地震 P/S 波時距差定位與芮氏規模能量 32 倍定量",
            desc: "九上地震規模與板塊邊界構造，直接銜接高中地科「地震波速計算震央距、三站交會定位與能量對數換算」。",
            href: "../../earth/index.html"
          },
          lessons: {
            basic: {
              focus: "區分地球化學分層（地殼、地函、地核）與物理分層（岩石圈、軟流圈），並熟記三大板塊邊界地形。",
              quickCheck: "板塊 ＝ 岩石圈（地殼＋上部地函頂部），漂浮在可緩慢對流的「軟流圈」上；海洋地殼較薄但密度大（玄武岩質）。",
              keyPoints: [
                {
                  heading: "地球內部分層：地殼、地函、地核與岩石圈",
                  content:
                    "科學家利用地震波在地球內部傳播速度的變化，將地球依成分分為三層：(1) 地殼：最薄的表層，大陸地殼較厚（約 35〜70 km、花岡岩質、密度較小）、海洋地殼較薄（約 5〜7 km、玄武岩質、密度較大）。(2) 地函：體積與質量占比最大，由富含鐵鎂的橄欖岩組成，深度約 100〜250 km 處存在局部熔融、可緩慢熱對流的「軟流圈」。(3) 地核：主要為鐵與鎳，外核為液態、內核受極高壓維持固態。地殼加上軟流圈以上的剛性上部地函合稱「岩石圈」，即構成「板塊」的主體。",
                  formula: "岩石圈（板塊）＝ 地殼 ＋ 軟流圈以上之剛性上部地函　｜　軟流圈熱對流 ＝ 板塊驅動力",
                  svgCaption: "地球內部化學分層與岩石圈／軟流圈構造剖面",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球內部構造與岩石圈分層圖">
  <defs>
    <radialGradient id="jhbe9-u3-g1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="45%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">地球內部分層與板塊（岩石圈）位置</text>
  <circle cx="140" cy="144" r="92" fill="#b45309" stroke="#78350f" stroke-width="4"/>
  <circle cx="140" cy="144" r="76" fill="#ea580c"/>
  <circle cx="140" cy="144" r="46" fill="#f97316"/>
  <circle cx="140" cy="144" r="22" fill="#fef08a" stroke="#f59e0b" stroke-width="1.5"/>
  <rect x="266" y="48" width="194" height="186" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <rect x="278" y="62" width="170" height="24" rx="4" fill="#d6d3d1" stroke="#57534e"/>
  <rect x="278" y="86" width="170" height="28" rx="4" fill="#fed7aa" stroke="#ea580c"/>
  <rect x="278" y="114" width="170" height="36" rx="4" fill="#fca5a5" stroke="#dc2626" stroke-dasharray="4 3"/>
  <rect x="278" y="150" width="170" height="34" rx="4" fill="#fdba74" stroke="#c2410c"/>
  <rect x="278" y="184" width="170" height="36" rx="4" fill="#fef08a" stroke="#ca8a04"/>
  <g class="svg-anno">
    <text x="140" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">固態內核</text>
    <text x="140" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">液態外核</text>
    <text x="140" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">地函</text>
    <text x="363" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">地殼（最薄・花岡／玄武岩）</text>
    <text x="363" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">上部地函頂部（合稱岩石圈）</text>
    <text x="363" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">軟流圈（局部熔融・熱對流）</text>
    <text x="363" y="171" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">下部地函（體積最大）</text>
    <text x="363" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">地核（鐵鎳：外液、內固）</text>
  </g>
</svg>`
                },
                {
                  heading: "三大板塊邊界：張裂、聚合與錯動",
                  content:
                    "受軟流圈熱對流帶動，板塊交界處分為三類：(1) 張裂性邊界：軟流圈熱物質上升，板塊向兩側拉開，玄武岩岩漿湧出形成海底「中洋脊」（如大西洋中洋脊、冰島）或陸地裂谷（東非大裂谷），多淺源地震與正斷層。(2) 聚合性邊界：板塊互相擠壓碰撞，密度較大的海洋板塊隱沒至另一板塊下方，形成深海「海溝」、火山島弧與高聳「褶皺山脈」（如台灣、喜馬拉雅山、安地斯山脈），具有淺中深源地震與逆斷層。(3) 錯動性邊界：板塊水平擦撞錯動（如美國聖安德烈亞斯斷層），多淺源地震但少火山。",
                  formula: "張裂：中洋脊・正斷層　｜　聚合：海溝／造山・逆斷層　｜　錯動：平移斷層",
                  svgCaption: "張裂性（中洋脊）與聚合性（海溝隱沒帶）邊界對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="張裂性與聚合性板塊邊界剖面圖">
  <defs>
    <marker id="jhbe9-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="jhbe9-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">張裂性邊界（中洋脊）與聚合性邊界（隱沒帶）</text>
  <rect x="24" y="138" width="432" height="104" fill="#fee2e2"/>
  <path d="M 24 114 L 112 114 L 130 96 L 148 114 L 274 114 L 336 186 L 316 196 L 260 138 L 24 138 Z" fill="#64748b" stroke="#1e293b"/>
  <path d="M 304 114 L 352 78 L 384 102 L 456 102 L 456 146 L 328 146 Z" fill="#d6d3d1" stroke="#57534e"/>
  <path d="M 130 220 L 130 112" stroke="#dc2626" stroke-width="3" marker-end="url(#jhbe9-u3-m2)"/>
  <line x1="112" y1="86" x2="64" y2="86" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u3-m1)"/>
  <line x1="148" y1="86" x2="196" y2="86" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u3-m1)"/>
  <line x1="252" y1="98" x2="294" y2="122" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u3-m1)"/>
  <g class="svg-anno">
    <text x="130" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">中洋脊（張裂生成新洋殼）</text>
    <text x="292" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">海溝（聚合隱沒）</text>
    <text x="394" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">火山島弧／造山帶</text>
    <text x="130" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">岩漿湧出（距脊愈遠岩層愈老）</text>
    <text x="382" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">軟流圈（深淺地震帶）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握台灣位於歐亞板塊與菲律賓海板塊的聚合碰撞機制、花東縱谷板塊縫合線，以及地震規模與震度的核心區別。",
              quickCheck: "一次地震只有「一個」地震規模（表釋放能量），但各地有不同的「震度」（表搖晃破壞程度，通常離震央愈近震度愈大）。",
              keyPoints: [
                {
                  heading: "台灣板塊構造與造山運動：花東縱谷縫合線",
                  content:
                    "台灣位於「歐亞板塊（西側）」與「菲律賓海板塊（東側）」的聚合性邊界上，菲律賓海板塊以每年約 8 公分的速度向西北方擠壓歐亞板塊，強烈擠壓造成台灣島不斷隆起造山（如中央山脈高處可見海洋沉積岩與貝類化石），並形成多條逆斷層與頻繁地震。台灣本島的板塊交界縫合線即為「花東縱谷」：縱谷以東的海岸山脈、綠島與蘭嶼屬於菲律賓海板塊，縱谷以西的中央山脈、西部麓山帶與平原皆屬歐亞板塊。",
                  formula: "歐亞板塊（西）⇄ 擠壓聚合（花東縱谷為界）⇄ 菲律賓海板塊（東・向西北推擠）",
                  svgCaption: "台灣東西向板塊碰撞與花東縱谷交界示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣板塊聚合與花東縱谷示意圖">
  <defs>
    <marker id="jhbe9-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhbe9-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣東西剖面：歐亞板塊與菲律賓海板塊聚合造山</text>
  <path d="M 24 148 L 136 148 L 228 74 L 298 148 L 298 228 L 24 228 Z" fill="#fde68a" stroke="#b45309" stroke-width="1.6"/>
  <path d="M 306 148 L 352 106 L 392 148 L 456 148 L 456 228 L 306 228 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.6"/>
  <line x1="302" y1="138" x2="302" y2="232" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>
  <line x1="60" y1="196" x2="150" y2="196" stroke="#2563eb" stroke-width="2.6" marker-end="url(#jhbe9-u3-m4)"/>
  <line x1="424" y1="196" x2="334" y2="196" stroke="#dc2626" stroke-width="2.6" marker-end="url(#jhbe9-u3-m3)"/>
  <g class="svg-anno">
    <text x="80" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">西部平原</text>
    <text x="228" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">中央山脈</text>
    <text x="302" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">花東縱谷</text>
    <text x="372" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">海岸山脈</text>
    <text x="148" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">歐亞板塊（西）</text>
    <text x="384" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">菲律賓海板塊（東）</text>
  </g>
</svg>`
                },
                {
                  heading: "震源、震央、地震規模與地震震度的差異",
                  content:
                    "地底岩層斷裂錯動釋放能量的起始點稱為「震源」，其正上方地表投影點稱為「震央」，兩者垂直距離為「震源深度」。衡量地震有兩項完全不同的指標：(1) 地震規模（M）：表示地震釋放的「總能量大小」，沒有單位、以小數表示（如 6.4），「同一次地震全台灣只有一個規模數值」。(2) 地震震度：表示某地點感受到的「地表搖晃與破壞程度」，台灣現行採 0〜7 級（5 級與 6 級細分弱／強），以整數加「級」表示；通常離震央愈近、震源愈淺或位處鬆軟盆地（盆地效應），震度愈大。",
                  formula: "規模 M：釋放總能量（一次地震唯一值・無單位）　｜　震度：各地搖晃程度（0〜7 級）",
                  svgCaption: "震源、震央與各地震度隨距離衰減示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="震源震央與震度分布示意圖">
  <defs>
    <radialGradient id="jhbe9-u3-g2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0.05"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">震源、震央與地震規模 vs 各地震度比較</text>
  <rect x="24" y="96" width="432" height="142" fill="#e2e8f0" stroke="#64748b"/>
  <circle cx="176" cy="186" r="64" fill="url(#jhbe9-u3-g2)"/>
  <circle cx="176" cy="186" r="40" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
  <circle cx="176" cy="186" r="7" fill="#dc2626"/>
  <line x1="176" y1="96" x2="176" y2="178" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="176" cy="96" r="5.5" fill="#1d4ed8"/>
  <circle cx="294" cy="96" r="5" fill="#d97706"/>
  <circle cx="404" cy="96" r="5" fill="#16a34a"/>
  <g class="svg-anno">
    <text x="176" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">震央（6 弱）</text>
    <text x="294" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">甲市（4 級）</text>
    <text x="404" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">乙市（2 級）</text>
    <text x="186" y="144" font-size="11" font-weight="700" fill="#0f172a">震源深度</text>
    <text x="176" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">震源（規模 M ＝ 6.5）</text>
    <text x="352" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">全區規模皆為 6.5</text>
    <text x="352" y="198" text-anchor="middle" font-size="11" fill="#475569">震度隨距離與地質而異</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中地震學：運用 P 波與 S 波到達時間差計算震央距，並掌握芮氏規模每差 1 與差 2 的能量倍數換算。",
              quickCheck: "[超綱延伸] 規模每增加 1，釋放能量約增 32 倍（差 2 約增 32² ≈ 1000 倍）；P 波速度大於 S 波，時距差 Δt 愈大表示離震央愈遠。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 地震 P 波與 S 波時距差定位震央距",
                  content:
                    "地震發生時會同時發出兩種體波：P 波（縱波，速度較快，約 6〜8 km/s，可穿透固液氣三態）與 S 波（橫波，速度較慢，約 3〜4 km/s，僅能通過固體，無法通過液態外核）。因兩者波速不同，距離震源愈遠，P 波與 S 波到達測站的時間差 Δt 愈長。已知波速 vₚ 與 vₛ 時，震源距 d 滿足 Δt ＝ d/vₛ − d/vₚ，整理得 d ＝ Δt · (vₚ · vₛ) / (vₚ − vₛ)。至少須結合「三個不同測站」畫圓交會，才能唯一決定震央位置。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x394;</mi><mi>t</mi><mo>=</mo><mfrac><mi>d</mi><msub><mi>v</mi><mi>s</mi></msub></mfrac><mo>&#x2212;</mo><mfrac><mi>d</mi><msub><mi>v</mi><mi>p</mi></msub></mfrac><mo>&#x21D2;</mo><mi>d</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mi>p</mi></msub><msub><mi>v</mi><mi>s</mi></msub></mrow><mrow><msub><mi>v</mi><mi>p</mi></msub><mo>&#x2212;</mo><msub><mi>v</mi><mi>s</mi></msub></mrow></mfrac><mi>&#x394;</mi><mi>t</mi></math>',
                  svgCaption: "P 波與 S 波走時曲線與時距差 Δt 求震央距",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="P波與S波時距差示意圖">
  <defs>
    <marker id="jhbe9-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 地震 P 波／S 波到達時間差 Δt 定位</text>
  <line x1="62" y1="210" x2="436" y2="210" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u3-m5)"/>
  <line x1="62" y1="210" x2="62" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u3-m5)"/>
  <line x1="62" y1="210" x2="404" y2="122" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="62" y1="210" x2="366" y2="54" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="276" y1="100" x2="276" y2="155" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 3"/>
  <circle cx="276" cy="100" r="4" fill="#dc2626"/>
  <circle cx="276" cy="155" r="4" fill="#2563eb"/>
  <g class="svg-anno">
    <text x="54" y="64" text-anchor="end" font-size="11" fill="#334155">時間 t</text>
    <text x="430" y="232" text-anchor="end" font-size="11" fill="#334155">震央距 d (km)</text>
    <text x="372" y="64" font-size="11.5" font-weight="700" fill="#dc2626">S 波（較慢）</text>
    <text x="408" y="128" font-size="11.5" font-weight="700" fill="#2563eb">P 波（較快）</text>
    <text x="286" y="132" font-size="11.5" font-weight="700" fill="#059669">時距差 Δt</text>
    <text x="240" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">Δt 愈大 ⇒ 離震央愈遠；至少須 3 個測站才能交會定出震央</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 地震規模對數尺度與 32 倍能量換算",
                  content:
                    "芮氏規模採對數尺度定義：地震規模每相差 1.0，地震波最大振幅相差 10 倍，而釋放的總能量約相差 31.6 倍（計算常取 32 倍）；若規模相差 2.0，釋放能量約相差 32 × 32 ≈ 1000 倍（精確值 10³ ＝ 1000 倍）；若規模相差 0.2，能量約相差 2 倍。例如規模 7.0 地震釋放的能量，約相當於 32 個規模 6.0 地震、或 1000 個規模 5.0 地震的能量總和。",
                  formula: "ΔM ＝ 1 ⇒ 能量 × 32　｜　ΔM ＝ 2 ⇒ 能量 × 1000　｜　ΔM ＝ 0.2 ⇒ 能量 × 2",
                  svgCaption: "地震規模差與釋放能量倍數對數對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地震規模與能量倍數對照圖">
  <defs>
    <marker id="jhbe9-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 芮氏規模差與釋放能量倍數（指數級增長）</text>
  <rect x="44" y="182" width="84" height="28" rx="6" fill="#bae6fd" stroke="#0284c7"/>
  <rect x="192" y="128" width="96" height="82" rx="6" fill="#fed7aa" stroke="#ea580c"/>
  <rect x="348" y="54" width="98" height="156" rx="6" fill="#fca5a5" stroke="#dc2626"/>
  <path d="M 134 190 Q 162 170 186 160" fill="none" stroke="#b91c1c" stroke-width="2" marker-end="url(#jhbe9-u3-m6)"/>
  <path d="M 294 150 Q 320 124 342 108" fill="none" stroke="#b91c1c" stroke-width="2" marker-end="url(#jhbe9-u3-m6)"/>
  <g class="svg-anno">
    <text x="86" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">M ＝ 5.0</text>
    <text x="86" y="172" text-anchor="middle" font-size="11" fill="#334155">1 倍基準</text>
    <text x="240" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">M ＝ 6.0</text>
    <text x="240" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ea580c">約 32 倍</text>
    <text x="397" y="136" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">M ＝ 7.0</text>
    <text x="397" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">約 1000 倍</text>
    <text x="160" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">×32</text>
    <text x="318" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">×32</text>
    <text x="240" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">規模差 1 ⇒ 能量差 32 倍；規模差 2 ⇒ 能量差 1000 倍</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "地震規模與震度、岩石圈與地殼的常見混淆",
              subtitle: "會考最愛考「同一地震各地規模相同、震度不同」與「板塊不只包含地殼」",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["規模 vs 震度", "誤以為離震央愈遠，地震規模數值也會變小", "同一地震全區「規模」完全相同（表能量）；只有「震度」會隨距離與地質改變"],
                ["板塊範圍", "誤以為「板塊 ＝ 地殼」或「地殼浮在地函上」", "板塊是「岩石圈」（地殼＋上部地函頂部），漂浮在具熱對流的「軟流圈」上"],
                ["大陸 vs 海洋地殼", "誤以為海洋地殼較厚且由花岡岩組成", "海洋地殼較薄（約 7 km）但密度大（玄武岩質）；大陸地殼較厚但密度小（花岡岩質）"]
              ],
              tip: "看到數字有小數點且沒單位（如 6.8）就是「規模」；看到整數加「級」或「弱／強」（如 5 弱）就是「震度」！"
            },
            {
              title: "板塊邊界與台灣地理歸屬陷阱",
              subtitle: "釐清中洋脊岩層年齡對稱分布與花東縱谷東西歸屬",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["中洋脊岩齡", "誤以為愈靠近中洋脊的海底玄武岩愈古老", "中洋脊為新岩漿湧出處，故距中洋脊愈近岩層「愈年輕」，往兩側對稱變老"],
                ["台灣板塊界線", "誤以為中央山脈是歐亞與菲律賓海板塊的交界", "花東縱谷才是縫合交界線；中央山脈屬歐亞板塊，僅海岸山脈與綠島蘭嶼屬菲律賓海板塊"],
                ["斷層受力型態", "混淆正斷層與逆斷層的受力方向", "張裂拉張 → 上盤下滑（正斷層）；聚合擠壓 → 上盤上衝（逆斷層，如台灣車籠埔斷層）"]
              ],
              tip: "台灣受板塊「擠壓」，故台灣本島災害性大地震絕大多數由「逆斷層」引發（上盤向上擠推）！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u3-q1",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "地球內部構造與板塊定義",
              stem: "關於地球內部構造與板塊構造學說的敘述，下列何者正確？",
              options: [
                { label: "A", text: "板塊由地殼與上部地函頂部的剛性岩石圈組成，位於軟流圈之上" },
                { label: "B", text: "地殼是地球體積與質量占比最大的構造分層" },
                { label: "C", text: "海洋地殼厚度比大陸地殼厚，且主要成分為花岡岩" },
                { label: "D", text: "地核分為液態內核與固態外核，主要成分為矽與氧" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "板塊即岩石圈，包含地殼與軟流圈以上的剛性上部地函。",
                  "地函體積占比最大；海洋地殼薄且為玄武岩質；地核外液內固且主要為鐵鎳。"
                ],
                conceptBasis: "掌握岩石圈與軟流圈定義及地殼、地函、地核組成差異。",
                formula: "岩石圈（板塊）＝ 地殼 ＋ 上部地函頂部",
                optionAnalysis: {
                  A: "正確：岩石圈構成板塊，受下方軟流圈熱對流帶動而移動。",
                  B: "錯誤：體積與質量占比最大的是「地函」，地殼最薄。",
                  C: "錯誤：海洋地殼較薄、密度較大，主要為玄武岩質。",
                  D: "錯誤：地核是「外核液態、內核固態」，主要成分為鐵與鎳。"
                }
              }
            },
            {
              id: "jh9-1-u3-q2",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "地震規模與震度辨析",
              stem: "花蓮外海發生一起芮氏規模 6.2 的地震，測得花蓮市震度為 5 強、台北市震度為 3 級、高雄市震度為 2 級。關於此次地震在台北與高雄的紀錄，下列敘述何者正確？",
              options: [
                { label: "A", text: "兩地測得的地震規模皆為 6.2，但震度不同" },
                { label: "B", text: "台北市規模為 3 級、高雄市規模為 2 級" },
                { label: "C", text: "高雄市離震央較遠，故該地地震規模小於 6.2" },
                { label: "D", text: "台北震度比高雄大，代表台北地下震源釋放的能量較多" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "地震規模（6.2）代表此次震源釋放的總能量，對所有測站皆為同一數值。",
                  "震度代表各地地表搖晃程度，會隨震央距與場址地質條件而不同。"
                ],
                conceptBasis: "同一次地震僅有單一規模數值，各地震度則因距離與地質而異。",
                formula: "全區規模 ＝ 6.2（相同）　｜　各地震度不同",
                optionAnalysis: {
                  A: "正確：一次地震只有一個規模 6.2，各地震度則依搖晃程度分級。",
                  B: "錯誤：3 級與 2 級是「震度」，不是規模。",
                  C: "錯誤：地震規模不會隨距離變遠而減小。",
                  D: "錯誤：此次地震只有一個震源（花蓮外海），並非台北地下另有震源。"
                }
              }
            },
            {
              id: "jh9-1-u3-q3",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "中洋脊張裂與海底岩層年齡",
              stem: "探測船橫越大西洋中洋脊，在距離中洋脊軸線不同距離的海底鑽取玄武岩岩心（甲距中洋脊 20 km、乙距中洋脊 120 km、丙距中洋脊 300 km）。關於三處海底岩石年齡與板塊邊界類型，下列何者正確？",
              options: [
                { label: "A", text: "屬張裂性板塊邊界，岩石年齡由年輕到古老依序為：甲 ＜ 乙 ＜ 丙" },
                { label: "B", text: "屬張裂性板塊邊界，岩石年齡由年輕到古老依序為：丙 ＜ 乙 ＜ 甲" },
                { label: "C", text: "屬聚合性板塊邊界，中洋脊是海洋板塊隱沒消失的深海溝" },
                { label: "D", text: "屬錯動性板塊邊界，三處海底玄武岩年齡完全相同" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "大西洋中洋脊是張裂性板塊邊界，地函岩漿由中洋脊軸線湧出冷卻形成最新海洋地殼。",
                  "隨著海底擴張向兩側推移，距中洋脊愈遠的玄武岩年齡愈古老，故甲最年輕、丙最古老。"
                ],
                conceptBasis: "海底擴張學說：中洋脊兩側海洋地殼年齡呈對稱分布，距脊愈遠愈老。",
                formula: "距中洋脊距離：甲(20) ＜ 乙(120) ＜ 丙(300) ⇒ 年齡：甲 ＜ 乙 ＜ 丙",
                optionAnalysis: {
                  A: "正確：張裂邊界新岩殼生成於中洋脊，故年齡甲 ＜ 乙 ＜ 丙。",
                  B: "錯誤：年齡順序完全顛倒。",
                  C: "錯誤：海溝才是聚合隱沒處，中洋脊為張裂新生處。",
                  D: "錯誤：中洋脊非錯動邊界，且不同距離岩齡不同。"
                }
              }
            },
            {
              id: "jh9-1-u3-q4",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "台灣板塊碰撞與花東縱谷",
              stem: "地質學家在海拔超過 3000 公尺的台灣中央山脈岩層中，發現了數百萬年前的海洋貝類化石。關於此現象與台灣板塊構造的關聯，下列推論何者最正確？",
              options: [
                { label: "A", text: "歐亞板塊與菲律賓海板塊聚合擠壓，將原海底沉積岩隆起抬升成高山" },
                { label: "B", text: "數百萬年前全球海平面曾高過今日玉山山頂 3000 公尺" },
                { label: "C", text: "中央山脈屬於菲律賓海板塊，因張裂作用從海底浮出水面" },
                { label: "D", text: "這些海洋貝類是被古代颱風吹上中央山脈山頂後石化" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "台灣位於歐亞板塊與菲律賓海板塊的聚合性邊界，持續擠壓造山作用將原沉積於海盆中的岩層抬升至高海拔。",
                  "花東縱谷為兩板塊縫合線，中央山脈位於縱谷以西，屬於歐亞板塊。"
                ],
                conceptBasis: "聚合性板塊碰撞造山使海底沉積岩層隆起形成高山。",
                formula: "板塊聚合擠壓 → 造山抬升 → 高山出現海相化石",
                optionAnalysis: {
                  A: "正確：板塊聚合碰撞造山將古代海底沉積岩抬升至高山。",
                  B: "錯誤：海平面不可能高出今日 3000 公尺，實為陸地抬升。",
                  C: "錯誤：中央山脈位於花東縱谷以西，屬歐亞板塊，且為聚合而非張裂。",
                  D: "錯誤：化石嵌入岩層內部，是原本在海底沉積壓密而成。"
                }
              }
            },
            {
              id: "jh9-1-u3-q5",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・P 波與 S 波時距差求震央距 [超綱延伸]",
              stem: "[超綱延伸] 假設某地區地殼中地震 P 波平均波速為 6 km/s、S 波平均波速為 3 km/s。若某測站測得某淺源地震的 P 波比 S 波早 15 秒到達（時距差 Δt ＝ 15 s），則此測站距離震央約為多少公里？",
              options: [
                { label: "A", text: "45 km" },
                { label: "B", text: "90 km" },
                { label: "C", text: "135 km" },
                { label: "D", text: "180 km" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依時距差公式 Δt ＝ d/vₛ − d/vₚ，代入數據：15 ＝ d/3 − d/6 ＝ d/6。",
                  "解得震央距 d ＝ 15 × 6 ＝ 90 km。"
                ],
                conceptBasis: "[超綱延伸] 利用 P 波與 S 波波速差及到達時間差 Δt 定量計算震央距。",
                formula: "d ＝ [vₚ · vₛ / (vₚ − vₛ)] · Δt ＝ (6 × 3 / 3) × 15 ＝ 90 km",
                optionAnalysis: {
                  A: "錯誤：誤直接用 S 波速度 3 km/s × 15 s ＝ 45 km。",
                  B: "正確：d/3 − d/6 ＝ 15 ⇒ d ＝ 90 km。",
                  C: "錯誤：波速差公式計算失誤。",
                  D: "錯誤：算成兩倍距離。"
                }
              }
            },
            {
              id: "jh9-1-u3-q6",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・芮氏規模能量倍數換算 [超綱延伸]",
              stem: "[超綱延伸] 已知地震芮氏規模每增加 1.0，釋放的總能量約增加為 32 倍。比較甲地震（規模 7.2）與乙地震（規模 5.2），甲地震釋放的能量約為乙地震的幾倍？",
              options: [
                { label: "A", text: "2 倍" },
                { label: "B", text: "64 倍" },
                { label: "C", text: "100 倍" },
                { label: "D", text: "1000 倍" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "兩地震規模差 ΔM ＝ 7.2 − 5.2 ＝ 2.0。",
                  "規模每差 1 能量差約 31.6（≈32）倍，差 2 則能量差約 31.6² ＝ 1000 倍（32² ＝ 1024 ≈ 1000 倍）。"
                ],
                conceptBasis: "[超綱延伸] 芮氏規模屬對數尺度，ΔM ＝ 1 能量 × 32、ΔM ＝ 2 能量 × 1000。",
                formula: "ΔM ＝ 2.0 ⇒ 能量比 ≈ 32² ≈ 1000 倍",
                optionAnalysis: {
                  A: "錯誤：規模差 2 不是線性 2 倍。",
                  B: "錯誤：誤把 32 × 2 ＝ 64 當成乘積，應為 32 的平方。",
                  C: "錯誤：100 倍是地震波最大振幅比（10²），非能量比。",
                  D: "正確：規模差 2.0，釋放能量相差約 1000 倍。"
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
      bookTitle: "國中地科九下：大氣天氣、天文月相潮汐與氣候變遷",
      units: [
        /* ==================== Unit 4: jh9-2-u1 (Ch4) ==================== */
        {
          id: "jh9-2-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中地科",
          track: "地科",
          code: "Ch4",
          title: "大氣垂直分層、氣壓風向、鋒面與台灣天氣",
          subtitle: "對流平流層、高低壓北半球氣流、冷暖滯留鋒梅雨、颱風與相對濕度露點",
          examTags: ["大氣分層", "相對濕度與露點", "高低氣壓氣流", "冷鋒與滯留鋒", "台灣季節天氣", "颱風與焚風"],
          summary:
            "本單元認識地球大氣組成與對流層、平流層垂直溫度變化，掌握飽和含水量、露點與相對濕度的成雲致雨機制；進而判讀地面天氣圖的等壓線疏密（風速）、北半球高低氣壓水平與垂直氣流，以及冷鋒、暖鋒、滯留鋒（梅雨）與颱風對台灣四季天氣的影響。",
          seniorBridge: {
            title: "高中銜接：乾濕絕熱直減率（焚風定量）與科氏力地轉風平衡",
            desc: "九下氣壓風向與成雲致雨原理，直接銜接高中地科「絕熱膨脹降溫計算焚風與氣壓梯度力／科氏力向量分析」。",
            href: "../../earth/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記大氣成分與垂直分層特徵（對流層、平流層臭氧層），並理解飽和含水量與相對濕度的基本概念。",
              quickCheck: "對流層高度愈高溫度愈低（天氣現象都在此層）；平流層含臭氧層吸收紫外線，故高度愈高溫度愈高、氣流平穩適合長途客機飛行。",
              keyPoints: [
                {
                  heading: "大氣組成與垂直分層（對流層與平流層）",
                  content:
                    "乾燥大氣中氮氣（N₂）約占 78%、氧氣（O₂）約占 21%、氬氣與二氧化碳（CO₂）等占約 1%；此外還有隨時間地點劇烈變動的「變動氣體（水氣、CO₂、臭氧）」。依氣溫隨高度的變化，大氣由下而上分為：(1) 對流層（0〜12 km）：集中大部分空氣與幾乎全部水氣，高度愈高溫度愈低（每升高 1 km 約降 6.5°C），對流旺盛，所有雲雨雷電皆發生於此。(2) 平流層（12〜50 km）：含「臭氧層（O₃）」吸收太陽紫外線放熱，故高度愈高溫度愈高，氣流水平穩定適合民航機巡航。",
                  formula: "對流層：高↑溫↓（有天氣現象）　｜　平流層：高↑溫↑（臭氧吸收紫外線）",
                  svgCaption: "大氣垂直溫度分布曲線與對流層／平流層特徵",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大氣垂直分層與氣溫曲線圖">
  <defs>
    <marker id="jhbe9-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">大氣垂直分層與氣溫隨高度變化曲線</text>
  <rect x="64" y="172" width="188" height="42" fill="#dbeafe" opacity="0.7"/>
  <rect x="64" y="114" width="188" height="58" fill="#fef3c7" opacity="0.7"/>
  <rect x="64" y="68" width="188" height="46" fill="#e0e7ff" opacity="0.6"/>
  <line x1="64" y1="214" x2="258" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u4-m1)"/>
  <line x1="64" y1="214" x2="64" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u4-m1)"/>
  <polyline points="212,214 114,172 192,114 96,68 176,48" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <g class="svg-anno">
    <text x="58" y="176" text-anchor="end" font-size="10.5" fill="#334155">12km</text>
    <text x="58" y="118" text-anchor="end" font-size="10.5" fill="#334155">50km</text>
    <text x="58" y="72" text-anchor="end" font-size="10.5" fill="#334155">85km</text>
    <text x="254" y="232" text-anchor="end" font-size="11" fill="#334155">溫度 (°C) →</text>
    <rect x="272" y="54" width="188" height="162" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="284" y="80" font-size="11.5" font-weight="700" fill="#4338ca">中氣層：高↑溫↓（流星）</text>
    <text x="284" y="114" font-size="11.5" font-weight="700" fill="#b45309">平流層：高↑溫↑</text>
    <text x="284" y="134" font-size="10.5" fill="#78716c">含臭氧層・客機飛行</text>
    <text x="284" y="170" font-size="11.5" font-weight="700" fill="#1d4ed8">對流層：高↑溫↓</text>
    <text x="284" y="190" font-size="10.5" fill="#475569">集中水氣・雲雨雷電</text>
  </g>
</svg>`
                },
                {
                  heading: "飽和水氣量、相對濕度與成雲致雨條件",
                  content:
                    "空氣能容納的最大水氣量（飽和含水量）隨溫度升高而增加。相對濕度（RH）定義為「實際水氣含量 ÷ 該溫度下飽和含水量 × 100%」。當空氣中實際水氣不變而溫度下降時，飽和含水量降低、相對濕度上升；降溫至相對濕度達 100% 時的溫度稱為「露點」，繼續降溫水氣便會凝結成小水滴（雲、霧、露）。自然界成雲致雨最主要機制是「空氣上升 → 氣壓降低而膨脹冷卻 → 降溫達露點凝結成雲」。",
                  formula: "相對濕度 RH ＝ (實際含水量 / 同溫飽和含水量) × 100%　｜　上升膨脹冷卻 → 成雲",
                  svgCaption: "飽和含水量隨溫度上升曲線與露點降溫成雲示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="飽和含水量與相對濕度曲線圖">
  <defs>
    <marker id="jhbe9-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="jhbe9-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">飽和含水量曲線、相對濕度與降溫達露點</text>
  <line x1="66" y1="210" x2="432" y2="210" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u4-m2)"/>
  <line x1="66" y1="210" x2="66" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u4-m2)"/>
  <path d="M 66 196 Q 210 184 378 62" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="326" cy="144" r="5" fill="#1d4ed8"/>
  <line x1="320" y1="144" x2="248" y2="144" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#jhbe9-u4-m3)"/>
  <circle cx="240" cy="144" r="5" fill="#059669"/>
  <line x1="326" y1="100" x2="326" y2="210" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>
  <g class="svg-anno">
    <text x="58" y="64" text-anchor="end" font-size="11" fill="#334155">含水量</text>
    <text x="424" y="232" text-anchor="end" font-size="11" fill="#334155">溫度 (°C) →</text>
    <text x="384" y="64" font-size="11" font-weight="700" fill="#dc2626">飽和曲線 (100%)</text>
    <text x="334" y="148" font-size="11" font-weight="700" fill="#1d4ed8">A (未飽和)</text>
    <text x="236" y="132" text-anchor="end" font-size="11" font-weight="700" fill="#059669">降溫達露點</text>
    <text x="240" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">實際水氣不變時：降溫 → 飽和值變小 → 相對濕度上升至飽和凝結</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "判讀北半球高低氣壓水平與垂直氣流、等壓線疏密與風速，以及冷鋒、滯留鋒（梅雨）與颱風對台灣天氣的影響。",
              quickCheck: "北半球地面高壓「順時針向外旋出、中心下沉晴朗」；低壓「逆時針向內旋入、中心上升易成雲降雨」。",
              keyPoints: [
                {
                  heading: "北半球高低氣壓氣流與地面天氣圖判讀",
                  content:
                    "風由高氣壓吹向低氣壓，且等壓線愈「密集」，氣壓變化愈劇烈、風速愈強。受地球自轉偏向力與地表摩擦力影響，北半球地面氣流呈現：(1) 高氣壓（H）：氣流「順時針方向向外旋出」，中心空氣「下沉增溫」，水氣不易凝結，故天氣晴朗乾燥。(2) 低氣壓（L）：氣流「逆時針方向向內旋入」，中心空氣「上升膨脹冷卻」，易成雲致雨（颱風即熱帶海洋形成的強烈低氣壓，中心為下沉晴朗的颱風眼）。",
                  formula: "北半球 H：順時針外旋・下沉晴朗　｜　北半球 L：逆時針內旋・上升陰雨",
                  svgCaption: "北半球地面高氣壓與低氣壓水平旋轉與垂直氣流圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北半球高低氣壓氣流示意圖">
  <defs>
    <marker id="jhbe9-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="jhbe9-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">北半球地面高氣壓（H）與低氣壓（L）氣流</text>
  <circle cx="128" cy="128" r="56" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="128" cy="128" r="30" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="128" y="135" text-anchor="middle" font-size="22" font-weight="700" fill="#1d4ed8">H</text>
  <path d="M 128 96 Q 158 92 178 112" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u4-m4)"/>
  <path d="M 160 128 Q 164 158 144 178" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u4-m4)"/>
  <path d="M 128 160 Q 98 164 78 144" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u4-m4)"/>
  <path d="M 96 128 Q 92 98 112 78" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#jhbe9-u4-m4)"/>
  <circle cx="352" cy="128" r="56" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="352" cy="128" r="30" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="352" y="135" text-anchor="middle" font-size="22" font-weight="700" fill="#dc2626">L</text>
  <path d="M 404 112 Q 386 92 360 100" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#jhbe9-u4-m5)"/>
  <path d="M 368 180 Q 388 162 380 136" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#jhbe9-u4-m5)"/>
  <path d="M 300 144 Q 318 164 344 156" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#jhbe9-u4-m5)"/>
  <path d="M 336 76 Q 316 94 324 120" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#jhbe9-u4-m5)"/>
  <g class="svg-anno">
    <text x="128" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">順時針外旋・中心下沉</text>
    <text x="128" y="228" text-anchor="middle" font-size="11" fill="#334155">天氣晴朗乾燥</text>
    <text x="352" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">逆時針內旋・中心上升</text>
    <text x="352" y="228" text-anchor="middle" font-size="11" fill="#334155">成雲降雨（含颱風）</text>
  </g>
</svg>`
                },
                {
                  heading: "冷鋒、暖鋒、滯留鋒與台灣四季天氣系統",
                  content:
                    "冷暖氣團交界處稱為鋒面，因暖空氣密度小一律被迫沿鋒面抬升，故鋒面附近常伴隨雲雨：(1) 冷鋒（藍色三角形）：冷氣團勢力強主動推進，將暖空氣劇烈抬升，過境時出現「氣溫驟降、氣壓升高、轉偏北風、短時強陣雨」，雨區集中在鋒面附近與「鋒後」。(2) 滯留鋒（藍三角與紅半圓交替）：冷暖氣團勢力相當、徘徊不前，每年 5〜6 月在台灣上空形成「梅雨季」，帶來連續多日降雨。(3) 台灣季節天氣：冬季受蒙古大陸冷高壓影響吹「東北季風」（迎風面北部東部陰雨、背風面中南部乾晴）；夏季受太平洋暖高壓影響吹「西南季風」，常有午後雷陣雨與颱風。",
                  formula: "冷鋒過境：氣溫↓・氣壓↑・陣雨（鋒後）　｜　5〜6 月滯留鋒 → 梅雨季",
                  svgCaption: "冷鋒剖面與滯留鋒（台灣梅雨）符號與降雨區對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冷鋒剖面與降雨區示意圖">
  <defs>
    <marker id="jhbe9-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="jhbe9-u4-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">冷鋒推進剖面：暖空氣劇烈抬升形成鋒後陣雨</text>
  <rect x="24" y="204" width="432" height="32" fill="#d6d3d1"/>
  <path d="M 24 204 L 24 128 Q 168 134 282 204 Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
  <ellipse cx="222" cy="86" rx="58" ry="26" fill="#94a3b8" stroke="#475569"/>
  <line x1="68" y1="176" x2="176" y2="176" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#jhbe9-u4-m6)"/>
  <path d="M 328 176 Q 278 156 244 114" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#jhbe9-u4-m7)"/>
  <line x1="202" y1="116" x2="194" y2="148" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="226" y1="116" x2="218" y2="156" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="250" y1="116" x2="242" y2="164" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="4 3"/>
  <g class="svg-anno">
    <text x="114" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">冷氣團（主動推進）</text>
    <text x="368" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">暖氣團被迫抬升</text>
    <text x="222" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">積雨雲（強陣雨）</text>
    <text x="282" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">鋒面交界（雨區偏鋒後）</text>
    <text x="380" y="64" text-anchor="middle" font-size="11" fill="#475569">冷鋒過境：氣溫↓ 氣壓↑</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中大氣科學：運用乾濕絕熱直減率定量計算地形雨與背風面焚風溫度，並解析科氏力與地轉風平衡。",
              quickCheck: "[超綱延伸] 未飽和空氣上升／下沉採乾絕熱直減率（10°C/km）；飽和凝結釋放潛熱採濕絕熱直減率（約 6°C/km），故越山後背風面形成高溫乾燥的焚風。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 乾濕絕熱直減率與台灣台東焚風計算",
                  content:
                    "當颱風或西南氣流吹向中央山脈時，迎風面空氣受地形抬升膨脹降溫：未達露點前以「乾絕熱直減率（約 10°C/km）」降溫；達露點凝結成雲降雨後，因水氣凝結釋放潛熱抵銷部分冷卻，改以較慢的「濕絕熱直減率（約 6°C/km）」降溫。空氣翻越山頂後水氣已大幅流失，在背風面（如台東）下沉壓縮增溫，全程幾乎維持未飽和狀態，以「乾絕熱直減率（10°C/km）」劇烈增溫，導致背風面氣溫遠高於原迎風面，形成高溫乾燥的「焚風」。",
                  formula: "乾絕熱：±10°C/km　｜　濕絕熱：−6°C/km　｜　背風面增溫 ＞ 迎風面降溫 → 焚風",
                  svgCaption: "氣流越過中央山脈產生地形雨與背風面焚風定量圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="焚風乾濕絕熱溫度計算圖">
  <defs>
    <marker id="jhbe9-u4-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="jhbe9-u4-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 乾濕絕熱直減率與背風面焚風效應</text>
  <polygon points="44,218 240,68 436,218" fill="#d6d3d1" stroke="#57534e" stroke-width="1.8"/>
  <line x1="24" y1="168" x2="240" y2="168" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3"/>
  <path d="M 62 204 L 130 152" stroke="#0284c7" stroke-width="2.4" marker-end="url(#jhbe9-u4-m8)"/>
  <path d="M 142 142 L 222 80" stroke="#0369a1" stroke-width="2.4" marker-end="url(#jhbe9-u4-m8)"/>
  <path d="M 260 80 L 408 198" stroke="#dc2626" stroke-width="2.6" marker-end="url(#jhbe9-u4-m9)"/>
  <g class="svg-anno">
    <text x="64" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">迎風面 0 km：28°C</text>
    <text x="128" y="130" text-anchor="end" font-size="10.5" font-weight="700" fill="#0284c7">乾 −10°C/km</text>
    <text x="176" y="88" text-anchor="end" font-size="10.5" font-weight="700" fill="#0369a1">濕 −6°C/km (降雨)</text>
    <text x="240" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">山頂 3 km：6°C</text>
    <text x="358" y="128" font-size="11" font-weight="700" fill="#dc2626">乾 ＋10°C/km</text>
    <text x="410" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">背風面 0 km：36°C 焚風</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 氣壓梯度力、科氏力與高空地轉風",
                  content:
                    "驅動空氣移動的原始動力是「氣壓梯度力」，方向恆垂直等壓線由高壓指向低壓。一旦空氣開始運動，地球自轉會產生「科氏力」，在北半球使運動物體向「行進方向右側」偏轉（南半球向左偏），且緯度愈高、風速愈大，科氏力愈強（赤道為 0）。在高空忽略摩擦力時，當氣壓梯度力與科氏力大小相等、方向相反達平衡，風向會「平行等壓線」吹拂（北半球背風而立，低壓在左、高壓在右），稱為「地轉風」。",
                  formula: "北半球科氏力向右偏　｜　高空地轉風：氣壓梯度力 ＝ 科氏力（平行等壓線）",
                  svgCaption: "北半球高空地轉風受力平衡向量圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北半球高空地轉風受力平衡圖">
  <defs>
    <marker id="jhbe9-u4-m10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="jhbe9-u4-m11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhbe9-u4-m12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 北半球高空地轉風（忽略摩擦力平衡）</text>
  <line x1="40" y1="68" x2="440" y2="68" stroke="#94a3b8" stroke-width="1.6"/>
  <line x1="40" y1="134" x2="440" y2="134" stroke="#94a3b8" stroke-width="1.6"/>
  <line x1="40" y1="200" x2="440" y2="200" stroke="#94a3b8" stroke-width="1.6"/>
  <circle cx="216" cy="134" r="6" fill="#0f172a"/>
  <line x1="216" y1="134" x2="216" y2="76" stroke="#1d4ed8" stroke-width="2.6" marker-end="url(#jhbe9-u4-m10)"/>
  <line x1="216" y1="134" x2="216" y2="192" stroke="#dc2626" stroke-width="2.6" marker-end="url(#jhbe9-u4-m11)"/>
  <line x1="216" y1="134" x2="342" y2="134" stroke="#059669" stroke-width="3" marker-end="url(#jhbe9-u4-m12)"/>
  <g class="svg-anno">
    <text x="50" y="60" font-size="11" font-weight="700" fill="#475569">500 hPa（低壓 L）</text>
    <text x="50" y="192" font-size="11" font-weight="700" fill="#475569">508 hPa（高壓 H）</text>
    <text x="228" y="96" font-size="11.5" font-weight="700" fill="#1d4ed8">氣壓梯度力（H → L）</text>
    <text x="228" y="180" font-size="11.5" font-weight="700" fill="#dc2626">科氏力（向風速右側偏）</text>
    <text x="350" y="124" font-size="11.5" font-weight="700" fill="#059669">高空地轉風</text>
    <text x="240" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">高空風向平行等壓線；近地面受摩擦力影響會略斜向低壓吹入</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "相對濕度、氣溫與成雲降溫的常見迷思",
              subtitle: "區分「實際水氣量」與「相對濕度百分比」的連動關係",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["升溫與相對濕度", "誤以為氣溫升高，空氣中相對濕度也會跟著升高", "實際水氣量不變時，氣溫升高會使「飽和含水量分母變大」，相對濕度反而「下降」"],
                ["上升成雲原因", "誤以為空氣上升會下雨是因為高空比較冷把空氣冰涼", "主因是高空氣壓低，上升氣塊「體積膨脹對外作功而降溫」達露點凝結"],
                ["梅雨與冷鋒", "誤以為台灣 5〜6 月梅雨季是強烈冷鋒快速通過", "梅雨季是冷暖氣團勢力相當的「滯留鋒」徘徊，才造成連日陰雨"]
              ],
              tip: "記住公式 RH ＝ 實際 / 飽和：室內開暖氣或除濕機時，暖氣是「把分母變大」降濕度，除濕機是「把分子變小」降濕度！"
            },
            {
              title: "地面天氣圖等壓線、颱風與季節風向陷阱",
              subtitle: "看清「風向是風吹來的方向」與等壓線疏密意義",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["風向命名", "東北風誤以為是「從西南吹向東北」", "氣象風向一律以「來向」命名：東北風是「從東北方吹來、吹往西南方」"],
                ["等壓線與風速", "誤以為氣壓數值愈高（如 1024 hPa）風就愈大", "風速取決於等壓線「疏密（氣壓梯度）」：線愈密集風速愈強，與數值高低無直接關係"],
                ["颱風眼天氣", "誤以為颱風中心（颱風眼）風雨最強烈", "颱風眼為下沉氣流，天氣微風無雨；風雨最強處是緊鄰颱風眼的「眼牆」"]
              ],
              tip: "北半球判別地面高低壓口訣：「高順外下晴（高壓順時針外旋下沉晴朗）、低逆內上雨（低壓逆時針內旋上升陰雨）」！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u1-q1",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "大氣垂直分層特徵",
              stem: "關於地球大氣層垂直分層（對流層與平流層）的敘述，下列何者正確？",
              options: [
                { label: "A", text: "平流層因含臭氧層吸收紫外線，故高度愈高氣溫愈高" },
                { label: "B", text: "對流層高度愈高氣溫愈高，因此對流極為穩定適合客機巡航" },
                { label: "C", text: "雲、雨、颱風等天氣現象主要發生在平流層底部" },
                { label: "D", text: "大氣中含量最多的氣體是氧氣，約占乾燥空氣的 78%" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "平流層含有臭氧層（O₃），吸收太陽紫外線而增溫，故高度愈高氣溫愈高，氣流平穩適合長途客機飛行。",
                  "對流層高度愈高氣溫愈低，集中幾乎全部水氣與天氣現象；大氣含量最多的是氮氣（78%）。"
                ],
                conceptBasis: "對流層與平流層的溫度梯度及臭氧層功能。",
                formula: "平流層：O₃ 吸收 UV ⇒ 高度↑溫度↑",
                optionAnalysis: {
                  A: "正確：臭氧層吸收紫外線使平流層溫度隨高度上升。",
                  B: "錯誤：對流層是高度愈高溫度愈低，對流劇烈。",
                  C: "錯誤：所有常見天氣現象皆發生於「對流層」。",
                  D: "錯誤：占 78% 的是氮氣（N₂），氧氣約占 21%。"
                }
              }
            },
            {
              id: "jh9-2-u1-q2",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "飽和含水量與相對濕度計算",
              stem: "某日氣溫為 25°C 時，空氣的飽和含水量為 20 g/m³，實測當時教室內每立方公尺空氣含有 12 g 水氣。請問當時教室內的相對濕度為何？",
              options: [
                { label: "A", text: "40%" },
                { label: "B", text: "60%" },
                { label: "C", text: "80%" },
                { label: "D", text: "120%" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "代入相對濕度公式：RH ＝ (實際含水量 / 飽和含水量) × 100%。",
                  "RH ＝ (12 / 20) × 100% ＝ 60%。"
                ],
                conceptBasis: "相對濕度等於實際水氣量除以同溫飽和含水量再乘以 100%。",
                formula: "RH ＝ (12 / 20) × 100% ＝ 60%",
                optionAnalysis: {
                  A: "錯誤：40% 為尚缺飽和的比例（8/20）。",
                  B: "正確：12 ÷ 20 × 100% ＝ 60%。",
                  C: "錯誤：計算失誤。",
                  D: "錯誤：未飽和空氣相對濕度不可能大於 100%。"
                }
              }
            },
            {
              id: "jh9-2-u1-q3",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "北半球高低壓與地面天氣圖",
              stem: "冬季地面天氣圖上，中國蒙古地區出現一個強大的高氣壓中心（1044 hPa），而台灣附近等壓線密集。關於此高氣壓與台灣的天氣特徵，下列敘述何者正確？",
              options: [
                { label: "A", text: "高壓中心空氣下沉晴朗、水平氣流順時針向外旋出，台灣盛行東北季風" },
                { label: "B", text: "高壓中心空氣上升成雲、水平氣流逆時針向內旋入，台灣盛行西南季風" },
                { label: "C", text: "等壓線愈密集代表台灣當時風速愈微弱、海面風平浪靜" },
                { label: "D", text: "東北季風受中央山脈阻擋，導致台灣中南部出現連日豪雨、北部乾燥晴朗" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "北半球地面高壓氣流呈順時針向外旋出、中心下沉晴朗。",
                  "蒙古冷高壓吹出的氣流南下至台灣為東北季風，迎風面（北部、東北部）易陰雨，背風面（中南部）乾晴；等壓線愈密集風速愈強。"
                ],
                conceptBasis: "北半球高壓氣流特徵、等壓線疏密與台灣冬季東北季風迎背風面分布。",
                formula: "冬季蒙古 H → 順時針外旋 → 台灣東北季風（北濕南乾）",
                optionAnalysis: {
                  A: "正確：完整符合北半球冬季蒙古高壓與台灣東北季風特徵。",
                  B: "錯誤：逆時針內旋上升為低壓特徵，且冬季非西南季風。",
                  C: "錯誤：等壓線愈密集代表氣壓梯度愈大，風速愈強。",
                  D: "錯誤：東北季風迎風面在北部與東北部，中南部為背風面較乾燥晴朗。"
                }
              }
            },
            {
              id: "jh9-2-u1-q4",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "冷鋒過境天氣要素變化",
              stem: "氣象局預報明天清晨將有一道明顯的冷鋒通過台北。當冷鋒剛通過台北後，當地氣象觀測站最可能記錄到下列哪一組天氣要素變化？",
              options: [
                { label: "A", text: "氣溫驟降、氣壓升高、風向轉偏北風並伴隨陣雨" },
                { label: "B", text: "氣溫急升、氣壓降低、風向轉偏南風且天空萬里無雲" },
                { label: "C", text: "氣溫不變、氣壓驟降、風速歸零且連續乾燥數週" },
                { label: "D", text: "氣溫升高、氣壓升高、形成典型夏季午後熱對流" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "冷鋒通過後，當地由原本的暖氣團控制轉為冷氣團控制。",
                  "冷空氣密度大、氣溫低且氣壓較高，配合鋒後抬升的積雨雲，造成氣溫驟降、氣壓升高、轉偏北風與短時陣雨。"
                ],
                conceptBasis: "冷鋒過境前後的氣溫、氣壓、風向與降水演變。",
                formula: "冷鋒過境後：T↓、P↑、偏北風、鋒後陣雨",
                optionAnalysis: {
                  A: "正確：冷氣團進駐使氣溫下降、氣壓升高並轉偏北風伴隨陣雨。",
                  B: "錯誤：氣溫升、氣壓降且轉偏南風是暖鋒過境特徵。",
                  C: "錯誤：冷鋒過境不會氣溫不變或連續乾燥。",
                  D: "錯誤：冷鋒過境氣溫必下降，非夏季午後熱對流。"
                }
              }
            },
            {
              id: "jh9-2-u1-q5",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・乾濕絕熱直減率與焚風計算 [超綱延伸]",
              stem: "[超綱延伸] 某暖濕氣流從海平面（高度 0 km、氣溫 28°C）沿迎風面山坡上升，升至 1 km 處恰好達露點開始成雲降雨，並持續爬升翻越高度 3 km 的山頂，最後沿背風面下沉回海平面（0 km）。已知乾絕熱直減率為 10°C/km、濕絕熱直減率為 6°C/km，且背風面全程未飽和，則背風面海平面處的焚風氣溫約為多少？",
              options: [
                { label: "A", text: "28°C" },
                { label: "B", text: "32°C" },
                { label: "C", text: "36°C" },
                { label: "D", text: "40°C" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "迎風面 0→1 km（未飽和，乾絕熱）：28 − 10 × 1 ＝ 18°C。",
                  "迎風面 1→3 km（飽和降雨，濕絕熱，上升 2 km）：18 − 6 × 2 ＝ 6°C（山頂溫度）。",
                  "背風面 3→0 km（未飽和下沉 3 km，乾絕熱增溫）：6 ＋ 10 × 3 ＝ 36°C。"
                ],
                conceptBasis: "[超綱延伸] 迎風面飽和段以濕絕熱（6°C/km）慢冷，背風面全段以乾絕熱（10°C/km）快熱，每 1 km 飽和爬升淨增溫 4°C。",
                formula: "T背 ＝ 28 − 10(1) − 6(2) ＋ 10(3) ＝ 36°C",
                optionAnalysis: {
                  A: "錯誤：忽略迎風面飽和釋放潛熱，誤以為全程乾絕熱往復溫度不變。",
                  B: "錯誤：只算了 1 km 濕絕熱差（＋4°C），漏算飽和段共爬升 2 km。",
                  C: "正確：28 − 10 − 12 ＋ 30 ＝ 36°C。",
                  D: "錯誤：誤將迎風面 0→3 km 全程都用濕絕熱計算（28 − 18 ＋ 30 ＝ 40°C）。"
                }
              }
            },
            {
              id: "jh9-2-u1-q6",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・科氏力與北半球高空地轉風 [超綱延伸]",
              stem: "[超綱延伸] 在北半球某高空等壓面圖上，北方為低氣壓、南方為高氣壓，等壓線呈東西走向平直排列。若忽略地表摩擦力，當氣壓梯度力與科氏力達成地轉平衡時，此高空地轉風應吹什麼風（風的來向）？",
              options: [
                { label: "A", text: "西風（由西向東吹）" },
                { label: "B", text: "東風（由東向西吹）" },
                { label: "C", text: "南風（由南向北吹）" },
                { label: "D", text: "北風（由北向南吹）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "南方為高壓、北方為低壓，故氣壓梯度力方向「由南指向北」。",
                  "在北半球空氣向北運動受科氏力「向右（向東）偏轉」，直到風向平行等壓線「由西向東吹（西風）」時，向南的科氏力恰與向北的氣壓梯度力平衡。"
                ],
                conceptBasis: "[超綱延伸] 北半球高空地轉風平行等壓線，且背風而立時低壓在左手邊、高壓在右手邊。",
                formula: "H(南) → L(北) ⇒ 北半球向右偏 90° ⇒ 由西向東吹（西風）",
                optionAnalysis: {
                  A: "正確：由西向東吹為西風，此時科氏力指向南、與向北的氣壓梯度力平衡。",
                  B: "錯誤：由東向西吹（東風）是南半球向左偏轉的結果。",
                  C: "錯誤：南風為忽略科氏力、直接順氣壓梯度力吹的方向。",
                  D: "錯誤：風不可能逆著氣壓梯度力從低壓直接吹向高壓。"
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
          bookLabel: "國中地科",
          track: "地科",
          code: "Ch5",
          title: "太陽系、四季晝夜、月相盈虧、日月食與潮汐",
          subtitle: "類地／類木行星、黃赤交角 23.5° 四季太陽仰角、朔望月相、日月食條件與大小潮",
          examTags: ["類地與類木行星", "四季太陽仰角", "晝夜長短", "月相盈虧週期", "日食與月食", "大小潮與潮差"],
          summary:
            "本單元建立宇宙尺度（天文單位 AU 與光年 ly）與太陽系類地、類木行星特徵，深入剖析地球自轉軸傾斜 23.5° 造成北半球四季晝夜長短與正午太陽仰角變化（含嘉義北回歸線夏至直射）；進而掌握日月地相對位置所引起的朔望月相盈虧、日食與月食條件，以及月球引潮力造成的每日兩次滿乾潮與農曆初一／十五大潮規律。",
          seniorBridge: {
            title: "高中銜接：視星等與絕對星等亮度比、恆星光譜色溫與赫羅圖",
            desc: "九下太陽系與天體觀測基礎，直接銜接高中地科「恆星光度、星等 2.512 倍對數換算與赫羅圖演化分類」。",
            href: "../../earth/index.html"
          },
          lessons: {
            basic: {
              focus: "區分類地與類木行星特徵、天文單位與光年尺度，並掌握地球自轉軸傾斜 23.5° 與四季成因。",
              quickCheck: "光年（ly）是「距離」單位而非時間單位；地球四季主因是「自轉軸傾斜 23.5° 且公轉時指向不變」，絕非日地遠近。",
              keyPoints: [
                {
                  heading: "宇宙尺度與太陽系類地／類木行星特徵",
                  content:
                    "天文常用距離單位：(1) 天文單位（AU）：地球到太陽的平均距離（約 1.5 × 10⁸ km），適合衡量太陽系內距離；(2) 光年（ly）：光在真空中行進一年的距離（約 9.46 × 10¹² km），適合衡量恆星與星系間距離。太陽系八大行星由內而外分為：類地行星（水、金、地、火）體積小、密度高、由固態岩石金屬構成、衛星少且無行星環；類木行星（木、土、天、海）體積大、密度低、主要由氫氦氣體構成、衛星多且皆具行星環。",
                  formula: "距離單位：1 ly ≫ 1 AU（光年是距離！）　｜　密度：類地 ＞ 類木　｜　體積：類木 ＞ 類地",
                  svgCaption: "太陽系八大行星分群：類地行星與類木行星對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="太陽系類地與類木行星特徵圖">
  <defs>
    <radialGradient id="jhbe9-u5-g1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#0f172a" stroke="#334155"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f8fafc">太陽系兩大行星群：類地行星 vs 類木行星</text>
  <circle cx="38" cy="128" r="32" fill="url(#jhbe9-u5-g1)"/>
  <circle cx="96" cy="128" r="5" fill="#94a3b8"/>
  <circle cx="120" cy="128" r="8" fill="#fde68a"/>
  <circle cx="148" cy="128" r="8.5" fill="#38bdf8"/>
  <circle cx="176" cy="128" r="6.5" fill="#ef4444"/>
  <line x1="200" y1="48" x2="200" y2="210" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 4"/>
  <circle cx="248" cy="128" r="24" fill="#fdba74"/>
  <ellipse cx="320" cy="128" rx="32" ry="9" fill="none" stroke="#fde047" stroke-width="2.2"/>
  <circle cx="320" cy="128" r="19" fill="#fcd34d"/>
  <circle cx="384" cy="128" r="13" fill="#67e8f9"/>
  <circle cx="434" cy="128" r="13" fill="#60a5fa"/>
  <g class="svg-anno">
    <text x="136" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#38bdf8">類地行星（水金地火）</text>
    <text x="136" y="182" text-anchor="middle" font-size="10.5" fill="#cbd5e1">體積小・密度高・岩質</text>
    <text x="136" y="202" text-anchor="middle" font-size="10.5" fill="#cbd5e1">衛星少・無行星環</text>
    <text x="200" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">小行星帶分界</text>
    <text x="342" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#fde047">類木行星（木土天海）</text>
    <text x="342" y="182" text-anchor="middle" font-size="10.5" fill="#cbd5e1">體積大・密度低・氣態</text>
    <text x="342" y="202" text-anchor="middle" font-size="10.5" fill="#cbd5e1">衛星多・皆具行星環</text>
  </g>
</svg>`
                },
                {
                  heading: "四季成因、晝夜長短與正午太陽仰角",
                  content:
                    "地球自轉軸與公轉軌道面法線夾角 23.5°（北極恆指向北極星附近），隨公轉導致太陽直射緯度在北緯 23.5°（北回歸線）與南緯 23.5°（南回歸線）之間週期移動：(1) 夏至（6/21 前後）：直射北回歸線（嘉義水上正午立竿無影），北半球晝最長夜最短、正午太陽仰角最高、太陽從「東偏北」升起。(2) 春分（3/21）、秋分（9/23）：直射赤道，全球晝夜等長（各 12 小時），太陽正東升、正西落。(3) 冬至（12/22 前後）：直射南回歸線，北半球晝最短夜最長、正午仰角最低、太陽從「東偏南」升起。",
                  formula: "正午太陽仰角 ＝ 90° − |觀測者緯度 − 太陽直射緯度|　｜　北回歸線夏至 ＝ 90°",
                  svgCaption: "地球公轉二分二至與北半球太陽仰角變化示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球四季公轉與日照直射示意圖">
  <defs>
    <marker id="jhbe9-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">地球自轉軸傾斜 23.5° 造成四季直射點與晝夜變化</text>
  <ellipse cx="240" cy="138" rx="158" ry="64" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 4"/>
  <circle cx="240" cy="138" r="24" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
  <text x="240" y="143" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">太陽</text>
  <circle cx="82" cy="138" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
  <line x1="74" y1="114" x2="90" y2="162" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="398" cy="138" r="18" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>
  <line x1="390" y1="114" x2="406" y2="162" stroke="#0f172a" stroke-width="1.8"/>
  <circle cx="240" cy="74" r="15" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.5"/>
  <circle cx="240" cy="202" r="15" fill="#7dd3fc" stroke="#0369a1" stroke-width="1.5"/>
  <g class="svg-anno">
    <text x="82" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">夏至 (6/21)</text>
    <text x="82" y="180" text-anchor="middle" font-size="10.5" fill="#334155">直射 23.5°N</text>
    <text x="82" y="198" text-anchor="middle" font-size="10.5" fill="#334155">北半球晝最長</text>
    <text x="398" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">冬至 (12/22)</text>
    <text x="398" y="180" text-anchor="middle" font-size="10.5" fill="#334155">直射 23.5°S</text>
    <text x="398" y="198" text-anchor="middle" font-size="10.5" fill="#334155">北半球晝最短</text>
    <text x="240" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">春分 (3/21・直射赤道)</text>
    <text x="240" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">秋分 (9/23・直射赤道・晝夜等長)</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練農曆日期與月相盈虧（朔、上弦、望、下弦）、日食與月食成因，以及大小潮與每日延後 50 分鐘的潮汐規律。",
              quickCheck: "日食必發生於「農曆初一（朔）」、月食必發生於「農曆十五（望）」；大小潮皆因日月地成一直線（大潮：初一十五）或垂直（小潮：初七八、廿二三）。",
              keyPoints: [
                {
                  heading: "月相盈虧週期、日食與月食條件",
                  content:
                    "月球本身不發光，靠反射太陽光且以約 29.5 天為一朔望月繞地公轉（自轉週期與公轉週期相同，故永遠以同一面朝向地球）。農曆初一「朔（新月）」月球在日地之間，可能發生「日食（月球遮蔽太陽）」；農曆初七〜八「上弦月」亮右半（北半球）；農曆十五「望（滿月）」地球在日月之間，可能發生「月食（月球進入地球本影）」；農曆廿二〜廿三「下弦月」亮左半。因月球白道面與地球黃道面夾角約 5°，並非每逢初一、十五都會發生日月食。",
                  formula: "日食：日−月−地（初一朔）　｜　月食：日−地−月（十五望）　｜　白道傾角 5°",
                  svgCaption: "日月地相對位置與朔望上弦下弦月相及日月食關係",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="月相盈虧與日月食位置圖">
  <defs>
    <marker id="jhbe9-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#0f172a" stroke="#334155"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f8fafc">月相盈虧（朔望弦）與日食／月食相對位置</text>
  <line x1="36" y1="86" x2="86" y2="86" stroke="#fde047" stroke-width="2" marker-end="url(#jhbe9-u5-m2)"/>
  <line x1="36" y1="138" x2="86" y2="138" stroke="#fde047" stroke-width="2" marker-end="url(#jhbe9-u5-m2)"/>
  <line x1="36" y1="190" x2="86" y2="190" stroke="#fde047" stroke-width="2" marker-end="url(#jhbe9-u5-m2)"/>
  <circle cx="268" cy="138" r="76" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="268" cy="138" r="22" fill="#38bdf8" stroke="#0284c7" stroke-width="1.6"/>
  <text x="268" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">地球</text>
  <circle cx="192" cy="138" r="11" fill="#334155" stroke="#fde047" stroke-width="1.6"/>
  <circle cx="344" cy="138" r="11" fill="#fef08a" stroke="#f59e0b" stroke-width="1.6"/>
  <circle cx="268" cy="62" r="11" fill="#94a3b8" stroke="#fde047" stroke-width="1.4"/>
  <circle cx="268" cy="214" r="11" fill="#94a3b8" stroke="#fde047" stroke-width="1.4"/>
  <g class="svg-anno">
    <text x="58" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#fde047">太陽光 →</text>
    <text x="140" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#fde047">初一 朔</text>
    <text x="140" y="148" text-anchor="middle" font-size="10.5" fill="#fca5a5">(可能日食)</text>
    <text x="412" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#fde047">十五 望</text>
    <text x="412" y="148" text-anchor="middle" font-size="10.5" fill="#fca5a5">(可能月食)</text>
    <text x="346" y="66" font-size="11" font-weight="700" fill="#cbd5e1">廿二三 下弦</text>
    <text x="346" y="218" font-size="11" font-weight="700" fill="#cbd5e1">初七八 上弦</text>
    <text x="268" y="246" text-anchor="middle" font-size="10.5" fill="#94a3b8">北極上空俯視：月球逆時針公轉（29.5 天）</text>
  </g>
</svg>`
                },
                {
                  heading: "潮汐週期、滿乾潮時間推遲與大小潮成因",
                  content:
                    "海水受月球與太陽引力（引潮力，以距離近的月球為主）產生週期性漲落，稱為潮汐。多數海岸（如台灣）屬半日潮：每日經歷「兩次滿潮、兩次乾潮」，相鄰滿潮間隔約 12 小時 25 分（漲潮與退潮各約 6 小時 12 分）；因月球每日公轉前進約 12°，地球須多轉約 50 分鐘才能再度對準月球，故「每日滿潮時間比前一天延後約 50 分鐘」。農曆初一（朔）與十五（望）日月地成一直線，引力疊加形成「大潮（潮差最大）」；初七八與廿二三日月地呈直角，引力部分抵銷形成「小潮（潮差最小）」。",
                  formula: "潮差 ＝ 滿潮水位 − 乾潮水位　｜　每日延後約 50 分鐘　｜　初一／十五 ＝ 大潮",
                  svgCaption: "大潮（初一十五）與小潮（上下弦）潮位波形對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="潮汐週期與大小潮差對照圖">
  <defs>
    <marker id="jhbe9-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">半日潮潮位曲線：滿乾潮間隔與大潮／小潮潮差</text>
  <line x1="56" y1="210" x2="438" y2="210" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u5-m3)"/>
  <line x1="56" y1="210" x2="56" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhbe9-u5-m3)"/>
  <line x1="56" y1="130" x2="424" y2="130" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <path d="M 56 130 Q 102 44 148 130 T 240 130 T 332 130 T 424 130" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>
  <path d="M 56 130 Q 102 92 148 130 T 240 130 T 332 130 T 424 130" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="6 4"/>
  <line x1="102" y1="86" x2="102" y2="174" stroke="#dc2626" stroke-width="1.8"/>
  <g class="svg-anno">
    <text x="50" y="64" text-anchor="end" font-size="10.5" fill="#334155">潮高</text>
    <text x="102" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">大潮滿潮</text>
    <text x="194" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">大潮乾潮</text>
    <text x="286" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">下一次滿潮 (+12h25m)</text>
    <text x="128" y="136" font-size="11" font-weight="700" fill="#dc2626">潮差</text>
    <text x="418" y="102" text-anchor="end" font-size="11" font-weight="700" fill="#059669">虛線：小潮 (初七八／廿二三)</text>
    <text x="240" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">相鄰滿潮間隔 12 時 25 分；每日潮汐時間延後約 50 分鐘</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中天文學：掌握視星等與絕對星等的亮度 2.512 倍換算，以及恆星表面溫度、顏色與赫羅圖分類。",
              quickCheck: "[超綱延伸] 星等數值愈「小」愈亮！星等差 1 亮度差 2.512 倍、差 5 亮度恰差 100 倍；恆星色溫由高到低為「藍白 → 白 → 黃 → 紅」。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 視星等、絕對星等與亮度 100 倍對數換算",
                  content:
                    "天文學以「星等（m）」衡量星星亮度：星等數值愈「小」代表愈亮（太陽視星等約 −26.7、天狼星約 −1.5、肉眼極限約 ＋6 等）。星等每相差 1 等，亮度相差約 2.512 倍；星等相差 5 等，亮度恰好相差 2.512⁵ ＝ 100 倍（例如 1 等星比 6 等星亮 100 倍，比 11 等星亮 100 × 100 ＝ 10000 倍）。「視星等」為地球觀測到的表觀亮度，受距離影響；將所有恆星統一置於距離地球 10 秒差距（約 32.6 光年）處測得的亮度稱為「絕對星等（M）」，才能真實反映恆星本身的發光本領（光度）。",
                  formula: "Δm ＝ 5 ⇒ 亮度差 100 倍　｜　Δm ＝ 1 ⇒ 亮度差 2.512 倍　｜　絕對星等基準 ＝ 32.6 ly",
                  svgCaption: "星等數值與亮度倍數對數關係階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="星等與亮度倍數對數關係圖">
  <defs>
    <marker id="jhbe9-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#fde047"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#0f172a" stroke="#334155"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f8fafc">[超綱延伸] 星等數值愈小愈亮：每差 5 等亮度差 100 倍</text>
  <circle cx="96" cy="128" r="26" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/>
  <circle cx="240" cy="128" r="16" fill="#fde047"/>
  <circle cx="384" cy="128" r="9" fill="#cbd5e1"/>
  <line x1="366" y1="128" x2="266" y2="128" stroke="#fde047" stroke-width="2" marker-end="url(#jhbe9-u5-m4)"/>
  <line x1="216" y1="128" x2="132" y2="128" stroke="#fde047" stroke-width="2" marker-end="url(#jhbe9-u5-m4)"/>
  <g class="svg-anno">
    <text x="96" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#fef08a">1 等星</text>
    <text x="240" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#fde047">6 等星 (肉眼極限)</text>
    <text x="384" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#cbd5e1">11 等星</text>
    <text x="174" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#38bdf8">亮 100 倍</text>
    <text x="316" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#38bdf8">亮 100 倍</text>
    <text x="96" y="182" text-anchor="middle" font-size="11" fill="#fde68a">基準 × 10000</text>
    <text x="240" y="182" text-anchor="middle" font-size="11" fill="#fde68a">基準 × 100</text>
    <text x="384" y="182" text-anchor="middle" font-size="11" fill="#cbd5e1">基準 × 1</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#e2e8f0">1 等星比 11 等星亮 100 × 100 ＝ 10000 倍（星等可為負值）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 恆星顏色、表面溫度與赫羅圖（H−R 圖）",
                  content:
                    "恆星顏色直接反映其表面溫度：溫度最高呈「藍白色（＞ 10000 K，如參宿七）」，其次為「白色（約 8000〜10000 K，如織女星、天狼星）」、「黃色（約 5800 K，如太陽）」，溫度最低呈「橘紅色（約 3000 K，如參宿四）」。將恆星的表面溫度（橫軸，由左高溫到右低溫）與光度／絕對星等（縱軸）繪製成圖即「赫羅圖」：約 90% 穩定進行氫核融合的恆星（含太陽）分布於左上至右下的「主序帶」，右上方為低溫但體積龐大的「紅巨星／超巨星」，左下方為高溫但體積微小的「白矮星」。",
                  formula: "恆星表面溫度：藍白（高）＞ 白 ＞ 黃（太陽）＞ 紅（低）",
                  svgCaption: "赫羅圖（H−R 圖）主序帶、紅巨星與白矮星分區",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="赫羅圖恆星分類示意圖">
  <defs>
    <linearGradient id="jhbe9-u5-g2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#ef4444"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#0f172a" stroke="#334155"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#f8fafc">[超綱延伸] 赫羅圖（光度 vs 表面溫度，左高右低）</text>
  <line x1="64" y1="204" x2="432" y2="204" stroke="#94a3b8" stroke-width="1.6"/>
  <line x1="64" y1="204" x2="64" y2="48" stroke="#94a3b8" stroke-width="1.6"/>
  <path d="M 96 64 Q 230 130 398 188" fill="none" stroke="url(#jhbe9-u5-g2)" stroke-width="16" stroke-linecap="round" opacity="0.85"/>
  <ellipse cx="360" cy="84" rx="52" ry="24" fill="#ef4444" opacity="0.65" stroke="#fca5a5"/>
  <ellipse cx="148" cy="176" rx="44" ry="16" fill="#e0f2fe" opacity="0.75" stroke="#38bdf8"/>
  <circle cx="242" cy="134" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
  <g class="svg-anno">
    <text x="56" y="64" text-anchor="end" font-size="10.5" fill="#cbd5e1">光度高</text>
    <text x="56" y="198" text-anchor="end" font-size="10.5" fill="#cbd5e1">光度低</text>
    <text x="96" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#38bdf8">高溫（藍白）</text>
    <text x="246" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#fde047">中溫（黃）</text>
    <text x="396" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#f87171">低溫（紅）</text>
    <text x="360" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">紅巨星／超巨星</text>
    <text x="148" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">白矮星</text>
    <text x="256" y="128" font-size="11.5" font-weight="700" fill="#ffffff">太陽（主序星）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "四季成因與太陽升落方位、北半球仰角陷阱",
              subtitle: "破除「夏天地球離太陽較近」的經典迷思",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["四季成因", "誤以為夏天是因為地球公轉到近日點、離太陽較近", "地球 1 月初才過近日點（北半球反而是冬天！）；四季主因是「自轉軸傾斜 23.5°」造成直射緯度改變"],
                ["太陽升落方位", "誤以為太陽每天都從正東方升起、正西方落下", "只有「春分、秋分」正東升正西落；夏至從「東偏北」升、冬至從「東偏南」升"],
                ["台灣正午日影", "誤以為台灣全年正午太陽都在正頭頂或偏北", "台灣大多位於北回歸線以北（如台北 25°N），全年正午太陽皆偏南方，日影朝北；僅夏至北回歸線以南短暫偏北"]
              ],
              tip: "記住嘉義北回歸線（23.5°N）：夏至正午仰角 90°（無影）、春分秋分 66.5°、冬至 43°！"
            },
            {
              title: "日月食日期、大潮與潮汐延後 50 分鐘混淆點",
              subtitle: "分清初一與十五對應的天文現象與潮汐時間推算",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["日食 vs 月食", "把日食和月食發生的農曆日期搞反", "日食是月球擋太陽（日−月−地），必在「初一朔」；月食是地球擋陽光（日−地−月），必在「十五望」"],
                ["每月初一皆日食？", "誤以為每次農曆初一都會發生日食", "因月球公轉軌道（白道）與地球公轉軌道（黃道）夾角約 5°，多數初一三者未精準成一直線"],
                ["滿潮時間推算", "誤以為明天滿潮會比今天提早 50 分鐘", "月球與地球同向逆時針轉，地球每天須多轉約 50 分鐘追上月球，故滿潮「延後」約 50 分鐘"]
              ],
              tip: "去海邊看潮間帶生物（如高美濕地）要選「乾潮」且避開「漲潮」；若今天 10:00 滿潮，約 16:12 乾潮，明天則約 10:50 滿潮！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u2-q1",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "類地與類木行星及天文尺度",
              stem: "關於太陽系八大行星與天文距離單位的敘述，下列何者正確？",
              options: [
                { label: "A", text: "類木行星體積大、密度低、主要由氣體構成，且皆具有行星環" },
                { label: "B", text: "類地行星包含水、金、地、火、木星，共同特徵是密度高且無衛星" },
                { label: "C", text: "「光年」是天文學用來計算恆星壽命長短的時間單位" },
                { label: "D", text: "地球與太陽之間的平均距離約為 1 光年" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "類木行星（木、土、天、海）體積大、密度低、氣態為主、衛星多且皆具行星環。",
                  "光年是光行進一年的「距離」單位；日地平均距離為 1 天文單位（AU），非 1 光年。"
                ],
                conceptBasis: "類地與類木行星分群性質及天文單位（AU）與光年（ly）定義。",
                formula: "日地平均距離 ＝ 1 AU　｜　光年 ＝ 距離單位",
                optionAnalysis: {
                  A: "正確：木、土、天、海四顆類木行星皆體積大、密度低且有行星環。",
                  B: "錯誤：木星屬類木行星，且地球與火星皆有衛星。",
                  C: "錯誤：光年是「距離」單位，不是時間單位。",
                  D: "錯誤：日地平均距離為 1 AU（光只需約 8 分鐘即可抵達地球）。"
                }
              }
            },
            {
              id: "jh9-2-u2-q2",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "四季成因與太陽直射點",
              stem: "在北半球夏至（約 6 月 21 日）當天，位於北回歸線上的嘉義水上鄉正午時分，觀測者會觀察到下列哪一種現象？",
              options: [
                { label: "A", text: "太陽幾乎直射頭頂（仰角約 90°），旗竿影子縮至最短近乎無影" },
                { label: "B", text: "當日是嘉義全年白晝最短、黑夜最長的一天" },
                { label: "C", text: "太陽於清晨由正東方升起、傍晚於正西方落下" },
                { label: "D", text: "這是因為地球當天公轉至距離太陽最近的近日點" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "夏至太陽直射北緯 23.5°（北回歸線），嘉義水上恰位於北回歸線上，正午仰角 90°、立竿無影。",
                  "北半球夏至晝最長夜最短、太陽東偏北升起；四季主因是自轉軸傾斜 23.5°。"
                ],
                conceptBasis: "夏至太陽直射北回歸線所對應的正午仰角、晝夜長短與升落方位。",
                formula: "夏至直射 23.5°N ⇒ 23.5°N 正午仰角 ＝ 90°",
                optionAnalysis: {
                  A: "正確：夏至太陽直射北回歸線，嘉義正午仰角達 90°、立竿幾乎無影。",
                  B: "錯誤：夏至是北半球白晝「最長」、黑夜「最短」的一天。",
                  C: "錯誤：夏至太陽由「東偏北」升起、「西偏北」落下。",
                  D: "錯誤：地球過近日點在 1 月初（北半球冬季），四季主因為自轉軸傾斜。"
                }
              }
            },
            {
              id: "jh9-2-u2-q3",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "月相、日月食與大潮綜合判讀",
              stem: "某年農曆十五夜晚，台灣地區的民眾在晴朗的夜空中目睹了壯觀的「月全食（血月）」奇景。關於當天日月地三者相對位置與台灣沿海潮汐現象，下列敘述何者正確？",
              options: [
                { label: "A", text: "三者排列為「太陽—地球—月球」，且當日沿海正逢潮差最大的大潮" },
                { label: "B", text: "三者排列為「太陽—月球—地球」，且當日沿海正逢潮差最小的小潮" },
                { label: "C", text: "三者排列為「太陽—地球—月球」，但因地球遮擋引力使當日形成小潮" },
                { label: "D", text: "只要再過 7 天（農曆廿二）就會在同一地點發生日全食" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "月全食必發生於農曆十五（望），此時地球位於太陽與月球之間（日—地—月），月球進入地球本影。",
                  "日月地成一直線時，太陽與月球引潮力方向疊加，沿海出現潮差最大的大潮。"
                ],
                conceptBasis: "農曆十五（望）同時對應滿月、可能發生月食以及大潮。",
                formula: "農曆十五（望）：日—地—月（成一直線）⇒ 月食條件 ＋ 大潮",
                optionAnalysis: {
                  A: "正確：月食為日—地—月排列，三者一直線引力疊加形成大潮。",
                  B: "錯誤：日—月—地為農曆初一（朔／日食），且成一直線為大潮。",
                  C: "錯誤：引力不會被地球遮擋，日月成一直線一律為大潮。",
                  D: "錯誤：日食僅能發生於農曆初一（約 15 天後），不可能在農曆廿二下弦。"
                }
              }
            },
            {
              id: "jh9-2-u2-q4",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "潮汐時間推算與滿乾潮間隔",
              stem: "小安查詢某海濱潮汐表，得知今天（星期六）上午第一次滿潮時間為 08：00。若小安想在明天（星期日）上午觀賞「滿潮」拍浪，請問明天上午滿潮最接近下列哪一個時間？",
              options: [
                { label: "A", text: "07：10" },
                { label: "B", text: "08：00" },
                { label: "C", text: "08：50" },
                { label: "D", text: "14：12" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "因月球每日繞地公轉前進約 12°，地球自轉一圈後須多轉約 50 分鐘才能再度對準月球。",
                  "故隔日同一次滿潮時間會延後約 50 分鐘：08：00 ＋ 50 分 ＝ 08：50。"
                ],
                conceptBasis: "半日潮每日滿潮（及乾潮）時間較前一日延後約 50 分鐘。",
                formula: "明日滿潮 ≈ 今日滿潮 ＋ 50 分鐘 ＝ 08：50",
                optionAnalysis: {
                  A: "錯誤：誤將每日潮汐時間算成「提早」50 分鐘。",
                  B: "錯誤：忽略月球公轉造成的每日 50 分鐘時間延遲。",
                  C: "正確：08：00 延後約 50 分鐘為 08：50。",
                  D: "錯誤：14：12 是今天下午的乾潮時間（＋6 時 12 分）。"
                }
              }
            },
            {
              id: "jh9-2-u2-q5",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・視星等亮度 100 倍對數換算 [超綱延伸]",
              stem: "[超綱延伸] 天文學規定星等每相差 5 等，亮度恰好相差 100 倍，且星等數值愈小愈亮。已知甲星視星等為 1 等、乙星視星等為 11 等，則地球上觀測到甲星的亮度約為乙星的幾倍？",
              options: [
                { label: "A", text: "10 倍" },
                { label: "B", text: "200 倍" },
                { label: "C", text: "1000 倍" },
                { label: "D", text: "10000 倍" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "甲、乙兩星視星等相差 Δm ＝ 11 − 1 ＝ 10 等，相當於兩個 5 等間隔。",
                  "每差 5 等亮度差 100 倍，差 10 等則亮度差 100 × 100 ＝ 10000 倍（10⁴ 倍），且甲星數值較小故較亮。"
                ],
                conceptBasis: "[超綱延伸] 星等為對數尺度，每差 5 等亮度相差 100 倍（每差 1 等差 2.512 倍）。",
                formula: "Δm ＝ 10 ＝ 5 ＋ 5 ⇒ 亮度比 ＝ 100 × 100 ＝ 10000 倍",
                optionAnalysis: {
                  A: "錯誤：星等不是線性倍數關係。",
                  B: "錯誤：誤把兩個 100 倍用相加（100 ＋ 100 ＝ 200）而非相乘。",
                  C: "錯誤：對數指數算錯。",
                  D: "正確：100 × 100 ＝ 10000 倍。"
                }
              }
            },
            {
              id: "jh9-2-u2-q6",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・恆星顏色表面溫度與赫羅圖 [超綱延伸]",
              stem: "[超綱延伸] 冬季夜空著名的獵戶座中，參宿七呈現明亮的「藍白色」，而參宿四呈現明顯的「橘紅色」。根據高中天文學恆星光譜與赫羅圖概念，下列推論何者正確？",
              options: [
                { label: "A", text: "參宿七的表面溫度明顯高於參宿四" },
                { label: "B", text: "參宿四呈紅色代表其表面溫度比太陽與參宿七都高" },
                { label: "C", text: "恆星顏色完全由地球大氣層散射決定，與恆星本身溫度無關" },
                { label: "D", text: "所有呈現藍白色的恆星在赫羅圖上都必定屬於低溫的白矮星" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "恆星顏色反映表面溫度（黑體輻射）：藍白（＞ 10000 K）＞ 白 ＞ 黃（太陽約 5800 K）＞ 紅（約 3000 K）。",
                  "故藍白色的參宿七表面溫度遠高於橘紅色的參宿四（紅超巨星）。"
                ],
                conceptBasis: "[超綱延伸] 恆星光譜顏色愈偏藍紫表面溫度愈高，愈偏橘紅表面溫度愈低。",
                formula: "表面溫度：藍白（參宿七）＞ 黃（太陽）＞ 橘紅（參宿四）",
                optionAnalysis: {
                  A: "正確：藍白色恆星表面溫度最高，橘紅色較低。",
                  B: "錯誤：紅色代表表面溫度相對較低（約 3000 K）。",
                  C: "錯誤：恆星本質色澤取決於其自身表面溫度。",
                  D: "錯誤：白矮星為高溫但光度低的小體積恆星，且參宿七屬高光度藍超巨星。"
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
          bookLabel: "國中地科",
          track: "地科",
          code: "Ch6",
          title: "全球氣候變遷、聖嬰現象與自然會考圖表總複習",
          subtitle: "溫室效應、聖嬰／反聖嬰海溫氣壓異動、黑潮親潮洋流、生物地科跨科會考探究總複習",
          examTags: ["溫室效應與暖化", "碳循環與碳足跡", "聖嬰與反聖嬰", "黑潮與洋流", "臭氧層破洞", "跨科圖表探究"],
          summary:
            "本單元聚焦全球環境變遷與海氣交互作用：釐清自然溫室效應與人為全球暖化（CO₂、CH₄）及臭氧層破洞（氟氯碳化物 CFCs）的本質區別，掌握台灣周邊黑潮與中國沿岸流對漁業氣候的影響，深入比較正常年、聖嬰年與反聖嬰年的太平洋海溫與降雨異常，並整合七年級生物碳循環與九年級地科圖表，完成會考自然科跨領域素養總複習。",
          seniorBridge: {
            title: "高中銜接：聖嬰南方震盪（ENSO）沃克環流、秘魯湧升流與斜溫層",
            desc: "九下聖嬰現象與溫室效應，直接銜接高中地科「海氣耦合系統、斜溫層傾斜與秘魯湧升流漁獲變動」。",
            href: "../../earth/index.html"
          },
          lessons: {
            basic: {
              focus: "區分溫室氣體引發的「全球暖化」與氟氯碳化物引發的「臭氧層破洞」，並認識台灣周邊主要洋流。",
              quickCheck: "臭氧層破洞主因是「氟氯碳化物（CFCs）」導致紫外線增加，與 CO₂ 引起的「全球暖化」是兩件不同的環境議題！",
              keyPoints: [
                {
                  heading: "溫室效應、全球暖化與臭氧層破洞辨析",
                  content:
                    "大氣中的溫室氣體（水氣 H₂O、二氧化碳 CO₂、甲烷 CH₄ 等）能讓太陽短波可見光穿透到達地表，同時吸收地表放出的長波紅外線，將熱量保留在地球表面，此「自然溫室效應」使地球均溫維持約 15°C 適合生物生存。然而人類大量燃燒化石燃料與砍伐森林，使 CO₂ 濃度激增，引發「全球暖化」（冰川融化、海平面上升、極端氣候加劇）。切勿與「臭氧層破洞」混淆：臭氧層位於平流層，是受冷媒與噴霧劑中的氟氯碳化物（CFCs）破壞，導致地表紫外線（UV）過量。",
                  formula: "全球暖化：CO₂、CH₄ 吸收地表長波紅外線　｜　臭氧破洞：CFCs 破壞平流層 O₃",
                  svgCaption: "太陽短波輻射與地表長波紅外線溫室效應示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溫室效應短波與長波輻射示意圖">
  <defs>
    <marker id="jhbe9-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#f59e0b"/>
    </marker>
    <marker id="jhbe9-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">溫室效應機制：短波射入與長波紅外線被吸收再輻射</text>
  <rect x="24" y="82" width="432" height="44" fill="#bae6fd" opacity="0.65" stroke="#0284c7" stroke-dasharray="5 3"/>
  <rect x="24" y="200" width="432" height="42" fill="#86efac" stroke="#16a34a"/>
  <line x1="92" y1="44" x2="148" y2="196" stroke="#f59e0b" stroke-width="2.8" marker-end="url(#jhbe9-u6-m1)"/>
  <path d="M 232 198 L 264 114" stroke="#dc2626" stroke-width="2.4" marker-end="url(#jhbe9-u6-m2)"/>
  <path d="M 276 114 L 316 196" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#jhbe9-u6-m2)"/>
  <path d="M 358 198 L 392 48" stroke="#dc2626" stroke-width="1.8" opacity="0.65" marker-end="url(#jhbe9-u6-m2)"/>
  <g class="svg-anno">
    <text x="64" y="64" font-size="11" font-weight="700" fill="#b45309">太陽短波可見光</text>
    <text x="240" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">溫室氣體層（H₂O、CO₂、CH₄）</text>
    <text x="206" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">地表長波紅外線</text>
    <text x="332" y="164" font-size="11" font-weight="700" fill="#b91c1c">吸收後折返保溫</text>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">地球表面（CO₂ 過多 → 全球暖化）</text>
  </g>
</svg>`
                },
                {
                  heading: "台灣周邊洋流：黑潮（暖流）與中國沿岸流（冷流）",
                  content:
                    "洋流受盛行風與海陸分布驅動，能調節沿岸氣候並影響漁業資源。台灣東部海域終年流經由赤道北上的「黑潮（暖流）」，水溫高、鹽度高、水色深藍，帶來溫暖濕潤水氣與迴游魚類（如黑鮪魚、飛魚）；冬季東北季風增強時，台灣海峽北側會有寒冷的「中國沿岸流（冷流）」南下，帶來烏魚等冷水性魚群，與黑潮支流在海峽交會形成優良漁場；夏季西南季風則推動「南海暖流」北上流經台灣海峽。",
                  formula: "黑潮（終年由南向北・暖流）　｜　冬季中國沿岸流（由北向南・冷流・帶來烏魚）",
                  svgCaption: "台灣周邊黑潮主流、黑潮支流與冬季中國沿岸流示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="台灣周邊洋流黑潮與中國沿岸流圖">
  <defs>
    <marker id="jhbe9-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhbe9-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#e0f2fe" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">台灣周邊主要洋流（黑潮暖流與冬季冷流）</text>
  <path d="M 24 44 L 116 44 L 96 156 L 62 238 L 24 238 Z" fill="#d6d3d1" stroke="#78716c"/>
  <path d="M 246 72 Q 266 114 256 172 Q 246 206 232 204 Q 214 166 220 112 Q 228 76 246 72 Z" fill="#86efac" stroke="#15803d" stroke-width="1.8"/>
  <path d="M 284 228 Q 304 150 318 62" fill="none" stroke="#dc2626" stroke-width="4" marker-end="url(#jhbe9-u6-m3)"/>
  <path d="M 240 228 Q 198 192 186 144" fill="none" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#jhbe9-u6-m3)"/>
  <path d="M 156 54 Q 144 114 134 176" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#jhbe9-u6-m4)"/>
  <g class="svg-anno">
    <text x="64" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#44403c">中國大陸</text>
    <text x="238" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">台灣</text>
    <text x="384" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">黑潮主流（終年暖流）</text>
    <text x="384" y="148" text-anchor="middle" font-size="10.5" fill="#7f1d1d">高溫高鹽・北上至日本</text>
    <text x="158" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">冬季：中國沿岸流(冷)</text>
    <text x="366" y="208" text-anchor="middle" font-size="10.5" fill="#334155">夏季：南海暖流北上台灣海峽</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握正常年、聖嬰年與反聖嬰年赤道太平洋東風強弱、海溫分布與降雨異常，並整合物理／生物／地科碳循環。",
              quickCheck: "聖嬰年＝東風「減弱」→ 暖水向「東」太平洋回流 → 秘魯（東太）異常暖濕豪雨、印尼澳洲（西太）異常乾旱！",
              keyPoints: [
                {
                  heading: "正常年、聖嬰年與反聖嬰年的太平洋氣候異常",
                  content:
                    "正常年份下，赤道太平洋盛行由東向西吹的「信風（東風）」，將表層暖水推往西太平洋（印尼、澳洲一帶），使西太平洋水溫高、氣壓低、對流旺盛多雨，而東太平洋（秘魯沿岸）底層冷水湧升、水溫低、乾燥少雨且漁獲豐富。每隔 2〜7 年發生「聖嬰現象」時，赤道東風異常「減弱」，西太平洋暖水向東回流至中東太平洋，導致「東太平洋（秘魯）異常高溫、氣壓降低、暴雨成災且漁獲銳減」，「西太平洋（印尼、澳洲）則氣壓升高、異常乾旱易發森林大火」。「反聖嬰現象」則相反：東風異常「增強」，使西太更濕澇、東太更冷乾。",
                  formula: "聖嬰：東風弱 → 東太暖濕豪雨、西太冷乾旱　｜　反聖嬰：東風強 → 西太更濕、東太更冷乾",
                  svgCaption: "正常年與聖嬰年赤道太平洋海溫與對流降雨對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正常年與聖嬰年赤道太平洋對照圖">
  <defs>
    <marker id="jhbe9-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">正常年 vs 聖嬰年：赤道太平洋海溫與降雨異常</text>
  <rect x="24" y="44" width="432" height="88" rx="6" fill="#ffffff" stroke="#94a3b8"/>
  <rect x="34" y="88" width="212" height="36" fill="#fca5a5"/>
  <rect x="246" y="88" width="200" height="36" fill="#93c5fd"/>
  <line x1="340" y1="74" x2="156" y2="74" stroke="#0f172a" stroke-width="2.4" marker-end="url(#jhbe9-u6-m5)"/>
  <rect x="24" y="144" width="432" height="96" rx="6" fill="#fff7ed" stroke="#f97316"/>
  <rect x="34" y="192" width="130" height="38" fill="#bae6fd"/>
  <rect x="164" y="192" width="282" height="38" fill="#f87171"/>
  <line x1="274" y1="176" x2="210" y2="176" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#jhbe9-u6-m5)"/>
  <g class="svg-anno">
    <text x="42" y="62" font-size="11.5" font-weight="700" fill="#0369a1">正常年（東風強）</text>
    <text x="136" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">西太(印尼)：暖水・多雨</text>
    <text x="346" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">東太(秘魯)：冷水・乾旱</text>
    <text x="42" y="164" font-size="11.5" font-weight="700" fill="#c2410c">聖嬰年（東風減弱）</text>
    <text x="98" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">西太：異常乾旱</text>
    <text x="306" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">東太(秘魯)：暖水回流・異常暴雨</text>
  </g>
</svg>`
                },
                {
                  heading: "生物＋地科跨科總複習：全球碳循環與自然探究圖表",
                  content:
                    "會考壓軸題常整合七年級生物（光合作用、呼吸作用、生態系物質循環）與九年級地科（岩石圈碳酸鹽、海洋溶解 CO₂、化石燃料燃燒）：(1) 碳移除（碳匯）：綠色植物與海洋浮游藻類進行「光合作用」固定大氣 CO₂，以及海洋表層溶解吸收 CO₂ 形成碳酸鹽岩。(2) 碳排放（碳源）：生物呼吸作用、分解者分解、火山噴發，以及人類大量燃燒煤／石油／天然氣（將數億年前封存於地殼的碳快速釋放回大氣）。大氣 CO₂ 過量同時引發「海洋酸化」，威脅珊瑚與貝類碳酸鈣骨骼形成。",
                  formula: "碳匯：光合作用・海洋吸收　｜　碳源：呼吸・分解・燃燒化石燃料（打破平衡）",
                  svgCaption: "生物圈、大氣圈、水圈與岩石圈跨科碳循環圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球跨科碳循環示意圖">
  <defs>
    <marker id="jhbe9-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="jhbe9-u6-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">跨科總複習：生物圈 × 地科岩石水圈全球碳循環</text>
  <rect x="156" y="42" width="168" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="34" y="138" width="128" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <rect x="318" y="138" width="128" height="44" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/>
  <rect x="156" y="204" width="168" height="38" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
  <path d="M 164 82 L 106 134" stroke="#16a34a" stroke-width="2.2" marker-end="url(#jhbe9-u6-m6)"/>
  <path d="M 134 134 L 190 86" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#jhbe9-u6-m7)"/>
  <path d="M 240 200 L 240 88" stroke="#dc2626" stroke-width="2.6" marker-end="url(#jhbe9-u6-m7)"/>
  <path d="M 316 82 L 372 134" stroke="#16a34a" stroke-width="2.2" marker-end="url(#jhbe9-u6-m6)"/>
  <g class="svg-anno">
    <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">大氣圈 CO₂</text>
    <text x="98" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">生物圈(動植物)</text>
    <text x="382" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">海洋(溶解/酸化)</text>
    <text x="240" y="227" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">岩石圈(化石燃料・石灰岩)</text>
    <text x="86" y="106" text-anchor="end" font-size="10.5" font-weight="700" fill="#15803d">光合固定</text>
    <text x="248" y="148" font-size="10.5" font-weight="700" fill="#dc2626">燃燒化石燃料</text>
    <text x="372" y="106" font-size="10.5" font-weight="700" fill="#0369a1">溶解吸收</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中海洋與大氣耦合：掌握聖嬰南方震盪（ENSO）斜溫層傾斜、秘魯湧升流營養鹽機制與南方震盪指數（SOI）。",
              quickCheck: "[超綱延伸] 正常年東風推水使「斜溫層西深東淺」，秘魯外海深層冷水上湧（湧升流）帶來豐富營養鹽；聖嬰年斜溫層變平、湧升流減弱，造成魚群與海鳥銳減。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 聖嬰南方震盪（ENSO）：斜溫層與秘魯湧升流",
                  content:
                    "高中地科將海洋異常（聖嬰）與大氣氣壓蹺蹺板（南方震盪）合稱為「ENSO」。正常年強勁的赤道東風將暖表層水堆向西太平洋，使海洋中溫度劇降的「斜溫層」呈現「西深、東淺」的傾斜；東太平洋秘魯沿岸底層富含硝酸鹽、磷酸鹽的冰冷水因而上湧形成「湧升流」，滋養大量浮游植物，造就世界頂級漁場。聖嬰年東風減弱，暖水東移壓深東太平洋斜溫層（斜溫層變平），切斷底層營養鹽上湧，導致浮游生物與鯷魚漁獲崩跌，此即典型「海氣耦合＋生態系」連鎖效應。",
                  formula: "正常年：斜溫層西深東淺 → 秘魯湧升流強（漁獲豐）　｜　聖嬰年：湧升流弱（漁獲銳減）",
                  svgCaption: "正常年與聖嬰年赤道太平洋斜溫層與湧升流剖面",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="斜溫層與秘魯湧升流剖面圖">
  <defs>
    <marker id="jhbe9-u6-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 正常年太平洋斜溫層傾斜與秘魯湧升流</text>
  <rect x="34" y="54" width="412" height="162" fill="#1e3a8a" stroke="#1e293b"/>
  <polygon points="34,54 446,54 446,84 34,154" fill="#fb923c"/>
  <line x1="34" y1="154" x2="446" y2="84" stroke="#fef08a" stroke-width="3"/>
  <line x1="406" y1="196" x2="406" y2="96" stroke="#38bdf8" stroke-width="3" marker-end="url(#jhbe9-u6-m8)"/>
  <line x1="376" y1="196" x2="376" y2="104" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#jhbe9-u6-m8)"/>
  <g class="svg-anno">
    <text x="96" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">西太平洋（印尼）</text>
    <text x="384" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">東太平洋（秘魯沿岸）</text>
    <text x="150" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">厚暖水層</text>
    <text x="236" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fef08a">斜溫層（西深東淺）</text>
    <text x="330" y="180" text-anchor="end" font-size="11.5" font-weight="700" fill="#7dd3fc">深層冷水湧升帶出營養鹽</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">聖嬰年東風減弱 ⇒ 暖水回流壓平斜溫層 ⇒ 湧升流受阻、漁獲銳減</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 冰川反照率正回饋與全球暖化臨界點",
                  content:
                    "氣候系統存在「正回饋放大機制」：冰雪表面呈白色，對太陽光的「反照率」極高（可反射約 80% 太陽輻射），而深色海水反照率極低（吸收逾 90% 太陽輻射）。當人為 CO₂ 造成北極升溫使海冰融化時，露出的深色海水吸收更多太陽熱能，導致海水更暖、進一步加速冰層融化，形成「升溫 → 冰融 → 反照率降 → 吸熱增 → 更升溫」的正回饋循環，這也是為何北極暖化速率遠高於全球平均（北極放大效應）的主因。",
                  formula: "正回饋：T↑ → 冰川融化 → 反照率↓ → 吸收太陽輻射↑ → T 更加↑",
                  svgCaption: "冰川反照率降低引發全球暖化正回饋循環圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冰川反照率正回饋循環圖">
  <defs>
    <marker id="jhbe9-u6-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 冰川反照率正回饋（北極放大效應）</text>
  <rect x="164" y="44" width="152" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <rect x="314" y="120" width="142" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="164" y="196" width="152" height="42" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <rect x="24" y="120" width="142" height="44" rx="8" fill="#fed7aa" stroke="#ea580c" stroke-width="1.8"/>
  <path d="M 322 66 Q 382 78 386 114" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhbe9-u6-m9)"/>
  <path d="M 386 170 Q 382 206 322 216" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhbe9-u6-m9)"/>
  <path d="M 158 216 Q 98 206 94 170" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhbe9-u6-m9)"/>
  <path d="M 94 114 Q 98 78 158 66" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhbe9-u6-m9)"/>
  <g class="svg-anno">
    <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">全球氣溫上升</text>
    <text x="385" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">極區海冰融化</text>
    <text x="240" y="221" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">地表反照率下降</text>
    <text x="95" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">深色海水吸熱大增</text>
    <text x="240" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">正回饋循環</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "全球暖化、臭氧層破洞與酸雨三大環境問題辨析",
              subtitle: "會考高頻陷阱：絕不可把 CO₂、CFCs 與 SO₂ 的成因互相混搭",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["全球暖化 vs 臭氧破洞", "誤以為臭氧層破洞讓更多熱量進來，才是全球暖化主因", "全球暖化是 CO₂、CH₄ 吸收「地表長波紅外線」；臭氧破洞是 CFCs 破壞平流層 O₃ 導致紫外線增加"],
                ["自然溫室效應", "誤以為溫室效應完全是壞事、地球不該有溫室氣體", "沒有自然溫室效應地球均溫會降至 −18°C；問題在於「人為過量排放」導致暖化失衡"],
                ["酸雨成因", "誤以為正常雨水 pH＝7，都是 CO₂ 造成酸雨", "正常雨水溶有 CO₂ 呈弱酸性（pH≈5.6）；酸雨是指 pH＜5.0，主因是燃煤與汽機車排放 SO₂ 與 NOₓ"]
              ],
              tip: "環境三大議題精準配對：CO₂/CH₄ → 暖化；CFCs → 臭氧破洞；SO₂/NOₓ → 酸雨，三者切勿混為一談！"
            },
            {
              title: "聖嬰年與反聖嬰年東西太平洋氣候異常對照",
              subtitle: "記住「暖水在哪裡，對流降雨就在哪裡」就永不背反",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與判別法"],
              rows: [
                ["聖嬰年降雨區", "誤以為聖嬰年全球都會變熱、變乾旱", "聖嬰年東太平洋（秘魯）暖水聚集而「豪雨成災」；西太平洋（印尼澳洲）才「異常乾旱」"],
                ["秘魯漁獲變化", "誤以為聖嬰年海水變暖會讓秘魯魚類繁殖更多", "暖水層變厚阻斷冷底層「湧升流」，缺乏營養鹽導致浮游生物與漁獲大幅銳減"],
                ["冬季台灣海峽洋流", "誤以為台灣四季周邊海域都只有黑潮暖流", "東部終年黑潮；台灣海峽冬季受東北季風推動有寒冷的「中國沿岸流」南下帶來烏魚"]
              ],
              tip: "判斷聖嬰與反聖嬰只看兩個動作：「東風弱 → 暖水東移 → 東雨西乾（聖嬰）」、「東風強 → 暖水更偏西 → 西澇東乾（反聖嬰）」！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u3-q1",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "全球暖化與臭氧層破洞區辨",
              stem: "關於全球暖化與平流層臭氧層破洞兩項環境變遷議題的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "全球暖化主因是 CO₂ 等溫室氣體吸收地表紅外線；臭氧破洞主因是氟氯碳化物破壞 O₃" },
                { label: "B", text: "臭氧層破洞讓過多紫外線進入地球，是導致全球均溫上升的最主要原因" },
                { label: "C", text: "若地球大氣完全移除所有溫室氣體，地球氣候將維持恆溫 25°C 最宜居" },
                { label: "D", text: "兩者皆因燃燒煤礦釋放二氧化硫（SO₂）直接造成" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "全球暖化源自溫室氣體（CO₂、CH₄）吸收地表長波紅外線使熱量滯留。",
                  "臭氧層破洞源於氟氯碳化物（CFCs）分解平流層 O₃，導致紫外線輻射增強，兩者成因不同。"
                ],
                conceptBasis: "精確區分全球暖化（CO₂/紅外線）與臭氧層破洞（CFCs/紫外線）之物理化學機制。",
                formula: "暖化：CO₂ 吸紅外線　｜　臭氧破洞：CFCs 破 O₃",
                optionAnalysis: {
                  A: "正確：準確區分兩項環境變遷的致因氣體與輻射機制。",
                  B: "錯誤：紫外線能量占比低，全球暖化主因是溫室氣體吸收長波紅外線。",
                  C: "錯誤：完全缺乏自然溫室效應將使地球均溫降至約 −18°C 的冰封世界。",
                  D: "錯誤：二氧化硫（SO₂）主要造成的是酸雨（pH ＜ 5.0）。"
                }
              }
            },
            {
              id: "jh9-2-u3-q2",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "台灣周邊洋流與季節漁業",
              stem: "每年冬季東北季風盛行時，台灣海峽北側會有冷海流南下帶來大批烏魚群，而台灣東部海域仍終年流經溫暖的洋流。請問這兩股洋流分別為何？",
              options: [
                { label: "A", text: "中國沿岸流（冷流）與黑潮（暖流）" },
                { label: "B", text: "黑潮（冷流）與南海暖流（暖流）" },
                { label: "C", text: "秘魯涼流（冷流）與親潮（暖流）" },
                { label: "D", text: "墨西哥灣流（暖流）與黑潮（冷流）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "冬季東北季風推動北方的「中國沿岸流（冷流）」南下進入台灣海峽，帶來冷水性烏魚。",
                  "台灣東部終年流經自赤道北上的「黑潮（暖流）」。"
                ],
                conceptBasis: "台灣周邊海流分布：東部終年黑潮暖流，海峽冬季中國沿岸流南下。",
                formula: "海峽冬季：中國沿岸流（冷）　｜　東部終年：黑潮（暖）",
                optionAnalysis: {
                  A: "正確：中國沿岸流為冬季南下冷流，黑潮為東部終年北上暖流。",
                  B: "錯誤：黑潮是暖流而非冷流。",
                  C: "錯誤：秘魯涼流位於南美洲西岸，親潮為冷流且主要影響日本東北。",
                  D: "錯誤：墨西哥灣流位於大西洋，且黑潮是暖流。"
                }
              }
            },
            {
              id: "jh9-2-u3-q3",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "聖嬰現象海溫與降雨異常判讀",
              stem: "當強烈「聖嬰現象」發生時，赤道太平洋的東風、海水溫度與沿岸天氣會出現下列哪一組異常變化？",
              options: [
                { label: "A", text: "赤道東風減弱，東太平洋（秘魯）海溫異常偏高並暴雨成災，西太平洋（印尼澳洲）異常乾旱" },
                { label: "B", text: "赤道東風異常增強，東太平洋（秘魯）海溫更低且乾旱加劇，西太平洋暴雨氾濫" },
                { label: "C", text: "赤道東風減弱，西太平洋海溫異常飆高，造成印尼與澳洲發生嚴重水災" },
                { label: "D", text: "赤道東風完全不受影響，僅南美洲秘魯漁獲量異常暴增" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "聖嬰現象核心為赤道東風（信風）減弱，原本堆積於西太平洋的暖水向東回流至中東太平洋。",
                  "暖水聚集使東太平洋（秘魯）增溫、氣壓降低、對流旺盛而豪雨成災；西太平洋（印尼、澳洲）則降溫、對流減弱而異常乾旱。"
                ],
                conceptBasis: "聖嬰現象改變赤道太平洋海溫分布，進而翻轉東西兩岸降雨型態。",
                formula: "聖嬰：東風弱 → 暖水東移 → 東太暖雨、西太乾旱",
                optionAnalysis: {
                  A: "正確：完整符合聖嬰年的風場、海溫與東西太平洋降雨異常。",
                  B: "錯誤：這是「反聖嬰現象」的特徵。",
                  C: "錯誤：聖嬰年西太平洋海溫偏低且異常乾旱。",
                  D: "錯誤：聖嬰年秘魯湧升流減弱，漁獲量大幅銳減而非暴增。"
                }
              }
            },
            {
              id: "jh9-2-u3-q4",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "跨科整合・生物碳循環與海洋酸化",
              stem: "關於全球碳循環中「生物圈、大氣圈、水圈與岩石圈」的跨科互動，下列敘述何者正確？",
              options: [
                { label: "A", text: "燃燒化石燃料將長期封存於岩石圈的碳快速釋回大氣，不僅加劇暖化，也使海洋溶解過多 CO₂ 而酸化" },
                { label: "B", text: "綠色植物進行光合作用會大量釋放 CO₂ 至大氣，是全球暖化的主要元凶" },
                { label: "C", text: "海洋吸收大氣中過多的 CO₂ 後，海水 pH 值會大幅升高變為強鹼性" },
                { label: "D", text: "大規模砍伐熱帶雨林可以有效增加地球的碳匯、快速降低大氣 CO₂ 濃度" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "煤與石油是古代生物遺骸轉化封存於岩石圈的碳庫，燃燒使其快速轉為大氣 CO₂。",
                  "大氣 CO₂ 濃度上升使更多 CO₂ 溶於海水形成碳酸（H₂CO₃），導致海水 pH 值下降（海洋酸化）。"
                ],
                conceptBasis: "結合生物光合／呼吸碳循環與地科岩石圈碳庫、海洋酸化效應。",
                formula: "化石燃料燃燒 → 大氣 CO₂↑ → 溶於水成 H₂CO₃ → 海水 pH↓（海洋酸化）",
                optionAnalysis: {
                  A: "正確：精準串聯岩石圈化石燃料燃燒、全球暖化與海洋酸化。",
                  B: "錯誤：光合作用是吸收（固定）CO₂、釋放 O₂，屬於重要碳匯。",
                  C: "錯誤：CO₂ 溶於水呈酸性，會使海水 pH 值「下降」而非升高。",
                  D: "錯誤：砍伐森林會減少光合作用碳匯，使大氣 CO₂ 濃度上升。"
                }
              }
            },
            {
              id: "jh9-2-u3-q5",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・ENSO 斜溫層與秘魯湧升流 [超綱延伸]",
              stem: "[超綱延伸] 正常年份下，南美洲秘魯外海之所以成為世界著名的鯷魚漁場，與赤道太平洋的「斜溫層傾斜」及「湧升流」密不可分。請問在「聖嬰年」發生時，秘魯外海的斜溫層深度、湧升流強度與漁獲量將如何變化？",
              options: [
                { label: "A", text: "斜溫層變深、湧升流減弱、營養鹽不足導致漁獲量銳減" },
                { label: "B", text: "斜溫層變淺、湧升流增強、營養鹽大增導致漁獲量暴增" },
                { label: "C", text: "斜溫層完全消失、底層冰冷海水淹沒南美洲陸地" },
                { label: "D", text: "斜溫層深度不變，僅因海水變暖使魚類游速加快難以捕撈" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "聖嬰年赤道東風減弱，西太平洋厚暖水層向東回流堆積於秘魯外海，使該處斜溫層被壓深（整體斜溫層趨於平緩）。",
                  "暖表層水阻隔底層富含營養鹽的冷水向上湧升，導致浮游藻類與鯷魚群大幅銳減。"
                ],
                conceptBasis: "[超綱延伸] ENSO 海氣耦合機制：聖嬰年東太斜溫層加深、湧升流受抑、漁業生態衝擊。",
                formula: "聖嬰年東太：暖水堆積 → 斜溫層變深 → 湧升流弱 → 營養鹽↓ → 漁獲↓",
                optionAnalysis: {
                  A: "正確：完整描述聖嬰年東太平洋斜溫層、湧升流與漁獲的連鎖變化。",
                  B: "錯誤：斜溫層變淺且湧升流增強是正常年或反聖嬰年的現象。",
                  C: "錯誤：斜溫層只是加深變平，不會消失或淹沒陸地。",
                  D: "錯誤：主因是湧升流減弱切斷基礎生產力（營養鹽與浮游生物）。"
                }
              }
            },
            {
              id: "jh9-2-u3-q6",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・冰川反照率正回饋機制 [超綱延伸]",
              stem: "[超綱延伸] 氣候觀測顯示，近數十年北極圈的暖化速率高達全球平均的 2〜4 倍（北極放大效應），與「冰川反照率正回饋」密切相關。下列哪一條因果鏈最能正確解釋此正回饋機制？",
              options: [
                { label: "A", text: "氣溫上升 → 白色海冰融化 → 地表反照率下降 → 深色海水吸收更多太陽輻射 → 氣溫更上升" },
                { label: "B", text: "氣溫上升 → 白色海冰融化 → 地表反照率大幅提高 → 反射更多陽光 → 氣溫迅速下降" },
                { label: "C", text: "氣溫下降 → 海冰面積縮小 → 太陽距離地球變近 → 北極氣溫上升" },
                { label: "D", text: "海冰融化釋放大量氧氣 → 直接破壞對流層臭氧 → 導致北極升溫" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "白色冰雪反照率高（約 80%），深色開闊海水反照率低（＜ 10%）。",
                  "暖化使海冰縮減後，深色海面取代冰面吸收更多太陽短波輻射，進一步推升氣溫，形成自我強化的正回饋。"
                ],
                conceptBasis: "[超綱延伸] 反照率正回饋放大初始暖化訊號，是極區加速升溫的核心機制。",
                formula: "T↑ → 冰融 → 反照率↓ → 吸熱↑ → T 更加↑",
                optionAnalysis: {
                  A: "正確：精準呈現冰川反照率下降導致吸熱增加的正回饋閉環。",
                  B: "錯誤：海冰融化露出深色海水會使反照率「下降」，且正回饋是加劇升溫而非降溫。",
                  C: "錯誤：海冰面積與日地距離無關。",
                  D: "錯誤：海冰融化不會大量釋放氧氣破壞臭氧。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
