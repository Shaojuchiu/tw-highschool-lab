(function () {
  "use strict";

  window.PHYSICS_DATA_G2 = {
    gradeId: "p2",
    gradeLabel: "高二選修物理 I & II",
    semesters: [
      {
        semesterId: "p2-1",
        semesterLabel: "二上",
        bookTitle: "選修物理 I：平面運動、動力學與靜力平衡",
        units: [
          /* ================================================================
             Unit 1: p2-1-u1 (Ch1) 測量不確定度、向量與平面運動
             ================================================================ */
          {
            id: "p2-1-u1",
            gradeId: "p2",
            gradeLabel: "高二",
            semesterId: "p2-1",
            semesterLabel: "二上",
            bookLabel: "選修物理I",
            track: "選修I",
            code: "Ch1",
            title: "測量不確定度、向量與平面運動",
            subtitle: "A／B 類不確定度、向量分解、拋體運動、相對運動與等速圓周運動",
            examTags: ["不確定度評估", "斜拋軌跡", "相對速度", "向心加速度"],
            summary:
              "建立物理實驗數據的標準不確定度評估觀念，並將一維運動學推廣至二維平面：利用正交分解解析平拋與斜拋、透過向量減法處理相對運動，最後以向心加速度描述等速圓周運動的方向變化。",
            lessons: {
              basic: {
                focus: "掌握不確定度表示法、向量正交分解與拋體運動的獨立性原理。",
                keyPoints: [
                  {
                    heading: "測量不確定度（A 類與 B 類）與組合表示",
                    content:
                      "物理量測結果記為 x̄ ± u。重複量測 N 次由統計分散度求得 A 類不確定度 uA；依儀器最小刻度 d（均勻分布）求得 B 類不確定度 uB = d / (2√3)。兩者以方和根合併為組合標準不確定度 uC，最終報告時 uC 取至 1~2 位有效數字，平均值末位須與 uC 對齊。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>u</mi><mi>A</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mo>&#x2211;</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>&#x2212;</mo><mover><mi>x</mi><mo>&#xAF;</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></mrow><mrow><mi>N</mi><mo>(</mo><mi>N</mi><mo>&#x2212;</mo><mn>1</mn><mo>)</mo></mrow></mfrac></msqrt><mo>,</mo><mspace width="0.6em"/><msub><mi>u</mi><mi>B</mi></msub><mo>=</mo><mfrac><mi>d</mi><mrow><mn>2</mn><msqrt><mn>3</mn></msqrt></mrow></mfrac><mo>,</mo><mspace width="0.6em"/><msub><mi>u</mi><mi>C</mi></msub><mo>=</mo><msqrt><msubsup><mi>u</mi><mi>A</mi><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>u</mi><mi>B</mi><mn>2</mn></msubsup></msqrt></math>',
                    svgCaption: "A 類統計分散度、B 類刻度解析度與組合不確定度幾何關係",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">標準不確定度組合：uC = √(uA² + uB²)</text>' +
                      '<rect x="20" y="44" width="190" height="92" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<text x="115" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">A 類不確定度 (uA)</text>' +
                      '<line x1="36" y1="112" x2="194" y2="112" stroke="#64748b" stroke-width="1.2"/>' +
                      '<path d="M40 112 Q82 110 100 84 Q115 68 130 84 Q148 110 190 112" fill="none" stroke="#2563eb" stroke-width="2"/>' +
                      '<circle cx="96" cy="112" r="3" fill="#2563eb"/><circle cx="112" cy="112" r="3" fill="#2563eb"/><circle cx="122" cy="112" r="3" fill="#2563eb"/><circle cx="136" cy="112" r="3" fill="#2563eb"/>' +
                      '<rect x="20" y="148" width="190" height="92" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>' +
                      '<text x="115" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">B 類不確定度 (uB)</text>' +
                      '<rect x="36" y="190" width="158" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>' +
                      '<line x1="56" y1="190" x2="56" y2="202" stroke="#15803d" stroke-width="1.2"/>' +
                      '<line x1="86" y1="190" x2="86" y2="206" stroke="#15803d" stroke-width="1.4"/>' +
                      '<line x1="116" y1="190" x2="116" y2="202" stroke="#15803d" stroke-width="1.2"/>' +
                      '<line x1="146" y1="190" x2="146" y2="206" stroke="#15803d" stroke-width="1.4"/>' +
                      '<line x1="176" y1="190" x2="176" y2="202" stroke="#15803d" stroke-width="1.2"/>' +
                      '<rect x="234" y="44" width="226" height="196" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>' +
                      '<text x="347" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">正交合成直角三角形</text>' +
                      '<polygon points="274,200 416,200 416,102" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="2"/>' +
                      '<rect x="404" y="188" width="12" height="12" fill="none" stroke="#d97706" stroke-width="1.3"/>' +
                      '<g class="svg-anno">' +
                      '<text x="115" y="128" text-anchor="middle" font-size="11" fill="#1e40af">多次量測統計分散</text>' +
                      '<text x="115" y="230" text-anchor="middle" font-size="11" fill="#166534">最小刻度 d → d / (2√3)</text>' +
                      '<text x="345" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">uA（統計）</text>' +
                      '<text x="440" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">uB</text>' +
                      '<text x="328" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">uC</text>' +
                      '<text x="347" y="234" text-anchor="middle" font-size="10.5" fill="#475569">結果：x̄ ± uC（末位對齊）</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "拋體運動的獨立性原理（水平等速 × 鉛直等加速）",
                    content:
                      "忽略空氣阻力時，二維拋體運動可分解為兩個互不干擾的獨立一維運動：水平方向不受力，維持等速度 vx = v0 cosθ；鉛直方向僅受重力，作加速度為 −g 的等加速度運動 vy(t) = v0 sinθ − gt。因此平拋與同高度自由落體的落地時間完全相同。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>x</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>cos</mi><mi>&#x3B8;</mi><mo>&#xB7;</mo><mi>t</mi><mo>,</mo><mspace width="0.8em"/><mi>y</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>&#x3B8;</mi><mo>&#xB7;</mo><mi>t</mi><mo>&#x2212;</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></math>',
                    svgCaption: "斜拋運動軌跡與水平／鉛直速度分量演變",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u1-arr1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker>' +
                      '<marker id="phys-p2-1-u1-arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="40" y1="216" x2="444" y2="216" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="48" y1="224" x2="48" y2="34" stroke="#334155" stroke-width="1.4"/>' +
                      '<path d="M48,216 Q238,-14 428,216" fill="none" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,4"/>' +
                      '<circle cx="48" cy="216" r="4.5" fill="#0f172a"/>' +
                      '<circle cx="238" cy="101" r="4.5" fill="#0f172a"/>' +
                      '<circle cx="428" cy="216" r="4.5" fill="#0f172a"/>' +
                      '<line x1="48" y1="216" x2="108" y2="216" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr1)"/>' +
                      '<line x1="48" y1="216" x2="48" y2="146" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr2)"/>' +
                      '<line x1="48" y1="216" x2="106" y2="148" stroke="#0f172a" stroke-width="2"/>' +
                      '<line x1="238" y1="101" x2="298" y2="101" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr1)"/>' +
                      '<line x1="238" y1="101" x2="238" y2="216" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<line x1="364" y1="48" x2="364" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p2-1-u1-arr2)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">斜拋速度分量：vx 恆定、vy 隨時間線性遞減</text>' +
                      '<text x="118" y="144" font-size="11.5" font-weight="700" fill="#0f172a">v₀</text>' +
                      '<text x="84" y="234" text-anchor="middle" font-size="11" fill="#1d4ed8">vx = v₀cosθ</text>' +
                      '<text x="30" y="178" text-anchor="middle" font-size="11" fill="#b91c1c">vy0</text>' +
                      '<text x="272" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">最高點 vy=0, v=vx</text>' +
                      '<text x="256" y="164" font-size="11" fill="#475569">Hmax</text>' +
                      '<text x="238" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">水平射程 R</text>' +
                      '<text x="392" y="70" font-size="11.5" font-weight="700" fill="#b91c1c">a = g ↓</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "水平拋射與自由落體從同高度同時釋放，落地時間完全相等；斜拋最高點速率不為零，而是 v0 cosθ。"
              },
              standard: {
                focus: "熟練斜拋射程與軌跡方程式、相對運動向量減法，以及等速圓周運動的向心加速度推導。",
                keyPoints: [
                  {
                    heading: "斜拋射程公式、互餘仰角與軌跡方程式",
                    content:
                      "在水平地面斜拋，飛行時間 T = 2v0 sinθ / g，最大高度 H = v0² sin²θ / (2g)，水平射程 R = v0² sin(2θ) / g。同初速下 θ = 45° 射程最遠，且互餘仰角 θ 與 90°−θ 具相同射程。消去時間 t 可得拋物線軌跡方程式，常用於判定是否越過障礙物或擊中斜面目標。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>R</mi><mo>=</mo><mfrac><mrow><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mi>sin</mi><mn>2</mn><mi>&#x3B8;</mi></mrow><mi>g</mi></mfrac><mo>,</mo><mspace width="0.6em"/><mfrac><mi>H</mi><mi>R</mi></mfrac><mo>=</mo><mfrac><mrow><mi>tan</mi><mi>&#x3B8;</mi></mrow><mn>4</mn></mfrac><mo>,</mo><mspace width="0.6em"/><mi>y</mi><mo>=</mo><mi>x</mi><mi>tan</mi><mi>&#x3B8;</mi><mo>&#x2212;</mo><mfrac><mi>g</mi><mrow><mn>2</mn><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><msup><mi>cos</mi><mn>2</mn></msup><mi>&#x3B8;</mi></mrow></mfrac><msup><mi>x</mi><mn>2</mn></msup></math>',
                    svgCaption: "相同初速下 30°、45°、60° 仰角之拋體軌跡比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="38" y1="220" x2="446" y2="220" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="46" y1="226" x2="46" y2="34" stroke="#334155" stroke-width="1.4"/>' +
                      '<path d="M46,220 Q238,24 430,220" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<path d="M46,220 Q212,-48 378,220" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="6,3"/>' +
                      '<path d="M46,220 Q212,130 378,220" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="3,3"/>' +
                      '<circle cx="378" cy="220" r="4" fill="#0f172a"/>' +
                      '<circle cx="430" cy="220" r="4" fill="#dc2626"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">同初速斜拋：互餘角同射程、45° 射程最遠</text>' +
                      '<text x="212" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">θ = 60°（高而久）</text>' +
                      '<text x="296" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">θ = 45°（Rmax）</text>' +
                      '<text x="212" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">θ = 30°（低而快）</text>' +
                      '<text x="366" y="238" text-anchor="middle" font-size="10.5" fill="#334155">R(30°)=R(60°)</text>' +
                      '<text x="434" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">Rmax</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "相對運動與等速圓周運動的向心加速度",
                    content:
                      "觀察者 B 所見物體 A 的相對速度為 vAB = vA − vB（渡河、風偏、追撞皆以此向量減法求解）。質點作半徑 R、速率 v 的等速圓周運動時，速度量值不變但方向持續轉向圓心，由相似三角形推得向心加速度大小 ac = v²/R = ω²R = 4π²R/T²，方向恆指向圓心。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mrow><mi>A</mi><mo>/</mo><mi>B</mi></mrow></msub><mo>=</mo><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mi>A</mi></msub><mo>&#x2212;</mo><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mi>B</mi></msub><mo>,</mo><mspace width="0.8em"/><msub><mi>a</mi><mi>c</mi></msub><mo>=</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mi>R</mi></mfrac><mo>=</mo><msup><mi>&#x3C9;</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mfrac><mrow><mn>4</mn><msup><mi>&#x3C0;</mi><mn>2</mn></msup><mi>R</mi></mrow><msup><mi>T</mi><mn>2</mn></msup></mfrac></math>',
                    svgCaption: "等速圓周運動速度變化 Δv 與向心加速度指向圓心示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u1-arr3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker>' +
                      '<marker id="phys-p2-1-u1-arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="152" cy="144" r="76" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,4"/>' +
                      '<circle cx="152" cy="144" r="3.5" fill="#0f172a"/>' +
                      '<line x1="152" y1="144" x2="218" y2="106" stroke="#94a3b8" stroke-width="1.4"/>' +
                      '<line x1="152" y1="144" x2="152" y2="68" stroke="#94a3b8" stroke-width="1.4"/>' +
                      '<line x1="218" y1="106" x2="188" y2="54" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr3)"/>' +
                      '<line x1="152" y1="68" x2="94" y2="68" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr3)"/>' +
                      '<line x1="152" y1="68" x2="152" y2="112" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-p2-1-u1-arr4)"/>' +
                      '<rect x="278" y="56" width="176" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="366" y1="176" x2="328" y2="112" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr3)"/>' +
                      '<line x1="366" y1="176" x2="296" y2="176" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr3)"/>' +
                      '<line x1="328" y1="112" x2="298" y2="172" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr4)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">等速圓周運動：速度向量三角形與向心加速度</text>' +
                      '<text x="142" y="158" font-size="11" fill="#0f172a">O</text>' +
                      '<text x="190" y="138" font-size="11" fill="#475569">R</text>' +
                      '<text x="218" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8">v₁</text>' +
                      '<text x="108" y="58" font-size="11.5" font-weight="700" fill="#1d4ed8">v₂</text>' +
                      '<text x="168" y="102" font-size="11.5" font-weight="700" fill="#b91c1c">ac</text>' +
                      '<text x="366" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">向量差 Δv = v₂ − v₁</text>' +
                      '<text x="358" y="138" font-size="11" fill="#1d4ed8">v₁</text>' +
                      '<text x="336" y="194" font-size="11" fill="#1d4ed8">v₂</text>' +
                      '<text x="296" y="142" font-size="11.5" font-weight="700" fill="#b91c1c">Δv</text>' +
                      '<text x="366" y="222" text-anchor="middle" font-size="10.5" fill="#475569">Δt→0 時 Δv 指向圓心</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "等速圓周運動不是等加速度運動，因為向心加速度方向隨時改變；斜拋時 H / R = tanθ / 4 可快速驗算仰角。"
              },
              advanced: {
                focus: "突破斜面拋體坐標旋轉法、包絡拋物線，以及一般曲線運動的切線與法線加速度分解。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 曲線運動之自然坐標分解（切線與法線加速度）",
                    isExtended: true,
                    content:
                      "對任意非等速曲線運動（如鉛直面圓周運動或拋體任一點），可將總加速度正交分解為沿速度方向的切線加速度 at = dv/dt（改變速率大小）與垂直速度指向曲率中心的法線加速度 an = v²/ρ（改變運動方向，ρ 為曲率半徑）。例如斜拋最高點處 at = 0、an = g，故最高點曲率半徑 ρ = v0² cos²θ / g。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mover><mi>a</mi><mo>&#x2192;</mo></mover><mo>=</mo><msub><mi>a</mi><mi>t</mi></msub><mover><mi>t</mi><mo>^</mo></mover><mo>+</mo><msub><mi>a</mi><mi>n</mi></msub><mover><mi>n</mi><mo>^</mo></mover><mo>,</mo><mspace width="0.6em"/><msub><mi>a</mi><mi>t</mi></msub><mo>=</mo><mfrac><mrow><mi>d</mi><mi>v</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>,</mo><mspace width="0.6em"/><msub><mi>a</mi><mi>n</mi></msub><mo>=</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mi>&#x3C1;</mi></mfrac></math>',
                    svgCaption: "斜拋任一點重力加速度分解為切線 at 與法線 an 分量",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u1-arr5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-1-u1-arr6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#16a34a"/></marker>' +
                      '<marker id="phys-p2-1-u1-arr7" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<path d="M46,216 Q216,12 426,216" fill="none" stroke="#334155" stroke-width="2" stroke-dasharray="5,4"/>' +
                      '<circle cx="148" cy="134" r="5" fill="#0f172a"/>' +
                      '<line x1="148" y1="134" x2="220" y2="86" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr7)"/>' +
                      '<line x1="148" y1="134" x2="148" y2="218" stroke="#0f172a" stroke-width="2.2"/>' +
                      '<line x1="148" y1="134" x2="112" y2="158" stroke="#16a34a" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr6)"/>' +
                      '<line x1="148" y1="134" x2="184" y2="190" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr5)"/>' +
                      '<line x1="112" y1="158" x2="148" y2="218" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                      '<line x1="184" y1="190" x2="148" y2="218" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>' +
                      '<rect x="276" y="62" width="182" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">曲線運動自然坐標：at 改速率、an 改方向</text>' +
                      '<text x="226" y="84" font-size="11.5" font-weight="700" fill="#1d4ed8">v</text>' +
                      '<text x="86" y="164" font-size="11.5" font-weight="700" fill="#15803d">at = -g sinφ</text>' +
                      '<text x="194" y="198" font-size="11.5" font-weight="700" fill="#b91c1c">an = g cosφ</text>' +
                      '<text x="148" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">總加速度 g</text>' +
                      '<text x="367" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">最高點曲率半徑</text>' +
                      '<text x="367" y="114" text-anchor="middle" font-size="11" fill="#334155">φ = 0 → at = 0, an = g</text>' +
                      '<text x="367" y="142" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">ρ = (v₀cosθ)² / g</text>' +
                      '<text x="367" y="168" text-anchor="middle" font-size="10.5" fill="#64748b">速率越快，頂點越平緩</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 斜面拋體的旋轉坐標法與最大斜面射程",
                    isExtended: true,
                    content:
                      "在傾角 α 的斜面上以相對於斜面的仰角 β 拋出物體時，取沿斜面為 x′ 軸、垂直斜面為 y′ 軸，將重力分解為 gx′ = −g sinα 與 gy′ = −g cosα。飛行時間由 y′ = 0 立即得 T = 2v0 sinβ / (g cosα)；沿斜面最遠射程出現在拋射方向平分鉛直線與斜面夾角時（β = 45° − α/2）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><msub><mi>v</mi><mn>0</mn></msub><mi>sin</mi><mi>&#x3B2;</mi></mrow><mrow><mi>g</mi><mi>cos</mi><mi>&#x3B1;</mi></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>R</mi><mrow><mtext>max</mtext><mo>,</mo><mi>&#x3B1;</mi></mrow></msub><mo>=</mo><mfrac><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mrow><mi>g</mi><mo>(</mo><mn>1</mn><mo>+</mo><mi>sin</mi><mi>&#x3B1;</mi><mo>)</mo></mrow></mfrac></math>',
                    svgCaption: "斜面拋體旋轉坐標軸與重力分量分解",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u1-arr8" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-1-u1-arr9" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<polygon points="48,220 432,220 432,102" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>' +
                      '<path d="M72,212 Q188,24 334,132" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,3"/>' +
                      '<line x1="72" y1="212" x2="146" y2="112" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u1-arr9)"/>' +
                      '<line x1="354" y1="54" x2="354" y2="116" stroke="#0f172a" stroke-width="2"/>' +
                      '<line x1="354" y1="54" x2="334" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p2-1-u1-arr8)"/>' +
                      '<line x1="354" y1="54" x2="372" y2="112" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p2-1-u1-arr8)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">斜面拋體：旋轉坐標軸分解重力 g</text>' +
                      '<text x="156" y="106" font-size="11.5" font-weight="700" fill="#1d4ed8">v₀ (夾斜面 β)</text>' +
                      '<text x="128" y="210" font-size="11" fill="#334155">α</text>' +
                      '<text x="292" y="58" font-size="10.5" font-weight="700" fill="#b91c1c">gx′= -g sinα</text>' +
                      '<text x="414" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">gy′= -g cosα</text>' +
                      '<text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">沿斜面作等減速、垂直斜面作對稱上拋</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "遇到斜面拋體優先旋轉坐標軸，垂直斜面方向直接套用上拋時間公式；曲線任一點曲率半徑 ρ = v² / an。"
              }
            },
            confusions: [
              {
                title: "A 類與 B 類不確定度 vs 有效數字對齊規則",
                compareTable: {
                  headers: ["比較項目", "A 類標準不確定度 uA", "B 類標準不確定度 uB"],
                  rows: [
                    ["評估來源", "重複量測數據之統計分散度", "儀器最小刻度、校正證書或規格"],
                    ["常用公式", "s / √N（樣本標準差除以 √N）", "最小刻度 d / (2√3)（均勻分布）"],
                    ["增加量測次數 N", "uA 隨 1/√N 縮小", "uB 不隨量測次數改變"],
                    ["合併與修約", "uC = √(uA² + uB²)，uC 保留 1~2 位有效數字", "平均值小數位數須與 uC 末位完全對齊"]
                  ]
                },
                trapAlert:
                  "常見陷阱：誤把樣本標準差 s 直接當成 uA（漏除 √N），或把 uA 與 uB 直接相加而非取方和根！"
              },
              {
                title: "平均加速度 vs 瞬時向心加速度（圓周運動）",
                compareTable: {
                  headers: ["物理量", "平均加速度 ā = Δv / Δt", "瞬時向心加速度 ac = v² / R"],
                  rows: [
                    ["時間區間", "有限時間 Δt（如 1/4 週期或半週期）", "Δt → 0 之瞬時變化率"],
                    ["半週期 (T/2) 大小", "2v / (T/2) = 4v / T = (2/π) ac", "恆為 v² / R = 2πv / T"],
                    ["整週期 (T) 大小", "0（因末速度等於初速度）", "恆不為 0，大小維持 v² / R"]
                  ]
                },
                trapAlert:
                  "等速圓周運動繞一圈後 Δv = 0，平均加速度為 0，但過程中每一瞬間的向心加速度大小皆不為 0！"
              }
            ],
            questions: [
              {
                id: "phys-p2-1-u1-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "108課綱實驗基礎",
                stem: "某生使用最小刻度為 1 mm 的直尺量測木塊長度，若假設讀值誤差呈均勻分布，其 B 類標準不確定度 uB 最接近下列何值？",
                options: [
                  { label: "A", text: "0.29 mm" },
                  { label: "B", text: "0.50 mm" },
                  { label: "C", text: "0.58 mm" },
                  { label: "D", text: "1.00 mm" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "依 108 課綱規範，最小刻度為 d 的儀器在均勻分布假設下，半寬度為 a = d/2。",
                    "B 類標準不確定度 uB = a / √3 = d / (2√3)。",
                    "代入 d = 1 mm，得 uB = 1 / (2 × 1.732) ≈ 0.289 mm ≈ 0.29 mm。"
                  ],
                  conceptBasis: "B 類標準不確定度（均勻分布）：uB = d / (2√3)。",
                  optionAnalysis: {
                    A: "正確，1 / (2√3) ≈ 0.29 mm。",
                    B: "誤將半寬度 d/2 = 0.50 mm 直接當成標準不確定度，漏除以 √3。",
                    C: "誤以 d / √3 計算，忘記先取半寬度 d/2。",
                    D: "誤將整個最小刻度 d 直接視為標準不確定度。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "平拋基礎",
                stem: "在離地高度 20 m 的平台邊緣，將一小球以 15 m/s 的初速度水平拋出（取 g = 10 m/s²，忽略空氣阻力）。小球落地時的水平位移為多少公尺？",
                options: [
                  { label: "A", text: "15 m" },
                  { label: "B", text: "30 m" },
                  { label: "C", text: "45 m" },
                  { label: "D", text: "60 m" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "鉛直方向作自由落體：h = (1/2)gt² → 20 = 5t² → t = 2 s。",
                    "水平方向維持等速度 vx = 15 m/s。",
                    "水平位移 x = vx · t = 15 × 2 = 30 m。"
                  ],
                  conceptBasis: "拋體運動獨立性：鉛直高度決定飛行時間，水平等速決定水平位移。",
                  optionAnalysis: {
                    A: "誤取 t = 1 s 計算水平位移。",
                    B: "正確，飛行時間 2 s，水平位移 15 × 2 = 30 m。",
                    C: "誤取 t = 3 s 計算水平位移。",
                    D: "誤將 t² = 4 直接乘以初速 15 m/s。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "分科測驗素養",
                stem: "某次單擺週期實驗測得 A 類不確定度 uA = 0.030 s、B 類不確定度 uB = 0.040 s，平均值為 2.0146 s。若組合標準不確定度取 1 位有效數字，則最終量測結果應如何表示？",
                options: [
                  { label: "A", text: "(2.015 ± 0.07) s" },
                  { label: "B", text: "(2.01 ± 0.07) s" },
                  { label: "C", text: "(2.01 ± 0.05) s" },
                  { label: "D", text: "(2.015 ± 0.05) s" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "組合標準不確定度 uC = √(uA² + uB²) = √(0.030² + 0.040²) = 0.050 s。",
                    "取 1 位有效數字得 uC = 0.05 s（至小數點後第 2 位）。",
                    "平均值 2.0146 s 須修約對齊至小數點後第 2 位，得 2.01 s，故記為 (2.01 ± 0.05) s。"
                  ],
                  conceptBasis: "組合不確定度採方和根合成，且平均值末位必須與不確定度末位對齊。",
                  optionAnalysis: {
                    A: "誤將 uA 與 uB 直接相加得 0.07，且平均值未對齊小數位數。",
                    B: "誤將 uA 與 uB 直接相加得 0.07 s。",
                    C: "正確，方和根得 0.05 s，平均值對齊至小數第二位為 2.01 s。",
                    D: "組合不確定度正確，但平均值多保留了一位未對齊。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "斜拋經典",
                stem: "在水平地面以初速 20 m/s、仰角 37°（sin37° = 0.6, cos37° = 0.8）斜向拋出一球，取 g = 10 m/s²。試求此球在空中飛行的最大高度 H 與水平射程 R 各為何？",
                options: [
                  { label: "A", text: "H = 7.2 m，R = 19.2 m" },
                  { label: "B", text: "H = 14.4 m，R = 38.4 m" },
                  { label: "C", text: "H = 12.8 m，R = 38.4 m" },
                  { label: "D", text: "H = 7.2 m，R = 38.4 m" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "分解初速：vx = 20 × 0.8 = 16 m/s，vy0 = 20 × 0.6 = 12 m/s。",
                    "最大高度 H = vy0² / (2g) = 144 / 20 = 7.2 m。",
                    "總飛行時間 T = 2vy0 / g = 24 / 10 = 2.4 s，水平射程 R = vx · T = 16 × 2.4 = 38.4 m。"
                  ],
                  conceptBasis: "斜拋正交分解：H = vy0²/(2g)，R = vx · (2vy0/g)。",
                  optionAnalysis: {
                    A: "計算射程時漏乘 2，僅算了上升半程的水平位移。",
                    B: "計算最大高度時漏除分母的 2。",
                    C: "誤將水平初速 16 m/s 代入鉛直高度公式。",
                    D: "正確，H = 7.2 m 且 R = 38.4 m。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "相對運動",
                stem: "一條寬 120 m 的筆直河流以 3 m/s 向東流動，小船在靜水中的航速為 5 m/s。若船夫欲使小船垂直河岸（正北方向）直達對岸，則渡河所需時間為多少秒？",
                options: [
                  { label: "A", text: "30 s" },
                  { label: "B", text: "24 s" },
                  { label: "C", text: "20 s" },
                  { label: "D", text: "40 s" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "欲沿正北直線渡河，船頭須偏向上游（偏西），使船速的向西分量抵銷水速 3 m/s。",
                    "合速度沿正北方向，大小 v⊥ = √(5² − 3²) = 4 m/s。",
                    "渡河時間 t = 河寬 / v⊥ = 120 / 4 = 30 s。"
                  ],
                  conceptBasis: "相對速度合成：v船地 = v船水 + v水地，垂直渡河需抵銷水流分量。",
                  optionAnalysis: {
                    A: "正確，垂直河岸分速為 4 m/s，120 / 4 = 30 s。",
                    B: "此為船頭正對河岸時的最短渡河時間 120 / 5 = 24 s，但會被沖往下游。",
                    C: "誤將船速與水速取和或錯誤分解。",
                    D: "誤以水速 3 m/s 計算渡河時間。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "等速圓周運動",
                stem: "一質點沿半徑 R = 2.0 m 的圓周作等速圓周運動，週期 T = 2.0 s。該質點在 0.50 s（四分之一週期）內的平均加速度大小，與其瞬時向心加速度大小的比值為何？",
                options: [
                  { label: "A", text: "1" },
                  { label: "B", text: "2√2 / π" },
                  { label: "C", text: "2 / π" },
                  { label: "D", text: "√2 / π" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "經過 1/4 週期，速度方向旋轉 90°，速度變化量大小 |Δv| = √(v² + v²) = √2 v。",
                    "平均加速度大小 |ā| = |Δv| / (T/4) = 4√2 v / T。",
                    "瞬時向心加速度 ac = v² / R = 2πv / T。",
                    "兩者比值 |ā| / ac = (4√2 v / T) / (2πv / T) = 2√2 / π。"
                  ],
                  conceptBasis: "平均加速度由向量差 Δv/Δt 定義；向心加速度 ac = 2πv/T。",
                  optionAnalysis: {
                    A: "誤以為等速圓周運動為等加速度運動。",
                    B: "正確，(4√2 v / T) ÷ (2πv / T) = 2√2 / π。",
                    C: "此為半週期（Δv = 2v, Δt = T/2）時的比值。",
                    D: "計算 Δt = T/4 倒數時少乘了係數 2。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 曲線曲率半徑",
                stem: "[超綱延伸] 一物體自地面以初速 v0 = 20 m/s、仰角 60° 斜向拋出（取 g = 10 m/s²）。試求該物體在軌跡最高點處的曲率半徑 ρ 為多少公尺？",
                options: [
                  { label: "A", text: "40 m" },
                  { label: "B", text: "30 m" },
                  { label: "C", text: "10 m" },
                  { label: "D", text: "20 m" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "最高點速度純為水平方向：v = v0 cos60° = 20 × 0.5 = 10 m/s。",
                    "最高點重力完全垂直於速度方向，故法線加速度 an = g = 10 m/s²。",
                    "由 an = v² / ρ 得 ρ = v² / g = 10² / 10 = 10 m。"
                  ],
                  conceptBasis: "自然坐標法線加速度 an = v²/ρ，最高點處 an = g。",
                  optionAnalysis: {
                    A: "誤用初速總量值 20 m/s 直接代入 v²/g。",
                    B: "誤用鉛直初速 v0 sin60° 代入曲率半徑公式。",
                    C: "正確，最高點速率 10 m/s，ρ = 10² / 10 = 10 m。",
                    D: "誤將速率平方漏平方或錯乘係數 2。"
                  }
                }
              },
              {
                id: "phys-p2-1-u1-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 斜面拋體",
                stem: "[超綱延伸] 在傾角 α = 30° 的長斜面上，從底端以初速 v0 = 10 m/s 沿與斜面成 β = 30° 仰角（即與水平成 60°）向上拋出一小球，取 g = 10 m/s²。小球落回斜面的時間 T 為多少秒？",
                options: [
                  { label: "A", text: "1.0 s" },
                  { label: "B", text: "√3 s" },
                  { label: "C", text: "0.5 s" },
                  { label: "D", text: "2 / √3 s" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "建立沿斜面為 x′ 軸、垂直斜面為 y′ 軸之旋轉坐標系。",
                    "垂直斜面初速 vy′ = v0 sin30° = 5 m/s；垂直斜面加速度分量 gy′ = −g cos30° = −5√3 m/s²。",
                    "落回斜面時 y′ = 0，故 T = 2vy′ / |gy′| = (2 × 5) / (5√3) = 2 / √3 s。"
                  ],
                  conceptBasis: "斜面拋體旋轉坐標法：T = 2v0 sinβ / (g cosα)。",
                  optionAnalysis: {
                    A: "誤將垂直斜面加速度當作完整重力加速度 g。",
                    B: "誤將水平地面的飛行時間 2v0 sin60° / g 直接套用。",
                    C: "僅算了達離斜面最遠處的半程時間，且漏除 cos30°。",
                    D: "正確，T = 2v0 sin30° / (g cos30°) = 2 / √3 s。"
                  }
                }
              }
            ]
          },

          /* ================================================================
             Unit 2: p2-1-u2 (Ch2) 牛頓運動定律應用與系統動力學
             ================================================================ */
          {
            id: "p2-1-u2",
            gradeId: "p2",
            gradeLabel: "高二",
            semesterId: "p2-1",
            semesterLabel: "二上",
            bookLabel: "選修物理I",
            track: "選修I",
            code: "Ch2",
            title: "牛頓運動定律應用與系統動力學",
            subtitle: "斜面與滑輪連接體、電梯視重、非慣性系假想力與簡諧運動 SHM",
            examTags: ["連接體隔離法", "視重與假想力", "圓錐擺向心力", "簡諧運動週期"],
            summary:
              "熟練自由體圖與「整體法＋隔離法」求解連接體加速度與內力，進一步討論加速參考系中的視重與假想力，並以線性回復力 F = −kx 建構簡諧運動的動力學與運動學全貌。",
            lessons: {
              basic: {
                focus: "建立自由體圖、整體法與隔離法求連接體張力，以及電梯中的視重概念。",
                keyPoints: [
                  {
                    heading: "整體法與隔離法（連接體動力學）",
                    content:
                      "多物體以細繩或接觸面共加速運動時，先將系統視為一整體，內力（繩張力 T、接觸正向力 N）成對抵銷，直接由合外力求系統加速度 a = F外 / Σm；再單獨隔離其中一物體畫出自由體圖，即可解出內部張力或接觸力。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>a</mi><mo>=</mo><mfrac><mrow><mo>&#x2211;</mo><msub><mi>F</mi><mtext>外</mtext></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mfrac><msub><mi>m</mi><mn>1</mn></msub><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mi>F</mi></math>',
                    svgCaption: "阿特伍德機（滑輪連接體）整體法與隔離體受力分析",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u2-arr1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-1-u2-arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="90" y1="36" x2="210" y2="36" stroke="#334155" stroke-width="3"/>' +
                      '<line x1="150" y1="36" x2="150" y2="74" stroke="#475569" stroke-width="2.5"/>' +
                      '<circle cx="150" cy="74" r="22" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>' +
                      '<line x1="128" y1="74" x2="128" y2="162" stroke="#334155" stroke-width="1.8"/>' +
                      '<line x1="172" y1="74" x2="172" y2="126" stroke="#334155" stroke-width="1.8"/>' +
                      '<rect x="112" y="162" width="32" height="34" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>' +
                      '<rect x="152" y="126" width="40" height="44" rx="4" fill="#fecaca" stroke="#b91c1c" stroke-width="1.6"/>' +
                      '<line x1="128" y1="162" x2="128" y2="126" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p2-1-u2-arr2)"/>' +
                      '<line x1="128" y1="196" x2="128" y2="230" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p2-1-u2-arr1)"/>' +
                      '<line x1="172" y1="126" x2="172" y2="94" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p2-1-u2-arr2)"/>' +
                      '<line x1="172" y1="170" x2="172" y2="222" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p2-1-u2-arr1)"/>' +
                      '<rect x="244" y="48" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">滑輪連接體：先整體求 a，再隔離求 T</text>' +
                      '<text x="128" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">m₁</text>' +
                      '<text x="172" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">m₂</text>' +
                      '<text x="108" y="140" font-size="11" font-weight="700" fill="#1d4ed8">T</text>' +
                      '<text x="102" y="226" font-size="11" fill="#b91c1c">m₁g</text>' +
                      '<text x="186" y="108" font-size="11" font-weight="700" fill="#1d4ed8">T</text>' +
                      '<text x="188" y="216" font-size="11" fill="#b91c1c">m₂g</text>' +
                      '<text x="351" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">m₂ &gt; m₁ 系統解</text>' +
                      '<text x="351" y="110" text-anchor="middle" font-size="11.5" fill="#1d4ed8">整體：a = (m₂−m₁)g / (m₁+m₂)</text>' +
                      '<text x="351" y="146" text-anchor="middle" font-size="11.5" fill="#b91c1c">隔離 m₁：T − m₁g = m₁a</text>' +
                      '<text x="351" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">T = 2m₁m₂g / (m₁+m₂)</text>' +
                      '<text x="351" y="214" text-anchor="middle" font-size="10.5" fill="#475569">必滿足 m₁g &lt; T &lt; m₂g</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "視重（超重、失重與完全失重）",
                    content:
                      "人站在電梯內的磅秤上時，磅秤讀數即正向力 N（視重）。依牛頓第二定律 N − mg = ma（取向上為正）：當電梯向上加速或向下減速（a > 0），N = m(g + a) > mg 稱為超重；向下加速或向上減速（a < 0），N = m(g − |a|) < mg 稱為失重；若繩斷自由落下（a = −g），則 N = 0 稱為完全失重。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>N</mi><mo>=</mo><mi>m</mi><mo>(</mo><mi>g</mi><mo>+</mo><msub><mi>a</mi><mi>y</mi></msub><mo>)</mo><mspace width="0.8em"/><mo>(</mo><msub><mi>a</mi><mi>y</mi></msub><mo>=</mo><mo>&#x2212;</mo><mi>g</mi><mo>&#x21D2;</mo><mi>N</mi><mo>=</mo><mn>0</mn><mo>)</mo></math>',
                    svgCaption: "電梯三種加速度狀態對應之磅秤視重 N 變化",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="24" y="48" width="132" height="186" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.4"/>' +
                      '<rect x="174" y="48" width="132" height="186" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>' +
                      '<rect x="324" y="48" width="132" height="186" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>' +
                      '<rect x="64" y="138" width="52" height="38" rx="4" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.4"/>' +
                      '<rect x="56" y="176" width="68" height="12" fill="#94a3b8"/>' +
                      '<rect x="214" y="138" width="52" height="38" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.4"/>' +
                      '<rect x="206" y="176" width="68" height="12" fill="#94a3b8"/>' +
                      '<rect x="364" y="138" width="52" height="38" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/>' +
                      '<rect x="356" y="176" width="68" height="12" fill="#94a3b8"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">電梯視重僅取決於加速度方向，與速度方向無關</text>' +
                      '<text x="90" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">超重 (a 向上)</text>' +
                      '<text x="90" y="96" text-anchor="middle" font-size="11" fill="#7f1d1d">N = m(g + a)</text>' +
                      '<text x="90" y="118" text-anchor="middle" font-size="10.5" fill="#991b1b">上加速 / 下減速</text>' +
                      '<text x="90" y="161" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">m</text>' +
                      '<text x="90" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">N &gt; mg</text>' +
                      '<text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">失重 (a 向下)</text>' +
                      '<text x="240" y="96" text-anchor="middle" font-size="11" fill="#1e3a8a">N = m(g − a)</text>' +
                      '<text x="240" y="118" text-anchor="middle" font-size="10.5" fill="#1e40af">下加速 / 上減速</text>' +
                      '<text x="240" y="161" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">m</text>' +
                      '<text x="240" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">N &lt; mg</text>' +
                      '<text x="390" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">完全失重</text>' +
                      '<text x="390" y="96" text-anchor="middle" font-size="11" fill="#475569">a = g 向下</text>' +
                      '<text x="390" y="118" text-anchor="middle" font-size="10.5" fill="#475569">自由落體 / 軌道</text>' +
                      '<text x="390" y="161" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">m</text>' +
                      '<text x="390" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">N = 0</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "完全失重時物體依然受地球重力 mg，消失的只是正向力 N；超重或失重只看加速度方向，與電梯正在上升或下降無關。"
              },
              standard: {
                focus: "掌握圓錐擺與汽車轉彎的向心力來源分析，以及簡諧運動的運動學與週期公式。",
                keyPoints: [
                  {
                    heading: "向心力動力學（圓錐擺與傾斜彎道）",
                    content:
                      "向心力並非獨立的新增作用力，而是既有真實力的合力指向圓心的分量。圓錐擺中，繩張力鉛直分量 T cosθ = mg 平衡重力，水平分量 T sinθ = mω²(L sinθ) 提供向心力，故週期 T = 2π√(L cosθ / g) = 2π√(h / g)，僅與鉛直懸高 h 有關。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>tan</mi><mi>&#x3B8;</mi><mo>=</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mrow><mi>g</mi><mi>R</mi></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mn>2</mn><mi>&#x3C0;</mi><msqrt><mfrac><mrow><mi>L</mi><mi>cos</mi><mi>&#x3B8;</mi></mrow><mi>g</mi></mfrac></msqrt></math>',
                    svgCaption: "圓錐擺張力正交分解與向心力來源示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u2-arr3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker>' +
                      '<marker id="phys-p2-1-u2-arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="100" y1="38" x2="210" y2="38" stroke="#334155" stroke-width="2.5"/>' +
                      '<line x1="155" y1="38" x2="155" y2="188" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,4"/>' +
                      '<ellipse cx="155" cy="188" rx="84" ry="22" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,3"/>' +
                      '<line x1="155" y1="38" x2="239" y2="188" stroke="#0f172a" stroke-width="2"/>' +
                      '<circle cx="239" cy="188" r="8" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.5"/>' +
                      '<line x1="239" y1="188" x2="196" y2="112" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u2-arr3)"/>' +
                      '<line x1="239" y1="188" x2="188" y2="188" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-1-u2-arr4)"/>' +
                      '<line x1="239" y1="188" x2="239" y2="234" stroke="#0f172a" stroke-width="2"/>' +
                      '<rect x="284" y="54" width="176" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">圓錐擺動力學：繩張力水平分量提供向心力</text>' +
                      '<text x="166" y="84" font-size="11.5" fill="#334155">θ</text>' +
                      '<text x="142" y="130" text-anchor="end" font-size="11" fill="#475569">h = Lcosθ</text>' +
                      '<text x="184" y="144" font-size="11.5" font-weight="700" fill="#1d4ed8">T</text>' +
                      '<text x="196" y="178" font-size="11" font-weight="700" fill="#b91c1c">Fc = Tsinθ</text>' +
                      '<text x="256" y="226" font-size="11" fill="#0f172a">mg</text>' +
                      '<text x="372" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">受力平衡與圓周方程</text>' +
                      '<text x="372" y="114" text-anchor="middle" font-size="11" fill="#1d4ed8">鉛直：T cosθ = mg</text>' +
                      '<text x="372" y="144" text-anchor="middle" font-size="11" fill="#b91c1c">水平：T sinθ = mω²R</text>' +
                      '<text x="372" y="176" text-anchor="middle" font-size="11" fill="#334155">R = L sinθ → ω² = g/h</text>' +
                      '<text x="372" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">週期僅與懸高 h 有關</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "簡諧運動（SHM）回復力與參考圓投影",
                    content:
                      "當物體所受合力與位移成正比且方向相反（F = −kx），即作簡諧運動，可視為等速圓周運動在直徑上的投影。角頻率 ω = √(k/m)，週期 T = 2π√(m/k) 與振幅無關；平衡點速率最大 vmax = ωA 且 a = 0，端點速率為 0 且加速度量值最大 amax = ω²A。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>F</mi><mo>=</mo><mo>&#x2212;</mo><mi>k</mi><mi>x</mi><mo>,</mo><mspace width="0.6em"/><mi>T</mi><mo>=</mo><mn>2</mn><mi>&#x3C0;</mi><msqrt><mfrac><mi>m</mi><mi>k</mi></mfrac></msqrt><mo>,</mo><mspace width="0.6em"/><msub><mi>v</mi><mtext>max</mtext></msub><mo>=</mo><mi>&#x3C9;</mi><mi>A</mi><mo>,</mo><mspace width="0.6em"/><msub><mi>a</mi><mtext>max</mtext></msub><mo>=</mo><msup><mi>&#x3C9;</mi><mn>2</mn></msup><mi>A</mi></math>',
                    svgCaption: "簡諧運動平衡點與端點之位移、速度、加速度對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="48" y1="92" x2="432" y2="92" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="90" y1="68" x2="90" y2="216" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<line x1="240" y1="68" x2="240" y2="216" stroke="#16a34a" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<line x1="390" y1="68" x2="390" y2="216" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<path d="M52,92 L62,82 L72,102 L82,82 L92,102 L102,82 L112,102 L122,92 L220,92" fill="none" stroke="#475569" stroke-width="2"/>' +
                      '<rect x="220" y="76" width="40" height="32" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>' +
                      '<path d="M90,168 Q165,120 240,168 T390,168" fill="none" stroke="#2563eb" stroke-width="2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">簡諧運動：端點 a 最大、平衡點 v 最大</text>' +
                      '<text x="90" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">左端點 x = −A</text>' +
                      '<text x="240" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">平衡點 x = 0</text>' +
                      '<text x="390" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">右端點 x = +A</text>' +
                      '<text x="90" y="232" text-anchor="middle" font-size="10.5" fill="#b91c1c">v = 0, a = +ω²A</text>' +
                      '<text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#15803d">|v| = ωA, a = 0</text>' +
                      '<text x="390" y="232" text-anchor="middle" font-size="10.5" fill="#b91c1c">v = 0, a = −ω²A</text>' +
                      '<text x="240" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">m</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "單擺與彈簧振子的簡諧週期皆與振幅無關（單擺限小角度）；彈簧鉛直懸掛只會改變平衡點位置，不改變振動週期。"
              },
              advanced: {
                focus: "運用非慣性系假想力處理加速斜面與車廂單擺，並掌握彈簧串並聯與等效重力場週期。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 非慣性參考系與假想力（慣性力）",
                    isExtended: true,
                    content:
                      "在加速度為 a0 的非慣性參考系中，觀察者須對質量 m 的物體額外引入假想力 F假 = −ma0（方向與參考系加速度相反），才能繼續套用牛頓第二定律或靜力平衡。例如車廂以水平加速度 a0 前進時，車內單擺等效重力場 geff = √(g² + a0²)，擺線向後偏角 tanθ = a0/g，小角度週期變為 T = 2π√(L / geff)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mover><mi>F</mi><mo>&#x2192;</mo></mover><mtext>假</mtext></msub><mo>=</mo><mo>&#x2212;</mo><mi>m</mi><msub><mover><mi>a</mi><mo>&#x2192;</mo></mover><mn>0</mn></msub><mo>,</mo><mspace width="0.8em"/><msub><mi>g</mi><mtext>eff</mtext></msub><mo>=</mo><msqrt><msup><mi>g</mi><mn>2</mn></msup><mo>+</mo><msubsup><mi>a</mi><mn>0</mn><mn>2</mn></msubsup></msqrt><mo>,</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mn>2</mn><mi>&#x3C0;</mi><msqrt><mfrac><mi>L</mi><msub><mi>g</mi><mtext>eff</mtext></msub></mfrac></msqrt></math>',
                    svgCaption: "水平加速車廂內單擺受力與等效重力 geff 向量合成",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u2-arr5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-1-u2-arr6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="34" y="54" width="218" height="162" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>' +
                      '<line x1="164" y1="54" x2="112" y2="148" stroke="#0f172a" stroke-width="2"/>' +
                      '<line x1="164" y1="54" x2="164" y2="152" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<circle cx="112" cy="148" r="8" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.5"/>' +
                      '<line x1="112" y1="148" x2="62" y2="148" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-1-u2-arr5)"/>' +
                      '<line x1="112" y1="148" x2="112" y2="202" stroke="#0f172a" stroke-width="2"/>' +
                      '<line x1="112" y1="148" x2="72" y2="196" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u2-arr6)"/>' +
                      '<line x1="274" y1="84" x2="346" y2="84" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-p2-1-u2-arr5)"/>' +
                      '<rect x="274" y="106" width="184" height="110" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">加速車廂非慣性系：引入假想力 −ma₀</text>' +
                      '<text x="312" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">車廂加速度 a₀ →</text>' +
                      '<text x="64" y="138" font-size="10.5" font-weight="700" fill="#b91c1c">−ma₀</text>' +
                      '<text x="124" y="198" font-size="10.5" fill="#0f172a">mg</text>' +
                      '<text x="58" y="206" font-size="10.5" font-weight="700" fill="#1d4ed8">mgeff</text>' +
                      '<text x="150" y="96" font-size="11" fill="#334155">θ</text>' +
                      '<text x="366" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">靜力平衡等效解</text>' +
                      '<text x="366" y="158" text-anchor="middle" font-size="11" fill="#334155">tanθ = a₀ / g</text>' +
                      '<text x="366" y="182" text-anchor="middle" font-size="11" fill="#1d4ed8">T繩 = m√(g² + a₀²)</text>' +
                      '<text x="366" y="204" text-anchor="middle" font-size="10.5" fill="#475569">假想力無反作用力</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 彈簧串並聯等效常數與雙質點約化質量",
                    isExtended: true,
                    content:
                      "兩彈簧並聯（或夾於物體兩側）時等效常數 keff = k1 + k2；串聯時 1/keff = 1/k1 + 1/k2。若一輕彈簧兩端各接自由滑動的 m1 與 m2，兩質點對質心同步作簡諧振動，系統週期由約化質量 μ = m1m2 / (m1 + m2) 決定：T = 2π√(μ / k)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>k</mi><mtext>並</mtext></msub><mo>=</mo><msub><mi>k</mi><mn>1</mn></msub><mo>+</mo><msub><mi>k</mi><mn>2</mn></msub><mo>,</mo><mspace width="0.5em"/><mfrac><mn>1</mn><msub><mi>k</mi><mtext>串</mtext></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>k</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>k</mi><mn>2</mn></msub></mfrac><mo>,</mo><mspace width="0.5em"/><mi>&#x3BC;</mi><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac></math>',
                    svgCaption: "彈簧並聯、串聯與雙質點自由振動模型比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="24" y="44" width="206" height="90" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<line x1="40" y1="74" x2="108" y2="74" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<rect x="108" y="64" width="38" height="24" rx="3" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>' +
                      '<line x1="146" y1="74" x2="214" y2="74" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<rect x="250" y="44" width="206" height="90" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>' +
                      '<line x1="268" y1="76" x2="328" y2="76" stroke="#b45309" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<line x1="328" y1="76" x2="388" y2="76" stroke="#d97706" stroke-width="2" stroke-dasharray="3,2"/>' +
                      '<rect x="388" y="64" width="38" height="24" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>' +
                      '<rect x="24" y="148" width="432" height="92" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>' +
                      '<rect x="116" y="176" width="40" height="28" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="1.6"/>' +
                      '<line x1="156" y1="190" x2="316" y2="190" stroke="#15803d" stroke-width="2.2" stroke-dasharray="5,3"/>' +
                      '<rect x="316" y="176" width="48" height="28" rx="4" fill="#86efac" stroke="#15803d" stroke-width="1.6"/>' +
                      '<circle cx="242" cy="190" r="4" fill="#dc2626"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">複合彈簧系統與雙質點約化質量振動</text>' +
                      '<text x="127" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">兩側夾持＝並聯：keff = k₁+k₂</text>' +
                      '<text x="353" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">串聯：keff = k₁k₂/(k₁+k₂)</text>' +
                      '<text x="136" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">m₁</text>' +
                      '<text x="340" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">m₂</text>' +
                      '<text x="242" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">質心不動點</text>' +
                      '<text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">雙質點週期 T = 2π√(μ/k)，μ = m₁m₂/(m₁+m₂)</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "假想力只在非慣性系中為了套用 F = ma 而引入，因此沒有反作用力；物體夾在兩根彈簧中間等同並聯！"
              }
            },
            confusions: [
              {
                title: "向心力 vs 離心力（慣性系與非慣性系）",
                compareTable: {
                  headers: ["比較項目", "向心力 Fc", "離心力（假想力）"],
                  rows: [
                    ["觀察參考系", "慣性參考系（地面觀察者）", "旋轉非慣性系（隨物體轉動者）"],
                    ["力的本質", "真實力（重力、張力、摩擦力等）的合力分量", "因參考系有向心加速度而引入的假想力"],
                    ["是否存在反作用力", "每個組成真實力皆有反作用力", "無施力者，故無反作用力"],
                    ["作圖禁忌", "畫自由體圖不可把向心力與真實力重複畫出", "僅於旋轉系平衡分析時單獨引入"]
                  ]
                },
                trapAlert:
                  "解題大忌：在地面慣性系畫自由體圖時，同時畫出繩張力又額外多畫一個「向心力」或「離心力」，會導致方程多算一項！"
              },
              {
                title: "水平與鉛直彈簧簡諧運動之差異",
                compareTable: {
                  headers: ["比較項目", "水平光滑彈簧振子", "鉛直懸掛彈簧振子"],
                  rows: [
                    ["平衡點位置", "彈簧原長處（x = 0）", "靜伸長量 ΔL = mg/k 處"],
                    ["振動週期 T", "2π√(m/k)", "2π√(m/k)（完全相同！）"],
                    ["最高／最低點合力", "兩端點皆為 kA", "兩端點淨回復力仍皆為 kA"],
                    ["重力影響", "被正向力抵銷", "僅平移平衡點，不影響週期與回復力係數"]
                  ]
                },
                trapAlert:
                  "將彈簧帶到月球表面懸掛同一質量 m，靜伸長量變小為 1/6，但簡諧振動週期 T = 2π√(m/k) 完全不變！"
              }
            ],
            questions: [
              {
                id: "phys-p2-1-u2-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "連接體基礎",
                stem: "光滑水平面上置有緊靠的甲（2 kg）與乙（3 kg）兩木塊，今以 20 N 的水平力向右推甲木塊，則甲對乙的正向接觸力大小為多少牛頓？",
                options: [
                  { label: "A", text: "12 N" },
                  { label: "B", text: "8 N" },
                  { label: "C", text: "20 N" },
                  { label: "D", text: "10 N" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "整體法：系統總質量 M = 2 + 3 = 5 kg，加速度 a = 20 / 5 = 4 m/s²。",
                    "隔離乙木塊：乙水平方向僅受甲推力 N，故 N = m乙 · a = 3 × 4 = 12 N。"
                  ],
                  conceptBasis: "整體法求加速度，隔離後方物體直接得接觸力。",
                  optionAnalysis: {
                    A: "正確，N = 3 × 4 = 12 N。",
                    B: "誤以甲的質量 2 kg 乘以加速度 4 m/s²。",
                    C: "誤以為推力無損直接傳遞給乙。",
                    D: "誤將外力 20 N 平均分給兩木塊。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "電梯視重",
                stem: "質量 60 kg 的學生站在電梯內的體重計上（取 g = 10 m/s²）。若電梯正以 2 m/s² 的加速度向上減速，此時體重計的讀數應為多少牛頓？",
                options: [
                  { label: "A", text: "720 N" },
                  { label: "B", text: "480 N" },
                  { label: "C", text: "600 N" },
                  { label: "D", text: "120 N" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "「向上減速」代表速度向上、加速度方向向下（ay = −2 m/s²）。",
                    "由 N − mg = m ay 得 N = m(g − 2) = 60 × (10 − 2) = 480 N。"
                  ],
                  conceptBasis: "視重 N = m(g + ay)，向上減速屬於失重狀態。",
                  optionAnalysis: {
                    A: "誤以為「向上運動」就是超重，算出 60 × (10 + 2)。",
                    B: "正確，向上減速即加速度向下，N = 480 N。",
                    C: "此為靜止或等速運動時的視重。",
                    D: "僅算出合力 ma = 120 N，忘記與重力 mg 合併。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "滑輪連接體",
                stem: "一無摩擦輕滑輪兩側以細繩懸掛 m1 = 2 kg 與 m2 = 6 kg 兩物體，由靜止釋放（取 g = 10 m/s²）。運動過程中細繩的張力 T 為多少牛頓？",
                options: [
                  { label: "A", text: "40 N" },
                  { label: "B", text: "20 N" },
                  { label: "C", text: "30 N" },
                  { label: "D", text: "60 N" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "整體加速度 a = (m2 − m1)g / (m1 + m2) = (6 − 2)×10 / 8 = 5 m/s²。",
                    "隔離 m1（向上加速）：T − m1g = m1a → T = 2×(10 + 5) = 30 N。",
                    "驗算隔離 m2：m2g − T = 60 − 30 = 30 = 6×5，符合。"
                  ],
                  conceptBasis: "阿特伍德機公式：T = 2m1m2g / (m1 + m2)。",
                  optionAnalysis: {
                    A: "誤以算術平均 (20 + 60)/2 = 40 N 估算張力。",
                    B: "此為靜止平衡時懸掛 2 kg 所需張力。",
                    C: "正確，T = 2×2×6×10 / 8 = 30 N。",
                    D: "誤將較重物體的重量當成繩張力。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "圓錐擺",
                stem: "兩圓錐擺 A 與 B 的擺長分別為 L 與 2L，若兩者在相同水平面內旋轉（即懸掛點至各自旋轉平面的鉛直高度 h 相同），則兩者的旋轉週期比 TA : TB 為何？",
                options: [
                  { label: "A", text: "1 : 2" },
                  { label: "B", text: "1 : √2" },
                  { label: "C", text: "√2 : 1" },
                  { label: "D", text: "1 : 1" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "圓錐擺週期公式為 T = 2π√(L cosθ / g) = 2π√(h / g)。",
                    "因兩擺的鉛直懸高 h 相同且在同一重力場 g 中，故 TA = TB，比值為 1 : 1。"
                  ],
                  conceptBasis: "圓錐擺週期僅取決於懸點到圓周平面的鉛直高度 h，與擺長及質量無關。",
                  optionAnalysis: {
                    A: "誤以為週期與擺長 L 成正比。",
                    B: "誤將單擺週期公式 2π√(L/g) 直接套用於大角度圓錐擺。",
                    C: "將擺長開根號比例倒置。",
                    D: "正確，只要鉛直懸高 h 相同，旋轉週期必相等。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "簡諧運動",
                stem: "一質量 0.5 kg 的木塊連接於 k = 50 N/m 的輕彈簧上，在光滑水平面作振幅 A = 0.2 m 的簡諧運動。木塊通過平衡點時的速率 vmax 與在端點時的最大加速度量值 amax 各為何？",
                options: [
                  { label: "A", text: "vmax = 2.0 m/s，amax = 20 m/s²" },
                  { label: "B", text: "vmax = 4.0 m/s，amax = 20 m/s²" },
                  { label: "C", text: "vmax = 2.0 m/s，amax = 10 m/s²" },
                  { label: "D", text: "vmax = 1.0 m/s，amax = 10 m/s²" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "角頻率 ω = √(k / m) = √(50 / 0.5) = √100 = 10 rad/s。",
                    "最大速率 vmax = ωA = 10 × 0.2 = 2.0 m/s。",
                    "最大加速度量值 amax = ω²A = 100 × 0.2 = 20 m/s²（亦可由 kA/m = 50×0.2/0.5 = 20 m/s² 驗算）。"
                  ],
                  conceptBasis: "SHM 關鍵關係：ω = √(k/m)，vmax = ωA，amax = ω²A。",
                  optionAnalysis: {
                    A: "正確，ω = 10 rad/s，故 vmax = 2.0 m/s，amax = 20 m/s²。",
                    B: "誤將總路徑 2A 代入最大速率公式。",
                    C: "計算 amax 時漏乘一次 ω 或誤把質量當 1 kg。",
                    D: "計算角頻率時誤開根號為 5 rad/s。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "斜面連接體",
                stem: "一傾角 30° 的光滑固定斜面上放置質量 4 kg 的木塊，以細繩跨過斜面頂端光滑輕滑輪，另一端鉛直懸掛質量 1 kg 的砝碼（取 g = 10 m/s²）。釋放後系統的加速度大小為何？",
                options: [
                  { label: "A", text: "6.0 m/s²" },
                  { label: "B", text: "2.0 m/s²" },
                  { label: "C", text: "4.0 m/s²" },
                  { label: "D", text: "3.0 m/s²" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "斜面木塊沿斜面向下的重力分量為 m1 g sin30° = 4 × 10 × 0.5 = 20 N。",
                    "鉛直懸掛砝碼的重力為 m2 g = 1 × 10 = 10 N。",
                    "系統淨驅動力 F外 = 20 − 10 = 10 N，總質量 M = 4 + 1 = 5 kg。",
                    "加速度 a = F外 / M = 10 / 5 = 2.0 m/s²。"
                  ],
                  conceptBasis: "斜面連接體整體法：a = (m1 g sinθ − m2 g) / (m1 + m2)。",
                  optionAnalysis: {
                    A: "誤將斜面重力分量當成完整 40 N，算出 (40−10)/5 = 6.0 m/s²。",
                    B: "正確，(20 − 10) / 5 = 2.0 m/s²。",
                    C: "計算時漏扣掉懸掛砝碼的重力 10 N。",
                    D: "誤將總質量取為 4 kg 或 sin30° 代錯。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 非慣性系假想力",
                stem: "[超綱延伸] 一光滑斜面體傾角為 37°（tan37° = 3/4），其上置有一小木塊。若欲使小木塊相對於斜面保持靜止不滑動，則必須使整個斜面體沿水平方向（朝斜面較高一側）以多大加速度 a0 運動？（取 g = 10 m/s²）",
                options: [
                  { label: "A", text: "6.0 m/s²" },
                  { label: "B", text: "8.0 m/s²" },
                  { label: "C", text: "7.5 m/s²" },
                  { label: "D", text: "13.3 m/s²" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "在隨斜面體加速的非慣性系中，木塊受重力 mg 向下、正向力 N 垂直斜面、假想力 ma0 水平反向（指向斜面內側）。",
                    "沿斜面方向力平衡：ma0 cos37° = mg sin37°。",
                    "解得 a0 = g tan37° = 10 × (3/4) = 7.5 m/s²。"
                  ],
                  conceptBasis: "非慣性系平衡條件：a0 = g tanθ。",
                  optionAnalysis: {
                    A: "誤以 g sin37° = 6.0 m/s² 計算，忽略假想力沿斜面分量的 cos37°。",
                    B: "誤以 g cos37° = 8.0 m/s² 計算。",
                    C: "正確，a0 = g tan37° = 7.5 m/s²。",
                    D: "將 tan37° 誤倒置為 cot37° = 4/3。"
                  }
                }
              },
              {
                id: "phys-p2-1-u2-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 雙質點約化質量",
                stem: "[超綱延伸] 光滑水平面上，兩木塊質量分別為 m 與 3m，中間以彈力常數為 k 的輕彈簧相連。將兩木塊拉開少許後由靜止同時釋放，此雙質點系統自由振動的週期 T 為何？",
                options: [
                  { label: "A", text: "2π√(4m / k)" },
                  { label: "B", text: "2π√(3m / k)" },
                  { label: "C", text: "2π√(4m / 3k)" },
                  { label: "D", text: "2π√(3m / 4k)" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "系統不受水平外力，質心保持靜止，兩質點相對於質心作簡諧振動。",
                    "約化質量 μ = (m · 3m) / (m + 3m) = 3m / 4。",
                    "代入週期公式 T = 2π√(μ / k) = 2π√(3m / 4k)。"
                  ],
                  conceptBasis: "自由雙質點彈簧振子以約化質量 μ = m1m2/(m1+m2) 取代單一質量。",
                  optionAnalysis: {
                    A: "誤將兩物體總質量 4m 直接代入單質點週期公式。",
                    B: "誤以為僅由較重質塊 3m 決定週期。",
                    C: "誤將約化質量的分子分母倒置。",
                    D: "正確，約化質量 μ = 3m/4，故 T = 2π√(3m/4k)。"
                  }
                }
              }
            ]
          },
          /* ================================================================
             Unit 3: p2-1-u3 (Ch3) 靜力平衡、力矩與轉動基礎
             ================================================================ */
          {
            id: "p2-1-u3",
            gradeId: "p2",
            gradeLabel: "高二",
            semesterId: "p2-1",
            semesterLabel: "二上",
            bookLabel: "選修物理I",
            track: "選修I",
            code: "Ch3",
            title: "靜力平衡、力矩與轉動基礎",
            subtitle: "力矩與力臂、重心與質心、剛體靜力平衡，以及轉動慣量與角動量延伸",
            examTags: ["力矩平衡", "斜靠長梯", "質心計算", "轉動慣量與角動量"],
            summary:
              "從質點平衡邁向具尺寸的剛體力學：建立力矩 τ = r × F 與支點任選策略，求解懸桿與靠牆長梯靜力平衡，並延伸至剛體轉動慣量、轉動牛頓第二定律與角動量守恆。",
            lessons: {
              basic: {
                focus: "理解力矩與有效力臂定義、剛體靜力平衡雙條件，以及質心座標計算。",
                keyPoints: [
                  {
                    heading: "力矩、有效力臂與剛體平衡兩大條件",
                    content:
                      "力矩大小 τ = r F sinθ = r⊥ F（r⊥ 為支點到力作用線的垂直距離，即力臂）。剛體欲維持靜力平衡（既不平移也不轉動），必須同時滿足「合力為零 ΣF = 0」與「對任意參考點的合力矩為零 Στ = 0」。解題時優先將支點選在未知力最多的鉸鏈或接觸點，可一次消去未知力。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mover><mi>&#x3C4;</mi><mo>&#x2192;</mo></mover><mo>=</mo><mover><mi>r</mi><mo>&#x2192;</mo></mover><mo>&#xD7;</mo><mover><mi>F</mi><mo>&#x2192;</mo></mover><mo>,</mo><mspace width="0.8em"/><mo>&#x2211;</mo><mover><mi>F</mi><mo>&#x2192;</mo></mover><mo>=</mo><mn>0</mn><mspace width="0.5em"/><mtext>且</mtext><mspace width="0.5em"/><mo>&#x2211;</mo><mover><mi>&#x3C4;</mi><mo>&#x2192;</mo></mover><mo>=</mo><mn>0</mn></math>',
                    svgCaption: "力臂 r⊥ 幾何作圖與支點任選消去未知力策略",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u3-arr1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-1-u3-arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="68" y1="168" x2="296" y2="168" stroke="#334155" stroke-width="6" stroke-linecap="round"/>' +
                      '<circle cx="68" cy="168" r="7" fill="#0f172a"/>' +
                      '<line x1="252" y1="168" x2="318" y2="74" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-p2-1-u3-arr1)"/>' +
                      '<line x1="252" y1="168" x2="210" y2="228" stroke="#fca5a5" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<line x1="68" y1="168" x2="228" y2="202" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>' +
                      '<line x1="252" y1="168" x2="252" y2="96" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<rect x="336" y="48" width="124" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">力矩計算兩法：τ = r⊥ · F = r · F⊥</text>' +
                      '<text x="54" y="152" font-size="11.5" font-weight="700" fill="#0f172a">支點 O</text>' +
                      '<text x="156" y="158" text-anchor="middle" font-size="11" fill="#334155">位置向量 r</text>' +
                      '<text x="304" y="70" font-size="12" font-weight="700" fill="#b91c1c">F</text>' +
                      '<text x="272" y="132" font-size="11" font-weight="700" fill="#15803d">F⊥ = Fsinθ</text>' +
                      '<text x="148" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">力臂 r⊥ = rsinθ</text>' +
                      '<text x="398" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">解題心法</text>' +
                      '<text x="398" y="106" text-anchor="middle" font-size="10.5" fill="#334155">1. ΣFx = 0</text>' +
                      '<text x="398" y="132" text-anchor="middle" font-size="10.5" fill="#334155">2. ΣFy = 0</text>' +
                      '<text x="398" y="158" text-anchor="middle" font-size="10.5" fill="#334155">3. ΣτO = 0</text>' +
                      '<text x="398" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">支點選未知力處</text>' +
                      '<text x="398" y="210" text-anchor="middle" font-size="10.5" fill="#64748b">可消去該力力矩</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "質心（CM）與重心（CG）的意義與座標公式",
                    content:
                      "質心是系統質量的加權平均位置：xcm = Σ(mi xi) / Σmi；重心是重力合力的等效作用點。在均勻重力場中，質心與重心完全重合。對稱且密度均勻的物體，質心必位於幾何中心；缺口（挖空）物體可用「補齊再減去負質量」法快速求新質心。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mover><mi>r</mi><mo>&#x2192;</mo></mover><mtext>cm</mtext></msub><mo>=</mo><mfrac><mrow><mo>&#x2211;</mo><msub><mi>m</mi><mi>i</mi></msub><msub><mover><mi>r</mi><mo>&#x2192;</mo></mover><mi>i</mi></msub></mrow><mrow><mo>&#x2211;</mo><msub><mi>m</mi><mi>i</mi></msub></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><msub><mi>d</mi><mn>1</mn></msub><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>d</mi><mn>2</mn></msub><mo>)</mo></math>',
                    svgCaption: "雙質點質心反比分配與挖空圓盤負質量法示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="20" y="44" width="214" height="192" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="56" y1="132" x2="196" y2="132" stroke="#334155" stroke-width="3"/>' +
                      '<circle cx="56" cy="132" r="16" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>' +
                      '<circle cx="196" cy="132" r="10" fill="#fecaca" stroke="#b91c1c" stroke-width="1.8"/>' +
                      '<polygon points="103,140 95,156 111,156" fill="#16a34a"/>' +
                      '<rect x="246" y="44" width="214" height="192" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="353" cy="138" r="52" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>' +
                      '<circle cx="379" cy="138" r="26" fill="#f8fafc" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>' +
                      '<circle cx="353" cy="138" r="3" fill="#475569"/>' +
                      '<circle cx="344" cy="138" r="4.5" fill="#16a34a"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">質心位置：靠近質量較大者，挖空則遠離缺口</text>' +
                      '<text x="127" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">雙質點反比律</text>' +
                      '<text x="56" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">2m</text>' +
                      '<text x="196" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">m</text>' +
                      '<text x="103" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">CM</text>' +
                      '<text x="127" y="216" text-anchor="middle" font-size="11" fill="#475569">d₁ : d₂ = m₂ : m₁ = 1 : 2</text>' +
                      '<text x="353" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">挖空圓盤（負質量法）</text>' +
                      '<text x="379" y="142" text-anchor="middle" font-size="10" fill="#b91c1c">挖空 −M/4</text>' +
                      '<text x="334" y="124" text-anchor="end" font-size="10.5" font-weight="700" fill="#15803d">新CM</text>' +
                      '<text x="353" y="216" text-anchor="middle" font-size="11" fill="#475569">新質心向左偏移 R/6</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "力矩為零不代表合力為零（例如力偶合力為 0 但合力矩不為 0）；質心不一定在物體實體內部（如圓環質心在圓心空處）。"
              },
              standard: {
                focus: "熟練斜靠長梯與懸臂樑靜力平衡分析，以及三力平衡必共點之幾何判別。",
                keyPoints: [
                  {
                    heading: "剛體靜力平衡經典：斜靠光滑牆面之長梯",
                    content:
                      "長 L、重 W 的均勻長梯斜靠於光滑鉛直牆面與粗糙水平地面間（傾角 θ）。牆面僅提供水平正向力 Nw；地面提供鉛直正向力 Ng = W 與水平靜摩擦力 fs = Nw。以梯底為支點列力矩平衡：Nw (L sinθ) = W (L/2 cosθ)，立即解得 fs = Nw = W / (2 tanθ)。不滑動條件為 fs ≤ μs W，即 tanθ ≥ 1 / (2μs)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>f</mi><mi>s</mi></msub><mo>=</mo><msub><mi>N</mi><mi>w</mi></msub><mo>=</mo><mfrac><mi>W</mi><mrow><mn>2</mn><mi>tan</mi><mi>&#x3B8;</mi></mrow></mfrac><mo>&#x2264;</mo><msub><mi>&#x3BC;</mi><mi>s</mi></msub><mi>W</mi><mo>&#x21D2;</mo><mi>tan</mi><mi>&#x3B8;</mi><mo>&#x2265;</mo><mfrac><mn>1</mn><mrow><mn>2</mn><msub><mi>&#x3BC;</mi><mi>s</mi></msub></mrow></mfrac></math>',
                    svgCaption: "斜靠光滑牆面長梯的完整受力圖與支點力矩分析",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u3-arr3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker>' +
                      '<marker id="phys-p2-1-u3-arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-1-u3-arr5" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#16a34a"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="76" y1="42" x2="76" y2="218" stroke="#334155" stroke-width="3"/>' +
                      '<line x1="76" y1="218" x2="278" y2="218" stroke="#334155" stroke-width="3"/>' +
                      '<line x1="76" y1="68" x2="212" y2="218" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>' +
                      '<line x1="76" y1="68" x2="136" y2="68" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u3-arr3)"/>' +
                      '<line x1="144" y1="143" x2="144" y2="206" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-1-u3-arr4)"/>' +
                      '<line x1="212" y1="218" x2="212" y2="156" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-1-u3-arr3)"/>' +
                      '<line x1="212" y1="218" x2="152" y2="218" stroke="#16a34a" stroke-width="2.4" marker-end="url(#phys-p2-1-u3-arr5)"/>' +
                      '<rect x="284" y="48" width="176" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">斜靠長梯靜力平衡（取梯底為支點）</text>' +
                      '<text x="144" y="64" font-size="11.5" font-weight="700" fill="#1d4ed8">Nw（光滑牆）</text>' +
                      '<text x="132" y="190" text-anchor="end" font-size="11.5" font-weight="700" fill="#b91c1c">W</text>' +
                      '<text x="224" y="168" font-size="11.5" font-weight="700" fill="#1d4ed8">Ng</text>' +
                      '<text x="178" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">fs</text>' +
                      '<text x="192" y="208" font-size="11" fill="#334155">θ</text>' +
                      '<text x="372" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">三條平衡方程</text>' +
                      '<text x="372" y="106" text-anchor="middle" font-size="11" fill="#334155">水平：fs = Nw</text>' +
                      '<text x="372" y="132" text-anchor="middle" font-size="11" fill="#334155">鉛直：Ng = W</text>' +
                      '<text x="372" y="162" text-anchor="middle" font-size="11" fill="#1d4ed8">力矩：Nw·Lsinθ = W·½Lcosθ</text>' +
                      '<text x="372" y="194" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">人越往高處爬，fs 越大</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "三力共點定理與物體傾倒／滑動臨界判別",
                    content:
                      "剛體僅受三個非平行共面力而達靜力平衡時，此三力的作用線必交於同一點（否則對其中兩力交點而言，第三力將產生淨力矩）。此外，斜面上的高大木塊隨傾角增大時，重力作用線超出底面支撐邊緣會先「傾倒」（tanθ > b/h），而靜摩擦不足會先「滑動」（tanθ > μs）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>先滑動：</mtext><msub><mi>&#x3BC;</mi><mi>s</mi></msub><mo>&lt;</mo><mfrac><mi>b</mi><mi>h</mi></mfrac><mo>,</mo><mspace width="0.8em"/><mtext>先傾倒：</mtext><msub><mi>&#x3BC;</mi><mi>s</mi></msub><mo>&gt;</mo><mfrac><mi>b</mi><mi>h</mi></mfrac></math>',
                    svgCaption: "斜面物體傾倒臨界（重心垂線過底角）與滑動條件比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-1-u3-arr6" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<polygon points="38,220 262,220 262,118" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>' +
                      '<g transform="translate(154,167) rotate(-24.5)">' +
                      '<rect x="-22" y="-58" width="44" height="58" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>' +
                      '<circle cx="0" cy="-29" r="3.5" fill="#dc2626"/>' +
                      '</g>' +
                      '<line x1="142" y1="140" x2="142" y2="212" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#phys-p2-1-u3-arr6)"/>' +
                      '<rect x="282" y="54" width="176" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">斜面木塊：先滑動還是先傾倒？</text>' +
                      '<text x="118" y="138" font-size="11" font-weight="700" fill="#b91c1c">CG</text>' +
                      '<text x="156" y="198" font-size="10.5" fill="#b91c1c">垂線過底角</text>' +
                      '<text x="86" y="212" font-size="11" fill="#334155">θ</text>' +
                      '<text x="370" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">寬 b、高 h 之均勻塊</text>' +
                      '<text x="370" y="114" text-anchor="middle" font-size="11" fill="#1d4ed8">滑動臨界：tanθ = μs</text>' +
                      '<text x="370" y="144" text-anchor="middle" font-size="11" fill="#b91c1c">傾倒臨界：tanθ = b / h</text>' +
                      '<text x="370" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">比較 μs 與 b/h 大小</text>' +
                      '<text x="370" y="202" text-anchor="middle" font-size="10.5" fill="#475569">較小者率先發生！</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "當人沿靠牆長梯往上爬，重力的力臂變大，牆面正向力與地面靜摩擦力同步增大，因此越靠近梯頂越容易滑倒。"
              },
              advanced: {
                focus: "建立剛體轉動慣量、平行軸定理、轉動牛頓第二定律與角動量守恆的解題框架。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 轉動慣量、平行軸定理與轉動牛頓第二定律",
                    isExtended: true,
                    content:
                      "轉動慣量 I = Σ(mi ri²) 描述剛體抵抗角加速度改變的慣性，與質量分布距轉軸平方成正比（實心圓盤 I = ½MR²、圓環 I = MR²、細桿過中心 I = 1/12 ML²）。轉軸平移距離 d 時由平行軸定理得 I = Icm + Md²。剛體受淨力矩時遵守 τ = Iα，無滑動滾動時同時滿足 a = αR 與滾動動能 K = ½mv² + ½Iω²。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>I</mi><mo>=</mo><msub><mi>I</mi><mtext>cm</mtext></msub><mo>+</mo><mi>M</mi><msup><mi>d</mi><mn>2</mn></msup><mo>,</mo><mspace width="0.8em"/><mo>&#x2211;</mo><mi>&#x3C4;</mi><mo>=</mo><mi>I</mi><mi>&#x3B1;</mi><mo>,</mo><mspace width="0.8em"/><mi>K</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>M</mi><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>I</mi><msup><mi>&#x3C9;</mi><mn>2</mn></msup></math>',
                    svgCaption: "常見均勻剛體轉動慣量與斜面純滾動加速度比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="20" y="46" width="138" height="190" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<circle cx="89" cy="112" r="32" fill="none" stroke="#1d4ed8" stroke-width="7"/>' +
                      '<circle cx="89" cy="112" r="3" fill="#0f172a"/>' +
                      '<rect x="171" y="46" width="138" height="190" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>' +
                      '<circle cx="240" cy="112" r="32" fill="#86efac" stroke="#15803d" stroke-width="2"/>' +
                      '<circle cx="240" cy="112" r="3" fill="#0f172a"/>' +
                      '<rect x="322" y="46" width="138" height="190" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>' +
                      '<circle cx="391" cy="112" r="32" fill="#fde68a" stroke="#b45309" stroke-width="2"/>' +
                      '<ellipse cx="391" cy="112" rx="32" ry="10" fill="none" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3,2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">斜面純滾動競速：I 越小越快到達底端</text>' +
                      '<text x="89" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">薄圓環</text>' +
                      '<text x="89" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">I = MR²</text>' +
                      '<text x="89" y="196" text-anchor="middle" font-size="10.5" fill="#1e40af">a = ½ g sinθ</text>' +
                      '<text x="89" y="220" text-anchor="middle" font-size="10.5" fill="#475569">最慢到達</text>' +
                      '<text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">實心圓柱/盤</text>' +
                      '<text x="240" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">I = ½ MR²</text>' +
                      '<text x="240" y="196" text-anchor="middle" font-size="10.5" fill="#166534">a = ⅔ g sinθ</text>' +
                      '<text x="240" y="220" text-anchor="middle" font-size="10.5" fill="#475569">居中到達</text>' +
                      '<text x="391" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">實心球</text>' +
                      '<text x="391" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">I = ⅖ MR²</text>' +
                      '<text x="391" y="196" text-anchor="middle" font-size="10.5" fill="#92400e">a = 5/7 g sinθ</text>' +
                      '<text x="391" y="220" text-anchor="middle" font-size="10.5" fill="#475569">最快到達</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 角動量與角動量守恆定律",
                    isExtended: true,
                    content:
                      "質點角動量 L = r × p，定軸轉動剛體角動量 L = Iω。由 τ外 = dL/dt 可知：當系統所受合外力矩為零時，總角動量守恆（I1ω1 = I2ω2）。花式滑冰選手收臂時 I 減小，角速度 ω 成反比增加，此時轉動動能 K = L²/(2I) 反而增加（來自選手收臂作正功）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mover><mi>L</mi><mo>&#x2192;</mo></mover><mo>=</mo><mover><mi>r</mi><mo>&#x2192;</mo></mover><mo>&#xD7;</mo><mover><mi>p</mi><mo>&#x2192;</mo></mover><mo>=</mo><mi>I</mi><mover><mi>&#x3C9;</mi><mo>&#x2192;</mo></mover><mo>,</mo><mspace width="0.8em"/><mo>&#x2211;</mo><msub><mi>&#x3C4;</mi><mtext>外</mtext></msub><mo>=</mo><mn>0</mn><mo>&#x21D2;</mo><msub><mi>I</mi><mn>1</mn></msub><msub><mi>&#x3C9;</mi><mn>1</mn></msub><mo>=</mo><msub><mi>I</mi><mn>2</mn></msub><msub><mi>&#x3C9;</mi><mn>2</mn></msub></math>',
                    svgCaption: "角動量守恆：轉動慣量縮小導致角速度與轉動動能同步增加",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="24" y="48" width="190" height="186" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<line x1="119" y1="74" x2="119" y2="196" stroke="#475569" stroke-width="2" stroke-dasharray="4,3"/>' +
                      '<line x1="56" y1="126" x2="182" y2="126" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round"/>' +
                      '<circle cx="56" cy="126" r="10" fill="#2563eb"/><circle cx="182" cy="126" r="10" fill="#2563eb"/>' +
                      '<rect x="266" y="48" width="190" height="186" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>' +
                      '<line x1="361" y1="74" x2="361" y2="196" stroke="#475569" stroke-width="2" stroke-dasharray="4,3"/>' +
                      '<line x1="325" y1="126" x2="397" y2="126" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>' +
                      '<circle cx="325" cy="126" r="10" fill="#dc2626"/><circle cx="397" cy="126" r="10" fill="#dc2626"/>' +
                      '<text x="240" y="138" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">→</text>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">合外力矩為零：I₁ω₁ = I₂ω₂（但動能未必守恆）</text>' +
                      '<text x="119" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">展開雙臂（I 大）</text>' +
                      '<text x="119" y="176" text-anchor="middle" font-size="11" fill="#1e3a8a">轉速 ω₁ 較慢</text>' +
                      '<text x="119" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">K₁ = L² / (2I₁)</text>' +
                      '<text x="361" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">收回雙臂（I 小）</text>' +
                      '<text x="361" y="176" text-anchor="middle" font-size="11" fill="#7f1d1d">轉速 ω₂ 暴增</text>' +
                      '<text x="361" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">K₂ = L² / (2I₂) &gt; K₁</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "角動量守恆（Στ外 = 0）與動能守恆是兩回事：收臂加速時內力作正功，動能增加；兩轉盤軸向貼合時摩擦作負功，動能減少。"
              }
            },
            confusions: [
              {
                title: "質心（CM）vs 重心（CG）",
                compareTable: {
                  headers: ["比較項目", "質心 (Center of Mass)", "重心 (Center of Gravity)"],
                  rows: [
                    ["物理定義", "系統質量的加權幾何平均位置", "各質點所受重力的合力等效作用點"],
                    ["均勻重力場", "與重心完全重合", "與質心完全重合"],
                    ["非均勻重力場（如超高大樓）", "僅由質量分布決定", "略低於質心（因較低處重力場較強）"],
                    ["無重力太空環境", "依然存在且明確定義", "無意義（無重力作用）"]
                  ]
                },
                trapAlert:
                  "超高摩天大樓在地球重力場中（隨高度 g 略微遞減），其重心位置比質心稍微偏低一點點！"
              },
              {
                title: "純滑動 vs 純滾動（斜面上之競速）",
                compareTable: {
                  headers: ["比較項目", "光滑斜面純滑動", "粗糙斜面純滾動"],
                  rows: [
                    ["動能分配", "重力位能 100% 轉為平移動能", "重力位能分攤給平移動能與轉動動能"],
                    ["靜摩擦力作功", "無摩擦力", "接觸點瞬時靜止，靜摩擦力作功為 0！"],
                    ["質心加速度 a", "g sinθ（最快）", "g sinθ / (1 + I / MR²)（較小）"]
                  ]
                },
                trapAlert:
                  "純滾動需要靜摩擦力提供轉動力矩，但因為接觸點相對於斜面瞬時靜止，靜摩擦力完全不消耗力學能！"
              }
            ],
            questions: [
              {
                id: "phys-p2-1-u3-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "力矩基礎",
                stem: "一根長 2.0 m 的輕桿一端固定於轉軸 O，另一端受到大小 10 N、與桿身夾 30° 角的拉力作用。此力對轉軸 O 所產生的力矩量值為多少 N·m？",
                options: [
                  { label: "A", text: "10 N·m" },
                  { label: "B", text: "17.3 N·m" },
                  { label: "C", text: "20 N·m" },
                  { label: "D", text: "5.0 N·m" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "力矩公式 τ = r F sinθ。",
                    "代入 r = 2.0 m、F = 10 N、θ = 30°（sin30° = 0.5）。",
                    "τ = 2.0 × 10 × 0.5 = 10 N·m。"
                  ],
                  conceptBasis: "力矩量值 τ = r F sinθ。",
                  optionAnalysis: {
                    A: "正確，2.0 × 10 × sin30° = 10 N·m。",
                    B: "誤將 sin30° 錯代成 cos30° = 0.866。",
                    C: "漏乘 sin30°，直接將 r 與 F 相乘。",
                    D: "誤將桿長取半或重複乘以 0.5。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "質心計算",
                stem: "在 x 軸上，質量 2 kg 的質點位於 x = 0 m，質量 6 kg 的質點位於 x = 4 m。此雙質點系統的質心座標 xcm 為何？",
                options: [
                  { label: "A", text: "1.0 m" },
                  { label: "B", text: "3.0 m" },
                  { label: "C", text: "2.0 m" },
                  { label: "D", text: "2.5 m" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "依質心公式 xcm = (m1 x1 + m2 x2) / (m1 + m2)。",
                    "代入得 xcm = (2 × 0 + 6 × 4) / (2 + 6) = 24 / 8 = 3.0 m。"
                  ],
                  conceptBasis: "質心座標為質量的加權平均，必偏向質量較大者。",
                  optionAnalysis: {
                    A: "將距離與質量的反比方向弄反，偏向了較輕的 2 kg 質點。",
                    B: "正確，24 / 8 = 3.0 m。",
                    C: "誤取兩座標的幾何中點，忽略質量差異。",
                    D: "加權計算失誤。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "斜靠長梯",
                stem: "一均勻長梯重 200 N，斜靠於光滑鉛直牆面與粗糙水平地面間，與地面夾角為 45° 並保持靜止。此時水平地面施於梯底的靜摩擦力大小為何？",
                options: [
                  { label: "A", text: "200 N" },
                  { label: "B", text: "141 N" },
                  { label: "C", text: "100 N" },
                  { label: "D", text: "50 N" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "設梯長 L，以梯底接觸點為支點列力矩平衡：Nw · L sin45° = W · (L/2) cos45°。",
                    "因 sin45° = cos45°，消去後得 Nw = W / 2 = 200 / 2 = 100 N。",
                    "水平方向力平衡：fs = Nw = 100 N。"
                  ],
                  conceptBasis: "斜靠光滑牆長梯平衡公式：fs = Nw = W / (2 tanθ)。",
                  optionAnalysis: {
                    A: "誤以為靜摩擦力等於梯重 W。",
                    B: "誤乘以 √2/2 = 0.707。",
                    C: "正確，W / (2 tan45°) = 100 N。",
                    D: "重複除以 2 導致結果減半。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "挖空質心",
                stem: "一塊半徑為 R、密度均勻的圓形薄板，若從中挖去一個直徑為 R（半徑 R/2）且與大圓內切的小圓盤，則剩餘部分的新質心距離原大圓圓心多遠？",
                options: [
                  { label: "A", text: "R / 2" },
                  { label: "B", text: "R / 4" },
                  { label: "C", text: "R / 8" },
                  { label: "D", text: "R / 6" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "設大圓圓心為原點，挖去的小圓盤圓心在 x = +R/2。",
                    "面積與半徑平方成正比，故小圓質量為 m小 = (1/2)² M = M/4，剩餘質量為 3M/4。",
                    "負質量法：xcm = [M(0) − (M/4)(R/2)] / (M − M/4) = (−MR/8) / (3M/4) = −R/6。",
                    "故新質心遠離缺口，距離原圓心 R/6。"
                  ],
                  conceptBasis: "挖空體質心採負質量法：xcm = (M x大 − m x小) / (M − m)。",
                  optionAnalysis: {
                    A: "誤把被挖小圓的圓心位置當成新質心位置。",
                    B: "誤將面積比取為半徑比 1/2 而非平方比 1/4。",
                    C: "分母誤用總質量 M 而未扣除挖去質量 M/4。",
                    D: "正確，距離原圓心 R/6。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "懸臂樑靜力平衡",
                stem: "一根長 4 m、重量不計的水平輕桿，左端以鉸鏈固定在牆上，右端懸掛重 60 N 的物體，並由一根與輕桿夾 30° 角的細繩自右端斜拉至牆上高處維持水平平衡。此細繩的張力 T 為多少牛頓？",
                options: [
                  { label: "A", text: "120 N" },
                  { label: "B", text: "60 N" },
                  { label: "C", text: "104 N" },
                  { label: "D", text: "30 N" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "取左端鉸鏈為支點，消去鉸鏈未知反作用力。",
                    "順時針重力矩 = 60 × 4 = 240 N·m；逆時針繩張力矩 = (T sin30°) × 4。",
                    "力矩平衡：T × 0.5 × 4 = 240 → T = 120 N。"
                  ],
                  conceptBasis: "對鉸鏈取力矩平衡，T sinθ 承擔末端鉛直負重。",
                  optionAnalysis: {
                    A: "正確，T = 60 / sin30° = 120 N。",
                    B: "忽略細繩傾角，直接令 T = W。",
                    C: "誤以 W / cos30° 估算。",
                    D: "將 sin30° 乘在分子而非分母。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "傾倒與滑動",
                stem: "一個底面寬度 b = 10 cm、高度 h = 20 cm 的均勻長方體木塊置於粗糙斜面上，木塊與斜面間的靜摩擦係數 μs = 0.6。當斜面傾角 θ 從 0° 緩慢增大時，木塊會如何運動？",
                options: [
                  { label: "A", text: "先沿斜面滑動，當 tanθ = 0.6 時發生" },
                  { label: "B", text: "先向前傾倒，當 tanθ = 0.5 時發生" },
                  { label: "C", text: "先向前傾倒，當 tanθ = 0.6 時發生" },
                  { label: "D", text: "滑動與傾倒同時於 tanθ = 0.5 時發生" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "傾倒臨界條件（重心垂線過下底角）：tanθ傾 = b / h = 10 / 20 = 0.5。",
                    "滑動臨界條件：tanθ滑 = μs = 0.6。",
                    "因 0.5 < 0.6，傾角增大時會先達到 tanθ = 0.5，故木塊先向前傾倒。"
                  ],
                  conceptBasis: "比較 b/h 與 μs，數值較小者對應的臨界傾角較小、率先發生。",
                  optionAnalysis: {
                    A: "忽略了傾倒臨界角 tanθ = 0.5 更小。",
                    B: "正確，tanθ = b/h = 0.5 < μs = 0.6，故先傾倒。",
                    C: "將傾倒條件與滑動條件數值張冠李戴。",
                    D: "唯有當 μs 恰好等於 b/h 時才會同時發生。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 轉動慣量與純滾動",
                stem: "[超綱延伸] 一實心均勻圓柱（轉動慣量 I = ½MR²）自傾角 30° 的粗糙斜面頂端由靜止開始無滑動純滾動而下（取 g = 10 m/s²），則圓柱質心的加速度大小為何？",
                options: [
                  { label: "A", text: "5.0 m/s²" },
                  { label: "B", text: "2.5 m/s²" },
                  { label: "C", text: "3.33 m/s²" },
                  { label: "D", text: "3.57 m/s²" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "純滾動質心加速度公式：a = g sinθ / (1 + I / MR²)。",
                    "實心圓柱 I / MR² = 1/2，故 a = (10 × 0.5) / (1 + 0.5) = 5 / 1.5 = 10/3 ≈ 3.33 m/s²。"
                  ],
                  conceptBasis: "純滾動動力學：a = g sinθ / (1 + I/MR²)。",
                  optionAnalysis: {
                    A: "此為無摩擦純滑動時的加速度 g sin30° = 5.0 m/s²。",
                    B: "此為薄圓環（I = MR²）純滾動的加速度 5 / 2 = 2.5 m/s²。",
                    C: "正確，實心圓柱純滾動加速度為 (2/3) g sin30° = 3.33 m/s²。",
                    D: "此為實心球（I = 2/5 MR²）純滾動的加速度 (5/7)×5 ≈ 3.57 m/s²。"
                  }
                }
              },
              {
                id: "phys-p2-1-u3-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 角動量守恆",
                stem: "[超綱延伸] 一旋轉平台（含上方選手）繞無摩擦鉛直軸以角速度 ω0 轉動，初始總轉動慣量為 I0。當選手收回雙臂使總轉動慣量減為 I0 / 2 時，系統的角速度與轉動動能各變為原來的幾倍？",
                options: [
                  { label: "A", text: "角速度 2 倍，轉動動能 1 倍" },
                  { label: "B", text: "角速度 4 倍，轉動動能 2 倍" },
                  { label: "C", text: "角速度 2 倍，轉動動能 4 倍" },
                  { label: "D", text: "角速度 2 倍，轉動動能 2 倍" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "無外力矩，角動量守恆：L = I0 ω0 = (I0 / 2) ω′ → ω′ = 2ω0（變為 2 倍）。",
                    "轉動動能 K = ½ I ω² = L² / (2I)。因 L 不變而 I 減半，故 K′ = 2K0（變為 2 倍）。"
                  ],
                  conceptBasis: "角動量守恆時 K = L²/(2I)，I 減小會使動能增加（內力作正功）。",
                  optionAnalysis: {
                    A: "誤以為沒有外力矩就必然動能守恆，忽略收臂內力作正功。",
                    B: "誤將角速度隨轉動慣量平方反比放大。",
                    C: "只看到 ω 變 2 倍就以為動能變 4 倍，忘記 I 也同步減半。",
                    D: "正確，角速度與轉動動能皆變為原來的 2 倍。"
                  }
                }
              }
            ]
          }
        ]
      },
      {
        semesterId: "p2-2",
        semesterLabel: "二下",
        bookTitle: "選修物理 II：動量、萬有引力與功與能量進階",
        units: [
          /* ================================================================
             Unit 4: p2-2-u1 (Ch4) 動量、衝量與碰撞
             ================================================================ */
          {
            id: "p2-2-u1",
            gradeId: "p2",
            gradeLabel: "高二",
            semesterId: "p2-2",
            semesterLabel: "二下",
            bookLabel: "選修物理II",
            track: "選修II",
            code: "Ch4",
            title: "動量、衝量與碰撞",
            subtitle: "衝量動量定理、動量守恆、質心運動定律與一維／二維碰撞",
            examTags: ["衝量面積", "動量守恆", "彈性碰撞速解", "質心軌跡"],
            summary:
              "透過動量與衝量重新詮釋牛頓第二定律，掌握系統動量守恆與質心運動定理，並深入分析彈性、非彈性與完全非彈性碰撞的動能損耗與二維碰撞幾何特徵。",
            lessons: {
              basic: {
                focus: "理解動量與衝量的向量性、F-t 圖面積意義，以及動量守恆條件。",
                keyPoints: [
                  {
                    heading: "動量、衝量與 F-t 圖面積（衝量動量定理）",
                    content:
                      "物體動量 p = mv 為向量；力在一段時間內的累積效應稱為衝量 J = F均 Δt = ∫F dt，在 F-t 圖中即為曲線下所圍之有號面積。衝量動量定理指出：物體所受合外力衝量必等於其動量變化量 J = Δp = m(vf − vi)。緩衝氣囊與安全帽皆是藉由「延長撞擊時間 Δt」來大幅降低平均衝擊力。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mover><mi>J</mi><mo>&#x2192;</mo></mover><mo>=</mo><msub><mover><mi>F</mi><mo>&#x2192;</mo></mover><mtext>均</mtext></msub><mo>&#x394;</mo><mi>t</mi><mo>=</mo><mo>&#x394;</mo><mover><mi>p</mi><mo>&#x2192;</mo></mover><mo>=</mo><mi>m</mi><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mi>f</mi></msub><mo>&#x2212;</mo><mi>m</mi><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mi>i</mi></msub></math>',
                    svgCaption: "相同動量變化下，硬碰與緩衝墊之 F-t 曲線面積比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="54" y1="214" x2="438" y2="214" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="54" y1="214" x2="54" y2="42" stroke="#334155" stroke-width="1.6"/>' +
                      '<path d="M84,214 Q114,48 144,214 Z" fill="#fecaca" fill-opacity="0.7" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<path d="M184,214 Q296,136 408,214 Z" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">衝量動量定理：相同 Δp（同面積），Δt 越長 F 越小</text>' +
                      '<text x="36" y="54" font-size="11.5" font-weight="700" fill="#334155">F</text>' +
                      '<text x="444" y="218" font-size="11.5" font-weight="700" fill="#334155">t</text>' +
                      '<text x="114" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">硬碰（短 Δt）</text>' +
                      '<text x="114" y="106" text-anchor="middle" font-size="10.5" fill="#991b1b">峰值力極大</text>' +
                      '<text x="296" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">緩衝墊（長 Δt）</text>' +
                      '<text x="296" y="176" text-anchor="middle" font-size="10.5" fill="#1e40af">峰值力大幅降低</text>' +
                      '<text x="240" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">兩曲線下面積相等：J₁ = J₂ = Δp</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "動量守恆定律與系統質心運動",
                    content:
                      "當系統所受合外力為零（或某方向外力分量為零、或碰撞瞬間內力遠大於外力），系統總動量守恆：Σp初 = Σp末，且質心速度 vcm = Σ(mi vi) / Σmi 保持等速度不變。若物體在空中爆炸，所有碎片之質心仍沿原拋物線軌跡落地（直至首片著地受地面外力為止）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mo>&#x2211;</mo><msub><mover><mi>F</mi><mo>&#x2192;</mo></mover><mtext>外</mtext></msub><mo>=</mo><mn>0</mn><mo>&#x21D2;</mo><msub><mi>m</mi><mn>1</mn></msub><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>2</mn></msub><mo>=</mo><msub><mi>m</mi><mn>1</mn></msub><msubsup><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>1</mn><mo>&#x2032;</mo></msubsup><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msubsup><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>2</mn><mo>&#x2032;</mo></msubsup></math>',
                    svgCaption: "斜拋物體於最高點爆炸，碎片質心仍沿原拋物線運動",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="36" y1="216" x2="444" y2="216" stroke="#334155" stroke-width="1.6"/>' +
                      '<path d="M52,216 Q162,14 272,216" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6,4"/>' +
                      '<line x1="162" y1="115" x2="162" y2="216" stroke="#dc2626" stroke-width="2"/>' +
                      '<path d="M162,115 Q272,115 382,216" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<circle cx="162" cy="115" r="7" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>' +
                      '<circle cx="162" cy="216" r="4.5" fill="#dc2626"/>' +
                      '<circle cx="272" cy="216" r="4.5" fill="#16a34a"/>' +
                      '<circle cx="382" cy="216" r="4.5" fill="#2563eb"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">空中爆炸（內力）：質心軌跡不變，落點對稱</text>' +
                      '<text x="162" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">最高點等質量分裂</text>' +
                      '<text x="148" y="176" text-anchor="end" font-size="10.5" fill="#b91c1c">碎片A自由落下</text>' +
                      '<text x="330" y="144" font-size="10.5" fill="#1d4ed8">碎片B以2vx平拋</text>' +
                      '<text x="162" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">R/2</text>' +
                      '<text x="272" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">原落點 R (CM)</text>' +
                      '<text x="382" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">3R/2</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "反彈時速度方向相反，動量變化量 Δp = m(vf − vi) 是兩速率相加而非相減！例如 +v 撞牆變 −v，|Δp| = 2mv。"
              },
              standard: {
                focus: "熟練一維彈性碰撞速解公式（接近速率＝遠離速率）、完全非彈性碰撞能量損失與特例。",
                keyPoints: [
                  {
                    heading: "一維彈性碰撞速解：質心速度法與相對速率定律",
                    content:
                      "一維彈性碰撞同時遵守動量守恆與動能守恆，可推出兩大速解工具：(1) 接近速率等於遠離速率：v1 − v2 = v2′ − v1′；(2) 質心速度對稱法：v1′ = 2vcm − v1、v2′ = 2vcm − v2。特例：等質量彈性碰撞直接「速度互換」；輕球撞靜止極重球則「原速反彈」。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mtext>cm</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msubsup><mi>v</mi><mn>1</mn><mo>&#x2032;</mo></msubsup><mo>=</mo><mn>2</mn><msub><mi>v</mi><mtext>cm</mtext></msub><mo>&#x2212;</mo><msub><mi>v</mi><mn>1</mn></msub><mo>,</mo><mspace width="0.8em"/><msubsup><mi>v</mi><mn>2</mn><mo>&#x2032;</mo></msubsup><mo>=</mo><mn>2</mn><msub><mi>v</mi><mtext>cm</mtext></msub><mo>&#x2212;</mo><msub><mi>v</mi><mn>2</mn></msub></math>',
                    svgCaption: "一維彈性碰撞：利用質心速度 vcm 對稱翻轉求末速",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="48" y1="126" x2="432" y2="126" stroke="#334155" stroke-width="2"/>' +
                      '<circle cx="110" cy="126" r="6" fill="#2563eb"/>' +
                      '<circle cx="240" cy="126" r="7" fill="#dc2626"/>' +
                      '<circle cx="370" cy="126" r="6" fill="#2563eb"/>' +
                      '<path d="M110,116 Q175,64 240,116" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3"/>' +
                      '<path d="M240,116 Q305,64 370,116" fill="none" stroke="#2563eb" stroke-width="2"/>' +
                      '<rect x="46" y="168" width="388" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">一維彈性碰撞速解：初末速度對 vcm 鏡像對稱</text>' +
                      '<text x="110" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">v₁（碰前）</text>' +
                      '<text x="240" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">vcm（不動中點）</text>' +
                      '<text x="370" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">v₁′ = 2vcm − v₁</text>' +
                      '<text x="240" y="72" text-anchor="middle" font-size="11" fill="#1e40af">數線上距離相等：|v₁ − vcm| = |v₁′ − vcm|</text>' +
                      '<text x="240" y="194" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">三大特例口訣：等質互換 ｜ 輕撞重反彈 ｜ 重撞輕變 2v</text>' +
                      '<text x="240" y="218" text-anchor="middle" font-size="10.5" fill="#475569">無論任何質量比，皆無須死背冗長分式，先算 vcm 兩秒出答案</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "完全非彈性碰撞、衝擊擺與最大動能損耗",
                    content:
                      "兩物體碰撞後黏合共速（vf = vcm）稱為完全非彈性碰撞，此時系統動量依然守恆，但動能損失達最大可能值 ΔK = ½ μ (v1 − v2)²（其中約化質量 μ = m1m2/(m1+m2)）。衝擊擺（子彈射入懸掛木塊）須分兩階段求解：碰撞瞬間「動量守恆（動能不守恆）」，擺起階段「力學能守恆」。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mi>f</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mo>&#x394;</mo><msub><mi>K</mi><mtext>損</mtext></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mfrac><mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><msup><mrow><mo>(</mo><msub><mi>v</mi><mn>1</mn></msub><mo>&#x2212;</mo><msub><mi>v</mi><mn>2</mn></msub><mo>)</mo></mrow><mn>2</mn></msup></math>',
                    svgCaption: "衝擊擺兩階段守恆律拆解示意圖",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="110" y1="38" x2="290" y2="38" stroke="#334155" stroke-width="2.5"/>' +
                      '<line x1="176" y1="38" x2="176" y2="176" stroke="#475569" stroke-width="1.8"/>' +
                      '<rect x="156" y="176" width="40" height="32" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>' +
                      '<rect x="68" y="187" width="22" height="10" rx="3" fill="#dc2626"/>' +
                      '<line x1="94" y1="192" x2="146" y2="192" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<line x1="176" y1="38" x2="262" y2="144" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>' +
                      '<rect x="246" y="138" width="40" height="32" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>' +
                      '<path d="M196,192 Q242,188 266,170" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="3,3"/>' +
                      '<rect x="306" y="54" width="154" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">衝擊擺：階段一動量守恆、階段二力學能守恆</text>' +
                      '<text x="80" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">m, v₀</text>' +
                      '<text x="176" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">M</text>' +
                      '<text x="266" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">m+M</text>' +
                      '<text x="284" y="194" font-size="11" font-weight="700" fill="#15803d">上升 h</text>' +
                      '<text x="383" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">階段 1（射入瞬間）</text>' +
                      '<text x="383" y="102" text-anchor="middle" font-size="10.5" fill="#334155">mv₀ = (m+M)V</text>' +
                      '<text x="383" y="122" text-anchor="middle" font-size="10" fill="#b91c1c">動能大量轉熱！</text>' +
                      '<text x="383" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">階段 2（擺盪上升）</text>' +
                      '<text x="383" y="178" text-anchor="middle" font-size="10.5" fill="#334155">½(m+M)V² = (m+M)gh</text>' +
                      '<text x="383" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">v₀ = (1+M/m)√(2gh)</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "子彈射入木塊不可直接寫 ½mv0² = (m+M)gh！因撞擊瞬間大部分動能轉為熱能，必須分兩階段列式。"
              },
              advanced: {
                focus: "掌握二維等質量彈性碰撞垂直法則、恢復係數 e，以及變質量火箭推進方程式。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 二維等質量彈性碰撞 90° 法則與恢復係數 e",
                    isExtended: true,
                    content:
                      "二維平面上，一運動質點與「靜止且等質量」的另一質點發生非正面彈性碰撞時，由動量向量三角形與動能純量式 v0² = v1′² + v2′²（畢氏定理）可知，碰後兩球運動方向必互相垂直（θ1 + θ2 = 90°）。另定義恢復係數 e = (v2′ − v1′) / (v1 − v2)，彈性碰撞 e = 1、完全非彈性 e = 0、一般非彈性 0 < e < 1。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>0</mn></msub><mo>=</mo><msubsup><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>1</mn><mo>&#x2032;</mo></msubsup><mo>+</mo><msubsup><mover><mi>v</mi><mo>&#x2192;</mo></mover><mn>2</mn><mo>&#x2032;</mo></msubsup><mo>,</mo><mspace width="0.6em"/><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>=</mo><msubsup><mi>v</mi><mn>1</mn><mrow><mo>&#x2032;</mo><mn>2</mn></mrow></msubsup><mo>+</mo><msubsup><mi>v</mi><mn>2</mn><mrow><mo>&#x2032;</mo><mn>2</mn></mrow></msubsup><mo>&#x21D2;</mo><msub><mi>&#x3B8;</mi><mn>1</mn></msub><mo>+</mo><msub><mi>&#x3B8;</mi><mn>2</mn></msub><mo>=</mo><msup><mn>90</mn><mo>&#x2218;</mo></msup></math>',
                    svgCaption: "等質量撞球二維彈性碰撞之速度向量直角三角形",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-2-u1-arr1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker>' +
                      '<marker id="phys-p2-2-u1-arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="72" cy="144" r="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>' +
                      '<line x1="88" y1="144" x2="154" y2="144" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-2-u1-arr1)"/>' +
                      '<circle cx="176" cy="144" r="14" fill="#fecaca" stroke="#b91c1c" stroke-width="1.8"/>' +
                      '<line x1="176" y1="144" x2="256" y2="80" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-2-u1-arr1)"/>' +
                      '<line x1="176" y1="144" x2="226" y2="206" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-2-u1-arr2)"/>' +
                      '<rect x="292" y="54" width="168" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<polygon points="320,174 434,174 396,102" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">等質量二維彈性碰撞：碰後夾角恆為 90°</text>' +
                      '<text x="72" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">m</text>' +
                      '<text x="176" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">m(靜)</text>' +
                      '<text x="122" y="134" text-anchor="middle" font-size="11" fill="#1d4ed8">v₀</text>' +
                      '<text x="246" y="72" font-size="11" font-weight="700" fill="#1d4ed8">v₁′</text>' +
                      '<text x="236" y="212" font-size="11" font-weight="700" fill="#b91c1c">v₂′</text>' +
                      '<text x="218" y="148" font-size="11" font-weight="700" fill="#0f172a">90°</text>' +
                      '<text x="376" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">向量直角三角形</text>' +
                      '<text x="377" y="192" text-anchor="middle" font-size="11" fill="#334155">斜邊 v₀</text>' +
                      '<text x="342" y="132" text-anchor="end" font-size="10.5" fill="#1d4ed8">v₁′</text>' +
                      '<text x="424" y="132" font-size="10.5" fill="#b91c1c">v₂′</text>' +
                      '<text x="376" y="214" text-anchor="middle" font-size="10.5" fill="#475569">v₀² = v₁′² + v₂′²</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 連續質量流推力與火箭運動方程",
                    isExtended: true,
                    content:
                      "當系統持續噴出氣體或承接沙粒時，瞬時推力源自單位時間的動量傳輸率 F推 = u (dm/dt)，其中 u 為噴出氣體相對於火箭的排氣速率、dm/dt 為每秒燃料消耗率。在無重力深空中積分可得齊奧爾科夫斯基火箭方程式：Δv = u ln(m0 / mf)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>F</mi><mtext>推</mtext></msub><mo>=</mo><msub><mi>u</mi><mtext>rel</mtext></msub><mrow><mo>|</mo><mfrac><mrow><mi>d</mi><mi>m</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>|</mo></mrow><mo>,</mo><mspace width="0.8em"/><mo>&#x394;</mo><mi>v</mi><mo>=</mo><msub><mi>u</mi><mtext>rel</mtext></msub><mi>ln</mi><mfrac><msub><mi>m</mi><mn>0</mn></msub><msub><mi>m</mi><mi>f</mi></msub></mfrac></math>',
                    svgCaption: "火箭噴氣反作用推力與連續質量流衝量計算",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-2-u1-arr3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#16a34a"/></marker>' +
                      '<marker id="phys-p2-2-u1-arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<polygon points="164,132 232,108 232,156" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>' +
                      '<rect x="232" y="108" width="96" height="48" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>' +
                      '<polygon points="328,116 392,102 380,132 396,158 328,148" fill="#fca5a5" stroke="#dc2626" stroke-width="1.6"/>' +
                      '<line x1="154" y1="132" x2="86" y2="132" stroke="#16a34a" stroke-width="2.6" marker-end="url(#phys-p2-2-u1-arr3)"/>' +
                      '<line x1="342" y1="132" x2="426" y2="132" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-p2-2-u1-arr4)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">變質量推進：推力 = 相對排氣速率 × 質量流率</text>' +
                      '<text x="118" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">推力 F推 = u |dm/dt|</text>' +
                      '<text x="280" y="136" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">火箭質量 m(t)</text>' +
                      '<text x="410" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">噴氣 urel</text>' +
                      '<text x="240" y="206" text-anchor="middle" font-size="11.5" fill="#334155">水柱沖擊牆面、雨滴落車、砂石落輸送帶皆屬連續流 Δp/Δt</text>' +
                      '<text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">起飛條件：u |dm/dt| &gt; mg</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "等質量二維彈性碰撞必夾 90° 的前提是「被撞球原本靜止」且「非正面碰撞」；計算水柱衝擊力時記得區分「水濺開不反彈 (Δv=v)」與「反彈 (Δv=2v)」。"
              }
            },
            confusions: [
              {
                title: "動量守恆 vs 力學能守恆（碰撞類型比較）",
                compareTable: {
                  headers: ["碰撞類型", "系統總動量", "系統總動能", "恢復係數 e"],
                  rows: [
                    ["彈性碰撞", "守恆", "守恆（碰前＝碰後，但碰撞壓縮瞬間部分轉彈性位能）", "e = 1"],
                    ["一般非彈性碰撞", "守恆", "不守恆（部分轉為熱能、聲能或永久形變）", "0 < e < 1"],
                    ["完全非彈性碰撞", "守恆", "損耗達最大值 ΔK = ½μ(v1−v2)²", "e = 0（碰後共速）"]
                  ]
                },
                trapAlert:
                  "極易誤判：彈性碰撞並不是「整個碰撞過程中每一瞬間動能都不變」，在兩球最接近（共速 vcm）瞬間動能最小，彈性位能最大，分開後才完全歸還為動能！"
              },
              {
                title: "衝量 J（F·Δt）vs 功 W（F·Δx）",
                compareTable: {
                  headers: ["比較項目", "衝量 J", "功 W"],
                  rows: [
                    ["數學性質", "向量（有方向性）", "純量（僅有正負號表示增減能）"],
                    ["累積維度", "力對時間的積分（F-t 圖面積）", "力對位移的積分（F-x 圖面積）"],
                    ["對應定理", "J = Δp（動量變化量）", "W = ΔK（動能變化量）"],
                    ["等速圓周運動半圈", "衝量量值 2mv（不為 0）", "向心力作功恆為 0"]
                  ]
                },
                trapAlert:
                  "等速圓周運動物體速率不變，所以向心力作功為 0，但經過半圈速度反向，向心力提供的衝量量值高達 2mv！"
              }
            ],
            questions: [
              {
                id: "phys-p2-2-u1-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "衝量基礎",
                stem: "一質量 0.2 kg 的網球以 20 m/s 水平飛向球拍，經球拍擊打 0.02 s 後，以 30 m/s 沿原直線反向飛回。球拍對網球的平均作用力量值為多少牛頓？",
                options: [
                  { label: "A", text: "500 N" },
                  { label: "B", text: "100 N" },
                  { label: "C", text: "250 N" },
                  { label: "D", text: "300 N" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "取飛回方向為正：vi = −20 m/s，vf = +30 m/s。",
                    "動量變化量 Δp = m(vf − vi) = 0.2 × [30 − (−20)] = 0.2 × 50 = 10 N·s。",
                    "平均力 F均 = Δp / Δt = 10 / 0.02 = 500 N。"
                  ],
                  conceptBasis: "衝量動量定理 F均 Δt = m(vf − vi)，注意反彈速度變號。",
                  optionAnalysis: {
                    A: "正確，Δp = 10 N·s，平均力 10 / 0.02 = 500 N。",
                    B: "忽略反彈變號，誤將速度差算成 30 − 20 = 10 m/s。",
                    C: "誤將速率取平均 25 m/s 計算動量變化。",
                    D: "僅計算了末動量 0.2 × 30 / 0.02。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "動量守恆",
                stem: "光滑水平冰面上，質量 60 kg 的滑冰者原處於靜止，將手中質量 2 kg 的實心球以 15 m/s 的水平速度向前推出。推出後滑冰者向後滑行的速率為何？",
                options: [
                  { label: "A", text: "1.0 m/s" },
                  { label: "B", text: "0.5 m/s" },
                  { label: "C", text: "2.0 m/s" },
                  { label: "D", text: "0.25 m/s" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "系統水平不受外力，總動量守恆且初動量為 0。",
                    "0 = m球 v球 + m人 v人 → 2 × 15 + 60 × v人 = 0。",
                    "解得 v人 = −30 / 60 = −0.5 m/s，向後速率為 0.5 m/s。"
                  ],
                  conceptBasis: "反衝問題動量守恆：m1 v1 = m2 v2。",
                  optionAnalysis: {
                    A: "計算比例時多乘以 2。",
                    B: "正確，30 / 60 = 0.5 m/s。",
                    C: "將質量比誤倒置或算錯小數點。",
                    D: "重複除以 2。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "彈性碰撞",
                stem: "光滑水平面上，質量 1 kg 的 A 球以 6 m/s 向右正面彈性碰撞原本靜止、質量 2 kg 的 B 球。碰撞後 A 球與 B 球的速度各為何？（取向右為正）",
                options: [
                  { label: "A", text: "vA′ = +2 m/s，vB′ = +2 m/s" },
                  { label: "B", text: "vA′ = 0 m/s，vB′ = +3 m/s" },
                  { label: "C", text: "vA′ = −2 m/s，vB′ = +4 m/s" },
                  { label: "D", text: "vA′ = −4 m/s，vB′ = +5 m/s" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "先求質心速度：vcm = (1×6 + 2×0) / (1 + 2) = 2 m/s。",
                    "套用一維彈性碰撞質心對稱公式：vA′ = 2vcm − vA = 4 − 6 = −2 m/s。",
                    "vB′ = 2vcm − vB = 4 − 0 = +4 m/s。",
                    "驗算相對速率：6 − 0 = 4 − (−2) = 6，吻合。"
                  ],
                  conceptBasis: "一維彈性碰撞速解：v1′ = 2vcm − v1，v2′ = 2vcm − v2。",
                  optionAnalysis: {
                    A: "此為完全非彈性碰撞（兩球黏合共速 vcm）之末速。",
                    B: "雖滿足動量守恆，但動能由 18 J 降至 9 J，不為彈性碰撞。",
                    C: "正確，A 球以 2 m/s 反彈，B 球以 4 m/s 前進。",
                    D: "違反能量守恆（碰後總動能 33 J 大於碰前 18 J）。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "完全非彈性碰撞",
                stem: "一質量 2 kg 的木塊以 10 m/s 速度與另一靜止、質量 3 kg 的木塊發生完全非彈性碰撞（碰後合為一體）。此碰撞過程損失的動能為多少焦耳？",
                options: [
                  { label: "A", text: "40 J" },
                  { label: "B", text: "100 J" },
                  { label: "C", text: "50 J" },
                  { label: "D", text: "60 J" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "碰前動能 Ki = ½ × 2 × 10² = 100 J。",
                    "動量守恆得共速 vf = (2 × 10) / (2 + 3) = 4 m/s。",
                    "碰後動能 Kf = ½ × 5 × 4² = 40 J。",
                    "損失動能 ΔK = 100 − 40 = 60 J（亦可直接套用 ½μ(Δv)² = ½(6/5)(100) = 60 J）。"
                  ],
                  conceptBasis: "完全非彈性碰撞動能損失 ΔK = ½ [m1m2/(m1+m2)] (v1 − v2)²。",
                  optionAnalysis: {
                    A: "40 J 為碰撞後剩餘的總動能，非損失量。",
                    B: "100 J 為碰前總動能，不可能全數損失（因系統具質心動能）。",
                    C: "誤以為動能必然剛好損失一半。",
                    D: "正確，損失動能為 60 J。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "衝擊擺實驗",
                stem: "一顆質量 10 g 的子彈以水平速度 v0 射入靜止懸掛、質量 990 g 的沙袋並停留在沙袋內，之後沙袋與子彈一同擺起最大鉛直高度 0.20 m（取 g = 10 m/s²）。子彈入射初速 v0 為多少 m/s？",
                options: [
                  { label: "A", text: "200 m/s" },
                  { label: "B", text: "20 m/s" },
                  { label: "C", text: "2.0 m/s" },
                  { label: "D", text: "100 m/s" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "階段 2（擺盪上升力學能守恆）：合體初速 V = √(2gh) = √(2 × 10 × 0.20) = 2.0 m/s。",
                    "階段 1（射入瞬間動量守恆）：0.01 v0 = (0.01 + 0.99) × 2.0 = 2.0。",
                    "解得 v0 = 2.0 / 0.01 = 200 m/s。"
                  ],
                  conceptBasis: "衝擊擺兩階段解：v0 = [(m + M)/m] √(2gh)。",
                  optionAnalysis: {
                    A: "正確，合體速率 2.0 m/s，質量比 100 倍，故 v0 = 200 m/s。",
                    B: "誤以全程力學能守恆 ½mv0² = (m+M)gh 計算，算出 √(100×4) = 20 m/s。",
                    C: "此為合體瞬間的速率 V，非子彈初速。",
                    D: "漏算了質量比或計算 √(2gh) 錯誤。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "空中爆炸質心",
                stem: "一砲彈斜向拋出，原預計水平射程為 200 m。砲彈在軌跡最高點突然爆炸分裂為質量相等的甲、乙兩塊，其中甲塊速度瞬間降為零並自由落下。忽略空氣阻力，乙塊的落地點距離發射點多少公尺？",
                options: [
                  { label: "A", text: "200 m" },
                  { label: "B", text: "300 m" },
                  { label: "C", text: "400 m" },
                  { label: "D", text: "250 m" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "爆炸為內力，質心落點維持原射程 xcm = 200 m。",
                    "甲塊於最高點（x = 100 m）自由落下，故甲落點 x甲 = 100 m。",
                    "兩塊等質量：xcm = (x甲 + x乙) / 2 → 200 = (100 + x乙) / 2 → x乙 = 300 m。"
                  ],
                  conceptBasis: "空中爆炸質心運動不受內力影響，利用質心落點公式直接求解。",
                  optionAnalysis: {
                    A: "此為質心落點，非乙塊落點。",
                    B: "正確，乙塊落點在 300 m 處。",
                    C: "誤將後半程距離重複加倍。",
                    D: "質心平均公式代入失誤。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 二維彈性碰撞",
                stem: "[超綱延伸] 光滑水平撞球桌上，母球以 5.0 m/s 碰撞一顆靜止且質量完全相同的子球，發生非正面彈性碰撞。若碰後母球速率為 4.0 m/s，則子球碰後的速率為多少 m/s？",
                options: [
                  { label: "A", text: "1.0 m/s" },
                  { label: "B", text: "2.5 m/s" },
                  { label: "C", text: "3.0 m/s" },
                  { label: "D", text: "4.5 m/s" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "等質量二維彈性碰撞遵守動能守恆：½ m v0² = ½ m v1′² + ½ m v2′²。",
                    "消去 ½m 得畢氏關係：v0² = v1′² + v2′²。",
                    "代入 5.0² = 4.0² + v2′² → v2′ = √(25 − 16) = 3.0 m/s。"
                  ],
                  conceptBasis: "等質量彈性碰撞（一球靜止）：v0² = v1′² + v2′² 且兩球分開方向夾 90°。",
                  optionAnalysis: {
                    A: "誤以為速率純量直接相加 v1′ + v2′ = v0。",
                    B: "誤取平均速率分配。",
                    C: "正確，由 3-4-5 直角三角形得子球速率 3.0 m/s。",
                    D: "平方和開根號運算錯誤。"
                  }
                }
              },
              {
                id: "phys-p2-2-u1-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 連續質量流推力",
                stem: "[超綱延伸] 一枚總質量 2000 kg 的火箭在發射台點火準備鉛直起飛（取 g = 10 m/s²），若燃氣相對於火箭的向下噴射速率為 1000 m/s，則每秒至少須噴出多少公斤燃氣才能剛好離地起飛？",
                options: [
                  { label: "A", text: "2.0 kg/s" },
                  { label: "B", text: "10 kg/s" },
                  { label: "C", text: "50 kg/s" },
                  { label: "D", text: "20 kg/s" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "火箭噴氣推力 F推 = urel · (dm/dt)。",
                    "剛好離地起飛需推力等於火箭總重：urel · (dm/dt) = Mg。",
                    "代入 1000 × (dm/dt) = 2000 × 10 = 20000 N → dm/dt = 20 kg/s。"
                  ],
                  conceptBasis: "連續質量流推力公式：F推 = urel |dm/dt|。",
                  optionAnalysis: {
                    A: "忘記乘上重力加速度 g = 10 m/s²，直接拿質量除以噴速。",
                    B: "數值少算 2 倍。",
                    C: "將分子分母比值算錯。",
                    D: "正確，至少需每秒消耗 20 kg 燃氣。"
                  }
                }
              }
            ]
          },
          /* ================================================================
             Unit 5: p2-2-u2 (Ch5) 萬有引力與克卜勒行星定律
             ================================================================ */
          {
            id: "p2-2-u2",
            gradeId: "p2",
            gradeLabel: "高二",
            semesterId: "p2-2",
            semesterLabel: "二下",
            bookLabel: "選修物理II",
            track: "選修II",
            code: "Ch5",
            title: "萬有引力與克卜勒行星定律",
            subtitle: "牛頓萬有引力、克卜勒三大定律、衛星軌道速率、脫離速率與雙星系統",
            examTags: ["克卜勒定律", "重力場強度", "衛星軌道與脫離速率", "雙星系統"],
            summary:
              "連結天體運動與萬有引力定律：從克卜勒三大定律（橢圓軌道、面積速率定值、週期平方與半長軸立方比）出發，推導圓形衛星軌道速率、同步衛星高度、脫離速率以及雙星互繞力學。",
            lessons: {
              basic: {
                focus: "掌握萬有引力平方反比律、地表重力場替換技巧（GM = gR²）與克卜勒第一、二定律。",
                keyPoints: [
                  {
                    heading: "萬有引力定律、球殼定理與 GM = gR² 替換",
                    content:
                      "兩質點間萬有引力 F = GMm / r²。依牛頓球殼定理，對均勻球體外部質點，引力等效於全質量集中於球心；但在均勻球殼「內部」任意點，重力場強度恆為零（故深入地球內部距地心 r < R 處，重力場與 r 成正比 g(r) = g0 (r/R)）。解題常以地表條件 GM = gR² 消去 G 與 M。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>F</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi><mi>m</mi></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac><mo>,</mo><mspace width="0.8em"/><mi>G</mi><mi>M</mi><mo>=</mo><msub><mi>g</mi><mn>0</mn></msub><msup><mi>R</mi><mn>2</mn></msup><mo>,</mo><mspace width="0.8em"/><mi>g</mi><mo>(</mo><mi>r</mi><mo>)</mo><mo>=</mo><mrow><mo>{</mo><mtable><mtr><mtd><msub><mi>g</mi><mn>0</mn></msub><mo>(</mo><mi>r</mi><mo>/</mo><mi>R</mi><mo>)</mo></mtd><mtd><mi>r</mi><mo>&lt;</mo><mi>R</mi></mtd></mtr><mtr><mtd><msub><mi>g</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mi>R</mi><mo>/</mo><mi>r</mi><mo>)</mo></mrow><mn>2</mn></msup></mtd><mtd><mi>r</mi><mo>&#x2265;</mo><mi>R</mi></mtd></mtr></mtable></mrow></math>',
                    svgCaption: "均勻球體內外重力場強度 g(r) 隨距球心距離 r 之變化曲線",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="60" y1="214" x2="438" y2="214" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="60" y1="214" x2="60" y2="44" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="172" y1="74" x2="172" y2="214" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<line x1="60" y1="74" x2="172" y2="74" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<line x1="60" y1="214" x2="172" y2="74" stroke="#2563eb" stroke-width="2.6"/>' +
                      '<path d="M172,74 Q226,162 284,179 T426,204" fill="none" stroke="#dc2626" stroke-width="2.6"/>' +
                      '<circle cx="172" cy="74" r="4.5" fill="#0f172a"/>' +
                      '<circle cx="284" cy="179" r="3.5" fill="#dc2626"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">均勻行星內外重力場：內部線性遞增、外部平方反比</text>' +
                      '<text x="42" y="52" font-size="11.5" font-weight="700" fill="#334155">g(r)</text>' +
                      '<text x="44" y="78" text-anchor="end" font-size="11" fill="#0f172a">g₀</text>' +
                      '<text x="172" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R（地表）</text>' +
                      '<text x="284" y="232" text-anchor="middle" font-size="11" fill="#475569">2R</text>' +
                      '<text x="438" y="232" text-anchor="end" font-size="11" fill="#334155">r</text>' +
                      '<text x="116" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">g ∝ r</text>' +
                      '<text x="292" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">g ∝ 1/r²</text>' +
                      '<text x="314" y="176" font-size="10.5" fill="#b91c1c">(2R, g₀/4)</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "克卜勒第一與第二定律（橢圓軌道與等面積速率）",
                    content:
                      "克卜勒第一定律：行星繞太陽軌道為橢圓，太陽位於其中一個焦點上，半長軸 a = (r近 + r遠) / 2。第二定律（等面積定律）：行星與太陽連線在相等時間內掃過相等面積，面積速率 dA/dt = ½ r v⊥ = L / (2m) 為定值（本質為角動量守恆），故近日點與遠日點滿足 r近 v近 = r遠 v遠。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>d</mi><mi>A</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>r</mi><msub><mi>v</mi><mo>&#x22A5;</mo></msub><mo>=</mo><mtext>定值</mtext><mo>&#x21D2;</mo><msub><mi>r</mi><mtext>近</mtext></msub><msub><mi>v</mi><mtext>近</mtext></msub><mo>=</mo><msub><mi>r</mi><mtext>遠</mtext></msub><msub><mi>v</mi><mtext>遠</mtext></msub></math>',
                    svgCaption: "橢圓軌道焦點太陽、近日點與遠日點相等時間掃過等面積示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<ellipse cx="240" cy="136" rx="166" ry="82" fill="none" stroke="#334155" stroke-width="1.8"/>' +
                      '<path d="M132,136 L74,136 A166,82 0 0,1 106,82 Z" fill="#fecaca" fill-opacity="0.7" stroke="#dc2626" stroke-width="1.4"/>' +
                      '<path d="M132,136 L406,136 A166,82 0 0,0 398,112 Z" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.4"/>' +
                      '<circle cx="132" cy="136" r="12" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>' +
                      '<circle cx="74" cy="136" r="5" fill="#dc2626"/>' +
                      '<circle cx="406" cy="136" r="5" fill="#2563eb"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">克卜勒第二定律：Δt 相同則 A₁ = A₂（近日快、遠日慢）</text>' +
                      '<text x="132" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">太陽（焦點）</text>' +
                      '<text x="54" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#b91c1c">近日點</text>' +
                      '<text x="418" y="156" font-size="11" font-weight="700" fill="#1d4ed8">遠日點</text>' +
                      '<text x="98" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">A₁</text>' +
                      '<text x="336" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">A₂</text>' +
                      '<text x="240" y="238" text-anchor="middle" font-size="11.5" fill="#334155">半長軸 a = (r近 + r遠) / 2 ； r近 v近 = r遠 v遠</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "克卜勒第二定律本質上是萬有引力為連心力（對太陽力矩為零）導致的「角動量守恆」。"
              },
              standard: {
                focus: "熟練克卜勒第三定律、圓形軌道衛星速率與週期推導，以及重力位能與脫離速率。",
                keyPoints: [
                  {
                    heading: "克卜勒第三定律與人造衛星圓軌道參數",
                    content:
                      "繞同一中心天體 M 運行的所有行星或衛星，其軌道半長軸立方與週期平方比值為定值：a³ / T² = GM / (4π²)，此常數僅取決於中心天體質量 M，與衛星自身質量無關。對圓形軌道半徑 r，萬有引力提供向心力 GMm/r² = mv²/r，故軌道速率 v = √(GM/r) 隨 r 增大而減小，週期 T ∝ r^(3/2)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msup><mi>a</mi><mn>3</mn></msup><msup><mi>T</mi><mn>2</mn></msup></mfrac><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mrow><mn>4</mn><msup><mi>&#x3C0;</mi><mn>2</mn></msup></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>v</mi><mtext>軌</mtext></msub><mo>=</mo><msqrt><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mi>r</mi></mfrac></msqrt><mo>,</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mn>2</mn><mi>&#x3C0;</mi><msqrt><mfrac><msup><mi>r</mi><mn>3</mn></msup><mrow><mi>G</mi><mi>M</mi></mrow></mfrac></msqrt></math>',
                    svgCaption: "低軌衛星與高軌同步衛星之軌道速率、週期與向心加速度比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="144" cy="140" r="24" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.8"/>' +
                      '<circle cx="144" cy="140" r="52" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>' +
                      '<circle cx="144" cy="140" r="92" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6,4"/>' +
                      '<circle cx="196" cy="140" r="5.5" fill="#16a34a"/>' +
                      '<circle cx="236" cy="140" r="5.5" fill="#dc2626"/>' +
                      '<rect x="266" y="48" width="194" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">衛星圓軌道口訣：越高越慢、週期越長（r↑ → v↓, T↑）</text>' +
                      '<text x="144" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">M</text>' +
                      '<text x="196" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">低軌 r₁</text>' +
                      '<text x="236" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">高軌 r₂</text>' +
                      '<text x="363" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">軌道半徑 r 增大時</text>' +
                      '<text x="363" y="106" text-anchor="middle" font-size="11" fill="#1d4ed8">速率 v ∝ r^(-1/2)（減小）</text>' +
                      '<text x="363" y="134" text-anchor="middle" font-size="11" fill="#15803d">角速 ω ∝ r^(-3/2)（減小）</text>' +
                      '<text x="363" y="162" text-anchor="middle" font-size="11" fill="#b91c1c">週期 T ∝ r^(3/2)（增大）</text>' +
                      '<text x="363" y="190" text-anchor="middle" font-size="11" fill="#334155">總力學能 E = −GMm/(2r)</text>' +
                      '<text x="363" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">高軌總能較高、動能較低！</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "萬有引力位能、軌道總能與脫離速率",
                    content:
                      "取無窮遠處重力位能為零，距離球心 r 處重力位能 U = −GMm / r（恆為負值）。圓軌道衛星動能 K = ½GMm/r = −U/2，總力學能 E = K + U = −GMm/(2r) < 0（束縛態）。欲自地表 R 脫離地球引力至無窮遠（E ≥ 0），最小發射速率即脫離速率 ve = √(2GM/R) = √(2gR) = √2 v近地。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>U</mi><mo>=</mo><mo>&#x2212;</mo><mfrac><mrow><mi>G</mi><mi>M</mi><mi>m</mi></mrow><mi>r</mi></mfrac><mo>,</mo><mspace width="0.6em"/><mi>E</mi><mo>=</mo><mo>&#x2212;</mo><mfrac><mrow><mi>G</mi><mi>M</mi><mi>m</mi></mrow><mrow><mn>2</mn><mi>r</mi></mrow></mfrac><mo>=</mo><mo>&#x2212;</mo><mi>K</mi><mo>=</mo><mfrac><mi>U</mi><mn>2</mn></mfrac><mo>,</mo><mspace width="0.6em"/><msub><mi>v</mi><mi>e</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><mi>R</mi></mfrac></msqrt></math>',
                    svgCaption: "衛星束縛態能量比例（K : U : E = 1 : −2 : −1）與脫離條件",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="48" y1="126" x2="436" y2="126" stroke="#334155" stroke-width="1.8"/>' +
                      '<rect x="84" y="66" width="66" height="60" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="1.6"/>' +
                      '<rect x="196" y="126" width="66" height="114" rx="4" fill="#fecaca" stroke="#b91c1c" stroke-width="1.6"/>' +
                      '<rect x="308" y="126" width="66" height="60" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">圓軌道衛星能量黃金比例：K : U : E = +1 : −2 : −1</text>' +
                      '<text x="44" y="130" text-anchor="end" font-size="11" font-weight="700" fill="#334155">0</text>' +
                      '<text x="117" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">K = +GMm/(2r)</text>' +
                      '<text x="117" y="54" text-anchor="middle" font-size="11" fill="#15803d">動能 (+1)</text>' +
                      '<text x="229" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">U = −GMm/r</text>' +
                      '<text x="229" y="204" text-anchor="middle" font-size="11" fill="#b91c1c">重力位能 (−2)</text>' +
                      '<text x="341" y="154" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">E = −GMm/(2r)</text>' +
                      '<text x="341" y="204" text-anchor="middle" font-size="11" fill="#1d4ed8">總力學能 (−1)</text>' +
                      '<text x="341" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">脫離條件：E ≥ 0</text>' +
                      '<text x="341" y="108" text-anchor="middle" font-size="10.5" fill="#92400e">ve = √2 · v圓軌道</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "衛星變軌升高時需「點火加速」增加總能 E，但抵達更高的新圓軌道穩定後，速率反而比原本低軌更慢！"
              },
              advanced: {
                focus: "解析雙星系統互繞質心動力學，以及霍曼轉移軌道（Hohmann Transfer）的能量與週期計算。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 雙星系統（Binary Star）互繞質心運動",
                    isExtended: true,
                    content:
                      "質量 m1、m2 相距 d 的孤立雙星，在彼此萬有引力作用下繞共同質心作同角速度 ω（同週期 T）的圓周運動。軌道半徑與質量成反比：r1 = [m2/(m1+m2)] d、r2 = [m1/(m1+m2)] d。由 Gm1m2/d² = m1 ω² r1 可得雙星克卜勒第三定律：d³ / T² = G(m1 + m2) / (4π²)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>r</mi><mn>1</mn></msub><mo>:</mo><msub><mi>r</mi><mn>2</mn></msub><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mo>:</mo><msub><mi>m</mi><mn>1</mn></msub><mo>,</mo><mspace width="0.8em"/><msup><mi>&#x3C9;</mi><mn>2</mn></msup><mo>=</mo><mfrac><mrow><mi>G</mi><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo></mrow><msup><mi>d</mi><mn>3</mn></msup></mfrac><mo>,</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mn>2</mn><mi>&#x3C0;</mi><msqrt><mfrac><msup><mi>d</mi><mn>3</mn></msup><mrow><mi>G</mi><mo>(</mo><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub><mo>)</mo></mrow></mfrac></msqrt></math>',
                    svgCaption: "雙星系統繞共同質心同週期互繞幾何與力學關係",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="176" cy="138" r="34" fill="none" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4,3"/>' +
                      '<circle cx="176" cy="138" r="88" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>' +
                      '<line x1="142" y1="138" x2="264" y2="138" stroke="#334155" stroke-width="1.6"/>' +
                      '<circle cx="176" cy="138" r="4" fill="#16a34a"/>' +
                      '<circle cx="142" cy="138" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.6"/>' +
                      '<circle cx="264" cy="138" r="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.6"/>' +
                      '<rect x="292" y="54" width="168" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">雙星系統：同週期、同向心力、軌道半徑反比於質量</text>' +
                      '<text x="142" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">m₁</text>' +
                      '<text x="264" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">m₂</text>' +
                      '<text x="176" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">CM</text>' +
                      '<text x="158" y="156" text-anchor="middle" font-size="10" fill="#1d4ed8">r₁</text>' +
                      '<text x="220" y="156" text-anchor="middle" font-size="10" fill="#b91c1c">r₂</text>' +
                      '<text x="203" y="242" text-anchor="middle" font-size="11" fill="#334155">相距 d = r₁ + r₂</text>' +
                      '<text x="376" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">雙星核心守恆</text>' +
                      '<text x="376" y="112" text-anchor="middle" font-size="11" fill="#334155">ω₁ = ω₂，T₁ = T₂</text>' +
                      '<text x="376" y="140" text-anchor="middle" font-size="11" fill="#1d4ed8">v₁ : v₂ = r₁ : r₂ = m₂ : m₁</text>' +
                      '<text x="376" y="168" text-anchor="middle" font-size="11" fill="#b91c1c">p₁ + p₂ = 0（總動量 0）</text>' +
                      '<text x="376" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">E總 = −Gm₁m₂ / (2d)</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 橢圓軌道總能與霍曼變軌（Hohmann Transfer）",
                    isExtended: true,
                    content:
                      "半長軸為 a 的橢圓軌道總力學能與圓軌道形式相同：E = −GMm / (2a)，由力學能守恆即得活力公式（Vis-viva equation）：v² = GM (2/r − 1/a)。太空船自低圓軌 r1 變軌至高圓軌 r2 最省燃料的路徑為兩端相切之橢圓轉移軌道（半長軸 a = (r1 + r2)/2），須於近地點與遠地點各點火加速一次，轉移時間為該橢圓週期之一半。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>E</mi><mo>=</mo><mo>&#x2212;</mo><mfrac><mrow><mi>G</mi><mi>M</mi><mi>m</mi></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msup><mi>v</mi><mn>2</mn></msup><mo>=</mo><mi>G</mi><mi>M</mi><mrow><mo>(</mo><mfrac><mn>2</mn><mi>r</mi></mfrac><mo>&#x2212;</mo><mfrac><mn>1</mn><mi>a</mi></mfrac><mo>)</mo></mrow></math>',
                    svgCaption: "霍曼轉移橢圓軌道：兩次切線點火自內圓軌切換至外圓軌",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="152" cy="138" r="16" fill="#f59e0b" stroke="#b45309" stroke-width="1.6"/>' +
                      '<circle cx="152" cy="138" r="44" fill="none" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<circle cx="152" cy="138" r="94" fill="none" stroke="#16a34a" stroke-width="1.8"/>' +
                      '<ellipse cx="177" cy="138" rx="69" ry="64" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,3"/>' +
                      '<circle cx="108" cy="138" r="5" fill="#dc2626"/>' +
                      '<circle cx="246" cy="138" r="5" fill="#dc2626"/>' +
                      '<rect x="278" y="54" width="182" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">霍曼轉移軌道：最省能之兩次點火變軌</text>' +
                      '<text x="96" y="132" text-anchor="end" font-size="10.5" font-weight="700" fill="#b91c1c">點火1</text>' +
                      '<text x="256" y="132" font-size="10.5" font-weight="700" fill="#b91c1c">點火2</text>' +
                      '<text x="152" y="106" text-anchor="middle" font-size="10" fill="#1d4ed8">內軌 r₁</text>' +
                      '<text x="152" y="244" text-anchor="middle" font-size="10.5" fill="#15803d">外軌 r₂，轉移半長軸 a = (r₁+r₂)/2</text>' +
                      '<text x="369" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">兩次加速規則</text>' +
                      '<text x="369" y="108" text-anchor="middle" font-size="10.5" fill="#334155">1. 近地點加速進入橢圓</text>' +
                      '<text x="369" y="134" text-anchor="middle" font-size="10.5" fill="#334155">2. 飛半圈達遠地點</text>' +
                      '<text x="369" y="160" text-anchor="middle" font-size="10.5" fill="#334155">3. 遠地點再加速圓化</text>' +
                      '<text x="369" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">兩次皆為順行加速 Δv&gt;0</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "雙星問題最容易搞錯的半徑：萬有引力分母是兩星「間距 d²」，向心力半徑則是各星到「質心的距離 r1 或 r2」！"
              }
            },
            confusions: [
              {
                title: "第一宇宙速度（近地軌道速率）vs 第二宇宙速度（脫離速率）",
                compareTable: {
                  headers: ["比較項目", "近地圓軌道速率 v1", "地表脫離速率 ve"],
                  rows: [
                    ["物理意義", "緊貼地表作圓周運動的衛星速率", "永久掙脫地球引力飛至無窮遠的最小速率"],
                    ["公式表達", "√(GM / R) = √(gR)", "√(2GM / R) = √(2gR) = √2 v1"],
                    ["地球數值", "約 7.9 km/s", "約 11.2 km/s"],
                    ["總力學能 E", "E = −GMm / (2R) < 0（束縛態）", "E = 0（臨界脫離態）"]
                  ]
                },
                trapAlert:
                  "地球近地衛星速率 7.9 km/s 是「環繞地球的最大圓軌道速率」，卻也是「發射衛星所需的最小發射速率」；發射速率介於 7.9 ~ 11.2 km/s 之間時，衛星會進入橢圓軌道！"
              },
              {
                title: "衛星因稀薄大氣阻力「墜落」時的速率變化",
                compareTable: {
                  headers: ["物理量", "軌道半徑 r 減小時之變化", "關鍵原因"],
                  rows: [
                    ["總力學能 E", "減小（變得更負）", "空氣阻力持續作負功"],
                    ["重力位能 U", "大幅減小（減少 2|ΔE|）", "高度下降，接近地心"],
                    ["動能 K 與速率 v", "反而增大（增加 |ΔE|）！", "位能釋放一半補阻力損耗、一半轉為動能"]
                  ]
                },
                trapAlert:
                  "超級反直覺考點：低軌衛星受到空氣阻力作負功，結果軌道下降後反而「越轉越快」，因為重力位能減少量是阻力耗能的兩倍！"
              }
            ],
            questions: [
              {
                id: "phys-p2-2-u2-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "重力場基礎",
                stem: "設地球半徑為 R，地表重力加速度量值為 g。若一衛星在距離地表高度為 R（即距地心 2R）處運行，該處的重力加速度量值為何？",
                options: [
                  { label: "A", text: "g / 4" },
                  { label: "B", text: "g / 2" },
                  { label: "C", text: "g / 8" },
                  { label: "D", text: "g" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "距地心距離 r = R + R = 2R。",
                    "地球外部重力場與距地心距離平方成反比：g(r) = g (R / r)²。",
                    "代入 r = 2R 得 g(2R) = g (1/2)² = g / 4。"
                  ],
                  conceptBasis: "外部重力加速度 g(r) = GM/r² = g0(R/r)²，注意高度 h 須加上地球半徑 R。",
                  optionAnalysis: {
                    A: "正確，距地心 2R 處重力加速度為 g / 4。",
                    B: "誤以為重力場與距離一次方成反比。",
                    C: "誤用立方反比計算。",
                    D: "忽略高度變化對萬有引力的影響。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "克卜勒第二定律",
                stem: "某彗星繞太陽作橢圓軌道運行，其近日點距太陽 1 AU、遠日點距太陽 5 AU。若彗星在近日點的速率為 40 km/s，則在遠日點的速率為多少 km/s？",
                options: [
                  { label: "A", text: "200 km/s" },
                  { label: "B", text: "8.0 km/s" },
                  { label: "C", text: "16 km/s" },
                  { label: "D", text: "20 km/s" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "依克卜勒第二定律（角動量守恆）：r近 v近 = r遠 v遠。",
                    "代入 1 × 40 = 5 × v遠 → v遠 = 8.0 km/s。"
                  ],
                  conceptBasis: "近日點與遠日點速度垂直於位置向量，故 r近 v近 = r遠 v遠。",
                  optionAnalysis: {
                    A: "將近日與遠日速率反比關係寫反。",
                    B: "正確，40 / 5 = 8.0 km/s。",
                    C: "比例運算失誤。",
                    D: "誤將速率取半。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "克卜勒第三定律",
                stem: "地球繞太陽公轉半長軸為 1 AU、週期為 1 年。若某新發現小行星繞太陽的橢圓軌道近日距為 1 AU、遠日距為 7 AU，則此小行星的公轉週期為多少年？",
                options: [
                  { label: "A", text: "4 年" },
                  { label: "B", text: "16 年" },
                  { label: "C", text: "8 年" },
                  { label: "D", text: "64 年" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "先求橢圓軌道半長軸：a = (r近 + r遠) / 2 = (1 + 7) / 2 = 4 AU。",
                    "依克卜勒第三定律：(T / T地)² = (a / a地)³ → T² = 4³ = 64。",
                    "開根號得 T = 8 年。"
                  ],
                  conceptBasis: "克卜勒第三定律 T² ∝ a³，務必先將近日距與遠日距取平均求半長軸 a。",
                  optionAnalysis: {
                    A: "誤以為週期與半長軸一次方成正比。",
                    B: "誤將 4² 當成週期。",
                    C: "正確，a = 4 AU，T = 4^(3/2) = 8 年。",
                    D: "算出 T² = 64 後忘記開根號。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "衛星能量與變軌",
                stem: "質量為 m 的人造衛星原在半徑 R 的圓軌道上繞質量 M 的行星運行。今啟動推進器使其切換至半徑 2R 的較高圓軌道穩定運行，此過程中推進器對衛星至少需作功多少？",
                options: [
                  { label: "A", text: "GMm / (2R)" },
                  { label: "B", text: "GMm / R" },
                  { label: "C", text: "GMm / (8R)" },
                  { label: "D", text: "GMm / (4R)" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "圓軌道總力學能公式為 E = −GMm / (2r)。",
                    "初軌總能 E1 = −GMm / (2R)；末軌總能 E2 = −GMm / (4R)。",
                    "推進器作功等於總力學能增量：W = E2 − E1 = −GMm/(4R) − [−GMm/(2R)] = +GMm / (4R)。"
                  ],
                  conceptBasis: "衛星變軌所需最小功等於兩圓軌道總力學能差 ΔE = E2 − E1。",
                  optionAnalysis: {
                    A: "誤只計算了重力位能差 ΔU = GMm/(2R)，忽略了較高軌道動能減半。",
                    B: "誤將初始位能量值當成變軌作功。",
                    C: "分母係數計算錯誤。",
                    D: "正確，ΔE = GMm/(4R)。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "脫離速率比較",
                stem: "某系外行星的質量為地球的 8 倍，半徑為地球的 2 倍。若地球表面的脫離速率為 ve，則此系外行星表面的脫離速率為何？",
                options: [
                  { label: "A", text: "2 ve" },
                  { label: "B", text: "4 ve" },
                  { label: "C", text: "√2 ve" },
                  { label: "D", text: "2√2 ve" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "脫離速率公式 ve = √(2GM / R)，與 √(M / R) 成正比。",
                    "代入 M′ = 8M、R′ = 2R，比值 ve′ / ve = √(8 / 2) = √4 = 2。",
                    "故系外行星脫離速率為 2 ve。"
                  ],
                  conceptBasis: "脫離速率 ve = √(2GM/R) ∝ √(M/R)。",
                  optionAnalysis: {
                    A: "正確，√(8/2) = 2 倍。",
                    B: "算出 M/R = 4 後忘記開根號。",
                    C: "誤將半徑平方代入分母，算出 √(8/4) = √2。",
                    D: "忘記除以半徑比 2，算出 √8 = 2√2。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "衛星大氣阻力",
                stem: "一低軌道人造衛星因高空稀薄大氣阻力持續作負功，導致其軌道半徑緩慢減小（仍近似圓軌道）。關於衛星軌道降低後的物理量變化，下列何者正確？",
                options: [
                  { label: "A", text: "線速率變小，週期變短，總力學能變小" },
                  { label: "B", text: "線速率變大，週期變短，總力學能變小" },
                  { label: "C", text: "線速率變大，週期變長，總力學能變大" },
                  { label: "D", text: "線速率變小，週期變長，總力學能變小" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "空氣阻力作負功，故衛星總力學能 E = −GMm/(2r) 必然減小（軌道半徑 r 變小）。",
                    "由 v = √(GM/r) 可知，r 減小時線速率 v 反而變大。",
                    "由 T = 2π√(r³/GM) 可知，r 減小時公轉週期 T 變短。"
                  ],
                  conceptBasis: "軌道半徑 r 減小 → E 減小、U 大幅減小、K 與 v 增大、T 縮短。",
                  optionAnalysis: {
                    A: "受日常直覺誤導，以為受阻力就必然減速。",
                    B: "正確，r 減小導致總能減小，但線速率增大且週期縮短。",
                    C: "總能隨阻力作負功必減小，且週期必縮短。",
                    D: "速率與週期趨勢皆誤判。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 雙星系統",
                stem: "[超綱延伸] 太空中有兩顆恆星組成孤立雙星系統，質量分別為 M 與 3M，兩星中心相距 d，繞共同質心作等速圓周運動。則質量為 M 的恆星其軌道半徑 r1 與系統互繞週期 T 各為何？",
                options: [
                  { label: "A", text: "r1 = d/4，T = 2π√(d³ / 4GM)" },
                  { label: "B", text: "r1 = 3d/4，T = 2π√(d³ / 3GM)" },
                  { label: "C", text: "r1 = 3d/4，T = 2π√(d³ / 4GM)" },
                  { label: "D", text: "r1 = d/2，T = 2π√(d³ / 4GM)" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "雙星軌道半徑與質量成反比：r1 = [3M / (M + 3M)] d = 3d / 4。",
                    "對質量 M 的恆星列圓周動力方程：G(M)(3M) / d² = M (4π² / T²) (3d / 4)。",
                    "消去 3M 得 GM / d² = π² d / T² → T² = 4π² d³ / (4GM)，故 T = 2π√(d³ / 4GM)。"
                  ],
                  conceptBasis: "雙星系統 r1 = m2 d/(m1+m2)，週期由總質量決定 T = 2π√[d³ / G(m1+m2)]。",
                  optionAnalysis: {
                    A: "將軌道半徑與質量的反比方向弄反（d/4 是較重恆星 3M 的軌道半徑）。",
                    B: "週期公式分母漏加了 M，只代了 3M。",
                    C: "正確，輕星軌道半徑 3d/4，週期由總質量 4M 決定。",
                    D: "誤將質心設於兩星幾何中點。"
                  }
                }
              },
              {
                id: "phys-p2-2-u2-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 橢圓軌道活力公式",
                stem: "[超綱延伸] 一太空船沿橢圓軌道繞質量 M 的行星運行，近地點距球心 R，遠地點距球心 3R。該太空船在近地點的速率 v近 為何？",
                options: [
                  { label: "A", text: "√(GM / R)" },
                  { label: "B", text: "√(2GM / R)" },
                  { label: "C", text: "√(3GM / 4R)" },
                  { label: "D", text: "√(3GM / 2R)" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "橢圓半長軸 a = (R + 3R) / 2 = 2R。",
                    "套用活力公式 v² = GM (2/r − 1/a)，代入 r = R、a = 2R。",
                    "v近² = GM (2/R − 1/2R) = 3GM / (2R)，故 v近 = √(3GM / 2R)。"
                  ],
                  conceptBasis: "橢圓軌道活力公式：v² = GM(2/r − 1/a)，亦可由角動量守恆與力學能守恆聯立求得。",
                  optionAnalysis: {
                    A: "此為半徑 R 之圓軌道速率，橢圓近地點速率必大於同處圓軌道速率。",
                    B: "此為半徑 R 處的拋物線脫離速率。",
                    C: "代入遠地點半徑計算錯誤。",
                    D: "正確，v近 = √(3GM / 2R)。"
                  }
                }
              }
            ]
          },

          /* ================================================================
             Unit 6: p2-2-u3 (Ch6) 功與能量進階、氣體動力論與流體
             ================================================================ */
          {
            id: "p2-2-u3",
            gradeId: "p2",
            gradeLabel: "高二",
            semesterId: "p2-2",
            semesterLabel: "二下",
            bookLabel: "選修物理II",
            track: "選修II",
            code: "Ch6",
            title: "功與能量進階、氣體動力論與流體",
            subtitle: "變力作功與保守力、功能定理、理想氣體分子動力論、白努力定律延伸",
            examTags: ["變力作功", "鉛直面圓周能量", "氣體分子方均根速率", "白努力定律"],
            summary:
              "深化功與能量觀念至變力積分、保守力位能曲線與非保守力作功，並銜接微觀熱物理的理想氣體分子動力論（壓力、平均動能與方均根速率），延伸介紹流體連續方程式與白努力定律。",
            lessons: {
              basic: {
                focus: "掌握變力作功（F-x 圖面積）、功率與非保守力作功等於力學能變化量。",
                keyPoints: [
                  {
                    heading: "變力作功、功能定理與非保守力作功",
                    content:
                      "變力沿一維位移所作之功為 F-x 曲線下的有號面積（如彈簧彈力作功 W = −ΔUs = −½kx²）。合外力總功恆等於動能變化量 W合 = ΔK；若分離出保守力（重力、彈力）以位能描述，則「非保守力（如摩擦力、外推力）作功＝系統總力學能變化量」：W非保 = Δ(K + U)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>W</mi><mo>=</mo><mo>&#x222B;</mo><mi>F</mi><mspace width="0.2em"/><mi>d</mi><mi>x</mi><mo>,</mo><mspace width="0.7em"/><msub><mi>W</mi><mtext>合</mtext></msub><mo>=</mo><mo>&#x394;</mo><mi>K</mi><mo>,</mo><mspace width="0.7em"/><msub><mi>W</mi><mtext>非保</mtext></msub><mo>=</mo><mo>&#x394;</mo><mi>E</mi><mo>=</mo><mo>&#x394;</mo><mi>K</mi><mo>+</mo><mo>&#x394;</mo><mi>U</mi></math>',
                    svgCaption: "變力 F-x 圖面積作功與保守力／非保守力能量轉換流程",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="48" y1="184" x2="238" y2="184" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="48" y1="224" x2="48" y2="48" stroke="#334155" stroke-width="1.6"/>' +
                      '<polygon points="48,184 188,184 188,80" fill="#bfdbfe" fill-opacity="0.75" stroke="#2563eb" stroke-width="2"/>' +
                      '<rect x="258" y="48" width="202" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="276" y="72" width="166" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>' +
                      '<rect x="276" y="126" width="166" height="36" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>' +
                      '<rect x="276" y="180" width="166" height="36" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">變力作功（F-x 面積）與功能定理三大層次</text>' +
                      '<text x="34" y="58" font-size="11.5" font-weight="700" fill="#334155">F</text>' +
                      '<text x="242" y="188" font-size="11.5" font-weight="700" fill="#334155">x</text>' +
                      '<text x="142" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">面積 = ½kx²</text>' +
                      '<text x="142" y="206" text-anchor="middle" font-size="10.5" fill="#475569">拉長彈簧 F = kx</text>' +
                      '<text x="359" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">W合 = ΔK（永遠成立）</text>' +
                      '<text x="359" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">W非保 = ΔK + ΔU</text>' +
                      '<text x="359" y="203" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">W非保=0 ⇒ K+U 守恆</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "理想氣體分子動力論：壓力起源與平均平移動能",
                    content:
                      "微觀氣體壓力源自大量氣體分子不斷彈性撞擊器壁所施之平均衝力。由牛頓定律推導得微觀壓力公式 P = (1/3)(N/V) m vrms²，與理想氣體方程式 PV = NkBT = nRT 對照，立即得出「單個分子平均平移動能僅與絕對溫度 T 成正比」：K均 = (3/2) kBT，與氣體種類（分子量）無關！",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>P</mi><mi>V</mi><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mi>N</mi><mi>m</mi><msubsup><mi>v</mi><mtext>rms</mtext><mn>2</mn></msubsup><mo>,</mo><mspace width="0.8em"/><mover><msub><mi>K</mi><mtext>平</mtext></msub><mo>&#xAF;</mo></mover><mo>=</mo><mfrac><mn>3</mn><mn>2</mn></mfrac><msub><mi>k</mi><mi>B</mi></msub><mi>T</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>v</mi><mtext>rms</mtext></msub><mo>=</mo><msqrt><mfrac><mrow><mn>3</mn><mi>R</mi><mi>T</mi></mrow><mi>M</mi></mfrac></msqrt></math>',
                    svgCaption: "理想氣體分子撞擊器壁產生壓力與方均根速率對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-2-u3-arr1" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<rect x="34" y="54" width="176" height="168" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
                      '<circle cx="88" cy="102" r="7" fill="#dc2626"/>' +
                      '<line x1="95" y1="102" x2="146" y2="102" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p2-2-u3-arr1)"/>' +
                      '<circle cx="176" cy="148" r="7" fill="#2563eb"/>' +
                      '<line x1="168" y1="148" x2="124" y2="124" stroke="#2563eb" stroke-width="2"/>' +
                      '<circle cx="112" cy="186" r="7" fill="#16a34a"/>' +
                      '<line x1="119" y1="186" x2="178" y2="196" stroke="#16a34a" stroke-width="2"/>' +
                      '<rect x="236" y="54" width="224" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">氣體動力論：溫度＝分子平均平移動能的指標</text>' +
                      '<text x="122" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">彈性撞壁 Δp = 2mvx</text>' +
                      '<text x="348" y="82" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">同溫下輕重氣體比較</text>' +
                      '<text x="348" y="112" text-anchor="middle" font-size="11" fill="#15803d">平均動能 K均 = (3/2)kBT（相同）</text>' +
                      '<text x="348" y="142" text-anchor="middle" font-size="11" fill="#b91c1c">vrms = √(3RT/M)（輕氣體較快）</text>' +
                      '<text x="348" y="172" text-anchor="middle" font-size="11" fill="#1d4ed8">例：H₂ (M=2) vs O₂ (M=32)</text>' +
                      '<text x="348" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">vrms(H₂) = 4 · vrms(O₂)</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "同溫下的氫氣與氧氣，分子「平均平移動能」完全相等，但氫氣分子量小 16 倍，故方均根速率是氧氣的 4 倍！"
              },
              standard: {
                focus: "熟練鉛直面圓周運動臨界速率與張力差、熱力學第一定律與單原子氣體內能。",
                keyPoints: [
                  {
                    heading: "鉛直面圓周運動的能量守恆與臨界速率",
                    content:
                      "細繩繫球作半徑 R 的鉛直面圓周運動：在最高點張力 T頂 + mg = mv頂²/R，欲不脫軌（T頂 ≥ 0）須滿足最低臨界速率 v頂 ≥ √(gR)。由力學能守恆推得最低點臨界速率 v底 ≥ √(5gR)，且最低點與最高點繩張力差恆為 T底 − T頂 = 6mg（若改為輕桿或雙層軌道，最高點僅需 v頂 ≥ 0）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mtext>頂,min</mtext></msub><mo>=</mo><msqrt><mi>g</mi><mi>R</mi></msqrt><mo>,</mo><mspace width="0.7em"/><msub><mi>v</mi><mtext>底,min</mtext></msub><mo>=</mo><msqrt><mn>5</mn><mi>g</mi><mi>R</mi></msqrt><mo>,</mo><mspace width="0.7em"/><msub><mi>T</mi><mtext>底</mtext></msub><mo>&#x2212;</mo><msub><mi>T</mi><mtext>頂</mtext></msub><mo>=</mo><mn>6</mn><mi>m</mi><mi>g</mi></math>',
                    svgCaption: "細繩鉛直面圓周運動最高點與最低點受力與臨界速率對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-2-u3-arr2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/></marker>' +
                      '<marker id="phys-p2-2-u3-arr3" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<circle cx="144" cy="140" r="76" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,3"/>' +
                      '<circle cx="144" cy="140" r="3.5" fill="#0f172a"/>' +
                      '<circle cx="144" cy="64" r="7" fill="#dc2626"/>' +
                      '<circle cx="144" cy="216" r="7" fill="#2563eb"/>' +
                      '<line x1="144" y1="64" x2="144" y2="108" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p2-2-u3-arr2)"/>' +
                      '<line x1="144" y1="216" x2="144" y2="164" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-2-u3-arr3)"/>' +
                      '<line x1="144" y1="216" x2="144" y2="246" stroke="#0f172a" stroke-width="2"/>' +
                      '<rect x="258" y="48" width="202" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">鉛直面圓周運動（細繩）：張力差恆為 6mg</text>' +
                      '<text x="160" y="66" font-size="10.5" font-weight="700" fill="#b91c1c">頂：v≥√(gR)</text>' +
                      '<text x="156" y="96" font-size="10" fill="#b91c1c">mg+T頂</text>' +
                      '<text x="158" y="182" font-size="10" font-weight="700" fill="#1d4ed8">T底</text>' +
                      '<text x="160" y="220" font-size="10.5" font-weight="700" fill="#1d4ed8">底：v≥√(5gR)</text>' +
                      '<text x="359" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">細繩 vs 輕桿臨界對比</text>' +
                      '<text x="359" y="108" text-anchor="middle" font-size="11" fill="#b91c1c">細繩／內軌（僅能拉）</text>' +
                      '<text x="359" y="130" text-anchor="middle" font-size="10.5" fill="#334155">v頂 ≥ √(gR)，v底 ≥ √(5gR)</text>' +
                      '<text x="359" y="166" text-anchor="middle" font-size="11" fill="#1d4ed8">輕桿／雙軌（可撐可拉）</text>' +
                      '<text x="359" y="188" text-anchor="middle" font-size="10.5" fill="#334155">v頂 ≥ 0，v底 ≥ √(4gR)</text>' +
                      '<text x="359" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">高低差 2R → ΔK = 2mgR</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "單原子理想氣體內能與熱力學第一定律",
                    content:
                      "單原子理想氣體（如 He、Ne、Ar）無分子間位能與轉動能，總內能即所有分子平移動能總和：U = (3/2) nRT = (3/2) PV。熱力學第一定律為能量守恆在熱系統的表現：系統吸熱 Q 等於內能增量 ΔU 與氣體對外作功 W（P-V 圖面積 ∫PdV）之和，即 Q = ΔU + W。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>U</mi><mo>=</mo><mfrac><mn>3</mn><mn>2</mn></mfrac><mi>n</mi><mi>R</mi><mi>T</mi><mo>=</mo><mfrac><mn>3</mn><mn>2</mn></mfrac><mi>P</mi><mi>V</mi><mo>,</mo><mspace width="0.8em"/><mi>Q</mi><mo>=</mo><mo>&#x394;</mo><mi>U</mi><mo>+</mo><mi>W</mi><mspace width="0.6em"/><mo>(</mo><mi>W</mi><mo>=</mo><mo>&#x222B;</mo><mi>P</mi><mspace width="0.2em"/><mi>d</mi><mi>V</mi><mo>)</mo></math>',
                    svgCaption: "P-V 圖上等容、等壓、等溫與絕熱四種熱力學過程比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="56" y1="214" x2="278" y2="214" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="56" y1="214" x2="56" y2="46" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="94" y1="88" x2="234" y2="88" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<path d="M94,88 Q154,148 234,162" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<path d="M94,88 Q138,166 206,196" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>' +
                      '<line x1="94" y1="88" x2="94" y2="196" stroke="#9333ea" stroke-width="2.2"/>' +
                      '<circle cx="94" cy="88" r="4.5" fill="#0f172a"/>' +
                      '<rect x="290" y="48" width="170" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">P-V 圖四過程：曲線下面積即氣體對外作功 W</text>' +
                      '<text x="42" y="56" font-size="11.5" font-weight="700" fill="#334155">P</text>' +
                      '<text x="278" y="232" font-size="11.5" font-weight="700" fill="#334155">V</text>' +
                      '<text x="210" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">等壓</text>' +
                      '<text x="244" y="160" font-size="10.5" font-weight="700" fill="#1d4ed8">等溫</text>' +
                      '<text x="216" y="200" font-size="10.5" font-weight="700" fill="#15803d">絕熱</text>' +
                      '<text x="84" y="152" text-anchor="end" font-size="10.5" font-weight="700" fill="#7e22ce">等容</text>' +
                      '<text x="375" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">各過程特徵</text>' +
                      '<text x="375" y="106" text-anchor="middle" font-size="10.5" fill="#7e22ce">等容：W = 0，Q = ΔU</text>' +
                      '<text x="375" y="134" text-anchor="middle" font-size="10.5" fill="#b91c1c">等壓：W = PΔV</text>' +
                      '<text x="375" y="162" text-anchor="middle" font-size="10.5" fill="#1d4ed8">等溫：ΔU = 0，Q = W</text>' +
                      '<text x="375" y="190" text-anchor="middle" font-size="10.5" fill="#15803d">絕熱：Q = 0，ΔU = −W</text>' +
                      '<text x="375" y="216" text-anchor="middle" font-size="10" fill="#475569">絕熱線斜率比等溫線更陡</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "單原子理想氣體等壓膨脹時，ΔU = (3/2)PΔV、W = PΔV，總吸熱 Q = (5/2)PΔV（吸熱有 3/5 變內能、2/5 對外作功）。"
              },
              advanced: {
                focus: "延伸掌握理想流體連續方程式與白努力定律（含托里拆利噴流公式）及位能曲線穩定平衡分析。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 連續方程式與白努力定律（流體能量守恆）",
                    isExtended: true,
                    content:
                      "不可壓縮且無黏滯之穩定層流遵守連續方程式 A1 v1 = A2 v2（管徑越窄流速越快），以及單位體積力學能守恆的白努力定律：P + ½ρv² + ρgh = 定值。水平管中流速越快處靜壓越低（文氏管、機翼升力原理）；容器側壁深 h 處小孔噴出速率由托里拆利公式得 v = √(2gh)。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>A</mi><mn>1</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>=</mo><msub><mi>A</mi><mn>2</mn></msub><msub><mi>v</mi><mn>2</mn></msub><mo>,</mo><mspace width="0.8em"/><mi>P</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>&#x3C1;</mi><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><mi>&#x3C1;</mi><mi>g</mi><mi>h</mi><mo>=</mo><mtext>定值</mtext></math>',
                    svgCaption: "文氏管（Venturi Tube）截面積縮小、流速加快與靜壓下降示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="phys-p2-2-u3-arr4" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<path d="M40,126 L154,126 L206,154 L274,154 L326,126 L440,126 L440,214 L326,214 L274,186 L206,186 L154,214 L40,214 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>' +
                      '<rect x="96" y="48" width="18" height="78" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>' +
                      '<rect x="231" y="96" width="18" height="58" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>' +
                      '<rect x="96" y="66" width="18" height="60" fill="#3b82f6" fill-opacity="0.5"/>' +
                      '<rect x="231" y="122" width="18" height="32" fill="#3b82f6" fill-opacity="0.5"/>' +
                      '<line x1="60" y1="170" x2="128" y2="170" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p2-2-u3-arr4)"/>' +
                      '<line x1="196" y1="170" x2="288" y2="170" stroke="#dc2626" stroke-width="2.6" marker-end="url(#phys-p2-2-u3-arr4)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">白努力定律（水平管）：管窄 → 流速快 → 靜壓低</text>' +
                      '<text x="105" y="42" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">P₁ 高（液柱高）</text>' +
                      '<text x="240" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">P₂ 低（液柱低）</text>' +
                      '<text x="94" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">A₁大, v₁慢</text>' +
                      '<text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">A₂小, v₂快</text>' +
                      '<text x="240" y="238" text-anchor="middle" font-size="11" fill="#334155">P₁ − P₂ = ½ρ(v₂² − v₁²) = ρgΔh</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 保守力與位能曲線 U(x) 之平衡穩定度",
                    isExtended: true,
                    content:
                      "一維保守力與位能函數的微分關係為 F(x) = −dU/dx（即 U-x 圖切線斜率的負值）。斜率為零處即平衡點（F = 0）：極小值（開口向上，d²U/dx² > 0）為「穩定平衡」，偏離時產生回復力；極大值（開口向下，d²U/dx² < 0）為「不穩定平衡」；平坦區為「隨遇平衡」。力學能 E 與 U(x) 交點即動能為零的折返點。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>F</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mo>&#x2212;</mo><mfrac><mrow><mi>d</mi><mi>U</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mi>K</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>E</mi><mo>&#x2212;</mo><mi>U</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>&#x2265;</mo><mn>0</mn></math>',
                    svgCaption: "位能曲線 U(x) 的穩定平衡谷底、不穩定峰頂與折返點判讀",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<line x1="48" y1="214" x2="438" y2="214" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="48" y1="214" x2="48" y2="44" stroke="#334155" stroke-width="1.6"/>' +
                      '<path d="M68,68 C108,218 158,218 202,134 C246,52 288,52 332,148 C362,212 396,178 422,74" fill="none" stroke="#2563eb" stroke-width="2.4"/>' +
                      '<line x1="48" y1="126" x2="428" y2="126" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6,4"/>' +
                      '<circle cx="136" cy="180" r="5" fill="#16a34a"/>' +
                      '<circle cx="266" cy="72" r="5" fill="#dc2626"/>' +
                      '<circle cx="94" cy="126" r="4" fill="#0f172a"/>' +
                      '<circle cx="206" cy="126" r="4" fill="#0f172a"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">位能曲線 U(x)：谷底穩定、峰頂不穩定、交點折返</text>' +
                      '<text x="34" y="54" font-size="11.5" font-weight="700" fill="#334155">U</text>' +
                      '<text x="442" y="218" font-size="11.5" font-weight="700" fill="#334155">x</text>' +
                      '<text x="136" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">穩定平衡（谷底）</text>' +
                      '<text x="266" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">不穩定平衡（峰頂）</text>' +
                      '<text x="386" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">總力學能 E</text>' +
                      '<text x="150" y="152" text-anchor="middle" font-size="10.5" fill="#1d4ed8">K = E − U</text>' +
                      '<text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">古典力學允許區間：必滿足 E ≥ U(x)</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck:
                  "套用白努力定律切記：須沿「同一條流線」且為「不可壓縮穩定層流」；靜壓差 ΔP = ½ρ(v2² − v1²) 是速度平方差，不是 (v2 − v1)²！"
              }
            },
            confusions: [
              {
                title: "氣體分子「方均根速率 vrms」vs「平均動能 K均」",
                compareTable: {
                  headers: ["物理量", "相依變數", "溫度變為 4 倍時", "同溫下輕重氣體比較"],
                  rows: [
                    ["單分子平均平移動能 K均 = (3/2)kBT", "僅與絕對溫度 T 成正比", "變為 4 倍", "完全相同（與分子量無關）"],
                    ["方均根速率 vrms = √(3RT/M)", "與 √(T/M) 成正比", "變為 2 倍", "分子量越小，vrms 越大"],
                    ["單原子氣體總內能 U = (3/2)nRT", "與莫耳數 n 及絕對溫度 T 成正比", "變為 4 倍", "同莫耳數同溫下內能相同"]
                  ]
                },
                trapAlert:
                  "務必將攝氏溫度換算為絕對溫度 K（T = t + 273）！從 27°C（300 K）升溫至 127°C（400 K），分子平均動能並非變 4.7 倍，而是 400/300 = 4/3 倍！"
              },
              {
                title: "摩擦力作功一定為負？",
                compareTable: {
                  headers: ["情境類型", "摩擦力作功正負", "實例說明"],
                  rows: [
                    ["動摩擦力對相對滑動物體", "常為負功，但亦可為正功！", "行李放上移動輸送帶被帶動加速（動摩擦作正功）"],
                    ["靜摩擦力", "可正、可負、可為零", "隨轉盤加速的物體靜摩擦作正功；純滾動靜摩擦作功為零"],
                    ["一對動摩擦力總功", "恆為負功（W = −fk · s相對 < 0）", "系統因相對滑動必有機械能轉為熱能"]
                  ]
                },
                trapAlert:
                  "單一物體受到的靜摩擦或動摩擦皆可能作正功；但對「相互滑動的兩物體系統」而言，一對動摩擦力作功的總和必為負值（產熱）！"
              }
            ],
            questions: [
              {
                id: "phys-p2-2-u3-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "變力作功",
                stem: "一物體沿 x 軸移動，所受水平外力隨位置變化為 F(x) = 4x（單位：F 為 N，x 為 m）。當物體自 x = 0 m 移動至 x = 5 m 時，此外力共作功多少焦耳？",
                options: [
                  { label: "A", text: "50 J" },
                  { label: "B", text: "100 J" },
                  { label: "C", text: "20 J" },
                  { label: "D", text: "25 J" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "F(x) = 4x 為過原點斜直線，x = 5 m 時 F = 20 N。",
                    "變力作功等於 F-x 圖三角形面積：W = ½ × 底 × 高 = ½ × 5 × 20 = 50 J。"
                  ],
                  conceptBasis: "線性變力作功 W = ∫(kx)dx = ½kx²，即 F-x 圖面積。",
                  optionAnalysis: {
                    A: "正確，三角形面積 ½ × 5 × 20 = 50 J。",
                    B: "誤以末端最大力 20 N 乘以位移 5 m，忘記乘以 1/2。",
                    C: "僅算了末端力值 20 N。",
                    D: "係數 4 誤代成 2。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "氣體動力論基礎",
                stem: "在相同的絕對溫度下，容器內裝有氦氣（He，分子量 4）與甲烷（CH4，分子量 16）混合理想氣體。兩者分子的「平均平移動能比 KHe : KCH4」與「方均根速率比 vHe : vCH4」各為何？",
                options: [
                  { label: "A", text: "1 : 4 與 2 : 1" },
                  { label: "B", text: "1 : 1 與 2 : 1" },
                  { label: "C", text: "1 : 1 與 4 : 1" },
                  { label: "D", text: "4 : 1 與 2 : 1" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "平均平移動能 K均 = (3/2)kBT 僅取決於絕對溫度，同溫下比值必為 1 : 1。",
                    "方均根速率 vrms = √(3RT/M) 與 1/√M 成正比，故 vHe : vCH4 = √(16/4) = 2 : 1。"
                  ],
                  conceptBasis: "同溫下所有理想氣體分子平均平移動能相等，方均根速率與分子量平方根成反比。",
                  optionAnalysis: {
                    A: "誤以為平均動能與分子量成正比。",
                    B: "正確，平均動能比 1 : 1，方均根速率比 2 : 1。",
                    C: "計算速率比時忘記對分子量比開根號。",
                    D: "誤以為較輕分子平均動能較大。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "鉛直面圓周運動",
                stem: "一質量 m 的小球以長 R 的細繩繫住，在鉛直平面內作完整圓周運動。若小球通過最高點時繩張力恰好為零，則小球通過最低點時的繩張力大小為何？",
                options: [
                  { label: "A", text: "2 mg" },
                  { label: "B", text: "5 mg" },
                  { label: "C", text: "6 mg" },
                  { label: "D", text: "4 mg" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "最高點張力 T頂 = 0，故 mg = m v頂² / R → v頂² = gR。",
                    "力學能守恆：½ m v底² = ½ m v頂² + mg(2R) → v底² = 5gR。",
                    "最低點受力：T底 − mg = m v底² / R = 5mg → T底 = 6mg。"
                  ],
                  conceptBasis: "鉛直面圓周運動最低點與最高點繩張力差恆為 6mg。",
                  optionAnalysis: {
                    A: "誤以為最低點張力僅抵銷位能差。",
                    B: "5mg 僅為最低點所需的向心力，漏加了向下的重力 mg。",
                    C: "正確，T底 = mg + 5mg = 6mg。",
                    D: "誤以輕桿最高點 v頂 = 0 計算。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "熱力學第一定律",
                stem: "2 莫耳的單原子理想氣體在定壓過程中吸收熱量，使其體積膨脹並對外作功 400 J。試求此過程中氣體內能增加量 ΔU 與吸收總熱量 Q 各為何？",
                options: [
                  { label: "A", text: "ΔU = 400 J，Q = 800 J" },
                  { label: "B", text: "ΔU = 200 J，Q = 600 J" },
                  { label: "C", text: "ΔU = 600 J，Q = 200 J" },
                  { label: "D", text: "ΔU = 600 J，Q = 1000 J" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "定壓過程對外作功 W = PΔV = 400 J。",
                    "單原子理想氣體內能變化 ΔU = (3/2) PΔV = (3/2) × 400 = 600 J。",
                    "由熱力學第一定律 Q = ΔU + W = 600 + 400 = 1000 J。"
                  ],
                  conceptBasis: "單原子理想氣體定壓過程：ΔU : W : Q = 3 : 2 : 5。",
                  optionAnalysis: {
                    A: "誤以為定壓下 ΔU 等於 W。",
                    B: "係數 3/2 誤代為 1/2。",
                    C: "將熱力學第一定律 Q = ΔU + W 誤寫成 ΔU − W。",
                    D: "正確，ΔU = 600 J 且總吸熱 Q = 1000 J。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "非保守力作功",
                stem: "一質量 2 kg 的木塊以 10 m/s 初速沿傾角 30° 的粗糙斜面向上滑行，到達距底端鉛直高度 3.0 m 處時靜止（取 g = 10 m/s²）。此上滑過程中摩擦力對木塊作功多少焦耳？",
                options: [
                  { label: "A", text: "−40 J" },
                  { label: "B", text: "−60 J" },
                  { label: "C", text: "+40 J" },
                  { label: "D", text: "−100 J" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "初力學能 E初 = ½ × 2 × 10² + 0 = 100 J。",
                    "末力學能 E末 = 0 + 2 × 10 × 3.0 = 60 J。",
                    "摩擦力作功（非保守力作功）W摩 = E末 − E初 = 60 − 100 = −40 J。"
                  ],
                  conceptBasis: "非保守力作功 W非保 = ΔE = E末 − E初。",
                  optionAnalysis: {
                    A: "正確，力學能從 100 J 降至 60 J，故摩擦力作功 −40 J。",
                    B: "誤將重力作功 −60 J 當成摩擦力作功。",
                    C: "忽略摩擦力與位移反向，漏寫負號。",
                    D: "誤以為初動能全數被摩擦力消耗。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "氣體溫度與速率",
                stem: "密閉鋼瓶內裝有定量的理想氣體，原本溫度為 27°C。若加熱使氣體分子的方均根速率變為原來的 2 倍，則鋼瓶內氣體的最終攝氏溫度應為多少 °C？",
                options: [
                  { label: "A", text: "108°C" },
                  { label: "B", text: "927°C" },
                  { label: "C", text: "1200°C" },
                  { label: "D", text: "327°C" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "先換算絕對溫度：T1 = 27 + 273 = 300 K。",
                    "因 vrms ∝ √T，速率變為 2 倍時，絕對溫度須變為 2² = 4 倍：T2 = 4 × 300 = 1200 K。",
                    "換回攝氏溫度：t2 = 1200 − 273 = 927°C。"
                  ],
                  conceptBasis: "vrms ∝ √T（T 必須使用克氏絕對溫標 K）。",
                  optionAnalysis: {
                    A: "直接將攝氏溫度 27°C 乘以 4，未換算絕對溫標。",
                    B: "正確，1200 K 對應 927°C。",
                    C: "算出 1200 K 後忘記減去 273 換回攝氏溫度。",
                    D: "誤將絕對溫度僅加倍至 600 K。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 白努力定律",
                stem: "[超綱延伸] 水平放置的文氏管中充滿穩定流動的清水（密度 ρ = 1000 kg/m³）。較粗管段截面積為 A1、水流速率 v1 = 2.0 m/s；較細喉部截面積為 A2 = A1 / 3。兩處的靜壓差 P1 − P2 為多少帕斯卡（Pa）？",
                options: [
                  { label: "A", text: "2000 Pa" },
                  { label: "B", text: "8000 Pa" },
                  { label: "C", text: "16000 Pa" },
                  { label: "D", text: "18000 Pa" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "連續方程式 A1 v1 = A2 v2 → v2 = (A1 / A2) v1 = 3 × 2.0 = 6.0 m/s。",
                    "水平管白努力定律：P1 + ½ρv1² = P2 + ½ρv2²。",
                    "靜壓差 P1 − P2 = ½ × 1000 × (6.0² − 2.0²) = 500 × (36 − 4) = 16000 Pa。"
                  ],
                  conceptBasis: "連續方程式與白努力定律聯立：ΔP = ½ρ(v2² − v1²)。",
                  optionAnalysis: {
                    A: "誤僅以 ½ρv1² = 2000 Pa 估算。",
                    B: "誤將速度平方差寫成 (v2 − v1)² = 16，算出 500 × 16 = 8000 Pa。",
                    C: "正確，500 × (36 − 4) = 16000 Pa。",
                    D: "漏扣掉粗管動壓項 ½ρv1² = 2000 Pa。"
                  }
                }
              },
              {
                id: "phys-p2-2-u3-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "[超綱延伸] 位能函數與保守力",
                stem: "[超綱延伸] 一質點在 x 軸上受保守力作用，其位能函數為 U(x) = x² − 6x + 10（單位：U 為 J，x 為 m）。關於此質點的受力與平衡位置，下列敘述何者正確？",
                options: [
                  { label: "A", text: "在 x = 3 m 處為不穩定平衡位置" },
                  { label: "B", text: "在 x = 0 m 處受力為零" },
                  { label: "C", text: "在 x = 2 m 處受力大小為 2 N，方向沿 −x 方向" },
                  { label: "D", text: "在 x = 3 m 處為穩定平衡位置，且在 x = 2 m 處受力為 +2 N" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "由 F(x) = −dU/dx 得 F(x) = −(2x − 6) = 6 − 2x。",
                    "令 F(x) = 0 得平衡位置 x = 3 m；又 d²U/dx² = +2 > 0（開口向上極小值），故 x = 3 m 為穩定平衡位置。",
                    "代入 x = 2 m 得 F(2) = 6 − 4 = +2 N（指向平衡點 x = 3 m 的回復力）。"
                  ],
                  conceptBasis: "一維保守力 F(x) = −dU/dx；d²U/dx² > 0 為穩定平衡。",
                  optionAnalysis: {
                    A: "開口向上拋物線的頂點為位能極小值，應為穩定平衡。",
                    B: "x = 0 m 處 F(0) = +6 N，並非平衡點。",
                    C: "漏寫 F = −dU/dx 的負號，導致力的方向判斷相反。",
                    D: "正確，x = 3 m 為穩定平衡，且 F(2) = +2 N。"
                  }
                }
              }
            ]
          }
        ]
      }
    ]
  };
})();
