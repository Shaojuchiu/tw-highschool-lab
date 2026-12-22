(function () {
  "use strict";

  window.EARTH_DATA_G2 = {
    gradeId: "e2",
    gradeLabel: "高二地科進階：天文與地質",
    semesters: [
      /* ==================================================================
         二上 (e2-1)：進階天文 — 天球座標、光譜測距與宇宙學
         ================================================================== */
      {
        semesterId: "e2-1",
        semesterLabel: "二上",
        bookTitle: "進階天文：天球座標、光譜測距與宇宙學",
        units: [
          /* ----------------------------------------------------------------
             Unit 1: e2-1-u1 (Ch1) 天球座標、晝夜四季與日月食
             ---------------------------------------------------------------- */
          {
            id: "e2-1-u1",
            gradeId: "e2",
            gradeLabel: "高二",
            semesterId: "e2-1",
            semesterLabel: "二上",
            bookLabel: "進階天文",
            track: "天文",
            code: "Ch1",
            title: "天球座標、晝夜四季與日月食",
            subtitle: "赤經赤緯、地平座標、周日與周年視運動、太陽仰角與日月食條件",
            examTags: ["天球赤道座標", "正午太陽仰角", "朔望月與恆星月", "日月食交點"],
            summary:
              "建立天球赤道座標與地平座標系統的幾何轉換觀念，解析地球自轉與公轉造成的周日、周年視運動與二分二至太陽仰角變化，進而掌握月相週期差異與黃白交角主導的日月食機制。",
            lessons: {
              basic: {
                focus: "認識天球赤道座標（赤經 α、赤緯 δ）與地平座標（方位角、仰角）的定義與周日視運動。",
                keyPoints: [
                  {
                    heading: "天球赤道座標：赤經（α）與赤緯（δ）",
                    content:
                      "將地球赤道與自轉軸無限延伸至天球，即得天球赤道與天北極、天南極。天體相對天球赤道的南北夾角為赤緯 δ（−90° 至 +90°）；以春分點（黃道與天球赤道升交點）為起點，沿天球赤道向東量測的角度為赤經 α（0h 至 24h，每 1h 等於 15°）。因參考面隨地球自轉，恆星的赤經與赤緯在短期內幾乎固定不變。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>1</mn><msup><mi mathvariant="normal">h</mi><mrow/></msup><mo>=</mo><mn>15</mn><mo>&#xB0;</mo><mo>,</mo><mspace width="0.8em"/><mo>&#x2212;</mo><mn>90</mn><mo>&#xB0;</mo><mo>&#x2264;</mo><mi>&#x3B4;</mi><mo>&#x2264;</mo><mo>+</mo><mn>90</mn><mo>&#xB0;</mo><mo>,</mo><mspace width="0.8em"/><mi>&#x3B5;</mi><mo>&#x2248;</mo><mn>23.5</mn><mo>&#xB0;</mo></math>',
                    svgCaption: "天球赤道、黃道交角 23.5° 與春分點起算之赤經赤緯座標",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-1-u1-arr1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">天球赤道座標系：赤經 α 與赤緯 δ</text>' +
                      '<circle cx="195" cy="144" r="84" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>' +
                      '<line x1="195" y1="44" x2="195" y2="240" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<ellipse cx="195" cy="144" rx="84" ry="23" fill="none" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<ellipse cx="195" cy="144" rx="84" ry="23" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3" transform="rotate(-23.5 195 144)"/>' +
                      '<circle cx="195" cy="144" r="7" fill="#0284c7"/>' +
                      '<circle cx="138" cy="160" r="4" fill="#d97706"/>' +
                      '<circle cx="244" cy="112" r="5" fill="#7c3aed"/>' +
                      '<path d="M138 160 Q195 170 244 158" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#earth-e2-1-u1-arr1)"/>' +
                      '<path d="M244 158 Q252 134 244 112" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
                      '<rect x="308" y="48" width="154" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<text x="385" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">座標參數對照</text>' +
                      '<g class="svg-anno">' +
                      '<text x="204" y="49" text-anchor="start" font-size="11" font-weight="700" fill="#1e40af">天北極 (+90°)</text>' +
                      '<text x="204" y="244" text-anchor="start" font-size="11" fill="#475569">天南極 (−90°)</text>' +
                      '<text x="112" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">春分點 (0h,0°)</text>' +
                      '<text x="202" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">赤經 α 向東</text>' +
                      '<text x="266" y="132" text-anchor="start" font-size="10.5" font-weight="700" fill="#7c3aed">赤緯 δ</text>' +
                      '<text x="246" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">天體 S</text>' +
                      '<text x="118" y="114" text-anchor="end" font-size="10" fill="#dc2626">黃道 (傾角 23.5°)</text>' +
                      '<text x="320" y="92" font-size="10.5" fill="#334155">• 赤經 α：0h ~ 24h</text>' +
                      '<text x="320" y="112" font-size="10.5" fill="#334155">• 1h = 15°（向東遞增）</text>' +
                      '<text x="320" y="132" font-size="10.5" fill="#334155">• 赤緯 δ：−90° ~ +90°</text>' +
                      '<text x="320" y="152" font-size="10.5" fill="#334155">• 天球赤道：δ = 0°</text>' +
                      '<text x="320" y="176" font-size="10.5" fill="#b45309">• 春分：α=0h, δ=0°</text>' +
                      '<text x="320" y="196" font-size="10.5" fill="#dc2626">• 夏至：α=6h, δ=+23.5°</text>' +
                      '<text x="320" y="216" font-size="10.5" fill="#2563eb">• 冬至：α=18h, δ=−23.5°</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "地平座標與北半球天球周日視運動",
                    content:
                      "地平座標以觀測者所在地平線與天頂為基準，用方位角 A（正北 0° 順時針至東 90°、南 180°、西 270°）與仰角 h（0° 至 90°）描述天體即時位置。在北半球緯度 φ 處觀測，北極星仰角約等於當地緯度 φ；天球因地球由西向東自轉而繞天軸作每小時 15° 的東升西落周日視運動，星軌與地平線夾角為 90° − φ。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>h</mi><mtext>北極星</mtext></msub><mo>&#x2248;</mo><mi>&#x3D5;</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>&#x3B8;</mi><mtext>星軌傾角</mtext></msub><mo>=</mo><mn>90</mn><mo>&#xB0;</mo><mo>&#x2212;</mo><mi>&#x3D5;</mi><mo>,</mo><mspace width="0.8em"/><mi>&#x3C9;</mi><mo>&#x2248;</mo><mn>15</mn><mo>&#xB0;</mo><mo>/</mo><mi mathvariant="normal">h</mi></math>',
                    svgCaption: "北半球緯度 φ 處天軸傾角、星軌路徑與拱極星區分布",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">北半球緯度 φ 的地平座標與周日視運動</text>' +
                      '<path d="M56 196 A140 140 0 0 1 336 196" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>' +
                      '<ellipse cx="196" cy="196" rx="140" ry="24" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/>' +
                      '<circle cx="196" cy="196" r="4" fill="#0f172a"/>' +
                      '<line x1="196" y1="196" x2="196" y2="56" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4,3"/>' +
                      '<line x1="196" y1="196" x2="310" y2="124" stroke="#dc2626" stroke-width="2"/>' +
                      '<circle cx="310" cy="124" r="4.5" fill="#dc2626"/>' +
                      '<line x1="126" y1="84" x2="266" y2="210" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<line x1="88" y1="118" x2="198" y2="216" stroke="#0891b2" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<path d="M250 196 A54 54 0 0 0 242 167" fill="none" stroke="#dc2626" stroke-width="1.6"/>' +
                      '<rect x="352" y="54" width="110" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="196" y="49" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">天頂 Z</text>' +
                      '<text x="48" y="200" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">S</text>' +
                      '<text x="344" y="200" text-anchor="start" font-size="11" font-weight="700" fill="#0f172a">N</text>' +
                      '<text x="308" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">天北極</text>' +
                      '<text x="266" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">φ</text>' +
                      '<text x="120" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">天球赤道</text>' +
                      '<text x="196" y="236" text-anchor="middle" font-size="10.5" fill="#475569">地平線（觀測者位於中心）</text>' +
                      '<text x="407" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">恆星見沒條件</text>' +
                      '<text x="360" y="98" font-size="10" fill="#1e40af">• 拱極星：</text>' +
                      '<text x="364" y="114" font-size="10" fill="#1e40af">δ &gt; 90°−φ</text>' +
                      '<text x="364" y="130" font-size="10" fill="#475569">終年不落</text>' +
                      '<text x="360" y="156" font-size="10" fill="#b45309">• 永不可見：</text>' +
                      '<text x="364" y="172" font-size="10" fill="#b45309">δ &lt; −(90°−φ)</text>' +
                      '<text x="360" y="198" font-size="10" fill="#0f766e">• 東升西落：</text>' +
                      '<text x="364" y="214" font-size="10" fill="#0f766e">傾角 90°−φ</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "在北緯 23.5° 的嘉義觀測，北極星仰角約為 23.5°，而天球赤道在正南方中天時的仰角為 90° − 23.5° = 66.5°。"
              },
              standard: {
                focus: "熟練計算二分二至正午太陽仰角與日出沒方位，並區分朔望月、恆星月與日月食形成條件。",
                keyPoints: [
                  {
                    heading: "太陽周年視運動與正午太陽仰角計算",
                    content:
                      "地球自轉軸相對於公轉軌道面法線傾斜 23.5°，造成太陽赤緯 δ☉ 在一年中於 −23.5°（冬至）至 +23.5°（夏至）之間擺動。當地緯度 φ 處之正午太陽仰角為 H = 90° − |φ − δ☉|。以北緯 23.5° 的嘉義為例：夏至直射天頂（H = 90°）、春秋分正午仰角 66.5°（正東升、正西落）、冬至正午仰角 43°（東偏南升、西偏南落）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>H</mi><mtext>正午</mtext></msub><mo>=</mo><mn>90</mn><mo>&#xB0;</mo><mo>&#x2212;</mo><mo>|</mo><mi>&#x3D5;</mi><mo>&#x2212;</mo><msub><mi>&#x3B4;</mi><mo>&#x2609;</mo></msub><mo>|</mo></math>',
                    svgCaption: "北緯 23.5° 二分二至太陽視路徑與正午仰角比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">北緯 23.5°（台灣北回歸線）二分二至正午太陽仰角</text>' +
                      '<line x1="32" y1="210" x2="296" y2="210" stroke="#334155" stroke-width="2"/>' +
                      '<path d="M52 210 A112 112 0 0 1 276 210" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
                      '<circle cx="164" cy="210" r="4" fill="#0f172a"/>' +
                      '<line x1="164" y1="210" x2="164" y2="98" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<circle cx="164" cy="98" r="6" fill="#ef4444"/>' +
                      '<line x1="164" y1="210" x2="119" y2="107" stroke="#d97706" stroke-width="2"/>' +
                      '<circle cx="119" cy="107" r="5.5" fill="#f59e0b"/>' +
                      '<line x1="164" y1="210" x2="82" y2="134" stroke="#2563eb" stroke-width="2"/>' +
                      '<circle cx="82" cy="134" r="5.5" fill="#3b82f6"/>' +
                      '<rect x="308" y="48" width="154" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<text x="385" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">節氣正午仰角 (φ=23.5°N)</text>' +
                      '<g class="svg-anno">' +
                      '<text x="44" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">正南 S</text>' +
                      '<text x="282" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">正北 N</text>' +
                      '<text x="164" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">夏至 90°</text>' +
                      '<text x="108" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">春秋分 66.5°</text>' +
                      '<text x="64" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">冬至 43°</text>' +
                      '<text x="318" y="94" font-size="10.5" font-weight="700" fill="#dc2626">夏至 (δ=+23.5°)</text>' +
                      '<text x="322" y="110" font-size="10" fill="#475569">H=90°，東偏北升</text>' +
                      '<text x="318" y="138" font-size="10.5" font-weight="700" fill="#b45309">春秋分 (δ=0°)</text>' +
                      '<text x="322" y="154" font-size="10" fill="#475569">H=66.5°，正東升</text>' +
                      '<text x="318" y="182" font-size="10.5" font-weight="700" fill="#1d4ed8">冬至 (δ=−23.5°)</text>' +
                      '<text x="322" y="198" font-size="10" fill="#475569">H=43°，東偏南升</text>' +
                      '<text x="322" y="222" font-size="10" fill="#0f766e">全年仰角差 = 47°</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "朔望月與恆星月差異及日月食交點條件",
                    content:
                      "月球相對遙遠恆星公轉一周為恆星月（27.32 日）；但同時地球也繞日公轉約 27°，月球須多轉約 2.21 日才能追上日地連線回到相同月相，故朔望月為 29.53 日。因白道面與黃道面夾角約 5.1°，並非每逢朔望皆發生日月食，唯有朔（日食）或望（月食）恰好落在黃白交點附近（食限內）才會發生。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mn>1</mn><msub><mi>P</mi><mtext>朔望</mtext></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>P</mi><mtext>恆星</mtext></msub></mfrac><mo>&#x2212;</mo><mfrac><mn>1</mn><msub><mi>P</mi><mtext>地球</mtext></msub></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>i</mi><mtext>黃白</mtext></msub><mo>&#x2248;</mo><mn>5.1</mn><mo>&#xB0;</mo></math>',
                    svgCaption: "朔望月長於恆星月的公轉幾何與 5.1° 黃白交角示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">朔望月 (29.53d) vs 恆星月 (27.32d) 與黃白交角</text>' +
                      '<rect x="18" y="42" width="222" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="48" cy="142" r="14" fill="#f59e0b"/>' +
                      '<path d="M130 220 A120 120 0 0 0 180 70" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<circle cx="152" cy="182" r="8" fill="#0284c7"/>' +
                      '<circle cx="152" cy="182" r="26" fill="none" stroke="#64748b" stroke-width="1"/>' +
                      '<circle cx="128" cy="171" r="4" fill="#334155"/>' +
                      '<line x1="48" y1="142" x2="152" y2="182" stroke="#f59e0b" stroke-width="1.2"/>' +
                      '<circle cx="174" cy="108" r="8" fill="#0284c7"/>' +
                      '<circle cx="174" cy="108" r="26" fill="none" stroke="#64748b" stroke-width="1"/>' +
                      '<circle cx="150" cy="97" r="4" fill="#2563eb"/>' +
                      '<circle cx="149" cy="115" r="4" fill="#dc2626"/>' +
                      '<line x1="48" y1="142" x2="174" y2="108" stroke="#f59e0b" stroke-width="1.2"/>' +
                      '<rect x="252" y="42" width="210" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<ellipse cx="357" cy="136" rx="86" ry="22" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.5"/>' +
                      '<ellipse cx="357" cy="136" rx="86" ry="22" fill="none" stroke="#2563eb" stroke-width="1.6" transform="rotate(-14 357 136)"/>' +
                      '<circle cx="357" cy="136" r="8" fill="#0284c7"/>' +
                      '<circle cx="292" cy="152" r="4" fill="#dc2626"/>' +
                      '<circle cx="422" cy="120" r="4" fill="#dc2626"/>' +
                      '<g class="svg-anno">' +
                      '<text x="129" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">月相週期差異</text>' +
                      '<text x="48" y="169" text-anchor="middle" font-size="10" fill="#b45309">太陽</text>' +
                      '<text x="152" y="220" text-anchor="middle" font-size="10" fill="#334155">初一朔</text>' +
                      '<text x="196" y="76" text-anchor="middle" font-size="10" fill="#2563eb">27.32d 恆星月</text>' +
                      '<text x="116" y="138" text-anchor="middle" font-size="10" fill="#dc2626">多轉27°→29.53d</text>' +
                      '<text x="357" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">黃道與白道交角 5.1°</text>' +
                      '<text x="292" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">交點(食季)</text>' +
                      '<text x="422" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">交點</text>' +
                      '<text x="357" y="198" text-anchor="middle" font-size="10" fill="#b45309">黃道面（地日公轉面）</text>' +
                      '<text x="357" y="216" text-anchor="middle" font-size="10" fill="#2563eb">白道面（傾角 5.1°）</text>' +
                      '<text x="357" y="232" text-anchor="middle" font-size="10" fill="#475569">日環食：月近遠地點</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "月球距離地球較遠（近遠地點）時，視直徑略小於太陽，若此時發生中心日食，則觀測到日環食而非日全食。"
              },
              advanced: {
                focus: "掌握地方恆星時與時角換算，並深入理解歲差運動與沙羅週期之天文機制。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 地方恆星時（LST）、時角（HA）與赤經轉換",
                    content:
                      "[超綱延伸] 地方恆星時（Local Sidereal Time, LST）定義為春分點位於當地子午線以西的時角，亦等於此刻正通過當地子午線（中天）的天體赤經。任一天體的時角 HA（向西為正、向東為負）滿足 LST = α + HA。由於地球公轉，恆星日（23h 56m 4s）比平均太陽日（24h）短約 3 分 56 秒，因此同一恆星每天提早約 4 分鐘升起與中天。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>LST</mi><mo>=</mo><mi>&#x3B1;</mi><mo>+</mo><mi>HA</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>T</mi><mtext>恆星日</mtext></msub><mo>=</mo><mn>23</mn><mi mathvariant="normal">h</mi><mspace width="0.2em"/><mn>56</mn><mi mathvariant="normal">m</mi><mspace width="0.2em"/><mn>04</mn><mi mathvariant="normal">s</mi></math>',
                    svgCaption: "地方恆星時 LST、赤經 α 與時角 HA 在天球赤道面上的幾何關係",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-1-u1-arr2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#0f766e"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 地方恆星時 LST = α + HA（天北極俯視）</text>' +
                      '<circle cx="170" cy="144" r="84" fill="#ffffff" stroke="#1e40af" stroke-width="1.6"/>' +
                      '<line x1="170" y1="54" x2="170" y2="234" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>' +
                      '<line x1="170" y1="144" x2="238" y2="192" stroke="#d97706" stroke-width="1.8"/>' +
                      '<line x1="170" y1="144" x2="246" y2="108" stroke="#7c3aed" stroke-width="1.8"/>' +
                      '<circle cx="170" cy="144" r="5" fill="#0f172a"/>' +
                      '<circle cx="238" cy="192" r="4.5" fill="#d97706"/>' +
                      '<circle cx="246" cy="108" r="4.5" fill="#7c3aed"/>' +
                      '<path d="M170 202 A58 58 0 0 0 218 178" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#earth-e2-1-u1-arr2)"/>' +
                      '<path d="M210 172 A48 48 0 0 0 215 123" fill="none" stroke="#2563eb" stroke-width="2"/>' +
                      '<rect x="284" y="48" width="178" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="170" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">子午線 (HA=0)</text>' +
                      '<text x="252" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">春分點</text>' +
                      '<text x="258" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">天體 S</text>' +
                      '<text x="200" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">LST</text>' +
                      '<text x="228" y="150" text-anchor="start" font-size="10" font-weight="700" fill="#2563eb">α</text>' +
                      '<text x="196" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">HA</text>' +
                      '<text x="373" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">實務觀測推算</text>' +
                      '<text x="294" y="92" font-size="10.5" fill="#334155">• 天體中天：HA = 0</text>' +
                      '<text x="298" y="110" font-size="10.5" fill="#1e40af">⇒ LST = α</text>' +
                      '<text x="294" y="134" font-size="10.5" fill="#334155">• HA &gt; 0：過中天偏西</text>' +
                      '<text x="294" y="154" font-size="10.5" fill="#334155">• HA &lt; 0：未中天偏東</text>' +
                      '<text x="294" y="178" font-size="10.5" fill="#b45309">• 恆星每天早 3m56s</text>' +
                      '<text x="298" y="196" font-size="10" fill="#475569">（每月提早約 2 小時）</text>' +
                      '<text x="294" y="220" font-size="10" fill="#0f766e">• 望遠鏡赤道儀追蹤依據</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 地球歲差運動與日月食沙羅週期",
                    content:
                      "[超綱延伸] 太陽與月球對地球赤道隆起施加力矩，使地球自轉軸以約 25,772 年為週期繞黃極緩慢進動（歲差），導致春分點沿黃道向西退行（每年約 50.3 角秒），北極星也將在約 12,000 年後由勾陳一換為織女星。另一方面，日月食依循「沙羅週期」（18 年 11 天 8 小時）重複出現，因 223 個朔望月（6585.32 日）幾乎等於 242 個交點月（6585.36 日）與 239 個近點月（6585.54 日），故交點、月相與地月距離同步重現。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>T</mi><mtext>歲差</mtext></msub><mo>&#x2248;</mo><mn>25772</mn><mspace width="0.3em"/><mi mathvariant="normal">yr</mi><mo>,</mo><mspace width="0.8em"/><mn>223</mn><mspace width="0.2em"/><msub><mi>P</mi><mtext>朔望</mtext></msub><mo>&#x2248;</mo><mn>242</mn><mspace width="0.2em"/><msub><mi>P</mi><mtext>交點</mtext></msub><mo>&#x2248;</mo><mn>6585.3</mn><mspace width="0.2em"/><mi mathvariant="normal">d</mi></math>',
                    svgCaption: "地軸歲差進動圓錐與沙羅週期三週期共振對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 地軸歲差 (25,772 年) 與沙羅週期</text>' +
                      '<rect x="18" y="42" width="208" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<ellipse cx="122" cy="84" rx="52" ry="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>' +
                      '<line x1="122" y1="64" x2="122" y2="210" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<line x1="122" y1="168" x2="168" y2="86" stroke="#dc2626" stroke-width="2"/>' +
                      '<line x1="122" y1="168" x2="76" y2="86" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3,3"/>' +
                      '<circle cx="122" cy="168" r="14" fill="#0284c7"/>' +
                      '<circle cx="168" cy="86" r="4" fill="#dc2626"/>' +
                      '<circle cx="76" cy="86" r="4" fill="#2563eb"/>' +
                      '<rect x="238" y="42" width="224" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="254" y="84" width="192" height="26" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>' +
                      '<rect x="254" y="122" width="192" height="26" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>' +
                      '<rect x="254" y="160" width="192" height="26" rx="5" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="122" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">黃極與地軸進動</text>' +
                      '<text x="184" y="84" text-anchor="start" font-size="9.5" font-weight="700" fill="#dc2626">勾陳一</text>' +
                      '<text x="64" y="84" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">織女星</text>' +
                      '<text x="122" y="206" text-anchor="middle" font-size="10" fill="#475569">半頂角 23.5° 圓錐</text>' +
                      '<text x="122" y="226" text-anchor="middle" font-size="10" fill="#b45309">春分點每年西移 50.3&quot;</text>' +
                      '<text x="350" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">沙羅週期 ≈ 6585.32 日</text>' +
                      '<text x="350" y="101" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">223 朔望月 = 6585.32 日</text>' +
                      '<text x="350" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">242 交點月 = 6585.36 日</text>' +
                      '<text x="350" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">239 近點月 = 6585.54 日</text>' +
                      '<text x="350" y="208" text-anchor="middle" font-size="10" fill="#334155">多 0.32 日（約 8 小時）</text>' +
                      '<text x="350" y="226" text-anchor="middle" font-size="10" fill="#dc2626">→ 下次日食帶向西移 120°</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "沙羅週期多出的約 8 小時使地球多自轉約 120°，因此相鄰沙羅序列的日全食帶會向西偏移約 120° 經度，經過 3 個沙羅週期（約 54 年）才會回到相近經度。"
              }
            },
            confusions: [
              {
                title: "天球赤道座標 vs 地平座標",
                compareTable: {
                  headers: ["比較項目", "天球赤道座標 (α, δ)", "地平座標 (A, h)"],
                  rows: [
                    ["基準面與原點", "天球赤道、春分點", "當地地平線、正北方"],
                    ["是否隨時間地點改變", "恆星座標幾乎固定不變", "隨時、隨地改變"],
                    ["主要用途", "編製星表、赤道儀尋星", "現場觀測指向、計算日影仰角"]
                  ]
                },
                trapAlert: "太陽的赤經與赤緯會隨地球公轉逐日改變（每日赤經約增 4 分鐘），並非像恆星一樣固定。"
              },
              {
                title: "恆星月 vs 朔望月、恆星日 vs 太陽日",
                compareTable: {
                  headers: ["比較項目", "恆星週期（相對於遠方恆星）", "會合週期（相對於太陽）"],
                  rows: [
                    ["自轉週期", "恆星日 23h 56m 04s", "平均太陽日 24h 00m 00s"],
                    ["月球公轉", "恆星月 27.32 日", "朔望月 29.53 日"],
                    ["為何較長？", "僅完成 360° 幾何旋轉", "地球順向公轉，須多轉額外角度追上太陽"]
                  ]
                },
                trapAlert: "潮汐週期與農曆月份皆受太陽相對位置影響，故大潮週期與農曆初一到下個初一皆對應朔望月（29.53 日），非恆星月。"
              }
            ],
            questions: [
              {
                id: "earth-e2-1-u1-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "學測核心概念",
                stem: "在天球赤道座標系統中，赤經 1 小時（1h）相當於沿天球赤道向東量測多少角度？",
                options: [
                  { label: "A", text: "15°" },
                  { label: "B", text: "1°" },
                  { label: "C", text: "23.5°" },
                  { label: "D", text: "30°" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "天球赤道完整一圈為 360°，赤經劃分為 24 小時（0h 至 24h）。",
                    "因此每 1 小時對應 360° ÷ 24 = 15°。"
                  ],
                  conceptBasis: "天球赤道座標與地球自轉角速率（360°/24h = 15°/h）一致。",
                  optionAnalysis: {
                    A: "正確，360° ÷ 24h = 15°/h。",
                    B: "1° 僅相當於赤經 4 分鐘（4m）。",
                    C: "23.5° 為黃赤交角（地球自轉軸傾角），非赤經單位。",
                    D: "30° 對應 2 小時赤經，約為太陽一個月在黃道上移動的角度。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "高二段考基礎",
                stem: "一位觀測者在北緯 25° 的台北進行夜間觀星，忽略大氣折射與北極星些微偏離天北極的誤差，他所見北極星的仰角與天球赤道正南中天時的仰角分別約為多少？",
                options: [
                  { label: "A", text: "北極星 65°、天球赤道 25°" },
                  { label: "B", text: "北極星 25°、天球赤道 65°" },
                  { label: "C", text: "北極星 23.5°、天球赤道 66.5°" },
                  { label: "D", text: "北極星 25°、天球赤道 90°" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "北半球觀測者的天北極仰角等於當地地理緯度 φ = 25°。",
                    "天球赤道與天軸垂直，其在正南方中天時的仰角為 90° − φ = 90° − 25° = 65°。"
                  ],
                  conceptBasis: "地平座標與天軸幾何：h_NCP = φ，h_CE = 90° − φ。",
                  optionAnalysis: {
                    A: "將北極星仰角與天球赤道中天仰角對調。",
                    B: "正確，北極星仰角 25°，天球赤道正南仰角 65°。",
                    C: "誤將黃赤交角 23.5° 當作當地緯度。",
                    D: "天球赤道仰角 90°（通過天頂）僅發生在赤道（φ = 0°）。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "學測素養計算",
                stem: "在北緯 25° 的台北，一年之中夏至與冬至正午太陽仰角分別為多少？",
                options: [
                  { label: "A", text: "夏至 90°、冬至 43°" },
                  { label: "B", text: "夏至 88.5°、冬至 45°" },
                  { label: "C", text: "夏至 88.5°、冬至 41.5°" },
                  { label: "D", text: "夏至 66.5°、冬至 41.5°" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "正午太陽仰角公式 H = 90° − |φ − δ☉|，其中 φ = +25°。",
                    "夏至 δ☉ = +23.5°：H = 90° − |25° − 23.5°| = 90° − 1.5° = 88.5°（偏南）。",
                    "冬至 δ☉ = −23.5°：H = 90° − |25° − (−23.5°)| = 90° − 48.5° = 41.5°（偏南）。"
                  ],
                  conceptBasis: "正午太陽仰角 H = 90° − |φ − δ☉|，同地夏冬至正午仰角差恆為 47°（在回歸線外）。",
                  optionAnalysis: {
                    A: "此為北回歸線（23.5°N）上的夏冬至仰角，非台北 25°N。",
                    B: "冬至角度計算漏減 3.5°，且 88.5° − 45° ≠ 47°。",
                    C: "正確，夏至 88.5°、冬至 41.5°，差值正好為 47°。",
                    D: "66.5° 為 23.5°N 的春秋分正午仰角，非夏至。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "學測觀念整合",
                stem: "在北緯 24° 的台中觀測夜空，一顆赤緯為 −70° 的南天恆星（例如南十字座附近更偏南之星體）在台中是否可見？另一顆赤緯為 +70° 的北天恆星又呈現何種視運動？",
                options: [
                  { label: "A", text: "δ = −70° 季節性可見；δ = +70° 東升西落" },
                  { label: "B", text: "δ = −70° 終年可見；δ = +70° 終年不可見" },
                  { label: "C", text: "δ = −70° 終年不可見；δ = +70° 東升西落" },
                  { label: "D", text: "δ = −70° 終年不可見；δ = +70° 為終年不落的拱極星" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "北半球緯度 φ = 24° 處，終年不落拱極星條件為 δ > 90° − φ = 66°。",
                    "終年不可見條件為 δ < −(90° − φ) = −66°。",
                    "因 +70° > +66°，為終年不落之拱極星；因 −70° < −66°，終年位於地平線下不可見。"
                  ],
                  conceptBasis: "北半球緯度 φ 處可見天球赤緯範圍為 δ > −(90° − φ)，拱極區為 δ > 90° − φ。",
                  optionAnalysis: {
                    A: "−70° 超過 −66° 界線，任何季節皆無法升出地平線。",
                    B: "南北半球見沒條件顛倒。",
                    C: "+70° 的恆星下中天仰角為 70° − 66° = +4°，高於地平線不會西落。",
                    D: "正確，依 ±66° 臨界赤緯判定完全吻合。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "月相與日月食",
                stem: "關於朔望月、恆星月與日月食發生的條件，下列敘述何者正確？",
                options: [
                  { label: "A", text: "月球公轉方向與地球公轉方向相同，因此朔望月比恆星月長約 2.21 日" },
                  { label: "B", text: "因為白道面與黃道面完全重合，所以每個月初一都會發生日食" },
                  { label: "C", text: "日全食發生時，月球必須位於遠地點附近以完全遮蔽太陽" },
                  { label: "D", text: "月全食僅在地球上極狹窄的本影帶（寬約兩百公里）內才能看見" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "月球繞地球與地球繞太陽皆為逆時針（自北極俯視）順向公轉，月球轉完 360°（27.32 日）後須再多轉約 27° 才能追上日地連線，故朔望月為 29.53 日。",
                    "白道與黃道有 5.1° 夾角，僅在交點附近才發生日月食；日全食需月球在近地點附近視直徑較大；月全食則是整個夜半球皆可同時觀測。"
                  ],
                  conceptBasis: "會合週期原理與黃白交角、地月本影幾何。",
                  optionAnalysis: {
                    A: "正確，順向公轉使朔望月（29.53 日）長於恆星月（27.32 日）。",
                    B: "黃白交角約 5.1°，並非重合，故非每月皆有日月食。",
                    C: "月球位於遠地點時視直徑較小，會形成日環食而非日全食。",
                    D: "狹窄本影帶是日全食特徵；月全食只要處於夜半球皆可見。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "節氣與恆星週期",
                stem: "假設今晚 22:00 獵戶座腰帶三星恰好通過台北的正南方子午線（中天）。若觀測者欲在一個月（30 天）後再次看到獵戶座三星中天，應該在當地時間幾點左右觀測？",
                options: [
                  { label: "A", text: "22:00（時間不變）" },
                  { label: "B", text: "20:00（提早約 2 小時）" },
                  { label: "C", text: "24:00（延後約 2 小時）" },
                  { label: "D", text: "18:00（提早約 4 小時）" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "恆星日約為 23 時 56 分，比太陽日短約 4 分鐘。",
                    "經過 30 天後，同一恆星中天時刻共提早 30 × 4 分鐘 = 120 分鐘 = 2 小時。",
                    "22:00 減去 2 小時為 20:00。"
                  ],
                  conceptBasis: "恆星日與太陽日每日相差約 3 分 56 秒（每月約 2 小時）。",
                  optionAnalysis: {
                    A: "忽略地球公轉造成的恆星日與太陽日差異。",
                    B: "正確，每天提早約 4 分鐘，30 天提早約 2 小時至 20:00。",
                    C: "方向算反，恆星升起與中天應是逐日提早而非延後。",
                    D: "4 小時對應約兩個月（60 天）的累積偏移。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "進階天文推演 [超綱延伸]",
                stem: "[超綱延伸] 某天文台當下的地方恆星時（LST）為 08h 30m。若觀測員欲對準一顆赤經 α = 06h 00m 的目標星體，該星體目前的時角（HA）與在天空中的方位為何？",
                options: [
                  { label: "A", text: "HA = −02h 30m，位於子午線以東，尚未中天" },
                  { label: "B", text: "HA = +14h 30m，位於天北極正上方" },
                  { label: "C", text: "HA = +02h 30m，位於子午線以西，已過中天 2.5 小時" },
                  { label: "D", text: "HA = 00h 00m，恰好位於子午線上中天" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "套用地方恆星時關係式 LST = α + HA。",
                    "HA = LST − α = 08h 30m − 06h 00m = +02h 30m。",
                    "時角為正值代表天體已通過子午線向西運行 2.5 小時。"
                  ],
                  conceptBasis: "地方恆星時定義 LST = α + HA，向西為正。",
                  optionAnalysis: {
                    A: "符號相反，將 α − LST 誤當作 HA。",
                    B: "誤將 LST 與 α 相加。",
                    C: "正確，HA = +02h 30m，已過中天偏西。",
                    D: "HA = 0 僅發生在目標赤經等於 LST（08h 30m）時。"
                  }
                }
              },
              {
                id: "earth-e2-1-u1-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "分科素養延伸 [超綱延伸]",
                stem: "[超綱延伸] 地球自轉軸約以 25,772 年為週期進行歲差進動，使春分點沿黃道緩慢西移。此現象對長期的天文觀測與曆法會造成何種結果？",
                options: [
                  { label: "A", text: "黃赤交角會週期性變成 0°，使地球完全失去四季" },
                  { label: "B", text: "回歸年長度變得比恆星年長約 20 分鐘" },
                  { label: "C", text: "日月食的沙羅週期將因此完全消失" },
                  { label: "D", text: "恆星的赤經與赤緯會隨世紀緩慢改變，故星表必須標明曆元（如 J2000.0）" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "歲差使天北極繞黃極進動、春分點沿黃道每年西移約 50.3 角秒。",
                    "由於赤道座標系以天北極與春分點為基準，參考座標系本身的緩慢旋轉會使恆星的赤經與赤緯隨時間漂移，因此現代星表須標註標準曆元（如 J2000.0）。",
                    "因春分點逆向西移迎向太陽，回歸年（365.2422 日）反而比恆星年（365.2564 日）短約 20 分鐘。"
                  ],
                  conceptBasis: "歲差進動造成春分點西移與參考座標系漂移。",
                  optionAnalysis: {
                    A: "歲差維持黃赤交角約 23.5°（僅在約 22.1°~24.5° 間受章動與米蘭科維奇週期微幅變動），不會變成 0°。",
                    B: "春分點西移使太陽提早回到春分點，回歸年應比恆星年短約 20 分鐘。",
                    C: "沙羅週期取決於月球朔望月、交點月與近點月共振，與歲差無關。",
                    D: "正確，座標原點隨歲差漂移，星表必須標註曆元並做歲差改正。"
                  }
                }
              }
            ]
          },
          /* ----------------------------------------------------------------
             Unit 2: e2-1-u2 (Ch2) 望遠鏡、電磁波譜與恆星光度測距
             ---------------------------------------------------------------- */
          {
            id: "e2-1-u2",
            gradeId: "e2",
            gradeLabel: "高二",
            semesterId: "e2-1",
            semesterLabel: "二上",
            bookLabel: "進階天文",
            track: "天文",
            code: "Ch2",
            title: "望遠鏡、電磁波譜與恆星光度測距",
            subtitle: "口徑集光力與角解析度、維恩定律、視星等與絕對星等、視差與造父變星",
            examTags: ["集光力與角解析度", "維恩位移定律", "距離模數", "三角視差與造父變星"],
            summary:
              "從天文觀測工具與多波段大氣視窗出發，解析望遠鏡口徑對集光力與繞射極限的決定性影響，並結合黑體輻射、星等系統與宇宙距離階梯，建立恆星溫度、光度與距離的定量推算能力。",
            lessons: {
              basic: {
                focus: "理解望遠鏡集光力與角解析度的物理公式，並掌握地球大氣層對各電磁波段的吸收與大氣視窗。",
                keyPoints: [
                  {
                    heading: "望遠鏡口徑集光力與瑞利角解析度",
                    content:
                      "天文望遠鏡的首要功能並非放大倍率，而是「集光力」與「角解析度」。集光力與主鏡口徑面積成正比（∝ D²），口徑加倍則集光力增為 4 倍，能觀測更暗弱天體。受限於光的繞射，望遠鏡能分辨兩個相近點光源的最小角距離（瑞利準則）為 θ = 1.22 λ / D（弧度），口徑 D 越大或觀測波長 λ 越短，角解析度越佳（θ 越小）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>P</mi><mtext>集光</mtext></msub><mo>&#x221D;</mo><msup><mi>D</mi><mn>2</mn></msup><mo>,</mo><mspace width="0.8em"/><mi>&#x3B8;</mi><mo>=</mo><mn>1.22</mn><mfrac><mi>&#x3BB;</mi><mi>D</mi></mfrac><mspace width="0.3em"/><mo>(</mo><mi mathvariant="normal">rad</mi><mo>)</mo></math>',
                    svgCaption: "折射式與反射式望遠鏡光路及口徑對集光力與角解析度之影響",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">天文望遠鏡光路與口徑 D 效應</text>' +
                      '<rect x="18" y="42" width="218" height="94" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<ellipse cx="56" cy="96" rx="7" ry="28" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.5"/>' +
                      '<line x1="26" y1="76" x2="56" y2="76" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="26" y1="116" x2="56" y2="116" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="56" y1="76" x2="180" y2="96" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="56" y1="116" x2="180" y2="96" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<circle cx="180" cy="96" r="3" fill="#dc2626"/>' +
                      '<rect x="18" y="146" width="218" height="94" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.2"/>' +
                      '<path d="M196 172 Q208 198 196 224" fill="none" stroke="#0f766e" stroke-width="3"/>' +
                      '<line x1="28" y1="180" x2="200" y2="180" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="28" y1="216" x2="200" y2="216" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="200" y1="180" x2="118" y2="198" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="200" y1="216" x2="118" y2="198" stroke="#f59e0b" stroke-width="1.5"/>' +
                      '<line x1="110" y1="204" x2="126" y2="192" stroke="#334155" stroke-width="2.5"/>' +
                      '<line x1="118" y1="198" x2="118" y2="162" stroke="#dc2626" stroke-width="1.6"/>' +
                      '<rect x="248" y="42" width="214" height="198" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>' +
                      '<circle cx="310" cy="118" r="18" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/>' +
                      '<circle cx="400" cy="118" r="36" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1.8"/>' +
                      '<g class="svg-anno">' +
                      '<text x="127" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">折射式（透鏡，易有色差）</text>' +
                      '<text x="180" y="84" text-anchor="middle" font-size="10" fill="#dc2626">焦點 F</text>' +
                      '<text x="127" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">反射式（凹面鏡，無色差）</text>' +
                      '<text x="150" y="176" text-anchor="start" font-size="10" fill="#dc2626">側向目鏡</text>' +
                      '<text x="355" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">口徑 D 變 2 倍之效應</text>' +
                      '<text x="310" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">D</text>' +
                      '<text x="400" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2D</text>' +
                      '<text x="355" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">集光力 ∝ D² → 增為 4 倍</text>' +
                      '<text x="355" y="200" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">最小分辨角 θ ∝ λ/D → 減半</text>' +
                      '<text x="355" y="222" text-anchor="middle" font-size="10" fill="#475569">（分辨能力提高為 2 倍）</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "大氣視窗與全波段電磁波譜天文觀測",
                    content:
                      "地球大氣中的臭氧（O₃）、水氣（H₂O）、二氧化碳（CO₂）與電離層會吸收或反射大部分電磁波，僅允許特定波段穿透至地表，稱為「大氣視窗」，主要包括可見光視窗（約 380–750 nm）、部分近紅外視窗與無線電波視窗（約 1 cm–10 m）。因此伽馬射線、X 射線、紫外線與大部分紅外線觀測必須發射太空望遠鏡（如 JWST、Chandra）至大氣層外進行。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>c</mi><mo>=</mo><mi>&#x3BB;</mi><mi>&#x3BD;</mi><mo>,</mo><mspace width="0.8em"/><mi>E</mi><mo>=</mo><mi>h</mi><mi>&#x3BD;</mi><mo>=</mo><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><mi>&#x3BB;</mi></mfrac></math>',
                    svgCaption: "電磁波譜穿透地球大氣高度與地面／太空觀測配置",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">地球大氣視窗與全波段電磁波穿透分布</text>' +
                      '<rect x="30" y="46" width="420" height="148" fill="#dbeafe" stroke="#64748b" stroke-width="1.2"/>' +
                      '<path d="M30 56 L128 56 L142 194 L178 194 L194 74 L264 74 L282 194 L390 194 L408 62 L450 62 L450 46 L30 46 Z" fill="#94a3b8" fill-opacity="0.72"/>' +
                      '<rect x="142" y="176" width="36" height="18" fill="#f59e0b" fill-opacity="0.85"/>' +
                      '<rect x="282" y="176" width="108" height="18" fill="#10b981" fill-opacity="0.8"/>' +
                      '<line x1="30" y1="194" x2="450" y2="194" stroke="#334155" stroke-width="2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="80" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">γ / X / UV</text>' +
                      '<text x="80" y="94" text-anchor="middle" font-size="9.5" fill="#dc2626">O₃ / 大氣吸收</text>' +
                      '<text x="80" y="110" text-anchor="middle" font-size="9.5" fill="#1e40af">太空望遠鏡</text>' +
                      '<text x="160" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">可見光</text>' +
                      '<text x="160" y="170" text-anchor="middle" font-size="9.5" fill="#b45309">視窗</text>' +
                      '<text x="230" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">紅外線 IR</text>' +
                      '<text x="230" y="114" text-anchor="middle" font-size="9.5" fill="#dc2626">H₂O / CO₂ 吸收</text>' +
                      '<text x="230" y="130" text-anchor="middle" font-size="9.5" fill="#1e40af">JWST / 高山</text>' +
                      '<text x="336" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">無線電波視窗</text>' +
                      '<text x="336" y="170" text-anchor="middle" font-size="9.5" fill="#047857">地面陣列 (ALMA)</text>' +
                      '<text x="428" y="94" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e293b">長波</text>' +
                      '<text x="428" y="110" text-anchor="middle" font-size="9" fill="#dc2626">電離層反射</text>' +
                      '<text x="80" y="214" text-anchor="middle" font-size="10" fill="#334155">短波長・高能量</text>' +
                      '<text x="240" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">地表（海拔 0 km）</text>' +
                      '<text x="400" y="214" text-anchor="middle" font-size="10" fill="#334155">長波長・低能量</text>' +
                      '<text x="240" y="236" text-anchor="middle" font-size="10" fill="#475569">波長遞增：γ → X → UV → 可見光 → IR → 微波 → 無線電波</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "無線電波波長比可見光長數萬倍，若單一電波望遠鏡欲達到與可見光望遠鏡相當的角解析度，口徑必須極大，因此常以多座天線組成干涉陣列（如 ALMA）。"
              },
              standard: {
                focus: "應用維恩定律與史特凡-波茲曼定律推算恆星溫度與半徑，並精熟視星等、絕對星等與距離模數計算。",
                keyPoints: [
                  {
                    heading: "黑體輻射、維恩位移定律與史特凡-波茲曼定律",
                    content:
                      "恆星近似黑體，其連續光譜峰值波長 λmax 與表面絕對溫度 T 成反比（維恩位移定律：λmax · T ≈ 2.898 × 10⁻³ m·K），故表面溫度越高的藍白星（O、B 型）峰值偏短波，低溫紅星（M 型）峰值偏長波。單位面積輻射通量與 T⁴ 成正比，恆星總光度為 L = 4πR²σT⁴，因此兩顆同溫恆星中，光度較大者半徑 R 必較大。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3BB;</mi><mtext>max</mtext></msub><mi>T</mi><mo>=</mo><mn>2.898</mn><mo>&#xD7;</mo><msup><mn>10</mn><mrow><mo>&#x2212;</mo><mn>3</mn></mrow></msup><mspace width="0.2em"/><mi mathvariant="normal">m&#xB7;K</mi><mo>,</mo><mspace width="0.8em"/><mi>L</mi><mo>=</mo><mn>4</mn><mi>&#x3C0;</mi><msup><mi>R</mi><mn>2</mn></msup><mi>&#x3C3;</mi><msup><mi>T</mi><mn>4</mn></msup></math>',
                    svgCaption: "不同表面溫度恆星之黑體輻射曲線與維恩峰值左移趨勢",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">黑體輻射光譜與維恩位移定律 (λmax·T = 常數)</text>' +
                      '<rect x="116" y="46" width="46" height="164" fill="#fef08a" fill-opacity="0.45"/>' +
                      '<line x1="48" y1="210" x2="310" y2="210" stroke="#334155" stroke-width="1.8"/>' +
                      '<line x1="48" y1="210" x2="48" y2="46" stroke="#334155" stroke-width="1.8"/>' +
                      '<path d="M54 208 Q84 52 104 62 Q140 120 296 202" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<path d="M62 209 Q114 102 138 112 Q180 156 298 205" fill="none" stroke="#d97706" stroke-width="2.2"/>' +
                      '<path d="M84 209 Q164 156 204 162 Q248 184 302 208" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<circle cx="96" cy="64" r="3.5" fill="#2563eb"/>' +
                      '<circle cx="136" cy="112" r="3.5" fill="#d97706"/>' +
                      '<circle cx="198" cy="162" r="3.5" fill="#dc2626"/>' +
                      '<rect x="322" y="48" width="140" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="139" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">可見光</text>' +
                      '<text x="36" y="130" text-anchor="middle" font-size="10.5" fill="#334155" transform="rotate(-90 36 130)">輻射強度 I</text>' +
                      '<text x="180" y="232" text-anchor="middle" font-size="10.5" fill="#334155">波長 λ（nm）→</text>' +
                      '<text x="392" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">光譜型與溫度</text>' +
                      '<text x="332" y="92" font-size="10.5" font-weight="700" fill="#2563eb">10,000 K (A 型)</text>' +
                      '<text x="336" y="108" font-size="9.5" fill="#475569">λmax ≈ 290 nm (UV)</text>' +
                      '<text x="332" y="132" font-size="10.5" font-weight="700" fill="#b45309">5,800 K (太陽 G)</text>' +
                      '<text x="336" y="148" font-size="9.5" fill="#475569">λmax ≈ 500 nm (綠黃)</text>' +
                      '<text x="332" y="172" font-size="10.5" font-weight="700" fill="#dc2626">3,000 K (M 型)</text>' +
                      '<text x="336" y="188" font-size="9.5" fill="#475569">λmax ≈ 966 nm (IR)</text>' +
                      '<text x="332" y="212" font-size="9.5" fill="#0f766e">O B A F G K M 降溫</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "視星等、絕對星等與距離模數測距",
                    content:
                      "視星等（m）代表在地球所見亮度，數值越小越亮；每差 5 個星等亮度差 100 倍（每差 1 等差 100^(1/5) ≈ 2.512 倍）。將天體移至標準距離 10 秒差距（10 pc ≈ 32.6 光年）處的視星等定義為絕對星等（M），反映真實光度。兩者之差稱為距離模數：m − M = 5 log₁₀(d) − 5（d 單位為 pc）。當 m > M 時，代表恆星距離大於 10 pc；m = M 代表恰好在 10 pc。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msub><mi>F</mi><mn>1</mn></msub><msub><mi>F</mi><mn>2</mn></msub></mfrac><mo>=</mo><msup><mn>100</mn><mfrac><mrow><msub><mi>m</mi><mn>2</mn></msub><mo>&#x2212;</mo><msub><mi>m</mi><mn>1</mn></msub></mrow><mn>5</mn></mfrac></msup><mo>,</mo><mspace width="0.8em"/><mi>m</mi><mo>&#x2212;</mo><mi>M</mi><mo>=</mo><mn>5</mn><msub><mi>log</mi><mn>10</mn></msub><mi>d</mi><mo>&#x2212;</mo><mn>5</mn></math>',
                    svgCaption: "星等亮度比對數刻度與距離模數 (m − M) 對照尺",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">星等系統與距離模數：m − M = 5 log₁₀(d) − 5</text>' +
                      '<line x1="42" y1="88" x2="438" y2="88" stroke="#1e40af" stroke-width="2.5"/>' +
                      '<circle cx="76" cy="88" r="5" fill="#2563eb"/>' +
                      '<circle cx="158" cy="88" r="6" fill="#dc2626"/>' +
                      '<circle cx="240" cy="88" r="5" fill="#2563eb"/>' +
                      '<circle cx="322" cy="88" r="5" fill="#2563eb"/>' +
                      '<circle cx="404" cy="88" r="5" fill="#2563eb"/>' +
                      '<rect x="26" y="132" width="204" height="104" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="248" y="132" width="206" height="104" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="76" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">1 pc</text>' +
                      '<text x="76" y="110" text-anchor="middle" font-size="10" fill="#475569">m−M = −5</text>' +
                      '<text x="158" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">10 pc (基準)</text>' +
                      '<text x="158" y="110" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">m−M = 0</text>' +
                      '<text x="240" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">100 pc</text>' +
                      '<text x="240" y="110" text-anchor="middle" font-size="10" fill="#475569">m−M = +5</text>' +
                      '<text x="322" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">1,000 pc</text>' +
                      '<text x="322" y="110" text-anchor="middle" font-size="10" fill="#475569">m−M = +10</text>' +
                      '<text x="404" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">10,000 pc</text>' +
                      '<text x="404" y="110" text-anchor="middle" font-size="10" fill="#475569">m−M = +15</text>' +
                      '<text x="128" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">速算對照（星等差 Δm）</text>' +
                      '<text x="40" y="174" font-size="10.5" fill="#334155">• Δm = 1 → 2.512 倍</text>' +
                      '<text x="40" y="194" font-size="10.5" fill="#334155">• Δm = 2.5 → 10 倍</text>' +
                      '<text x="40" y="214" font-size="10.5" fill="#1d4ed8">• Δm = 5 → 100 倍</text>' +
                      '<text x="351" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">距離判讀速訣</text>' +
                      '<text x="260" y="174" font-size="10.5" fill="#334155">• m &lt; M：距離 &lt; 10 pc</text>' +
                      '<text x="260" y="194" font-size="10.5" fill="#334155">• m = M：距離 = 10 pc</text>' +
                      '<text x="260" y="214" font-size="10.5" fill="#dc2626">• m &gt; M：距離 &gt; 10 pc</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "太陽的視星等約為 −26.7、絕對星等約為 +4.8，因為 m 遠小於 M，直接反映太陽距離地球遠小於 10 pc。"
              },
              advanced: {
                focus: "整合三角視差、造父變星周光關係構成宇宙距離階梯，並理解干涉儀陣列與自適應光學原理。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 三角視差、造父變星周光關係與宇宙距離階梯",
                    content:
                      "[超綱延伸] 近距恆星可利用地球公轉軌道半徑（1 AU）為基線量測周年視差角 p（角秒），距離 d(pc) = 1 / p（1 pc ≈ 3.26 光年）。超越視差極限後，天文學家利用「造父變星」的周光關係（脈動週期越長，平均絕對星等越亮）先由週期推得 M，再配合作觀測視星等 m 代入距離模數求出星系距離，接力向上校準 Ia 型超新星，形成「宇宙距離階梯」。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>d</mi><mspace width="0.2em"/><mo>(</mo><mi mathvariant="normal">pc</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>p</mi><mspace width="0.2em"/><mo>(</mo><mo>&#x2033;</mo><mo>)</mo></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mn>1</mn><mspace width="0.2em"/><mi mathvariant="normal">pc</mi><mo>&#x2248;</mo><mn>3.26</mn><mspace width="0.2em"/><mi mathvariant="normal">ly</mi></math>',
                    svgCaption: "周年三角視差幾何與宇宙距離階梯各級適用範圍",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 三角視差 (d=1/p) 與宇宙距離階梯</text>' +
                      '<rect x="18" y="42" width="210" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<ellipse cx="66" cy="144" rx="18" ry="44" fill="none" stroke="#2563eb" stroke-width="1.5"/>' +
                      '<circle cx="66" cy="144" r="6" fill="#f59e0b"/>' +
                      '<circle cx="66" cy="100" r="4.5" fill="#0284c7"/>' +
                      '<circle cx="66" cy="188" r="4.5" fill="#0284c7"/>' +
                      '<line x1="66" y1="100" x2="188" y2="144" stroke="#dc2626" stroke-width="1.4"/>' +
                      '<line x1="66" y1="188" x2="188" y2="144" stroke="#dc2626" stroke-width="1.4"/>' +
                      '<line x1="66" y1="144" x2="188" y2="144" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<circle cx="188" cy="144" r="5" fill="#7c3aed"/>' +
                      '<rect x="240" y="42" width="222" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="256" y="194" width="110" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>' +
                      '<rect x="276" y="158" width="130" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.1"/>' +
                      '<rect x="296" y="122" width="138" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.1"/>' +
                      '<rect x="316" y="86" width="132" height="24" rx="4" fill="#fce7f3" stroke="#db2777" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="123" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">周年三角視差</text>' +
                      '<text x="40" y="122" text-anchor="middle" font-size="9.5" fill="#2563eb">1 AU</text>' +
                      '<text x="150" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">p</text>' +
                      '<text x="192" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">近距星</text>' +
                      '<text x="123" y="218" text-anchor="middle" font-size="10" fill="#475569">p = 0.1&quot; → d = 10 pc</text>' +
                      '<text x="351" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">宇宙距離階梯 (逐級校準)</text>' +
                      '<text x="311" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">1. 三角視差 (&lt;10 kpc)</text>' +
                      '<text x="341" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">2. 造父變星 (~30 Mpc)</text>' +
                      '<text x="365" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">3. Ia 超新星 (~Gpc)</text>' +
                      '<text x="382" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#be185d">4. 哈伯紅移 (宇宙尺度)</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 干涉儀陣列（VLBI）與自適應光學（AO）",
                    content:
                      "[超綱延伸] 單一望遠鏡口徑受工程極限限制，天文學家將相距基線 B 的多座電波望遠鏡訊號以原子鐘同步疊加，構成「干涉儀陣列」（如事件視界望遠鏡 EHT 利用地球直徑作基線），等效角解析度達 θ ≈ λ / B，成功拍攝 M87* 與 Sgr A* 黑洞陰影。至於地面光學望遠鏡受大氣湍流造成的「視寧度」模糊，則透過雷射導引星與高速變形鏡即時校正波前畸變（自適應光學 AO）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3B8;</mi><mtext>干涉</mtext></msub><mo>&#x2248;</mo><mfrac><mi>&#x3BB;</mi><mi>B</mi></mfrac><mo>,</mo><mspace width="0.8em"/><mi>B</mi><mo>=</mo><mtext>最長基線距離</mtext></math>',
                    svgCaption: "甚長基線干涉儀 (VLBI) 等效口徑與自適應光學波前校正",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 干涉儀陣列 (VLBI) 與自適應光學 (AO)</text>' +
                      '<rect x="18" y="42" width="216" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<path d="M46 168 Q62 150 78 168" fill="none" stroke="#1e40af" stroke-width="2.5"/>' +
                      '<line x1="62" y1="168" x2="62" y2="188" stroke="#475569" stroke-width="2"/>' +
                      '<path d="M174 168 Q190 150 206 168" fill="none" stroke="#1e40af" stroke-width="2.5"/>' +
                      '<line x1="190" y1="168" x2="190" y2="188" stroke="#475569" stroke-width="2"/>' +
                      '<line x1="62" y1="188" x2="190" y2="188" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>' +
                      '<line x1="62" y1="88" x2="62" y2="156" stroke="#f59e0b" stroke-width="1.4"/>' +
                      '<line x1="190" y1="88" x2="190" y2="156" stroke="#f59e0b" stroke-width="1.4"/>' +
                      '<rect x="246" y="42" width="216" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<path d="M270 96 Q296 84 322 98 Q348 110 374 94 Q400 84 434 98" fill="none" stroke="#dc2626" stroke-width="2"/>' +
                      '<rect x="284" y="132" width="140" height="14" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/>' +
                      '<line x1="274" y1="184" x2="434" y2="184" stroke="#16a34a" stroke-width="2.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="126" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">甚長基線干涉儀 (VLBI)</text>' +
                      '<text x="126" y="122" text-anchor="middle" font-size="10" fill="#b45309">遠方電波訊號</text>' +
                      '<text x="126" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">基線 B（可達地球直徑）</text>' +
                      '<text x="126" y="226" text-anchor="middle" font-size="10" fill="#475569">等效解析度 θ ≈ λ / B</text>' +
                      '<text x="354" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">自適應光學 (AO)</text>' +
                      '<text x="354" y="82" text-anchor="middle" font-size="10" fill="#dc2626">大氣擾動畸變波前</text>' +
                      '<text x="354" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">高速變形鏡即時補償</text>' +
                      '<text x="354" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">修正後平坦波前</text>' +
                      '<text x="354" y="226" text-anchor="middle" font-size="10" fill="#475569">突破地面視寧度極限</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "干涉儀的等效角解析度由最長基線 B 決定，但總集光力僅等於所有參與天線的鏡面面積總和，而非直徑 B 的實心巨鏡面積。"
              }
            },
            confusions: [
              {
                title: "視星等（m）vs 絕對星等（M）",
                compareTable: {
                  headers: ["比較項目", "視星等 (m)", "絕對星等 (M)"],
                  rows: [
                    ["物理意義", "在地球上實際看到的亮度", "置於 10 pc 基準距離時的亮度（真實光度）"],
                    ["受距離影響？", "是，距離加倍亮度變 1/4", "否，為恆星本質物理量"],
                    ["太陽數值", "−26.7（全天最亮）", "+4.8（中等光度 G 型主序星）"]
                  ]
                },
                trapAlert: "星等數值越「小」（甚至為負值）代表越亮！比較兩星等差時務必確認正負號方向。"
              },
              {
                title: "望遠鏡口徑 D vs 焦距 f 與放大倍率",
                compareTable: {
                  headers: ["比較項目", "主鏡口徑 D", "焦距與目鏡放大倍率 (f物/f目)"],
                  rows: [
                    ["決定性能", "集光力 (∝ D²) 與角解析度 (θ ∝ λ/D)", "單純放大已成像之視角"],
                    ["實務意義", "決定能否看見暗星與細微結構", "若口徑不足，過度放大僅使影像更模糊暗淡"]
                  ]
                },
                trapAlert: "選購或評估研究級天文望遠鏡時，第一指標永遠是主鏡「口徑」，而非廣告常標榜的「放大倍率」。"
              }
            ],
            questions: [
              {
                id: "earth-e2-1-u2-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "學測核心概念",
                stem: "將一架光學望遠鏡的主鏡口徑由 20 cm 升級為 60 cm（觀測波長相同且忽略大氣擾動），其集光力與角解析能力（分辨最小角距離的能力）分別變為原來的幾倍？",
                options: [
                  { label: "A", text: "集光力 9 倍、角解析能力 3 倍" },
                  { label: "B", text: "集光力 3 倍、角解析能力 9 倍" },
                  { label: "C", text: "集光力 9 倍、角解析能力 9 倍" },
                  { label: "D", text: "集光力 3 倍、角解析能力 3 倍" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "口徑倍率為 60 cm ÷ 20 cm = 3 倍。",
                    "集光力與口徑平方成正比：3² = 9 倍。",
                    "最小分辨角 θ = 1.22 λ / D 縮小為 1/3，代表角解析能力提高為 3 倍。"
                  ],
                  conceptBasis: "集光力 ∝ D²，瑞利最小分辨角 θ ∝ λ/D。",
                  optionAnalysis: {
                    A: "正確，集光力 3² = 9 倍，角解析能力 3 倍。",
                    B: "誤將集光力與角解析能力的次方關係對調。",
                    C: "角解析能力與口徑一次方成正比，非平方。",
                    D: "集光力與口徑面積（平方）成正比，非一次方。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "全波段觀測",
                stem: "天文學家若欲觀測星系團高溫氣體發出的 X 射線，必須使用太空望遠鏡而非在高山興建地面天文台，其最主要原因為何？",
                options: [
                  { label: "A", text: "X 射線波長太長，會被地球電離層完全反射" },
                  { label: "B", text: "X 射線會被地球高層大氣幾乎完全吸收，無法到達地表" },
                  { label: "C", text: "地面光害會完全掩蓋來自宇宙的 X 射線訊號" },
                  { label: "D", text: "X 射線在進入大氣層後會轉變為可見光" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "X 射線屬高能短波電磁波，穿透大氣時會與高層大氣原子發生光電效應而被幾乎完全吸收。",
                    "因此 X 射線不屬於大氣視窗，必須由大氣層外的太空望遠鏡（如 Chandra）觀測。"
                  ],
                  conceptBasis: "地球大氣視窗僅開放可見光與部分紅外、無線電波段。",
                  optionAnalysis: {
                    A: "被電離層反射的是波長大於約 10 公尺的長波無線電波，非 X 射線。",
                    B: "正確，高能 X 射線被高層大氣吸收無法抵達地表。",
                    C: "城市光害主要影響可見光波段，與 X 射線無關。",
                    D: "大氣吸收會使氣體游離或發熱，不會單純將 X 射線轉為可見光成像。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "黑體輻射與維恩定律",
                stem: "太陽表面溫度約 5800 K，其黑體輻射峰值波長約 500 nm。某顆 O 型藍巨星的表面溫度約為 29,000 K（為太陽的 5 倍），則該藍巨星的輻射峰值波長約為何？",
                options: [
                  { label: "A", text: "2500 nm（紅外線）" },
                  { label: "B", text: "500 nm（可見光）" },
                  { label: "C", text: "100 nm（紫外線）" },
                  { label: "D", text: "20 nm（X 射線）" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "依維恩位移定律 λmax · T = 常數，溫度 T 增為 5 倍時，峰值波長 λmax 縮短為原來的 1/5。",
                    "λmax = 500 nm ÷ 5 = 100 nm，屬於紫外線波段。"
                  ],
                  conceptBasis: "維恩位移定律：λmax 與表面絕對溫度 T 成反比。",
                  optionAnalysis: {
                    A: "誤將峰值波長與溫度視為正比而乘以 5。",
                    B: "忽略溫度對峰值波長的位移效應。",
                    C: "正確，500 nm ÷ 5 = 100 nm（紫外線）。",
                    D: "誤以 5² = 25 去除 500 nm。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "星等與亮度比",
                stem: "織女星的視星等約為 0.0 等，而某顆暗弱小行星的視星等為 +10.0 等。在地球上看來，織女星的視亮度約為該小行星的幾倍？",
                options: [
                  { label: "A", text: "10 倍" },
                  { label: "B", text: "100 倍" },
                  { label: "C", text: "1,000 倍" },
                  { label: "D", text: "10,000 倍" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "兩天體視星等差 Δm = 10.0 − 0.0 = 10.0 等。",
                    "每差 5 個星等亮度差 100 倍，差 10 等即為 100^(10/5) = 100² = 10,000 倍。"
                  ],
                  conceptBasis: "星等亮度比 F₁/F₂ = 100^((m₂−m₁)/5)。",
                  optionAnalysis: {
                    A: "誤將星等差直接視為線性倍數。",
                    B: "100 倍對應星等差 5 等，非 10 等。",
                    C: "1,000 倍對應星等差 7.5 等。",
                    D: "正確，星等差 10 等對應亮度差 100² = 10,000 倍。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "距離模數計算",
                stem: "已知某顆恆星的視星等 m = +6.0、絕對星等 M = +1.0，忽略星際消光，則該恆星距離地球約為多少秒差距（pc）？",
                options: [
                  { label: "A", text: "100 pc" },
                  { label: "B", text: "10 pc" },
                  { label: "C", text: "1,000 pc" },
                  { label: "D", text: "1 pc" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "代入距離模數公式 m − M = 5 log₁₀(d) − 5。",
                    "6.0 − 1.0 = 5 = 5 log₁₀(d) − 5 ⇒ 5 log₁₀(d) = 10 ⇒ log₁₀(d) = 2。",
                    "解得 d = 10² = 100 pc。"
                  ],
                  conceptBasis: "距離模數 m − M = 5 log₁₀(d) − 5（d 單位 pc）。",
                  optionAnalysis: {
                    A: "正確，距離模數為 +5 對應 d = 100 pc。",
                    B: "10 pc 對應 m − M = 0。",
                    C: "1,000 pc 對應 m − M = +10。",
                    D: "1 pc 對應 m − M = −5。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "光度與半徑推算",
                stem: "甲、乙兩顆恆星的表面溫度相同，但甲星的真實光度是乙星的 16 倍。依據史特凡-波茲曼定律（L = 4πR²σT⁴），甲星的半徑是乙星的幾倍？",
                options: [
                  { label: "A", text: "2 倍" },
                  { label: "B", text: "4 倍" },
                  { label: "C", text: "8 倍" },
                  { label: "D", text: "16 倍" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "兩星表面溫度 T 相同，由 L = 4πR²σT⁴ 知 L ∝ R²。",
                    "L甲 / L乙 = (R甲 / R乙)² = 16，開根號得 R甲 / R乙 = 4。"
                  ],
                  conceptBasis: "同溫恆星光度與表面積（半徑平方）成正比。",
                  optionAnalysis: {
                    A: "2 倍是誤用四次方根（對應溫度變化而非半徑）。",
                    B: "正確，R ∝ √L，√16 = 4 倍。",
                    C: "誤將 16 除以 2。",
                    D: "誤以為光度與半徑一次方成正比。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "三角視差與造父變星 [超綱延伸]",
                stem: "[超綱延伸] 蓋亞（Gaia）太空望遠鏡測得某顆近距恆星的周年三角視差角為 p = 0.02 角秒。若此恆星的絕對星等為 M = +3.5，忽略星際消光，則其距離與視星等最接近下列何者？（已知 log₁₀ 5 ≈ 0.7）",
                options: [
                  { label: "A", text: "距離 20 pc，視星等 m ≈ +5.0" },
                  { label: "B", text: "距離 50 pc，視星等 m ≈ +3.5" },
                  { label: "C", text: "距離 50 pc，視星等 m ≈ +7.0" },
                  { label: "D", text: "距離 200 pc，視星等 m ≈ +10.0" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "由三角視差公式 d = 1 / p = 1 / 0.02 = 50 pc。",
                    "計算距離模數：m − M = 5 log₁₀(50) − 5 = 5(1 + log₁₀ 5) − 5 = 5 × 0.7 = +3.5。",
                    "故視星等 m = M + 3.5 = 3.5 + 3.5 = +7.0。"
                  ],
                  conceptBasis: "三角視差 d = 1/p 與距離模數 m − M = 5 log₁₀(d) − 5 聯立。",
                  optionAnalysis: {
                    A: "1 / 0.02 = 50 pc，非 20 pc。",
                    B: "m = M 僅在距離恰好 10 pc 時成立。",
                    C: "正確，d = 50 pc，m − M = +3.5，m = +7.0。",
                    D: "距離算大 4 倍（誤將 0.02 當作 0.005）。"
                  }
                }
              },
              {
                id: "earth-e2-1-u2-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "干涉儀與距離階梯 [超綱延伸]",
                stem: "[超綱延伸] 關於事件視界望遠鏡（EHT）使用的甚長基線干涉術（VLBI）與造父變星測距，下列敘述何者正確？",
                options: [
                  { label: "A", text: "VLBI 的總集光力等同於一面直徑等於地球直徑的實心巨鏡" },
                  { label: "B", text: "造父變星的脈動週期越短，代表其真實光度越大、絕對星等越亮" },
                  { label: "C", text: "自適應光學（AO）可完全消除地球大氣對 X 射線的吸收" },
                  { label: "D", text: "VLBI 的角解析度由最長基線 B 決定，使其能以毫米波段解析遙遠星系中心黑洞陰影" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "VLBI 將分布全球各地的電波望遠鏡以原子鐘同步接收並做干涉合成，等效角解析度 θ ≈ λ / B，其中 B 可達地球直徑等級，但總集光力僅為各座天線面積總和。",
                    "造父變星的周光關係為「脈動週期越長，平均真實光度越大」；自適應光學只能校正大氣視寧度造成的波前畸變，無法讓被吸收的 X 射線穿透大氣。"
                  ],
                  conceptBasis: "VLBI 角解析度與集光力區別、造父變星周光關係、自適應光學適用範圍。",
                  optionAnalysis: {
                    A: "VLBI 集光力僅為各參與望遠鏡面積之和，非實心地球大鏡面。",
                    B: "造父變星週期越長越亮，方向寫反。",
                    C: "AO 處理的是大氣擾動（波前畸變），無法克服大氣吸收。",
                    D: "正確，最長基線 B 決定極高角解析度，是拍攝黑洞陰影的關鍵。"
                  }
                }
              }
            ]
          },
          /* ----------------------------------------------------------------
             Unit 3: e2-1-u3 (Ch3) 宇宙學進階、紅移與黑洞
             ---------------------------------------------------------------- */
          {
            id: "e2-1-u3",
            gradeId: "e2",
            gradeLabel: "高二",
            semesterId: "e2-1",
            semesterLabel: "二上",
            bookLabel: "進階天文",
            track: "天文",
            code: "Ch3",
            title: "宇宙學進階、紅移與黑洞",
            subtitle: "都卜勒紅移、宇宙加速膨脹與暗能量、史瓦西半徑、重力透鏡與重力波",
            examTags: ["都卜勒紅移", "哈伯定律與加速膨脹", "史瓦西半徑", "重力透鏡與重力波"],
            summary:
              "連結光譜紅移觀測與現代宇宙學模型，探討哈伯膨脹、Ia 型超新星揭示的暗能量加速膨脹，並進入廣義相對論視野：理解黑洞史瓦西半徑、重力透鏡效應與雙黑洞併合產生的重力波。",
            lessons: {
              basic: {
                focus: "掌握光譜紅移量 z 的定義、低速都卜勒近似與哈伯-勒梅特定律描述的宇宙膨脹。",
                keyPoints: [
                  {
                    heading: "光譜紅移量（z）與都卜勒效應",
                    content:
                      "當光源遠離觀測者時，觀測到的光譜線波長 λ 會比實驗室靜止波長 λ₀ 變長，稱為紅移；反之靠近時波長變短為藍移。紅移量定義為 z = (λ − λ₀) / λ₀ = Δλ / λ₀。當退行速度遠小於光速（v ≪ c）時，可採非相對論線性近似 v ≈ c · z。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>z</mi><mo>=</mo><mfrac><mrow><mi>&#x3BB;</mi><mo>&#x2212;</mo><msub><mi>&#x3BB;</mi><mn>0</mn></msub></mrow><msub><mi>&#x3BB;</mi><mn>0</mn></msub></mfrac><mo>=</mo><mfrac><mrow><mi>&#x394;</mi><mi>&#x3BB;</mi></mrow><msub><mi>&#x3BB;</mi><mn>0</mn></msub></mfrac><mo>&#x2248;</mo><mfrac><mi>v</mi><mi>c</mi></mfrac><mspace width="0.4em"/><mo>(</mo><mi>v</mi><mo>&#x226A;</mo><mi>c</mi><mo>)</mo></math>',
                    svgCaption: "實驗室靜止吸收譜線與遠離星系紅移吸收譜線對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><linearGradient id="earth-e2-1-u3-spec1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#6366f1"/><stop offset="25%" stop-color="#3b82f6"/><stop offset="50%" stop-color="#22c55e"/><stop offset="75%" stop-color="#eab308"/><stop offset="100%" stop-color="#ef4444"/></linearGradient>' +
                      '<marker id="earth-e2-1-u3-arr1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">光譜紅移：吸收譜線整體向長波（紅端）平移</text>' +
                      '<rect x="60" y="62" width="360" height="36" rx="4" fill="url(#earth-e2-1-u3-spec1)" stroke="#334155" stroke-width="1.2"/>' +
                      '<line x1="128" y1="62" x2="128" y2="98" stroke="#0f172a" stroke-width="2.5"/>' +
                      '<line x1="210" y1="62" x2="210" y2="98" stroke="#0f172a" stroke-width="2.5"/>' +
                      '<line x1="316" y1="62" x2="316" y2="98" stroke="#0f172a" stroke-width="2.5"/>' +
                      '<rect x="60" y="138" width="360" height="36" rx="4" fill="url(#earth-e2-1-u3-spec1)" stroke="#334155" stroke-width="1.2"/>' +
                      '<line x1="160" y1="138" x2="160" y2="174" stroke="#0f172a" stroke-width="2.5"/>' +
                      '<line x1="248" y1="138" x2="248" y2="174" stroke="#0f172a" stroke-width="2.5"/>' +
                      '<line x1="362" y1="138" x2="362" y2="174" stroke="#0f172a" stroke-width="2.5"/>' +
                      '<line x1="128" y1="106" x2="156" y2="132" stroke="#dc2626" stroke-width="1.6" marker-end="url(#earth-e2-1-u3-arr1)"/>' +
                      '<line x1="210" y1="106" x2="244" y2="132" stroke="#dc2626" stroke-width="1.6" marker-end="url(#earth-e2-1-u3-arr1)"/>' +
                      '<line x1="316" y1="106" x2="358" y2="132" stroke="#dc2626" stroke-width="1.6" marker-end="url(#earth-e2-1-u3-arr1)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">實驗室靜止光譜（基準波長 λ₀）</text>' +
                      '<text x="240" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Δλ &gt; 0，z = Δλ / λ₀ 相同比例紅移</text>' +
                      '<text x="240" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">遠方星系光譜（觀測波長 λ = λ₀(1+z)）</text>' +
                      '<text x="72" y="216" text-anchor="start" font-size="10.5" fill="#4338ca">← 紫端 (400 nm)</text>' +
                      '<text x="408" y="216" text-anchor="end" font-size="10.5" fill="#dc2626">紅端 (700 nm) →</text>' +
                      '<text x="240" y="238" text-anchor="middle" font-size="10" fill="#475569">例：Hα 靜止 656 nm 移至 688.8 nm ⇒ z = 0.05 ⇒ v ≈ 15,000 km/s</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "哈伯-勒梅特定律與宇宙微波背景輻射（CMB）",
                    content:
                      "觀測發現除少數鄰近星系（如仙女座星系 M31 因局部重力吸引呈藍移）外，絕大多數遙遠星系皆呈紅移，且退行速度 v 與距離 d 成正比：v = H₀ d（H₀ ≈ 70 km/s/Mpc）。這代表整個宇宙空間正均勻膨脹（無特定中心）。由 H₀ 倒數可估算宇宙膨脹特徵年齡（約 138 億年），搭配全天均勻的 2.725 K 宇宙微波背景輻射（CMB）與輕元素豐度，成為大霹靂理論的三大支柱。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>v</mi><mo>=</mo><msub><mi>H</mi><mn>0</mn></msub><mi>d</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>t</mi><mi>H</mi></msub><mo>=</mo><mfrac><mn>1</mn><msub><mi>H</mi><mn>0</mn></msub></mfrac><mo>&#x2248;</mo><mn>13.8</mn><mspace width="0.2em"/><mi mathvariant="normal">Gyr</mi></math>',
                    svgCaption: "哈伯圖（退行速度對距離線性關係）與宇宙空間膨脹示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">哈伯-勒梅特定律 (v = H₀d) 與大霹靂證據</text>' +
                      '<rect x="18" y="42" width="234" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="54" y1="206" x2="236" y2="206" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="54" y1="206" x2="54" y2="62" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="54" y1="206" x2="226" y2="74" stroke="#dc2626" stroke-width="2"/>' +
                      '<circle cx="88" cy="182" r="3.5" fill="#2563eb"/>' +
                      '<circle cx="118" cy="154" r="3.5" fill="#2563eb"/>' +
                      '<circle cx="152" cy="134" r="3.5" fill="#2563eb"/>' +
                      '<circle cx="186" cy="102" r="3.5" fill="#2563eb"/>' +
                      '<circle cx="212" cy="86" r="3.5" fill="#2563eb"/>' +
                      '<rect x="264" y="42" width="198" height="198" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="145" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">哈伯圖（斜率 = H₀）</text>' +
                      '<text x="36" y="136" text-anchor="middle" font-size="10" fill="#334155" transform="rotate(-90 36 136)">退行速度 v (km/s)</text>' +
                      '<text x="145" y="226" text-anchor="middle" font-size="10" fill="#334155">星系距離 d (Mpc) →</text>' +
                      '<text x="182" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">H₀ ≈ 70 km/s/Mpc</text>' +
                      '<text x="363" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">大霹靂理論三大支柱</text>' +
                      '<text x="276" y="96" font-size="10.5" font-weight="700" fill="#1d4ed8">1. 哈伯膨脹 (星系紅移)</text>' +
                      '<text x="282" y="114" font-size="9.5" fill="#475569">空間均勻膨脹、越遠退越快</text>' +
                      '<text x="276" y="142" font-size="10.5" font-weight="700" fill="#0f766e">2. 宇宙微波背景 (CMB)</text>' +
                      '<text x="282" y="160" font-size="9.5" fill="#475569">2.725 K 完美黑體餘暉</text>' +
                      '<text x="276" y="188" font-size="10.5" font-weight="700" fill="#b45309">3. 原始輕元素豐度</text>' +
                      '<text x="282" y="206" font-size="9.5" fill="#475569">質量比 H ≈ 75%、He ≈ 25%</text>' +
                      '<text x="282" y="226" font-size="9.5" fill="#dc2626">註：M31 鄰近星系呈藍移</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "宇宙膨脹是空間本身在伸展，並非所有星系從某個固定爆炸中心往外飛散；無論身處宇宙哪一個星系，觀測者都會看到其他遙遠星系依哈伯定律遠離自己。"
              },
              standard: {
                focus: "理解 Ia 型超新星揭示的宇宙加速膨脹與暗能量成分，並能計算黑洞事件視界（史瓦西半徑）。",
                keyPoints: [
                  {
                    heading: "宇宙加速膨脹、暗能量與宇宙質能組成",
                    content:
                      "1998 年天文學家利用光度高度一致的「Ia 型超新星」作為標準燭光，發現遙遠高紅移超新星比等速或減速膨脹模型預測的更暗（距離更遠），證實宇宙在近數十億年正「加速膨脹」。驅動加速膨脹的斥力成分稱為「暗能量」（約占宇宙總質能 68%），另有不發光僅透過重力作用的「暗物質」（約 27%，可由星系旋轉曲線外圍流速不下降推知），人類可見的一般重子物質僅占約 5%。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3A9;</mi><mi>&#x39B;</mi></msub><mo>&#x2248;</mo><mn>0.68</mn><mo>,</mo><mspace width="0.6em"/><msub><mi>&#x3A9;</mi><mtext>dm</mtext></msub><mo>&#x2248;</mo><mn>0.27</mn><mo>,</mo><mspace width="0.6em"/><msub><mi>&#x3A9;</mi><mi>b</mi></msub><mo>&#x2248;</mo><mn>0.05</mn></math>',
                    svgCaption: "宇宙質能組成比例與不同宇宙模型之尺度因子演化曲線",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">宇宙加速膨脹演化與現代 ΛCDM 質能組成</text>' +
                      '<rect x="18" y="42" width="234" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="48" y1="206" x2="238" y2="206" stroke="#334155" stroke-width="1.5"/>' +
                      '<line x1="48" y1="206" x2="48" y2="62" stroke="#334155" stroke-width="1.5"/>' +
                      '<line x1="150" y1="66" x2="150" y2="206" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<path d="M56 206 Q116 150 150 132 Q192 108 226 68" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<path d="M74 206 Q118 152 150 132 Q188 112 228 100" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5,3"/>' +
                      '<path d="M90 206 Q126 146 150 132 Q186 126 218 176" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3,3"/>' +
                      '<circle cx="150" cy="132" r="4" fill="#0f172a"/>' +
                      '<rect x="264" y="42" width="198" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="282" y="84" width="162" height="24" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.2"/>' +
                      '<rect x="282" y="84" width="110" height="24" rx="4" fill="#8b5cf6"/>' +
                      '<rect x="282" y="132" width="162" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>' +
                      '<rect x="282" y="132" width="44" height="24" rx="4" fill="#3b82f6"/>' +
                      '<rect x="282" y="180" width="162" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>' +
                      '<rect x="282" y="180" width="10" height="24" rx="2" fill="#f59e0b"/>' +
                      '<g class="svg-anno">' +
                      '<text x="142" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">宇宙尺度因子 a(t)</text>' +
                      '<text x="150" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">現在</text>' +
                      '<text x="206" y="78" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">加速膨脹</text>' +
                      '<text x="206" y="114" text-anchor="middle" font-size="9.5" fill="#2563eb">減速膨脹</text>' +
                      '<text x="212" y="192" text-anchor="middle" font-size="9.5" fill="#64748b">再塌縮</text>' +
                      '<text x="363" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">宇宙總質能比例</text>' +
                      '<text x="363" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">暗能量 ≈ 68%（斥力加速）</text>' +
                      '<text x="363" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">暗物質 ≈ 27%（重力束縛）</text>' +
                      '<text x="363" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">一般物質 ≈ 5%（重子）</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "黑洞事件視界與史瓦西半徑",
                    content:
                      "大質量恆星（核心殘留超過約 3 倍太陽質量）演化末期經超新星爆炸塌縮形成黑洞，重力強大到連光也無法逃逸。對於不旋轉、不帶電的黑洞，逃逸速度恰好等於光速 c 的臨界球面稱為「事件視界」，其半徑即「史瓦西半徑」Rs = 2GM / c²，與黑洞質量 M 成正比。太陽質量的史瓦西半徑約為 3 km；觀測黑洞主要仰賴其吸積盤高溫氣體發出的 X 射線、周圍恆星軌道或重力波。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>R</mi><mi>s</mi></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><msup><mi>c</mi><mn>2</mn></msup></mfrac><mo>&#x2248;</mo><mn>2.95</mn><mspace width="0.2em"/><mfenced><mfrac><mi>M</mi><msub><mi>M</mi><mo>&#x2609;</mo></msub></mfrac></mfenced><mspace width="0.2em"/><mi mathvariant="normal">km</mi></math>',
                    svgCaption: "黑洞事件視界、光子球、吸積盤與相對論噴流構造",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#0f172a" stroke="#334155" stroke-width="1.2"/>' +
                      '<text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#f8fafc">黑洞構造與史瓦西半徑 Rs = 2GM / c²</text>' +
                      '<ellipse cx="184" cy="142" rx="122" ry="26" fill="none" stroke="#f97316" stroke-width="9" stroke-opacity="0.78"/>' +
                      '<ellipse cx="184" cy="142" rx="92" ry="18" fill="none" stroke="#fde047" stroke-width="4" stroke-opacity="0.9"/>' +
                      '<line x1="184" y1="46" x2="184" y2="236" stroke="#38bdf8" stroke-width="4" stroke-opacity="0.75"/>' +
                      '<circle cx="184" cy="142" r="38" fill="#000000" stroke="#fb923c" stroke-width="2"/>' +
                      '<line x1="184" y1="142" x2="222" y2="142" stroke="#f8fafc" stroke-width="1.5"/>' +
                      '<rect x="320" y="52" width="142" height="178" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="184" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#7dd3fc">相對論噴流</text>' +
                      '<text x="204" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f8fafc">Rs</text>' +
                      '<text x="184" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fdba74">高溫吸積盤 (X 射線)</text>' +
                      '<text x="86" y="114" text-anchor="middle" font-size="10" fill="#e2e8f0">事件視界</text>' +
                      '<text x="391" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#f8fafc">Rs 尺度對照</text>' +
                      '<text x="330" y="100" font-size="10" fill="#fde047">• 1 M☉：≈ 3 km</text>' +
                      '<text x="330" y="122" font-size="10" fill="#cbd5e1">• 10 M☉：≈ 30 km</text>' +
                      '<text x="330" y="144" font-size="10" fill="#7dd3fc">• Sgr A* (4×10⁶ M☉)</text>' +
                      '<text x="336" y="160" font-size="10" fill="#7dd3fc">Rs ≈ 1.2×10⁷ km</text>' +
                      '<text x="330" y="186" font-size="10" fill="#fb923c">• Rs ∝ M（線性）</text>' +
                      '<text x="330" y="208" font-size="10" fill="#94a3b8">• 平均密度 ∝ 1/M²</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "由於史瓦西半徑 Rs 與質量 M 成正比，黑洞體積 V ∝ M³，因此超大質量黑洞在事件視界內的平均密度（M/V ∝ 1/M²）反而比恆星質量黑洞低得多，甚至可低於水的密度。"
              },
              advanced: {
                focus: "深入區分宇宙學紅移與都卜勒紅移，並掌握重力透鏡效應與 LIGO 重力波觀測原理。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 宇宙學紅移、尺度因子與宇宙幾何曲率",
                    content:
                      "[超綱延伸] 遙遠星系的紅移本質上是光波在傳播途中隨宇宙空間尺度因子 a(t) 同步被拉長，滿足 1 + z = a(t₀) / a(tₑ)（非單純局部運動的都卜勒效應，故高紅移處 z 可大於 1 而不違反狹義相對論）。宇宙的整體幾何曲率取決於總質能密度與臨界密度之比 Ω₀：Ω₀ = 1 為平坦宇宙（目前觀測 Ω₀ = 1.00 ± 0.01）、Ω₀ > 1 為封閉球面幾何、Ω₀ < 1 為開放雙曲幾何。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>1</mn><mo>+</mo><mi>z</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mo>(</mo><msub><mi>t</mi><mn>0</mn></msub><mo>)</mo></mrow><mrow><mi>a</mi><mo>(</mo><msub><mi>t</mi><mi>e</mi></msub><mo>)</mo></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>&#x3A9;</mi><mn>0</mn></msub><mo>=</mo><mfrac><mi>&#x3C1;</mi><msub><mi>&#x3C1;</mi><mi>c</mi></msub></mfrac><mo>&#x2248;</mo><mn>1</mn></math>',
                    svgCaption: "空間尺度因子伸展光波波長造成之宇宙學紅移與三種空間曲率",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 宇宙學紅移 1+z = a(t₀)/a(tₑ) 與空間曲率</text>' +
                      '<rect x="18" y="42" width="228" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="34" y="84" width="90" height="36" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<path d="M40 102 Q48 88 56 102 Q64 116 72 102 Q80 88 88 102 Q96 116 104 102 Q112 88 120 102" fill="none" stroke="#2563eb" stroke-width="2"/>' +
                      '<rect x="34" y="158" width="194" height="36" rx="4" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>' +
                      '<path d="M42 176 Q58 160 74 176 Q90 192 106 176 Q122 160 138 176 Q154 192 170 176 Q186 160 202 176 Q214 188 222 176" fill="none" stroke="#dc2626" stroke-width="2"/>' +
                      '<rect x="258" y="42" width="204" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="308" cy="112" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>' +
                      '<polygon points="354,132 438,132 448,96 364,96" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' +
                      '<g class="svg-anno">' +
                      '<text x="132" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">光波隨空間尺度拉長</text>' +
                      '<text x="184" y="106" text-anchor="middle" font-size="10" fill="#1d4ed8">發射時 a(tₑ)</text>' +
                      '<text x="132" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">空間伸展為 (1+z) 倍</text>' +
                      '<text x="132" y="214" text-anchor="middle" font-size="10" fill="#dc2626">觀測時 a(t₀)，波長同步拉長</text>' +
                      '<text x="360" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">宇宙幾何曲率 (Ω₀)</text>' +
                      '<text x="308" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Ω₀ &gt; 1 封閉</text>' +
                      '<text x="402" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">Ω₀ = 1 平坦</text>' +
                      '<text x="360" y="184" text-anchor="middle" font-size="10" fill="#2563eb">Ω₀ &lt; 1：開放雙曲幾何</text>' +
                      '<text x="360" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">CMB 觀測證實 Ω₀ ≈ 1.00</text>' +
                      '<text x="360" y="226" text-anchor="middle" font-size="9.5" fill="#475569">（平坦宇宙，三角形內角和 180°）</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 重力透鏡效應與重力波觀測（LIGO）",
                    content:
                      "[超綱延伸] 廣義相對論指出質量會彎曲周圍時空。當遙遠星系或類星體的光線經過前景大質量星系團附近時，光路會發生偏折形成弧狀畸變、多重影像甚至「愛因斯坦環」，稱為重力透鏡效應，是繪製暗物質分布的利器。當雙黑洞或雙中子星高速互繞並併合時，會以光速向外輻射時空漣漪——「重力波」；LIGO 透過長達 4 km 的 L 型雷射干涉儀偵測低至 10⁻²¹ 的極微小空間應變，開啟多信使天文學新紀元。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>h</mi><mo>=</mo><mfrac><mrow><mi>&#x394;</mi><mi>L</mi></mrow><mi>L</mi></mfrac><mo>&#x223C;</mo><msup><mn>10</mn><mrow><mo>&#x2212;</mo><mn>21</mn></mrow></msup><mo>,</mo><mspace width="0.8em"/><msub><mi>v</mi><mtext>重力波</mtext></msub><mo>=</mo><mi>c</mi></math>',
                    svgCaption: "前景星系團重力透鏡光路偏折與 LIGO 雷射干涉儀偵測原理",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 重力透鏡效應與 LIGO 重力波偵測</text>' +
                      '<rect x="18" y="42" width="222" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="44" cy="144" r="6" fill="#7c3aed"/>' +
                      '<circle cx="128" cy="144" r="14" fill="#f59e0b" fill-opacity="0.7" stroke="#d97706" stroke-width="1.5"/>' +
                      '<circle cx="212" cy="144" r="6" fill="#0284c7"/>' +
                      '<path d="M44 144 Q128 84 212 144" fill="none" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<path d="M44 144 Q128 204 212 144" fill="none" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<line x1="212" y1="144" x2="110" y2="86" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,3"/>' +
                      '<line x1="212" y1="144" x2="110" y2="202" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,3"/>' +
                      '<rect x="252" y="42" width="210" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="306" y1="186" x2="306" y2="84" stroke="#dc2626" stroke-width="2.5"/>' +
                      '<line x1="306" y1="186" x2="424" y2="186" stroke="#dc2626" stroke-width="2.5"/>' +
                      '<rect x="298" y="178" width="16" height="16" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.3"/>' +
                      '<line x1="296" y1="84" x2="316" y2="84" stroke="#0f172a" stroke-width="3"/>' +
                      '<line x1="424" y1="176" x2="424" y2="196" stroke="#0f172a" stroke-width="3"/>' +
                      '<circle cx="306" cy="214" r="5" fill="#16a34a"/>' +
                      '<line x1="306" y1="194" x2="306" y2="209" stroke="#16a34a" stroke-width="1.8"/>' +
                      '<g class="svg-anno">' +
                      '<text x="129" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">重力透鏡（時空彎曲）</text>' +
                      '<text x="44" y="166" text-anchor="middle" font-size="9.5" fill="#7c3aed">背景星系</text>' +
                      '<text x="128" y="174" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">透鏡星系團</text>' +
                      '<text x="212" y="166" text-anchor="middle" font-size="9.5" fill="#0284c7">地球</text>' +
                      '<text x="129" y="226" text-anchor="middle" font-size="10" fill="#475569">形成弧像／愛因斯坦環</text>' +
                      '<text x="357" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">LIGO 雷射干涉儀</text>' +
                      '<text x="348" y="128" text-anchor="start" font-size="10" fill="#dc2626">4 km 垂直雙臂</text>' +
                      '<text x="348" y="146" text-anchor="start" font-size="10" fill="#334155">一臂伸長・一臂壓縮</text>' +
                      '<text x="366" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">干涉條紋偵測器</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "重力透鏡能偏折背景星系光線，偏折程度只取決於前景天體總質量（包含可見物質與暗物質），因此不發光的暗物質暈也能藉此精準定位與秤重。"
              }
            },
            confusions: [
              {
                title: "暗物質 vs 暗能量",
                compareTable: {
                  headers: ["比較項目", "暗物質 (~27%)", "暗能量 (~68%)"],
                  rows: [
                    ["力學效應", "產生額外重力（吸引），束縛星系", "產生等效斥力，推動宇宙加速膨脹"],
                    ["空間分布", "成團聚集於星系暈與星系團周圍", "均勻瀰漫於整個宇宙空間"],
                    ["關鍵證據", "星系旋轉曲線、重力透鏡效應", "遙遠 Ia 型超新星比預期更暗"]
                  ]
                },
                trapAlert: "兩者皆不發出電磁波，但力學作用完全相反：暗物質「拉住」星系減緩膨脹，暗能量「推開」空間造成加速膨脹。"
              },
              {
                title: "星系紅移（宇宙膨脹）vs 鄰近星系藍移",
                compareTable: {
                  headers: ["比較項目", "遙遠星系（大尺度）", "仙女座星系 M31（本星系群）"],
                  rows: [
                    ["主導機制", "宇宙空間整體膨脹", "局部相互重力吸引（本動速度）"],
                    ["光譜表現", "紅移，符合 v = H₀ d", "藍移（正以約 110 km/s 逼近銀河系）"]
                  ]
                },
                trapAlert: "仙女座星系呈現藍移並不推翻大霹靂或哈伯定律，因為在數百萬光年以內的局部尺度，星系間重力吸引大於空間膨脹效應。"
              }
            ],
            questions: [
              {
                id: "earth-e2-1-u3-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "都卜勒紅移計算",
                stem: "實驗室測得氫原子 Hα 譜線靜止波長為 656.0 nm。某遙遠星系光譜中的 Hα 譜線觀測波長為 669.12 nm，則該星系的紅移量 z 與估算退行速度最接近下列何者？（光速 c = 3.0 × 10⁵ km/s）",
                options: [
                  { label: "A", text: "z = 0.02，v ≈ 6,000 km/s" },
                  { label: "B", text: "z = 0.20，v ≈ 60,000 km/s" },
                  { label: "C", text: "z = 0.002，v ≈ 600 km/s" },
                  { label: "D", text: "z = −0.02，正在逼近銀河系" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "Δλ = 669.12 − 656.0 = 13.12 nm。",
                    "z = Δλ / λ₀ = 13.12 / 656.0 = 0.02。",
                    "低紅移近似 v ≈ c · z = 3.0 × 10⁵ × 0.02 = 6,000 km/s。"
                  ],
                  conceptBasis: "紅移定義 z = (λ − λ₀)/λ₀，低紅移時 v ≈ cz。",
                  optionAnalysis: {
                    A: "正確，z = 0.02，對應退行速度 6,000 km/s。",
                    B: "小數點錯移一位（算成 0.20）。",
                    C: "小數點錯移一位（算成 0.002）。",
                    D: "觀測波長變長代表紅移（遠離），z 應為正值。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "哈伯定律基礎",
                stem: "若取哈伯常數 H₀ = 70 km/s/Mpc，測得某遙遠星系團的退行速度為 14,000 km/s，則該星系團距離地球約為多少 Mpc？",
                options: [
                  { label: "A", text: "20 Mpc" },
                  { label: "B", text: "200 Mpc" },
                  { label: "C", text: "2,000 Mpc" },
                  { label: "D", text: "980,000 Mpc" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "由哈伯定律 v = H₀ d ⇒ d = v / H₀。",
                    "d = 14,000 ÷ 70 = 200 Mpc。"
                  ],
                  conceptBasis: "哈伯-勒梅特定律 v = H₀ d。",
                  optionAnalysis: {
                    A: "計算少一個零（1,400 ÷ 70 = 20）。",
                    B: "正確，14,000 ÷ 70 = 200 Mpc。",
                    C: "計算多一個零。",
                    D: "誤將速度與哈伯常數相乘。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "暗能量與超新星",
                stem: "1998 年兩個研究團隊觀測遙遠的 Ia 型超新星，並據此推論宇宙正在「加速膨脹」。他們所見的關鍵觀測現象為何？",
                options: [
                  { label: "A", text: "遙遠超新星皆呈現強烈的藍移" },
                  { label: "B", text: "遙遠超新星比預期更亮，代表距離比等速膨脹模型更近" },
                  { label: "C", text: "遙遠超新星比預期更暗，代表距離比減速或等速膨脹模型更遠" },
                  { label: "D", text: "宇宙微波背景輻射溫度已升高至 300 K" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "Ia 型超新星具有幾乎一致的峰值絕對星等（標準燭光）。",
                    "觀測發現相同紅移下，遙遠 Ia 型超新星的視星等比預期更暗，表示它們實際上比減速膨脹模型預測得更遠，推論宇宙在晚期呈現加速膨脹。"
                  ],
                  conceptBasis: "Ia 型超新星標準燭光揭示暗能量主導之宇宙加速膨脹。",
                  optionAnalysis: {
                    A: "遙遠超新星仍呈現紅移，非藍移。",
                    B: "更亮更近代表減速膨脹，與實際觀測相反。",
                    C: "正確，比預期更暗代表距離更遠，為宇宙加速膨脹的直接證據。",
                    D: "隨宇宙膨脹，CMB 溫度持續冷卻至現今約 2.725 K，不會升高。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "黑洞史瓦西半徑",
                stem: "已知 1 倍太陽質量的史瓦西半徑約為 3 km。銀河系中心超大質量黑洞「人馬座 A*（Sgr A*）」的質量約為 4 × 10⁶ 倍太陽質量，其事件視界的史瓦西半徑最接近下列何者？",
                options: [
                  { label: "A", text: "1.2 × 10³ km" },
                  { label: "B", text: "6.0 × 10³ km" },
                  { label: "C", text: "1.2 × 10⁶ km" },
                  { label: "D", text: "1.2 × 10⁷ km" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "史瓦西半徑 Rs = 2GM / c² 與質量 M 成正比。",
                    "Rs ≈ 3 km × (4 × 10⁶) = 1.2 × 10⁷ km（約為太陽半徑的 17 倍）。"
                  ],
                  conceptBasis: "史瓦西半徑 Rs ≈ 3 × (M / M☉) km。",
                  optionAnalysis: {
                    A: "誤取質量的平方根計算。",
                    B: "僅取平方根再乘以 3。",
                    C: "少算一個數量級（漏乘 4 或進位錯誤）。",
                    D: "正確，3 × 4 × 10⁶ = 1.2 × 10⁷ km。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "暗物質與宇宙組成",
                stem: "天文學家觀測螺旋星系外圍恆星與氫氣雲的公轉速度時，發現距離星系中心越遠，其公轉速率並未依克卜勒定律顯著下降，反而維持近乎平坦。此現象最主要支持哪一項結論？",
                options: [
                  { label: "A", text: "星系外圍存在大量不發光但具重力的暗物質暈" },
                  { label: "B", text: "星系中心黑洞的斥力推動外圍恆星加速" },
                  { label: "C", text: "暗能量在單一星系內部提供強大向心力" },
                  { label: "D", text: "牛頓萬有引力在星系外圍完全消失" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "若星系質量僅集中在可見發光核心，外圍公轉速率應依 v = √(GM/r) 隨 r 增大而下降。",
                    "平坦的旋轉曲線顯示星系外圍包覆著大量不可見但產生重力的暗物質暈，提供額外向心力。"
                  ],
                  conceptBasis: "星系平坦旋轉曲線是暗物質存在的經典觀測證據。",
                  optionAnalysis: {
                    A: "正確，暗物質暈提供額外重力維持外圍高速公轉。",
                    B: "黑洞產生重力吸引而非斥力，且其質量僅占星系極小比例。",
                    C: "暗能量表現為大尺度斥力，無法提供向心力。",
                    D: "重力並未消失，而是存在未發光之額外質量。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "黑洞觀測方式",
                stem: "黑洞本身不會發出可見光，但天文學家仍能透過多種間接方法偵測並量測恆星質量黑洞的存在與質量。下列哪一項觀測證據最常被用來尋找雙星系統中的黑洞？",
                options: [
                  { label: "A", text: "直接量測黑洞表面發出的黑體輻射峰值波長" },
                  { label: "B", text: "觀測伴星物質被吸積形成高溫吸積盤所發出的強烈 X 射線與伴星軌道運動" },
                  { label: "C", text: "量測黑洞內部的聲波震盪頻率" },
                  { label: "D", text: "觀測黑洞對地球造成的潮汐力變化" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "在 X 射線雙星系統中，伴星氣體流向黑洞形成高速旋轉的吸積盤，因黏滯摩擦加熱至數百萬 K 而發出強烈 X 射線。",
                    "同時量測可見伴星的光譜都卜勒週期與軌道速度，即可由克卜勒第三定律推算不可見伴體質量若超過約 3 M☉ 即為黑洞。"
                  ],
                  conceptBasis: "黑洞雙星吸積盤 X 射線輻射與軌道動力學測重。",
                  optionAnalysis: {
                    A: "事件視界內無電磁波逃逸，無法直接測其表面黑體輻射。",
                    B: "正確，吸積盤 X 射線與伴星軌道運動是標準觀測手段。",
                    C: "真空宇宙無法傳遞聲波，且黑洞無固體表面。",
                    D: "系外恆星質量黑洞距離遙遠，對地球潮汐力微乎其微。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "宇宙學紅移 [超綱延伸]",
                stem: "[超綱延伸] 韋伯太空望遠鏡（JWST）觀測到一個早期星系的宇宙學紅移為 z = 9。依據尺度因子關係式 1 + z = a(t₀) / a(tₑ)，當這道星光從該星系出發時，宇宙的空間線性尺度約為今日的幾分之幾？",
                options: [
                  { label: "A", text: "1/9" },
                  { label: "B", text: "1/81" },
                  { label: "C", text: "1/10" },
                  { label: "D", text: "9/10" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "代入宇宙學紅移與尺度因子公式：a(tₑ) / a(t₀) = 1 / (1 + z)。",
                    "當 z = 9 時，a(tₑ) / a(t₀) = 1 / (1 + 9) = 1/10。",
                    "代表光線出發當時，宇宙空間線性尺度僅為今日的十分之一（體積僅千分之一）。"
                  ],
                  conceptBasis: "宇宙學紅移 1 + z = a(t₀) / a(tₑ)。",
                  optionAnalysis: {
                    A: "漏加 1（誤用 1/z 而非 1/(1+z)）。",
                    B: "誤取 z 平方倒數。",
                    C: "正確，1 / (1 + 9) = 1/10。",
                    D: "誤將 z / (1 + z) 當作尺度因子比。"
                  }
                }
              },
              {
                id: "earth-e2-1-u3-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "重力透鏡與重力波 [超綱延伸]",
                stem: "[超綱延伸] 關於廣義相對論預測的「重力透鏡」與「重力波」，下列敘述何者正確？",
                options: [
                  { label: "A", text: "重力透鏡只對可見光有效，無線電波經過星系團不會偏折" },
                  { label: "B", text: "重力波是一種縱向壓縮的電磁波，無法穿透塵埃雲" },
                  { label: "C", text: "LIGO 偵測到的重力波事件主要來自太陽系內行星的軌道公轉" },
                  { label: "D", text: "重力波是時空曲率以光速傳播的橫向漣漪，幾乎不被星際物質吸收，可直探雙黑洞併合" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "重力透鏡源於時空彎曲，所有電磁波段（從無線電到伽馬射線）皆遵循相同測地線偏折。",
                    "重力波為橫向四極振盪的時空漣漪，以光速傳播且與物質交互作用極弱，不會被塵埃遮擋；LIGO 靈敏度主要對應雙黑洞或雙中子星併合等高能緻密天體事件。"
                  ],
                  conceptBasis: "廣義相對論重力透鏡無色散特性與重力波傳播物理本質。",
                  optionAnalysis: {
                    A: "時空彎曲對所有電磁波段皆產生相同偏折角度，不具色散。",
                    B: "重力波是時空幾何橫波，並非電磁波，且極具穿透力。",
                    C: "行星公轉輻射之重力波極其微弱且頻率極低，遠低於 LIGO 偵測頻段。",
                    D: "正確，重力波以光速傳播、穿透塵埃，開啟雙黑洞併合直接觀測。"
                  }
                }
              }
            ]
          }
        ]
      },
      /* ==================================================================
         二下 (e2-2)：進階地質與地球物理 — 礦物岩石、構造與地震學
         ================================================================== */
      {
        semesterId: "e2-2",
        semesterLabel: "二下",
        bookTitle: "進階地質與地球物理：礦物岩石、構造與地震學",
        units: [
          /* ----------------------------------------------------------------
             Unit 4: e2-2-u1 (Ch4) 造岩礦物、火成／沉積／變質岩循環
             ---------------------------------------------------------------- */
          {
            id: "e2-2-u1",
            gradeId: "e2",
            gradeLabel: "高二",
            semesterId: "e2-2",
            semesterLabel: "二下",
            bookLabel: "進階地質",
            track: "地質",
            code: "Ch4",
            title: "造岩礦物、火成／沉積／變質岩循環",
            subtitle: "矽酸鹽結構、鮑氏反應系列、岩漿分異、變質相與地溫梯度",
            examTags: ["矽氧四面體結構", "鮑氏反應系列", "岩漿結晶分異", "變質相與地溫梯度"],
            summary:
              "從造岩矽酸鹽礦物的微觀晶體聚合切入，連結鮑氏反應系列與岩漿結晶分異如何演化出超基性至酸性火成岩，並透過 P-T 變質相圖與地溫梯度解析不同板塊環境下的岩石循環與部分熔融機制。",
            lessons: {
              basic: {
                focus: "認識矽氧四面體（SiO₄⁴⁻）聚合型態與造岩礦物解理特徵，並掌握三大岩類轉換循環。",
                keyPoints: [
                  {
                    heading: "矽氧四面體（SiO₄⁴⁻）聚合結構與造岩礦物",
                    content:
                      "地殼中超過九成造岩礦物屬於矽酸鹽類，其基本結構單元為 1 個矽離子與 4 個氧離子組成的「矽氧四面體」（SiO₄⁴⁻）。隨共用氧原子數增加，形成不同聚合結構並決定礦物物理性質：獨立島狀（橄欖石，無解理）、單鏈狀（輝石，兩組近 90° 解理）、雙鏈狀（角閃石，兩組 56°/124° 解理）、片狀（雲母，一組極完全底面解理）、三維架狀（長石與石英，石英因鍵結均勻無解理呈貝殼狀斷口）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>Si:O 比</mtext><mo>:</mo><mspace width="0.4em"/><mfrac><mn>1</mn><mn>4</mn></mfrac><mspace width="0.2em"/><mo>(</mo><mtext>島</mtext><mo>)</mo><mo>&#x2192;</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mspace width="0.2em"/><mo>(</mo><mtext>單鏈</mtext><mo>)</mo><mo>&#x2192;</mo><mfrac><mn>4</mn><mn>11</mn></mfrac><mspace width="0.2em"/><mo>(</mo><mtext>雙鏈</mtext><mo>)</mo><mo>&#x2192;</mo><mfrac><mn>2</mn><mn>5</mn></mfrac><mspace width="0.2em"/><mo>(</mo><mtext>片</mtext><mo>)</mo><mo>&#x2192;</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mspace width="0.2em"/><mo>(</mo><mtext>架</mtext><mo>)</mo></math>',
                    svgCaption: "矽酸鹽礦物五種聚合結構與 Si:O 比、解理特徵對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">矽氧四面體 (SiO₄⁴⁻) 聚合度遞增與造岩礦物</text>' +
                      '<rect x="18" y="46" width="82" height="190" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>' +
                      '<polygon points="59,74 42,102 76,102" fill="#6ee7b7" stroke="#047857" stroke-width="1.4"/>' +
                      '<rect x="108" y="46" width="82" height="190" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<polygon points="138,76 124,98 152,98" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>' +
                      '<polygon points="160,76 146,98 174,98" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/>' +
                      '<rect x="198" y="46" width="84" height="190" rx="7" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.2"/>' +
                      '<polygon points="228,72 216,92 240,92" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.2"/>' +
                      '<polygon points="252,72 240,92 264,92" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.2"/>' +
                      '<polygon points="228,112 216,92 240,92" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.2"/>' +
                      '<polygon points="252,112 240,92 264,92" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.2"/>' +
                      '<rect x="290" y="46" width="82" height="190" rx="7" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.2"/>' +
                      '<line x1="306" y1="78" x2="356" y2="78" stroke="#b45309" stroke-width="3"/>' +
                      '<line x1="306" y1="92" x2="356" y2="92" stroke="#d97706" stroke-width="3"/>' +
                      '<line x1="306" y1="106" x2="356" y2="106" stroke="#b45309" stroke-width="3"/>' +
                      '<rect x="380" y="46" width="82" height="190" rx="7" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>' +
                      '<rect x="404" y="72" width="34" height="34" fill="#fecaca" stroke="#dc2626" stroke-width="1.4"/>' +
                      '<line x1="404" y1="72" x2="438" y2="106" stroke="#dc2626" stroke-width="1.2"/>' +
                      '<line x1="438" y1="72" x2="404" y2="106" stroke="#dc2626" stroke-width="1.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="59" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">獨立島狀</text>' +
                      '<text x="59" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">橄欖石</text>' +
                      '<text x="59" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Si:O = 1:4</text>' +
                      '<text x="59" y="180" text-anchor="middle" font-size="9.5" fill="#475569">無明顯解理</text>' +
                      '<text x="59" y="202" text-anchor="middle" font-size="9.5" fill="#047857">抗風化最弱</text>' +
                      '<text x="149" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">單鏈狀</text>' +
                      '<text x="149" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">輝石</text>' +
                      '<text x="149" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Si:O = 1:3</text>' +
                      '<text x="149" y="180" text-anchor="middle" font-size="9.5" fill="#475569">2 組 ~90°</text>' +
                      '<text x="149" y="202" text-anchor="middle" font-size="9.5" fill="#1d4ed8">玄武岩常見</text>' +
                      '<text x="240" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">雙鏈狀</text>' +
                      '<text x="240" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">角閃石</text>' +
                      '<text x="240" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Si:O = 4:11</text>' +
                      '<text x="240" y="180" text-anchor="middle" font-size="9.5" fill="#475569">2 組 56°/124°</text>' +
                      '<text x="240" y="202" text-anchor="middle" font-size="9.5" fill="#6d28d9">安山岩常見</text>' +
                      '<text x="331" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">片狀</text>' +
                      '<text x="331" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">雲母</text>' +
                      '<text x="331" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Si:O = 2:5</text>' +
                      '<text x="331" y="180" text-anchor="middle" font-size="9.5" fill="#475569">1 組片狀解理</text>' +
                      '<text x="331" y="202" text-anchor="middle" font-size="9.5" fill="#b45309">易剝成薄片</text>' +
                      '<text x="421" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">三維架狀</text>' +
                      '<text x="421" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">長石・石英</text>' +
                      '<text x="421" y="158" text-anchor="middle" font-size="9.5" fill="#475569">Si:O = 1:2</text>' +
                      '<text x="421" y="180" text-anchor="middle" font-size="9.5" fill="#475569">石英無解理</text>' +
                      '<text x="421" y="202" text-anchor="middle" font-size="9.5" fill="#dc2626">抗風化最強</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "三大岩類成因與岩石循環",
                    content:
                      "地殼岩石依成因分為火成岩、沉積岩與變質岩，在板塊運動與表生作用驅動下不斷相互轉化。岩漿冷卻結晶形成火成岩（深成粗粒如花崗岩、噴出細粒如玄武岩）；地表岩石經風化、侵蝕、搬運、沉積與壓密膠結成岩作用形成沉積岩（具層理與化石）；既有岩石在固態下受高溫高壓或熱液作用發生再結晶與葉理構造，形成變質岩；若進一步升溫超過固相線則部分熔融重回岩漿。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>岩漿</mtext><mover><mo>&#x2192;</mo><mtext>冷卻結晶</mtext></mover><mtext>火成岩</mtext><mover><mo>&#x2192;</mo><mtext>風化成岩</mtext></mover><mtext>沉積岩</mtext><mover><mo>&#x2192;</mo><mtext>高溫高壓</mtext></mover><mtext>變質岩</mtext></math>',
                    svgCaption: "火成岩、沉積岩、變質岩與岩漿間的動態岩石循環路徑",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u1-arr1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#475569"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">地球內營力與外營力驅動之岩石循環</text>' +
                      '<rect x="192" y="44" width="96" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>' +
                      '<rect x="348" y="114" width="102" height="40" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="1.6"/>' +
                      '<rect x="190" y="196" width="100" height="38" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>' +
                      '<rect x="30" y="114" width="102" height="40" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/>' +
                      '<path d="M288 62 Q378 62 394 108" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#earth-e2-2-u1-arr1)"/>' +
                      '<path d="M394 154 Q382 214 296 214" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#earth-e2-2-u1-arr1)"/>' +
                      '<path d="M190 214 Q92 214 82 160" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#earth-e2-2-u1-arr1)"/>' +
                      '<path d="M82 114 Q92 62 186 62" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#earth-e2-2-u1-arr1)"/>' +
                      '<line x1="348" y1="134" x2="138" y2="134" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#earth-e2-2-u1-arr1)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">岩漿</text>' +
                      '<text x="399" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">火成岩</text>' +
                      '<text x="240" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">沉積岩</text>' +
                      '<text x="81" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">變質岩</text>' +
                      '<text x="366" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">冷卻結晶</text>' +
                      '<text x="372" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">風化・搬運・成岩</text>' +
                      '<text x="108" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">深埋高溫高壓</text>' +
                      '<text x="114" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">部分熔融</text>' +
                      '<text x="240" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">固態再結晶變質</text>' +
                      '<text x="240" y="156" text-anchor="middle" font-size="9.5" fill="#475569">三大岩皆可抬升風化重成沉積物</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "石英屬於三維架狀矽酸鹽（SiO₂），所有鍵結皆為強韌的 Si-O 共價鍵且無特定弱面，因此不具解理而呈現貝殼狀斷口，抗化學風化能力最強。"
              },
              standard: {
                focus: "精熟鮑氏反應系列與岩漿結晶分異機制，並能判讀變質相 P-T 圖與不同板塊環境之地溫梯度。",
                keyPoints: [
                  {
                    heading: "鮑氏反應系列與岩漿結晶分異",
                    content:
                      "玄武岩質岩漿在冷卻過程中，礦物並非同時結晶，而是遵循「鮑氏反應系列」由高溫（~1200°C）至低溫（~600°C）依序析出。左支為鐵鎂質「不連續系列」：橄欖石 → 輝石 → 角閃石 → 黑雲母；右支為斜長石「連續系列」：富鈣斜長石 → 富鈉斜長石；晚期低溫殘餘液相則依序析出鉀長石 → 白雲母 → 石英。若早期析出的高密度富鐵鎂礦物因重力沉降分離（結晶分異），殘餘岩漿將變得更富 SiO₂、K、Na，可由基性演化出中性甚至酸性火成岩。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>高溫低 </mtext><msub><mi>SiO</mi><mn>2</mn></msub><mspace width="0.3em"/><mo>(</mo><mtext>橄欖石・輝石</mtext><mo>)</mo><mo>&#x2192;</mo><mtext>低溫高 </mtext><msub><mi>SiO</mi><mn>2</mn></msub><mspace width="0.3em"/><mo>(</mo><mtext>鉀長石・石英</mtext><mo>)</mo></math>',
                    svgCaption: "鮑氏反應系列（不連續與連續分支）及對應火成岩組成演化",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u1-arr2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">鮑氏反應系列 (Bowen\'s Reaction Series)</text>' +
                      '<line x1="42" y1="54" x2="42" y2="226" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e2-2-u1-arr2)"/>' +
                      '<line x1="126" y1="68" x2="176" y2="164" stroke="#0f766e" stroke-width="2.2"/>' +
                      '<line x1="278" y1="68" x2="228" y2="164" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<line x1="202" y1="168" x2="202" y2="232" stroke="#b45309" stroke-width="2.2"/>' +
                      '<rect x="336" y="48" width="126" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="42" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">~1200°C</text>' +
                      '<text x="42" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">~600°C</text>' +
                      '<text x="122" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">不連續系列 (Fe/Mg)</text>' +
                      '<text x="118" y="76" text-anchor="end" font-size="10" fill="#0f172a">橄欖石</text>' +
                      '<text x="134" y="102" text-anchor="end" font-size="10" fill="#0f172a">輝石</text>' +
                      '<text x="148" y="128" text-anchor="end" font-size="10" fill="#0f172a">角閃石</text>' +
                      '<text x="164" y="154" text-anchor="end" font-size="10" fill="#0f172a">黑雲母</text>' +
                      '<text x="282" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">連續系列 (斜長石)</text>' +
                      '<text x="288" y="78" text-anchor="start" font-size="10" fill="#0f172a">富鈣 (Ca)</text>' +
                      '<text x="268" y="118" text-anchor="start" font-size="10" fill="#475569">↓ 離子置換</text>' +
                      '<text x="242" y="154" text-anchor="start" font-size="10" fill="#0f172a">富鈉 (Na)</text>' +
                      '<text x="202" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">鉀長石</text>' +
                      '<text x="202" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">白雲母</text>' +
                      '<text x="202" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">石英 (最後結晶)</text>' +
                      '<text x="399" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">對應火成岩型</text>' +
                      '<text x="346" y="94" font-size="10" font-weight="700" fill="#047857">超基性：橄欖岩</text>' +
                      '<text x="346" y="122" font-size="10" font-weight="700" fill="#1d4ed8">基性：玄武／輝長</text>' +
                      '<text x="346" y="156" font-size="10" font-weight="700" fill="#6d28d9">中性：安山／閃長</text>' +
                      '<text x="346" y="196" font-size="10" font-weight="700" fill="#dc2626">酸性：流紋／花崗</text>' +
                      '<text x="346" y="222" font-size="9.5" fill="#475569">SiO₂ 含量漸增</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "變質相（P-T 圖）與構造環境地溫梯度",
                    content:
                      "岩石在特定溫度（T）與壓力（P）區間內會達平衡並長出特徵礦物群，稱為「變質相」。大陸地殼平均地溫梯度約 25–30 °C/km。不同板塊環境的地溫梯度差異極大：隱沒帶冷海板塊快速深插，呈「高壓低溫」（~10 °C/km），形成特徵的藍片岩相與榴輝岩相；造山帶大陸碰撞為「中壓中溫」，依序經歷綠片岩相→角閃岩相→麻粒岩相；淺層岩漿侵入加熱圍岩為「低壓高溫」（>50 °C/km），形成角頁岩相（接觸變質）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>d</mi><mi>T</mi></mrow><mrow><mi>d</mi><mi>z</mi></mrow></mfrac><mo>&#x2248;</mo><mn>25</mn><mo>&#x2013;</mo><mn>30</mn><mspace width="0.2em"/><mo>&#xB0;</mo><mi mathvariant="normal">C/km</mi><mspace width="0.4em"/><mo>(</mo><mtext>正常地殼</mtext><mo>)</mo><mo>,</mo><mspace width="0.6em"/><mi>P</mi><mo>=</mo><mi>&#x3C1;</mi><mi>g</mi><mi>z</mi></math>',
                    svgCaption: "變質相 P-T 分布圖與三種構造環境地溫梯度路徑",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">變質相 P-T 溫壓圖與三類地溫梯度環境</text>' +
                      '<line x1="68" y1="54" x2="438" y2="54" stroke="#334155" stroke-width="1.8"/>' +
                      '<line x1="68" y1="54" x2="68" y2="232" stroke="#334155" stroke-width="1.8"/>' +
                      '<polygon points="68,54 176,54 146,120 68,142" fill="#e2e8f0" fill-opacity="0.7" stroke="#94a3b8" stroke-width="1"/>' +
                      '<polygon points="176,54 388,54 360,96 154,96" fill="#fee2e2" fill-opacity="0.75" stroke="#ef4444" stroke-width="1"/>' +
                      '<polygon points="68,142 158,120 206,226 68,226" fill="#dbeafe" fill-opacity="0.8" stroke="#2563eb" stroke-width="1"/>' +
                      '<polygon points="154,96 250,96 270,180 184,180" fill="#dcfce7" fill-opacity="0.8" stroke="#16a34a" stroke-width="1"/>' +
                      '<polygon points="250,96 360,96 376,196 270,180" fill="#fef3c7" fill-opacity="0.8" stroke="#d97706" stroke-width="1"/>' +
                      '<polygon points="360,96 436,96 436,226 376,196" fill="#fce7f3" fill-opacity="0.8" stroke="#db2777" stroke-width="1"/>' +
                      '<path d="M68 54 L132 222" fill="none" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="5,3"/>' +
                      '<path d="M68 54 L366 196" fill="none" stroke="#15803d" stroke-width="2.2" stroke-dasharray="5,3"/>' +
                      '<path d="M68 54 L350 74" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>' +
                      '<g class="svg-anno">' +
                      '<text x="254" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">溫度 T (°C) →（200 ~ 1000°C）</text>' +
                      '<text x="38" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 38 144)">深度 z / 壓力 P (GPa) ↓</text>' +
                      '<text x="114" y="92" text-anchor="middle" font-size="9.5" fill="#475569">沸石相</text>' +
                      '<text x="278" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">角頁岩相 (接觸變質)</text>' +
                      '<text x="128" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">藍片岩相</text>' +
                      '<text x="128" y="198" text-anchor="middle" font-size="9" fill="#1d4ed8">(隱沒帶高壓低溫)</text>' +
                      '<text x="212" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">綠片岩相</text>' +
                      '<text x="314" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">角閃岩相</text>' +
                      '<text x="406" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#be185d">麻粒岩相</text>' +
                      '<text x="290" y="218" text-anchor="middle" font-size="9.5" fill="#0f766e">虛線：藍=隱沒帶・綠=造山帶・紅=岩漿接觸</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "在鮑氏反應系列中，先結晶的高溫礦物（如橄欖石）在地表常溫常壓下最不穩定、最容易化學風化；最後結晶的低溫礦物（石英）在地表最穩定、最抗風化，這正是海灘砂粒多為石英的主因。"
              },
              advanced: {
                focus: "解析中洋脊減壓熔融與隱沒帶加濕熔融的相圖機制，並理解造山帶變質 P-T-t 順時針演化路徑。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 減壓熔融（中洋脊）與加濕熔融（隱沒帶）",
                    content:
                      "[超綱延伸] 地球上部地函（軟流圈）在正常地溫下處於固態橄欖岩，岩漿生成並非單靠加熱，主要仰賴兩種機制：(1) 減壓熔融：中洋脊與熱點處高溫地函對流上升，壓力驟降但溫度幾乎維持絕熱，使岩石路徑穿越「乾橄欖岩固相線」發生部分熔融，生成玄武岩質岩漿；(2) 加濕熔融：隱沒海洋板塊深處脫水釋放 H₂O，滲入上方地函楔大幅降低橄欖岩固相線溫度（可降數百度），誘發部分熔融形成島弧安山岩漿。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>T</mi><mtext>濕固相線</mtext></msub><mo>&lt;</mo><msub><mi>T</mi><mtext>地函楔</mtext></msub><mo>&lt;</mo><msub><mi>T</mi><mtext>乾固相線</mtext></msub></math>',
                    svgCaption: "乾／濕橄欖岩固相線與減壓熔融、加濕熔融路徑比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u1-arr3" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#dc2626"/></marker>' +
                      '<marker id="earth-e2-2-u1-arr4" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 地函部分熔融：減壓熔融 vs 加濕熔融</text>' +
                      '<line x1="66" y1="54" x2="318" y2="54" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="66" y1="54" x2="66" y2="232" stroke="#334155" stroke-width="1.6"/>' +
                      '<path d="M66 54 Q112 108 164 148 Q206 184 226 226" fill="none" stroke="#475569" stroke-width="1.8"/>' +
                      '<path d="M188 54 L288 226" fill="none" stroke="#dc2626" stroke-width="2"/>' +
                      '<path d="M184 54 Q146 116 144 164 Q144 198 156 226" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>' +
                      '<line x1="220" y1="196" x2="210" y2="96" stroke="#dc2626" stroke-width="2.4" marker-end="url(#earth-e2-2-u1-arr3)"/>' +
                      '<line x1="230" y1="138" x2="152" y2="138" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e2-2-u1-arr4)"/>' +
                      '<rect x="330" y="50" width="132" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="192" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">溫度 T (°C) →</text>' +
                      '<text x="38" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 38 144)">深度 z (km) ↓</text>' +
                      '<text x="274" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">乾固相線</text>' +
                      '<text x="116" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">濕固相線</text>' +
                      '<text x="202" y="218" text-anchor="middle" font-size="9.5" fill="#475569">地溫線</text>' +
                      '<text x="396" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">兩大熔融機制</text>' +
                      '<text x="340" y="96" font-size="10" font-weight="700" fill="#dc2626">1. 減壓熔融 (紅箭)</text>' +
                      '<text x="344" y="114" font-size="9.5" fill="#475569">中洋脊／熱點上升</text>' +
                      '<text x="344" y="130" font-size="9.5" fill="#475569">減壓跨過乾固相線</text>' +
                      '<text x="340" y="160" font-size="10" font-weight="700" fill="#1d4ed8">2. 加濕熔融 (藍箭)</text>' +
                      '<text x="344" y="178" font-size="9.5" fill="#475569">隱沒板塊脫水</text>' +
                      '<text x="344" y="194" font-size="9.5" fill="#475569">固相線左移致熔融</text>' +
                      '<text x="344" y="220" font-size="9.5" fill="#0f766e">形成島弧安山岩漿</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 造山帶變質 P-T-t 順時針演化路徑",
                    content:
                      "[超綱延伸] 大陸碰撞造山帶（如台灣中央山脈與喜馬拉雅山）中的岩石會留下完整的溫壓時間軌跡（P-T-t path）：初期因板塊逆衝推覆快速深埋，壓力 P 急增而熱傳導較慢，使岩石先達最高壓力（Pmax）；隨後放射性衰變生熱與深部熱傳導使溫度繼續上升，岩石開始抬升剝蝕減壓時才達到最高溫度（Tmax），整體在 P-T 圖（P 軸向上時）呈順時針環路。台灣東側太魯閣大理岩與大南澳片岩即記錄了劇烈碰撞與快速剝蝕歷程。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>t</mi><msub><mi>P</mi><mtext>max</mtext></msub></msub><mo>&lt;</mo><msub><mi>t</mi><msub><mi>T</mi><mtext>max</mtext></msub></msub><mspace width="0.6em"/><mo>&#x21D2;</mo><mspace width="0.6em"/><mtext>順時針 </mtext><mi>P</mi><mtext>-</mtext><mi>T</mi><mtext>-</mtext><mi>t</mi><mtext> 路徑</mtext></math>',
                    svgCaption: "大陸碰撞造山帶岩石深埋、升溫與快速抬升剝蝕之順時針 P-T-t 路徑",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u1-arr5" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#7c3aed"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 造山帶順時針變質 P-T-t 路徑</text>' +
                      '<line x1="66" y1="220" x2="310" y2="220" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="66" y1="220" x2="66" y2="54" stroke="#334155" stroke-width="1.6"/>' +
                      '<path d="M84 206 C92 140 132 76 184 78 C240 80 270 116 264 152 C258 188 184 206 108 212" fill="none" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#earth-e2-2-u1-arr5)"/>' +
                      '<circle cx="178" cy="78" r="4.5" fill="#2563eb"/>' +
                      '<circle cx="264" cy="144" r="4.5" fill="#dc2626"/>' +
                      '<rect x="324" y="50" width="138" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="188" y="242" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">溫度 T (°C) →</text>' +
                      '<text x="38" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 38 138)">壓力 P (向上增) ↑</text>' +
                      '<text x="178" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">① Pmax (最深埋)</text>' +
                      '<text x="272" y="136" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">② Tmax</text>' +
                      '<text x="108" y="136" text-anchor="middle" font-size="9.5" fill="#6d28d9">逆衝深埋</text>' +
                      '<text x="206" y="196" text-anchor="middle" font-size="9.5" fill="#0f766e">抬升剝蝕降溫</text>' +
                      '<text x="393" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">物理意義</text>' +
                      '<text x="334" y="96" font-size="10" fill="#334155">• 逆衝堆疊速度快</text>' +
                      '<text x="338" y="114" font-size="9.5" fill="#475569">壓力先達極大值</text>' +
                      '<text x="334" y="140" font-size="10" fill="#334155">• 岩石導熱較慢</text>' +
                      '<text x="338" y="158" font-size="9.5" fill="#475569">Tmax 滯後於 Pmax</text>' +
                      '<text x="334" y="186" font-size="10" font-weight="700" fill="#0f766e">• 台灣中央山脈</text>' +
                      '<text x="338" y="204" font-size="9.5" fill="#475569">快速抬升保留高壓</text>' +
                      '<text x="338" y="220" font-size="9.5" fill="#475569">片岩與大理岩礦物</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "接觸變質（岩漿侵入）常呈現「逆時針」P-T-t 路徑（先急劇升溫至 Tmax，後冷卻），與碰撞造山帶的「順時針」路徑截然不同。"
              }
            },
            confusions: [
              {
                title: "鮑氏不連續系列 vs 連續系列",
                compareTable: {
                  headers: ["比較項目", "不連續系列（鐵鎂質）", "連續系列（斜長石）"],
                  rows: [
                    ["礦物演變", "橄欖石→輝石→角閃石→黑雲母", "富鈣斜長石 → 富鈉斜長石"],
                    ["晶體結構變化", "矽氧聚合度跳躍改變（島→單鏈→雙鏈→片）", "維持相同三維架狀結構，僅 Ca²⁺/Na⁺ 連續置換"],
                    ["SiO₂ 比例", "隨降溫遞增", "隨降溫遞增（NaAlSi₃O₈ 比 CaAl₂Si₂O₈ 含矽高）"]
                  ]
                },
                trapAlert: "早期結晶礦物（橄欖石、富鈣斜長石）並不會在熔融時「先」熔化，反而熔點最高、最後才熔化；部分熔融最先熔化的是低溫的石英與鉀長石。"
              },
              {
                title: "藍片岩相（隱沒帶）vs 綠片岩相（造山帶）vs 角頁岩相（接觸變質）",
                compareTable: {
                  headers: ["變質相", "溫壓特徵", "代表構造環境"],
                  rows: [
                    ["藍片岩相", "高壓低溫（低地溫梯度）", "隱沒帶海溝深處"],
                    ["綠片岩～麻粒岩相", "中壓中～高溫（正常地溫梯度）", "大陸碰撞區域變質帶"],
                    ["角頁岩相", "低壓高溫（極高地溫梯度）", "淺層岩漿侵入接觸帶（無葉理）"]
                  ]
                },
                trapAlert: "接觸變質以高溫熱力為主、缺乏定向剪應力，因此形成的角頁岩通常「不具葉理」。"
              }
            ],
            questions: [
              {
                id: "earth-e2-2-u1-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "礦物晶體結構",
                stem: "白雲母與黑雲母皆具有極為明顯的一組底面解理，極易被剝成彈性薄片。這項物理性質最主要源於其矽氧四面體呈現何種聚合結構？",
                options: [
                  { label: "A", text: "片狀（層狀）矽酸鹽結構，層間鍵結較弱" },
                  { label: "B", text: "獨立島狀結構，各四面體完全不共用氧" },
                  { label: "C", text: "單鏈狀結構，沿兩組近 90° 方向破裂" },
                  { label: "D", text: "三維架狀結構，所有方向鍵結強度均等" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "雲母類礦物的矽氧四面體在二維平面上共用三個氧原子，形成強韌的片狀層。",
                    "層與層之間靠較弱的鉀離子鍵結，因此受力時沿單一平面產生極完全的片狀解理。"
                  ],
                  conceptBasis: "矽酸鹽聚合結構決定礦物解理組數與夾角。",
                  optionAnalysis: {
                    A: "正確，片狀聚合且層間鍵弱導致單組極完全解理。",
                    B: "獨立島狀對應橄欖石，無明顯解理。",
                    C: "單鏈狀對應輝石，具兩組近 90° 解理。",
                    D: "三維架狀對應石英（無解理）與長石（兩組近 90° 解理）。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "鮑氏反應系列基礎",
                stem: "在鮑氏反應系列中，當一團高溫玄武岩質岩漿開始緩慢冷卻時，鐵鎂質不連續系列中最早結晶與最晚結晶的礦物分別為何？",
                options: [
                  { label: "A", text: "最早黑雲母、最晚橄欖石" },
                  { label: "B", text: "最早橄欖石、最晚黑雲母" },
                  { label: "C", text: "最早石英、最晚輝石" },
                  { label: "D", text: "最早角閃石、最晚石英" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "鮑氏反應系列不連續分支依降溫順序為：橄欖石 → 輝石 → 角閃石 → 黑雲母。",
                    "因此最早結晶為橄欖石，該分支最晚結晶為黑雲母。"
                  ],
                  conceptBasis: "鮑氏反應系列不連續系列結晶順序。",
                  optionAnalysis: {
                    A: "順序完全顛倒。",
                    B: "正確，由高溫橄欖石依序反應至黑雲母。",
                    C: "石英是整個系列最晚結晶的非鐵鎂礦物，非最早。",
                    D: "角閃石在輝石之後才結晶，非最早。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "岩漿結晶分異",
                stem: "假設地底岩漿庫原本為基性（玄武岩質）岩漿。若冷卻過程中早期析出的橄欖石、輝石與富鈣斜長石因重力沉降堆積於岩漿庫底部而與液相分離，剩餘的殘餘岩漿成分將發生何種變化？",
                options: [
                  { label: "A", text: "SiO₂ 含量降低，鐵鎂比例升高，演化為超基性岩漿" },
                  { label: "B", text: "成分完全不變，仍維持原本的基性玄武岩質" },
                  { label: "C", text: "SiO₂、K、Na 比例相對升高，可能演化為中性安山岩質甚至酸性流紋岩質岩漿" },
                  { label: "D", text: "岩漿溫度會因礦物沉降而急劇升高至 2000°C" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "早期析出的橄欖石、輝石與富鈣斜長石富含 Fe、Mg、Ca 且 SiO₂ 比例較低。",
                    "當這些礦物沉降移出系統後，剩餘液相中未被消耗的 SiO₂、Na、K 相對富集，岩漿逐漸朝中性（安山岩質）與酸性（花崗／流紋岩質）演化。"
                  ],
                  conceptBasis: "結晶分異作用使殘餘岩漿向富矽、富鹼方向演化。",
                  optionAnalysis: {
                    A: "底部堆積的礦物層才是超基性，剩餘液相應更富 SiO₂。",
                    B: "早結晶礦物與母岩漿成分不同，移出後殘餘液相必改變。",
                    C: "正確，移出低矽鐵鎂礦物使殘餘岩漿更富 SiO₂ 與鹼金屬。",
                    D: "結晶分異發生於岩漿冷卻過程，不會使溫度升高至 2000°C。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "變質相判讀",
                stem: "地質學家在某一古老板塊縫合帶採集到富含藍閃石的「藍片岩」，其變質溫壓紀錄顯示形成於約 30 km 深度（高壓）但溫度僅約 350°C（低溫）。此岩石最可能形成於哪種構造環境？",
                options: [
                  { label: "A", text: "淺層花崗岩漿侵入石灰岩的接觸變質帶" },
                  { label: "B", text: "中洋脊張裂軸部的熱液噴口" },
                  { label: "C", text: "穩定克拉通內部的深層地殼" },
                  { label: "D", text: "冷海洋板塊快速下插的隱沒帶" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "計算該岩石形成環境的地溫梯度：350°C ÷ 30 km ≈ 11.7°C/km，遠低於正常地殼的 25–30°C/km。",
                    "高壓低溫（藍片岩相）是冷而緻密的海洋岩石圈快速隱沒至深處、來不及被周圍地函加熱的特徵環境。"
                  ],
                  conceptBasis: "藍片岩相代表隱沒帶特有的高壓低溫變質環境。",
                  optionAnalysis: {
                    A: "岩漿接觸變質為低壓高溫（角頁岩相）。",
                    B: "中洋脊淺部熱液變質屬低壓高地溫梯度環境。",
                    C: "穩定大陸地殼依正常地溫梯度，30 km 深處溫度可達 750–900°C。",
                    D: "正確，隱沒帶快速深插造就高壓低溫之藍片岩相。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "礦物抗風化能力",
                stem: "在海灘砂礫與成熟石英砂岩中，石英顆粒的比例往往遠高於橄欖石與斜長石。結合鮑氏反應系列與礦物結構，最合理的解釋為何？",
                options: [
                  { label: "A", text: "石英在鮑氏系列最後結晶（低溫），最接近地表常溫條件且三維 Si-O 鍵結堅固，抗化學風化最強" },
                  { label: "B", text: "地殼中只有石英一種造岩礦物，不含長石與橄欖石" },
                  { label: "C", text: "橄欖石密度太低，全部漂浮在大氣中無法沉積" },
                  { label: "D", text: "石英遇水會發生水解反應膨脹成兩倍體積" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "高溫結晶礦物（橄欖石、富鈣斜長石）形成環境與地表常溫常壓差異最大，最易水解與氧化。",
                    "石英為三維架狀 SiO₂，結晶溫度最低且無解理，地表物理與化學穩定度皆居造岩礦物之冠，經長途搬運淘選後高度富集。"
                  ],
                  conceptBasis: "高迪奇風化穩定度序列與鮑氏反應系列完全逆序對應。",
                  optionAnalysis: {
                    A: "正確，低溫形成與強韌架狀鍵結使石英最抗風化。",
                    B: "地殼含量最高的造岩礦物其實是長石（逾 50%），非只有石英。",
                    C: "橄欖石密度約 3.3 g/cm³，反而高於石英（2.65 g/cm³）。",
                    D: "石英幾乎不溶於水且不發生水解；易水解成黏土礦物的是長石。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "地溫梯度計算",
                stem: "某大陸造山帶的地表年均溫為 20°C，平均地溫梯度為 28°C/km。若泥岩轉變為綠片岩相片岩需達 300°C，則該轉變深度最接近地表下幾公里？",
                options: [
                  { label: "A", text: "5 km" },
                  { label: "B", text: "10 km" },
                  { label: "C", text: "20 km" },
                  { label: "D", text: "35 km" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "所需升溫量 ΔT = 300°C − 20°C = 280°C。",
                    "深度 z = ΔT ÷ 地溫梯度 = 280 ÷ 28 = 10 km。"
                  ],
                  conceptBasis: "T(z) = T₀ + (dT/dz) · z。",
                  optionAnalysis: {
                    A: "5 km 處溫度僅 20 + 28 × 5 = 160°C。",
                    B: "正確，(300 − 20) ÷ 28 = 10 km。",
                    C: "20 km 處溫度達 580°C，已進入角閃岩相。",
                    D: "35 km 處溫度約 1000°C，遠超綠片岩相範圍。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "岩漿生成機制 [超綱延伸]",
                stem: "[超綱延伸] 比較「中洋脊」與「島弧隱沒帶」兩大岩漿生成環境的主要部分熔融物理機制，下列配對何者正確？",
                options: [
                  { label: "A", text: "中洋脊：加濕熔融；隱沒帶：減壓熔融" },
                  { label: "B", text: "中洋脊：摩擦生熱熔融；隱沒帶：減壓熔融" },
                  { label: "C", text: "中洋脊：減壓熔融；隱沒帶：板塊脫水造成地函楔加濕熔融" },
                  { label: "D", text: "兩者皆完全依靠地核傳導額外熱量使固體岩石直接升溫熔融" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "中洋脊處軟流圈地函物質絕熱上升，壓力降低使岩石跨過乾橄欖岩固相線，屬於「減壓熔融」。",
                    "隱沒帶處含水海洋地殼深插高壓脫水，水分子進入上方地函楔大幅壓低橄欖岩固相線溫度，屬於「加濕熔融」。"
                  ],
                  conceptBasis: "中洋脊減壓熔融 vs 隱沒帶加濕熔融相圖機制。",
                  optionAnalysis: {
                    A: "兩大板塊環境的熔融機制配對完全顛倒。",
                    B: "中洋脊非靠摩擦生熱，隱沒帶主導機制為加濕而非減壓。",
                    C: "正確，中洋脊為減壓熔融，隱沒帶為脫水加濕熔融。",
                    D: "地函主要透過減壓或降熔點（加水）產生部分熔融，非單純局部地核加熱。"
                  }
                }
              },
              {
                id: "earth-e2-2-u1-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "變質 P-T-t 路徑 [超綱延伸]",
                stem: "[超綱延伸] 在大陸碰撞造山帶（如台灣中央山脈）的變質岩紀錄中，岩石經歷逆衝深埋與後續抬升剝蝕時，在 P-T 圖（縱軸壓力向上遞增、橫軸溫度向右遞增）常呈現「順時針」演化路徑。此順時針特徵的關鍵物理原因為何？",
                options: [
                  { label: "A", text: "岩石熱傳導速率遠快於板塊構造推覆速率，故溫度先達極大值" },
                  { label: "B", text: "逆衝深埋過程中壓力維持固定不變，僅溫度先升後降" },
                  { label: "C", text: "抬升剝蝕過程中壓力會持續大幅上升" },
                  { label: "D", text: "構造深埋增壓遠快於岩石熱傳導升溫，導致岩石先達最高壓力 Pmax，隨後於抬升減壓初期才達最高溫度 Tmax" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "大陸碰撞逆衝推覆使地殼在數百萬年內快速加厚，壓力立即隨上覆岩層厚度增加而達 Pmax。",
                    "但岩石導熱係數低，熱平衡時間尺度遠長於構造增壓，因此岩石開始抬升減壓時仍持續吸熱，使 Tmax 明顯滯後於 Pmax，形成順時針 P-T-t 環路。"
                  ],
                  conceptBasis: "造山帶構造應變速率與熱傳導速率差異造就順時針 P-T-t 路徑。",
                  optionAnalysis: {
                    A: "岩石熱傳導極慢，應是壓力先達極大值，敘述相反。",
                    B: "深埋過程壓力必然隨深度大幅增加。",
                    C: "抬升剝蝕移除上覆岩層，壓力必然下降而非上升。",
                    D: "正確，增壓快於導熱使 Pmax 早於 Tmax，構成順時針路徑。"
                  }
                }
              }
            ]
          },
          /* ----------------------------------------------------------------
             Unit 5: e2-2-u2 (Ch5) 構造地質、褶皺斷層與地質圖判讀
             ---------------------------------------------------------------- */
          {
            id: "e2-2-u2",
            gradeId: "e2",
            gradeLabel: "高二",
            semesterId: "e2-2",
            semesterLabel: "二下",
            bookLabel: "進階地質",
            track: "地質",
            code: "Ch5",
            title: "構造地質、褶皺斷層與地質圖判讀",
            subtitle: "走向與傾角、V 字法則、正逆平移斷層主應力、莫爾圓與地殼均衡",
            examTags: ["走向與傾角", "地質圖 V 字法則", "安德森斷層應力", "莫爾圓與地殼均衡"],
            summary:
              "建立三維地質構造的空間幾何描述（走向、傾角與右手定則），掌握褶皺與三大斷層的應力機制及地質圖 V 字法則判讀，並延伸至莫爾-庫侖破裂準則（孔隙水壓效應）與艾里／普拉特地殼均衡定量分析。",
            lessons: {
              basic: {
                focus: "掌握岩層位態（走向、傾角、傾向）的定義，並區分背斜／向斜與正／逆／平移斷層。",
                keyPoints: [
                  {
                    heading: "岩層位態：走向（Strike）、傾角（Dip）與傾向",
                    content:
                      "野外量測傾斜岩層或斷層面空間方位的三個基本要素為：走向（岩層面與水平面交線的延伸方位，例如 N30°E）、傾向（沿岩層面最大下坡方向的水平投影，必與走向垂直）、傾角（岩層面與水平面之間的最大夾角，0° 為水平層、90° 為垂直層）。依「右手定則」記錄時，右手四指指向走向方向，大拇指所指右側即為傾向。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>傾向方位</mtext><mo>=</mo><mtext>走向方位</mtext><mo>+</mo><mn>90</mn><mo>&#xB0;</mo><mspace width="0.4em"/><mo>(</mo><mtext>右手定則</mtext><mo>)</mo><mo>,</mo><mspace width="0.6em"/><mn>0</mn><mo>&#xB0;</mo><mo>&#x2264;</mo><mi>&#x3B8;</mi><mo>&#x2264;</mo><mn>90</mn><mo>&#xB0;</mo></math>',
                    svgCaption: "傾斜岩層與水平面交線（走向）、傾向與傾角 θ 三維幾何",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u2-arr1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#dc2626"/></marker>' +
                      '<marker id="earth-e2-2-u2-arr2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">岩層位態三要素：走向 (Strike)・傾向・傾角 (Dip)</text>' +
                      '<polygon points="44,120 220,76 312,124 136,168" fill="#dbeafe" fill-opacity="0.55" stroke="#3b82f6" stroke-width="1.4"/>' +
                      '<polygon points="94,108 214,78 278,194 158,224" fill="#fde68a" fill-opacity="0.85" stroke="#b45309" stroke-width="1.8"/>' +
                      '<line x1="94" y1="108" x2="214" y2="78" stroke="#dc2626" stroke-width="2.6" marker-end="url(#earth-e2-2-u2-arr1)"/>' +
                      '<line x1="154" y1="93" x2="216" y2="125" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e2-2-u2-arr2)"/>' +
                      '<line x1="154" y1="93" x2="206" y2="188" stroke="#0f766e" stroke-width="2"/>' +
                      '<path d="M190 112 A42 42 0 0 1 182 146" fill="none" stroke="#0f766e" stroke-width="1.8"/>' +
                      '<rect x="330" y="50" width="132" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="148" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">走向 Strike</text>' +
                      '<text x="252" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">傾向 (⊥走向)</text>' +
                      '<text x="200" y="144" text-anchor="start" font-size="11" font-weight="700" fill="#0f766e">傾角 θ</text>' +
                      '<text x="72" y="156" text-anchor="middle" font-size="10" fill="#1d4ed8">水平面</text>' +
                      '<text x="220" y="218" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">傾斜岩層面</text>' +
                      '<text x="396" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">地質圖符號</text>' +
                      '<line x1="364" y1="102" x2="428" y2="86" stroke="#0f172a" stroke-width="2.2"/>' +
                      '<line x1="396" y1="94" x2="402" y2="112" stroke="#0f172a" stroke-width="2.2"/>' +
                      '<text x="416" y="116" font-size="10.5" font-weight="700" fill="#dc2626">35°</text>' +
                      '<text x="340" y="146" font-size="10" fill="#334155">• 長線：走向方向</text>' +
                      '<text x="340" y="166" font-size="10" fill="#334155">• 短線：傾向方向</text>' +
                      '<text x="340" y="186" font-size="10" fill="#334155">• 數字：傾角大小</text>' +
                      '<text x="340" y="212" font-size="9.5" fill="#0f766e">例：N30°E, 35°SE</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "褶皺（背斜與向斜）與三大斷層類型",
                    content:
                      "岩層在高溫深部受水平擠壓發生韌性彎曲形成褶皺：向上拱起且核心出露「較老岩層」、兩翼向背傾斜者為背斜（常儲油氣）；向下凹陷且核心出露「較新岩層」、兩翼相向傾斜者為向斜。淺層脆性岩層破裂並沿斷層面位移則成斷層：張裂環境使上盤相對下降為正斷層；擠壓環境使上盤相對上升為逆斷層；水平剪力使兩盤沿走向錯動為平移斷層（分左移與右移）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>背斜</mtext><mo>:</mo><mtext>核老翼新</mtext><mo>,</mo><mspace width="0.8em"/><mtext>向斜</mtext><mo>:</mo><mtext>核新翼老</mtext><mo>,</mo><mspace width="0.8em"/><mtext>逆斷層</mtext><mo>:</mo><mtext>上盤上升</mtext></math>',
                    svgCaption: "背斜與向斜侵蝕面岩層年代分布及正、逆斷層上下盤運動",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">褶皺岩層年代對稱性與正／逆斷層上下盤判定</text>' +
                      '<rect x="18" y="44" width="218" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<path d="M32 164 Q80 96 126 164 Q174 230 222 164" fill="none" stroke="#b45309" stroke-width="8" stroke-opacity="0.7"/>' +
                      '<path d="M32 142 Q80 74 126 142 Q174 208 222 142" fill="none" stroke="#2563eb" stroke-width="8" stroke-opacity="0.7"/>' +
                      '<line x1="28" y1="138" x2="226" y2="138" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/>' +
                      '<rect x="248" y="44" width="214" height="92" rx="8" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.2"/>' +
                      '<polygon points="264,86 340,86 356,124 264,124" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/>' +
                      '<polygon points="350,98 446,98 446,124 360,124" fill="#fcd34d" stroke="#b45309" stroke-width="1.2"/>' +
                      '<line x1="336" y1="74" x2="364" y2="130" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<rect x="248" y="146" width="214" height="92" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>' +
                      '<polygon points="264,196 342,196 356,226 264,226" fill="#fecaca" stroke="#b91c1c" stroke-width="1.2"/>' +
                      '<polygon points="348,180 446,180 446,226 360,226" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.2"/>' +
                      '<line x1="336" y1="172" x2="364" y2="232" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="127" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">侵蝕面上的褶皺年代</text>' +
                      '<text x="80" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">背斜(核老)</text>' +
                      '<text x="174" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">向斜(核新)</text>' +
                      '<text x="127" y="222" text-anchor="middle" font-size="9.5" fill="#475569">虛線為地表侵蝕面（地質圖平面）</text>' +
                      '<text x="355" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">正斷層（張力：上盤相對下降 ↓）</text>' +
                      '<text x="296" y="110" text-anchor="middle" font-size="9.5" fill="#78350f">下盤</text>' +
                      '<text x="404" y="115" text-anchor="middle" font-size="9.5" fill="#78350f">上盤 ↓</text>' +
                      '<text x="355" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">逆斷層（壓力：上盤相對上升 ↑）</text>' +
                      '<text x="296" y="216" text-anchor="middle" font-size="9.5" fill="#7f1d1d">下盤</text>' +
                      '<text x="404" y="206" text-anchor="middle" font-size="9.5" fill="#7f1d1d">上盤 ↑</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "判斷斷層上下盤只看幾何位置：位於傾斜斷層面「上方」的岩塊永遠是上盤，位於「下方」的永遠是下盤，與誰移動無關。"
              },
              standard: {
                focus: "熟練運用地質圖「V 字法則」判讀岩層傾向與傾角，並掌握安德森斷層主應力軸模型。",
                keyPoints: [
                  {
                    heading: "地質圖「V 字法則」（Rule of Vs）判讀技巧",
                    content:
                      "當岩層界線橫越河谷地形時，在平面地質圖上常呈現 V 字形彎曲，其尖端指向與岩層傾角密切相關：(1) 水平岩層：界線完全平行等高線，V 尖端指向上游；(2) 垂直岩層：橫切河谷呈直線不受地形影響；(3) 向上游傾斜岩層：V 尖端指向上游（但比等高線鈍）；(4) 向下游傾斜岩層：若岩層傾角「大於」河谷坡度，V 尖端指向「下游」；若傾角「小於」河谷坡度，V 尖端仍指向上游（比等高線更尖）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3B8;</mi><mtext>層</mtext></msub><mo>&gt;</mo><msub><mi>&#x3B8;</mi><mtext>谷</mtext></msub><mspace width="0.4em"/><mo>(</mo><mtext>下游傾</mtext><mo>)</mo><mo>&#x21D2;</mo><mtext>V 指下游</mtext><mo>,</mo><mspace width="0.6em"/><msub><mi>&#x3B8;</mi><mtext>層</mtext></msub><mo>=</mo><mn>90</mn><mo>&#xB0;</mo><mo>&#x21D2;</mo><mtext>直線</mtext></math>',
                    svgCaption: "地質圖 V 字法則四種典型出露型態（俯視平面圖）",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">地質圖 V 字法則（水流皆由上向下流 ↓）</text>' +
                      '<rect x="18" y="44" width="104" height="192" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="70" y1="74" x2="70" y2="196" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<polyline points="30,136 70,96 110,136" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
                      '<polyline points="30,156 70,116 110,156" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<rect x="132" y="44" width="104" height="192" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="184" y1="74" x2="184" y2="196" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<polyline points="144,136 184,96 224,136" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
                      '<line x1="142" y1="146" x2="226" y2="146" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<rect x="246" y="44" width="104" height="192" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="298" y1="74" x2="298" y2="196" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<polyline points="258,136 298,96 338,136" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
                      '<polyline points="258,154 298,134 338,154" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<rect x="360" y="44" width="102" height="192" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="411" y1="74" x2="411" y2="196" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4,2"/>' +
                      '<polyline points="371,136 411,96 451,136" fill="none" stroke="#94a3b8" stroke-width="1.2"/>' +
                      '<polyline points="371,134 411,168 451,134" fill="none" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<g class="svg-anno">' +
                      '<text x="70" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">1. 水平層</text>' +
                      '<text x="70" y="212" text-anchor="middle" font-size="9.5" fill="#dc2626">平行等高線</text>' +
                      '<text x="70" y="228" text-anchor="middle" font-size="9.5" fill="#475569">V 指上游</text>' +
                      '<text x="184" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">2. 垂直層</text>' +
                      '<text x="184" y="212" text-anchor="middle" font-size="9.5" fill="#dc2626">橫切呈直線</text>' +
                      '<text x="184" y="228" text-anchor="middle" font-size="9.5" fill="#475569">不受地形影響</text>' +
                      '<text x="298" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">3. 上游傾斜</text>' +
                      '<text x="298" y="212" text-anchor="middle" font-size="9.5" fill="#dc2626">V 指上游</text>' +
                      '<text x="298" y="228" text-anchor="middle" font-size="9.5" fill="#475569">比等高線鈍</text>' +
                      '<text x="411" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">4. 下游傾斜</text>' +
                      '<text x="411" y="212" text-anchor="middle" font-size="9.5" fill="#dc2626">V 指下游</text>' +
                      '<text x="411" y="228" text-anchor="middle" font-size="9.5" fill="#475569">(θ層 &gt; θ谷)</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "安德森斷層力學模型（主應力軸 σ₁, σ₂, σ₃）",
                    content:
                      "地殼岩石承受三個互相垂直的主壓應力：最大主應力 σ₁、中間主應力 σ₂、最小主應力 σ₃（σ₁ > σ₂ > σ₃）。由於地表為自由面無剪應力，必有一個主應力軸垂直於地表。安德森（Anderson）據此分類：(1) 正斷層：σ₁ 垂直（重力主導，水平張裂），典型斷層傾角約 60°；(2) 逆斷層：σ₃ 垂直（水平強烈擠壓），典型斷層傾角約 30°；(3) 平移斷層：σ₂ 垂直（水平最大擠壓與最小擠壓並存），斷層面近乎垂直（~90°）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3C3;</mi><mn>1</mn></msub><mo>&gt;</mo><msub><mi>&#x3C3;</mi><mn>2</mn></msub><mo>&gt;</mo><msub><mi>&#x3C3;</mi><mn>3</mn></msub><mspace width="0.6em"/><mo>(</mo><mtext>正：</mtext><msub><mi>&#x3C3;</mi><mn>1</mn></msub><mtext> 垂直，逆：</mtext><msub><mi>&#x3C3;</mi><mn>3</mn></msub><mtext> 垂直，平：</mtext><msub><mi>&#x3C3;</mi><mn>2</mn></msub><mtext> 垂直</mtext><mo>)</mo></math>',
                    svgCaption: "安德森三類斷層的主應力軸方向與典型斷層傾角",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">安德森斷層力學模型：主應力軸 (σ₁ &gt; σ₂ &gt; σ₃)</text>' +
                      '<rect x="18" y="44" width="140" height="194" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>' +
                      '<rect x="46" y="102" width="84" height="54" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>' +
                      '<line x1="74" y1="102" x2="102" y2="156" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<line x1="88" y1="74" x2="88" y2="98" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<rect x="170" y="44" width="140" height="194" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>' +
                      '<rect x="198" y="102" width="84" height="54" fill="#fecaca" stroke="#b91c1c" stroke-width="1.4"/>' +
                      '<line x1="198" y1="142" x2="282" y2="114" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<line x1="176" y1="129" x2="194" y2="129" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<line x1="304" y1="129" x2="286" y2="129" stroke="#dc2626" stroke-width="2.4"/>' +
                      '<rect x="322" y="44" width="140" height="194" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>' +
                      '<rect x="350" y="102" width="84" height="54" fill="#bbf7d0" stroke="#15803d" stroke-width="1.4"/>' +
                      '<line x1="392" y1="102" x2="392" y2="156" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<line x1="358" y1="90" x2="426" y2="168" stroke="#b45309" stroke-width="1.8" stroke-dasharray="4,3"/>' +
                      '<g class="svg-anno">' +
                      '<text x="88" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">正斷層 (張裂)</text>' +
                      '<text x="112" y="88" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">σ₁ 垂直</text>' +
                      '<text x="88" y="182" text-anchor="middle" font-size="10" fill="#334155">σ₃ 水平張開</text>' +
                      '<text x="88" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">傾角 ≈ 60°</text>' +
                      '<text x="88" y="222" text-anchor="middle" font-size="9.5" fill="#475569">中洋脊・東非裂谷</text>' +
                      '<text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">逆斷層 (擠壓)</text>' +
                      '<text x="240" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">σ₁ 水平擠壓</text>' +
                      '<text x="240" y="182" text-anchor="middle" font-size="10" fill="#334155">σ₃ 垂直抬升</text>' +
                      '<text x="240" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">傾角 ≈ 30°</text>' +
                      '<text x="240" y="222" text-anchor="middle" font-size="9.5" fill="#475569">台灣車籠埔斷層</text>' +
                      '<text x="392" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">平移斷層 (剪力)</text>' +
                      '<text x="392" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">σ₂ 垂直</text>' +
                      '<text x="392" y="182" text-anchor="middle" font-size="10" fill="#334155">σ₁, σ₃ 皆水平</text>' +
                      '<text x="392" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">傾角 ≈ 90°</text>' +
                      '<text x="392" y="222" text-anchor="middle" font-size="9.5" fill="#475569">聖安德里斯斷層</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "台灣 1999 年 921 集集大地震的車籠埔斷層即為典型的低角度逆斷層（傾角約 25°–30°），反映歐亞板塊與菲律賓海板塊的強烈水平擠壓（σ₁ 水平、σ₃ 垂直）。"
              },
              advanced: {
                focus: "運用莫爾圓與庫侖破裂準則解析孔隙水壓誘發地震機制，並定量推導艾里與普拉特地殼均衡山根厚度。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 莫爾圓、庫侖破裂準則與孔隙水壓效應",
                    content:
                      "[超綱延伸] 岩石剪破裂滿足庫侖準則：τ = C + μ σn（C 為凝聚力，μ 為內摩擦係數，σn 為正向應力）。將各方向截面的 (σn, τ) 畫成圓心在 (σ₁+σ₃)/2、半徑為 (σ₁−σ₃)/2 的「莫爾圓」，當圓擴張觸及破裂包絡線時即發生斷層錯動。若岩層裂隙注入高壓流體（孔隙水壓 Pf），有效正向應力降為 σn' = σn − Pf，使整個莫爾圓向左平移 Pf 而提前觸及破裂線，這正是水庫蓄水與深井廢水注水誘發地震的力學本質。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x3C4;</mi><mo>=</mo><mi>C</mi><mo>+</mo><mi>&#x3BC;</mi><mo>(</mo><msub><mi>&#x3C3;</mi><mi>n</mi></msub><mo>&#x2212;</mo><msub><mi>P</mi><mi>f</mi></msub><mo>)</mo></math>',
                    svgCaption: "莫爾圓受孔隙水壓 Pf 左移觸及庫侖破裂包絡線機制",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u2-arr3" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#2563eb"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 莫爾-庫侖破裂準則與孔隙水壓 Pf 效應</text>' +
                      '<line x1="60" y1="210" x2="328" y2="210" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="60" y1="210" x2="60" y2="54" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="60" y1="176" x2="292" y2="60" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<path d="M180 210 A56 56 0 0 1 292 210" fill="#e2e8f0" fill-opacity="0.55" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4,3"/>' +
                      '<path d="M114 210 A56 56 0 0 1 226 210" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<circle cx="145" cy="134" r="4.5" fill="#dc2626"/>' +
                      '<line x1="236" y1="184" x2="176" y2="184" stroke="#2563eb" stroke-width="2" marker-end="url(#earth-e2-2-u2-arr3)"/>' +
                      '<rect x="338" y="48" width="124" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="194" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">有效正向應力 σn\' →</text>' +
                      '<text x="36" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 36 132)">剪應力 τ ↑</text>' +
                      '<text x="236" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">破裂線 τ=C+μσn</text>' +
                      '<text x="142" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">破裂點</text>' +
                      '<text x="206" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">左移 Pf</text>' +
                      '<text x="400" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">力學重點</text>' +
                      '<text x="348" y="94" font-size="10" fill="#334155">• 圓半徑不變：</text>' +
                      '<text x="352" y="110" font-size="10" fill="#475569">(σ₁ − σ₃)/2</text>' +
                      '<text x="348" y="136" font-size="10" fill="#1d4ed8">• 注水增 Pf：</text>' +
                      '<text x="352" y="152" font-size="9.5" fill="#475569">抵銷正向夾緊力</text>' +
                      '<text x="352" y="168" font-size="9.5" fill="#475569">圓左移觸及破裂線</text>' +
                      '<text x="348" y="196" font-size="10" font-weight="700" fill="#dc2626">• 實例應用：</text>' +
                      '<text x="352" y="214" font-size="9.5" fill="#475569">水庫／地熱注水</text>' +
                      '<text x="352" y="228" font-size="9.5" fill="#475569">誘發微震機制</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 地殼均衡模型：艾里（Airy）與普拉特（Pratt）",
                    content:
                      "[超綱延伸] 岩石圈如木塊浮於較緻密的軟流圈地函上，在某一補償深度達到靜水壓力平衡，稱為「地殼均衡」。艾里（Airy）模型假設地殼密度均一（ρc），高大山脈下方必有深入地函的「山根」r 支撐，由浮力平衡得 r = h · ρc / (ρm − ρc)（若 ρc = 2.7、ρm = 3.3 g/cm³，山高 h = 1 km 需山根 r = 4.5 km）。普拉特（Pratt）模型則假設補償底面平坦，高地形係由密度較低的地殼柱體構成。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>r</mi><mo>=</mo><mi>h</mi><mfrac><msub><mi>&#x3C1;</mi><mi>c</mi></msub><mrow><msub><mi>&#x3C1;</mi><mi>m</mi></msub><mo>&#x2212;</mo><msub><mi>&#x3C1;</mi><mi>c</mi></msub></mrow></mfrac><mspace width="0.6em"/><mo>(</mo><mtext>艾里山根公式</mtext><mo>)</mo></math>',
                    svgCaption: "艾里模型（均一密度＋山根）與普拉特模型（平坦底面＋密度差）比較",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 地殼均衡：艾里 (Airy) vs 普拉特 (Pratt)</text>' +
                      '<rect x="18" y="44" width="218" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="26" y="138" width="202" height="86" fill="#fed7aa" fill-opacity="0.6"/>' +
                      '<rect x="44" y="110" width="46" height="44" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>' +
                      '<rect x="96" y="84" width="52" height="114" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>' +
                      '<rect x="154" y="110" width="46" height="44" fill="#cbd5e1" stroke="#475569" stroke-width="1.3"/>' +
                      '<line x1="28" y1="204" x2="226" y2="204" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>' +
                      '<rect x="248" y="44" width="214" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="256" y="170" width="198" height="54" fill="#fed7aa" fill-opacity="0.6"/>' +
                      '<rect x="274" y="112" width="48" height="66" fill="#94a3b8" stroke="#334155" stroke-width="1.3"/>' +
                      '<rect x="328" y="84" width="52" height="94" fill="#e2e8f0" stroke="#334155" stroke-width="1.3"/>' +
                      '<rect x="386" y="112" width="48" height="66" fill="#94a3b8" stroke="#334155" stroke-width="1.3"/>' +
                      '<line x1="258" y1="178" x2="454" y2="178" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>' +
                      '<g class="svg-anno">' +
                      '<text x="127" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">艾里模型 (密度均一 ρc)</text>' +
                      '<text x="122" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">山高 h</text>' +
                      '<text x="122" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">山根 r</text>' +
                      '<text x="127" y="220" text-anchor="middle" font-size="9.5" fill="#9a3412">地函 ρm（補償深度）</text>' +
                      '<text x="355" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">普拉特模型 (底面平坦)</text>' +
                      '<text x="354" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">低密度</text>' +
                      '<text x="298" y="148" text-anchor="middle" font-size="9.5" fill="#ffffff">高密度</text>' +
                      '<text x="410" y="148" text-anchor="middle" font-size="9.5" fill="#ffffff">高密度</text>' +
                      '<text x="355" y="200" text-anchor="middle" font-size="9.5" fill="#dc2626">平坦補償面 (同壓)</text>' +
                      '<text x="355" y="220" text-anchor="middle" font-size="9.5" fill="#475569">適用大陸/海洋地殼對比</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "當山脈因長期侵蝕削去 1 km 高度時，艾里山根會因浮力回彈上升約 0.82 km，使地表實際淨降高僅約 0.18 km，這是古老造山帶歷經數千萬年仍保有高海拔的重要原因。"
              }
            },
            confusions: [
              {
                title: "背斜／向斜（地質構造）vs 山峰／山谷（地形起伏）",
                compareTable: {
                  headers: ["比較項目", "地質構造（背斜／向斜）", "地表地形（山峰／山谷）"],
                  rows: [
                    ["判定依據", "岩層彎曲形態與核部岩層相對年代", "海拔高度起伏"],
                    ["對應關係", "未必一致！背斜頂部受張裂易侵蝕成「背斜谷」", "向斜軸部受擠壓較緻密，反常殘留為「向斜山」"]
                  ]
                },
                trapAlert: "地質圖上判別背斜或向斜，最可靠的鐵則是看「侵蝕平面上軸部岩層年代」：核老翼新必為背斜，核新翼老必為向斜，絕不可只看地形高低！"
              },
              {
                title: "正斷層 vs 逆斷層（主應力與傾角）",
                compareTable: {
                  headers: ["比較項目", "正斷層", "逆斷層"],
                  rows: [
                    ["垂直主應力", "最大主應力 σ₁ 垂直", "最小主應力 σ₃ 垂直"],
                    ["水平效應", "地殼伸張拉長（變薄）", "地殼縮短加厚（造山）"],
                    ["典型傾角", "較陡，約 60°", "較緩，約 30°"]
                  ]
                },
                trapAlert: "水平擠壓環境（σ₁ 水平）產生的是「低角度」逆斷層（~30°），張裂環境（σ₁ 垂直）產生的才是「高角度」正斷層（~60°）。"
              }
            ],
            questions: [
              {
                id: "earth-e2-2-u2-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "岩層位態基礎",
                stem: "地質人員在野外測得某砂岩層的走向為正南北向（N0°E），且岩層面向正東方以 40° 角向下傾斜。下列關於該岩層位態的敘述何者正確？",
                options: [
                  { label: "A", text: "走向為南北向，傾向為正東方，傾角為 40°" },
                  { label: "B", text: "走向為東西向，傾向為正北方，傾角為 40°" },
                  { label: "C", text: "走向與傾向互相平行，傾角為 50°" },
                  { label: "D", text: "該岩層為水平岩層，無特定走向" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "走向為岩層面與水平面交線方向（南北向），傾向必與走向垂直並指向岩層下傾方（正東方），傾角即與水平面夾角 40°。"
                  ],
                  conceptBasis: "岩層位態走向、傾向（互相垂直）與傾角定義。",
                  optionAnalysis: {
                    A: "正確，走向南北、傾向正東、傾角 40° 完全符合定義。",
                    B: "走向與傾向方向對調。",
                    C: "走向與傾向永遠互相垂直（夾 90°），不會平行。",
                    D: "傾角 40° 非 0°，屬於傾斜岩層。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "褶皺年代判讀",
                stem: "在某一平坦侵蝕面的地質圖上，觀察到一組平行帶狀出露的沉積岩層，由西向東依序為：白堊紀 → 侏羅紀 → 三疊紀 → 侏羅紀 → 白堊紀（岩層未倒轉）。此處的地質構造為何？",
                options: [
                  { label: "A", text: "向斜構造，因軸部出露最老岩層" },
                  { label: "B", text: "背斜構造，因軸部出露最老的三疊紀岩層、兩翼為較新的侏羅紀與白堊紀" },
                  { label: "C", text: "正斷層構造，因岩層完全沒有重複出露" },
                  { label: "D", text: "水平岩層，未經任何構造變形" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "地質年代由老到新為：三疊紀 → 侏羅紀 → 白堊紀。",
                    "平面圖呈現對稱重複，且中央軸部為最老的三疊紀，兩側漸新，符合「核老翼新」的背斜定義。"
                  ],
                  conceptBasis: "未倒轉褶皺平面出露：背斜核老翼新，向斜核新翼老。",
                  optionAnalysis: {
                    A: "軸部出露最老岩層是背斜，非向斜。",
                    B: "正確，三疊紀最老居中，兩翼為較新岩層，必為背斜。",
                    C: "呈現左右對稱重複出露是褶皺典型特徵。",
                    D: "水平岩層在平坦地面只會出露單一岩層。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "地質圖 V 字法則",
                stem: "在一張大比例尺地質圖中，一條東西走向的河谷由西向東流（西高東低）。有一層南北走向的頁岩界線橫越此河谷時，在圖面上呈現一個尖端明顯指向「東方（下游）」的 V 字形。由此可推斷該頁岩層的傾斜狀況為何？",
                options: [
                  { label: "A", text: "水平岩層（傾角 0°）" },
                  { label: "B", text: "垂直岩層（傾角 90°）" },
                  { label: "C", text: "向東（下游）傾斜，且岩層傾角大於河谷坡度" },
                  { label: "D", text: "向西（上游）傾斜，且岩層傾角小於河谷坡度" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "依地質圖 V 字法則，唯有岩層「向下游傾斜且傾角大於河谷坡度」時，出露界線的 V 字尖端才會指向下游方向。",
                    "本題水流向東、V 指東方（下游），故岩層向東傾斜且 θ層 > θ谷。"
                  ],
                  conceptBasis: "V 字法則：V 指下游 ⇔ 岩層向下游傾且傾角大於谷坡。",
                  optionAnalysis: {
                    A: "水平岩層的界線平行等高線，V 尖端會指向上游（西）。",
                    B: "垂直岩層橫越河谷呈一直線，不形成 V 字。",
                    C: "正確，下游傾且 θ層 > θ谷 才會出現指向下游的 V 字。",
                    D: "向上游傾斜時 V 尖端會指向上游（西）。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "安德森斷層力學",
                stem: "依據安德森（Anderson）斷層力學模型，關於正斷層、逆斷層與平移斷層對應的主應力軸（σ₁ > σ₂ > σ₃）與典型傾角，下列哪一組敘述完全正確？",
                options: [
                  { label: "A", text: "正斷層：σ₃ 垂直，傾角約 30°" },
                  { label: "B", text: "逆斷層：σ₁ 垂直，傾角約 60°" },
                  { label: "C", text: "平移斷層：σ₁ 垂直，傾角約 45°" },
                  { label: "D", text: "逆斷層：σ₃ 垂直（σ₁ 水平擠壓），典型傾角約 30°" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "安德森模型中：正斷層 σ₁ 垂直（傾角 ~60°）、逆斷層 σ₃ 垂直（傾角 ~30°）、平移斷層 σ₂ 垂直（傾角 ~90°）。"
                  ],
                  conceptBasis: "安德森三類斷層垂直主應力軸與庫侖破裂角對應。",
                  optionAnalysis: {
                    A: "正斷層應為 σ₁ 垂直、傾角約 60°。",
                    B: "逆斷層應為 σ₃ 垂直、傾角約 30°。",
                    C: "平移斷層為 σ₂ 垂直、傾角近 90°。",
                    D: "正確，逆斷層受水平最大壓應力 σ₁ 擠壓，σ₃ 垂直，傾角約 30°。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "地層厚度計算",
                stem: "一處水平地表的露頭上，量得某單斜砂岩層的傾角為 30°，沿垂直走向方向量測其地表出露寬度為 200 m。則該砂岩層的真實垂直厚度（真厚度）為多少公尺？",
                options: [
                  { label: "A", text: "100 m" },
                  { label: "B", text: "173 m" },
                  { label: "C", text: "200 m" },
                  { label: "D", text: "400 m" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "水平地表上，真厚度 T 與垂直走向之出露寬度 W、傾角 θ 的幾何關係為 T = W · sin θ。",
                    "T = 200 × sin 30° = 200 × 0.5 = 100 m。"
                  ],
                  conceptBasis: "水平地形岩層真厚度公式 T = W sin θ。",
                  optionAnalysis: {
                    A: "正確，200 × sin 30° = 100 m。",
                    B: "誤用 cos 30°（200 × 0.866 ≈ 173 m）。",
                    C: "200 m 僅在垂直岩層（θ = 90°）時才等於真厚度。",
                    D: "誤將出露寬度除以 sin 30°。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "構造與地形判別",
                stem: "地質學家在野外常發現「背斜成谷、向斜成山」的地形倒置現象。造成這種現象最合理的地質原因為何？",
                options: [
                  { label: "A", text: "背斜形成時地殼向下凹陷，原本就是最低窪處" },
                  { label: "B", text: "背斜頂部受拉張應力易發育節理裂隙而加速風化侵蝕；向斜軸部受壓緻密抗蝕性較強" },
                  { label: "C", text: "向斜內部的岩石一定全部都是最堅硬的花崗岩" },
                  { label: "D", text: "背斜的岩層完全不會受到河流侵蝕作用" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "背斜拱起處的外弧承受張力，產生大量開放節理裂隙，水流容易滲入加速差異風化侵蝕，久之凹陷成谷。",
                    "向斜核部受擠壓較緊實且常保存較抗蝕岩層，反而殘留突起成為山嶺。"
                  ],
                  conceptBasis: "差異侵蝕與褶皺軸部應力裂隙發育造成地形倒置。",
                  optionAnalysis: {
                    A: "背斜原本是向上拱起的構造，非凹陷。",
                    B: "正確，背斜頂部張裂易蝕、向斜軸部緻密抗蝕導致地形倒置。",
                    C: "褶皺多發育於沉積岩與變質岩，向斜軸部並非必為花崗岩。",
                    D: "背斜頂部反而更容易受到河流侵蝕切穿。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "莫爾圓與誘發地震 [超綱延伸]",
                stem: "[超綱延伸] 某地熱發電廠向深部斷層帶高壓注入冷水後，誘發了一連串微震。依據莫爾-庫侖破裂準則 τ = C + μ(σn − Pf)，注水使孔隙水壓 Pf 上升在莫爾圖上造成何種變化？",
                options: [
                  { label: "A", text: "莫爾圓半徑增大為兩倍，圓心位置不變" },
                  { label: "B", text: "莫爾圓向右平移 Pf，遠離破裂包絡線而更穩定" },
                  { label: "C", text: "莫爾圓半徑不變但整體向左平移 Pf，使有效正向應力降低而觸及破裂包絡線" },
                  { label: "D", text: "岩石凝聚力 C 大幅上升，防止斷層滑動" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "孔隙水壓 Pf 為各向同性壓力，同時減去 σ₁ 與 σ₃，因此差應力 (σ₁ − σ₃) 與圓半徑 (σ₁ − σ₃)/2 維持不變。",
                    "圓心由 (σ₁ + σ₃)/2 左移至 (σ₁ + σ₃)/2 − Pf，整體莫爾圓向左移動逼近並觸及庫侖破裂包絡線，誘發斷層滑移。"
                  ],
                  conceptBasis: "有效應力原理 σn' = σn − Pf 導致莫爾圓左移誘發破裂。",
                  optionAnalysis: {
                    A: "孔隙水壓各向同性，不改變差應力與圓半徑。",
                    B: "減去 Pf 是使圓「向左」移而非向右移。",
                    C: "正確，圓半徑不變、整體左移 Pf 觸及破裂包絡線。",
                    D: "注水不會增加岩石凝聚力 C。"
                  }
                }
              },
              {
                id: "earth-e2-2-u2-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "艾里地殼均衡 [超綱延伸]",
                stem: "[超綱延伸] 依據艾里（Airy）地殼均衡模型，設大陸地殼密度 ρc = 2.8 g/cm³、上部地函密度 ρm = 3.3 g/cm³。若某造山帶山脈高出參考海平面基準 2.5 km，則該山脈下方所需支撐的山根厚度 r 為多少公里？",
                options: [
                  { label: "A", text: "2.5 km" },
                  { label: "B", text: "7.0 km" },
                  { label: "C", text: "11.2 km" },
                  { label: "D", text: "14.0 km" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "代入艾里山根均衡公式：r = h · ρc / (ρm − ρc)。",
                    "r = 2.5 × 2.8 / (3.3 − 2.8) = 7.0 / 0.5 = 14.0 km。"
                  ],
                  conceptBasis: "艾里地殼均衡浮力平衡：h ρc = r (ρm − ρc)。",
                  optionAnalysis: {
                    A: "誤以為山根厚度與山脈高度相等。",
                    B: "7.0 km 為分子 h · ρc，漏除以密度差 0.5。",
                    C: "誤將分母算成 0.625 或代錯密度差。",
                    D: "正確，2.5 × 2.8 ÷ 0.5 = 14.0 km。"
                  }
                }
              }
            ]
          },
          /* ----------------------------------------------------------------
             Unit 6: e2-2-u3 (Ch6) 地震學進階、震源機制與古地磁
             ---------------------------------------------------------------- */
          {
            id: "e2-2-u3",
            gradeId: "e2",
            gradeLabel: "高二",
            semesterId: "e2-2",
            semesterLabel: "二下",
            bookLabel: "進階地質",
            track: "地質",
            code: "Ch6",
            title: "地震學進階、震源機制與古地磁",
            subtitle: "走時曲線與莫氏不連續面、震矩規模 Mw、海灘球判讀、海底磁條帶與極移",
            examTags: ["莫氏不連續面走時", "震矩規模 Mw", "海灘球震源機制", "海底磁條帶與古地磁"],
            summary:
              "深入地球物理探測核心：從地震波折射走時曲線揭開莫氏不連續面與地核陰影帶，導入克服飽和效應的震矩規模 Mw 與震源機制海灘球判讀，並結合海底擴張對稱磁異常條帶與古地磁傾角重建板塊演化史。",
            lessons: {
              basic: {
                focus: "理解地震波走時曲線如何發現莫氏不連續面，並掌握震矩規模 Mw 與能量釋放的物理意義。",
                keyPoints: [
                  {
                    heading: "地震波走時曲線與莫氏不連續面（Moho）",
                    content:
                      "1909 年莫霍洛維奇觀測淺層地震時，發現在震央距超過約 150–200 km 的測站會記錄到兩組 P 波：直達地殼的直達波（Pg，波速約 6.0 km/s）與向下折射進入上部地函高速層再折射回地表的折射波（Pn，波速約 8.0 km/s）。在超過「交叉距離」xc 後，走較遠路徑但速度更快的 Pn 波反而比 Pg 波更早抵達！此波速突增界面即為地殼與地函分界——莫氏不連續面（Moho）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>t</mi><mrow><mi>P</mi><mi>g</mi></mrow></msub><mo>=</mo><mfrac><mi>x</mi><msub><mi>v</mi><mn>1</mn></msub></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>t</mi><mrow><mi>P</mi><mi>n</mi></mrow></msub><mo>=</mo><mfrac><mi>x</mi><msub><mi>v</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mrow><mn>2</mn><mi>H</mi><msqrt><msubsup><mi>v</mi><mn>2</mn><mn>2</mn></msubsup><mo>&#x2212;</mo><msubsup><mi>v</mi><mn>1</mn><mn>2</mn></msubsup></msqrt></mrow><mrow><msub><mi>v</mi><mn>1</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow></mfrac></math>',
                    svgCaption: "直達波 Pg 與莫氏面折射波 Pn 的路徑與走時曲線交叉距離",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">走時曲線與莫氏不連續面 (Moho) 發現原理</text>' +
                      '<rect x="18" y="42" width="218" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<line x1="50" y1="208" x2="224" y2="208" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="50" y1="208" x2="50" y2="62" stroke="#334155" stroke-width="1.6"/>' +
                      '<line x1="50" y1="208" x2="210" y2="68" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<line x1="76" y1="162" x2="220" y2="96" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<line x1="142" y1="128" x2="142" y2="208" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="4,3"/>' +
                      '<circle cx="142" cy="128" r="4.5" fill="#0f766e"/>' +
                      '<rect x="248" y="42" width="214" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<rect x="256" y="88" width="198" height="62" fill="#fef3c7" fill-opacity="0.7"/>' +
                      '<rect x="256" y="150" width="198" height="72" fill="#fed7aa" fill-opacity="0.7"/>' +
                      '<line x1="256" y1="150" x2="454" y2="150" stroke="#dc2626" stroke-width="2"/>' +
                      '<circle cx="274" cy="94" r="5" fill="#dc2626"/>' +
                      '<line x1="274" y1="94" x2="436" y2="94" stroke="#2563eb" stroke-width="2"/>' +
                      '<polyline points="274,94 308,150 402,150 436,94" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<g class="svg-anno">' +
                      '<text x="136" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">走時曲線 (斜率 = 1/v)</text>' +
                      '<text x="34" y="136" text-anchor="middle" font-size="10" fill="#334155" transform="rotate(-90 34 136)">走時 t (s) ↑</text>' +
                      '<text x="136" y="226" text-anchor="middle" font-size="10" fill="#334155">震央距 x (km) →</text>' +
                      '<text x="142" y="200" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f766e">交叉距離 xc</text>' +
                      '<text x="196" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">Pg</text>' +
                      '<text x="206" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Pn (先到)</text>' +
                      '<text x="355" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">地下射線路徑</text>' +
                      '<text x="355" y="114" text-anchor="middle" font-size="10" fill="#1d4ed8">地殼 v₁ ≈ 6 km/s (Pg)</text>' +
                      '<text x="355" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">莫氏不連續面 (Moho)</text>' +
                      '<text x="355" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">上部地函 v₂ ≈ 8 km/s (Pn)</text>' +
                      '<text x="355" y="208" text-anchor="middle" font-size="9.5" fill="#475569">截距 t₀ 可反推地殼厚度 H</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "地震震矩規模（Mw）與能量釋放對數關係",
                    content:
                      "傳統芮氏規模（ML）依據短週期地震儀最大振幅推算，面對規模大於 7 的超大地震會因儀器與短週期波段「規模飽和」而嚴重低估。現代地震學全面採用「震矩規模」（Mw），直接由物理量地震矩 M₀ = μ A D（剛性係數 μ × 斷層破裂面積 A × 平均滑移量 D）定義：Mw = (2/3) log₁₀ M₀ − 10.7（達因·公分）。規模每增加 1，釋放能量增為 10^1.5 ≈ 31.6 倍；規模增加 2，能量增為 1,000 倍。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>M</mi><mn>0</mn></msub><mo>=</mo><mi>&#x3BC;</mi><mi>A</mi><mi>D</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>M</mi><mi>w</mi></msub><mo>=</mo><mfrac><mn>2</mn><mn>3</mn></mfrac><msub><mi>log</mi><mn>10</mn></msub><msub><mi>M</mi><mn>0</mn></msub><mo>&#x2212;</mo><mn>10.7</mn><mo>,</mo><mspace width="0.8em"/><mfrac><msub><mi>E</mi><mn>2</mn></msub><msub><mi>E</mi><mn>1</mn></msub></mfrac><mo>=</mo><msup><mn>10</mn><mrow><mn>1.5</mn><mi>&#x394;</mi><mi>M</mi></mrow></msup></math>',
                    svgCaption: "地震矩 M₀ 幾何參數 (μ, A, D) 與規模差 ΔM 對應能量倍率",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">震矩規模 Mw (克服飽和) 與地震能量釋放</text>' +
                      '<rect x="18" y="42" width="218" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<polygon points="56,104 176,82 198,170 78,192" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<line x1="118" y1="140" x2="152" y2="118" stroke="#dc2626" stroke-width="2.6"/>' +
                      '<rect x="248" y="42" width="214" height="198" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.2"/>' +
                      '<rect x="266" y="88" width="178" height="26" rx="4" fill="#ffffff" stroke="#d97706" stroke-width="1.1"/>' +
                      '<rect x="266" y="126" width="178" height="26" rx="4" fill="#ffffff" stroke="#ea580c" stroke-width="1.1"/>' +
                      '<rect x="266" y="164" width="178" height="26" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="127" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">地震矩 M₀ = μ · A · D</text>' +
                      '<text x="124" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">破裂面積 A</text>' +
                      '<text x="164" y="114" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">滑移 D</text>' +
                      '<text x="127" y="214" text-anchor="middle" font-size="10" fill="#475569">μ：岩層剛性係數</text>' +
                      '<text x="127" y="230" text-anchor="middle" font-size="9.5" fill="#0f766e">M₀ 每增 1000 倍 → Mw + 2</text>' +
                      '<text x="355" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">規模差 ΔM 與能量比</text>' +
                      '<text x="355" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">ΔM = 0.2 → 能量 × 2 倍</text>' +
                      '<text x="355" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">ΔM = 1.0 → 能量 × 31.6 倍</text>' +
                      '<text x="355" y="181" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">ΔM = 2.0 → 能量 × 1,000 倍</text>' +
                      '<text x="355" y="216" text-anchor="middle" font-size="9.5" fill="#475569">例：2011 東日本大地震 Mw 9.0</text>' +
                      '<text x="355" y="232" text-anchor="middle" font-size="9.5" fill="#475569">能量約為 Mw 7.0 的 1,000 倍</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "規模（Magnitude）描述單次地震釋放的總能量，只有一個數值；震度（Intensity）描述各地感受到的搖晃劇烈程度，隨距離與地質場址效應而異。"
              },
              standard: {
                focus: "熟練判讀「海灘球」震源機制解的三類斷層，並定量計算海底擴張速率與磁異常條帶年齡。",
                keyPoints: [
                  {
                    heading: "震源機制解「海灘球」（Beach Ball）判讀",
                    content:
                      "地震發生時，圍繞震源四周測站收到的 P 波初動分為「壓縮（向上，塗黑/深色區）」與「擴張（向下，留白區）」，將下半震源球投影到平面即得「海灘球」。球面被兩條互相垂直的節面（其中一條為真實斷層面，另一條為輔助面）分為四象限。快速判讀口訣：(1) 中心為黑區（壓縮）→ 逆斷層；(2) 中心為白區（擴張）→ 正斷層；(3) 黑白呈十字四等分交錯 → 平移斷層。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>中心黑</mtext><mo>&#x21D2;</mo><mtext>逆斷層</mtext><mo>,</mo><mspace width="0.6em"/><mtext>中心白</mtext><mo>&#x21D2;</mo><mtext>正斷層</mtext><mo>,</mo><mspace width="0.6em"/><mtext>十字交錯</mtext><mo>&#x21D2;</mo><mtext>平移斷層</mtext></math>',
                    svgCaption: "正斷層、逆斷層與平移斷層之海灘球震源機制投影對照",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">震源機制解「海灘球」判讀（黑=壓縮、白=擴張）</text>' +
                      '<rect x="18" y="46" width="140" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="88" cy="128" r="44" fill="#1e293b" stroke="#0f172a" stroke-width="1.6"/>' +
                      '<path d="M68 88 Q88 128 68 168 L108 168 Q88 128 108 88 Z" fill="#ffffff"/>' +
                      '<circle cx="88" cy="128" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>' +
                      '<rect x="170" y="46" width="140" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="240" cy="128" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>' +
                      '<path d="M220 88 Q240 128 220 168 L260 168 Q240 128 260 88 Z" fill="#1e293b"/>' +
                      '<circle cx="240" cy="128" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>' +
                      '<rect x="322" y="46" width="140" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="392" cy="128" r="44" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>' +
                      '<path d="M392 84 A44 44 0 0 1 436 128 L392 128 Z" fill="#1e293b"/>' +
                      '<path d="M392 172 A44 44 0 0 1 348 128 L392 128 Z" fill="#1e293b"/>' +
                      '<circle cx="392" cy="128" r="44" fill="none" stroke="#0f172a" stroke-width="1.6"/>' +
                      '<g class="svg-anno">' +
                      '<text x="88" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">正斷層</text>' +
                      '<text x="88" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">中心為白區 (擴張)</text>' +
                      '<text x="88" y="216" text-anchor="middle" font-size="9.5" fill="#475569">P 軸(壓)垂直於中心</text>' +
                      '<text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">逆斷層</text>' +
                      '<text x="240" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">中心為黑區 (壓縮)</text>' +
                      '<text x="240" y="216" text-anchor="middle" font-size="9.5" fill="#475569">T 軸(張)垂直於中心</text>' +
                      '<text x="392" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">平移斷層</text>' +
                      '<text x="392" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">十字四象限交錯</text>' +
                      '<text x="392" y="216" text-anchor="middle" font-size="9.5" fill="#475569">需配餘震分布判真斷面</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "海底擴張磁異常條帶與擴張速率計算",
                    content:
                      "中洋脊湧出的玄武岩漿冷卻通過「居里溫度」（磁鐵礦約 580°C）時，會將當時地球磁場方向永久記錄為殘留磁性。因地球磁極在百萬年尺度反覆倒轉，隨著新海洋地殼向中洋脊兩側對稱推移，海底形成平行中洋脊、左右鏡像對稱的正反極性磁條帶，成為海底擴張學說的鐵證。若距中洋脊單側距離 d 的磁條帶年齡為 t，則「半擴張速率」v半 = d / t，「全擴張速率」v全 = 2 d / t。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mtext>半</mtext></msub><mo>=</mo><mfrac><mi>d</mi><mi>t</mi></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>v</mi><mtext>全</mtext></msub><mo>=</mo><mn>2</mn><msub><mi>v</mi><mtext>半</mtext></msub><mo>=</mo><mfrac><mrow><mn>2</mn><mi>d</mi></mrow><mi>t</mi></mfrac></math>',
                    svgCaption: "中洋脊兩側對稱正反極性磁異常條帶與擴張半速率示意",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<defs><marker id="earth-e2-2-u3-arr1" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,1 L6,3.5 L0,6 Z" fill="#dc2626"/></marker></defs>' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">海底擴張對稱磁異常條帶（居里溫度 ~580°C 鎖定）</text>' +
                      '<rect x="218" y="88" width="44" height="72" fill="#1e3a8a"/>' +
                      '<rect x="184" y="88" width="34" height="72" fill="#e2e8f0" stroke="#94a3b8"/>' +
                      '<rect x="262" y="88" width="34" height="72" fill="#e2e8f0" stroke="#94a3b8"/>' +
                      '<rect x="142" y="88" width="42" height="72" fill="#1e3a8a"/>' +
                      '<rect x="296" y="88" width="42" height="72" fill="#1e3a8a"/>' +
                      '<rect x="106" y="88" width="36" height="72" fill="#e2e8f0" stroke="#94a3b8"/>' +
                      '<rect x="338" y="88" width="36" height="72" fill="#e2e8f0" stroke="#94a3b8"/>' +
                      '<rect x="62" y="88" width="44" height="72" fill="#1e3a8a"/>' +
                      '<rect x="374" y="88" width="44" height="72" fill="#1e3a8a"/>' +
                      '<line x1="240" y1="68" x2="240" y2="176" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3"/>' +
                      '<line x1="226" y1="184" x2="104" y2="184" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e2-2-u3-arr1)"/>' +
                      '<line x1="254" y1="184" x2="376" y2="184" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e2-2-u3-arr1)"/>' +
                      '<g class="svg-anno">' +
                      '<text x="240" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">中洋脊張裂軸 (0 Ma)</text>' +
                      '<text x="240" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">正極</text>' +
                      '<text x="163" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">正極</text>' +
                      '<text x="317" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">正極</text>' +
                      '<text x="201" y="128" text-anchor="middle" font-size="9.5" fill="#334155">反</text>' +
                      '<text x="279" y="128" text-anchor="middle" font-size="9.5" fill="#334155">反</text>' +
                      '<text x="158" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">← 半速率 v半 = d / t</text>' +
                      '<text x="322" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">半速率 v半 = d / t →</text>' +
                      '<text x="240" y="226" text-anchor="middle" font-size="10" fill="#475569">全擴張速率 v全 = 2 v半（例：100 km / 5 Ma = 2 cm/yr 半速率，4 cm/yr 全速率）</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "海灘球本身無法單獨區分兩條正交節面中哪一條才是真正的斷層面（節面曖昧性），必須搭配餘震帶空間分布或地表破裂走向才能唯一鎖定真實斷層面。"
              },
              advanced: {
                focus: "解析地震波地核陰影帶與地球分層不連續面，並應用古地磁傾角公式與視極移路徑重建板塊漂移。",
                keyPoints: [
                  {
                    heading: "[超綱延伸] 地震波陰影帶與地球深部不連續面",
                    content:
                      "[超綱延伸] 利用全球地震網觀測震央距（角距離 Δ），發現兩大關鍵陰影帶：(1) S 波陰影帶（Δ > 103°）：因液態外核剪力模數 μ = 0，S 波完全無法通過外核，直接證明外核為液態；(2) P 波陰影帶（103° < Δ < 142°）：P 波在 2900 km 深的「古騰堡不連續面」進入液態外核時波速驟降（13.6 → 8.1 km/s）而大幅向法線偏折，聚焦出射於 Δ > 142°。1936 年雷曼女士在 P 波陰影帶中偵測到微弱折射回波（PKIKP），發現 5150 km 深處存在固態內核（雷曼不連續面）。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>S 波陰影</mtext><mo>:</mo><mspace width="0.2em"/><mi>&#x394;</mi><mo>&gt;</mo><mn>103</mn><mo>&#xB0;</mo><mo>,</mo><mspace width="0.8em"/><mtext>P 波陰影</mtext><mo>:</mo><mspace width="0.2em"/><mn>103</mn><mo>&#xB0;</mo><mo>&lt;</mo><mi>&#x394;</mi><mo>&lt;</mo><mn>142</mn><mo>&#xB0;</mo></math>',
                    svgCaption: "地球內部 P 波與 S 波陰影帶及古騰堡、雷曼不連續面路徑",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 地震波陰影帶：液態外核與固態內核證據</text>' +
                      '<circle cx="176" cy="144" r="88" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>' +
                      '<circle cx="176" cy="144" r="48" fill="#fb923c" fill-opacity="0.7" stroke="#c2410c" stroke-width="1.4"/>' +
                      '<circle cx="176" cy="144" r="18" fill="#fde047" stroke="#b45309" stroke-width="1.4"/>' +
                      '<circle cx="176" cy="56" r="5" fill="#dc2626"/>' +
                      '<path d="M176 56 Q128 110 92 166" fill="none" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<path d="M176 56 Q224 110 260 166" fill="none" stroke="#2563eb" stroke-width="1.8"/>' +
                      '<path d="M176 56 L146 108 L142 184 L132 220" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
                      '<path d="M176 56 L206 108 L210 184 L220 220" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
                      '<rect x="292" y="48" width="170" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<g class="svg-anno">' +
                      '<text x="176" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">震源 0°</text>' +
                      '<text x="72" y="176" text-anchor="end" font-size="10" font-weight="700" fill="#1d4ed8">103°</text>' +
                      '<text x="278" y="176" text-anchor="start" font-size="10" font-weight="700" fill="#1d4ed8">103°</text>' +
                      '<text x="122" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">142°</text>' +
                      '<text x="230" y="236" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">142°</text>' +
                      '<text x="176" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">固內核</text>' +
                      '<text x="377" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">分層探測關鍵</text>' +
                      '<text x="302" y="94" font-size="10" font-weight="700" fill="#1d4ed8">• S 波陰影 (&gt;103°)</text>' +
                      '<text x="308" y="110" font-size="9.5" fill="#475569">外核液態，S 波消失</text>' +
                      '<text x="302" y="136" font-size="10" font-weight="700" fill="#dc2626">• P 波陰影 (103°–142°)</text>' +
                      '<text x="308" y="152" font-size="9.5" fill="#475569">古騰堡面 2900 km</text>' +
                      '<text x="308" y="168" font-size="9.5" fill="#475569">P 波降速強烈折射</text>' +
                      '<text x="302" y="194" font-size="10" font-weight="700" fill="#b45309">• 雷曼面 (5150 km)</text>' +
                      '<text x="308" y="210" font-size="9.5" fill="#475569">PKIKP 波證實固態內核</text>' +
                      '</g></svg>'
                  },
                  {
                    heading: "[超綱延伸] 古地磁傾角公式與視極移路徑（APWP）",
                    content:
                      "[超綱延伸] 地球長期平均磁場可近似為與自轉軸重合的地心偶極磁場，岩石冷卻時記錄的古磁傾角 I 與當時所在古緯度 λ 滿足偶極場公式：tan I = 2 tan λ（赤道 I = 0°，北極 I = +90°，南極 I = −90°）。據此可反推古老大陸在數億年前的古緯度！將北美與歐亞大陸各自量測出的「視極移路徑」（APWP）繪於同圖，兩條路徑明顯分岔，但若將大西洋閉合拼回盤古大陸，兩條路徑即完美重合——證實是「大陸在漂移」而非地磁極分裂。",
                    formula:
                      '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>tan</mi><mi>I</mi><mo>=</mo><mn>2</mn><mi>tan</mi><mi>&#x3BB;</mi><mspace width="0.8em"/><mo>(</mo><mi>I</mi><mo>=</mo><mtext>古磁傾角，</mtext><mi>&#x3BB;</mi><mo>=</mo><mtext>古緯度</mtext><mo>)</mo></math>',
                    svgCaption: "地心偶極磁場磁傾角 I 與緯度 λ 關係及歐美視極移路徑重合",
                    svgDiagram:
                      '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg">' +
                      '<rect x="6" y="6" width="468" height="248" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>' +
                      '<text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 古磁傾角 (tan I = 2 tan λ) 與視極移路徑</text>' +
                      '<rect x="18" y="44" width="218" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="127" cy="146" r="62" fill="#eff6ff" stroke="#1e40af" stroke-width="1.6"/>' +
                      '<line x1="60" y1="146" x2="194" y2="146" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<line x1="127" y1="74" x2="127" y2="218" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>' +
                      '<rect x="120" y="122" width="14" height="48" rx="3" fill="#dc2626"/>' +
                      '<path d="M127 84 C210 68 214 224 127 208" fill="none" stroke="#2563eb" stroke-width="1.5"/>' +
                      '<path d="M127 84 C44 68 40 224 127 208" fill="none" stroke="#2563eb" stroke-width="1.5"/>' +
                      '<rect x="248" y="44" width="214" height="194" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>' +
                      '<circle cx="355" cy="96" r="5" fill="#0f172a"/>' +
                      '<path d="M355 96 Q320 132 292 184" fill="none" stroke="#dc2626" stroke-width="2.2"/>' +
                      '<path d="M355 96 Q384 134 414 184" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
                      '<path d="M292 184 Q355 198 414 184" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>' +
                      '<g class="svg-anno">' +
                      '<text x="127" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">偶極磁場與磁傾角 I</text>' +
                      '<text x="127" y="138" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">S</text>' +
                      '<text x="127" y="162" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">N</text>' +
                      '<text x="206" y="149" text-anchor="middle" font-size="9.5" fill="#1d4ed8">I=0°</text>' +
                      '<text x="127" y="232" text-anchor="middle" font-size="9.5" fill="#475569">北半球下傾 (+)・南半球上仰 (−)</text>' +
                      '<text x="355" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">歐美視極移路徑 (APWP)</text>' +
                      '<text x="355" y="84" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">現代北極</text>' +
                      '<text x="292" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">北美路徑</text>' +
                      '<text x="414" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#2563eb">歐洲路徑</text>' +
                      '<text x="355" y="212" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">閉合大西洋 → 兩路徑重合！</text>' +
                      '<text x="355" y="228" text-anchor="middle" font-size="9.5" fill="#475569">證實大陸漂移而非雙磁極</text>' +
                      '</g></svg>'
                  }
                ],
                quickCheck: "印度板塊數千萬年前的玄武岩保留了「負值」古磁傾角，隨年代變新逐漸轉為 0° 再轉為正值，精準紀錄印度板塊由南半球跨越赤道北漂撞擊歐亞大陸的史詩旅程。"
              }
            },
            confusions: [
              {
                title: "芮氏規模（ML）vs 震矩規模（Mw）vs 地震震度（Intensity）",
                compareTable: {
                  headers: ["比較項目", "芮氏規模 (ML)", "震矩規模 (Mw)", "地震震度"],
                  rows: [
                    ["物理依據", "短週期地震儀最大振幅", "斷層剛性×面積×滑移量 (M₀)", "地表加速度 PGA / 速度 PGV"],
                    ["超大地震飽和？", "是（M > 7 明顯低估）", "否（適用至 M 9+ 無飽和）", "不適用（分級 0–7 級）"],
                    ["單次地震數值", "唯一數值", "唯一數值", "隨地點不同而異"]
                  ]
                },
                trapAlert: "比較大地震能量時務必用規模差 ΔM 代入 10^(1.5 ΔM)（每差 1 級差 31.6 倍、差 2 級差 1,000 倍），切勿與振幅倍數（每差 1 級差 10 倍）混淆。"
              },
              {
                title: "海底擴張「半速率」vs「全速率」",
                compareTable: {
                  headers: ["比較項目", "半擴張速率 (v半)", "全擴張速率 (v全)"],
                  rows: [
                    ["物理定義", "單側板塊遠離中洋脊之速率", "兩側板塊彼此分離之相對速率"],
                    ["計算方式", "單側距離 d ÷ 岩石年齡 t", "2 × v半（或兩側同齡條帶總距 ÷ t）"]
                  ]
                },
                trapAlert: "題目若給定「中洋脊單側距離 d」，直接除以年齡 t 算出的是「半擴張速率」；若題目問兩板塊「相對分離速率（全速率）」，務必乘以 2！"
              }
            ],
            questions: [
              {
                id: "earth-e2-2-u3-q1",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "莫氏不連續面",
                stem: "在震央距超過交叉距離 xc（約 150–200 km）的地震測站，為何行經較長地下路徑的折射波 Pn 反而比沿表層直線傳播的直達波 Pg 更早抵達測站？",
                options: [
                  { label: "A", text: "因為 Pn 波進入上部地函後波速大幅提高（約 8 km/s），足以彌補上下穿過地殼的額外路徑時間" },
                  { label: "B", text: "因為 Pn 波在液態外核中以光速傳播" },
                  { label: "C", text: "因為 Pg 波是 S 波，速度天生比 P 波慢" },
                  { label: "D", text: "因為地殼與地函交界處會讓地震波縮短空間距離" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "地殼 P 波速約 6.0 km/s，上部地函 P 波速驟增至約 8.0 km/s。",
                    "當水平傳播距離夠長（超過交叉距離 xc），Pn 波在高速地函層節省的時間超過往返地殼所花時間，因而搶先抵達。"
                  ],
                  conceptBasis: "莫氏不連續面（Moho）兩側波速突增與折射走時曲線。",
                  optionAnalysis: {
                    A: "正確，高速上部地函（~8 km/s）使遠距折射波 Pn 超前直達波 Pg。",
                    B: "Pn 僅折行於莫氏面下方上部地函，未觸及 2900 km 深的外核。",
                    C: "Pg 與 Pn 皆為 P 波，僅路徑不同。",
                    D: "空間距離並未縮短，而是介質波速提升。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q2",
                difficulty: "basic",
                isExtended: false,
                sourceTag: "地震規模與能量",
                stem: "某次主震的震矩規模為 Mw 7.5，隨後發生一次規模 Mw 5.5 的有感餘震。該次主震釋放的總地震能量約為此餘震的幾倍？",
                options: [
                  { label: "A", text: "2 倍" },
                  { label: "B", text: "1,000 倍" },
                  { label: "C", text: "100 倍" },
                  { label: "D", text: "32 倍" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "規模差 ΔM = 7.5 − 5.5 = 2.0。",
                    "能量比 E主 / E餘 = 10^(1.5 × 2.0) = 10³ = 1,000 倍。"
                  ],
                  conceptBasis: "地震釋放能量比 E₂/E₁ = 10^(1.5 ΔM)。",
                  optionAnalysis: {
                    A: "規模為對數尺度，非線性差值。",
                    B: "正確，規模差 2 級對應能量差 10³ = 1,000 倍。",
                    C: "100 倍是規模差 2 級時的「振幅」倍率（10²），非能量倍率。",
                    D: "約 31.6 倍對應規模差 1.0 級，非 2.0 級。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q3",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "海灘球判讀",
                stem: "氣象署公布某次台灣東部強震的震源機制解「海灘球」，圖形中央區域呈現大片塗黑（P 波初動壓縮區），兩側邊緣為白色（擴張區）。此地震最可能由哪種斷層錯動引起？",
                options: [
                  { label: "A", text: "正斷層，代表當地受水平張裂作用" },
                  { label: "B", text: "純平移斷層，代表當地受水平剪力錯動" },
                  { label: "C", text: "逆斷層，代表當地受強烈水平板塊擠壓作用" },
                  { label: "D", text: "火山口塌陷，不具任何斷層節面" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "海灘球下半球投影中，中央區對應垂直向下輻射之 P 波初動。",
                    "逆斷層受水平擠壓、垂直方向相對伸張（T 軸垂直），使震源正下方處於壓縮象限（中心塗黑）。"
                  ],
                  conceptBasis: "海灘球速判：中心黑＝逆斷層、中心白＝正斷層、十字交錯＝平移斷層。",
                  optionAnalysis: {
                    A: "正斷層的海灘球應為中心留白（擴張區）。",
                    B: "平移斷層的海灘球應為黑白十字四象限交錯。",
                    C: "正確，中心塗黑（壓縮區）為典型逆斷層特徵。",
                    D: "具明顯兩條節面與黑白四象限分區為雙力偶剪切斷層特徵。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q4",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "海底擴張速率",
                stem: "海洋探測船在中洋脊東側距離軸線 120 km 處鑽探取得玄武岩樣本，經放射性定年測得年齡為 4.0 百萬年（4.0 Ma）。假設兩側擴張對稱，則此中洋脊的「半擴張速率」與「全擴張速率」分別為多少？",
                options: [
                  { label: "A", text: "半速率 1.5 cm/yr、全速率 3.0 cm/yr" },
                  { label: "B", text: "半速率 6.0 cm/yr、全速率 12.0 cm/yr" },
                  { label: "C", text: "半速率 30 cm/yr、全速率 60 cm/yr" },
                  { label: "D", text: "半速率 3.0 cm/yr、全速率 6.0 cm/yr" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "單位換算：120 km = 1.2 × 10⁷ cm；4.0 Ma = 4.0 × 10⁶ yr。",
                    "半擴張速率 v半 = (1.2 × 10⁷ cm) ÷ (4.0 × 10⁶ yr) = 3.0 cm/yr。",
                    "全擴張速率 v全 = 2 × v半 = 6.0 cm/yr。"
                  ],
                  conceptBasis: "v半 = d/t，v全 = 2 v半（1 km/Ma = 0.1 cm/yr）。",
                  optionAnalysis: {
                    A: "將 120 km 誤當作兩側總距而多除以 2。",
                    B: "將全速率與半速率錯置倍增。",
                    C: "單位換算小數點錯移一位（1 km/Ma = 0.1 cm/yr，非 1 cm/yr）。",
                    D: "正確，120 km / 4 Ma = 30 km/Ma = 3.0 cm/yr（半速率），全速率 6.0 cm/yr。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q5",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "震矩規模原理",
                stem: "為何現代地震學家評估像 2004 年南亞海嘯地震或 2011 年東日本大地震這類超大型板塊邊界地震時，必須採用「震矩規模 Mw」而非傳統「芮氏規模 ML」？",
                options: [
                  { label: "A", text: "芮氏規模僅用短週期振幅，在 M > 7 以上會發生「規模飽和」而嚴重低估真實破裂能量；Mw 直接由破裂面積與滑移量計算不會飽和" },
                  { label: "B", text: "芮氏規模只能測量深源地震，無法測量淺源地震" },
                  { label: "C", text: "震矩規模不需要任何地震儀紀錄，純靠災情問卷評定" },
                  { label: "D", text: "震矩規模數值會隨測站距離遠近而大幅改變" }
                ],
                answer: "A",
                explanation: {
                  steps: [
                    "大地震斷層破裂長達數百公里，主要能量集中在長週期地震波；傳統短週期芮氏規模量測在高規模處會飽和停在約 7~8 左右。",
                    "震矩規模 Mw 以地震矩 M₀ = μ A D 為物理基礎，能精準衡量超大斷層破裂的真實總能量。"
                  ],
                  conceptBasis: "芮氏規模飽和效應與震矩規模物理優勢。",
                  optionAnalysis: {
                    A: "正確，Mw 克服短週期飽和限制，準確反映超大地震真實能量。",
                    B: "芮氏規模原本即針對加州淺源近震設計，非只能測深源。",
                    C: "靠體感與災情評定的是修正麥卡利震度表，非震矩規模。",
                    D: "規模（不論 ML 或 Mw）皆為單次地震的單一數值，不隨測站距離變動。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q6",
                difficulty: "standard",
                isExtended: false,
                sourceTag: "海底磁異常成因",
                stem: "中洋脊湧出的玄武岩漿之所以能忠實記錄數百萬年前地球磁場的方向，其關鍵礦物物理過程為何？",
                options: [
                  { label: "A", text: "岩漿在 1200°C 液態時就已將地磁場永久固化鎖定" },
                  { label: "B", text: "當含磁鐵礦的玄武岩冷卻降至居里溫度（約 580°C）以下時，磁性礦物順著當時地磁場排列並永久鎖定為熱殘磁" },
                  { label: "C", text: "海水中的氯離子滲入玄武岩使其產生感應電流" },
                  { label: "D", text: "玄武岩每次遇到地磁倒轉時，其內部磁性方向都會立即跟著翻轉重設" }
                ],
                answer: "B",
                explanation: {
                  steps: [
                    "高於居里溫度時，熱擾動破壞磁疇排列，礦物呈順磁性無永久磁性。",
                    "冷卻降至居里溫度以下後，磁鐵礦磁疇沿當時地磁方向凍結為熱殘留磁性（TRM），此後即使地磁倒轉也不會改變已固化岩石的磁性紀錄。"
                  ],
                  conceptBasis: "居里溫度（~580°C）與玄武岩熱殘留磁性（TRM）。",
                  optionAnalysis: {
                    A: "1200°C 遠高於居里溫度，液態岩漿無法鎖定磁性。",
                    B: "正確，冷卻過居里溫度時鎖定當時地磁場方向為熱殘磁。",
                    C: "與海水氯離子感應電流無關。",
                    D: "若會立即跟著翻轉，海底就不會保留古老的正反極性磁條帶。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q7",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "地震波陰影帶 [超綱延伸]",
                stem: "[超綱延伸] 某全球性大地震發生後，位於震央距 Δ = 120° 的測站最可能記錄到下列何種地震波特徵？",
                options: [
                  { label: "A", text: "同時清楚收到直達 P 波與直達 S 波" },
                  { label: "B", text: "收到強烈直達 S 波，但完全收不到 P 波" },
                  { label: "C", text: "位於 P 波與 S 波雙重陰影帶內，收不到直達 P、S 波，但高靈敏測站可能收到穿過固態內核折射的微弱 PKIKP 波" },
                  { label: "D", text: "收到由莫氏不連續面折射抵達的強烈 Pn 波" }
                ],
                answer: "C",
                explanation: {
                  steps: [
                    "Δ = 120° 落在 S 波陰影帶（>103°）內，也落在 P 波陰影帶（103°–142°）內，故直達 P 波與 S 波皆無法抵達。",
                    "然而 1936 年雷曼女士正是在此區間觀測到經固態內核高速折射的微弱 PKIKP 波，進而證實固態內核存在。"
                  ],
                  conceptBasis: "P 波陰影帶（103°–142°）、S 波陰影帶（>103°）與固態內核 PKIKP 波。",
                  optionAnalysis: {
                    A: "120° 超過 103°，直達 P、S 波皆被外核阻擋或折偏。",
                    B: "液態外核完全阻絕 S 波，不可能在 120° 收到直達 S 波。",
                    C: "正確，120° 處於雙重陰影帶，僅可能偵測到內核折射之微弱 PKIKP 波。",
                    D: "Pn 波為區域地殼－上部地函折射波，僅適用於數百公里等級震央距。"
                  }
                }
              },
              {
                id: "earth-e2-2-u3-q8",
                difficulty: "advanced",
                isExtended: true,
                sourceTag: "古地磁傾角 [超綱延伸]",
                stem: "[超綱延伸] 某研究團隊在一塊古生代大陸玄武岩中測得其原始熱殘磁的古磁傾角為 I = −45°（磁力線向上仰 45°）。依據地心偶極磁場公式 tan I = 2 tan λ，可推論這塊玄武岩噴發冷卻當時位於哪一個半球與約略古緯度？（已知 tan 26.6° ≈ 0.5）",
                options: [
                  { label: "A", text: "北緯 45° 附近" },
                  { label: "B", text: "南緯 45° 附近" },
                  { label: "C", text: "北緯 26.6° 附近" },
                  { label: "D", text: "南緯 26.6° 附近" }
                ],
                answer: "D",
                explanation: {
                  steps: [
                    "代入偶極場古磁傾角公式：tan(−45°) = 2 tan λ ⇒ −1 = 2 tan λ。",
                    "解得 tan λ = −0.5 ⇒ λ ≈ −26.6°。",
                    "負號代表位於南半球（磁力線出地向上仰），即南緯 26.6° 附近。"
                  ],
                  conceptBasis: "地心偶極磁場公式 tan I = 2 tan λ（南半球磁傾角為負）。",
                  optionAnalysis: {
                    A: "漏除以 2 且正負號判反。",
                    B: "漏除以 2（誤以為磁傾角等於緯度）。",
                    C: "正負號判反，負磁傾角代表南半球而非北半球。",
                    D: "正確，tan λ = −0.5 對應南緯 26.6° 附近。"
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

