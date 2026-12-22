window.PHYSICS_DATA_G3 = {
  gradeId: "p3",
  gradeLabel: "高三選修物理 III–V",
  semesters: [
    {
      semesterId: "p3-1",
      semesterLabel: "三上",
      bookTitle: "選修物理 III：波動、聲波與光學",
      units: [
        /* ==================================================================
           p3-1-u1  Ch1 波動傳播、駐波與都卜勒效應
           ================================================================== */
        {
          id: "p3-1-u1",
          gradeId: "p3",
          gradeLabel: "高三",
          semesterId: "p3-1",
          semesterLabel: "三上",
          bookLabel: "選修物理III",
          track: "選修III",
          code: "Ch1",
          title: "波動傳播、駐波與都卜勒效應",
          subtitle: "波速與弦張力、波的反射透射與疊加、弦線與空氣柱駐波、聲波都卜勒效應",
          examTags: ["分科必考", "選修物理III", "駐波簡正頻率", "都卜勒效應"],
          summary:
            "探討機械波的傳播速率與介質性質（如弦張力與線密度）之關係，分析波遇固定端／自由端與不同介質交界時的反射與透射相位變化；進一步由波的疊加推導弦線與開／閉管空氣柱駐波的簡正頻率，並掌握聲源與觀察者相對運動所引起的都卜勒效應。",
          lessons: {
            basic: {
              focus: "掌握波速、頻率與波長關係，理解弦波波速公式及固定端／自由端反射相位變化",
              keyPoints: [
                {
                  heading: "週期波公式與弦波波速",
                  content:
                    "波在均勻介質中傳播時，波速 v 僅由介質性質決定，頻率 f 僅由波源決定，波長 λ 則由 λ = v / f 決定。對拉緊的均勻細弦而言，橫波波速取決於弦的張力 F 與單位長度質量（線密度 μ = m / L），張力越大、弦越細輕，波速越快。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>v</mi><mo>=</mo><mi>f</mi><mi>λ</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>v</mi><mtext>弦</mtext></msub><mo>=</mo><msqrt><mfrac><mi>F</mi><mi>μ</mi></mfrac></msqrt><mspace width="0.6em"/><mo>(</mo><mi>μ</mi><mo>=</mo><mfrac><mi>m</mi><mi>L</mi></mfrac><mo>)</mo></mrow></math>',
                  svgCaption: "拉緊細弦上橫波傳播與張力 F、線密度 μ 決定波速的示意圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="弦波波速與波長關係示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-1-u1-b1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="130" x2="386" y2="130" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.2"/><path d="M 40 130 Q 80 62 120 130 T 200 130 T 280 130 T 360 130" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="386" cy="130" r="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/><line x1="360" y1="130" x2="386" y2="116" stroke="#2563eb" stroke-width="2"/><line x1="400" y1="130" x2="400" y2="174" stroke="#475569" stroke-width="2"/><rect x="384" y="174" width="32" height="30" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><line x1="80" y1="88" x2="240" y2="88" stroke="#0d9488" stroke-width="1.8"/><line x1="80" y1="82" x2="80" y2="94" stroke="#0d9488" stroke-width="1.8"/><line x1="240" y1="82" x2="240" y2="94" stroke="#0d9488" stroke-width="1.8"/><line x1="160" y1="54" x2="220" y2="54" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p3-1-u1-b1-arr)"/><line x1="400" y1="208" x2="400" y2="230" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p3-1-u1-b1-arrR)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">弦波波速：v ＝ fλ ＝ √(F / μ)</text><text x="190" y="48" font-weight="700" fill="#1d4ed8">波前進方向 v</text><text x="160" y="80" font-weight="700" fill="#0f766e">一個波長 λ</text><text x="400" y="193" font-weight="700" fill="#b91c1c">Mg</text><text x="436" y="220" fill="#b91c1c">張力 F</text><text x="200" y="212" fill="#334155">頻率 f 由波源決定；波速 v 由介質 (F, μ) 決定</text><text x="200" y="232" font-size="10.5" fill="#475569">張力增為 4 倍 → 波速增為 2 倍；線密度增為 4 倍 → 波速減半</text></g></svg>'
                },
                {
                  heading: "波的反射：固定端反相與自由端同相",
                  content:
                    "當繩波傳至「固定端」（或由輕繩傳入重繩的疏入密介面）時，反射波會發生上下顛倒（相位反轉 π，即波峰變波谷）；當傳至「自由端」（或由重繩傳入輕繩的密入疏介面）時，反射波上下不顛倒（同相反射）。而無論何種介面，透射波的相位永遠與入射波同相。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>固定端／輕入重：</mtext><mi>Δ</mi><mi>ϕ</mi><mo>=</mo><mi>π</mi><mspace width="0.4em"/><mtext>(反相)</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>自由端／重入輕：</mtext><mi>Δ</mi><mi>ϕ</mi><mo>=</mo><mn>0</mn><mspace width="0.4em"/><mtext>(同相)</mtext></mrow></math>',
                  svgCaption: "繩波脈衝於固定端（反相）與自由端（同相）反射之波形對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="固定端與自由端反射比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u1-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-1-u1-b2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="214" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="248" y="42" width="214" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="206" y="72" width="12" height="124" fill="#64748b"/><line x1="34" y1="110" x2="206" y2="110" stroke="#94a3b8" stroke-width="1.2"/><path d="M 76 110 Q 106 64 136 110" fill="none" stroke="#2563eb" stroke-width="2.4"/><line x1="142" y1="90" x2="178" y2="90" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-1-u1-b2-arrB)"/><line x1="34" y1="168" x2="206" y2="168" stroke="#94a3b8" stroke-width="1.2"/><path d="M 76 168 Q 106 214 136 168" fill="none" stroke="#dc2626" stroke-width="2.4"/><line x1="136" y1="194" x2="96" y2="194" stroke="#dc2626" stroke-width="1.8" marker-end="url(#phys-p3-1-u1-b2-arrR)"/><line x1="440" y1="72" x2="440" y2="196" stroke="#64748b" stroke-width="3"/><circle cx="440" cy="110" r="5" fill="#ffffff" stroke="#0d9488" stroke-width="2"/><circle cx="440" cy="168" r="5" fill="#ffffff" stroke="#0d9488" stroke-width="2"/><line x1="264" y1="110" x2="435" y2="110" stroke="#94a3b8" stroke-width="1.2"/><path d="M 306 110 Q 336 64 366 110" fill="none" stroke="#2563eb" stroke-width="2.4"/><line x1="372" y1="90" x2="408" y2="90" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-1-u1-b2-arrB)"/><line x1="264" y1="168" x2="435" y2="168" stroke="#94a3b8" stroke-width="1.2"/><path d="M 306 168 Q 336 124 366 168" fill="none" stroke="#dc2626" stroke-width="2.4"/><line x1="366" y1="194" x2="326" y2="194" stroke="#dc2626" stroke-width="1.8" marker-end="url(#phys-p3-1-u1-b2-arrR)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">固定端反射（反相）vs. 自由端反射（同相）</text><text x="125" y="62" font-weight="700" fill="#1d4ed8">固定端（輕繩→重繩）</text><text x="64" y="96" font-size="10.5" fill="#2563eb">入射</text><text x="64" y="186" font-size="10.5" fill="#dc2626">反射</text><text x="125" y="228" font-weight="700" fill="#b91c1c">上下顛倒（相位差 π）</text><text x="355" y="62" font-weight="700" fill="#0f766e">自由端（重繩→輕繩）</text><text x="294" y="96" font-size="10.5" fill="#2563eb">入射</text><text x="294" y="186" font-size="10.5" fill="#dc2626">反射</text><text x="355" y="228" font-weight="700" fill="#0f766e">上下同向（相位差 0）</text></g></svg>'
                }
              ],
              quickCheck:
                "波由輕繩進入重繩時，頻率不變、波速變慢、波長變短，反射波反相、透射波同相。"
            },
            standard: {
              focus: "推導兩端固定弦線與開／閉管空氣柱駐波之簡正頻率，並計算聲波都卜勒效應",
              keyPoints: [
                {
                  heading: "弦線與空氣柱駐波的簡正頻率",
                  content:
                    "兩振幅、頻率、波長相同的行進波相向疊加形成駐波，相鄰兩波節（或兩波腹）間距為 λ/2。兩端固定弦線與「開管」空氣柱可產生所有正整數倍諧音（f_n = n v / 2L, n = 1, 2, 3...）；「閉管」（一端封閉一端開口）因閉口為位移節點、開口為位移腹點，僅存奇數倍諧音（f_n = n v / 4L, n = 1, 3, 5...）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>弦線／開管：</mtext><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><mi>n</mi><mi>v</mi></mrow><mrow><mn>2</mn><mi>L</mi></mrow></mfrac><mspace width="0.3em"/><mo>(</mo><mi>n</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>…</mo><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>閉管：</mtext><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><mi>n</mi><mi>v</mi></mrow><mrow><mn>4</mn><mi>L</mi></mrow></mfrac><mspace width="0.3em"/><mo>(</mo><mi>n</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>3</mn><mo>,</mo><mn>5</mn><mo>…</mo><mo>)</mo></mrow></math>',
                  svgCaption: "開管與閉管空氣柱之基音與第一泛音位移駐波波形比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="開管與閉管駐波波形比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="212" height="196" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="248" y="42" width="212" height="196" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.4"/><line x1="46" y1="86" x2="206" y2="86" stroke="#475569" stroke-width="2"/><line x1="46" y1="126" x2="206" y2="126" stroke="#475569" stroke-width="2"/><path d="M 46 88 Q 126 124 206 88" fill="none" stroke="#2563eb" stroke-width="2"/><path d="M 46 124 Q 126 88 206 124" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/><circle cx="126" cy="106" r="3.5" fill="#dc2626"/><line x1="46" y1="164" x2="206" y2="164" stroke="#475569" stroke-width="2"/><line x1="46" y1="204" x2="206" y2="204" stroke="#475569" stroke-width="2"/><path d="M 46 166 Q 86 202 126 184 T 206 166" fill="none" stroke="#2563eb" stroke-width="2"/><path d="M 46 202 Q 86 166 126 184 T 206 202" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/><circle cx="86" cy="184" r="3.5" fill="#dc2626"/><circle cx="166" cy="184" r="3.5" fill="#dc2626"/><line x1="274" y1="86" x2="434" y2="86" stroke="#475569" stroke-width="2"/><line x1="274" y1="126" x2="434" y2="126" stroke="#475569" stroke-width="2"/><line x1="274" y1="86" x2="274" y2="126" stroke="#0f172a" stroke-width="3"/><path d="M 274 106 Q 354 88 434 88" fill="none" stroke="#0d9488" stroke-width="2"/><path d="M 274 106 Q 354 124 434 124" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3"/><circle cx="274" cy="106" r="3.5" fill="#dc2626"/><line x1="274" y1="164" x2="434" y2="164" stroke="#475569" stroke-width="2"/><line x1="274" y1="204" x2="434" y2="204" stroke="#475569" stroke-width="2"/><line x1="274" y1="164" x2="274" y2="204" stroke="#0f172a" stroke-width="3"/><path d="M 274 184 Q 327 156 381 184 Q 407 198 434 202" fill="none" stroke="#0d9488" stroke-width="2"/><path d="M 274 184 Q 327 212 381 184 Q 407 170 434 166" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3"/><circle cx="274" cy="184" r="3.5" fill="#dc2626"/><circle cx="381" cy="184" r="3.5" fill="#dc2626"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">開管 vs. 閉管空氣柱駐波（位移波表示）</text><text x="126" y="62" font-size="11.5" font-weight="700" fill="#1d4ed8">開管（兩端腹點 A）</text><text x="126" y="80" fill="#334155">基音 n=1：L = λ/2，f₁ = v/2L</text><text x="126" y="156" fill="#334155">第一泛音 n=2：L = λ，f₂ = 2f₁</text><text x="126" y="226" font-weight="700" fill="#1d4ed8">諧音比 1 : 2 : 3 : 4 ...</text><text x="354" y="62" font-size="11.5" font-weight="700" fill="#0f766e">閉管（閉端節點 N、開端腹點 A）</text><text x="354" y="80" fill="#334155">基音 n=1：L = λ/4，f₁ = v/4L</text><text x="354" y="156" fill="#334155">第一泛音 n=3：L = 3λ/4，f₃ = 3f₁</text><text x="354" y="226" font-weight="700" fill="#0f766e">僅奇數諧音 1 : 3 : 5 : 7 ...</text></g></svg>'
                },
                {
                  heading: "聲波的都卜勒效應（Doppler Effect）",
                  content:
                    "波源與觀察者沿連線相對接近時，觀察者測得的視頻率 f' 高於波源頻率 f；相對遠離時則較低。核心物理差異在於：「波源運動」會擠壓或拉長介質中的波長（λ' = (v ∓ v_s)/f）；「觀察者運動」則不改變波長，而是改變波相對於觀察者的速率（v ± v_o）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>f</mi><mo>′</mo></msup><mo>=</mo><mi>f</mi><mo>·</mo><mfrac><mrow><mi>v</mi><mo>±</mo><msub><mi>v</mi><mi>o</mi></msub></mrow><mrow><mi>v</mi><mo>∓</mo><msub><mi>v</mi><mi>s</mi></msub></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><mtext>分子＋／分母－表互相接近</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "向右移動的聲源使前方波前壓縮（波長變短、音調高）、後方波前拉長",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="聲波都卜勒效應波前壓縮示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="210" cy="134" r="82" fill="none" stroke="#93c5fd" stroke-width="1.6"/><circle cx="232" cy="134" r="56" fill="none" stroke="#60a5fa" stroke-width="1.8"/><circle cx="254" cy="134" r="30" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="272" cy="134" r="6" fill="#dc2626"/><line x1="278" y1="134" x2="314" y2="134" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-1-u1-s2-arr)"/><circle cx="80" cy="134" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/><circle cx="394" cy="134" r="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">都卜勒效應：移動聲源造成的波前不對稱</text><text x="296" y="122" font-weight="700" fill="#dc2626">v_s</text><text x="80" y="164" font-weight="700" fill="#0369a1">後方觀察者</text><text x="80" y="182" font-size="10.5" fill="#334155">波長拉長 λ\' &gt; λ</text><text x="80" y="198" font-size="10.5" fill="#0369a1">聽見音調變低 f\' &lt; f</text><text x="394" y="164" font-weight="700" fill="#b45309">前方觀察者</text><text x="394" y="182" font-size="10.5" fill="#334155">波長壓縮 λ\' &lt; λ</text><text x="394" y="198" font-size="10.5" fill="#b45309">聽見音調變高 f\' &gt; f</text><text x="240" y="240" font-size="10.5" fill="#475569">口訣：接近使 f\' 變大（分子＋、分母－）；遠離使 f\' 變小（分子－、分母＋）</text></g></svg>'
                }
              ],
              quickCheck:
                "閉管基音頻率為同長開管的一半；聲源與觀察者速率相同時，聲源靠近所造成的頻率升高幅度大於觀察者靠近。"
            },
            advanced: {
              focus: "解析拍頻與二維波疊加，並延伸探討 [超綱延伸] 衝擊波（音爆）與相對論都卜勒效應",
              keyPoints: [
                {
                  heading: "拍頻（Beats）與雙波源干涉節線",
                  content:
                    "兩頻率極為接近（f₁、f₂）的聲波疊加時，合成波的振幅會週期性強弱起伏，稱為「拍」，每秒聽見音量最大（或最小）的次數即為拍頻 f_beat = |f₁ − f₂|，常用於樂器調音。此外，兩同相點波源在平面干涉時，波程差 Δr = nλ 為腹線，Δr = (n − 1/2)λ 為節線。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>f</mi><mtext>beat</mtext></msub><mo>=</mo><mo>|</mo><msub><mi>f</mi><mn>1</mn></msub><mo>−</mo><msub><mi>f</mi><mn>2</mn></msub><mo>|</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Δ</mi><mi>r</mi><mo>=</mo><mo>(</mo><mi>n</mi><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo><mi>λ</mi><mspace width="0.3em"/><mtext>(節線)</mtext></mrow></math>',
                  svgCaption: "兩相近頻率波疊加形成之拍頻包絡線與拍週期 T_beat = 1 / |f₁ − f₂|",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拍頻合成波形與包絡線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="130" x2="444" y2="130" stroke="#94a3b8" stroke-width="1.2"/><path d="M 40 130 Q 100 54 160 130 Q 220 54 280 130 Q 340 54 400 130" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M 40 130 Q 100 206 160 130 Q 220 206 280 130 Q 340 206 400 130" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 4"/><path d="M 40 130 L 52 114 L 64 152 L 76 92 L 88 176 L 100 72 L 112 184 L 124 92 L 136 154 L 148 118 L 160 130 L 172 114 L 184 152 L 196 92 L 208 176 L 220 72 L 232 184 L 244 92 L 256 154 L 268 118 L 280 130 L 292 114 L 304 152 L 316 92 L 328 176 L 340 72 L 352 184 L 364 92 L 376 154 L 388 118 L 400 130" fill="none" stroke="#2563eb" stroke-width="1.8"/><line x1="100" y1="58" x2="220" y2="58" stroke="#0d9488" stroke-width="1.8"/><line x1="100" y1="52" x2="100" y2="64" stroke="#0d9488" stroke-width="1.8"/><line x1="220" y1="52" x2="220" y2="64" stroke="#0d9488" stroke-width="1.8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">拍頻（Beats）：相近頻率兩波疊加的振幅調變</text><text x="160" y="48" font-weight="700" fill="#0f766e">一個拍週期 T_beat = 1 / |f₁ − f₂|</text><text x="424" y="96" font-size="10.5" fill="#dc2626">包絡線</text><text x="240" y="218" fill="#334155">合成波平均頻率為 (f₁ + f₂) / 2，每秒響度起伏 |f₁ − f₂| 次</text><text x="240" y="238" font-size="10.5" fill="#475569">調音應用：若未知音叉與 440 Hz 標準音叉產生 3 Hz 拍頻，則頻率為 437 或 443 Hz</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 馬赫錐（音爆）與波動方程式",
                  isExtended: true,
                  content:
                    "[超綱延伸] 當聲源速率 v_s 超過介質聲速 v（馬赫數 M = v_s / v > 1）時，球面波前會在聲源後方疊加成圓錐狀的高壓衝擊波（馬赫錐），其半頂角滿足 sin θ = v / v_s = 1 / M。此外，一維無耗散弦波滿足線性波動偏微分方程式 ∂²y/∂t² = v² (∂²y/∂x²)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>sin</mo><mi>θ</mi><mo>=</mo><mfrac><mi>v</mi><msub><mi>v</mi><mi>s</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>M</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mfrac><mrow><msup><mo>∂</mo><mn>2</mn></msup><mi>y</mi></mrow><mrow><mo>∂</mo><msup><mi>t</mi><mn>2</mn></msup></mrow></mfrac><mo>=</mo><msup><mi>v</mi><mn>2</mn></msup><mfrac><mrow><msup><mo>∂</mo><mn>2</mn></msup><mi>y</mi></mrow><mrow><mo>∂</mo><msup><mi>x</mi><mn>2</mn></msup></mrow></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 超音速飛行器產生的馬赫錐與半頂角 sin θ = v / v_s 幾何關係",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="超音速馬赫錐幾何圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="130" cy="136" r="64" fill="none" stroke="#93c5fd" stroke-width="1.5"/><circle cx="210" cy="136" r="42" fill="none" stroke="#60a5fa" stroke-width="1.6"/><circle cx="290" cy="136" r="20" fill="none" stroke="#2563eb" stroke-width="1.8"/><line x1="366" y1="136" x2="108" y2="66" stroke="#7c3aed" stroke-width="2.4"/><line x1="366" y1="136" x2="108" y2="206" stroke="#7c3aed" stroke-width="2.4"/><line x1="130" y1="136" x2="366" y2="136" stroke="#475569" stroke-dasharray="4 3" stroke-width="1.4"/><line x1="130" y1="136" x2="147" y2="75" stroke="#0d9488" stroke-width="1.8"/><circle cx="366" cy="136" r="5" fill="#dc2626"/><line x1="372" y1="136" x2="424" y2="136" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-1-u1-a2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 超音速馬赫錐（音爆衝擊波）</text><text x="164" y="102" font-weight="700" fill="#0f766e">vt</text><text x="248" y="154" font-weight="700" fill="#334155">v_s · t</text><text x="312" y="128" font-weight="700" fill="#6d28d9">θ</text><text x="410" y="122" font-weight="700" fill="#dc2626">v_s &gt; v</text><text x="240" y="232" fill="#334155">直角三角形幾何：sin θ = (vt) / (v_s t) = v / v_s = 1 / M（馬赫數越高，錐角越尖）</text></g></svg>'
                }
              ],
              quickCheck:
                "馬赫數 M = 2 的戰機所產生的馬赫錐半頂角 θ 滿足 sin θ = 1/2，即 θ = 30°。"
            }
          },
          confusions: [
            {
              title: "行進波 vs. 駐波的相位與能量傳遞",
              compareTable: {
                headers: ["比較項目", "行進波", "駐波"],
                rows: [
                  ["各質點振幅", "所有質點振幅相同（無耗散）", "隨位置變化，節點恆為 0、腹點最大"],
                  ["相鄰質點相位", "相位隨位置連續落後", "同一波節區間內同相，跨過波節反相（差 π）"],
                  ["能量傳遞", "能量隨波前進方向淨傳遞", "能量侷限於相鄰兩波節間動位能互換，無淨傳遞"]
                ]
              },
              trapAlert:
                "駐波相鄰兩波節間距為 λ/2（不是 λ），且相鄰兩區間的質點振動方向永遠相反！"
            },
            {
              title: "空氣柱位移波 vs. 壓力波的節點與腹點",
              compareTable: {
                headers: ["管端位置", "空氣分子位移駐波", "空氣壓力（密度）變化駐波"],
                rows: [
                  ["閉口端", "位移節點（分子撞牆不動）", "壓力腹點（分子反覆擠壓膨脹）"],
                  ["開口端", "位移腹點（分子自由進出）", "壓力節點（壓力恆近大氣壓）"],
                  ["簡正頻率計算", "開管 n(v/2L)；閉管 奇數×(v/4L)", "兩者推得之共振頻率完全相同"]
                ]
              },
              trapAlert:
                "位移節點必為壓力腹點、位移腹點必為壓力節點！考題若問「閉口端為壓力節點或腹點」，答案是壓力腹點！"
            }
          ],
          questions: [
            {
              id: "phys-p3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理III・弦波波速",
              stem: "一條均勻細弦原受張力 F 拉緊，弦上橫波波速為 v。若將弦的張力增為原來的 4 倍，且改換成線密度為原來 1/4 的細弦，則新弦上的橫波波速變為原來的幾倍？",
              options: [
                { label: "A", text: "4 倍" },
                { label: "B", text: "2 倍" },
                { label: "C", text: "1 倍（不變）" },
                { label: "D", text: "8 倍" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "弦波波速公式為 v = √(F / μ)。",
                  "新張力 F' = 4F，新線密度 μ' = μ / 4，代入得 v' = √(4F / (μ/4)) = √(16 F / μ) = 4v。"
                ],
                conceptBasis: "弦波波速與張力平方根成正比、與線密度平方根成反比。",
                optionAnalysis: {
                  A: "正確：√(4 / (1/4)) = √16 = 4 倍。",
                  B: "錯誤：僅考慮張力或線密度其中一項的變化，忽略兩者同時加速波速。",
                  C: "錯誤：誤將線密度放在分子與張力相乘導致抵消。",
                  D: "錯誤：開根號計算錯誤，誤把 √16 算成 8。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理III・波的反射與透射",
              stem: "一條輕繩與一條重繩相連接，將一向上凸起的脈衝波由輕繩傳向重繩。當脈衝波通過兩繩交界處後，關於反射波與透射波的敘述何者正確？",
              options: [
                { label: "A", text: "反射波向上凸起，透射波向下凹陷" },
                { label: "B", text: "反射波向下凹陷，透射波向上凸起，且透射波波速較慢" },
                { label: "C", text: "反射波與透射波皆向下凹陷，且透射波頻率變小" },
                { label: "D", text: "反射波與透射波皆向上凸起，且透射波波長變長" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "輕繩進入重繩（疏入密）相當於遇固定端，反射波相位反轉 180°（向下凹陷）。",
                  "透射波永遠與入射波同相（向上凸起），且因重繩線密度較大，由 v = √(F/μ) 知波速變慢、波長變短，頻率則維持不變。"
                ],
                conceptBasis: "疏入密反射反相、透射恆同相；跨介質時頻率由波源決定不變。",
                optionAnalysis: {
                  A: "錯誤：反射與透射相位完全顛倒。",
                  B: "正確：輕入重反射反相（向下），透射同相（向上）且重繩波速較慢。",
                  C: "錯誤：透射波必與入射波同相，且跨介質頻率不變。",
                  D: "錯誤：輕入重時反射波必反相，且重繩波速慢導致波長變短。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・弦線駐波",
              stem: "一條長度為 1.2 m、兩端固定的均勻吉他弦，測得其相鄰兩個共振頻率分別為 360 Hz 與 480 Hz。則此吉他弦的基音頻率與弦上橫波波速分別為何？",
              options: [
                { label: "A", text: "基音 60 Hz，波速 144 m/s" },
                { label: "B", text: "基音 120 Hz，波速 144 m/s" },
                { label: "C", text: "基音 120 Hz，波速 288 m/s" },
                { label: "D", text: "基音 240 Hz，波速 576 m/s" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "兩端固定弦的簡正頻率為 f_n = n f₁，故相鄰兩共振頻率之差即為基音頻率：f₁ = 480 − 360 = 120 Hz。",
                  "基音波長 λ₁ = 2L = 2 × 1.2 = 2.4 m，因此弦上波速 v = f₁ λ₁ = 120 × 2.4 = 288 m/s。"
                ],
                conceptBasis: "兩端固定弦相鄰諧音頻率差 Δf = f₁ = v / (2L)。",
                optionAnalysis: {
                  A: "錯誤：基音誤取 120 Hz 的一半，忽略弦線具有所有整數倍諧音。",
                  B: "錯誤：計算波速時誤將基音波長當作 L（1.2 m）而非 2L（2.4 m）。",
                  C: "正確：f₁ = 120 Hz，v = 2 L f₁ = 2 × 1.2 × 120 = 288 m/s。",
                  D: "錯誤：基音誤算為 2Δf = 240 Hz。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・空氣柱共振",
              stem: "在聲速為 340 m/s 的空氣中，有一長度為 0.50 m 的閉管（一端封閉、一端開口）。若忽略管口修正，此閉管能產生共振的最低兩個頻率（基音與第一泛音）分別為何？",
              options: [
                { label: "A", text: "170 Hz、340 Hz" },
                { label: "B", text: "340 Hz、680 Hz" },
                { label: "C", text: "340 Hz、1020 Hz" },
                { label: "D", text: "170 Hz、510 Hz" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "閉管簡正頻率為 f_n = n v / (4L)，其中 n = 1, 3, 5...（僅奇數倍）。",
                  "基音（n = 1）：f₁ = 340 / (4 × 0.50) = 170 Hz。",
                  "第一泛音對應 n = 3：f₃ = 3 × 170 = 510 Hz。"
                ],
                conceptBasis: "閉管基音 L = λ/4，且僅存在奇數倍諧音（1 : 3 : 5）。",
                optionAnalysis: {
                  A: "錯誤：誤將閉管第一泛音當作 2 倍基音，混淆了開管與閉管。",
                  B: "錯誤：完全套用了開管公式 v / (2L) 與 2 倍諧音。",
                  C: "錯誤：基音誤用開管公式 340 Hz，雖乘以 3 倍仍錯誤。",
                  D: "正確：閉管基音 170 Hz，第一泛音為 3 倍基音 510 Hz。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・都卜勒效應",
              stem: "靜止空氣中聲速為 340 m/s。一輛救護車鳴笛發出頻率 640 Hz 的聲波，以 20 m/s 的速率直奔靜止於路旁的觀察者而來。此觀察者聽到的警笛視頻率為多少 Hz？",
              options: [
                { label: "A", text: "680 Hz" },
                { label: "B", text: "604 Hz" },
                { label: "C", text: "678 Hz" },
                { label: "D", text: "720 Hz" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "聲源以 v_s = 20 m/s 接近靜止觀察者（v_o = 0），套用都卜勒公式 f' = f · v / (v − v_s)。",
                  "代入數據：f' = 640 × 340 / (340 − 20) = 640 × (340 / 320) = 2 × 340 = 680 Hz。"
                ],
                conceptBasis: "聲源接近時分母減去 v_s，使波長壓縮、視頻率升高。",
                optionAnalysis: {
                  A: "正確：640 × 340 / 320 = 680 Hz。",
                  B: "錯誤：分母誤用相加（340 + 20 = 360），得到遠離時的低頻。",
                  C: "錯誤：誤將聲源速率當作觀察者速率，算成 640 × (360 / 340) ≈ 678 Hz。",
                  D: "錯誤：比例計算錯誤，誤增為 9/8 倍。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗素養・反射面都卜勒",
              stem: "承聲速 340 m/s 的靜止空氣，一蝙蝠以 20 m/s 的速率朝靜止山壁直線飛去，並發出 32 kHz 的超音波。蝙蝠接收到經山壁反射回來的回聲頻率為多少 kHz？",
              options: [
                { label: "A", text: "34 kHz" },
                { label: "B", text: "36 kHz" },
                { label: "C", text: "30 kHz" },
                { label: "D", text: "38 kHz" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "兩階段都卜勒效應：第一階段蝙蝠為接近靜止山壁的聲源，山壁接收（並反射）之頻率 f_wall = 32 × 340 / (340 − 20) = 34 kHz。",
                  "第二階段山壁為靜止聲源，蝙蝠為接近山壁的觀察者：f'' = f_wall × (340 + 20) / 340 = 34 × 360 / 340 = 36 kHz。"
                ],
                conceptBasis: "反射回聲須經兩次都卜勒效應：f'' = f · (v + v_b) / (v − v_b)。",
                optionAnalysis: {
                  A: "錯誤：僅計算了去程（山壁接收）的單次都卜勒頻移。",
                  B: "正確：32 × (340 + 20) / (340 − 20) = 32 × 360 / 320 = 36 kHz。",
                  C: "錯誤：公式正負號顛倒，算成遠離山壁的情況。",
                  D: "錯誤：分子分母加減速率誤加倍。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 拍頻調音",
              stem: "[超綱延伸] 小提琴手以頻率 440 Hz 的標準音叉為基準調音，同時撥動 A 弦時每秒聽到 4 次響度起伏（拍頻 4 Hz）。當琴手稍微「調緊」A 弦增加張力後，拍頻降為 2 Hz。則 A 弦原本的頻率為何？",
              options: [
                { label: "A", text: "444 Hz" },
                { label: "B", text: "442 Hz" },
                { label: "C", text: "436 Hz" },
                { label: "D", text: "438 Hz" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "由 f_beat = |f_A − 440| = 4 Hz，知 A 弦原本頻率可能為 436 Hz 或 444 Hz。",
                  "調緊琴弦使張力 F 增加，由 f₁ = (1/2L)√(F/μ) 知弦的頻率會升高。",
                  "升高後拍頻反而變小（由 4 Hz 降至 2 Hz），表示原本頻率低於 440 Hz，故原頻率為 436 Hz（調緊後升為 438 Hz）。"
                ],
                conceptBasis: "拍頻 f_beat = |f₁ − f₂| 搭配弦張力與頻率正相關判別高低。",
                optionAnalysis: {
                  A: "錯誤：若原為 444 Hz，調緊使頻率升高後會更遠離 440 Hz，拍頻應增加而非減小。",
                  B: "錯誤：此為高於標準音且拍頻 2 Hz 之值，不符初始拍頻 4 Hz。",
                  C: "正確：436 Hz 調緊升高為 438 Hz，與 440 Hz 的拍頻由 4 Hz 降為 2 Hz。",
                  D: "錯誤：438 Hz 是調緊之後的新頻率，非原本頻率。"
                }
              }
            },
            {
              id: "phys-p3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 馬赫錐",
              stem: "[超綱延伸] 一架超音速戰機在固定高度水平等速飛行，聲速為 340 m/s。若地面雷達測得該戰機所產生的馬赫錐半頂角為 30°，則戰機的飛行速率為多少 m/s？",
              options: [
                { label: "A", text: "170 m/s" },
                { label: "B", text: "392 m/s" },
                { label: "C", text: "589 m/s" },
                { label: "D", text: "680 m/s" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "馬赫錐半頂角 θ 滿足 sin θ = v / v_s。",
                  "代入 θ = 30°（sin 30° = 0.5）與 v = 340 m/s，得 v_s = v / sin 30° = 340 / 0.5 = 680 m/s（即 2 馬赫）。"
                ],
                conceptBasis: "馬赫錐幾何關係 sin θ = v / v_s = 1 / M。",
                optionAnalysis: {
                  A: "錯誤：誤將 v 乘以 sin 30°，得到低於聲速的不合理結果。",
                  B: "錯誤：誤用 cos 30° 去除聲速（340 / 0.866 ≈ 392 m/s）。",
                  C: "錯誤：誤用 tan 30° 去除聲速（340 / 0.577 ≈ 589 m/s）。",
                  D: "正確：v_s = 340 / sin 30° = 680 m/s。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p3-1-u2  Ch2 幾何光學：反射、折射與透鏡成像
           ================================================================== */
        {
          id: "p3-1-u2",
          gradeId: "p3",
          gradeLabel: "高三",
          semesterId: "p3-1",
          semesterLabel: "三上",
          bookLabel: "選修物理III",
          track: "選修III",
          code: "Ch2",
          title: "幾何光學：反射、折射與透鏡成像",
          subtitle: "司乃耳折射定律、視深與全反射、薄透鏡成像公式、球面鏡與光學儀器",
          examTags: ["分科必考", "司乃耳定律", "全反射與光纖", "薄透鏡成像"],
          summary:
            "以光線近似探討光的反射與折射定律，推導司乃耳定律與視深公式，並分析光由光密進入光疏介質時的全反射臨界角條件（光纖原理）；進一步建立凸／凹透鏡與球面鏡的成像公式、橫向放大率正負號規則，以及顯微鏡、望遠鏡等光學儀器的運作機制。",
          lessons: {
            basic: {
              focus: "熟練司乃耳折射定律與折射率定義，掌握全反射發生的兩大必要條件與臨界角計算",
              keyPoints: [
                {
                  heading: "折射率與司乃耳定律（Snell's Law）",
                  content:
                    "介質的絕對折射率 n 定義為真空光速 c 與介質中光速 v 之比值（n = c / v ≥ 1）。光跨介質折射時頻率不變，波長縮短為 λ = λ₀ / n。入射角 θ₁ 與折射角 θ₂（皆為光線與法線之夾角）滿足司乃耳定律 n₁ sin θ₁ = n₂ sin θ₂。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>n</mi><mo>=</mo><mfrac><mi>c</mi><mi>v</mi></mfrac><mo>=</mo><mfrac><msub><mi>λ</mi><mn>0</mn></msub><mi>λ</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>n</mi><mn>1</mn></msub><mo>sin</mo><msub><mi>θ</mi><mn>1</mn></msub><mo>=</mo><msub><mi>n</mi><mn>2</mn></msub><mo>sin</mo><msub><mi>θ</mi><mn>2</mn></msub></mrow></math>',
                  svgCaption: "光線由光疏介質（n₁）進入光密介質（n₂ > n₁）時偏向法線折射之光路圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="司乃耳折射定律光路示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-1-u2-b1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="132" width="432" height="104" rx="4" fill="#e0f2fe"/><line x1="24" y1="132" x2="456" y2="132" stroke="#0284c7" stroke-width="2"/><line x1="240" y1="44" x2="240" y2="232" stroke="#64748b" stroke-dasharray="5 4" stroke-width="1.4"/><line x1="120" y1="54" x2="236" y2="129" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p3-1-u2-b1-arr)"/><line x1="240" y1="132" x2="306" y2="224" stroke="#0d9488" stroke-width="2.4" marker-end="url(#phys-p3-1-u2-b1-arrG)"/><path d="M 240 94 A 38 38 0 0 0 208 111" fill="none" stroke="#2563eb" stroke-width="1.6"/><path d="M 240 174 A 42 42 0 0 0 264 166" fill="none" stroke="#0d9488" stroke-width="1.6"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">司乃耳定律：n₁ sin θ₁ ＝ n₂ sin θ₂</text><text x="86" y="72" font-weight="700" fill="#1d4ed8">介質 1（光疏 n₁）</text><text x="86" y="160" font-weight="700" fill="#0369a1">介質 2（光密 n₂ &gt; n₁）</text><text x="218" y="88" font-weight="700" fill="#2563eb">θ₁</text><text x="260" y="190" font-weight="700" fill="#0d9488">θ₂</text><text x="270" y="58" font-size="10.5" fill="#475569">法線</text><text x="378" y="88" fill="#334155">光疏 → 光密：偏向法線</text><text x="378" y="106" font-size="10.5" fill="#475569">θ₂ &lt; θ₁，v₂ &lt; v₁，λ₂ &lt; λ₁</text></g></svg>'
                },
                {
                  heading: "全反射（Total Internal Reflection）與光纖",
                  content:
                    "全反射僅發生在兩條件同時成立時：① 光線由「光密介質」射向「光疏介質」（n₁ > n₂）；② 入射角大於臨界角（θ₁ > θ_c）。當折射角達 90° 時對應臨界角 sin θ_c = n₂ / n₁。光纖通訊即利用纖核折射率高於包覆層，使光訊號在纖核內連續全反射低耗損傳輸。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>sin</mo><msub><mi>θ</mi><mi>c</mi></msub><mo>=</mo><mfrac><msub><mi>n</mi><mtext>疏</mtext></msub><msub><mi>n</mi><mtext>密</mtext></msub></mfrac><mspace width="0.8em"/><mo>(</mo><msub><mi>n</mi><mtext>密</mtext></msub><mo>&gt;</mo><msub><mi>n</mi><mtext>疏</mtext></msub><mo>)</mo></mrow></math>',
                  svgCaption: "入射角小於、等於與大於臨界角 θ_c 時的折射與全反射光路比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全反射與臨界角光路示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u2-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-1-u2-b2-arrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#d97706"/></marker><marker id="phys-p3-1-u2-b2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="132" width="440" height="106" rx="4" fill="#dbeafe"/><line x1="20" y1="132" x2="460" y2="132" stroke="#1d4ed8" stroke-width="2"/><line x1="110" y1="54" x2="110" y2="226" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="240" y1="54" x2="240" y2="226" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="370" y1="54" x2="370" y2="226" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="80" y1="216" x2="108" y2="136" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p3-1-u2-b2-arrB)"/><line x1="110" y1="132" x2="158" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p3-1-u2-b2-arrB)"/><line x1="184" y1="216" x2="237" y2="136" stroke="#d97706" stroke-width="2" marker-end="url(#phys-p3-1-u2-b2-arrO)"/><line x1="240" y1="132" x2="304" y2="132" stroke="#d97706" stroke-width="2.2" marker-end="url(#phys-p3-1-u2-b2-arrO)"/><line x1="296" y1="216" x2="366" y2="136" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-1-u2-b2-arrR)"/><line x1="370" y1="132" x2="440" y2="212" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-1-u2-b2-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">全反射條件：光密 → 光疏，且 θ₁ &gt; θ_c</text><text x="58" y="64" fill="#475569">光疏 n₂</text><text x="58" y="152" fill="#1d4ed8">光密 n₁</text><text x="110" y="232" font-weight="700" fill="#2563eb">θ₁ &lt; θ_c：折射</text><text x="240" y="232" font-weight="700" fill="#b45309">θ₁ = θ_c：掠射 90°</text><text x="370" y="232" font-weight="700" fill="#b91c1c">θ₁ &gt; θ_c：全反射</text></g></svg>'
                }
              ],
              quickCheck:
                "光由空氣射入水或玻璃「絕對不會」發生全反射，因為折射率由小到大會偏向法線。"
            },
            standard: {
              focus: "熟練薄透鏡與球面鏡高斯成像公式、正負號規約、橫向放大率與視深計算",
              keyPoints: [
                {
                  heading: "薄透鏡成像公式與正負號規約",
                  content:
                    "在近軸光線近似下，物距 p、像距 q 與焦距 f 滿足 1/p + 1/q = 1/f，橫向放大率 m = −q / p。規約如下：會聚透鏡（凸透鏡）f > 0，發散透鏡（凹透鏡）f < 0；實像 q > 0（與物異側、倒立 m < 0），虛像 q < 0（與物同側、正立 m > 0）。凹透鏡對實物恆成正立縮小虛像。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mn>1</mn><mi>p</mi></mfrac><mo>+</mo><mfrac><mn>1</mn><mi>q</mi></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>m</mi><mo>=</mo><mfrac><msub><mi>h</mi><mi>i</mi></msub><msub><mi>h</mi><mi>o</mi></msub></mfrac><mo>=</mo><mo>−</mo><mfrac><mi>q</mi><mi>p</mi></mfrac></mrow></math>',
                  svgCaption: "凸透鏡三條主光線（平行主軸、過光心、過焦點）作圖與實像成像幾何",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凸透鏡成像主光線作圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u2-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-1-u2-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="24" y1="136" x2="456" y2="136" stroke="#64748b" stroke-width="1.4"/><ellipse cx="230" cy="136" rx="10" ry="74" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="150" cy="136" r="3.5" fill="#0f172a"/><circle cx="310" cy="136" r="3.5" fill="#0f172a"/><circle cx="70" cy="136" r="3" fill="#64748b"/><circle cx="390" cy="136" r="3" fill="#64748b"/><line x1="90" y1="136" x2="90" y2="82" stroke="#0f172a" stroke-width="2.6" marker-end="url(#phys-p3-1-u2-s1-arrB)"/><line x1="90" y1="82" x2="230" y2="82" stroke="#2563eb" stroke-width="1.6"/><line x1="230" y1="82" x2="416" y2="208" stroke="#2563eb" stroke-width="1.6"/><line x1="90" y1="82" x2="416" y2="208" stroke="#0d9488" stroke-width="1.6"/><line x1="90" y1="82" x2="230" y2="208" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="230" y1="208" x2="416" y2="208" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="416" y1="136" x2="416" y2="204" stroke="#dc2626" stroke-width="2.6" marker-end="url(#phys-p3-1-u2-s1-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">薄凸透鏡主光線作圖（f &lt; p &lt; 2f 成倒立放大實像）</text><text x="90" y="70" font-weight="700" fill="#1d4ed8">物體 (h_o)</text><text x="150" y="154" font-weight="700" fill="#0f172a">F</text><text x="310" y="154" font-weight="700" fill="#0f172a">F\'</text><text x="70" y="154" fill="#475569">2F</text><text x="390" y="126" fill="#475569">2F\'</text><text x="416" y="226" font-weight="700" fill="#dc2626">倒立實像 (h_i)</text><text x="230" y="244" fill="#334155">1/p + 1/q = 1/f；若 p &gt; 2f 成倒立縮小實像，p &lt; f 成正立放大虛像</text></g></svg>'
                },
                {
                  heading: "視深公式與面鏡成像",
                  content:
                    "沿法線附近俯視水下物體（近軸小角度近似 sin θ ≈ tan θ），觀察者所見視深 d' 與實深 d 滿足 d' / d = n_觀 / n_物（水中看空中則視高變高）。對球面鏡而言，焦距 f = R / 2（凹面鏡 f > 0 為會聚、凸面鏡 f < 0 為發散），同樣適用 1/p + 1/q = 1/f，但實像位於鏡前（q > 0）、虛像位於鏡後（q < 0）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><msup><mi>d</mi><mo>′</mo></msup><mi>d</mi></mfrac><mo>=</mo><mfrac><msub><mi>n</mi><mtext>觀</mtext></msub><msub><mi>n</mi><mtext>物</mtext></msub></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>f</mi><mtext>面鏡</mtext></msub><mo>=</mo><mfrac><mi>R</mi><mn>2</mn></mfrac></mrow></math>',
                  svgCaption: "由空氣俯視水中物體時因折射偏離法線導致視深變淺（d' = d / n）之幾何圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="視深與實深折射幾何示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="106" width="432" height="130" rx="4" fill="#e0f2fe"/><line x1="24" y1="106" x2="456" y2="106" stroke="#0284c7" stroke-width="2"/><line x1="160" y1="106" x2="160" y2="218" stroke="#64748b" stroke-dasharray="4 3"/><circle cx="160" cy="214" r="6" fill="#1d4ed8"/><circle cx="160" cy="184" r="6" fill="#dc2626" fill-opacity="0.75"/><line x1="160" y1="214" x2="214" y2="106" stroke="#2563eb" stroke-width="2"/><line x1="214" y1="106" x2="274" y2="54" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p3-1-u2-s2-arr)"/><line x1="214" y1="106" x2="160" y2="184" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/><line x1="120" y1="106" x2="120" y2="214" stroke="#1d4ed8" stroke-width="1.6"/><line x1="138" y1="106" x2="138" y2="184" stroke="#dc2626" stroke-width="1.6"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">近軸視深公式：d\' / d ＝ n_觀 / n_物</text><text x="294" y="58" font-weight="700" fill="#1d4ed8">眼睛（空氣 n = 1）</text><text x="104" y="164" font-weight="700" fill="#1d4ed8">實深 d</text><text x="148" y="148" font-size="10" font-weight="700" fill="#dc2626">d\'</text><text x="218" y="218" font-weight="700" fill="#1d4ed8">實物（水中 n = 4/3）</text><text x="224" y="186" font-weight="700" fill="#dc2626">虛像（視深 3/4 d）</text><text x="366" y="168" fill="#334155">水下物體看起來較淺</text><text x="366" y="188" font-size="10.5" fill="#475569">反之，潛水員看空中鳥類</text><text x="366" y="206" font-size="10.5" fill="#0369a1">視高變高（h\' = n · h）</text></g></svg>'
                }
              ],
              quickCheck:
                "凸透鏡成像中，物體與實像的最短距離為 4f（發生在 p = q = 2f 時）；遮住透鏡上半部仍可成完整像，僅亮度減半。"
            },
            advanced: {
              focus: "運用造鏡者公式與組合透鏡分析光學儀器，並延伸 [超綱延伸] 色像差與費馬最短時間原理",
              keyPoints: [
                {
                  heading: "複式顯微鏡與克卜勒望遠鏡之成像光路",
                  content:
                    "複式顯微鏡由短焦距物鏡與目鏡組成：物體置於物鏡 f_o 至 2f_o 之間，先成倒立放大實像於目鏡焦點內，再經目鏡放大為倒立放大虛像（總放大率 M = m_o × M_e）。天文望遠鏡則由長焦距物鏡將遠處天體成實像於焦平面，再經短焦距目鏡觀察，無窮遠成像時角放大率 M = f_o / f_e，鏡筒長 L = f_o + f_e。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>M</mi><mtext>望遠鏡</mtext></msub><mo>=</mo><mfrac><msub><mi>f</mi><mi>o</mi></msub><msub><mi>f</mi><mi>e</mi></msub></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>L</mi><mtext>筒長</mtext></msub><mo>=</mo><msub><mi>f</mi><mi>o</mi></msub><mo>+</mo><msub><mi>f</mi><mi>e</mi></msub></mrow></math>',
                  svgCaption: "克卜勒天文望遠鏡物鏡與目鏡共焦點配置及鏡筒長度 L = f_o + f_e",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="克卜勒望遠鏡光路示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="24" y1="132" x2="456" y2="132" stroke="#64748b" stroke-width="1.3"/><ellipse cx="110" cy="132" rx="9" ry="64" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><ellipse cx="370" cy="132" rx="7" ry="44" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/><line x1="34" y1="84" x2="110" y2="96" stroke="#2563eb" stroke-width="1.6"/><line x1="34" y1="120" x2="110" y2="132" stroke="#2563eb" stroke-width="1.6"/><line x1="110" y1="96" x2="300" y2="162" stroke="#2563eb" stroke-width="1.6"/><line x1="110" y1="132" x2="300" y2="162" stroke="#2563eb" stroke-width="1.6"/><line x1="300" y1="132" x2="300" y2="162" stroke="#dc2626" stroke-width="2.4"/><line x1="300" y1="162" x2="370" y2="162" stroke="#0d9488" stroke-width="1.6"/><line x1="300" y1="162" x2="370" y2="132" stroke="#0d9488" stroke-width="1.6"/><line x1="370" y1="162" x2="444" y2="130" stroke="#0d9488" stroke-width="1.6"/><line x1="370" y1="132" x2="444" y2="100" stroke="#0d9488" stroke-width="1.6"/><line x1="110" y1="210" x2="300" y2="210" stroke="#2563eb" stroke-width="1.6"/><line x1="300" y1="210" x2="370" y2="210" stroke="#0d9488" stroke-width="1.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">克卜勒天文望遠鏡：物鏡焦點與目鏡焦點重合</text><text x="110" y="60" font-weight="700" fill="#1d4ed8">物鏡（長焦 f_o）</text><text x="370" y="78" font-weight="700" fill="#0f766e">目鏡（短焦 f_e）</text><text x="300" y="180" font-weight="700" fill="#dc2626">中間實像</text><text x="205" y="228" font-weight="700" fill="#1d4ed8">f_o</text><text x="335" y="228" font-weight="700" fill="#0f766e">f_e</text><text x="240" y="246" fill="#475569">平行入射 → 平行出射（無窮遠成倒立虛像），角放大率 M = f_o / f_e</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 造鏡者公式與費馬原理",
                  isExtended: true,
                  content:
                    "[超綱延伸] 折射率為 n_L 的薄透鏡置於折射率 n_m 介質中，其焦距滿足造鏡者公式 1/f = (n_L/n_m − 1)(1/R₁ − 1/R₂)。若將玻璃凸透鏡浸入水中（n_m 變大），焦距會變長；若 n_m > n_L，凸透鏡甚至轉變為發散透鏡！此外，反射與折射定律皆可由費馬「光走光程（時間）極值路徑」原理統一推導。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mn>1</mn><mi>f</mi></mfrac><mo>=</mo><mo>(</mo><mfrac><msub><mi>n</mi><mi>L</mi></msub><msub><mi>n</mi><mi>m</mi></msub></mfrac><mo>−</mo><mn>1</mn><mo>)</mo><mo>(</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>1</mn></msub></mfrac><mo>−</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>2</mn></msub></mfrac><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 同一玻璃凸透鏡在空氣、水中與高折射率液體中的焦距變化",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="造鏡者公式與介質折射率影響示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="136" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="172" y="44" width="136" height="190" rx="8" fill="#e0f2fe" stroke="#0284c7"/><rect x="324" y="44" width="136" height="190" rx="8" fill="#faf5ff" stroke="#7c3aed"/><ellipse cx="76" cy="136" rx="8" ry="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/><line x1="30" y1="112" x2="76" y2="112" stroke="#2563eb" stroke-width="1.6"/><line x1="76" y1="112" x2="136" y2="136" stroke="#2563eb" stroke-width="1.6"/><line x1="30" y1="160" x2="76" y2="160" stroke="#2563eb" stroke-width="1.6"/><line x1="76" y1="160" x2="136" y2="136" stroke="#2563eb" stroke-width="1.6"/><ellipse cx="222" cy="136" rx="8" ry="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/><line x1="182" y1="112" x2="222" y2="112" stroke="#0284c7" stroke-width="1.6"/><line x1="222" y1="112" x2="298" y2="136" stroke="#0284c7" stroke-width="1.6"/><line x1="182" y1="160" x2="222" y2="160" stroke="#0284c7" stroke-width="1.6"/><line x1="222" y1="160" x2="298" y2="136" stroke="#0284c7" stroke-width="1.6"/><ellipse cx="378" cy="136" rx="8" ry="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/><line x1="334" y1="112" x2="378" y2="112" stroke="#7c3aed" stroke-width="1.6"/><line x1="378" y1="112" x2="446" y2="90" stroke="#7c3aed" stroke-width="1.6"/><line x1="334" y1="160" x2="378" y2="160" stroke="#7c3aed" stroke-width="1.6"/><line x1="378" y1="160" x2="446" y2="182" stroke="#7c3aed" stroke-width="1.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 造鏡者公式：環境介質改變透鏡焦距</text><text x="88" y="66" font-weight="700" fill="#1d4ed8">空氣中 n_m = 1.0</text><text x="88" y="206" fill="#334155">n_L = 1.5 &gt; n_m</text><text x="88" y="222" font-weight="700" fill="#1d4ed8">會聚（焦距 f）</text><text x="240" y="66" font-weight="700" fill="#0369a1">水中 n_m = 1.33</text><text x="240" y="206" fill="#334155">折射率差變小</text><text x="240" y="222" font-weight="700" fill="#0369a1">會聚變弱（約 4f）</text><text x="392" y="66" font-weight="700" fill="#6d28d9">高密液 n_m = 1.7</text><text x="392" y="206" fill="#334155">n_L &lt; n_m（負值）</text><text x="392" y="222" font-weight="700" fill="#6d28d9">反轉為發散透鏡！</text></g></svg>'
                }
              ],
              quickCheck:
                "玻璃對紫光的折射率大於紅光，因此同一凸透鏡對紫光的焦距較短（造成軸向色像差）。"
            }
          },
          confusions: [
            {
              title: "凸透鏡 vs. 凹透鏡與凹面鏡 vs. 凸面鏡之會聚發散對應",
              compareTable: {
                headers: ["光學元件", "焦距符號 f", "成像特性（對實物）"],
                rows: [
                  ["凸透鏡（折射）／凹面鏡（反射）", "f > 0（會聚）", "可成倒立實像（放大、等大、縮小）或正立放大虛像"],
                  ["凹透鏡（折射）／凸面鏡（反射）", "f < 0（發散）", "永遠僅成「正立縮小虛像」"]
                ]
              },
              trapAlert:
                "透鏡與面鏡的凹凸性質正好相反：會聚的是「凸透鏡」與「凹面鏡」，發散的是「凹透鏡」與「凸面鏡」！"
            },
            {
              title: "近視眼與遠視眼的成因與矯正鏡片",
              compareTable: {
                headers: ["視力異常", "光學成因", "矯正鏡片與原理"],
                rows: [
                  ["近視眼", "眼球過長或水晶體折光過強，遠物成像於視網膜「前方」", "配戴凹透鏡（發散），將像向後推至視網膜上"],
                  ["遠視眼／老花眼", "眼球過短或水晶體調節不足，近物成像於視網膜「後方」", "配戴凸透鏡（會聚），將像向前拉至視網膜上"]
                ]
              },
              trapAlert:
                "判斷口訣：「近前凹、遠後凸」——近視成像在視網膜前、用凹透鏡；遠視成像在視網膜後、用凸透鏡。"
            }
          ],
          questions: [
            {
              id: "phys-p3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理III・司乃耳定律",
              stem: "一束單色光由空氣（n₁ = 1）以 60° 入射角射向某透明玻璃平板，測得玻璃內的折射角為 30°。則此玻璃的折射率為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "√3" },
                { label: "C", text: "√2" },
                { label: "D", text: "1.5" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "套用司乃耳定律：n₁ sin θ₁ = n₂ sin θ₂。",
                  "1 × sin 60° = n₂ × sin 30° ⇒ (√3 / 2) = n₂ × (1 / 2) ⇒ n₂ = √3 ≈ 1.732。"
                ],
                conceptBasis: "司乃耳折射定律 n₁ sin θ₁ = n₂ sin θ₂。",
                optionAnalysis: {
                  A: "錯誤：誤以角度比 60° / 30° = 2 直接當作折射率。",
                  B: "正確：sin 60° / sin 30° = (√3/2) / (1/2) = √3。",
                  C: "錯誤：三角函數值記錯，誤將 sin 60° 當作 √2 / 2。",
                  D: "錯誤：僅憑常見玻璃折射率猜測，未依題給角度計算。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理III・全反射臨界角",
              stem: "某透明液體的折射率為 √2，置於空氣（n = 1）中。光線由該液體內部射向液面時，發生全反射的臨界角 θ_c 為何？",
              options: [
                { label: "A", text: "30°" },
                { label: "B", text: "60°" },
                { label: "C", text: "45°" },
                { label: "D", text: "53°" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "光由光密（n = √2）射向光疏（n = 1），臨界角滿足 sin θ_c = n_疏 / n_密。",
                  "sin θ_c = 1 / √2 = √2 / 2，故 θ_c = 45°。"
                ],
                conceptBasis: "全反射臨界角公式 sin θ_c = n₂ / n₁（n₁ > n₂）。",
                optionAnalysis: {
                  A: "錯誤：對應 sin θ_c = 1/2（即 n = 2）。",
                  B: "錯誤：對應 sin θ_c = √3 / 2（即 n = 2/√3）。",
                  C: "正確：sin θ_c = 1 / √2 ⇒ θ_c = 45°。",
                  D: "錯誤：對應 sin θ_c = 4/5（即 n = 1.25）。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・薄凸透鏡成像",
              stem: "將一高 4 cm 的蠟燭置於焦距為 20 cm 的薄凸透鏡前方 30 cm 處。關於此蠟燭所成之像，下列敘述何者正確？",
              options: [
                { label: "A", text: "像距為 60 cm，為倒立實像，像高 8 cm" },
                { label: "B", text: "像距為 12 cm，為倒立實像，像高 1.6 cm" },
                { label: "C", text: "像距為 60 cm，為正立虛像，像高 8 cm" },
                { label: "D", text: "像距為 30 cm，為倒立實像，像高 4 cm" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "代入薄透鏡公式 1/p + 1/q = 1/f：1/30 + 1/q = 1/20 ⇒ 1/q = 1/20 − 1/30 = 1/60 ⇒ q = +60 cm（實像）。",
                  "放大率 m = −q / p = −60 / 30 = −2（倒立放大 2 倍），故像高 = 2 × 4 = 8 cm。"
                ],
                conceptBasis: "薄透鏡高斯公式 1/p + 1/q = 1/f 與放大率 m = −q / p。",
                optionAnalysis: {
                  A: "正確：q = +60 cm，m = −2，倒立放大實像且高 8 cm。",
                  B: "錯誤：誤將 1/20 與 1/30 相加得 1/q = 1/12。",
                  C: "錯誤：q 為正值表示在透鏡異側成倒立實像，非正立虛像。",
                  D: "錯誤：此為 p = 2f = 40 cm 時才會出現的等大實像。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・凹透鏡成像",
              stem: "將一物體置於焦距量值為 15 cm 的薄凹透鏡前方 30 cm 處。則所成像的位置與放大率分別為何？",
              options: [
                { label: "A", text: "透鏡異側 30 cm 處，倒立等大實像" },
                { label: "B", text: "透鏡同側 30 cm 處，正立等大虛像" },
                { label: "C", text: "透鏡異側 10 cm 處，倒立縮小實像" },
                { label: "D", text: "透鏡同側 10 cm 處，正立縮小 1/3 倍虛像" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "凹透鏡焦距取負值 f = −15 cm，物距 p = 30 cm。",
                  "1/q = 1/f − 1/p = −1/15 − 1/30 = −3/30 = −1/10 ⇒ q = −10 cm（負號代表與物同側之虛像）。",
                  "放大率 m = −q / p = −(−10) / 30 = +1/3（正立縮小 1/3 倍）。"
                ],
                conceptBasis: "凹透鏡 f < 0，對實物恆於同側成正立縮小虛像。",
                optionAnalysis: {
                  A: "錯誤：誤將凹透鏡焦距代成正值 +15 cm（當成凸透鏡計算）。",
                  B: "錯誤：焦距與物距符號處理錯誤。",
                  C: "錯誤：像距量值雖為 10 cm，但負號代表同側虛像而非異側實像。",
                  D: "正確：q = −10 cm（同側），m = +1/3（正立縮小虛像）。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・視深計算",
              stem: "一清澈泳池實際水深為 2.4 m，水的折射率為 4/3。若救生員由池畔近乎垂直水面往下看池底磁磚，感覺池底距離水面的視深約為多少 m？",
              options: [
                { label: "A", text: "3.2 m" },
                { label: "B", text: "1.8 m" },
                { label: "C", text: "1.6 m" },
                { label: "D", text: "2.0 m" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "近軸視深公式：d' = d × (n_觀 / n_物)。",
                  "代入 d = 2.4 m、n_觀 = 1（空氣）、n_物 = 4/3（水），得 d' = 2.4 × (3/4) = 1.8 m。"
                ],
                conceptBasis: "由光疏看光密介質內物體時視深變淺：d' = d / n。",
                optionAnalysis: {
                  A: "錯誤：公式分子分母顛倒，算成 2.4 × (4/3) = 3.2 m。",
                  B: "正確：2.4 ÷ (4/3) = 1.8 m。",
                  C: "錯誤：誤將水的折射率當作 1.5（玻璃）計算。",
                  D: "錯誤：比例估算不精確。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗素養・光纖通訊",
              stem: "某階躍式光纖由折射率 n₁ = 1.50 的玻璃纖核與外層折射率 n₂ = 1.20 的包覆層組成。光線在纖核內部行進並射向纖核與包覆層的交界面時，欲保證光訊號發生全反射，光線與交界面「法線」的夾角 θ 至少需大於多少度？（已知 sin 53° ≈ 0.80，sin 37° ≈ 0.60）",
              options: [
                { label: "A", text: "53°" },
                { label: "B", text: "37°" },
                { label: "C", text: "42°" },
                { label: "D", text: "30°" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "纖核至包覆層交界面的全反射臨界角滿足 sin θ_c = n₂ / n₁ = 1.20 / 1.50 = 0.80。",
                  "查題給數據 sin 53° ≈ 0.80，故臨界角為 53°，入射角須大於 53° 才能發生全反射。"
                ],
                conceptBasis: "光纖全反射臨界角由纖核與包覆層之相對折射率決定：sin θ_c = n₂ / n₁。",
                optionAnalysis: {
                  A: "正確：sin θ_c = 1.20 / 1.50 = 0.80 ⇒ θ_c ≈ 53°。",
                  B: "錯誤：37° 為與交界面本身之最大夾角（餘角），非與法線夾角。",
                  C: "錯誤：此為玻璃對空氣（n₂ = 1.0）時的臨界角，忽略了包覆層折射率 1.20。",
                  D: "錯誤：誤算比值為 0.50。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 造鏡者公式",
              stem: "[超綱延伸] 一枚折射率為 1.5 的雙凸玻璃透鏡，在空氣（n = 1.0）中測得焦距為 15 cm。若將此透鏡完全浸入折射率為 4/3 的清水中，其在水中的新焦距變為多少 cm？",
              options: [
                { label: "A", text: "20 cm" },
                { label: "B", text: "30 cm" },
                { label: "C", text: "60 cm" },
                { label: "D", text: "−60 cm" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "由造鏡者公式 1/f = (n_L/n_m − 1)(1/R₁ − 1/R₂)，同一透鏡的幾何因子 (1/R₁ − 1/R₂) 不變。",
                  "故 f_水 / f_空 = (n_L/1 − 1) / (n_L/n_水 − 1) = (1.5 − 1) / (1.5 / (4/3) − 1) = 0.5 / (1.125 − 1) = 0.5 / 0.125 = 4。",
                  "因此 f_水 = 4 × 15 = 60 cm。"
                ],
                conceptBasis: "造鏡者公式顯示透鏡焦距反比於 (n_L / n_m − 1)。",
                optionAnalysis: {
                  A: "錯誤：誤直接將空氣焦距乘以水的折射率 4/3。",
                  B: "錯誤：誤將相對折射率差算錯為原來的一半。",
                  C: "正確：0.5 / (9/8 − 1) = 4 倍，故焦距由 15 cm 增為 60 cm。",
                  D: "錯誤：因玻璃折射率 1.5 仍大於水的 4/3，透鏡仍保持會聚（正焦距）。"
                }
              }
            },
            {
              id: "phys-p3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 望遠鏡與鏡筒長",
              stem: "[超綱延伸] 一架克卜勒天文望遠鏡的物鏡焦距為 90 cm、目鏡焦距為 3 cm。當觀測極遠處的月球且使最終虛像成於無窮遠處（眼睛最放鬆狀態）時，物鏡與目鏡間的鏡筒長度與角放大率量值分別為何？",
              options: [
                { label: "A", text: "鏡筒長 87 cm，角放大率 30 倍" },
                { label: "B", text: "鏡筒長 93 cm，角放大率 270 倍" },
                { label: "C", text: "鏡筒長 90 cm，角放大率 30 倍" },
                { label: "D", text: "鏡筒長 93 cm，角放大率 30 倍" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "無窮遠入射之平行光經物鏡會聚於物鏡焦平面（距物鏡 f_o = 90 cm）。",
                  "欲經目鏡再次平行出射（成像無窮遠），該中間實像須恰好落在目鏡焦點上，故鏡筒長 L = f_o + f_e = 90 + 3 = 93 cm。",
                  "角放大率量值 M = f_o / f_e = 90 / 3 = 30 倍。"
                ],
                conceptBasis: "克卜勒望遠鏡無窮遠成像條件：L = f_o + f_e，M = f_o / f_e。",
                optionAnalysis: {
                  A: "錯誤：L = f_o − f_e 為伽利略望遠鏡（凹透鏡目鏡）的鏡筒長度。",
                  B: "錯誤：角放大率誤將兩焦距相乘（90 × 3）而非相除。",
                  C: "錯誤：遺漏了目鏡焦距 3 cm 的距離。",
                  D: "正確：鏡筒長 90 + 3 = 93 cm，角放大率 90 / 3 = 30 倍。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p3-1-u3  Ch3 物理光學：干涉、繞射與偏振
           ================================================================== */
        {
          id: "p3-1-u3",
          gradeId: "p3",
          gradeLabel: "高三",
          semesterId: "p3-1",
          semesterLabel: "三上",
          bookLabel: "選修物理III",
          track: "選修III",
          code: "Ch3",
          title: "物理光學：干涉、繞射與偏振",
          subtitle: "楊氏雙狹縫干涉、單狹縫繞射、薄膜干涉、繞射光柵、偏振與瑞利判據",
          examTags: ["分科必考", "楊氏雙狹縫", "單狹縫繞射", "薄膜干涉"],
          summary:
            "以惠更斯原理與波動疊加探討光的干涉、繞射與偏振現象：掌握楊氏雙狹縫等距亮暗紋公式、單狹縫中央亮帶寬度為側亮帶兩倍的特徵，分析薄膜干涉中的半波損失條件，並延伸至繞射光柵分光與圓孔繞射瑞利解像極限。",
          lessons: {
            basic: {
              focus: "掌握楊氏雙狹縫干涉亮暗紋光程差條件，並區分雙狹縫與單狹縫條紋分佈特徵",
              keyPoints: [
                {
                  heading: "楊氏雙狹縫干涉（Young's Double-Slit）",
                  content:
                    "單色同調光通過相距 d 的兩狹縫，在遠方距離 L（L ≫ d）的屏幕上疊加形成等寬且等距的明暗條紋。光程差 Δr = d sin θ ≈ d (y / L)：當 Δr = mλ（m = 0, ±1, ±2...）時為亮紋；Δr = (m − 1/2)λ 為暗紋。相鄰兩亮紋（或兩暗紋）中心間距 Δy = λL / d。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>sin</mo><mi>θ</mi><mo>=</mo><mi>m</mi><mi>λ</mi><mspace width="0.4em"/><mtext>(亮紋)</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Δ</mi><mi>y</mi><mo>=</mo><mfrac><mrow><mi>λ</mi><mi>L</mi></mrow><mi>d</mi></mfrac></mrow></math>',
                  svgCaption: "楊氏雙狹縫干涉幾何光程差 d sin θ 與屏幕等距亮暗條紋分佈",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="楊氏雙狹縫干涉光程差與條紋圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="108" y="48" width="8" height="58" fill="#334155"/><rect x="108" y="118" width="8" height="28" fill="#334155"/><rect x="108" y="158" width="8" height="58" fill="#334155"/><line x1="116" y1="132" x2="366" y2="132" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="116" y1="112" x2="366" y2="76" stroke="#2563eb" stroke-width="1.8"/><line x1="116" y1="152" x2="366" y2="76" stroke="#dc2626" stroke-width="1.8"/><line x1="116" y1="112" x2="128" y2="148" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="3 2"/><rect x="366" y="48" width="6" height="168" fill="#1e293b"/><path d="M 374 54 Q 394 64 374 74 Q 414 88 374 102 Q 430 132 374 162 Q 414 176 374 190 Q 394 200 374 210" fill="#bfdbfe" fill-opacity="0.6" stroke="#2563eb" stroke-width="1.8"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">楊氏雙狹縫干涉：亮紋等距 Δy ＝ λL / d</text><text x="86" y="114" font-weight="700" fill="#1d4ed8">S₁</text><text x="86" y="156" font-weight="700" fill="#dc2626">S₂</text><text x="72" y="136" font-weight="700" fill="#0f172a">間距 d</text><text x="234" y="148" fill="#475569">屏幕距 L（L ≫ d）</text><text x="164" y="172" font-weight="700" fill="#0f766e">光程差 Δr ≈ d sin θ</text><text x="424" y="136" font-weight="700" fill="#1d4ed8">m=0 中央亮</text><text x="424" y="90" fill="#334155">m=+1 亮紋</text><text x="424" y="182" fill="#334155">m=−1 亮紋</text><text x="240" y="242" fill="#334155">波長 λ 越長（如紅光）或狹縫間距 d 越小，干涉條紋越寬鬆</text></g></svg>'
                },
                {
                  heading: "單狹縫繞射（Single-Slit Diffraction）",
                  content:
                    "單色光通過寬度為 b 的單一狹縫時，可將狹縫視為無數子波源疊加。當兩端光程差 b sin θ = mλ（m = ±1, ±2...）時，狹縫可成對抵消而形成「暗紋」。因此中央亮帶介於 m = +1 與 m = −1 暗紋之間，其寬度為 2λL / b，恰好是一般側亮帶寬度（λL / b）的「2 倍」，且中央最亮、兩側亮度驟降。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>b</mi><mo>sin</mo><mi>θ</mi><mo>=</mo><mi>m</mi><mi>λ</mi><mspace width="0.4em"/><mtext>(暗紋, </mtext><mi>m</mi><mo>=</mo><mo>±</mo><mn>1</mn><mo>,</mo><mo>±</mo><mn>2</mn><mo>…</mo><mtext>)</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Δ</mi><msub><mi>y</mi><mtext>中央</mtext></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mi>λ</mi><mi>L</mi></mrow><mi>b</mi></mfrac></mrow></math>',
                  svgCaption: "單狹縫繞射光強度分佈曲線：中央亮帶寬度為側亮帶的 2 倍",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單狹縫繞射光強度分佈曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="40" y1="190" x2="440" y2="190" stroke="#475569" stroke-width="1.6"/><line x1="240" y1="50" x2="240" y2="196" stroke="#94a3b8" stroke-dasharray="4 3"/><path d="M 52 190 Q 74 182 96 190 Q 126 172 156 190 Q 198 188 214 114 Q 240 44 266 114 Q 282 188 324 190 Q 354 172 384 190 Q 406 182 428 190" fill="#ccfbf1" fill-opacity="0.7" stroke="#0d9488" stroke-width="2.4"/><line x1="156" y1="204" x2="324" y2="204" stroke="#dc2626" stroke-width="1.8"/><line x1="156" y1="198" x2="156" y2="210" stroke="#dc2626" stroke-width="1.8"/><line x1="324" y1="198" x2="324" y2="210" stroke="#dc2626" stroke-width="1.8"/><line x1="324" y1="204" x2="384" y2="204" stroke="#2563eb" stroke-width="1.8"/><line x1="384" y1="198" x2="384" y2="210" stroke="#2563eb" stroke-width="1.8"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">單狹縫繞射強度分佈：中央亮帶最亮且寬度為 2 倍</text><text x="240" y="138" font-weight="700" fill="#0f766e">中央極大（主亮帶）</text><text x="156" y="182" font-size="10" fill="#dc2626">−1暗</text><text x="324" y="182" font-size="10" fill="#dc2626">+1暗</text><text x="384" y="182" font-size="10" fill="#2563eb">+2暗</text><text x="240" y="224" font-weight="700" fill="#dc2626">中央亮帶寬 2λL/b</text><text x="364" y="224" font-weight="700" fill="#1d4ed8">側亮帶 λL/b</text><text x="240" y="244" fill="#475569">狹縫寬度 b 越窄，繞射現象越顯著、中央亮帶越寬</text></g></svg>'
                }
              ],
              quickCheck:
                "把整個雙狹縫實驗裝置浸入水中（折射率 n），光波長縮短為 λ/n，因此干涉條紋間距會縮小為原來的 1/n。"
            },
            standard: {
              focus: "分析薄膜干涉的半波損失條件（抗反射鍍膜與肥皂泡），並理解光的偏振與馬呂斯定律",
              keyPoints: [
                {
                  heading: "薄膜干涉與半波損失（抗反射鍍膜）",
                  content:
                    "光線垂直射入厚度 t、折射率 n 的薄膜時，上、下兩表面反射光會發生干涉，兩者幾何光程差為 2nt。關鍵在於「半波損失（相位反轉 π）」：當光由光疏射向光密介面反射時（n_前 < n_後），會額外產生 λ/2 的等效光程差；光密射向光疏則無半波損失。若上下介面僅一處有半波損失（如肥皂泡），2nt = mλ 為暗紋；若兩處皆有半波損失（如鏡頭抗反射膜 n_空 < n_膜 < n_玻），2nt = (m + 1/2)λ 為相消干涉（最小厚度 t = λ / 4n）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>抗反射鍍膜（兩次反相）：</mtext><mn>2</mn><mi>n</mi><mi>t</mi><mo>=</mo><mo>(</mo><mi>m</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo><msub><mi>λ</mi><mn>0</mn></msub><mspace width="0.6em"/><mo>⇒</mo><mspace width="0.6em"/><msub><mi>t</mi><mtext>min</mtext></msub><mo>=</mo><mfrac><msub><mi>λ</mi><mn>0</mn></msub><mrow><mn>4</mn><mi>n</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "鏡頭抗反射鍍膜（n₁ < n₂ < n₃）兩次半波損失與最小相消厚度 λ₀/4n",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="抗反射鍍膜薄膜干涉光路圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u3-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-1-u3-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="108" width="432" height="58" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.4"/><rect x="24" y="166" width="432" height="56" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/><line x1="120" y1="48" x2="178" y2="108" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p3-1-u3-s1-arrB)"/><line x1="178" y1="108" x2="236" y2="50" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-1-u3-s1-arrR)"/><line x1="178" y1="108" x2="212" y2="166" stroke="#2563eb" stroke-width="2"/><line x1="212" y1="166" x2="246" y2="108" stroke="#2563eb" stroke-width="2"/><line x1="246" y1="108" x2="304" y2="50" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-1-u3-s1-arrR)"/><line x1="392" y1="108" x2="392" y2="166" stroke="#0f172a" stroke-width="1.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">薄膜干涉：抗反射鍍膜（兩次半波損失）</text><text x="72" y="78" font-weight="700" fill="#475569">空氣 n₁ = 1.0</text><text x="72" y="140" font-weight="700" fill="#1d4ed8">鍍膜 n₂ = 1.38</text><text x="72" y="198" font-weight="700" fill="#334155">玻璃 n₃ = 1.52</text><text x="218" y="44" font-weight="700" fill="#dc2626">反射光 1 (反相 π)</text><text x="330" y="44" font-weight="700" fill="#dc2626">反射光 2 (反相 π)</text><text x="420" y="140" font-weight="700" fill="#0f172a">厚度 t</text><text x="240" y="242" fill="#334155">兩反射光皆反相（抵消），故 2n₂t = λ₀/2 時完全相消 → 最小鍍膜厚 t = λ₀/(4n₂)</text></g></svg>'
                },
                {
                  heading: "光的偏振（Polarization）與橫波證據",
                  content:
                    "光波為橫波（電場與磁場振動方向垂直於傳播方向），因此具有「偏振」現象（縱波如聲波無法偏振）。自然光（非偏振光）通過理想偏振片後，透射光強度變為原來的一半（I₁ = I₀ / 2）並成為線偏振光；此線偏振光再通過偏振軸夾角為 θ 的第二片偏振片（檢偏器）時，透射強度遵守馬呂斯定律 I₂ = I₁ cos²θ。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>I</mi><mn>1</mn></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msub><mi>I</mi><mn>0</mn></msub><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>I</mi><mn>2</mn></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><msup><mo>cos</mo><mn>2</mn></msup><mi>θ</mi></mrow></math>',
                  svgCaption: "非偏振光通過起偏器（強度減半）與夾角 θ 檢偏器（馬呂斯定律 cos²θ）示意圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光的偏振與馬呂斯定律示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="32" y1="130" x2="436" y2="130" stroke="#94a3b8" stroke-dasharray="4 3" marker-end="url(#phys-p3-1-u3-s2-arr)"/><circle cx="76" cy="130" r="22" fill="none" stroke="#f59e0b" stroke-width="1.8"/><line x1="76" y1="102" x2="76" y2="158" stroke="#f59e0b" stroke-width="1.8"/><line x1="48" y1="130" x2="104" y2="130" stroke="#f59e0b" stroke-width="1.8"/><line x1="56" y1="110" x2="96" y2="150" stroke="#f59e0b" stroke-width="1.6"/><line x1="96" y1="110" x2="56" y2="150" stroke="#f59e0b" stroke-width="1.6"/><rect x="148" y="76" width="18" height="108" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><line x1="157" y1="86" x2="157" y2="174" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4 2"/><line x1="216" y1="98" x2="216" y2="162" stroke="#2563eb" stroke-width="2.4"/><line x1="246" y1="98" x2="246" y2="162" stroke="#2563eb" stroke-width="2.4"/><rect x="296" y="76" width="18" height="108" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/><line x1="298" y1="104" x2="312" y2="156" stroke="#0f766e" stroke-width="2"/><line x1="368" y1="112" x2="386" y2="148" stroke="#0d9488" stroke-width="2.2"/><line x1="396" y1="112" x2="414" y2="148" stroke="#0d9488" stroke-width="2.2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">光的偏振與馬呂斯定律：I₂ ＝ I₁ cos²θ</text><text x="76" y="86" font-weight="700" fill="#b45309">自然光 I₀</text><text x="157" y="62" font-weight="700" fill="#1d4ed8">偏振片 1</text><text x="231" y="196" font-weight="700" fill="#2563eb">線偏振光 I₁ = I₀/2</text><text x="305" y="62" font-weight="700" fill="#0f766e">偏振片 2 (夾角 θ)</text><text x="398" y="88" font-weight="700" fill="#0f766e">I₂ = I₁ cos²θ</text><text x="240" y="218" fill="#334155">當兩偏振片垂直（θ = 90°）時 cos 90° = 0，完全消光；</text><text x="240" y="236" fill="#be123c">若在兩垂直偏振片「中間」插入 45° 偏振片，則可透光 I = (I₁)(1/2)(1/2) = I₀/8！</text></g></svg>'
                }
              ],
              quickCheck:
                "肥皂泡極薄處（t → 0）呈黑色暗紋，是因為空氣→肥皂膜有半波損失、肥皂膜→空氣無半波損失，兩反射光恰反相抵消。"
            },
            advanced: {
              focus: "掌握繞射光柵分光公式與 [超綱延伸] 圓孔繞射瑞利解像判據",
              keyPoints: [
                {
                  heading: "[超綱延伸] 繞射光柵（Diffraction Grating）與光譜解析",
                  isExtended: true,
                  content:
                    "[超綱延伸] 繞射光柵由每毫米數百至數千條等距狹縫（光柵常數 d = 1/N）組成。主極大（亮紋）位置仍滿足 d sin θ = mλ（m = 0, ±1, ±2...），但隨狹縫數 N 增加，亮紋變得極為細銳且亮度正比於 N²，暗區寬廣，成為精密量測原子光譜波長的核心元件。因 |sin θ| ≤ 1，最高可見級數 m_max = ⌊d / λ⌋。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>sin</mo><mi>θ</mi><mo>=</mo><mi>m</mi><mi>λ</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>m</mi><mtext>max</mtext></msub><mo>=</mo><mo>⌊</mo><mfrac><mi>d</mi><mi>λ</mi></mfrac><mo>⌋</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 繞射光柵將白光依波長分光：零級為白光，高階紅光偏折角大於紫光",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="繞射光柵分光示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="132" x2="128" y2="132" stroke="#475569" stroke-width="3"/><line x1="128" y1="54" x2="128" y2="210" stroke="#0f172a" stroke-width="4" stroke-dasharray="6 4"/><line x1="130" y1="132" x2="366" y2="132" stroke="#64748b" stroke-width="2.4"/><line x1="130" y1="132" x2="366" y2="88" stroke="#7c3aed" stroke-width="2"/><line x1="130" y1="132" x2="366" y2="62" stroke="#dc2626" stroke-width="2"/><line x1="130" y1="132" x2="366" y2="176" stroke="#7c3aed" stroke-width="2"/><line x1="130" y1="132" x2="366" y2="202" stroke="#dc2626" stroke-width="2"/><rect x="366" y="48" width="8" height="168" fill="#1e293b"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 繞射光柵分光：d sin θ ＝ mλ</text><text x="80" y="118" font-weight="700" fill="#334155">白光入射</text><text x="128" y="228" font-weight="700" fill="#0f172a">光柵（間距 d）</text><text x="416" y="136" font-weight="700" fill="#334155">m=0 白光</text><text x="416" y="88" font-weight="700" fill="#7c3aed">m=+1 紫光</text><text x="416" y="64" font-weight="700" fill="#dc2626">m=+1 紅光</text><text x="416" y="180" font-weight="700" fill="#7c3aed">m=−1 紫光</text><text x="416" y="206" font-weight="700" fill="#dc2626">m=−1 紅光</text><text x="240" y="246" fill="#475569">與稜鏡色散相反：光柵繞射中波長越長（紅光），偏折角 θ 越大</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 圓孔繞射與瑞利解像判據（Rayleigh Criterion）",
                  isExtended: true,
                  content:
                    "[超綱延伸] 光線通過直徑為 D 的圓形孔徑（如望遠鏡物鏡或人眼瞳孔）會產生艾里圓盤（Airy disk）繞射圖樣，第一暗環的角半徑為 θ_min = 1.22 λ / D。瑞利判據規定：當兩相鄰點光源中，一點的中央主極大恰好落於另一點的第一暗環上時，為剛可分辨的最小角解析度。故欲提升望遠鏡解像力，須增大口徑 D 或改用更短波長 λ（如紫光或電子束）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>θ</mi><mtext>min</mtext></msub><mo>=</mo><mn>1.22</mn><mspace width="0.2em"/><mfrac><mi>λ</mi><mi>D</mi></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 瑞利解像判據：一點光源之繞射主峰落於另一點之第一暗環處",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="瑞利解像判據強度疊加圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="40" y1="192" x2="440" y2="192" stroke="#475569" stroke-width="1.6"/><path d="M 80 192 Q 140 192 168 124 Q 194 64 220 124 Q 248 192 288 192" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/><path d="M 192 192 Q 232 192 260 124 Q 286 64 312 124 Q 340 192 400 192" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 3"/><path d="M 80 192 Q 140 192 168 124 Q 194 62 220 110 Q 240 126 260 110 Q 286 62 312 124 Q 340 192 400 192" fill="none" stroke="#dc2626" stroke-width="2.6"/><line x1="194" y1="54" x2="194" y2="198" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="286" y1="54" x2="286" y2="198" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="194" y1="210" x2="286" y2="210" stroke="#dc2626" stroke-width="1.8"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 瑞利判據：剛可分辨兩光源之最小夾角</text><text x="152" y="84" font-weight="700" fill="#2563eb">光源 1 繞射峰</text><text x="328" y="84" font-weight="700" fill="#0d9488">光源 2 繞射峰</text><text x="240" y="148" font-weight="700" fill="#dc2626">合成強度鞍點</text><text x="240" y="228" font-weight="700" fill="#dc2626">θ_min ＝ 1.22 λ / D</text><text x="240" y="246" fill="#475569">口徑 D 越大、波長 λ 越短，θ_min 越小，解像能力越強</text></g></svg>'
                }
              ],
              quickCheck:
                "以繞射光柵觀察白光光譜時，第一級光譜中紫光離中央最「近」、紅光最「遠」（因 sin θ ∝ λ），與三稜鏡色散相反。"
            }
          },
          confusions: [
            {
              title: "雙狹縫干涉 vs. 單狹縫繞射公式（mλ 對應亮紋或暗紋！）",
              compareTable: {
                headers: ["比較項目", "雙狹縫干涉（間距 d）", "單狹縫繞射（縫寬 b）"],
                rows: [
                  ["d sin θ = mλ 或 b sin θ = mλ", "「亮紋」（建設性干涉）", "「暗紋」（相消性繞射，m ≠ 0）"],
                  ["中央亮帶寬度", "與側亮紋等寬（λL / d）", "為側亮帶的 2 倍（2λL / b）"],
                  ["條紋亮度分佈", "理想上各亮紋亮度相近（受單縫包絡）", "中央極亮，第一側亮僅約中央 4.7%"]
                ]
              },
              trapAlert:
                "考場頭號殺手：雙狹縫 d sin θ = mλ 是「亮紋」，但單狹縫 b sin θ = mλ（m ≥ 1）卻是「暗紋」，切勿背反！"
            },
            {
              title: "薄膜干涉：肥皂泡 vs. 抗反射鍍膜之半波損失次數",
              compareTable: {
                headers: ["薄膜系統", "折射率大小順序", "半波損失次數與相消條件"],
                rows: [
                  ["空氣中肥皂泡／水膜", "n_空(1.0) < n_膜(1.33) > n_空(1.0)", "僅上表面反相（1 次）⇒ 2nt = mλ 為暗紋"],
                  ["鏡頭抗反射鍍膜", "n_空(1.0) < n_膜(1.38) < n_玻(1.52)", "上下兩面皆反相（2 次抵消）⇒ 2nt = (m+1/2)λ 為暗紋"]
                ]
              },
              trapAlert:
                "判斷薄膜干涉一律先比折射率大小「數反相次數」：反相奇數次（1 次）時 2nt = mλ 變暗紋；偶數次（0 或 2 次）時 2nt = mλ 變亮紋！"
            }
          ],
          questions: [
            {
              id: "phys-p3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理III・楊氏雙狹縫",
              stem: "在楊氏雙狹縫干涉實驗中，使用波長 600 nm 的紅光垂直照射間距 d = 0.30 mm 的雙狹縫，屏幕距雙狹縫 L = 1.5 m。則屏幕上相鄰兩亮紋中心的間距 Δy 為多少 mm？",
              options: [
                { label: "A", text: "3.0 mm" },
                { label: "B", text: "1.5 mm" },
                { label: "C", text: "6.0 mm" },
                { label: "D", text: "0.30 mm" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "套用雙狹縫相鄰亮紋間距公式 Δy = λL / d。",
                  "統一轉換為 SI 單位：λ = 6.0 × 10⁻⁷ m，L = 1.5 m，d = 3.0 × 10⁻⁴ m。",
                  "Δy = (6.0 × 10⁻⁷ × 1.5) / (3.0 × 10⁻⁴) = 3.0 × 10⁻³ m = 3.0 mm。"
                ],
                conceptBasis: "楊氏雙狹縫條紋間距公式 Δy = λL / d。",
                optionAnalysis: {
                  A: "正確：Δy = (600×10⁻⁹ × 1.5) / (0.30×10⁻³) = 3.0 mm。",
                  B: "錯誤：結果誤除以 2，算成亮紋至相鄰暗紋之距離。",
                  C: "錯誤：誤套用單狹縫中央亮帶係數 2λL / d。",
                  D: "錯誤：單位換算（nm 與 mm）少乘了 10 倍。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理III・單狹縫繞射",
              stem: "以單色光垂直照射寬度為 b 的單狹縫，在遠處屏幕上形成繞射條紋。若將狹縫寬度 b 縮小為原來的一半，其餘條件不變，則屏幕上中央亮帶的寬度會如何變化？",
              options: [
                { label: "A", text: "縮小為原來的一半" },
                { label: "B", text: "增為原來的 2 倍" },
                { label: "C", text: "增為原來的 4 倍" },
                { label: "D", text: "維持不變" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "單狹縫中央亮帶寬度為 Δy_中央 = 2λL / b，與縫寬 b 成反比。",
                  "當 b 減半時，中央亮帶寬度增為原來的 2 倍（繞射更發散）。"
                ],
                conceptBasis: "單狹縫繞射中央亮帶寬度 Δy_中央 = 2λL / b，與縫寬成反比。",
                optionAnalysis: {
                  A: "錯誤：誤以為縫越窄光束越細（幾何光學直覺），忽略波的繞射發散。",
                  B: "正確：Δy_中央 ∝ 1 / b，b 減半則中央亮帶寬度變 2 倍。",
                  C: "錯誤：誤以為與 b² 成反比。",
                  D: "錯誤：忽略縫寬 b 直接決定繞射角大小。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・雙狹縫浸水實驗",
              stem: "某雙狹縫實驗在空氣中測得中央亮紋至第三暗紋的距離為 10.0 mm。若將整套裝置（含狹縫與屏幕）完全浸入折射率為 4/3 的透明液體中，其餘條件不變，則中央亮紋至第三暗紋的距離變為多少 mm？",
              options: [
                { label: "A", text: "13.3 mm" },
                { label: "B", text: "10.0 mm" },
                { label: "C", text: "7.5 mm" },
                { label: "D", text: "5.0 mm" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "光進入折射率 n = 4/3 的液體後，頻率不變但波長縮短為 λ' = λ / n = (3/4) λ。",
                  "所有條紋位置 y 與波長 λ 成正比，故中央亮紋至第三暗紋（2.5 Δy）之距離縮小為 10.0 × (3/4) = 7.5 mm。"
                ],
                conceptBasis: "介質中波長 λ' = λ / n，使干涉條紋間距整體縮小為 1/n。",
                optionAnalysis: {
                  A: "錯誤：誤將原距離乘以 n（4/3），混淆了波長縮小方向。",
                  B: "錯誤：忽略光在液體中波速變慢、波長縮短。",
                  C: "正確：10.0 ÷ (4/3) = 7.5 mm。",
                  D: "錯誤：比例計算錯誤，誤縮為一半。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・抗反射鍍膜",
              stem: "相機玻璃鏡頭（折射率 1.50）表面鍍上一層氟化鎂抗反射膜（折射率 1.38），欲使空氣中波長 552 nm 的綠光在垂直入射時反射光完全相消。此抗反射膜所需的「最小厚度」約為多少 nm？",
              options: [
                { label: "A", text: "200 nm" },
                { label: "B", text: "138 nm" },
                { label: "C", text: "276 nm" },
                { label: "D", text: "100 nm" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "因 n_空(1.0) < n_膜(1.38) < n_玻(1.50)，上、下表面反射皆發生半波損失（兩次抵消）。",
                  "相消干涉條件為 2 n_膜 t = (m + 1/2) λ₀，取最小厚度 m = 0：t = λ₀ / (4 n_膜)。",
                  "代入數據：t = 552 / (4 × 1.38) = 552 / 5.52 = 100 nm。"
                ],
                conceptBasis: "折射率遞增之抗反射膜最小厚度 t_min = λ₀ / (4n)。",
                optionAnalysis: {
                  A: "錯誤：分母漏乘 2（算成 λ₀ / 2n = 200 nm），此為建設性干涉（增反膜）。",
                  B: "錯誤：漏除鍍膜折射率 n = 1.38，直接算 552 / 4 = 138 nm。",
                  C: "錯誤：既漏除折射率又漏乘 2，直接算 552 / 2 = 276 nm。",
                  D: "正確：552 / (4 × 1.38) = 100 nm。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・馬呂斯定律偏振",
              stem: "強度為 I₀ 的非偏振自然光，依序垂直通過兩片理想偏振片 P₁ 與 P₂。若 P₁ 與 P₂ 的偏振軸夾角為 60°，則通過 P₂ 後的透射光強度為何？",
              options: [
                { label: "A", text: "I₀ / 8" },
                { label: "B", text: "I₀ / 4" },
                { label: "C", text: "3 I₀ / 8" },
                { label: "D", text: "I₀ / 2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "非偏振光通過第一片偏振片 P₁ 後，強度減半：I₁ = I₀ / 2。",
                  "套用馬呂斯定律通過夾角 60° 的 P₂：I₂ = I₁ cos²60° = (I₀ / 2) × (1/2)² = (I₀ / 2) × (1/4) = I₀ / 8。"
                ],
                conceptBasis: "非偏振光過首片偏振片減半，後續偏振片遵守 I₂ = I₁ cos²θ。",
                optionAnalysis: {
                  A: "正確：(I₀ / 2) × cos²60° = I₀ / 8。",
                  B: "錯誤：忘記先乘以第一片的 1/2，或忘記將 cos 60° 平方。",
                  C: "錯誤：誤用 sin²60° = 3/4 取代 cos²60°。",
                  D: "錯誤：僅計算了通過第一片偏振片後的強度。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗素養・單雙狹縫辨別",
              stem: "甲、乙兩位同學以相同波長雷射光與相同屏幕距離進行狹縫實驗，甲測得中央亮帶寬度為 4.0 mm、第一側亮帶寬度為 4.0 mm；乙測得中央亮帶寬度為 8.0 mm、第一側亮帶寬度為 4.0 mm。下列推論何者正確？",
              options: [
                { label: "A", text: "甲為單狹縫實驗，乙為雙狹縫實驗" },
                { label: "B", text: "甲為雙狹縫實驗，乙為單狹縫實驗，且甲的縫距 d 等於乙的縫寬 b" },
                { label: "C", text: "甲、乙皆為雙狹縫實驗，但乙的縫距較小" },
                { label: "D", text: "甲為雙狹縫實驗，乙為單狹縫實驗，且甲的縫距 d 為乙的縫寬 b 的 2 倍" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "甲的中央亮帶與側亮帶等寬（皆 4.0 mm），符合雙狹縫干涉特徵，其 Δy = λL / d = 4.0 mm。",
                  "乙的中央亮帶寬度（8.0 mm）為側亮帶（4.0 mm）的 2 倍，符合單狹縫繞射特徵，其側亮帶寬 λL / b = 4.0 mm。",
                  "比較 λL / d = λL / b = 4.0 mm，推得 d = b。"
                ],
                conceptBasis: "雙狹縫條紋等寬 λL/d；單狹縫中央亮帶 2λL/b、側亮帶 λL/b。",
                optionAnalysis: {
                  A: "錯誤：中央亮帶為側亮帶 2 倍者必為單狹縫，甲乙判別顛倒。",
                  B: "正確：甲為雙狹縫、乙為單狹縫，且兩者 λL/d 與 λL/b 皆為 4.0 mm 故 d = b。",
                  C: "錯誤：雙狹縫不會出現中央亮帶為側亮帶 2 倍的條紋。",
                  D: "錯誤：誤拿乙的中央亮帶 8.0 mm 直接與甲的 4.0 mm 相比，忽略分子係數 2。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 繞射光柵最高級數",
              stem: "[超綱延伸] 以波長 λ = 500 nm 的綠光垂直照射一每毫米刻有 500 條狹縫的繞射光柵。在屏幕足夠大的理想情況下，除了中央亮紋（m = 0）外，兩側一共可觀察到多少條主亮紋？（不含中央亮紋，且 sin θ = 1 之掠射方向不計入屏幕可見）",
              options: [
                { label: "A", text: "3 條" },
                { label: "B", text: "4 條" },
                { label: "C", text: "6 條" },
                { label: "D", text: "8 條" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "光柵常數 d = 1 mm / 500 = 2.0 × 10⁻⁶ m = 2000 nm。",
                  "由 d sin θ = mλ 與嚴格小於 90°（sin θ < 1），得 m < d / λ = 2000 / 500 = 4。",
                  "因此單側可見級數為 m = 1, 2, 3（共 3 條），兩側合計 3 × 2 = 6 條。"
                ],
                conceptBasis: "繞射光柵主極大條件 d sin θ = mλ 且 |sin θ| < 1。",
                optionAnalysis: {
                  A: "錯誤：僅計算了單側的 3 條（m = 1, 2, 3），忘記乘以兩側。",
                  B: "錯誤：既將 sin θ = 1（m = 4）計入又忘記乘以兩側。",
                  C: "正確：單側 m = 1, 2, 3，左右兩側共 6 條（不含 m = 0）。",
                  D: "錯誤：誤將 sin θ = 1 的 m = ±4 也計入屏幕可見條紋。"
                }
              }
            },
            {
              id: "phys-p3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 瑞利判據",
              stem: "[超綱延伸] 某天文台以口徑直徑 D = 2.44 m 的太空望遠鏡，在波長 λ = 500 nm 的可見光波段觀測一對雙星。依據瑞利判據，此望遠鏡剛可分辨此雙星的最小角距離 θ_min 約為多少弧度（rad）？",
              options: [
                { label: "A", text: "2.0 × 10⁻⁷ rad" },
                { label: "B", text: "5.0 × 10⁻⁷ rad" },
                { label: "C", text: "1.25 × 10⁻⁷ rad" },
                { label: "D", text: "2.5 × 10⁻⁷ rad" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "圓孔繞射瑞利判據公式：θ_min = 1.22 λ / D。",
                  "代入 λ = 5.0 × 10⁻⁷ m、D = 2.44 m，注意到 1.22 / 2.44 = 0.5。",
                  "θ_min = 0.5 × 5.0 × 10⁻⁷ = 2.5 × 10⁻⁷ rad。"
                ],
                conceptBasis: "圓孔繞射最小解像角 θ_min = 1.22 λ / D。",
                optionAnalysis: {
                  A: "錯誤：遺漏了圓孔繞射常數 1.22，直接算 λ / D ≈ 2.05 × 10⁻⁷ rad。",
                  B: "錯誤：1.22 / 2.44 誤算成 1。",
                  C: "錯誤：誤將口徑直徑 D 當作半徑而多除以 2。",
                  D: "正確：1.22 × 500×10⁻⁹ / 2.44 = 2.5 × 10⁻⁷ rad。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "p3-2",
      semesterLabel: "三下",
      bookTitle: "選修物理 IV & V：電磁學與近代物理進階",
      units: [
        /* ==================================================================
           p3-2-u1  Ch4 靜電場、電位與電容電路
           ================================================================== */
        {
          id: "p3-2-u1",
          gradeId: "p3",
          gradeLabel: "高三",
          semesterId: "p3-2",
          semesterLabel: "三下",
          bookLabel: "選修物理IV-V",
          track: "選修IV-V",
          code: "Ch4",
          title: "靜電場、電位與電容電路",
          subtitle: "點電荷電場與電位、等位面與靜電平衡、平行板電容儲能、克希荷夫定則與 RC 暫態",
          examTags: ["分科必考", "選修物理IV", "電場與電位", "電容與電路"],
          summary:
            "建立電場向量與電位純量的完整架構，釐清電場線與等位面處處垂直及導體靜電平衡特性；深入分析平行板電容器之電容值、電介質影響與靜電能儲存，並結合克希荷夫迴路定則、高斯定律入門與 RC 電路充放電暫態分析。",
          lessons: {
            basic: {
              focus: "區分電場強度（向量）與電位（純量）的定義、公式與疊加運算",
              keyPoints: [
                {
                  heading: "點電荷電場強度與電力線",
                  content:
                    "電場強度 E 定義為單位正試探電荷所受的靜電力（E = F / q，單位 N/C 或 V/m），為向量。點電荷 Q 在距離 r 處產生的電場量值為 E = k|Q| / r²，方向由正電荷向外輻射、向負電荷匯聚。空間中多電荷的合電場須以「向量和」疊加；電力線切線方向即電場方向，疏密代表電場強弱，且絕不相交。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>E</mi><mo>→</mo></mover><mo>=</mo><mfrac><mover><mi>F</mi><mo>→</mo></mover><mi>q</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>E</mi><mo>=</mo><mfrac><mrow><mi>k</mi><mo>|</mo><mi>Q</mi><mo>|</mo></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac><mspace width="0.5em"/><mo>(</mo><mi>k</mi><mo>≈</mo><mn>9</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mspace width="0.2em"/><mtext>N·m²/C²</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "電偶極（+Q 與 −Q）之電力線分佈與等位面（虛線）處處垂直示意圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電偶極電力線與等位面正交圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="150" y1="130" x2="314" y2="130" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p3-2-u1-b1-arr)"/><path d="M 146 122 Q 240 52 330 120" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-b1-arr)"/><path d="M 146 138 Q 240 208 330 140" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-b1-arr)"/><path d="M 134 114 Q 240 28 344 112" fill="none" stroke="#60a5fa" stroke-width="1.5"/><path d="M 134 146 Q 240 232 344 148" fill="none" stroke="#60a5fa" stroke-width="1.5"/><circle cx="140" cy="130" r="34" fill="none" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.5"/><circle cx="340" cy="130" r="34" fill="none" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.5"/><line x1="240" y1="46" x2="240" y2="216" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.6"/><circle cx="140" cy="130" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="340" cy="130" r="14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">電偶極電力線（實線）與等位面（虛線）處處垂直</text><text x="140" y="135" font-size="13" font-weight="700" fill="#b91c1c">+Q</text><text x="340" y="135" font-size="13" font-weight="700" fill="#1d4ed8">−Q</text><text x="240" y="234" font-weight="700" fill="#0f766e">中垂面 V = 0（但電場 E ≠ 0，方向向右）</text><text x="72" y="88" font-size="10.5" fill="#1d4ed8">電力線由正出</text><text x="410" y="88" font-size="10.5" fill="#1d4ed8">向負電荷匯入</text></g></svg>'
                },
                {
                  heading: "電位、電位能與均勻電場關係",
                  content:
                    "取無窮遠處電位為零，點電荷 Q 在距離 r 處的電位為 V = kQ / r（純量，須帶正負號直接代數相加）。電荷 q 置於電位 V 處之電位能 U = qV，外力緩慢移動電荷所作功 W_外 = qΔV。在均勻電場 E 中，沿電場方向移動距離 d 時電位下降 ΔV = −Ed（電場恆指向電位降低最快的方向）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>V</mi><mo>=</mo><mfrac><mrow><mi>k</mi><mi>Q</mi></mrow><mi>r</mi></mfrac><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>U</mi><mo>=</mo><mi>q</mi><mi>V</mi><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>Δ</mi><mi>V</mi><mo>=</mo><mo>−</mo><mi>E</mi><mo>·</mo><mi>d</mi></mrow></math>',
                  svgCaption: "均勻平行板電場中電位線性下降（V_A > V_B）與等位面間距關係",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行板均勻電場與電位下降圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="76" y="56" width="14" height="148" rx="3" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/><rect x="390" y="56" width="14" height="148" rx="3" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/><line x1="94" y1="84" x2="384" y2="84" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-b2-arr)"/><line x1="94" y1="130" x2="384" y2="130" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-b2-arr)"/><line x1="94" y1="176" x2="384" y2="176" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-b2-arr)"/><line x1="165" y1="58" x2="165" y2="202" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.6"/><line x1="240" y1="58" x2="240" y2="202" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.6"/><line x1="315" y1="58" x2="315" y2="202" stroke="#0d9488" stroke-dasharray="4 3" stroke-width="1.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">均勻電場與等位面：順著電場方向電位降低</text><text x="83" y="48" font-weight="700" fill="#b91c1c">+極板 (12V)</text><text x="397" y="48" font-weight="700" fill="#1d4ed8">−極板 (0V)</text><text x="165" y="220" font-weight="700" fill="#0f766e">9 V</text><text x="240" y="220" font-weight="700" fill="#0f766e">6 V</text><text x="315" y="220" font-weight="700" fill="#0f766e">3 V</text><text x="240" y="122" font-weight="700" fill="#1d4ed8">均勻電場 E = ΔV / d</text><text x="240" y="244" fill="#475569">沿等位面移動電荷，靜電力作功為 0；負電荷會逆著電場向高電位加速</text></g></svg>'
                }
              ],
              quickCheck:
                "兩等量異性點電荷連線中點處：電位 V = 0，但電場 E ≠ 0；兩等量同性正電荷連線中點處：電場 E = 0，但電位 V > 0！"
            },
            standard: {
              focus: "掌握平行板電容器電容值與儲能計算，以及靜電平衡導體與克希荷夫電路定則",
              keyPoints: [
                {
                  heading: "平行板電容器、電介質與靜電能",
                  content:
                    "電容 C 定義為 C = Q / V（單位法拉 F）。對極板面積 A、間距 d、填入介電常數 κ 的平行板電容器，C = κ ε₀ A / d。電容器儲存的靜電能 U = ½ QV = ½ CV² = Q² / (2C)。解題關鍵在於區分「接上電源（V 固定）」或「斷開電源（Q 固定）」兩種拉開極板或插入介電質的情境。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>C</mi><mo>=</mo><mfrac><mi>Q</mi><mi>V</mi></mfrac><mo>=</mo><mfrac><mrow><mi>κ</mi><msub><mi>ε</mi><mn>0</mn></msub><mi>A</mi></mrow><mi>d</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>U</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>C</mi><msup><mi>V</mi><mn>2</mn></msup><mo>=</mo><mfrac><msup><mi>Q</mi><mn>2</mn></msup><mrow><mn>2</mn><mi>C</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "平行板電容器在「V 固定」與「Q 固定」下拉大間距 d 時之物理量變化對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行板電容器定電壓與定電量變化對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="194" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="248" y="44" width="212" height="194" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><rect x="64" y="88" width="124" height="10" fill="#dc2626"/><rect x="64" y="128" width="124" height="10" fill="#1d4ed8"/><rect x="292" y="88" width="124" height="10" fill="#dc2626"/><rect x="292" y="128" width="124" height="10" fill="#1d4ed8"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">平行板電容器拉大間距 d（C ∝ 1/d 減小）比較</text><text x="126" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8">接電池（V 固定）</text><text x="126" y="114" fill="#334155">d 增為 2 倍 → C 減半</text><text x="126" y="162" fill="#334155">電量 Q = CV → 減半</text><text x="126" y="182" fill="#334155">電場 E = V/d → 減半</text><text x="126" y="204" font-weight="700" fill="#1d4ed8">儲能 U = ½CV² → 減半</text><text x="126" y="224" font-size="10" fill="#475569">電荷回流至電池</text><text x="354" y="68" font-size="11.5" font-weight="700" fill="#a16207">斷開電池（Q 固定）</text><text x="354" y="114" fill="#334155">d 增為 2 倍 → C 減半</text><text x="354" y="162" fill="#334155">電壓 V = Q/C → 變 2 倍</text><text x="354" y="182" fill="#334155">電場 E = σ/ε₀ → 不變！</text><text x="354" y="204" font-weight="700" fill="#b45309">儲能 U = Q²/2C → 變 2 倍</text><text x="354" y="224" font-size="10" fill="#475569">外力拉開極板作正功轉為儲能</text></g></svg>'
                },
                {
                  heading: "導體靜電平衡與克希荷夫電路定則",
                  content:
                    "靜電平衡下的導體具有三大性質：① 導體內部電場恆為零（靜電屏蔽）；② 淨電荷僅分佈於外表面，且曲率越大處電荷密度越高；③ 整個導體為一等位體。處理多迴路直流電路則須運用克希荷夫兩大定則：節點定則 ΣI_入 = ΣI_出（電荷守恆）與迴路定則 ΣΔV = 0（能量守恆）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>∑</mo><msub><mi>I</mi><mtext>入</mtext></msub><mo>=</mo><mo>∑</mo><msub><mi>I</mi><mtext>出</mtext></msub><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mo>∑</mo><mi>Δ</mi><mi>V</mi><mo>=</mo><mn>0</mn><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>E</mi><mtext>導體內</mtext></msub><mo>=</mo><mn>0</mn></mrow></math>',
                  svgCaption: "帶電實心金屬球內外之電場強度 E(r) 與電位 V(r) 隨徑向距離分佈圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="帶電導體球電場與電位隨距離變化圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="248" y="44" width="212" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="48" y1="196" x2="216" y2="196" stroke="#475569" stroke-width="1.5"/><line x1="48" y1="84" x2="48" y2="196" stroke="#475569" stroke-width="1.5"/><line x1="108" y1="84" x2="108" y2="196" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="48" y1="196" x2="108" y2="196" stroke="#dc2626" stroke-width="3"/><path d="M 108 100 Q 134 176 212 190" fill="none" stroke="#dc2626" stroke-width="2.4"/><circle cx="108" cy="100" r="3.5" fill="#dc2626"/><line x1="276" y1="196" x2="444" y2="196" stroke="#475569" stroke-width="1.5"/><line x1="276" y1="84" x2="276" y2="196" stroke="#475569" stroke-width="1.5"/><line x1="336" y1="84" x2="336" y2="196" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="276" y1="106" x2="336" y2="106" stroke="#2563eb" stroke-width="2.8"/><path d="M 336 106 Q 370 156 440 176" fill="none" stroke="#2563eb" stroke-width="2.4"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">靜電平衡帶電導體球（半徑 R）：E(r) 與 V(r)</text><text x="126" y="68" font-weight="700" fill="#b91c1c">電場 E(r)（球內恆為 0）</text><text x="108" y="214" font-weight="700" fill="#334155">r = R</text><text x="166" y="138" fill="#dc2626">球外 ∝ 1/r²</text><text x="354" y="68" font-weight="700" fill="#1d4ed8">電位 V(r)（球內等位 ≠ 0）</text><text x="336" y="214" font-weight="700" fill="#334155">r = R</text><text x="306" y="96" font-size="10" fill="#2563eb">kQ/R</text><text x="394" y="138" fill="#2563eb">球外 ∝ 1/r</text><text x="240" y="246" fill="#475569">關鍵區分：導體球內部電場 E = 0，但電位 V 等於球面電位 kQ/R，絕非 0！</text></g></svg>'
                }
              ],
              quickCheck:
                "電容串聯時倒數相加（1/C_eq = 1/C₁ + 1/C₂，電量相同）；並聯時直接相加（C_eq = C₁ + C₂，電壓相同），與電阻公式恰好相反！"
            },
            advanced: {
              focus: "運用 [超綱延伸] 高斯定律求對稱電荷分佈電場，以及 RC 電路充放電時間常數 τ = RC",
              keyPoints: [
                {
                  heading: "[超綱延伸] 高斯定律（Gauss's Law）入門與對稱電場",
                  isExtended: true,
                  content:
                    "[超綱延伸] 通過任一封閉曲面的淨電通量 Φ_E = ∮ E·dA 等於曲面內部所包圍的淨電荷除以真空電容率 ε₀（Φ_E = Q_內 / ε₀）。利用高斯定律可極速推得三大高度對稱場：無限大均勻帶電平面 E = σ / (2ε₀)（與距離無關）、無限長帶電細線 E = λ / (2πε₀ r)、均勻帶電球殼內部 E = 0。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>Φ</mi><mi>E</mi></msub><mo>=</mo><mo>∮</mo><mover><mi>E</mi><mo>→</mo></mover><mo>·</mo><mi>d</mi><mover><mi>A</mi><mo>→</mo></mover><mo>=</mo><mfrac><msub><mi>Q</mi><mtext>內</mtext></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>E</mi><mtext>平面</mtext></msub><mo>=</mo><mfrac><mi>σ</mi><mrow><mn>2</mn><msub><mi>ε</mi><mn>0</mn></msub></mrow></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 封閉高斯球面所包圍之淨電荷決定總電通量，與球面半徑無關",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高斯定律電通量與對稱球面示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="148" cy="134" r="68" fill="#eff6ff" fill-opacity="0.5" stroke="#0d9488" stroke-dasharray="5 4" stroke-width="2"/><circle cx="148" cy="134" r="38" fill="none" stroke="#7c3aed" stroke-dasharray="4 3" stroke-width="1.6"/><circle cx="148" cy="134" r="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><line x1="160" y1="134" x2="226" y2="134" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-a1-arr)"/><line x1="136" y1="134" x2="70" y2="134" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-a1-arr)"/><line x1="148" y1="122" x2="148" y2="56" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-a1-arr)"/><line x1="148" y1="146" x2="148" y2="212" stroke="#2563eb" stroke-width="1.8" marker-end="url(#phys-p3-2-u1-a1-arr)"/><rect x="252" y="54" width="206" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 高斯定律：Φ_E ＝ Q_內 / ε₀</text><text x="148" y="138" font-weight="700" fill="#b91c1c">+Q</text><text x="196" y="76" font-weight="700" fill="#0f766e">高斯面 S₂</text><text x="108" y="96" font-weight="700" fill="#6d28d9">S₁</text><text x="355" y="78" font-size="11.5" font-weight="700" fill="#1d4ed8">三大對稱電場速記</text><text x="355" y="106" fill="#334155">① 球對稱：E(4πr²) = Q_內/ε₀</text><text x="355" y="130" fill="#334155">② 無限長線：E = λ / (2πε₀r)</text><text x="355" y="154" fill="#334155">③ 無限大平面：E = σ / (2ε₀)</text><text x="355" y="182" font-weight="700" fill="#0f766e">平行板內兩板疊加：</text><text x="355" y="200" font-weight="700" fill="#0f766e">E = σ/(2ε₀) + σ/(2ε₀) = σ/ε₀</text><text x="240" y="242" fill="#475569">只要包圍電荷 Q_內 相同，通過 S₁ 與 S₂ 的總電通量完全相等</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] RC 電路充放電暫態與時間常數 τ",
                  isExtended: true,
                  content:
                    "[超綱延伸] 串聯電阻 R 與電容 C 接上電動勢 ε 的直流電源充電時，電容電量隨時間呈指數漸近增加：q(t) = Cε (1 − e^(−t/RC))，電流則呈指數衰減 i(t) = (ε/R) e^(−t/RC)。其中 τ = RC 稱為「時間常數」（單位秒 s）：經過 1 個 τ 時，充電達最大電量的 63.2%（1 − 1/e），放電則剩餘 36.8%（1/e）。剛接通瞬間（t = 0）未充電電容視同「短路」；充飽穩態（t → ∞）視同「斷路」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>τ</mi><mo>=</mo><mi>R</mi><mi>C</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>q</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>C</mi><mi>ε</mi><mo>(</mo><mn>1</mn><mo>−</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>t</mi><mo>/</mo><mi>τ</mi></mrow></msup><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] RC 電路充電時電容電壓 V_C(t) 與電流 i(t) 隨時間常數 τ 演化曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RC電路充電曲線與時間常數圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="64" y1="204" x2="436" y2="204" stroke="#475569" stroke-width="1.6"/><line x1="64" y1="54" x2="64" y2="204" stroke="#475569" stroke-width="1.6"/><line x1="64" y1="74" x2="430" y2="74" stroke="#94a3b8" stroke-dasharray="5 4"/><line x1="154" y1="74" x2="154" y2="204" stroke="#0d9488" stroke-dasharray="4 3"/><path d="M 64 204 Q 104 114 154 122 T 290 80 T 426 75" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 64 74 Q 104 164 154 156 T 290 198 T 426 203" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 3"/><circle cx="154" cy="122" r="4" fill="#2563eb"/><circle cx="154" cy="156" r="4" fill="#dc2626"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] RC 電路充電暫態：時間常數 τ ＝ RC</text><text x="44" y="78" font-weight="700" fill="#334155">100%</text><text x="154" y="220" font-weight="700" fill="#0f766e">t = τ = RC</text><text x="244" y="220" fill="#475569">2τ</text><text x="334" y="220" fill="#475569">3τ</text><text x="296" y="66" font-weight="700" fill="#1d4ed8">電容電量 q(t) → 漸近 Cε（t = τ 達 63.2%）</text><text x="316" y="184" font-weight="700" fill="#dc2626">電流 i(t) → 衰減至 0（t = τ 剩 36.8%）</text><text x="240" y="244" fill="#475569">記憶口訣：剛接通電容如「短路」（電流最大 ε/R），充飽後如「斷路」（電流為 0）</text></g></svg>'
                }
              ],
              quickCheck:
                "單位檢驗：1 Ω × 1 F = (V/A) × (C/V) = C / (C/s) = 1 s，因此 τ = RC 的因次確為時間！"
            }
          },
          confusions: [
            {
              title: "電場 E = 0 與電位 V = 0 互不蘊含",
              compareTable: {
                headers: ["空間位置", "電場強度 E", "電位 V（取無窮遠為 0）"],
                rows: [
                  ["等量異性電荷 +Q、−Q 連線中點", "E ≠ 0（兩者同向相加）", "V = 0（正負抵消）"],
                  ["等量同性電荷 +Q、+Q 連線中點", "E = 0（兩者反向抵消）", "V > 0（兩正值相加）"],
                  ["靜電平衡帶正電金屬球內部", "E = 0（靜電屏蔽）", "V = kQ/R > 0（等位體）"]
                ]
              },
              trapAlert:
                "某點電場為零不代表電位為零，電位為零也不代表電場為零！電場對應的是電位的「空間斜率（梯度）」，而非電位本身數值。"
            },
            {
              title: "電容串並聯 vs. 電阻串並聯公式",
              compareTable: {
                headers: ["連接方式", "電阻等效值", "電容等效值"],
                rows: [
                  ["串聯", "R_eq = R₁ + R₂（變大）", "1/C_eq = 1/C₁ + 1/C₂（變小，各電容電量 Q 相等）"],
                  ["並聯", "1/R_eq = 1/R₁ + 1/R₂（變小）", "C_eq = C₁ + C₂（變大，各電容電壓 V 相等）"]
                ]
              },
              trapAlert:
                "電容串聯使等效板距變大故電容變小（倒數和）；並聯使等效面積變大故電容變大（直接加），切勿與電阻搞混！"
            }
          ],
          questions: [
            {
              id: "phys-p3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理IV・點電荷電場與電位",
              stem: "真空中將兩個點電荷 +Q 與 −Q 分別固定於 x = −a 與 x = +a 處（取無窮遠處電位為 0）。關於原點 x = 0 處的合電場量值 E 與電位 V，下列敘述何者正確？",
              options: [
                { label: "A", text: "E = 0，V = 0" },
                { label: "B", text: "E = 2kQ / a²（向 +x 方向），V = 0" },
                { label: "C", text: "E = 2kQ / a²（向 −x 方向），V = 2kQ / a" },
                { label: "D", text: "E = 0，V = 2kQ / a" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "+Q 在原點產生向 +x 的電場 kQ/a²；−Q 在原點也產生向 +x 的電場 kQ/a²，兩者同向相加得 E = 2kQ/a²（向 +x）。",
                  "電位為純量直接代數相加：V = k(+Q)/a + k(−Q)/a = 0。"
                ],
                conceptBasis: "電場為向量疊加、電位為純量代數和。",
                optionAnalysis: {
                  A: "錯誤：誤以為異性電荷的電場會相互抵消，實際上兩者在中間方向相同。",
                  B: "正確：電場同向相加為 2kQ/a²（向 +x），電位正負抵消為 0。",
                  C: "錯誤：電場方向與電位正負號皆誤判。",
                  D: "錯誤：此為兩等量「正電荷」置於兩側時的結果。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理IV・均勻電場與加速",
              stem: "兩平行金屬板相距 2.0 cm，兩板間電位差為 400 V。一電子（電量 −1.6 × 10⁻¹⁹ C）由負極板靜止釋放，加速飛向正極板。則兩板間的均勻電場量值與電子到達正極板時獲得的動能分別為何？",
              options: [
                { label: "A", text: "電場 2.0 × 10⁴ V/m，動能 400 eV" },
                { label: "B", text: "電場 200 V/m，動能 400 eV" },
                { label: "C", text: "電場 2.0 × 10⁴ V/m，動能 8.0 eV" },
                { label: "D", text: "電場 800 V/m，動能 400 J" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "均勻電場 E = ΔV / d = 400 V / 0.020 m = 2.0 × 10⁴ V/m。",
                  "由能量守恆，電子獲得的動能 K = |q| ΔV = 1 e × 400 V = 400 eV（= 6.4 × 10⁻¹⁷ J）。"
                ],
                conceptBasis: "均勻電場 E = ΔV / d，電荷跨電位差 ΔV 獲得動能 qΔV。",
                optionAnalysis: {
                  A: "正確：E = 400 / 0.02 = 2.0 × 10⁴ V/m，K = 400 eV。",
                  B: "錯誤：板距 2.0 cm 未換算為公尺（0.02 m）。",
                  C: "錯誤：動能計算誤乘板距 d，忽略電位能差僅與 ΔV 有關。",
                  D: "錯誤：電場誤用乘法，且能量單位誤將 eV 寫成焦耳 J。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・電容器斷電拉開",
              stem: "將一空氣平行板電容器接上直流電源充飽電後「斷開電源」，此時儲存的靜電能為 U₀。接著用絕緣手把緩慢將兩極板間距拉大為原來的 2 倍，則拉開後電容器的電位差與靜電能變為原來的幾倍？",
              options: [
                { label: "A", text: "電位差 1 倍，靜電能 1/2 倍" },
                { label: "B", text: "電位差 1/2 倍，靜電能 1/2 倍" },
                { label: "C", text: "電位差 2 倍，靜電能 2 倍" },
                { label: "D", text: "電位差 2 倍，靜電能 4 倍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "斷開電源代表極板帶電量 Q 保持不變。",
                  "間距 d 增為 2 倍，由 C = ε₀A/d 知電容減為 C' = C₀ / 2。",
                  "電位差 V' = Q / C' = 2V₀；靜電能 U' = Q² / (2C') = 2U₀（增加的能量來自外力克服極板引力所作的正功）。"
                ],
                conceptBasis: "斷開電源時 Q 守恆，C ∝ 1/d，V = Q/C，U = Q²/(2C)。",
                optionAnalysis: {
                  A: "錯誤：此為「保持連接電源（V 固定）」時的變化結果。",
                  B: "錯誤：誤以為板距拉大電容變大導致電壓與能量減半。",
                  C: "正確：Q 固定、C 減半 ⇒ V 增為 2 倍且 U 增為 2 倍。",
                  D: "錯誤：套用 U = ½CV² 時忘記 C 也同步減半，導致誤算為 4 倍。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・電容串並聯儲能",
              stem: "將一個 6 μF 與一個 3 μF 的電容器「串聯」後，接上 12 V 的直流電池充飽電。則此組合電路的等效電容與總儲存靜電能分別為何？",
              options: [
                { label: "A", text: "等效電容 9 μF，總儲能 648 μJ" },
                { label: "B", text: "等效電容 2 μF，總儲能 288 μJ" },
                { label: "C", text: "等效電容 4.5 μF，總儲能 324 μJ" },
                { label: "D", text: "等效電容 2 μF，總儲能 144 μJ" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "電容串聯採倒數相加：1/C_eq = 1/6 + 1/3 = 3/6 = 1/2 ⇒ C_eq = 2 μF。",
                  "總靜電能 U = ½ C_eq V² = ½ × 2 μF × (12 V)² = 144 μJ。"
                ],
                conceptBasis: "電容串聯 1/C_eq = 1/C₁ + 1/C₂，儲能 U = ½ CV²。",
                optionAnalysis: {
                  A: "錯誤：誤用並聯公式直接相加（6 + 3 = 9 μF）。",
                  B: "錯誤：計算儲能時漏乘 1/2，算成 CV² = 288 μJ。",
                  C: "錯誤：等效電容誤取算術平均 4.5 μF。",
                  D: "正確：C_eq = 2 μF，U = ½ × 2 × 144 = 144 μJ。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・帶電金屬球殼",
              stem: "一半徑為 R 的孤立空心金屬球殼帶有淨正電荷 +Q，達靜電平衡。關於球心（r = 0）與距球心 2R 處的電場與電位，下列何者正確？（取無窮遠電位為 0）",
              options: [
                { label: "A", text: "球心處電場為 0、電位為 kQ / R；2R 處電場為 kQ / (4R²)" },
                { label: "B", text: "球心處電場為 0、電位為 0；2R 處電場為 kQ / (4R²)" },
                { label: "C", text: "球心處電場為 kQ / R²、電位為 kQ / R；2R 處電位為 kQ / (2R)" },
                { label: "D", text: "球心處電場為 0、電位為 kQ / R；2R 處電場為 kQ / (2R²)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "靜電平衡導體球殼內部（r < R）電場處處為 0，故內部電位處處相等且等於球面電位 V = kQ / R。",
                  "球殼外部（r ≥ R）可視為電荷集中於球心，故在 r = 2R 處電場 E = kQ / (2R)² = kQ / (4R²)。"
                ],
                conceptBasis: "靜電平衡金屬球殼內 E = 0、V = kQ/R；外部同點電荷分佈。",
                optionAnalysis: {
                  A: "正確：球心 E = 0、V = kQ/R；2R 處 E = kQ/(4R²)。",
                  B: "錯誤：誤以為球內電場為 0 代表電位也是 0。",
                  C: "錯誤：導體球殼內部電場必為 0，不可能是 kQ/R²。",
                  D: "錯誤：球外電場與距離平方成反比，2R 處分母應為 4R² 而非 2R²。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗素養・克希荷夫迴路",
              stem: "如某直流單迴路串聯兩個電池（電動勢分別為 12 V 與 4 V，採「正極接正極」反向串聯）及一個 4 Ω 電阻（忽略電池內電阻）。則此迴路中的電流大小與流向為何？",
              options: [
                { label: "A", text: "4.0 A，由 12 V 電池正極流出" },
                { label: "B", text: "2.0 A，由 12 V 電池正極流出" },
                { label: "C", text: "2.0 A，由 4 V 電池正極流出" },
                { label: "D", text: "3.0 A，由 12 V 電池正極流出" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "兩電池正極相接屬於反向串聯，依克希荷夫迴路定則：12 V − 4 V − I(4 Ω) = 0。",
                  "解得 I = (12 − 4) / 4 = 8 / 4 = 2.0 A，電流由較高電動勢的 12 V 電池正極流出（對 4 V 電池充電）。"
                ],
                conceptBasis: "克希荷夫迴路定則 ΣΔV = 0。",
                optionAnalysis: {
                  A: "錯誤：誤將反向串聯的兩電動勢相加（12 + 4 = 16 V）。",
                  B: "正確：淨電動勢 12 − 4 = 8 V，I = 8 / 4 = 2.0 A，由 12 V 正極流出。",
                  C: "錯誤：電流方向判反，應由電動勢較大者主導流出。",
                  D: "錯誤：忽略了 4 V 電池的反向電位差，直接算 12 / 4 = 3.0 A。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 高斯定律",
              stem: "[超綱延伸] 空間中有一半徑為 R 的封閉球面，其內部包圍了 +5q 與 −2q 兩個點電荷，球面外部不遠處另有一個 +10q 的點電荷。依據高斯定律，通過此封閉球面的總電通量 Φ_E 為何？",
              options: [
                { label: "A", text: "13q / ε₀" },
                { label: "B", text: "7q / ε₀" },
                { label: "C", text: "3q / ε₀" },
                { label: "D", text: "−3q / ε₀" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "高斯定律指出 Φ_E = Q_內 / ε₀，總電通量僅取決於封閉曲面「內部」的淨電荷。",
                  "外部電荷 +10q 穿入與穿出球面的電力線數目完全相等，淨電通量貢獻為 0。",
                  "內部淨電荷 Q_內 = (+5q) + (−2q) = +3q，故 Φ_E = 3q / ε₀。"
                ],
                conceptBasis: "高斯定律 Φ_E = Q_內 / ε₀，外部電荷對封閉面淨通量貢獻為零。",
                optionAnalysis: {
                  A: "錯誤：誤將球面外部的 +10q 也計入淨通量。",
                  B: "錯誤：誤將內部兩電荷取絕對值相加（5 + 2 = 7）。",
                  C: "正確：Q_內 = 5q − 2q = 3q，故 Φ_E = 3q / ε₀。",
                  D: "錯誤：正負號顛倒。"
                }
              }
            },
            {
              id: "phys-p3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] RC 暫態電路",
              stem: "[超綱延伸] 將一電阻 R = 50 kΩ 與一未充電的電容器 C = 40 μF 串聯後，於 t = 0 接上 10 V 的理想直流電池。請問此 RC 電路的時間常數 τ 以及剛接通瞬間（t = 0⁺）的初始電流分別為何？",
              options: [
                { label: "A", text: "τ = 2.0 s，初始電流 0 mA" },
                { label: "B", text: "τ = 0.5 s，初始電流 0.20 mA" },
                { label: "C", text: "τ = 20 s，初始電流 2.0 mA" },
                { label: "D", text: "τ = 2.0 s，初始電流 0.20 mA" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "時間常數 τ = R × C = (50 × 10³ Ω) × (40 × 10⁻⁶ F) = 2000 × 10⁻³ s = 2.0 s。",
                  "t = 0⁺ 瞬間未充電電容兩端電壓為 0（視同短路），故初始電流 i(0) = ε / R = 10 V / (50 × 10³ Ω) = 2.0 × 10⁻⁴ A = 0.20 mA。"
                ],
                conceptBasis: "RC 時間常數 τ = RC；充電瞬間電容視同短路，初始電流為 ε/R。",
                optionAnalysis: {
                  A: "錯誤：將剛接通瞬間誤當成充飽穩態（斷路，電流為 0）。",
                  B: "錯誤：時間常數數值計算錯誤（50×40 誤算為 500）。",
                  C: "錯誤：kΩ（10³）與 μF（10⁻⁶）指數相乘差了 10 倍。",
                  D: "正確：τ = 2.0 s，i(0) = 10 / 50000 = 0.20 mA。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p3-2-u2  Ch5 磁場、勞侖茲力與電磁感應
           ================================================================== */
        {
          id: "p3-2-u2",
          gradeId: "p3",
          gradeLabel: "高三",
          semesterId: "p3-2",
          semesterLabel: "三下",
          bookLabel: "選修物理IV-V",
          track: "選修IV-V",
          code: "Ch5",
          title: "磁場、勞侖茲力與電磁感應",
          subtitle: "必歐-沙伐與安培定律、帶電粒子磁場迴旋、法拉第電磁感應、冷次定律與發電機",
          examTags: ["分科必考", "勞侖茲力迴旋", "法拉第感應", "冷次定律"],
          summary:
            "掌握長直導線、圓形線圈與螺線管之電流磁效應，分析帶電粒子於均勻磁場中的等速圓周迴旋（質譜儀與速度選擇器）；深入推導法拉第電磁感應定律、動生電動勢 ε = Bℓv、冷次定律能量守恆意義，以及交流發電機與自感暫態。",
          lessons: {
            basic: {
              focus: "熟練長直導線與螺線管磁場公式、右手定則，以及磁力不作功之勞侖茲力特性",
              keyPoints: [
                {
                  heading: "電流磁效應：必歐-沙伐與安培定律結果",
                  content:
                    "載流導線周圍會產生磁場，方向由安培右手定則決定（拇指指電流、四指環繞即磁場方向）。三大必背對稱磁場量值：① 無限長直導線距 r 處 B = μ₀ I / (2πr)；② 半徑 R 單匝圓形線圈圓心處 B = μ₀ I / (2R)；③ 單位長度匝數 n（= N/L）的長螺線管內部均勻磁場 B = μ₀ n I（其中 μ₀ = 4π × 10⁻⁷ T·m/A）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>B</mi><mtext>長直</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>π</mi><mi>r</mi></mrow></mfrac><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>B</mi><mtext>圓心</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mi>I</mi></mrow><mrow><mn>2</mn><mi>R</mi></mrow></mfrac><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>B</mi><mtext>螺線管</mtext></msub><mo>=</mo><msub><mi>μ</mi><mn>0</mn></msub><mi>n</mi><mi>I</mi></mrow></math>',
                  svgCaption: "長直載流導線同心圓磁場與長螺線管內部均勻磁場分佈示意圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長直導線與螺線管磁場比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-2-u2-b1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="248" y="44" width="212" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="126" y1="202" x2="126" y2="86" stroke="#dc2626" stroke-width="3" marker-end="url(#phys-p3-2-u2-b1-arr)"/><ellipse cx="126" cy="144" rx="56" ry="20" fill="none" stroke="#2563eb" stroke-width="1.8"/><ellipse cx="126" cy="144" rx="34" ry="12" fill="none" stroke="#60a5fa" stroke-width="1.5"/><path d="M 284 114 Q 294 86 304 114 Q 314 142 324 114 Q 334 86 344 114 Q 354 142 364 114 Q 374 86 384 114 Q 394 142 404 114 Q 414 86 424 114" fill="none" stroke="#b45309" stroke-width="2.2"/><line x1="274" y1="114" x2="432" y2="114" stroke="#0d9488" stroke-width="2.2" marker-end="url(#phys-p3-2-u2-b1-arrG)"/><line x1="274" y1="130" x2="432" y2="130" stroke="#0d9488" stroke-width="1.6" marker-end="url(#phys-p3-2-u2-b1-arrG)"/><line x1="274" y1="98" x2="432" y2="98" stroke="#0d9488" stroke-width="1.6" marker-end="url(#phys-p3-2-u2-b1-arrG)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">電流磁效應：長直導線 vs. 長螺線管</text><text x="126" y="68" font-weight="700" fill="#1d4ed8">長直載流導線</text><text x="148" y="96" font-weight="700" fill="#dc2626">電流 I</text><text x="126" y="182" font-weight="700" fill="#2563eb">B = μ₀I / (2πr)</text><text x="126" y="224" fill="#475569">同心圓磁力線，∝ 1/r</text><text x="354" y="68" font-weight="700" fill="#0f766e">理想長螺線管</text><text x="354" y="168" font-weight="700" fill="#0f766e">內部均勻磁場 B = μ₀nI</text><text x="354" y="190" fill="#334155">n = N / L（單位長度匝數）</text><text x="354" y="224" fill="#475569">與管徑無關，外部磁場近乎為 0</text></g></svg>'
                },
                {
                  heading: "勞侖茲力與帶電粒子磁場等速圓周運動",
                  content:
                    "電量 q、速度 v 的帶電粒子垂直射入均勻磁場 B 時，受磁力 F = qvB（方向由右手開掌定則決定，負電荷反向）。因磁力恆垂直於速度 v，故「磁力永不作功」，不改變粒子動能與速率，僅充當向心力使粒子作等速圓周運動：qvB = mv² / R，推得迴旋半徑 R = mv / (qB) 與迴旋週期 T = 2πm / (qB)（週期竟然與速率 v、半徑 R 無關！）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>R</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>v</mi></mrow><mrow><mo>|</mo><mi>q</mi><mo>|</mo><mi>B</mi></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>π</mi><mi>m</mi></mrow><mrow><mo>|</mo><mi>q</mi><mo>|</mo><mi>B</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "帶電粒子垂直射入均勻磁場（⊗ 入紙面）之等速圓周迴旋與向心磁力",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="帶電粒子在均勻磁場中迴旋示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u2-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-2-u2-b2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="44" width="224" height="194" rx="8" fill="#eff6ff" stroke="#93c5fd"/><circle cx="138" cy="140" r="62" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/><circle cx="138" cy="140" r="3" fill="#0f172a"/><circle cx="138" cy="202" r="7" fill="#dc2626"/><line x1="145" y1="202" x2="196" y2="202" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p3-2-u2-b2-arrB)"/><line x1="138" y1="195" x2="138" y2="152" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-2-u2-b2-arrR)"/><rect x="268" y="44" width="188" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">帶電粒子在均勻磁場中的迴旋運動</text><text x="54" y="70" fill="#64748b">⊗ B 入紙面</text><text x="220" y="70" fill="#64748b">⊗</text><text x="54" y="220" fill="#64748b">⊗</text><text x="220" y="220" fill="#64748b">⊗</text><text x="138" y="206" font-size="9.5" font-weight="700" fill="#ffffff">+q</text><text x="196" y="192" font-weight="700" fill="#2563eb">v</text><text x="160" y="168" font-weight="700" fill="#dc2626">F_B</text><text x="114" y="128" font-weight="700" fill="#1d4ed8">半徑 R</text><text x="362" y="72" font-size="11.5" font-weight="700" fill="#1d4ed8">兩大核心結論</text><text x="362" y="102" fill="#334155">① 磁力恆垂直 v → 不作功</text><text x="362" y="124" fill="#334155">（粒子速率與動能不變）</text><text x="362" y="156" font-weight="700" fill="#0f766e">② R = mv / (qB)</text><text x="362" y="178" fill="#334155">動量越大，迴旋半徑越大</text><text x="362" y="206" font-weight="700" fill="#b91c1c">③ T = 2πm / (qB)</text><text x="362" y="226" fill="#475569">週期與速率 v 完全無關！</text></g></svg>'
                }
              ],
              quickCheck:
                "平行兩長直載流導線間的磁力口訣：「同向電流相吸、反向電流相斥」（F/L = μ₀ I₁ I₂ / 2πd）。"
            },
            standard: {
              focus: "掌握法拉第電磁感應定律、冷次定律方向判定、動生電動勢 ε = Bℓv 與速度選擇器",
              keyPoints: [
                {
                  heading: "法拉第電磁感應與冷次定律（Lenz's Law）",
                  content:
                    "當通過 N 匝封閉線圈的磁通量 Φ_B = B A cos θ 隨時間發生「變化」時，線圈會產生感應電動勢 ε = −N (ΔΦ_B / Δt)。負號即「冷次定律」：感應電流所產生的磁場，恆反抗原本磁通量的變化（增則反、減則同；來拒去留），此乃能量守恆定律在電磁學中的具體展現。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>ε</mi><mo>=</mo><mo>−</mo><mi>N</mi><mfrac><mrow><mi>Δ</mi><msub><mi>Φ</mi><mi>B</mi></msub></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>Φ</mi><mi>B</mi></msub><mo>=</mo><mi>B</mi><mi>A</mi><mo>cos</mo><mi>θ</mi></mrow></math>',
                  svgCaption: "條形磁鐵 N 極插入線圈時，線圈產生反抗磁場（上方呈 N 極）之冷次定律圖解",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="法拉第定律與冷次定律磁鐵插入線圈示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u2-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="phys-p3-2-u2-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="92" y="54" width="44" height="36" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/><rect x="92" y="90" width="44" height="36" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><line x1="154" y1="68" x2="154" y2="118" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-p3-2-u2-s1-arrR)"/><ellipse cx="114" cy="176" rx="56" ry="18" fill="none" stroke="#b45309" stroke-width="2.6"/><ellipse cx="114" cy="196" rx="56" ry="18" fill="none" stroke="#b45309" stroke-width="2.6"/><line x1="114" y1="210" x2="114" y2="148" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p3-2-u2-s1-arrB)"/><rect x="218" y="48" width="238" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">冷次定律：反抗磁通量變化（來拒去留）</text><text x="114" y="77" font-weight="700" fill="#1d4ed8">S</text><text x="114" y="113" font-weight="700" fill="#b91c1c">N</text><text x="176" y="96" font-weight="700" fill="#dc2626">向下插入</text><text x="148" y="158" font-weight="700" fill="#2563eb">B_感 向上</text><text x="114" y="234" font-weight="700" fill="#b45309">俯視逆時針感應電流</text><text x="337" y="76" font-size="11.5" font-weight="700" fill="#1d4ed8">冷次定律判斷三步驟</text><text x="337" y="106" fill="#334155">1. 原磁場方向：N 極向下</text><text x="337" y="130" fill="#334155">2. 磁通量變化：向下「增加」</text><text x="337" y="154" font-weight="700" fill="#2563eb">3. 感應磁場：須「向上」反抗</text><text x="337" y="182" fill="#334155">右手安培定則 → 俯視逆時針電流</text><text x="337" y="210" font-weight="700" fill="#0f766e">本質：外力克服斥力作功轉為電能</text></g></svg>'
                },
                {
                  heading: "動生電動勢（ε = Bℓv）與滑軌發電功率",
                  content:
                    "長度 ℓ 的金屬棒垂直切割均勻磁場 B 以速率 v 移動時，棒內自由電子受勞侖茲力分離至兩端，形成動生電動勢 ε = Bℓv。若金屬棒在電阻為 R 的 U 形導軌上滑動，感應電流 I = Bℓv / R，棒受反向安培磁煞車力 F_B = IℓB = B²ℓ²v / R，維持等速所需外力功率 P_外 = F_B v = B²ℓ²v² / R 恰等於電阻焦耳熱功率 I²R。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>ε</mi><mo>=</mo><mi>B</mi><mi>ℓ</mi><mi>v</mi><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>I</mi><mo>=</mo><mfrac><mrow><mi>B</mi><mi>ℓ</mi><mi>v</mi></mrow><mi>R</mi></mfrac><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>P</mi><mtext>熱</mtext></msub><mo>=</mo><mfrac><mrow><msup><mi>B</mi><mn>2</mn></msup><msup><mi>ℓ</mi><mn>2</mn></msup><msup><mi>v</mi><mn>2</mn></msup></mrow><mi>R</mi></mfrac></mrow></math>',
                  svgCaption: "金屬棒在均勻磁場中沿 U 形導軌等速滑動產生動生電動勢與反向磁煞車力",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="U形導軌金屬棒切割磁力線動生電動勢示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u2-s2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p3-2-u2-s2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="44" y="54" width="392" height="148" rx="8" fill="#eff6ff" stroke="#bfdbfe"/><line x1="88" y1="84" x2="396" y2="84" stroke="#334155" stroke-width="3"/><line x1="88" y1="176" x2="396" y2="176" stroke="#334155" stroke-width="3"/><line x1="88" y1="84" x2="88" y2="112" stroke="#334155" stroke-width="3"/><line x1="88" y1="148" x2="88" y2="176" stroke="#334155" stroke-width="3"/><rect x="76" y="112" width="24" height="36" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><rect x="272" y="76" width="12" height="108" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/><line x1="288" y1="130" x2="344" y2="130" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p3-2-u2-s2-arrB)"/><line x1="268" y1="130" x2="212" y2="130" stroke="#dc2626" stroke-width="2.4" marker-end="url(#phys-p3-2-u2-s2-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">動生電動勢：ε ＝ Bℓv（機械能轉電能）</text><text x="88" y="134" font-weight="700" fill="#b45309">R</text><text x="150" y="110" fill="#64748b">⊗ B 入紙面</text><text x="150" y="160" fill="#64748b">⊗</text><text x="366" y="110" fill="#64748b">⊗</text><text x="366" y="160" fill="#64748b">⊗</text><text x="320" y="118" font-weight="700" fill="#2563eb">拉動 v (F_外)</text><text x="234" y="118" font-weight="700" fill="#dc2626">磁煞車 F_B</text><text x="278" y="68" font-weight="700" fill="#dc2626">上端電位較高 (+)</text><text x="278" y="198" font-weight="700" fill="#1d4ed8">下端電位較低 (−)</text><text x="240" y="226" fill="#334155">感應電流逆時針流動：外力功率 F_外·v ＝ 電阻發熱功率 I²R ＝ B²ℓ²v² / R</text><text x="240" y="244" font-size="10" fill="#475569">注意：金屬棒內部電流由低電位(−)流向高電位(+)，扮演電池角色</text></g></svg>'
                }
              ],
              quickCheck:
                "速度選擇器（正交電場 E 與磁場 B）中，只有滿足 qE = qvB 即速率 v = E / B 的粒子能直線通過，與粒子質量和電量皆無關！"
            },
            advanced: {
              focus: "分析交流發電機與變壓器原理，並延伸探討 [超綱延伸] 電感自感電動勢與磁場儲能",
              keyPoints: [
                {
                  heading: "交流發電機電動勢與理想變壓器",
                  content:
                    "N 匝面積 A 的線圈在均勻磁場 B 中以角頻率 ω 等速轉動時，磁通量 Φ(t) = BA cos(ωt)，由法拉第定律微分得正弦交流電動勢 ε(t) = NBAω sin(ωt)，峰值 ε_max = NBAω。理想變壓器利用鐵芯互感升降交流電壓，滿足 V₁ / V₂ = N₁ / N₂ = I₂ / I₁（功率守恆 P₁ = P₂）；高壓輸電可大幅降低輸電線電流，使焦耳熱損耗 I²R_線 大幅減少。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>ε</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>N</mi><mi>B</mi><mi>A</mi><mi>ω</mi><mo>sin</mo><mo>(</mo><mi>ω</mi><mi>t</mi><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mfrac><msub><mi>V</mi><mn>1</mn></msub><msub><mi>V</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>N</mi><mn>1</mn></msub><msub><mi>N</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>I</mi><mn>2</mn></msub><msub><mi>I</mi><mn>1</mn></msub></mfrac></mrow></math>',
                  svgCaption: "交流發電機轉動時 Φ_B(t) 與 ε(t) 相位差 90°（磁通量為 0 時感應電動勢最大）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="交流發電機磁通量與電動勢相位圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="56" y1="134" x2="444" y2="134" stroke="#475569" stroke-width="1.5"/><line x1="56" y1="54" x2="56" y2="214" stroke="#475569" stroke-width="1.5"/><path d="M 56 70 Q 100 70 144 134 T 232 198 T 320 134 T 408 70" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3"/><path d="M 56 134 Q 100 20 144 134 T 232 134 T 320 134 T 408 134" fill="none" stroke="#dc2626" stroke-width="2.6"/><circle cx="144" cy="134" r="3.5" fill="#0f172a"/><circle cx="232" cy="134" r="3.5" fill="#0f172a"/><circle cx="320" cy="134" r="3.5" fill="#0f172a"/><circle cx="408" cy="134" r="3.5" fill="#0f172a"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">交流發電機：Φ_B(t) 與 ε(t) 相位差 90°</text><text x="144" y="152" fill="#475569">T/4</text><text x="232" y="152" fill="#475569">T/2</text><text x="320" y="152" fill="#475569">3T/4</text><text x="408" y="152" fill="#475569">T</text><text x="108" y="62" font-weight="700" fill="#dc2626">ε(t) = NBAω sin(ωt)</text><text x="278" y="206" font-weight="700" fill="#2563eb">Φ_B(t) = BA cos(ωt)</text><text x="240" y="238" fill="#334155">當線圈平面「平行」磁場時：Φ_B = 0，但切割磁力線最快，感應電動勢最大！</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 自感電動勢（Inductance）與磁場儲能",
                  isExtended: true,
                  content:
                    "[超綱延伸] 線圈自身電流變化時，其內部磁通量同步變化，會感應出反抗電流改變的「自感電動勢」ε_L = −L (dI/dt)，其中 L 為自感係數（單位亨利 H）。通有電流 I 的電感器內部磁場儲存的磁能為 U_B = ½ L I²。由於電感會反抗電流突變，因此直流電開關切斷瞬間常在開關處產生高壓火花。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>ε</mi><mi>L</mi></msub><mo>=</mo><mo>−</mo><mi>L</mi><mfrac><mrow><mi>d</mi><mi>I</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>U</mi><mi>B</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>L</mi><msup><mi>I</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "[超綱延伸] 電容器（靜電儲能）與電感器（磁場儲能）對偶性質對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電感自感電動勢與電容對偶比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="194" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="248" y="44" width="212" height="194" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/><line x1="84" y1="106" x2="118" y2="106" stroke="#1d4ed8" stroke-width="2.2"/><line x1="118" y1="86" x2="118" y2="126" stroke="#1d4ed8" stroke-width="3"/><line x1="134" y1="86" x2="134" y2="126" stroke="#1d4ed8" stroke-width="3"/><line x1="134" y1="106" x2="168" y2="106" stroke="#1d4ed8" stroke-width="2.2"/><line x1="292" y1="106" x2="314" y2="106" stroke="#6d28d9" stroke-width="2.2"/><path d="M 314 106 Q 324 82 334 106 Q 344 82 354 106 Q 364 82 374 106 Q 384 82 394 106" fill="none" stroke="#6d28d9" stroke-width="2.4"/><line x1="394" y1="106" x2="416" y2="106" stroke="#6d28d9" stroke-width="2.2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 電容（C）與電感（L）電磁儲能對偶</text><text x="126" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8">電容器 C（單位 F）</text><text x="126" y="152" fill="#334155">反抗「電壓」突變</text><text x="126" y="176" font-weight="700" fill="#1d4ed8">電場儲能 U_E = ½CV²</text><text x="126" y="200" fill="#475569">直流穩態視同：斷路</text><text x="126" y="222" fill="#475569">時間常數 τ = RC</text><text x="354" y="68" font-size="11.5" font-weight="700" fill="#6d28d9">電感器 L（單位 H）</text><text x="354" y="152" fill="#334155">反抗「電流」突變</text><text x="354" y="176" font-weight="700" fill="#6d28d9">磁場儲能 U_B = ½LI²</text><text x="354" y="200" fill="#475569">直流穩態視同：短路</text><text x="354" y="222" fill="#475569">時間常數 τ = L / R</text></g></svg>'
                }
              ],
              quickCheck:
                "變壓器僅適用於「交流電（AC）」；若將直流電池接上變壓器初級線圈，穩態磁通量不變，次級線圈輸出電壓為 0 V！"
            }
          },
          confusions: [
            {
              title: "磁通量 Φ_B 最大 vs. 感應電動勢 ε 最大",
              compareTable: {
                headers: ["線圈與磁場夾角", "磁通量 Φ_B = BA cos θ", "感應電動勢量值 |ε| = NBAω|sin θ|"],
                rows: [
                  ["線圈平面垂直磁場（θ = 0°）", "最大值 BA", "瞬間為 0（磁通量變化率為 0）"],
                  ["線圈平面平行磁場（θ = 90°）", "瞬間為 0", "最大值 NBAω（切割磁力線速率最快）"]
                ]
              },
              trapAlert:
                "感應電動勢取決於磁通量的「變化率（ΔΦ/Δt）」，而非磁通量本身大小！磁通量為零時，變化率反而最大！"
            },
            {
              title: "右手安培定則 vs. 右手開掌定則（磁場 vs. 磁力）",
              compareTable: {
                headers: ["使用時機", "定則名稱", "拇指／四指／掌心對應"],
                rows: [
                  ["由電流 I 求產生的磁場 B", "安培右手定則", "拇指指電流 I，四指彎曲方向即磁場 B（線圈則反過來）"],
                  ["由速度 v（或電流 I）與外磁場 B 求受力 F", "右手開掌定則", "拇指指正電荷速度 v（或 I），四指指外磁場 B，掌心推力即 F（負電荷取手背）"]
                ]
              },
              trapAlert:
                "處理帶負電的電子時，套用右手開掌定則後務必「反向（手背方向）」，否則會把迴旋方向判成順逆相反！"
            }
          ],
          questions: [
            {
              id: "phys-p3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理IV・螺線管磁場",
              stem: "一理想長螺線管總長度為 0.40 m，共均勻繞有 800 匝線圈，通以 5.0 A 的直流電流。已知真空磁導率 μ₀ = 4π × 10⁻⁷ T·m/A，則螺線管內部的磁場強度約為多少 T？",
              options: [
                { label: "A", text: "4π × 10⁻³ T" },
                { label: "B", text: "1.6π × 10⁻³ T" },
                { label: "C", text: "2π × 10⁻³ T" },
                { label: "D", text: "4π × 10⁻² T" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "計算單位長度匝數 n = N / L = 800 / 0.40 = 2000 匝/m。",
                  "代入長螺線管磁場公式 B = μ₀ n I = (4π × 10⁻⁷) × 2000 × 5.0 = 4π × 10⁻³ T。"
                ],
                conceptBasis: "理想長螺線管內部磁場 B = μ₀ (N/L) I。",
                optionAnalysis: {
                  A: "正確：n = 2000 m⁻¹，B = 4π×10⁻⁷ × 2000 × 5 = 4π × 10⁻³ T。",
                  B: "錯誤：誤將總匝數 800 直接代入 n，漏除以長度 0.40 m。",
                  C: "錯誤：計算結果少乘了 2 倍。",
                  D: "錯誤：科學記號指數多算了一個 10 倍。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理IV・帶電粒子磁場迴旋",
              stem: "一個質子（質量 m，電量 +e）與一個 α 粒子（氦核，質量 4m，電量 +2e）以「相同的動能」垂直射入同一均勻磁場中作等速圓周運動。則質子與 α 粒子的迴旋半徑之比 R_p : R_α 為何？",
              options: [
                { label: "A", text: "1 : 2" },
                { label: "B", text: "1 : 1" },
                { label: "C", text: "2 : 1" },
                { label: "D", text: "1 : 4" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "粒子動量 p = √(2mK)，代入迴旋半徑公式 R = mv / (qB) = √(2mK) / (qB)。",
                  "在相同 K 與 B 下，R ∝ √m / q。",
                  "質子：√1 / 1 = 1；α 粒子：√4 / 2 = 2 / 2 = 1，故 R_p : R_α = 1 : 1。"
                ],
                conceptBasis: "同動能帶電粒子磁場迴旋半徑 R = √(2mK) / (qB)。",
                optionAnalysis: {
                  A: "錯誤：此為「相同速率」而非「相同動能」時的半徑比（m/q 比值 1 : 2）。",
                  B: "正確：√m / q 對質子與 α 粒子皆為 1，故迴旋半徑完全相同。",
                  C: "錯誤：比值倒置。",
                  D: "錯誤：僅比較質量比 1 : 4，未開根號且未除以電量。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・速度選擇器",
              stem: "一質譜儀的速度選擇器區域內，存在相互垂直的均勻電場 E = 3.0 × 10⁴ V/m 與均勻磁場 B = 0.15 T。一束混合多種離子的帶電粒子垂直射入此區域，欲沿直線不偏折通過此區域，離子的速率須為何？",
              options: [
                { label: "A", text: "4.5 × 10³ m/s" },
                { label: "B", text: "5.0 × 10⁻⁶ m/s" },
                { label: "C", text: "2.0 × 10⁵ m/s" },
                { label: "D", text: "須視離子的電量與質量而定" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "粒子直線通過代表電力與磁力平衡：qE = qvB。",
                  "消去電量 q，得 v = E / B = (3.0 × 10⁴) / 0.15 = 2.0 × 10⁵ m/s。"
                ],
                conceptBasis: "正交電磁場速度選擇器條件 v = E / B，與荷質比無關。",
                optionAnalysis: {
                  A: "錯誤：誤將 E 與 B 相乘（3.0×10⁴ × 0.15 = 4500）。",
                  B: "錯誤：誤算成 B / E。",
                  C: "正確：v = 3.0×10⁴ / 0.15 = 2.0 × 10⁵ m/s。",
                  D: "錯誤：平衡式 qE = qvB 中電量 q 消去且不含質量 m，故僅與速率有關。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・法拉第電磁感應",
              stem: "一面積為 0.05 m²、共有 200 匝的方形線圈，垂直置於均勻磁場中。若在 0.20 秒內，磁場強度由 0.60 T 均勻減弱至 0.20 T，則此段時間內線圈產生的平均感應電動勢量值為多少 V？",
              options: [
                { label: "A", text: "0.10 V" },
                { label: "B", text: "4.0 V" },
                { label: "C", text: "30 V" },
                { label: "D", text: "20 V" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "磁通量變化量 |ΔΦ_B| = A |ΔB| = 0.05 × (0.60 − 0.20) = 0.020 Wb。",
                  "套用法拉第定律 |ε| = N |ΔΦ_B| / Δt = 200 × 0.020 / 0.20 = 20 V。"
                ],
                conceptBasis: "法拉第電磁感應定律 |ε| = N |Δ(BA)| / Δt。",
                optionAnalysis: {
                  A: "錯誤：忘記乘以總匝數 N = 200。",
                  B: "錯誤：誤將 Δt = 0.20 s 放在分子相乘而非分母相除。",
                  C: "錯誤：誤將初磁場 0.60 T 直接當成變化量 ΔB。",
                  D: "正確：200 × 0.05 × 0.40 / 0.20 = 20 V。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・動生電動勢與功率",
              stem: "如 U 形水平光滑金屬導軌寬度 ℓ = 0.50 m，左側接一 R = 2.0 Ω 電阻，整個區域有垂直導軌平面的均勻磁場 B = 0.80 T。今以水平外力拉動一無電阻金屬棒，使其以 v = 5.0 m/s 沿導軌等速滑動。維持等速所需之外力功率為多少 W？",
              options: [
                { label: "A", text: "2.0 W" },
                { label: "B", text: "4.0 W" },
                { label: "C", text: "1.0 W" },
                { label: "D", text: "0.40 W" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "動生電動勢 ε = Bℓv = 0.80 × 0.50 × 5.0 = 2.0 V。",
                  "感應電流 I = ε / R = 2.0 / 2.0 = 1.0 A。",
                  "由能量守恆，外力輸入功率等於電阻焦耳熱功率：P = ε² / R = 2.0² / 2.0 = 2.0 W。"
                ],
                conceptBasis: "動生電動勢 ε = Bℓv，等速拉動功率 P = B²ℓ²v² / R。",
                optionAnalysis: {
                  A: "正確：ε = 2.0 V，P = 2.0² / 2.0 = 2.0 W。",
                  B: "錯誤：計算 ε² / R 時忘記除以電阻 R = 2.0 Ω。",
                  C: "錯誤：誤算成電流值 1.0 A 而非功率。",
                  D: "錯誤：此為外力大小 F = IℓB = 0.40 N，漏乘速度 v = 5.0 m/s。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗素養・高壓輸電與變壓器",
              stem: "某發電廠輸出固定電功率 P，經理想升壓變壓器將輸送電壓提高為原來的 10 倍後，再由總電阻為 R 的高壓輸電線送至城市。相較於升壓前，高壓輸電線上因焦耳熱損失的電功率變為原來的幾倍？",
              options: [
                { label: "A", text: "1/10 倍" },
                { label: "B", text: "1/100 倍" },
                { label: "C", text: "10 倍" },
                { label: "D", text: "100 倍" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "輸送總功率 P = I V 固定，電壓 V 增為 10 倍，則輸電線電流 I = P / V 降為原來的 1/10。",
                  "輸電線焦耳熱損耗 P_loss = I² R，電流降為 1/10，故熱損耗降為 (1/10)² = 1/100 倍。"
                ],
                conceptBasis: "高壓輸電減損原理：P_loss = (P / V)² R ∝ 1 / V²。",
                optionAnalysis: {
                  A: "錯誤：誤以為熱損耗與電流一次方成正比。",
                  B: "正確：電壓升 10 倍 → 電流降為 1/10 → I²R 損耗降為 1/100 倍。",
                  C: "錯誤：誤以為高壓會讓損耗變大。",
                  D: "錯誤：誤將輸出電壓直接代入 V² / R，忽略 V 是輸送總電壓而非輸電線兩端壓降 ΔV。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 交流發電機",
              stem: "[超綱延伸] 一交流發電機線圈在均勻磁場中以角頻率 ω 等速轉動，產生的最大感應電動勢為 ε₀。若將磁場強度減半，同時將線圈轉動頻率提高為原來的 3 倍，則新的最大感應電動勢變為原來的幾倍？",
              options: [
                { label: "A", text: "3 倍" },
                { label: "B", text: "6 倍" },
                { label: "C", text: "1.5 倍" },
                { label: "D", text: "0.75 倍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "交流發電機電動勢峰值公式：ε_max = N B A ω = 2π f N B A。",
                  "磁場 B 變為 1/2 倍，頻率 f（即 ω）變為 3 倍，故新峰值為 (1/2) × 3 = 1.5 倍。"
                ],
                conceptBasis: "交流發電機最大電動勢 ε_max = NBAω 正比於磁場與轉速乘積。",
                optionAnalysis: {
                  A: "錯誤：忽略磁場強度減半的影響。",
                  B: "錯誤：誤將磁場減半當成除以 1/2（變 2 倍）。",
                  C: "正確：(1/2) × 3 = 1.5 倍。",
                  D: "錯誤：係數比例計算錯誤。"
                }
              }
            },
            {
              id: "phys-p3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 自感電動勢與磁能",
              stem: "[超綱延伸] 一自感係數 L = 0.40 H 的線圈，原本通有 5.0 A 的穩定電流。若在 0.05 s 內將電流均勻降至 0 A，則線圈產生的平均自感電動勢量值，以及降電流前線圈儲存的磁能分別為何？",
              options: [
                { label: "A", text: "電動勢 40 V，磁能 10 J" },
                { label: "B", text: "電動勢 20 V，磁能 5.0 J" },
                { label: "C", text: "電動勢 10 V，磁能 5.0 J" },
                { label: "D", text: "電動勢 40 V，磁能 5.0 J" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "平均自感電動勢量值 |ε_L| = L |ΔI / Δt| = 0.40 × (5.0 / 0.05) = 40 V。",
                  "電感磁場儲能 U_B = ½ L I² = ½ × 0.40 × 5.0² = 5.0 J。"
                ],
                conceptBasis: "自感電動勢 |ε_L| = L |ΔI/Δt|，磁場儲能 U_B = ½ LI²。",
                optionAnalysis: {
                  A: "錯誤：磁能公式漏乘 1/2，算成 LI² = 10 J。",
                  B: "錯誤：自感電動勢誤乘 1/2。",
                  C: "錯誤：Δt = 0.05 s 除法計算錯誤。",
                  D: "正確：|ε_L| = 40 V，U_B = 5.0 J。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p3-2-u3  Ch6 近代物理進階、原子核與狹義相對論
           ================================================================== */
        {
          id: "p3-2-u3",
          gradeId: "p3",
          gradeLabel: "高三",
          semesterId: "p3-2",
          semesterLabel: "三下",
          bookLabel: "選修物理IV-V",
          track: "選修IV-V",
          code: "Ch6",
          title: "近代物理進階、原子核與狹義相對論",
          subtitle: "德布羅意物質波、海森堡測不準原理、放射性半衰期與核反應、狹義相對論時間膨脹",
          examTags: ["分科必考", "選修物理V", "物質波與核反應", "狹義相對論"],
          summary:
            "統整二十世紀物理兩大支柱——量子力學與狹義相對論：掌握德布羅意物質波與電子繞射、海森堡測不準原理之量子極限、原子核質量虧損與束縛能、放射性衰變半衰期定律，並延伸至狹義相對論之勞侖茲因子、時間膨脹與長度收縮。",
          lessons: {
            basic: {
              focus: "掌握德布羅意物質波波長計算與原子核放射性衰變半衰期公式",
              keyPoints: [
                {
                  heading: "德布羅意物質波與波耳軌道駐波解釋",
                  content:
                    "德布羅意提出一切微觀粒子皆具波粒二象性，動量為 p 的粒子對應之物質波波長 λ = h / p = h / (mv)。若電子經電位差 V 靜止加速，獲得動能 K = eV，則 λ = h / √(2meV)。此理論完美解釋波耳氫原子角動量量子化：電子軌道圓周長必須等於整數倍物質波波長（2πr = nλ），形成穩定駐波才不輻射耗能。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>λ</mi><mo>=</mo><mfrac><mi>h</mi><mi>p</mi></mfrac><mo>=</mo><mfrac><mi>h</mi><msqrt><mrow><mn>2</mn><mi>m</mi><mi>K</mi></mrow></msqrt></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mn>2</mn><mi>π</mi><mi>r</mi><mo>=</mo><mi>n</mi><mi>λ</mi></mrow></math>',
                  svgCaption: "氫原子軌道電子物質波形成閉合駐波（n = 4 示意）以維持穩定能階",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="德布羅意物質波原子軌道駐波圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="136" cy="136" r="66" fill="none" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/><path d="M 136 58 Q 168 62 182 88 Q 208 104 214 136 Q 208 168 182 184 Q 168 210 136 214 Q 104 210 90 184 Q 64 168 58 136 Q 64 104 90 88 Q 104 62 136 58" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="136" cy="136" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><rect x="242" y="48" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">德布羅意物質波：λ ＝ h / p 與軌道駐波</text><text x="136" y="140" font-size="10" font-weight="700" fill="#b91c1c">+e</text><text x="136" y="234" font-weight="700" fill="#1d4ed8">n = 4 穩定駐波軌道 (2πr = 4λ)</text><text x="349" y="76" font-size="11.5" font-weight="700" fill="#1d4ed8">物質波三大考點</text><text x="349" y="106" fill="#334155">① 相同動能 K 時：λ ∝ 1 / √m</text><text x="349" y="126" fill="#475569">（電子比質子輕，物質波更長）</text><text x="349" y="156" fill="#334155">② 加速電壓 V 增為 4 倍：</text><text x="349" y="176" font-weight="700" fill="#0f766e">動量變 2 倍 → 波長 λ 減半</text><text x="349" y="206" fill="#334155">③ 2πr = n(h/p) ⇒ L = rp = n(h/2π)</text></g></svg>'
                },
                {
                  heading: "放射性衰變與半衰期（Half-Life）",
                  content:
                    "不穩定原子核會自發放出 α 粒子（⁴₂He）、β⁻ 粒子（電子 ⁰₋₁e）或 γ 光子（高能電磁波）進行衰變，反應前後嚴格遵守「質量數守恆」與「原子序（電荷）守恆」。樣本中未衰變母核數目每經過一個半衰期 T₁/₂ 即減少為原來的一半：N(t) = N₀ (1/2)^(t / T₁/₂)，且半衰期不受溫度、壓力或化學鍵結影響。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow><mrow><mi>t</mi><mo>/</mo><msub><mi>T</mi><mrow><mn>1</mn><mo>/</mo><mn>2</mn></mrow></msub></mrow></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>A</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>A</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow><mrow><mi>t</mi><mo>/</mo><msub><mi>T</mi><mrow><mn>1</mn><mo>/</mo><mn>2</mn></mrow></msub></mrow></msup></mrow></math>',
                  svgCaption: "放射性同位素剩餘核數 N(t) 隨半衰期倍數呈指數遞減之衰變曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="放射性半衰期指數衰變曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="68" y1="204" x2="432" y2="204" stroke="#475569" stroke-width="1.6"/><line x1="68" y1="50" x2="68" y2="204" stroke="#475569" stroke-width="1.6"/><path d="M 68 64 Q 110 112 156 134 T 244 169 T 332 187 T 420 195" fill="none" stroke="#dc2626" stroke-width="2.6"/><circle cx="68" cy="64" r="4" fill="#dc2626"/><circle cx="156" cy="134" r="4" fill="#dc2626"/><circle cx="244" cy="169" r="4" fill="#dc2626"/><circle cx="332" cy="187" r="4" fill="#dc2626"/><line x1="68" y1="134" x2="156" y2="134" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="156" y1="134" x2="156" y2="204" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="68" y1="169" x2="244" y2="169" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="244" y1="169" x2="244" y2="204" stroke="#94a3b8" stroke-dasharray="4 3"/><line x1="332" y1="187" x2="332" y2="204" stroke="#94a3b8" stroke-dasharray="4 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">放射性半衰期衰變曲線：N(t) ＝ N₀ (1/2)^(t / T₁/₂)</text><text x="46" y="68" font-weight="700" fill="#334155">N₀</text><text x="46" y="138" font-weight="700" fill="#334155">N₀/2</text><text x="46" y="173" font-weight="700" fill="#334155">N₀/4</text><text x="156" y="220" font-weight="700" fill="#dc2626">1 T₁/₂</text><text x="244" y="220" font-weight="700" fill="#dc2626">2 T₁/₂</text><text x="332" y="220" font-weight="700" fill="#dc2626">3 T₁/₂</text><text x="326" y="84" font-weight="700" fill="#1d4ed8">α 衰變：Z − 2，A − 4</text><text x="326" y="106" font-weight="700" fill="#0f766e">β⁻ 衰變：Z + 1，A 不變</text><text x="326" y="128" font-weight="700" fill="#6d28d9">γ 衰變：Z、A 皆不變（釋高能光子）</text><text x="240" y="244" fill="#475569">半衰期為原子核固有統計常數，無法透過加熱、加壓或化學反應改變</text></g></svg>'
                }
              ],
              quickCheck:
                "經過 3 個半衰期後，剩餘母核比例為 (1/2)³ = 1/8，已衰變的比例為 7/8（切勿混淆剩餘量與衰變量！）。"
            },
            standard: {
              focus: "理解核束縛能曲線（核分裂與核融合釋能機制）及海森堡測不準原理之物理意義",
              keyPoints: [
                {
                  heading: "質量虧損、平均核子束縛能與核能釋放",
                  content:
                    "質子與中子結合成原子核時，總質量會略小於自由核子質量總和，差值稱為「質量虧損 Δm」，對應之能量 E_B = Δm c² 稱為束縛能（1 u ≈ 931.5 MeV）。鐵-56（⁵⁶Fe）附近具有最高的「平均核子束縛能」（最穩定），因此重核「核分裂」（如 ²³⁵U）與輕核「核融合」（如氘氚融合）皆會使產物往 ⁵⁶Fe 移動、平均束縛能上升而釋放龐大核能。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>E</mi><mo>=</mo><mi>Δ</mi><mi>m</mi><mo>·</mo><msup><mi>c</mi><mn>2</mn></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mn>1</mn><mspace width="0.2em"/><mtext>u</mtext><mo>·</mo><msup><mi>c</mi><mn>2</mn></msup><mo>≈</mo><mn>931.5</mn><mspace width="0.2em"/><mtext>MeV</mtext></mrow></math>',
                  svgCaption: "平均核子束縛能隨質量數 A 變化曲線：輕核融合與重核分裂皆朝向 ⁵⁶Fe 釋放能量",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平均核子束縛能與核融合核分裂釋能曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u3-s1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker><marker id="phys-p3-2-u3-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="58" y1="204" x2="438" y2="204" stroke="#475569" stroke-width="1.6"/><line x1="58" y1="50" x2="58" y2="204" stroke="#475569" stroke-width="1.6"/><path d="M 68 186 Q 94 78 164 68 Q 260 72 418 96" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="164" cy="68" r="5" fill="#dc2626"/><circle cx="94" cy="112" r="4" fill="#0d9488"/><circle cx="404" cy="94" r="4" fill="#7c3aed"/><line x1="78" y1="170" x2="144" y2="82" stroke="#0d9488" stroke-width="2" marker-end="url(#phys-p3-2-u3-s1-arrG)"/><line x1="392" y1="106" x2="216" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#phys-p3-2-u3-s1-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">平均核子束縛能曲線：融合與分裂皆向 ⁵⁶Fe 釋能</text><text x="164" y="56" font-weight="700" fill="#b91c1c">⁵⁶Fe 最穩定 (~8.8 MeV)</text><text x="122" y="148" font-weight="700" fill="#0f766e">輕核融合釋能</text><text x="314" y="114" font-weight="700" fill="#dc2626">重核分裂釋能</text><text x="412" y="84" font-weight="700" fill="#6d28d9">²³⁵U</text><text x="164" y="220" fill="#475569">A ≈ 56</text><text x="404" y="220" fill="#475569">A ≈ 235</text><text x="240" y="242" fill="#334155">反應後總質量變小（Δm &gt; 0），平均核子束縛能上升，釋放 ΔE = Δm c²</text></g></svg>'
                },
                {
                  heading: "海森堡測不準原理（Uncertainty Principle）",
                  content:
                    "量子力學指出：無法同時以任意高的精確度測定微觀粒子的位置與動量，其不確定量必滿足 Δx · Δp ≥ ℏ / 2（其中 ℏ = h / 2π）。同理，能量與時間也滿足 ΔE · Δt ≥ ℏ / 2。測不準原理並非儀器製造不夠精密，而是物質波波包傅立葉特性所決定的自然界根本限制（例如單狹縫越窄 Δy 越小，繞射橫向動量分散 Δp_y 越大）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>x</mi><mo>·</mo><mi>Δ</mi><mi>p</mi><mo>≥</mo><mfrac><mi>ℏ</mi><mn>2</mn></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Δ</mi><mi>E</mi><mo>·</mo><mi>Δ</mi><mi>t</mi><mo>≥</mo><mfrac><mi>ℏ</mi><mn>2</mn></mfrac><mspace width="0.6em"/><mo>(</mo><mi>ℏ</mi><mo>=</mo><mfrac><mi>h</mi><mrow><mn>2</mn><mi>π</mi></mrow></mfrac><mo>)</mo></mrow></math>',
                  svgCaption: "狹縫越窄（位置越確定 Δx 小），電子繞射發散越寬（動量不確定 Δp 大）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海森堡測不準原理單狹縫電子繞射示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="248" y="44" width="212" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="92" y="76" width="8" height="44" fill="#334155"/><rect x="92" y="156" width="8" height="44" fill="#334155"/><line x1="100" y1="120" x2="210" y2="108" stroke="#2563eb" stroke-width="1.8"/><line x1="100" y1="156" x2="210" y2="168" stroke="#2563eb" stroke-width="1.8"/><rect x="320" y="76" width="8" height="56" fill="#334155"/><rect x="320" y="144" width="8" height="56" fill="#334155"/><line x1="328" y1="132" x2="438" y2="82" stroke="#dc2626" stroke-width="2"/><line x1="328" y1="144" x2="438" y2="194" stroke="#dc2626" stroke-width="2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">海森堡測不準原理：Δx · Δp ≥ ℏ / 2</text><text x="126" y="66" font-weight="700" fill="#1d4ed8">寬狹縫（Δy 較大）</text><text x="160" y="142" fill="#2563eb">發散角小（Δp_y 小）</text><text x="126" y="222" fill="#475569">位置較模糊，動量較準確</text><text x="354" y="66" font-weight="700" fill="#b91c1c">窄狹縫（Δy 極小）</text><text x="394" y="142" fill="#dc2626">發散角大（Δp_y 大）</text><text x="354" y="222" fill="#475569">位置越精準，動量越不確定</text></g></svg>'
                }
              ],
              quickCheck:
                "核反應釋能時，產物總質量「小於」反應物總質量，但產物的總束縛能「大於」反應物的總束縛能（束縛越緊密、質量越輕）。"
            },
            advanced: {
              focus: "掌握 [超綱延伸] 狹義相對論兩大假設、時間膨脹、長度收縮與相對論質能關係",
              keyPoints: [
                {
                  heading: "[超綱延伸] 狹義相對論：時間膨脹與長度收縮",
                  isExtended: true,
                  content:
                    "[超綱延伸] 愛因斯坦狹義相對論建立於兩大基本假設：① 相對性原理（所有慣性系物理定律形式相同）；② 光速不變原理（真空光速 c 對所有慣性觀察者恆為定值）。引入勞侖茲因子 γ = 1 / √(1 − v²/c²) ≥ 1，可得「時間膨脹」Δt = γ Δt₀（運動中的時鐘走得較慢，Δt₀ 為原時）與「長度收縮」L = L₀ / γ（沿運動方向長度縮短，L₀ 為原長）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>γ</mi><mo>=</mo><mfrac><mn>1</mn><msqrt><mrow><mn>1</mn><mo>−</mo><msup><mi>v</mi><mn>2</mn></msup><mo>/</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></msqrt></mfrac><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>Δ</mi><mi>t</mi><mo>=</mo><mi>γ</mi><mi>Δ</mi><msub><mi>t</mi><mn>0</mn></msub><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>L</mi><mo>=</mo><mfrac><msub><mi>L</mi><mn>0</mn></msub><mi>γ</mi></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 光鐘思想實驗推導時間膨脹：運動光鐘走斜邊故耗時 Δt = γ Δt₀ 較長",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="狹義相對論光鐘時間膨脹示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p3-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="160" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="200" y="44" width="260" height="190" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/><rect x="74" y="82" width="52" height="8" fill="#334155"/><rect x="74" y="182" width="52" height="8" fill="#334155"/><line x1="100" y1="182" x2="100" y2="94" stroke="#dc2626" stroke-width="2.2" marker-end="url(#phys-p3-2-u3-a1-arr)"/><rect x="234" y="182" width="44" height="8" fill="#334155"/><rect x="308" y="82" width="44" height="8" fill="#334155"/><rect x="382" y="182" width="44" height="8" fill="#334155"/><line x1="256" y1="182" x2="330" y2="90" stroke="#dc2626" stroke-width="2.2"/><line x1="330" y1="90" x2="404" y2="182" stroke="#dc2626" stroke-width="2.2"/><line x1="330" y1="90" x2="330" y2="182" stroke="#94a3b8" stroke-dasharray="4 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 光鐘思想實驗與時間膨脹 Δt ＝ γ Δt₀</text><text x="100" y="66" font-weight="700" fill="#1d4ed8">靜止光鐘（原時 Δt₀）</text><text x="118" y="140" font-weight="700" fill="#dc2626">D</text><text x="100" y="214" fill="#334155">Δt₀ = 2D / c</text><text x="330" y="66" font-weight="700" fill="#6d28d9">高速移動光鐘（速率 v →）</text><text x="278" y="132" font-weight="700" fill="#dc2626">cΔt/2</text><text x="330" y="206" font-weight="700" fill="#334155">vΔt（水平位移）</text><text x="330" y="224" fill="#6d28d9">畢氏定理：(cΔt/2)² = D² + (vΔt/2)² ⇒ Δt = γΔt₀</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 相對論動量、總能量與質能關係",
                  isExtended: true,
                  content:
                    "[超綱延伸] 在高速接近光速時，牛頓動能 ½mv² 不再適用。相對論總能量 E = γ m₀ c²，包含靜止能量 E₀ = m₀ c² 與相對論動能 K = (γ − 1) m₀ c²；總能量與相對論動量 p = γ m₀ v 滿足不變關係 E² = (pc)² + (m₀ c²)²。對無靜止質量的光子（m₀ = 0），自動簡化為 E = pc。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>E</mi><mo>=</mo><mi>γ</mi><msub><mi>m</mi><mn>0</mn></msub><msup><mi>c</mi><mn>2</mn></msup><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>K</mi><mo>=</mo><mo>(</mo><mi>γ</mi><mo>−</mo><mn>1</mn><mo>)</mo><msub><mi>m</mi><mn>0</mn></msub><msup><mi>c</mi><mn>2</mn></msup><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msup><mi>E</mi><mn>2</mn></msup><mo>=</mo><msup><mrow><mo>(</mo><mi>p</mi><mi>c</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>m</mi><mn>0</mn></msub><msup><mi>c</mi><mn>2</mn></msup><mo>)</mo></mrow><mn>2</mn></msup></mrow></math>',
                  svgCaption: "[超綱延伸] 相對論能量三角（E、pc、m₀c²）與高速動能發散曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="相對論能量動量三角形與質能關係圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="72,196 242,196 242,84" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/><rect x="228" y="182" width="14" height="14" fill="none" stroke="#2563eb" stroke-width="1.6"/><rect x="278" y="54" width="180" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 相對論能量-動量不變式：E² ＝ (pc)² ＋ (m₀c²)²</text><text x="142" y="128" font-size="11.5" font-weight="700" fill="#dc2626">總能量 E = γm₀c²</text><text x="157" y="216" font-weight="700" fill="#1d4ed8">靜止能量 m₀c²</text><text x="258" y="144" font-weight="700" fill="#0f766e">pc</text><text x="368" y="82" font-size="11.5" font-weight="700" fill="#6d28d9">常用速算 γ 值</text><text x="368" y="110" fill="#334155">v = 0.6c ⇒ γ = 1.25 (5/4)</text><text x="368" y="134" fill="#334155">v = 0.8c ⇒ γ = 5/3 (1.67)</text><text x="368" y="158" fill="#334155">v → c ⇒ γ → ∞ (無法超光速)</text><text x="368" y="188" font-weight="700" fill="#0f766e">光子 m₀ = 0 ⇒ E = pc</text><text x="368" y="210" fill="#475569">宇宙射線渺子落地為實證</text><text x="156" y="242" fill="#475569">畢氏三角形記憶：斜邊 E，兩股 pc 與 m₀c²</text></g></svg>'
                }
              ],
              quickCheck:
                "高空產生的宇宙射線渺子（μ）原壽命極短卻能抵達海平面：在地面看是「時間膨脹」使渺子壽命變長，在渺子自身看則是大氣厚度「長度收縮」變薄！"
            }
          },
          confusions: [
            {
              title: "光子波長 vs. 物質波波長之能量關係",
              compareTable: {
                headers: ["物理對象", "能量與動量關係", "波長與能量關係"],
                rows: [
                  ["光子（無靜止質量）", "E = pc = hc / λ", "λ = hc / E（波長反比於能量一次方）"],
                  ["低速實物粒子（如電子）", "K = p² / (2m)", "λ = h / √(2mK)（波長反比於動能平方根）"]
                ]
              },
              trapAlert:
                "切勿拿 E = hc / λ 去算電子的動能！電子具有靜止質量，低速動能須用 K = p² / (2m) = h² / (2mλ²)！"
            },
            {
              title: "狹義相對論：誰測得的是「原時 Δt₀」與「原長 L₀」？",
              compareTable: {
                headers: ["物理量", "定義（最小／最大）", "公式與常見陷阱"],
                rows: [
                  ["原時 Δt₀（Proper Time）", "兩事件發生於「同一空間位置」的觀察者測得的時間（最短時間）", "Δt = γ Δt₀（其他相對運動者測得時間更長）"],
                  ["原長 L₀（Proper Length）", "相對於物體「靜止」的觀察者測得的長度（最長長度）", "L = L₀ / γ（物體高速飛過時測得長度縮短，垂直運動方向不收縮）"]
                ]
              },
              trapAlert:
                "速記原則：原時是所有慣性系中「最短」的時間間隔；原長是所有慣性系中「最長」的物體長度！"
            }
          ],
          questions: [
            {
              id: "phys-p3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理V・德布羅意物質波",
              stem: "若將電子束的加速電壓由 V 提高至 4V（忽略相對論效應），則加速後電子的德布羅意物質波波長變為原來的幾倍？",
              options: [
                { label: "A", text: "1/2 倍" },
                { label: "B", text: "1/4 倍" },
                { label: "C", text: "2 倍" },
                { label: "D", text: "4 倍" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "電子經電壓 V 加速獲得動能 K = eV，物質波波長 λ = h / √(2meV) ∝ 1 / √V。",
                  "當 V 增為 4 倍時，λ' = λ / √4 = λ / 2（變為原來的 1/2 倍）。"
                ],
                conceptBasis: "電子物質波波長 λ = h / √(2meV) 與加速電壓平方根成反比。",
                optionAnalysis: {
                  A: "正確：電壓 4 倍 → 動量 2 倍 → 波長變為 1/2 倍。",
                  B: "錯誤：誤以為波長與加速電壓一次方成反比（混淆了光子能量公式）。",
                  C: "錯誤：反比關係搞反，電壓越高動量越大、波長越短。",
                  D: "錯誤：既把反比搞成正比，又漏開根號。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修物理V・放射性半衰期",
              stem: "某放射性同位素的半衰期為 8 天。實驗室最初購得 64 mg 的此同位素純樣本，請問經過 24 天後，樣本中「尚未衰變」的該同位素質量剩餘多少 mg？",
              options: [
                { label: "A", text: "16 mg" },
                { label: "B", text: "8 mg" },
                { label: "C", text: "4 mg" },
                { label: "D", text: "56 mg" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "經過的半衰期個數 n = 24 / 8 = 3 個。",
                  "剩餘質量 m = m₀ × (1/2)³ = 64 × (1/8) = 8 mg。"
                ],
                conceptBasis: "放射性衰變定律 m(t) = m₀ (1/2)^(t / T₁/₂)。",
                optionAnalysis: {
                  A: "錯誤：僅算了 2 個半衰期（64 / 4 = 16 mg）。",
                  B: "正確：經過 3 個半衰期，64 × (1/2)³ = 8 mg。",
                  C: "錯誤：誤算成 4 個半衰期（64 / 16 = 4 mg）。",
                  D: "錯誤：56 mg 是「已經衰變」掉的質量（64 − 8），非尚未衰變量。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・核反應守恆",
              stem: "鈾-235（²³⁵₉₂U）吸收一個慢中子（¹₀n）後發生核分裂，產生鋇-141（¹⁴¹₅₆Ba）、氪-92（⁹²₃₆Kr）以及若干個自由中子。此核分裂反應共釋放出幾個中子？",
              options: [
                { label: "A", text: "1 個" },
                { label: "B", text: "2 個" },
                { label: "C", text: "3 個" },
                { label: "D", text: "4 個" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "核反應須滿足質量數（上標）守恆：反應物總質量數 = 235 + 1 = 236。",
                  "產物中鋇與氪質量數之和 = 141 + 92 = 233。",
                  "剩餘質量數 236 − 233 = 3，因中子質量數為 1、電荷為 0（92 = 56 + 36），故釋出 3 個中子。"
                ],
                conceptBasis: "核反應前後總質量數 A 與總原子序 Z 嚴格守恆。",
                optionAnalysis: {
                  A: "錯誤：質量數總和僅 234，少計 2 個中子。",
                  B: "錯誤：忘記把反應左側吸收的 1 個慢中子計入總質量數（誤用 235 − 233 = 2）。",
                  C: "正確：(235 + 1) − (141 + 92) = 3 個中子。",
                  D: "錯誤：質量數加總錯誤，超出 1 個。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・α 與 β 衰變鏈",
              stem: "放射性核種 ²³⁸₉₂U 經過一連串 α 衰變與 β⁻ 衰變後，最終轉變為穩定的鉛同位素 ²⁰⁶₈₂Pb。請問此衰變過程中一共發生了幾次 α 衰變與幾次 β⁻ 衰變？",
              options: [
                { label: "A", text: "8 次 α 衰變，4 次 β⁻ 衰變" },
                { label: "B", text: "6 次 α 衰變，8 次 β⁻ 衰變" },
                { label: "C", text: "8 次 α 衰變，8 次 β⁻ 衰變" },
                { label: "D", text: "8 次 α 衰變，6 次 β⁻ 衰變" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "僅 α 衰變（⁴₂He）會改變質量數（每次少 4），故 α 衰變次數 x = (238 − 206) / 4 = 32 / 4 = 8 次。",
                  "8 次 α 衰變使原子序減少 8 × 2 = 16（92 − 16 = 76），但最終原子序為 82。",
                  "每次 β⁻ 衰變使原子序加 1，故 β⁻ 衰變次數 y = 82 − 76 = 6 次。"
                ],
                conceptBasis: "α 衰變 (ΔA = −4, ΔZ = −2)；β⁻ 衰變 (ΔA = 0, ΔZ = +1)。",
                optionAnalysis: {
                  A: "錯誤：原子序平衡計算錯誤（92 − 16 + 4 = 80 ≠ 82）。",
                  B: "錯誤：將 α 與 β⁻ 次數顛倒，質量數不守恆。",
                  C: "錯誤：β⁻ 次數過多（92 − 16 + 8 = 84 ≠ 82）。",
                  D: "正確：x = 8 次 α 衰變，y = 6 次 β⁻ 衰變（92 − 16 + 6 = 82）。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗核心・質能互換計算",
              stem: "某核融合反應（氘＋氚 → 氦-4＋中子）中，測得反應後產物的總靜止質量比反應物減少了 0.019 u。已知 1 u 對應之能量約為 931.5 MeV，則單次此核融合反應釋放的能量最接近下列何者？",
              options: [
                { label: "A", text: "17.7 MeV" },
                { label: "B", text: "177 MeV" },
                { label: "C", text: "1.77 MeV" },
                { label: "D", text: "931.5 MeV" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "釋放核能 ΔE = Δm · c² = 0.019 u × 931.5 MeV/u。",
                  "計算：0.019 × 931.5 ≈ 0.02 × 931.5 − 0.001 × 931.5 = 18.63 − 0.93 = 17.7 MeV。"
                ],
                conceptBasis: "愛因斯坦質能互換 ΔE = Δm c²（1 u·c² ≈ 931.5 MeV）。",
                optionAnalysis: {
                  A: "正確：0.019 × 931.5 ≈ 17.7 MeV（即經典 D-T 融合 17.6 MeV 釋能）。",
                  B: "錯誤：小數點位數誤移一位，放大了 10 倍。",
                  C: "錯誤：小數點位數誤移一位，縮小了 10 倍。",
                  D: "錯誤：忘記乘以質量虧損 0.019 u。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科測驗素養・測不準原理",
              stem: "關於海森堡測不準原理 Δx · Δp ≥ ℏ / 2 的物理意義，下列敘述何者正確？",
              options: [
                { label: "A", text: "隨著未來奈米量測技術進步，可將 Δx 與 Δp 同時降至零" },
                { label: "B", text: "若將電子侷限在極小範圍內（Δx 變小），其動量分佈不確定量 Δp 必然增大" },
                { label: "C", text: "測不準原理僅適用於光子，不適用於電子與質子等具質量粒子" },
                { label: "D", text: "當 Δx 趨近於零時，電子的動量可以完全精確得知" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "測不準原理是量子力學物質波本質所導致的內稟限制，與測量儀器精密度無關。",
                  "由 Δx · Δp ≥ ℏ / 2 知，將位置侷限得越精準（Δx 越小），動量的不確定範圍 Δp 必越大（下限 ℏ / (2Δx) 上升）。"
                ],
                conceptBasis: "海森堡測不準原理 Δx · Δp ≥ ℏ / 2 為微觀物質波的根本性質。",
                optionAnalysis: {
                  A: "錯誤：測不準原理非儀器技術問題，無法透過改進儀器消除。",
                  B: "正確：Δx 與 Δp 下限成反比，位置越確定則動量越不確定。",
                  C: "錯誤：凡具波粒二象性之粒子（電子、質子、原子皆然）均遵守測不準原理。",
                  D: "錯誤：當 Δx → 0 時，Δp → ∞（動量完全不確定）。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 狹義相對論時間膨脹",
              stem: "[超綱延伸] 太空船以 0.8c 的等速率相對於地球直線飛行（勞侖茲因子 γ = 5/3）。若太空船上的太空人測得自己經過了 6.0 年，則地球上的觀測站測得此段飛行經過了多少年？",
              options: [
                { label: "A", text: "3.6 年" },
                { label: "B", text: "6.0 年" },
                { label: "C", text: "10.0 年" },
                { label: "D", text: "12.0 年" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "太空人與太空船時鐘相對靜止，故太空人測得的 6.0 年為原時 Δt₀。",
                  "地球觀測站測得的時間為膨脹時間 Δt = γ Δt₀ = (5/3) × 6.0 = 10.0 年。"
                ],
                conceptBasis: "時間膨脹公式 Δt = γ Δt₀，其中 γ = 1 / √(1 − v²/c²)。",
                optionAnalysis: {
                  A: "錯誤：誤將原時除以 γ（6.0 ÷ 5/3 = 3.6 年），混淆了原時歸屬。",
                  B: "錯誤：套用了古典伽利略絕對時間觀念。",
                  C: "正確：Δt = (5/3) × 6.0 = 10.0 年。",
                  D: "錯誤：誤將 γ 當作 2 計算。"
                }
              }
            },
            {
              id: "phys-p3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階・[超綱延伸] 相對論長度收縮",
              stem: "[超綱延伸] 一艘靜止長度（原長）為 100 m 的星際飛船，以 0.6c 的等速率沿船身方向高速掠過靜止太空站（已知 v = 0.6c 時 γ = 1.25）。太空站觀測員同時測得此飛船的長度為何？",
              options: [
                { label: "A", text: "125 m" },
                { label: "B", text: "60 m" },
                { label: "C", text: "64 m" },
                { label: "D", text: "80 m" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "飛船相對太空站高速運動，沿運動方向發生長度收縮：L = L₀ / γ。",
                  "代入 L₀ = 100 m、γ = 1.25（= 5/4），得 L = 100 / 1.25 = 80 m。"
                ],
                conceptBasis: "狹義相對論長度收縮 L = L₀ / γ（運動方向變短）。",
                optionAnalysis: {
                  A: "錯誤：誤將原長乘以 γ（100 × 1.25 = 125 m），混淆了時間膨脹與長度收縮。",
                  B: "錯誤：直接拿原長乘以 0.6。",
                  C: "錯誤：忘記開根號，誤算成 100 × (1 − 0.6²) = 64 m。",
                  D: "正確：L = 100 / 1.25 = 80 m。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
