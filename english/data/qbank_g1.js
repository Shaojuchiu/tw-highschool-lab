/* 高一必修英文高密度原創閱讀測驗題組與確定性參數化文法產生器 — 108 課綱 */
(function () {
  const LABELS = ["A", "B", "C", "D"];

  /**
   * 確定性洗牌與選項組裝：保證正解精準均勻落於 A/B/C/D，且 4 選項嚴格互異
   */
  function buildOptions(correctObj, wrongObjs, variantIndex) {
    const ansPos = variantIndex % 4;
    const shift = Math.floor(variantIndex / 4) % 3;
    const rotatedWrongs = [
      wrongObjs[shift % 3],
      wrongObjs[(shift + 1) % 3],
      wrongObjs[(shift + 2) % 3]
    ];
    const items = [];
    let wIdx = 0;
    for (let i = 0; i < 4; i++) {
      if (i === ansPos) {
        items.push({ label: LABELS[i], text: String(correctObj.text), analysis: String(correctObj.analysis) });
      } else {
        const w = rotatedWrongs[wIdx++];
        items.push({ label: LABELS[i], text: String(w.text), analysis: String(w.analysis) });
      }
    }
    const options = items.map(function (it) {
      return { label: it.label, text: it.text };
    });
    const optionAnalysis = {};
    items.forEach(function (it) {
      optionAnalysis[it.label] = it.analysis;
    });
    return {
      options: options,
      answer: LABELS[ansPos],
      optionAnalysis: optionAnalysis
    };
  }

  /* ==================== 12 篇 100% 原創學測級英文閱讀文本（每單元 2 篇，每篇衍 3 題） ==================== */
  const PASSAGES = {
    u1P1: {
      title: "The Hidden Architecture of Bird Nests",
      meta: "原創自然科普長文｜約 220 字",
      blocks: [
        {
          label: "Passage",
          body: "To a casual observer, a bird's nest looks like a messy pile of twigs and dried grass thrown together by instinct. Structural engineers who examine nests under microscopes, however, see masterpieces of natural design. Weaverbirds in Africa, for instance, tie genuine slipknots and loops using long blades of grass, creating hanging baskets strong enough to withstand tropical storms. Even more fascinating is how many songbirds adjust their building materials as the seasons shift. In early spring, when nights remain chilly, sparrows line the inner cups of their nests with thick layers of animal fur and moss to trap body heat. By midsummer, the very same species switches to lighter plant fibers that allow warm air to escape, preventing chicks from overheating. Biologists once assumed that nest building was purely hardwired from birth, yet controlled aviary studies proved otherwise. Young male weaverbirds initially produce clumsy, lopsided structures that frequently collapse; only after several seasons of trial, observation, and adjustment do they master tight, symmetrical weaving. Far from being mindless mechanical routines, avian nests reflect a remarkable blend of innate skill, environmental awareness, and learned craftsmanship."
        }
      ]
    },
    u1P2: {
      title: "Dual Texts: Should High Schools Start Classes Later?",
      meta: "原創雙文本對讀（Text A / Text B）｜約 245 字",
      blocks: [
        {
          label: "Text A (Sleep Researcher's View)",
          body: "During adolescence, a natural biological shift delays the release of melatonin—the hormone that signals sleep—by nearly two hours. Asking sixteen-year-olds to sit alertly in a classroom at 7:30 a.m. is equivalent to forcing adults to take an exam at 5:30 a.m. Districts that moved school start times to 8:30 a.m. or later consistently report fewer tardy arrivals, higher math and reading scores, and a noticeable drop in teenage traffic accidents. Delaying the morning bell is not pampering students; it is simply aligning education with human biology."
        },
        {
          label: "Text B (School Administrator's View)",
          body: "While the sleep science is compelling, pushing the opening bell back an hour triggers a cascade of logistical headaches. Many suburban districts rely on a single fleet of buses to serve elementary, middle, and high schools in staggered shifts; rearranging routes can add millions of dollars in transportation costs. Furthermore, later dismissal times push sports practices and club rehearsals into darkness during winter months, leaving less time for part-time jobs or family responsibilities. Before mandating later starts, schools should explore lighter homework loads and stricter evening screen-time habits."
        }
      ]
    },
    u2P1: {
      title: "How Vertical Farms Are Redefining Urban Food Supply",
      meta: "原創科技農業長文｜約 225 字",
      blocks: [
        {
          label: "Passage",
          body: "Inside converted warehouses in Singapore, Rotterdam, and Taipei, rows of crisp lettuce and basil now grow twenty stories high under glowing pink LED lights. Known as vertical farms, these indoor facilities replace open soil and unpredictable weather with stacked hydroponic trays and computerized climate control. Because water is continuously filtered and recirculated through closed pipes, vertical farms consume up to ninety-five percent less water than conventional open-field agriculture and require zero chemical pesticides. Furthermore, since produce is harvested only a few kilometers from city supermarkets, transportation emissions drop sharply and leafy greens retain far more vitamins by the time they reach dinner tables. Over the past decade, billions of dollars have been invested in this promising sector. Nevertheless, vertical farming still faces a stubborn obstacle: electricity. Artificial lighting and air circulation demand enormous amounts of power, making indoor crops significantly more expensive than field-grown vegetables. For this reason, agricultural economists emphasize that vertical farms will not replace traditional rural farms anytime soon. Instead, once renewable energy becomes cheaper, indoor farming will serve as a reliable supplement for delicate greens in densely populated cities."
        }
      ]
    },
    u2P2: {
      title: "The Forgotten Pioneers of Early Weather Forecasting",
      meta: "原創科學史長文｜約 220 字",
      blocks: [
        {
          label: "Passage",
          body: "Before satellites orbited Earth and supercomputers modeled atmospheric pressure, predicting the next day's storm was often dismissed as guesswork. That began to change in the 1850s, largely through the determination of Robert FitzRoy, a former British naval captain who had once commanded HMS Beagle during Charles Darwin's famous voyage. Deeply shaken after a sudden gale wrecked hundreds of ships along the British coast in 1859, FitzRoy realized that storms did not appear out of nowhere; they moved predictably across regions. Using the newly built telegraph network, he organized coastal stations to wire daily barometric pressure and wind readings directly to London. By comparing incoming numbers on large charts, FitzRoy began issuing storm warnings to ports and publishing the world's first daily newspaper 'weather forecasts'—a term he himself coined to distinguish scientific projection from fortune-telling. Initially, many scholars mocked his efforts whenever a predicted storm missed its target, and funding was briefly cut after his death. Within two decades, however, maritime nations across the globe had adopted his telegraphic warning model, saving countless sailors' lives and laying the foundation for modern meteorology."
        }
      ]
    },
    u3P1: {
      title: "Why Boredom Might Be Your Brain's Secret Spark",
      meta: "原創心理生活長文｜約 220 字",
      blocks: [
        {
          label: "Passage",
          body: "Whenever we wait in line for coffee or ride an elevator for thirty seconds, our fingers instinctively reach for our smartphones. In a culture obsessed with constant stimulation, boredom is treated like a flaw to be eliminated immediately. Yet psychologists warn that banishing every quiet moment comes with an unexpected cost: it starves our creativity. In a widely cited British study, participants were first asked to perform a dull task—copying phone numbers from a directory—before brainstorming unusual uses for a pair of plastic cups. Remarkably, the bored group generated far more original ideas than participants who had skipped straight to the brainstorming phase. Neuroscientists explain that when external input drops, the brain activates its 'default mode network,' a system linked to daydreaming, autobiographical memory, and imaginative problem-solving. Although scrolling through short videos feels effortless, it floods our attention with passive input and prevents the mind from wandering freely. Therefore, experts recommend scheduling small pockets of screen-free stillness each day—such as taking a walk without headphones—to let the brain reset and connect scattered thoughts into fresh insights."
        }
      ]
    },
    u3P2: {
      title: "Dual Texts: The Debate Over Cashless Societies",
      meta: "原創雙文本對讀（Text A / Text B）｜約 240 字",
      blocks: [
        {
          label: "Text A (Digital Economy Advocate)",
          body: "Transitioning away from paper bills and heavy coins offers undeniable efficiency. Mobile payments speed up checkout lines, reduce the steep cost of printing and transporting physical currency, and make small-business accounting far simpler. Because every electronic transfer leaves an automatic audit trail, cashless ecosystems also curb tax evasion and street-level theft. In nations like Sweden, where fewer than ten percent of retail purchases involve cash, both merchants and young consumers enjoy faster, safer daily transactions."
        },
        {
          label: "Text B (Consumer Rights Researcher)",
          body: "Despite its convenience, eliminating physical cash risks leaving vulnerable groups behind. Elderly citizens, tourists without local bank accounts, and low-income workers who rely on cash wages can be excluded from basic services when shops display 'Card Only' signs. Moreover, digital payment grids depend entirely on electricity and internet servers; during major typhoons or cyberattacks, cash remains the only resilient backup. Finally, behavioral studies show that people spend noticeably more when tapping a phone than when physically handing over banknotes, because digital payments dull the psychological 'pain of paying.'"
        }
      ]
    },
    u4P1: {
      title: "Microplastics in the Clouds: A New Environmental Frontier",
      meta: "原創環境科普長文｜約 225 字",
      blocks: [
        {
          label: "Passage",
          body: "For years, environmental reports on plastic waste focused mainly on oceans, where drifting bottles and fishing nets harm marine wildlife. Recent atmospheric research conducted atop Mount Fuji and Mount Oyama in Japan, however, has revealed a startling new discovery: microplastics—plastic fragments smaller than five millimeters—are now circulating inside high-altitude clouds. Scientists who collected cloud water samples found nine distinct polymers, most of which originated from degraded packaging, synthetic clothing fibers, and worn car tires. How do these tiny particles climb thousands of meters into the sky? Researchers explain that ocean spray and strong surface winds lift microscopic fragments into the upper atmosphere, where intense ultraviolet light alters their surfaces so that they attract water vapor. Once coated in moisture, the particles can act as 'cloud condensation nuclei'—tiny seeds around which water droplets and ice crystals form. While the exact long-term climate impact remains under investigation, climatologists warn that airborne plastics could subtly alter rainfall patterns and accelerate snowmelt when deposited on glaciers. Addressing plastic pollution, it turns out, is no longer just an ocean cleanup challenge; it is an atmospheric issue as well."
        }
      ]
    },
    u4P2: {
      title: "The Library of Things: Borrowing Instead of Buying",
      meta: "原創生活文化長文｜約 220 字",
      blocks: [
        {
          label: "Passage",
          body: "Think about the electric drill sitting in a closet somewhere in your home. Consumer surveys estimate that the average household power drill is used for fewer than fifteen minutes over its entire lifetime, yet millions of families purchase their own. To tackle this quiet form of waste, communities from Portland to Berlin—and increasingly in Taiwan—have launched 'Libraries of Things,' neighborhood hubs where members borrow rarely used items just as they would borrow novels. Shelves that once held only books now display sewing machines, camping tents, thermal cameras for spotting home heat leaks, and even cake pans shaped like castles. Beyond saving residents money and precious apartment storage space, tool libraries foster unexpected social ties. Volunteers who run the checkout desks often host weekend repair workshops, teaching neighbors how to mend torn jackets or fix wobbly chairs rather than tossing them into landfills. Critics initially doubted whether borrowers would return expensive gadgets undamaged, yet most libraries report return rates above ninety-eight percent. By shifting the focus from private ownership to shared access, these hubs prove that living sustainably can enrich community life rather than diminish it."
        }
      ]
    },
    u5P1: {
      title: "Why Bilingual Brains Handle Switching Tasks Better",
      meta: "原創腦科學與語言長文｜約 225 字",
      blocks: [
        {
          label: "Passage",
          body: "A century ago, many educators worried that raising children with two languages would confuse their young minds and slow down academic development. Modern brain imaging has completely overturned that outdated assumption. Neuroscientists now know that when a bilingual person speaks one language, the other language does not simply shut off; instead, both linguistic systems remain simultaneously active in the brain. To prevent words from mixing accidentally, the brain's prefrontal cortex—the control center responsible for attention and decision-making—must continuously monitor context and suppress the unused language. This lifelong mental workout strengthens what psychologists call 'executive function,' the ability to filter out distractions, hold multiple rules in mind, and shift smoothly between competing tasks. Interestingly, studies show that bilinguals do not necessarily score higher on pure vocabulary tests in a single language than monolinguals; however, they consistently outperform monolingual peers on cognitive flexibility puzzles. Even more encouraging is evidence from medical records suggesting that lifelong bilingualism may delay the noticeable symptoms of age-related memory decline by several years. Whether acquired in childhood or practiced diligently as an adult, juggling two languages appears to keep the brain remarkably resilient."
        }
      ]
    },
    u5P2: {
      title: "The Mystery of the Singing Sand Dunes",
      meta: "原創自然奇觀長文｜約 215 字",
      blocks: [
        {
          label: "Passage",
          body: "Travelers crossing certain deserts in Morocco, Oman, or western China occasionally witness an eerie acoustic phenomenon: as wind sweeps across a steep dune or footsteps trigger a small sand avalanche, the desert begins to hum like a distant cello or a low-flying propeller plane. Recorded as far back as Marco Polo's thirteenth-century journals, these 'booming dunes' puzzled geologists for centuries because most desert dunes remain completely silent. It was not until physicists conducted controlled friction experiments in the early 2000s that the secret finally emerged. For a dune to sing, three strict conditions must align: the sand grains must be remarkably uniform in size—around two hundred micrometers wide—their surfaces must be smooth and coated with a thin layer of silica glaze, and the air must be bone-dry. When millions of these nearly identical grains slide together in a synchronized wave, the tiny collisions between grains amplify into a single steady musical pitch that can be heard kilometers away. If rain dampens the sand even slightly, the grains stick together and the desert instantly falls mute—a fragile symphony tuned entirely by grain size and weather."
        }
      ]
    },
    u6P1: {
      title: "How Color Choices Quietly Shape Our Appetite",
      meta: "原創消費心理長文｜約 220 字",
      blocks: [
        {
          label: "Passage",
          body: "Before a single bite touches our tongue, our eyes have already decided whether a meal looks appetizing. Food psychologists have long studied how plate colors, restaurant lighting, and packaging hues subtly steer our eating habits. In one famous nutrition experiment, diners serving themselves pasta with red tomato sauce took nearly twenty percent more food when given red plates than when handed white ones. Researchers attribute this to 'color contrast': when food blends into the plate, our brains underestimate portion size, whereas high contrast makes each scoop stand out clearly. Warm colors like red and orange also stimulate excitement and slightly raise heart rates, which explains why fast-food chains favor those shades to encourage quick ordering and brisk table turnover. By contrast, natural blue foods are exceedingly rare in nature, and evolutionary biologists suggest that our brains subconsciously associate blue hues with spoilage or toxicity—making blue the most effective appetite suppressant among colors. Understanding these visual cues does not require expensive kitchen renovations; simply serving snacks on smaller, high-contrast dishes can help people feel satisfied while consuming noticeably fewer calories."
        }
      ]
    },
    u6P2: {
      title: "Dual Texts: Reintroducing Wolves to National Parks",
      meta: "原創雙文本對讀（Text A / Text B）｜約 245 字",
      blocks: [
        {
          label: "Text A (Conservation Biologist)",
          body: "When gray wolves were reintroduced to Yellowstone National Park in 1995 after a seventy-year absence, ecologists observed a dramatic 'trophic cascade.' Previously, unchecked elk herds had overgrazed willow and aspen saplings along riverbanks, leaving soil exposed to erosion. Once wolves returned, elk stayed on the move and avoided narrow valleys. Within a decade, riverbank trees rebounded, beavers returned to build dams, and songbird populations multiplied. Restoring a single apex predator proved far more effective at healing the ecosystem than any human engineering project could have been."
        },
        {
          label: "Text B (Local Rancher Association Representative)",
          body: "While urban nature lovers celebrate wolf recovery from afar, rural families living along park borders bear the real financial burden. Wolves do not respect invisible park boundaries; packs regularly wander onto private pastures and prey on cattle and sheep. Although government agencies offer compensation for verified kills, ranchers argue that finding proof in rugged terrain is difficult and that stressed livestock lose weight even when not directly attacked. Wildlife conservation can only succeed in the long run if policymakers pair ecological goals with fair, rapid support for neighboring agricultural communities."
        }
      ]
    }
  };

  /* ==================== staticByUnit：每單元 6 題（共 36 題，100% 附長文，A/B/C/D 精準 9/9/9/9） ==================== */
  const staticByUnit = {
    /* ---------- Unit 1 (en1-1-u1): A2, B2, C1, D1 ---------- */
    "en1-1-u1": [
      {
        id: "en-en1-1-u1-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度素養閱讀",
        passage: PASSAGES.u1P1,
        stem: "What is the main idea of the passage \"The Hidden Architecture of Bird Nests\"?",
        options: [
          { label: "A", text: "Bird nests are not crude accidental piles, but sophisticated structures combining instinct, seasonal adaptation, and learned skill." },
          { label: "B", text: "African weaverbirds are the only bird species capable of surviving tropical storms." },
          { label: "C", text: "Sparrows prefer building nests in midsummer because animal fur is easier to find then." },
          { label: "D", text: "Structural engineers plan to replace human bridges with giant hanging grass baskets." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "運用 Skimming 檢視首段轉折與末句結論：首句破除鳥巢是雜亂草堆的刻板印象，末句總結鳥巢結合先天本能、環境感知與後天學習工藝。",
            "對照選項，找出最完整涵蓋全文觀點的主旨句。"
          ],
          conceptBasis: "Skimming 略讀與全文主旨歸納。",
          optionAnalysis: {
            A: "正確：完整整合結構設計、季節材料調整與幼鳥後天學習三大重點。",
            B: "錯誤：織布鳥只是首段舉例，文中未宣稱牠們是唯一能抵禦暴風的鳥類。",
            C: "錯誤：原文說麻雀是在「早春（early spring）」用毛皮保溫，盛夏則改用透氣植物纖維。",
            D: "錯誤：文中完全未提及用草籃取代人類橋樑。"
          }
        }
      },
      {
        id: "en-en1-1-u1-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度素養閱讀",
        passage: PASSAGES.u1P1,
        stem: "How did controlled aviary studies challenge biologists' earlier assumption about nest building?",
        options: [
          { label: "A", text: "They showed that female weaverbirds refuse to use grass blades in spring." },
          { label: "B", text: "They revealed that young weaverbirds build clumsy nests at first and improve only through practice and observation." },
          { label: "C", text: "They proved that songbirds cannot tell the difference between cold and warm weather." },
          { label: "D", text: "They demonstrated that bird nests collapse whenever structural engineers touch them." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "以 Scanning 定位 controlled aviary studies。",
            "原文指出過去生物學家以為築巢純屬天生硬編碼（purely hardwired），但研究顯示年輕雄性織布鳥起初築的巢笨拙歪斜且易塌，需經數季嘗試、觀察與調整才臻熟練。"
          ],
          conceptBasis: "Scanning 定位實驗證據與反駁舊觀點。",
          optionAnalysis: {
            A: "錯誤：文中未提及雌性織布鳥拒絕使用草葉。",
            B: "正確：精準對應年輕織布鳥初期築巢笨拙，須透過經驗與觀察精進，推翻純本能假說。",
            C: "錯誤：麻雀隨季節更換內襯材料，正好證明鳥類能感知溫度變化。",
            D: "錯誤：原文未提及人為觸碰導致鳥巢倒塌。"
          }
        }
      },
      {
        id: "en-en1-1-u1-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度素養閱讀",
        passage: PASSAGES.u1P1,
        stem: "Why do sparrows switch from animal fur and moss to lighter plant fibers in midsummer?",
        options: [
          { label: "A", text: "Because animal fur becomes too slippery to tie slipknots during rainy seasons." },
          { label: "B", text: "Because lighter plant fibers are stronger against tropical hurricanes." },
          { label: "C", text: "To let warm air escape so that their chicks do not overheat." },
          { label: "D", text: "Because moss is poisonous to newborn chicks once temperatures rise." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀定位 sparrows 與 midsummer。",
            "原文明確寫道：switches to lighter plant fibers that allow warm air to escape, preventing chicks from overheating。"
          ],
          conceptBasis: "科普文本因果與目的細節定位。",
          optionAnalysis: {
            A: "錯誤：打滑結（slipknots）是織布鳥的技巧，且文中未提毛皮變滑。",
            B: "錯誤：抵禦熱帶暴風是織布鳥吊巢的特性，非麻雀夏季換材主因。",
            C: "正確：直接對應讓熱氣散出、避免雛鳥過熱（preventing chicks from overheating）。",
            D: "錯誤：文中未提及苔蘚有毒。"
          }
        }
      },
      {
        id: "en-en1-1-u1-r4",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀測驗",
        passage: PASSAGES.u1P2,
        stem: "What is the main point of disagreement between Text A and Text B?",
        options: [
          { label: "A", text: "Text A denies that teenagers need sleep, whereas Text B insists on 8:30 a.m. bells." },
          { label: "B", text: "Text A focuses on elementary bus routes, whereas Text B studies melatonin levels." },
          { label: "C", text: "Both texts agree that morning classes should begin at 5:30 a.m. for all grades." },
          { label: "D", text: "Text A argues that biology justifies later school start times, whereas Text B highlights practical costs and scheduling drawbacks." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "比較雙文本立場：Text A 從青少年褪黑激素生理時鐘切入，主張延後上學可降遲到、升成績與減車禍；Text B 雖承認睡眠科學，但強調校車調度成本、冬季天黑社團練習與家庭時間受擠壓。",
            "找出最精準概括兩方核心分歧的選項。"
          ],
          conceptBasis: "Text A / Text B 雙文本立場對比。",
          optionAnalysis: {
            A: "錯誤：兩篇立場恰好完全說反。",
            B: "錯誤：褪黑激素在 Text A，校車路線在 Text B，兩者張冠李戴。",
            C: "錯誤：5:30 a.m. 只是 Text A 用來比喻大人被迫早起考試的類比，非兩者共識。",
            D: "正確：精準概括 Text A（生理依據支持延後）與 Text B（實務經費與排程衝擊）之核心分歧。"
          }
        }
      },
      {
        id: "en-en1-1-u1-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀測驗",
        passage: PASSAGES.u1P2,
        stem: "Which of the following is NOT listed in Text B as a challenge of pushing back the high school opening bell?",
        options: [
          { label: "A", text: "Higher rates of teenage traffic accidents in the morning." },
          { label: "B", text: "Significantly higher bus transportation expenses for suburban districts." },
          { label: "C", text: "Winter sports practices and club rehearsals being pushed into darkness." },
          { label: "D", text: "Reduced time available for students' part-time jobs or family duties." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "題目要求選出 Text B「未列出（NOT listed）」的挑戰。",
            "檢查 Text A 與 Text B：青少年車禍減少是 Text A 提出的延後上學「好處」，而非 Text B 所列之挑戰。"
          ],
          conceptBasis: "雙文本反向細節題（NOT listed）精準歸屬檢核。",
          optionAnalysis: {
            A: "正確（本項敘述錯誤／不符合文意）：Text A 指出延後上學會「降低」青少年車禍，Text B 並未稱延後會增加車禍。",
            B: "不選（本項符合文意）：Text B 明確提到 rearranging routes can add millions of dollars in transportation costs。",
            C: "不選（本項符合文意）：Text B 明確指出 push sports practices and club rehearsals into darkness during winter months。",
            D: "不選（本項符合文意）：Text B 提到 leaving less time for part-time jobs or family responsibilities。"
          }
        }
      },
      {
        id: "en-en1-1-u1-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "進階雙文本推論題",
        passage: PASSAGES.u1P2,
        stem: "[超綱延伸] What alternative solutions does the author of Text B propose instead of immediately mandating later school start times?",
        options: [
          { label: "A", text: "Canceling all winter sports practices and selling the district's bus fleet." },
          { label: "B", text: "Reducing homework volume and encouraging stricter limits on evening screen use." },
          { label: "C", text: "Giving melatonin supplements to sixteen-year-olds before 7:30 a.m. classes." },
          { label: "D", text: "Moving elementary school classes to 5:30 a.m. so high schools can start later." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 末句建議：Before mandating later starts, schools should explore lighter homework loads and stricter evening screen-time habits。",
            "對照同義改寫：lighter homework loads = reducing homework volume；stricter evening screen-time habits = stricter limits on evening screen use。"
          ],
          conceptBasis: "雙文本解決方案定位與高階同義轉換（Paraphrasing）。",
          optionAnalysis: {
            A: "錯誤：Text B 擔憂社團與校車成本，並未建議取消運動或賣掉校車。",
            B: "正確：精準同義改寫 Text B 末句提出的兩項替代方案。",
            C: "錯誤：兩篇皆未提議服用褪黑激素補充劑。",
            D: "錯誤：文中完全未提議讓國小五點半上課。"
          }
        }
      }
    ],

    /* ---------- Unit 2 (en1-1-u2): C2, D2, A1, B1 ---------- */
    "en1-1-u2": [
      {
        id: "en-en1-1-u2-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度科技閱讀",
        passage: PASSAGES.u2P1,
        stem: "According to the passage, what is the biggest remaining challenge for vertical farms?",
        options: [
          { label: "A", text: "Shortage of chemical pesticides needed to protect indoor lettuce." },
          { label: "B", text: "Lack of tall warehouses in cities like Singapore and Rotterdam." },
          { label: "C", text: "High electricity consumption for artificial lighting and air circulation, which raises crop prices." },
          { label: "D", text: "Excessive water usage compared to conventional open-field farming." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀轉折詞 Nevertheless 與 obstacle。",
            "原文指出 vertical farming still faces a stubborn obstacle: electricity，人工照明與空氣循環耗電龐大，導致價格偏高。"
          ],
          conceptBasis: "科技報導轉折句（Nevertheless）與關鍵瓶頸定位。",
          optionAnalysis: {
            A: "錯誤：原文指出垂直農場「零化學農藥（require zero chemical pesticides）」。",
            B: "錯誤：文中已指出新加坡、鹿特丹與台北均利用改建倉庫運作，非缺少倉庫。",
            C: "正確：精準對應照明與循環耗電龐大、拉高蔬菜售價之核心瓶頸。",
            D: "錯誤：垂直農場比傳統農法「省水高達 95%（ninety-five percent less water）」。"
          }
        }
      },
      {
        id: "en-en1-1-u2-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度科技閱讀",
        passage: PASSAGES.u2P1,
        stem: "How do agricultural economists view the future role of vertical farms?",
        options: [
          { label: "A", text: "They will completely replace all rural farms within the next five years." },
          { label: "B", text: "They will be abandoned once supermarkets stop selling leafy greens." },
          { label: "C", text: "They will only be used to grow heavy grain crops like wheat and rice." },
          { label: "D", text: "They will complement traditional farming by supplying delicate greens to dense cities once clean energy gets cheaper." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "掃讀末兩句 agricultural economists。",
            "原文說明垂直農場短期內不會取代傳統農田，而是在再生能源降價後，作為人口稠密都市嬌嫩葉菜的可靠補充（a reliable supplement for delicate greens）。"
          ],
          conceptBasis: "專家觀點定位與詞彙同義對應（complement = serve as a supplement）。",
          optionAnalysis: {
            A: "錯誤：原文明確說 will not replace traditional rural farms anytime soon。",
            B: "錯誤：文中未提及超市停賣葉菜或放棄垂直農場。",
            C: "錯誤：原文聚焦於萵苣、羅勒等 delicate greens，未提及小麥或稻米。",
            D: "正確：精準對應待再生能源降價後，作為都市葉菜供應的互補角色。"
          }
        }
      },
      {
        id: "en-en1-1-u2-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度科技閱讀",
        passage: PASSAGES.u2P1,
        stem: "Why do leafy greens from vertical farms often retain more vitamins than field-grown produce?",
        options: [
          { label: "A", text: "They are harvested very close to city supermarkets, shortening transit time." },
          { label: "B", text: "Pink LED lights inject extra vitamin pills directly into the roots." },
          { label: "C", text: "They are grown in deep mountain soil rich in volcanic minerals." },
          { label: "D", text: "Closed pipes freeze the vegetables immediately after planting." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "掃讀關鍵字 retain far more vitamins。",
            "原文第四句指出：since produce is harvested only a few kilometers from city supermarkets, transportation emissions drop sharply and leafy greens retain far more vitamins。"
          ],
          conceptBasis: "因果連接詞（since）細節掃讀。",
          optionAnalysis: {
            A: "正確：因產地距市區超市僅數公里，大幅縮短運輸時間，得以保留更多維生素。",
            B: "錯誤：文中未提及 LED 燈注入維生素藥丸。",
            C: "錯誤：垂直農場採水耕盤（hydroponic trays），不用土壤。",
            D: "錯誤：密閉水管是用來過濾循環水分，並非冷凍蔬菜。"
          }
        }
      },
      {
        id: "en-en1-1-u2-r4",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "科學史素養閱讀",
        passage: PASSAGES.u2P2,
        stem: "What tragic event motivated Robert FitzRoy to organize a coastal storm-warning network?",
        options: [
          { label: "A", text: "Charles Darwin's ship sank during a voyage across the Pacific Ocean." },
          { label: "B", text: "A sudden violent gale wrecked hundreds of ships along the British coast in 1859." },
          { label: "C", text: "A telegraph station in London was destroyed by a winter earthquake." },
          { label: "D", text: "Scholars banned newspapers from printing shipping schedules." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵詞 Deeply shaken 與 1859。",
            "原文第三句指出：Deeply shaken after a sudden gale wrecked hundreds of ships along the British coast in 1859, FitzRoy realized...。"
          ],
          conceptBasis: "科學史事件起因定位。",
          optionAnalysis: {
            A: "錯誤：小獵犬號（HMS Beagle）並未在太平洋沉沒，只是介紹 FitzRoy 的過往經歷。",
            B: "正確：1859 年一場突如其來的狂風在英國海岸摧毀數百艘船，促使他建立預警網。",
            C: "錯誤：文中未提及地震摧毀電報站。",
            D: "錯誤：文中未提及禁止報紙刊登船期。"
          }
        }
      },
      {
        id: "en-en1-1-u2-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "科學史素養閱讀",
        passage: PASSAGES.u2P2,
        stem: "Why did FitzRoy coin the term 'weather forecast'?",
        options: [
          { label: "A", text: "To sell more copies of Charles Darwin's scientific journals." },
          { label: "B", text: "To hide the fact that his predictions relied on telegraph wires." },
          { label: "C", text: "To separate scientific weather projection from superstitious fortune-telling." },
          { label: "D", text: "To replace the British navy's official maritime maps." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀關鍵詞 coined。",
            "原文第五句破折號後明確說明：a term he himself coined to distinguish scientific projection from fortune-telling。"
          ],
          conceptBasis: "破折號補充說明細節判讀與同義詞轉換（distinguish...from = separate...from）。",
          optionAnalysis: {
            A: "錯誤：與達爾文期刊銷售無關。",
            B: "錯誤：他公開運用電報站回傳氣壓與風速數據，無須隱瞞。",
            C: "正確：精準對應原文區分「科學推估」與「占卜算命（fortune-telling）」之目的。",
            D: "錯誤：文中未提及取代海軍海圖。"
          }
        }
      },
      {
        id: "en-en1-1-u2-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "進階科學史與時態題",
        passage: PASSAGES.u2P2,
        stem: "[超綱延伸] What does the past perfect verb \"had adopted\" in the final sentence (\"Within two decades, however, maritime nations across the globe had adopted his telegraphic warning model\") emphasize?",
        options: [
          { label: "A", text: "Maritime nations are only beginning to test FitzRoy's telegraph model today." },
          { label: "B", text: "FitzRoy's warning model was permanently rejected by all countries outside Britain." },
          { label: "C", text: "Telegraph networks had already disappeared before FitzRoy was born." },
          { label: "D", text: "Global adoption of his warning system was already completed by the end of that twenty-year period after his death." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "分析時間基準點：前句談及 FitzRoy 逝世後經費一度被砍（過去事件），末句以 Within two decades（在他過世後的二十年內）設立過去基準點。",
            "使用過去完成式 had adopted，強調截至該二十年期限前，全球航海國家「就已經完成採用」他的電報預警模式。"
          ],
          conceptBasis: "過去完成式（had + p.p.）在歷史敘事中標記「截至過去某時點已完成」的語用功能。",
          optionAnalysis: {
            A: "錯誤：had adopted 指十九世紀過去已完成的事件，非今日才開始測試。",
            B: "錯誤：與全球航海國家皆採用之事實完全相反。",
            C: "錯誤：電報網是在 1850 年代新建，正逢 FitzRoy 活躍時期。",
            D: "正確：精準解讀過去完成式搭配 Within two decades 所強調的「在過去基準點前即已全面完成」。"
          }
        }
      }
    ],

    /* ---------- Unit 3 (en1-1-u3): A2, B2, C1, D1 ---------- */
    "en1-1-u3": [
      {
        id: "en-en1-1-u3-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度心理閱讀",
        passage: PASSAGES.u3P1,
        stem: "In the British study mentioned in the passage, what did participants who copied phone numbers before brainstorming achieve?",
        options: [
          { label: "A", text: "They came up with noticeably more creative uses for plastic cups than the non-bored group." },
          { label: "B", text: "They memorized the entire phone directory faster than smartphone users." },
          { label: "C", text: "They fell asleep during the experiment and failed to finish the task." },
          { label: "D", text: "They proved that watching short videos boosts imaginative problem-solving." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "掃讀定位 British study 與 phone numbers。",
            "原文指出先抄寫電話號碼的無聊組（the bored group）在發想塑膠杯非尋常用途時，產出的原創點子遠多於直接開始腦力激盪的對照組。"
          ],
          conceptBasis: "心理實驗組別與結果細節定位。",
          optionAnalysis: {
            A: "正確：精準對應原文 generated far more original ideas。",
            B: "錯誤：實驗並未測量背誦電話簿速度。",
            C: "錯誤：文中未提及受試者睡著。",
            D: "錯誤：原文指出滑短影音反而會阻礙大腦自由漫遊，與本敘述相反。"
          }
        }
      },
      {
        id: "en-en1-1-u3-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度心理閱讀",
        passage: PASSAGES.u3P1,
        stem: "According to neuroscientists in the passage, why does scrolling through short videos hinder creativity?",
        options: [
          { label: "A", text: "It permanently erases autobiographical memories stored in the brain." },
          { label: "B", text: "It floods attention with passive external input, stopping the default mode network from letting the mind wander." },
          { label: "C", text: "It forces people to copy phone numbers while standing in coffee lines." },
          { label: "D", text: "It requires too much physical effort from the fingers." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 short videos 與 default mode network。",
            "原文說明外部輸入降低時大腦會啟動預設模式網路（連結白日夢與創意解題），但滑短影音以被動輸入填滿注意力，阻礙思緒自由漫遊（prevents the mind from wandering freely）。"
          ],
          conceptBasis: "因果與對比機制閱讀理解。",
          optionAnalysis: {
            A: "錯誤：文中未說短影音會永久抹除自傳記憶。",
            B: "正確：精準對應被動輸入佔滿注意力、抑制預設模式網路自由漫遊。",
            C: "錯誤：抄電話號碼是英國研究中的無聊任務，非滑手機的後果。",
            D: "錯誤：原文稱滑短影音 feels effortless（感覺毫不費力）。"
          }
        }
      },
      {
        id: "en-en1-1-u3-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度心理閱讀",
        passage: PASSAGES.u3P1,
        stem: "What practical habit do experts recommend at the end of the passage?",
        options: [
          { label: "A", text: "Deleting all phone numbers from personal directories." },
          { label: "B", text: "Listening to fast-paced podcasts whenever riding an elevator." },
          { label: "C", text: "Setting aside brief screen-free quiet moments each day, like walking without headphones." },
          { label: "D", text: "Working nonstop without breaks to keep external input high." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位末句專家建議（Therefore, experts recommend...）。",
            "原文建議每天安排小段無螢幕的安靜時光，例如不戴耳機散步（taking a walk without headphones）。"
          ],
          conceptBasis: "結論句（Therefore）建議事項定位。",
          optionAnalysis: {
            A: "錯誤：與建議內容完全無關。",
            B: "錯誤：戴耳機聽播客仍屬持續外部刺激，與無耳機散步相反。",
            C: "正確：精準同義改寫 scheduling small pockets of screen-free stillness each day。",
            D: "錯誤：與文章提倡適度放空、降低外部刺激的主旨相反。"
          }
        }
      },
      {
        id: "en-en1-1-u3-r4",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀測驗",
        passage: PASSAGES.u3P2,
        stem: "Which of the following is mentioned in Text A as a benefit of moving toward a cashless society?",
        options: [
          { label: "A", text: "It keeps payment systems operating smoothly even when power grids fail." },
          { label: "B", text: "It helps shoppers spend less money by increasing the psychological pain of paying." },
          { label: "C", text: "It guarantees that tourists without local bank accounts receive discounts." },
          { label: "D", text: "It lowers currency printing costs and creates an automatic audit trail that helps curb tax evasion." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "聚焦 Text A 所列舉之優點：結帳加速、降低印製與運送現鈔成本、簡化記帳、自動稽核軌跡有助遏止逃漏稅與街頭竊盜。",
            "剔除屬於 Text B 論點或與原文相反的選項。"
          ],
          conceptBasis: "雙文本論點精準歸屬（Text A 優點清單）。",
          optionAnalysis: {
            A: "錯誤：Text B 指出停電或網攻時數位支付會癱瘓，現金才是備援。",
            B: "錯誤：Text B 指出數位支付會「降低」付錢痛感、使人花更多錢。",
            C: "錯誤：Text B 指出無當地帳戶的遊客反而可能被排除在外。",
            D: "正確：精準對應 Text A 的 reduce the steep cost of printing 與 automatic audit trail... curb tax evasion。"
          }
        }
      },
      {
        id: "en-en1-1-u3-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀測驗",
        passage: PASSAGES.u3P2,
        stem: "According to Text B, why do consumers tend to spend more when paying with a smartphone than with paper bills?",
        options: [
          { label: "A", text: "Tapping a phone weakens the psychological 'pain of paying' felt when physically handing over cash." },
          { label: "B", text: "Mobile payment apps secretly charge higher prices than 'Card Only' signs advertise." },
          { label: "C", text: "Sweden requires consumers to tip ten percent on every electronic transaction." },
          { label: "D", text: "Cyberattacks automatically duplicate digital payments during typhoons." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "掃讀 Text B 末句 behavioral studies。",
            "原文指出：people spend noticeably more when tapping a phone than when physically handing over banknotes, because digital payments dull the psychological 'pain of paying.'。"
          ],
          conceptBasis: "雙文本行為心理原因定位與同義替換（dull = weaken）。",
          optionAnalysis: {
            A: "正確：weakens 精準對應原文動詞 dull（鈍化、減弱付錢的心理痛感）。",
            B: "錯誤：文中未提及軟體偷偷加價。",
            C: "錯誤：瑞典的 10% 是指現金交易佔比不到一成，非強制小費。",
            D: "錯誤：文中未提及網攻會自動重複扣款。"
          }
        }
      },
      {
        id: "en-en1-1-u3-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "進階雙文本語法與推論題",
        passage: PASSAGES.u3P2,
        stem: "[超綱延伸] In Text B, the author begins with \"Despite its convenience, eliminating physical cash risks leaving vulnerable groups behind.\" Which grammatical statement about this sentence is TRUE?",
        options: [
          { label: "A", text: "\"Despite\" can be replaced directly by \"Although\" without changing \"its convenience.\"" },
          { label: "B", text: "\"eliminating\" acts as the gerund subject of the sentence, and \"risks\" is followed by the gerund \"leaving.\"" },
          { label: "C", text: "\"leaving\" is a finite main verb, so \"risks\" should be deleted." },
          { label: "D", text: "\"its convenience\" is a complete independent clause containing a subject and verb." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "拆解全句結構：Despite its convenience（介系詞片語作讓步狀語）；eliminating physical cash（動名詞片語當單數主詞）；risks（單數主要動詞）；leaving vulnerable groups behind（risk + V-ing 動名詞受詞）。",
            "檢核四個文法陳述之正確性。"
          ],
          conceptBasis: "介系詞 Despite、動名詞當主詞與動詞 risk + V-ing 搭配結構。",
          optionAnalysis: {
            A: "錯誤：Although 為連接詞後必接完整子句，不可直接接名詞片語 its convenience。",
            B: "正確：eliminating 為動名詞主詞，risk 屬固定接 V-ing 的動詞，故後接動名詞 leaving。",
            C: "錯誤：leaving 是受詞位置的動名詞，非限定動詞，不可刪去主要動詞 risks。",
            D: "錯誤：its convenience 僅是名詞片語，無動詞，非完整子句。"
          }
        }
      }
    ],

    /* ---------- Unit 4 (en1-2-u1): C2, D2, A1, B1 ---------- */
    "en1-2-u1": [
      {
        id: "en-en1-2-u1-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度環保閱讀",
        passage: PASSAGES.u4P1,
        stem: "What surprising discovery did scientists make while analyzing cloud water atop Mount Fuji and Mount Oyama?",
        options: [
          { label: "A", text: "High-altitude clouds completely destroy synthetic clothing fibers within minutes." },
          { label: "B", text: "Ocean fishing nets can float up to mountain peaks during calm weather." },
          { label: "C", text: "Nine different types of microplastic polymers are circulating inside high-altitude clouds." },
          { label: "D", text: "Ultraviolet light turns airborne microplastics into harmless oxygen." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀定位 Mount Fuji and Mount Oyama。",
            "原文第二、三句指出：microplastics are now circulating inside high-altitude clouds，且採樣發現九種不同聚合物（nine distinct polymers）。"
          ],
          conceptBasis: "科普研究發現細節定位。",
          optionAnalysis: {
            A: "錯誤：文中未說雲層會摧毀合成纖維，反而指出微塑膠源自合成衣物纖維等。",
            B: "錯誤：飄升的是小於五毫米的微塑膠碎片，非整張漁網。",
            C: "正確：精準對應在富士山與大山高空雲層水樣中發現九種不同微塑膠聚合物。",
            D: "錯誤：紫外線是改變微塑膠表面使其更易吸附水氣，非轉為無害氧氣。"
          }
        }
      },
      {
        id: "en-en1-2-u1-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度環保閱讀",
        passage: PASSAGES.u4P1,
        stem: "How can airborne microplastics potentially influence weather and climate, according to the passage?",
        options: [
          { label: "A", text: "They block surface winds from blowing across the Pacific Ocean." },
          { label: "B", text: "They absorb all ultraviolet radiation so glaciers grow thicker." },
          { label: "C", text: "They prevent water droplets from forming inside any mountain cloud." },
          { label: "D", text: "They can act as cloud condensation nuclei, potentially altering rainfall patterns and speeding up glacier snowmelt." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "掃讀定位 cloud condensation nuclei 與 climate impact。",
            "原文指出經紫外線作用後微塑膠會吸引水氣成為雲凝結核，可能改變降雨型態並在沉降於冰河時加速融雪（accelerate snowmelt）。"
          ],
          conceptBasis: "科普因果機制追蹤與細節整合。",
          optionAnalysis: {
            A: "錯誤：微塑膠是被地面強風吹上高空，並非阻擋強風。",
            B: "錯誤：原文說可能「加速融雪」，非使冰河變厚。",
            C: "錯誤：它們反而扮演雲凝結核（水滴與冰晶形成的種子），非阻止水滴形成。",
            D: "正確：完整對應雲凝結核角色、改變降雨型態與加速冰河融雪。"
          }
        }
      },
      {
        id: "en-en1-2-u1-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度環保閱讀",
        passage: PASSAGES.u4P1,
        stem: "In the passage, what does the phrase \"cloud condensation nuclei\" refer to?",
        options: [
          { label: "A", text: "Microscopic particles around which water droplets and ice crystals form." },
          { label: "B", text: "Electronic weather sensors installed on Japanese mountain peaks." },
          { label: "C", text: "Thick layers of ocean foam that trap plastic bottles near beaches." },
          { label: "D", text: "Heavy hailstones produced by worn car tires on highways." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "利用破折號（—）定義線索解讀專有名詞。",
            "原文明確於破折號後解釋：'cloud condensation nuclei'—tiny seeds around which water droplets and ice crystals form。"
          ],
          conceptBasis: "破折號定義線索與介系詞＋which 關係子句解讀。",
          optionAnalysis: {
            A: "正確：直接對應破折號後的英文定義（水滴與冰晶圍繞其形成的微小顆粒種子）。",
            B: "錯誤：並非電子感測器。",
            C: "錯誤：並非海灘泡沫。",
            D: "錯誤：磨損輪胎只是微塑膠來源之一，非冰雹。"
          }
        }
      },
      {
        id: "en-en1-2-u1-r4",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "生活文化素養閱讀",
        passage: PASSAGES.u4P2,
        stem: "Why does the author mention the statistic that an average household power drill is used for fewer than fifteen minutes in its lifetime?",
        options: [
          { label: "A", text: "To warn readers that modern electric drills break down too quickly." },
          { label: "B", text: "To illustrate how private ownership of rarely used tools creates unnecessary waste and motivates 'Libraries of Things.'" },
          { label: "C", text: "To argue that families should never attempt to repair furniture at home." },
          { label: "D", text: "To prove that Berlin residents buy more tools than people in Portland." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "閱讀首段一至三句的修辭脈絡：先提出電鑽終生使用不到 15 分鐘卻家家戶戶都買，接著以 \"To tackle this quiet form of waste\" 引出「物品圖書館」的誕生。",
            "可知該數據旨在突顯「鮮少使用物品卻各自購買」所造成的隱性浪費。"
          ],
          conceptBasis: "段落舉例功能（Author's Purpose）判讀。",
          optionAnalysis: {
            A: "錯誤：使用時間短是因為家庭平常很少需要鑽孔，非電鑽易壞。",
            B: "正確：精準說明該數據是用來凸顯閒置浪費並引出共享物品圖書館的動機。",
            C: "錯誤：物品圖書館反而舉辦週末維修工作坊鼓勵修復物品。",
            D: "錯誤：文中未比較柏林與波特蘭的購買量。"
          }
        }
      },
      {
        id: "en-en1-2-u1-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "生活文化素養閱讀",
        passage: PASSAGES.u4P2,
        stem: "Which of the following is NOT true about 'Libraries of Things' according to the passage?",
        options: [
          { label: "A", text: "They help residents save both money and apartment storage space." },
          { label: "B", text: "Volunteers often organize weekend repair workshops to help neighbors mend items." },
          { label: "C", text: "Most borrowers fail to return expensive items, forcing many libraries to close." },
          { label: "D", text: "They lend out practical items such as sewing machines, camping tents, and thermal cameras." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "題目要求選出 NOT true（不符合文意）的項目。",
            "掃讀倒數第二句：Critics initially doubted whether borrowers would return expensive gadgets undamaged, yet most libraries report return rates above ninety-eight percent（歸還率超過 98%）。"
          ],
          conceptBasis: "反向細節題（NOT true）與轉折句（yet）核對。",
          optionAnalysis: {
            A: "不選（本項符合文意）：原文明確提到 saving residents money and precious apartment storage space。",
            B: "不選（本項符合文意）：原文提及 Volunteers... often host weekend repair workshops。",
            C: "正確（本項敘述錯誤／不符合文意）：與原文多數館所歸還率高於 98%（return rates above ninety-eight percent）完全相反。",
            D: "不選（本項符合文意）：原文列舉縫紉機、露營帳篷與熱像儀等外借物品。"
          }
        }
      },
      {
        id: "en-en1-2-u1-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "進階閱讀與語境推論題",
        passage: PASSAGES.u4P2,
        stem: "[超綱延伸] What does the final sentence imply about the relationship between sustainable living and community life?",
        options: [
          { label: "A", text: "Living sustainably requires giving up all modern conveniences and isolating oneself." },
          { label: "B", text: "Private ownership of tools always builds stronger neighborhood friendships than sharing." },
          { label: "C", text: "Sustainable practices only work in cities where books are no longer read." },
          { label: "D", text: "Sharing resources sustainably can strengthen social bonds and improve community life rather than reducing quality of life." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "精讀末句：By shifting the focus from private ownership to shared access, these hubs prove that living sustainably can enrich community life rather than diminish it。",
            "結合前文 foster unexpected social ties，推論永續共享反而能強化社群連結、豐富生活而非降低品質。"
          ],
          conceptBasis: "高階推論與反義對比詞彙（enrich vs diminish）判讀。",
          optionAnalysis: {
            A: "錯誤：與 enrich community life rather than diminish it 立場相反。",
            B: "錯誤：原文強調從「私有」轉向「共享使用權」能促進意想不到的社交連結。",
            C: "錯誤：文中未提及人們不再讀書。",
            D: "正確：精準詮釋 enrich（豐富、強化）與 diminish（削弱、減損）之對比意涵。"
          }
        }
      }
    ],

    /* ---------- Unit 5 (en1-2-u2): A2, B2, C1, D1 ---------- */
    "en1-2-u2": [
      {
        id: "en-en1-2-u2-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度腦科學閱讀",
        passage: PASSAGES.u5P1,
        stem: "How has modern brain imaging changed educators' view of raising bilingual children?",
        options: [
          { label: "A", text: "It overturned the old belief that learning two languages confuses children, revealing instead that it exercises executive function." },
          { label: "B", text: "It confirmed that one language completely shuts down whenever a bilingual speaker uses the other." },
          { label: "C", text: "It proved that bilingual adults always have twice the single-language vocabulary of monolinguals." },
          { label: "D", text: "It showed that learning a second language as an adult has zero effect on the brain." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "掃讀第一至五句：過去教育者擔心雙語混淆孩童心智，但現代腦部造影徹底推翻該過時假設，證實雙語同時運作會鍛鍊前額葉皮質與執行功能。",
            "核對其餘選項皆與原文細節牴觸。"
          ],
          conceptBasis: "舊假設 vs 新科學證據對比閱讀。",
          optionAnalysis: {
            A: "正確：精準涵蓋推翻舊迷思並證實鍛鍊大腦執行功能（executive function）。",
            B: "錯誤：原文明確說 the other language does not simply shut off; instead, both linguistic systems remain simultaneously active。",
            C: "錯誤：原文說雙語者在「單一語言純字彙測驗」未必高於單語者（do not necessarily score higher）。",
            D: "錯誤：末句說不論童年習得或成人勤加練習（practiced diligently as an adult），皆有助保持大腦韌性。"
          }
        }
      },
      {
        id: "en-en1-2-u2-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度腦科學閱讀",
        passage: PASSAGES.u5P1,
        stem: "According to the passage, what role does the prefrontal cortex play when a bilingual person speaks?",
        options: [
          { label: "A", text: "It translates every sentence word by word before speaking aloud." },
          { label: "B", text: "It monitors context and suppresses the unused language so words do not mix accidentally." },
          { label: "C", text: "It permanently erases grammar rules from the weaker language." },
          { label: "D", text: "It prevents the speaker from switching between competing tasks." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 prefrontal cortex。",
            "原文第四句明確指出：must continuously monitor context and suppress the unused language，以防止詞彙意外混雜。"
          ],
          conceptBasis: "腦科學機制細節定位。",
          optionAnalysis: {
            A: "錯誤：文中未提及逐字翻譯機制。",
            B: "正確：精準對應持續監控語境並抑制當下未使用語言的功能。",
            C: "錯誤：兩種語言系統同時保持活躍，並未被抹除。",
            D: "錯誤：此訓練反而「提升」在競爭任務間流暢切換的能力。"
          }
        }
      },
      {
        id: "en-en1-2-u2-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度腦科學閱讀",
        passage: PASSAGES.u5P1,
        stem: "What medical benefit of lifelong bilingualism is suggested by the evidence near the end of the passage?",
        options: [
          { label: "A", text: "It completely cures all forms of childhood language disorders." },
          { label: "B", text: "It eliminates the need for sleep among older adults." },
          { label: "C", text: "It may delay the noticeable symptoms of age-related memory decline by several years." },
          { label: "D", text: "It guarantees higher scores on single-language spelling bees." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀 medical records。",
            "原文倒數第二句指出：lifelong bilingualism may delay the noticeable symptoms of age-related memory decline by several years。"
          ],
          conceptBasis: "醫學證據細節精準提取。",
          optionAnalysis: {
            A: "錯誤：文中未提及治癒兒童語言障礙。",
            B: "錯誤：與睡眠需求無關。",
            C: "正確：直接對應可能延緩老年記憶衰退明顯症狀數年。",
            D: "錯誤：原文已明言單語字彙測驗未必較高。"
          }
        }
      },
      {
        id: "en-en1-2-u2-r4",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "自然奇觀素養閱讀",
        passage: PASSAGES.u5P2,
        stem: "Which three conditions must align for a sand dune to produce a 'singing' sound?",
        options: [
          { label: "A", text: "Deep underground rivers, jagged rocks, and heavy winter rainfall." },
          { label: "B", text: "Strong ocean winds, salty air, and sand grains of vastly different sizes." },
          { label: "C", text: "Cello-shaped canyons, freezing temperatures, and wet mud layers." },
          { label: "D", text: "Uniform grain size, smooth silica-glazed surfaces, and extremely dry air." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "掃讀關鍵字 three strict conditions。",
            "原文列舉三項條件：(1) 沙粒大小極為均勻（remarkably uniform in size）；(2) 表面光滑且覆有一層薄二氧化矽釉面（smooth and coated with a thin layer of silica glaze）；(3) 空氣極度乾燥（bone-dry）。"
          ],
          conceptBasis: "條列條件細節整合（bone-dry = extremely dry）。",
          optionAnalysis: {
            A: "錯誤：降雨反而會讓沙丘瞬間靜音。",
            B: "錯誤：沙粒必須大小均勻，非大小懸殊。",
            C: "錯誤：文中只用大提琴（cello）比喻聲音，非峽谷形狀，且須乾燥不可潮濕。",
            D: "正確：完整對應三大物理條件。"
          }
        }
      },
      {
        id: "en-en1-2-u2-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "自然奇觀素養閱讀",
        passage: PASSAGES.u5P2,
        stem: "What happens to a booming sand dune when even a light rain falls on it?",
        options: [
          { label: "A", text: "The sand grains stick together and the dune immediately becomes silent." },
          { label: "B", text: "The humming pitch rises higher and can be heard twice as far away." },
          { label: "C", text: "The silica glaze melts and turns the dune into solid glass." },
          { label: "D", text: "It triggers a massive avalanche that lasts for several days." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "掃讀末句 If rain dampens the sand。",
            "原文指出：If rain dampens the sand even slightly, the grains stick together and the desert instantly falls mute。"
          ],
          conceptBasis: "條件子句細節定位與詞彙理解（falls mute = becomes silent）。",
          optionAnalysis: {
            A: "正確：精準對應沙粒黏在一起、沙漠瞬間歸於寂靜（falls mute）。",
            B: "錯誤：與立刻靜音相反。",
            C: "錯誤：文中未提及二氧化矽釉融化成玻璃。",
            D: "錯誤：文中未提及數日大雪崩／沙崩。"
          }
        }
      },
      {
        id: "en-en1-2-u2-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "進階閱讀與強調句構題",
        passage: PASSAGES.u5P2,
        stem: "[超綱延伸] In the sentence \"It was not until physicists conducted controlled friction experiments in the early 2000s that the secret finally emerged,\" what is the grammatical function of \"It was ... that\"?",
        options: [
          { label: "A", text: "It introduces a non-restrictive relative clause modifying \"experiments.\"" },
          { label: "B", text: "It forms a cleft sentence emphasizing the exact point in time when the mystery was finally solved." },
          { label: "C", text: "It serves as a dummy subject replacing \"the secret\" because \"secret\" is plural." },
          { label: "D", text: "It expresses an unreal past condition meaning physicists never conducted the experiments." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "辨識句型：It was not until + [時間子句] + that + [主句]，屬分裂強調句（Cleft sentence）的高頻變體。",
            "功能為強調「直到 2000 年代初期物理學家進行受控摩擦實驗時」，謎底才終於揭曉。"
          ],
          conceptBasis: "It was not until... that... 分裂強調句功能解析。",
          optionAnalysis: {
            A: "錯誤：非限定關係子句須有逗點且禁用 that。",
            B: "正確：精準辨識其為強調解謎時間點的分裂強調句。",
            C: "錯誤：the secret 為單數，且此處非虛主詞結構（去殼可還原為完整句）。",
            D: "錯誤：該實驗為已發生的真實歷史事件，非與過去事實相反假設。"
          }
        }
      }
    ],

    /* ---------- Unit 6 (en1-2-u3): C2, D2, A1, B1 ---------- */
    "en1-2-u3": [
      {
        id: "en-en1-2-u3-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度心理閱讀",
        passage: PASSAGES.u6P1,
        stem: "Why did diners in the nutrition experiment serve themselves nearly twenty percent more red tomato pasta when using red plates?",
        options: [
          { label: "A", text: "Red plates were physically larger than the white plates used in the test." },
          { label: "B", text: "Tomato sauce tastes sweeter when served on brightly colored ceramic dishes." },
          { label: "C", text: "Low color contrast between the red sauce and red plate caused their brains to underestimate portion size." },
          { label: "D", text: "Diners associated red plates with food spoilage and tried to hide the sauce." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀關鍵字 twenty percent more 與 color contrast。",
            "原文指出當食物顏色融入盤子（低對比）時，大腦會低估份量（underestimate portion size），因而夾取更多食物。"
          ],
          conceptBasis: "實驗因果機制掃讀（color contrast）。",
          optionAnalysis: {
            A: "錯誤：文中未提及紅盤尺寸較大。",
            B: "錯誤：文中未提及醬汁味道變甜。",
            C: "正確：精準對應紅醬配紅盤的低對比效應導致低估份量。",
            D: "錯誤：與腐敗毒物產生聯想的是「藍色（blue）」，而非紅色。"
          }
        }
      },
      {
        id: "en-en1-2-u3-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度心理閱讀",
        passage: PASSAGES.u6P1,
        stem: "Why do fast-food chains often choose warm colors like red and orange for their restaurants?",
        options: [
          { label: "A", text: "Those colors suppress appetite so customers buy smaller meals." },
          { label: "B", text: "Warm hues calm diners down and encourage them to stay for hours." },
          { label: "C", text: "Red and orange paint is significantly cheaper than blue or white paint." },
          { label: "D", text: "Warm shades stimulate excitement and slightly raise heart rates, promoting faster ordering and table turnover." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "掃讀 fast-food chains。",
            "原文指出暖色系能刺激興奮感並微幅提升心率（stimulate excitement and slightly raise heart rates），促使顧客快速點餐並提高翻桌率（brisk table turnover）。"
          ],
          conceptBasis: "商業心理原因定位與詞彙理解（brisk = faster）。",
          optionAnalysis: {
            A: "錯誤：抑制食慾的是藍色，非紅橘色。",
            B: "錯誤：與鼓勵快速翻桌相反。",
            C: "錯誤：文中未提及油漆價格。",
            D: "正確：精準對應刺激興奮、微升心率以加速點餐與翻桌。"
          }
        }
      },
      {
        id: "en-en1-2-u3-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度心理閱讀",
        passage: PASSAGES.u6P1,
        stem: "What simple strategy does the passage suggest for people who want to eat fewer calories without feeling deprived?",
        options: [
          { label: "A", text: "Serve snacks on smaller plates whose color strongly contrasts with the food." },
          { label: "B", text: "Renovate the entire kitchen with bright orange neon lighting." },
          { label: "C", text: "Dye all everyday meals dark blue before serving them." },
          { label: "D", text: "Eat with one's eyes closed so plate size cannot be seen." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位末句建議：simply serving snacks on smaller, high-contrast dishes can help people feel satisfied while consuming noticeably fewer calories。",
            "對應同義選項。"
          ],
          conceptBasis: "結論建議句精準提取。",
          optionAnalysis: {
            A: "正確：精準對應使用較小且與食物呈高色彩對比的盤子盛裝點心。",
            B: "錯誤：原文說不需昂貴廚房翻修，且橘色反而刺激食慾。",
            C: "錯誤：原文未建議將食物染成深藍色。",
            D: "錯誤：文中未提及閉眼進食。"
          }
        }
      },
      {
        id: "en-en1-2-u3-r4",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀測驗",
        passage: PASSAGES.u6P2,
        stem: "In Text A, how did the reintroduction of gray wolves unexpectedly help riverbanks and songbirds recover?",
        options: [
          { label: "A", text: "Wolves directly planted willow and aspen saplings along the valleys." },
          { label: "B", text: "Wolves kept elk moving away from narrow valleys, allowing riverbank trees to regrow and attract beavers and songbirds." },
          { label: "C", text: "Wolves drove all beavers out of Yellowstone so rivers could flow faster." },
          { label: "D", text: "Wolves hunted songbirds' predators until elk herds doubled in size." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "追蹤 Text A 的營養級聯（trophic cascade）因果鏈：灰狼回歸 → 麋鹿保持移動並避開狹窄河谷 → 河岸柳樹與白楊幼苗再生 → 河狸回歸築壩且鳴禽數量倍增。",
            "選出正確呈現該生態連鎖反應的選項。"
          ],
          conceptBasis: "雙文本生態因果鏈（trophic cascade）追蹤。",
          optionAnalysis: {
            A: "錯誤：狼不會種樹，是透過改變麋鹿覓食行為讓樹苗得以再生。",
            B: "正確：完整且準確呈現狼→麋鹿→河岸樹→河狸與鳴禽之生態連鎖恢復。",
            C: "錯誤：是河狸「回歸」築壩，非被趕走。",
            D: "錯誤：文中未提及麋鹿數量倍增。"
          }
        }
      },
      {
        id: "en-en1-2-u3-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀測驗",
        passage: PASSAGES.u6P2,
        stem: "According to Text B, why do local ranchers feel that government compensation programs are not enough?",
        options: [
          { label: "A", text: "Government agencies refuse to acknowledge that wolves live inside national parks." },
          { label: "B", text: "Ranchers prefer building concrete fences around Yellowstone themselves." },
          { label: "C", text: "Proving wolf kills in rugged terrain is hard, and livestock lose weight from stress even without direct attacks." },
          { label: "D", text: "Urban nature lovers have banned cattle and sheep from private pastures." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀 Text B 中的 compensation。",
            "原文指出：ranchers argue that finding proof in rugged terrain is difficult and that stressed livestock lose weight even when not directly attacked。"
          ],
          conceptBasis: "雙文本反方論點（Although... argue that...）細節定位。",
          optionAnalysis: {
            A: "錯誤：政府已承認並提供經核實掠殺的補償，並非否認狼的存在。",
            B: "錯誤：文中未提及牧場主想自建水泥圍牆。",
            C: "正確：完整涵蓋崎嶇地形難以取證，以及牲畜受驚壓力導致體重減輕兩大痛點。",
            D: "錯誤：文中未提及禁止私有牧場放牧。"
          }
        }
      },
      {
        id: "en-en1-2-u3-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "進階雙文本整合推論題",
        passage: PASSAGES.u6P2,
        stem: "[超綱延伸] Considering both Text A and Text B together, what balanced conclusion would both authors most likely agree on?",
        options: [
          { label: "A", text: "All gray wolves should be permanently removed from national parks immediately." },
          { label: "B", text: "Ranchers' economic losses are imaginary and should be ignored by policymakers." },
          { label: "C", text: "Human engineering projects are always superior to natural predator restoration." },
          { label: "D", text: "Successful wildlife restoration requires pairing ecological recovery goals with practical, fair support for nearby rural communities." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "整合 Text A（證明頂級掠食者回歸帶來強大生態修復效益）與 Text B（強調保育不能讓鄰近農牧社區獨自承擔經濟衝擊，須搭配公平迅速的支援）。",
            "選出能兼顧生態保育與社區經濟公平的跨文本整合結論。"
          ],
          conceptBasis: "雙文本跨篇綜合推論（Synthesizing Dual Texts）。",
          optionAnalysis: {
            A: "錯誤：Text A 高度肯定狼群生態價值，Text B 亦未要求全面移除，而是呼籲配套支援。",
            B: "錯誤：直接否定 Text B 的核心關切，非雙方共識。",
            C: "錯誤：Text A 明確指出自然掠食者回歸遠比人類工程有效（far more effective... than any human engineering project）。",
            D: "正確：呼應 Text B 末句並兼顧 Text A 生態目標，為雙文本最平衡之共識。"
          }
        }
      }
    ]
  };

  /* ==================== 18 組確定性參數化英文文法與句構產生器（每單元 3 組，每組 defaultCount: 8） ==================== */
  const generators = [
    /* ---------- Unit 1 (en1-1-u1) Gen 1: 五大句型辨識 ---------- */
    {
      templateId: "en-en1-1-u1-gen1",
      unitId: "en1-1-u1",
      title: "五大基本句型核心結構判別",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { sent: "The autumn leaves fell silently onto the narrow path.", pat: "S + Vi（完全不及物句型）", reason: "fell 為不及物動詞，silently 與介系詞片語皆為修飾語，無受詞或補語。" },
          { sent: "The freshly baked sourdough bread smelled wonderful.", pat: "S + LV + SC（連綴動詞＋主詞補語）", reason: "smelled 為連綴動詞，形容詞 wonderful 說明主詞 bread 的特質。" },
          { sent: "The marine biologist photographed a rare sea turtle.", pat: "S + Vt + O（單及物動詞＋單受詞）", reason: "photographed 為單及物動詞，後接單一受詞 a rare sea turtle。" },
          { sent: "Uncle David sent my younger sister a vintage camera.", pat: "S + Vt + IO + DO（授與動詞＋雙受詞）", reason: "my younger sister（人）≠ a vintage camera（物），屬間接受詞＋直接受詞。" },
          { sent: "The coach kept the starting players hydrated during practice.", pat: "S + Vt + O + OC（不完全及物＋受詞補語）", reason: "hydrated 說明受詞 the starting players 的狀態（players are hydrated）。" },
          { sent: "Heavy monsoon clouds gathered quickly over the harbor.", pat: "S + Vi（完全不及物句型）", reason: "gathered 在此作不及物動詞「聚集」，後方僅有副詞與介系詞片語。" },
          { sent: "The club members voted Elena their new treasurer.", pat: "S + Vt + O + OC（不完全及物＋受詞補語）", reason: "Elena = their new treasurer 成立，屬受詞與受詞補語關係。" },
          { sent: "The librarian handed every visitor a bilingual brochure.", pat: "S + Vt + IO + DO（授與動詞＋雙受詞）", reason: "every visitor（人）≠ a bilingual brochure（物），可改寫為 handed... to every visitor。" }
        ];
        const allPatterns = [
          "S + Vi（完全不及物句型）",
          "S + LV + SC（連綴動詞＋主詞補語）",
          "S + Vt + O（單及物動詞＋單受詞）",
          "S + Vt + IO + DO（授與動詞＋雙受詞）",
          "S + Vt + O + OC（不完全及物＋受詞補語）"
        ];
        const t = items[variantIndex % items.length];
        const wrongPats = allPatterns.filter(function (p) { return p !== t.pat; });
        const shift = variantIndex % wrongPats.length;
        const wrongs = [0, 1, 2].map(function (k) {
          const p = wrongPats[(shift + k) % wrongPats.length];
          return { text: p, analysis: "錯誤：本句實際結構為「" + t.pat + "」，非「" + p + "」。" };
        });
        const built = buildOptions({ text: t.pat, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化五大句型判別",
          stem: "Identify the core sentence pattern of the following sentence: \"" + t.sent + "\"",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先剝除句中的副詞與介系詞片語修飾成分。",
              "依動詞性質與後方成分邏輯判別：" + t.reason
            ],
            conceptBasis: "英文五大基本句型（S+V / S+LV+SC / S+V+O / S+V+IO+DO / S+V+O+OC）。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 1 (en1-1-u1) Gen 2: 連綴動詞與使役/感官補語填空 ---------- */
    {
      templateId: "en-en1-1-u1-gen2",
      unitId: "en1-1-u1",
      title: "連綴動詞、使役與感官動詞補語精準填空",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "After the rain stopped, the mountain air felt remarkably ______.", ans: "refreshing", wrongs: ["refreshingly", "refreshment", "refreshed"], reason: "連綴動詞 felt 後須接形容詞作主詞補語，主詞為事物（air）用令人神清氣爽的 refreshing。" },
          { stem: "The orchestra director had all the brass instruments ______ before the gala.", ans: "polished", wrongs: ["polish", "polishing", "to polish"], reason: "使役動詞 have + 受詞（樂器）+ 被動動作須用過去分詞 polished。" },
          { stem: "We watched the street artist ______ a huge chalk mural in the plaza.", ans: "sketching", wrongs: ["sketched", "to sketch", "sketches"], reason: "感官動詞 watch + 受詞 + 主動進行動作可用 V-ing（sketching）或 VR，不可接 to V 或 p.p.。" },
          { stem: "The sudden power outage left dozens of commuters ______ inside the station.", ans: "stranded", wrongs: ["stranding", "to strand", "strand"], reason: "leave + O + OC 中，受詞 commuters 是「被困住」的狀態，須用過去分詞 stranded。" },
          { stem: "Because of the loud machinery, the engineer had to raise his voice to make himself ______.", ans: "heard", wrongs: ["hear", "hearing", "to hear"], reason: "make oneself heard（使自己被聽見）為高頻使役被動補語結構。" },
          { stem: "The herbal tea tasted slightly ______ at first, yet it left a sweet aftertaste.", ans: "bitter", wrongs: ["bitterly", "bitterness", "bitterest"], reason: "連綴動詞 tasted 表「嚐起來」，後方須接原級形容詞 bitter 作主詞補語。" },
          { stem: "Most historians regard the invention of movable type ______ a turning point in literacy.", ans: "as", wrongs: ["to be", "for", "with"], reason: "認定動詞 regard 固定搭配介系詞 as（regard O as OC）。" },
          { stem: "The strict mentor made every intern ______ the safety protocol twice.", ans: "review", wrongs: ["to review", "reviewing", "reviewed"], reason: "主動使役動詞 make + 人 + 原形動詞 VR（review）。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合該動詞之補語詞性或主被動語態要求。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化補語結構填空",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "辨識核心動詞屬於連綴動詞、使役動詞、感官動詞或認定動詞。",
              t.reason
            ],
            conceptBasis: "句型二（S+LV+SC）與句型五（S+V+O+OC）補語型態規則。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 1 (en1-1-u1) Gen 3: 詞性結構與主謂一致 ---------- */
    {
      templateId: "en-en1-1-u1-gen3",
      unitId: "en1-1-u1",
      title: "實詞詞性辨析與長難句主詞動詞一致性",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The curator, along with two restoration specialists, ______ examining the fragile scroll.", ans: "is", wrongs: ["are", "were", "have been"], reason: "A along with B 的主詞動詞單複數取決於 A（單數 The curator），故用單數動詞 is。" },
          { stem: "[超綱延伸] The committee was impressed by the ______ clarity of the freshman's proposal.", ans: "remarkable", wrongs: ["remarkably", "remark", "remarked"], reason: "空格置於冠詞 the 與名詞 clarity 之間，須填形容詞 remarkable 修飾名詞。" },
          { stem: "[超綱延伸] A large box of vintage glass ornaments ______ accidentally left on the porch.", ans: "was", wrongs: ["were", "are", "have been"], reason: "剝離介系詞片語 (of vintage glass ornaments) 後，真主詞為單數 A large box，故用 was。" },
          { stem: "[超綱延伸] Despite his ______ smile, the negotiations proved far tougher than expected.", ans: "friendly", wrongs: ["friend", "friendship", "befriend"], reason: "friendly 為名詞 friend + -ly 構成的形容詞，修飾名詞 smile。" },
          { stem: "[超綱延伸] Each of the solar microgrids installed on the islands ______ monitored remotely.", ans: "is", wrongs: ["are", "were", "have"], reason: "Each of + 複數名詞 作主詞時，核心主詞為單數 Each，配單數動詞 is。" },
          { stem: "[超綱延伸] The new software processes satellite imagery far more ______ than previous versions.", ans: "efficiently", wrongs: ["efficient", "efficiency", "efficientness"], reason: "修飾動作動詞 processes 須用副詞 efficiently（構成比較級 more efficiently）。" },
          { stem: "[超綱延伸] Neither the lead architect nor the structural engineers ______ approved the shortcut yet.", ans: "have", wrongs: ["has", "is", "was"], reason: "Neither A nor B 採就近原則，靠近動詞的主詞為複數 engineers，搭配 yet 用現在完成式 have。" },
          { stem: "[超綱延伸] The rapid expansion of coastal resorts ______ threatened several sea-turtle nesting beaches.", ans: "has", wrongs: ["have", "are", "were"], reason: "真主詞為單數 The rapid expansion，非複數 resorts，故用單數 has。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反詞性修飾規則或主詞動詞單複數一致性。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化詞性與主謂一致",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "套用括號剝離法鎖定真主詞，或依空格前後冠詞／動詞判斷所需詞性。",
              t.reason
            ],
            conceptBasis: "四大實詞修飾關係與長句主詞動詞單複數一致。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (en1-1-u2) Gen 1: 時間副詞與十二時態精準搭配 ---------- */
    {
      templateId: "en-en1-1-u2-gen1",
      unitId: "en1-1-u2",
      title: "時間副詞訊號與十二大時態動詞精準變化",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "Dr. Chen ______ marine ecosystems along the eastern coast since 2016.", ans: "has studied", wrongs: ["studied", "was studying", "will study"], reason: "since 2016 表從過去某點持續至今，必配現在完成式 has studied。" },
          { stem: "Our robotics club ______ the national championship in Kaohsiung two years ago.", ans: "won", wrongs: ["has won", "had won", "wins"], reason: "two years ago 為明確過去時間點，只能用過去簡單式 won。" },
          { stem: "By the end of next semester, the seniors ______ all required science credits.", ans: "will have completed", wrongs: ["have completed", "had completed", "completed"], reason: "By the end of next semester 為未來基準點，須用未來完成式 will have completed。" },
          { stem: "At eight o'clock last night, Maya ______ her slides for the morning seminar.", ans: "was rehearsing", wrongs: ["rehearses", "has rehearsed", "will rehearse"], reason: "At eight o'clock last night 指過去特定時間點正在進行的動作，用過去進行式 was rehearsing。" },
          { stem: "Before the ambulance arrived, a bystander ______ first aid to the injured cyclist.", ans: "had given", wrongs: ["has given", "gives", "will give"], reason: "在過去事件 arrived 之前即已完成，屬過去的過去，用過去完成式 had given。" },
          { stem: "Water ______ at 100 degrees Celsius under standard atmospheric pressure.", ans: "boils", wrongs: ["is boiling", "boiled", "has boiled"], reason: "客觀科學真理恆用現在簡單式 boils。" },
          { stem: "The volunteers ______ trash along the riverbank for three straight hours, and they are still working.", ans: "have been collecting", wrongs: ["collected", "had collected", "will collect"], reason: "for three straight hours 且至今仍在進行（still working），用現在完成進行式 have been collecting。" },
          { stem: "We will leave for the observatory as soon as the fog ______.", ans: "clears", wrongs: ["will clear", "cleared", "had cleared"], reason: "as soon as 引導時間副詞子句表未來，須以現在簡單式 clears 代替未來式。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」與句中時間副詞或基準點不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化時態精準匹配",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先圈出句中的時間副詞或基準事件子句。",
              t.reason
            ],
            conceptBasis: "十二大時態時間軸與時間副詞對應規則。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (en1-1-u2) Gen 2: 主動與被動語態精準轉換 ---------- */
    {
      templateId: "en-en1-1-u2-gen2",
      unitId: "en1-1-u2",
      title: "各時態被動語態與不及物動詞無被動辨析",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "Over three thousand solar panels ______ on school rooftops across the county since last spring.", ans: "have been installed", wrongs: ["have installed", "were installing", "are installing"], reason: "主詞為物（太陽能板，被安裝）且搭配 since last spring，用現在完成被動 have been installed。" },
          { stem: "A sudden landslide ______ near the mountain tunnel during yesterday's downpour.", ans: "occurred", wrongs: ["was occurred", "has been occurred", "is occurred"], reason: "occur（發生）為不及物動詞，絕無被動語態，搭配 yesterday 用過去主動 occurred。" },
          { stem: "The historic theater ______ right now to strengthen its wooden beams against earthquakes.", ans: "is being renovated", wrongs: ["is renovating", "has renovated", "renovates"], reason: "劇院為被翻修對象，加上時間副詞 right now，須用現在進行被動 is being renovated。" },
          { stem: "All lab samples must ______ at four degrees Celsius until the test begins.", ans: "be stored", wrongs: ["store", "storing", "have stored"], reason: "情態助動詞 must 後接原形被動 be + p.p.。" },
          { stem: "By the time the reporters arrived, the leaked chemical ______ safely by firefighters.", ans: "had been contained", wrongs: ["has been contained", "had contained", "was containing"], reason: "在過去事件 arrived 之前已被控制，用過去完成被動 had been contained。" },
          { stem: "This rare bronze mirror ______ to the museum's permanent collection since 1998.", ans: "has belonged", wrongs: ["has been belonged", "was belonged", "is belonging"], reason: "belong to（屬於）為不及物狀態動詞，無被動亦不用進行式，配 since 1998 用 has belonged。" },
          { stem: "Every parcel ______ through an X-ray scanner before boarding the cargo plane.", ans: "is passed", wrongs: ["passes", "has passed", "was passing"], reason: "描述機場常態流程且包裹是被送過掃描儀，用現在簡單被動 is passed。" },
          { stem: "The final results of the scholarship contest ______ on the school website tomorrow afternoon.", ans: "will be announced", wrongs: ["will announce", "are announcing", "have announced"], reason: "結果將於明天下午「被公布」，用未來簡單被動 will be announced。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」的語態（主／被動）或時態與句意不合。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化被動語態轉換",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先判斷主詞與動詞的主被動關係（留意不及物動詞 occur / happen / belong to 無被動）。",
              t.reason
            ],
            conceptBasis: "各時態被動語態（be + p.p.）與不及物動詞無被動禁區。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (en1-1-u2) Gen 3: 報導被動與主動表被動 ---------- */
    {
      templateId: "en-en1-1-u2-gen3",
      unitId: "en1-1-u2",
      title: "科技報導被動句（S is said to have p.p.）與主動表被動",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The ancient trade route is believed ______ coastal villages across Southeast Asia over a thousand years ago.", ans: "to have linked", wrongs: ["to link", "linking", "to be linked"], reason: "「連結村莊」為主動行為且發生在現在被相信之前，用完成不定詞主動式 to have linked。" },
          { stem: "[超綱延伸] The museum's audio guide is well worth ______ if you want deeper historical context.", ans: "renting", wrongs: ["to rent", "being rented", "rented"], reason: "be worth + V-ing 恆以主動動名詞表達被動語意（值得被租借）。" },
          { stem: "[超綱延伸] This breathable linen shirt ______ easily and dries quickly in humid summers.", ans: "washes", wrongs: ["is washed", "washing", "has been washed"], reason: "wash 搭配副詞 easily 表衣物本身屬性（中動動詞），以主動式表被動語意。" },
          { stem: "[超綱延伸] Several cracked tiles on the courtyard roof urgently need ______ before typhoon season.", ans: "replacing", wrongs: ["to replace", "replaced", "being replaced"], reason: "事物作主詞時，need + V-ing 等同 need to be + p.p.，故選 replacing。" },
          { stem: "[超綱延伸] Over forty rare bird species are estimated ______ in this restored wetland last winter.", ans: "to have been spotted", wrongs: ["to spot", "to have spotted", "spotting"], reason: "鳥種是「被目擊」且發生在去年冬天（早於現在估計），須用完成被動不定詞 to have been spotted。" },
          { stem: "[超綱延伸] The newly translated science fiction novel ______ remarkably well among high school students.", ans: "sells", wrongs: ["is sold", "selling", "has sold out by"], reason: "sell well（暢銷）為主動表被動的屬性中動動詞用法。" },
          { stem: "[超綱延伸] The whistleblower is reported ______ the confidential documents to journalists last month.", ans: "to have leaked", wrongs: ["to leak", "leaking", "to be leaked"], reason: "主動洩漏文件發生在報導之前（last month），須用 to have leaked。" },
          { stem: "[超綱延伸] Every historical monument in the old quarter is worthy of ______ by the local community.", ans: "being protected", wrongs: ["protecting", "protect", "to protect"], reason: "對比 worth + V-ing，worthy of 後須接被動動名詞 being protected。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」未正確處理報導不定詞時間差或主動表被動規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階報導被動",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢核是否為報導動詞被動轉換（早於報導用 to have p.p.）或主動表被動（worth / need / sell well）。",
              t.reason
            ],
            conceptBasis: "報導被動句轉換與主動形式表被動語意。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (en1-1-u3) Gen 1: to V vs V-ing 特定與兩用動詞 ---------- */
    {
      templateId: "en-en1-1-u3-gen1",
      unitId: "en1-1-u3",
      title: "to V 與 V-ing 特定動詞及兩用動詞語意填空",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "After cycling uphill for an hour, we stopped ______ some water and catch our breath.", ans: "to drink", wrongs: ["drinking", "drank", "drunk"], reason: "stop to V 表「停下原動作（騎車）為了去做另一件事（喝水）」。" },
          { stem: "The nutritionist advised him to stop ______ sugary energy drinks late at night.", ans: "consuming", wrongs: ["to consume", "consumed", "consume"], reason: "stop + V-ing 表「戒除、停止正在進行的習慣」。" },
          { stem: "We are all looking forward to ______ the visiting astronomer at Friday's lecture.", ans: "meeting", wrongs: ["meet", "met", "be met"], reason: "look forward to 的 to 為介系詞，後必接動名詞 meeting。" },
          { stem: "I deeply regret ______ such harsh words to my teammate during yesterday's match.", ans: "saying", wrongs: ["to say", "said", "say"], reason: "regret + V-ing 表「後悔曾經做過某事」。" },
          { stem: "We regret ______ you that the outdoor stargazing event has been canceled due to heavy rain.", ans: "to inform", wrongs: ["informing", "informed", "inform"], reason: "regret to inform/tell 表「遺憾即將通知某項壞消息」。" },
          { stem: "Because the printer jammed, Nora tried ______ the paper tray to see if that fixed the issue.", ans: "restarting", wrongs: ["restarted", "restart", "to be restarted"], reason: "try + V-ing 表「試試看某種方法（看有沒有用）」。" },
          { stem: "The startup managed ______ enough funding to launch its biodegradable packaging line.", ans: "to secure", wrongs: ["securing", "secured", "secure"], reason: "manage（設法做到）固定接不定詞 to V。" },
          { stem: "To protect her eyesight, Lin avoids ______ her phone in a completely dark bedroom.", ans: "checking", wrongs: ["to check", "checked", "check"], reason: "avoid（避免）固定接動名詞 V-ing。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合該動詞接不定詞或動名詞的語意與句法規範。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化非限定動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "判斷主要動詞屬於專接 to V、專接 V-ing、介系詞 to 片語或兩用動詞。",
              t.reason
            ],
            conceptBasis: "不定詞（to V）與動名詞（V-ing）動詞搭配與兩用語意分野。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (en1-1-u3) Gen 2: 連接詞 vs 介系詞 vs 轉折副詞 ---------- */
    {
      templateId: "en-en1-1-u3-gen2",
      unitId: "en1-1-u3",
      title: "連接詞、介系詞與轉折副詞三軌語意與結構填空",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "______ the steep ticket price, the science exhibition attracted record crowds all weekend.", ans: "Despite", wrongs: ["Although", "However", "Because"], reason: "空格後為名詞片語 the steep ticket price 且與主句呈讓步轉折，必選介系詞 Despite。" },
          { stem: "The train was delayed for forty minutes ______ a signal failure near the main station.", ans: "due to", wrongs: ["because", "although", "therefore"], reason: "空格後為名詞片語 a signal failure 表原因，須選介系詞片語 due to。" },
          { stem: "The prototype passed every laboratory test; ______, it proved too fragile for outdoor field use.", ans: "nevertheless", wrongs: ["although", "despite", "so"], reason: "分號與逗點之間（; ______,）須填入轉折副詞 nevertheless，不可填連接詞或介系詞。" },
          { stem: "You will not be permitted to enter the cleanroom ______ you wear a protective suit.", ans: "unless", wrongs: ["despite", "because of", "however"], reason: "表「除非（= if... not）」並連接完整條件子句，用從屬連接詞 unless。" },
          { stem: "______ the twin sisters share identical DNA, their musical tastes could not be more different.", ans: "While", wrongs: ["Despite", "During", "Because of"], reason: "句首引導完整讓步子句（雖然＝Although），用 While。" },
          { stem: "The harbor ferry runs every twenty minutes; ______, commuters rarely wait long on the pier.", ans: "consequently", wrongs: ["because", "in spite of", "although"], reason: "分號後接逗點表因果結果（「因此」），須填轉折副詞 consequently。" },
          { stem: "______ he lacked formal training in architecture, his bamboo pavilion won an international prize.", ans: "Although", wrongs: ["Despite", "In spite of", "However"], reason: "空格後為完整子句 he lacked... 且表讓步轉折，選連接詞 Although。" },
          { stem: "In addition to ______ fluent French, the diplomat can negotiate comfortably in Arabic.", ans: "speaking", wrongs: ["speak", "spoke", "she speaks"], reason: "In addition to 的 to 為介系詞，後方須接動名詞 speaking。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」的詞性（連接詞／介系詞／副詞）或前後邏輯關係不合。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化邏輯連接結構",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先看空格後的結構是完整子句（S+V）、名詞片語（N/V-ing），或位於分號與逗點之間。",
              t.reason
            ],
            conceptBasis: "從屬連接詞、介系詞與轉折副詞三軌句法判別。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (en1-1-u3) Gen 3: 讓步倒裝與邏輯主詞/完成不定詞 ---------- */
    {
      templateId: "en-en1-1-u3-gen3",
      unitId: "en1-1-u3",
      title: "讓步倒裝（Adj/N + as + S + V）與非限定動詞進階變體",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] Exhausted ______ the rescue workers were, they refused to pause the search before sunrise.", ans: "as", wrongs: ["although", "despite", "while"], reason: "形容詞提前的讓步倒裝句只能搭配 as 或 though，禁用 although。" },
          { stem: "[超綱延伸] ______ as he is, the twelve-year-old pianist performed the concerto with remarkable maturity.", ans: "Child", wrongs: ["A child", "The child", "Children"], reason: "單數可數名詞置於句首構成讓步倒裝時，必須省略冠詞 a/an，寫作 Child as he is。" },
          { stem: "[超綱延伸] ______ being late for the rehearsal annoyed the strict conductor.", ans: "His", wrongs: ["He", "Himself", "He was"], reason: "動名詞片語置於句首作主詞時，其邏輯主詞必用所有格 His（不可用主格 He）。" },
          { stem: "[超綱延伸] The archaeologist claimed ______ a bronze seal from the Han Dynasty during last year's dig.", ans: "to have uncovered", wrongs: ["to uncover", "uncovering", "to be uncovered"], reason: "claim 後接不定詞，且發掘動作發生在去年（先於宣稱），須用完成不定詞主動式 to have uncovered。" },
          { stem: "[超綱延伸] Hard ______ the engineers tried, they could not eliminate the slight vibration in the rotor.", ans: "though", wrongs: ["although", "however", "despite"], reason: "副詞 Hard 提前構成讓步倒裝，須接 though 或 as。" },
          { stem: "[超綱延伸] Do you mind ______ the laboratory window slightly to let fresh air in?", ans: "my opening", wrongs: ["I open", "me to open", "to open"], reason: "mind 後接動名詞，若邏輯主詞不同則加所有格／受格構成 my opening。" },
          { stem: "[超綱延伸] She rushed to the railway platform, only ______ that the express train had just pulled away.", ans: "to discover", wrongs: ["discovering", "discovered", "discover"], reason: "only to + VR 為結果不定詞，表「結果卻意外發現……」。" },
          { stem: "[超綱延伸] The manuscript appears ______ by at least three different scribes over two centuries.", ans: "to have been copied", wrongs: ["to copy", "to have copied", "copying"], reason: "手稿是「被抄寫」且發生在過去，須用完成被動不定詞 to have been copied。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符讓步倒裝規則或非限定動詞之主被動／完成型態。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階倒裝與不定詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "辨識是否為讓步倒裝（Adj/Adv/無冠詞單數名詞 + as/though + S + V）或完成不定詞／動名詞邏輯主詞。",
              t.reason
            ],
            conceptBasis: "讓步倒裝句構、動名詞邏輯主詞與完成不定詞（to have p.p.）。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (en1-2-u1) Gen 1: 關係代名詞 who/whom/whose/which/that ---------- */
    {
      templateId: "en-en1-2-u1-gen1",
      unitId: "en1-2-u1",
      title: "關係代名詞（who / whom / whose / which / that）格位選填",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "We thanked the local carpenter ______ repaired our school's wooden stage overnight.", ans: "who", wrongs: ["whom", "whose", "which"], reason: "先行詞為人且子句缺主詞，須用主格關係代名詞 who。" },
          { stem: "This is the documentary ______ won the top prize at the Taipei Film Festival.", ans: "which", wrongs: ["who", "whose", "where"], reason: "先行詞為物（documentary）且子句缺主詞，用 which。" },
          { stem: "The botanist interviewed a farmer ______ orchard produces organic persimmons without pesticides.", ans: "whose", wrongs: ["who", "which", "that"], reason: "先行詞 farmer 與無冠詞名詞 orchard 具所屬關係（農夫的果園），用所有格 whose。" },
          { stem: "The mentor to ______ I owe my love of physics retired last June.", ans: "whom", wrongs: ["who", "that", "which"], reason: "介系詞 to 正後方指人時，必須使用受格 whom，禁接 who 或 that。" },
          { stem: "She donated an antique violin ______ strings were crafted over a century ago.", ans: "whose", wrongs: ["which", "that", "what"], reason: "指物所有格（小提琴的琴弦）同樣用 whose + 無冠詞名詞。" },
          { stem: "All ______ we can do right now is monitor the barometer and wait for updates.", ans: "that", wrongs: ["what", "which", "who"], reason: "先行詞為不定代名詞 All 時，限定關代固定用 that（絕不可用 what）。" },
          { stem: "The hikers and the rescue dogs ______ survived the blizzard were welcomed back warmly.", ans: "that", wrongs: ["who", "which", "whom"], reason: "先行詞同時包含人（hikers）與動物（dogs），限定關代須統一用 that。" },
          { stem: "This is the most convincing speech ______ I have ever attended in high school.", ans: "that", wrongs: ["what", "whose", "where"], reason: "先行詞受最高級 the most convincing 修飾且子句缺受詞，慣用關代 that。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」的先行詞類別或格位與子句缺項不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化關係代名詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "確認先行詞是人、物、人與物並列或不定代名詞，並檢查後方子句缺主詞、受詞或所有格。",
              t.reason
            ],
            conceptBasis: "關係代名詞格位選擇與 that 專屬使用情境。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (en1-2-u1) Gen 2: 關係副詞 where/when/why 與介系詞+which ---------- */
    {
      templateId: "en-en1-2-u1-gen2",
      unitId: "en1-2-u1",
      title: "關係副詞（where / when / why）與介系詞＋which 缺項鑑別",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "I still remember the summer afternoon ______ our class launched its first weather balloon.", ans: "when", wrongs: ["which", "what", "whom"], reason: "後方子句主詞受詞完整，先行詞為時間 afternoon，選關係副詞 when (= on which)。" },
          { stem: "The quiet harbor ______ we visited during spring break is famous for its lighthouse.", ans: "which", wrongs: ["where", "when", "why"], reason: "後方動詞 visited 缺少受詞（visit the harbor），雖為地點名詞仍須選關代 which。" },
          { stem: "Nobody could figure out the exact reason ______ the satellite temporarily lost signal.", ans: "why", wrongs: ["which", "what", "where"], reason: "先行詞為 reason 且後方子句完整，選關係副詞 why (= for which)。" },
          { stem: "This is the historic courtyard in ______ local potters used to fire their clay kilns.", ans: "which", wrongs: ["where", "that", "what"], reason: "空格前已有介系詞 in，介系詞正後方只能接 which（禁接 where 或 that）。" },
          { stem: "The museum ______ the jade collection is displayed closes every Monday for maintenance.", ans: "where", wrongs: ["which", "what", "that"], reason: "後方被動子句 is displayed 完整不缺受詞，表「在該博物館內」，選 where (= in which)。" },
          { stem: "We will never forget the year ______ we spent volunteering at the coastal wildlife shelter.", ans: "which", wrongs: ["when", "where", "why"], reason: "動詞 spent 缺少時間受詞（spent the year），故須填關代 which，不可填 when。" },
          { stem: "The precision with ______ the watchmaker assembled the gears amazed every visitor.", ans: "which", wrongs: ["that", "how", "what"], reason: "介系詞 with 正後方指物（precision）必接 which（with which = 以此精準度）。" },
          { stem: "That café is the exact spot ______ I first sketched the blueprint for our solar car.", ans: "where", wrongs: ["which", "what", "who"], reason: "後方子句 I first sketched the blueprint 結構完整，先行詞為地點 spot，選 where。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」未通過「子句缺項檢驗」或違反介系詞後接 which 規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化關係副詞鑑別",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查後方子句是否完整：缺主／受詞選關代（which/that），完整不缺選關係副詞（where/when/why），前面若有介系詞則必選 which。",
              t.reason
            ],
            conceptBasis: "關係副詞與關係代名詞缺項檢驗、介系詞＋which 轉換。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (en1-2-u1) Gen 3: 非限定逗點、數量詞 of which 與抽象先行詞 ---------- */
    {
      templateId: "en-en1-2-u1-gen3",
      unitId: "en1-2-u1",
      title: "非限定關係子句、數量詞 of which/whom 與抽象先行詞 where",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The electric bus broke down on the bridge, ______ caused a twenty-minute delay.", ans: "which", wrongs: ["that", "what", "it"], reason: "逗點後指代前面整件事且兼負主詞與連接功能，只能用非限定關代 which。" },
          { stem: "[超綱延伸] The library received sixty rare botanical atlases, nearly half of ______ were hand-painted.", ans: "which", wrongs: ["them", "that", "what"], reason: "兩句間僅有逗點無 and，須用關代 which 承擔連接功能（half of which）。" },
          { stem: "[超綱延伸] We have reached a point ______ renewable storage batteries are cheaper than backup diesel generators.", ans: "where", wrongs: ["which", "that", "what"], reason: "a point 表抽象階段／臨界點，且後方子句結構完整，用 where (= at which)。" },
          { stem: "[超綱延伸] She mentored twelve interns last summer, and three of ______ later joined the core lab.", ans: "them", wrongs: ["whom", "who", "which"], reason: "前方已有對等連接詞 and，不可再用關代，須改用一般受格代名詞 them。" },
          { stem: "[超綱延伸] Dr. Wu, ______ research on deep-sea vents won global acclaim, will give Friday's keynote.", ans: "whose", wrongs: ["who", "whom", "that"], reason: "非限定子句中表示「吳博士的研究」，所有格用 whose。" },
          { stem: "[超綱延伸] The startup created an open workplace atmosphere ______ junior engineers feel safe questioning assumptions.", ans: "where", wrongs: ["which", "that", "whom"], reason: "atmosphere 屬抽象環境先行詞，且後方子句完整，選 where (= in which)。" },
          { stem: "[超綱延伸] The committee interviewed nine finalists, none of ______ had prior experience in Arctic fieldwork.", ans: "whom", wrongs: ["them", "who", "that"], reason: "僅有逗點無連接詞，介系詞 of 後指人（finalists）必用受格關代 whom。" },
          { stem: "[超綱延伸] Mount Jade, ______ rises nearly four thousand meters above sea level, is Taiwan's tallest peak.", ans: "which", wrongs: ["that", "where", "what"], reason: "專有名詞後接逗點構成非限定關係子句且缺主詞，必用 which（禁用 that）。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反非限定逗點禁忌、標點連接規則或抽象先行詞結構。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階關係子句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查是否有逗點（禁 that）、是否有對等連接詞 and（有 and 用 them，無 and 用 whom/which），或是否為抽象情境先行詞。",
              t.reason
            ],
            conceptBasis: "非限定關係子句、數量詞＋of＋whom/which 與抽象先行詞＋where。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (en1-2-u2) Gen 1: 名詞子句 that / what / whether / if 辨析 ---------- */
    {
      templateId: "en-en1-2-u2-gen1",
      unitId: "en1-2-u2",
      title: "名詞子句引導詞（that / what / whether / if）精準辨析",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "______ surprised the judges most was the simplicity of the student's water filter.", ans: "What", wrongs: ["That", "Whether", "Which"], reason: "主詞子句缺少主詞（___ surprised the judges），且前方無先行詞，選複合關代 What。" },
          { stem: "______ the ancient bridge survived three major earthquakes amazed modern structural engineers.", ans: "That", wrongs: ["What", "If", "Which"], reason: "後方子句主述完整且表既定事實，置於句首作單數主詞必用 That（不可省略）。" },
          { stem: "Our decision depends heavily on ______ the mountain trail reopens before Saturday.", ans: "whether", wrongs: ["if", "that", "what"], reason: "介系詞 on 後方表「是否」只能用 whether，絕對禁用 if。" },
          { stem: "The chemist could not decide ______ to repeat the trial or publish the current findings.", ans: "whether", wrongs: ["if", "that", "what"], reason: "緊接不定詞 to V（whether to V）表「是否要……」，只能用 whether。" },
          { stem: "Please write down ______ you observe during the first five minutes of the reaction.", ans: "what", wrongs: ["that", "whether", "if"], reason: "observe 缺少受詞且前方無先行詞，須用 what (= the things that)。" },
          { stem: "______ or not the ferry sails tonight will be announced at six o'clock.", ans: "Whether", wrongs: ["If", "That", "What"], reason: "置於句首且緊接 or not，必須使用 Whether。" },
          { stem: "The problem is ______ we do not have enough dry storage for the extra grain.", ans: "that", wrongs: ["what", "which", "if"], reason: "後方子句結構完整且陳述明確問題內容，作主詞補語用 that。" },
          { stem: "Everyone wondered ______ caused the sudden drop in pressure inside the chamber.", ans: "what", wrongs: ["that", "whether", "if"], reason: "wonder 後方子句缺主詞（___ caused...），表「是什麼導致」，選 what。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合子句完整性或 whether / if 的位置限制。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化名詞子句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先看子句缺不缺主／受詞（缺用 what，完整看語意用 that 或 whether），再檢核是否處於句首／介系詞後／or not 前（禁用 if）。",
              t.reason
            ],
            conceptBasis: "that / what / whether / if 名詞子句功能與使用界線。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (en1-2-u2) Gen 2: 虛主詞 It、虛受詞 it 與分裂強調句 ---------- */
    {
      templateId: "en-en1-2-u2-gen2",
      unitId: "en1-2-u2",
      title: "虛主詞 It、虛受詞 it 與分裂強調句（It is...that）",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "The bilingual signage at the station makes ______ much easier for tourists to transfer trains.", ans: "it", wrongs: ["that", "this", "what"], reason: "make + it (虛受詞) + Adj + for sb to V 為高頻固定結構，不可用 that 或 this 替代。" },
          { stem: "It was in this cramped basement workshop ______ the two sisters built their first electric violin.", ans: "that", wrongs: ["where", "which", "when"], reason: "去殼還原為完整句，屬分裂強調句；強調地點片語時連接詞仍必用 that，禁填 where。" },
          { stem: "It was extraordinarily generous ______ the retired teacher to donate her entire rare-book collection.", ans: "of", wrongs: ["for", "with", "to"], reason: "形容詞 generous 形容「人的品格特質」，搭配介系詞 of（It is kind/generous of sb to V）。" },
          { stem: "It was not until the final chapter ______ the detective revealed who had forged the diary.", ans: "that", wrongs: ["when", "which", "what"], reason: "固定強調句型 It was not until... that...（直到……才……）。" },
          { stem: "Many hikers find ______ exhausting to climb the steep ridge without trekking poles.", ans: "it", wrongs: ["that", "them", "there"], reason: "find + it (虛受詞) + OC (exhausting) + to V（真受詞）。" },
          { stem: "It is crucial ______ every lab partner to double-check the voltage before flipping the switch.", ans: "for", wrongs: ["of", "by", "at"], reason: "形容詞 crucial 評價「事情本身的重要性」，搭配介系詞 for。" },
          { stem: "It was Dr. Morales ______ first noticed the unusual glow on the radar screen.", ans: "who", wrongs: ["which", "where", "whom"], reason: "分裂強調句強調人作主詞（Dr. Morales），可用 who 或 that（不可用受格 whom 或 which）。" },
          { stem: "The company considers ______ a top priority that customer data remain encrypted.", ans: "it", wrongs: ["that", "what", "one"], reason: "consider + it (虛受詞) + N (a top priority) + that 子句（真受詞）。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反虛主詞／虛受詞 it 或分裂強調句搭配規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化虛受詞與強調句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "辨識是否為虛受詞（make/find/consider + it + OC + to V）或分裂強調句（It is/was... that/who...）。",
              t.reason
            ],
            conceptBasis: "虛主詞 It（for vs of）、虛受詞 it 與分裂強調句結構。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (en1-2-u2) Gen 3: 同位語子句、假設語氣與 whoever ---------- */
    {
      templateId: "en-en1-2-u2-gen3",
      unitId: "en1-2-u2",
      title: "同位語子句、要求建議假設語氣（(should)+VR）與 whoever",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The fire marshal recommended that every classroom ______ equipped with a carbon monoxide alarm.", ans: "be", wrongs: ["is", "was", "has been"], reason: "recommended 表「建議」，後方 that 子句須用假設語氣 (should) + 原形動詞 be。" },
          { stem: "[超綱延伸] ______ wins the regional robotics tournament will represent Taiwan in Osaka next spring.", ans: "Whoever", wrongs: ["No matter who", "Whomever", "Anyone"], reason: "子句作整個句子的主詞（名詞子句）且缺主格主詞，必用 Whoever（= Anyone who），禁填 No matter who。" },
          { stem: "[超綱延伸] There is growing evidence ______ early exposure to green spaces lowers childhood stress.", ans: "that", wrongs: ["which", "what", "where"], reason: "後方子句完整不缺主受詞，解釋抽象名詞 evidence 的具體內容，為同位語名詞子句，只能用 that。" },
          { stem: "[超綱延伸] It is imperative that the technician ______ the faulty valve before the pressure rises.", ans: "replace", wrongs: ["replaces", "replaced", "replacing"], reason: "It is imperative that... 表「極為必要」，後方動詞須用原形 replace（不加 -s）。" },
          { stem: "[超綱延伸] Where ______ the migratory black-faced spoonbills will build their next nesting site?", ans: "do you think", wrongs: ["you think", "did you thought", "are you thinking"], reason: "間接問句遇 think/believe/suppose 時，疑問詞 Where 提前至句首，中間插入 do you think，後方維持直述語序。" },
          { stem: "[超綱延伸] The slight tremble in his voice suggested that he ______ genuinely nervous during the interview.", ans: "was", wrongs: ["be", "should be", "is being"], reason: "suggest 在此作「暗示、顯示某過去事實」解，非「建議」，故依正常過去時態用 was。" },
          { stem: "[超綱延伸] You may share this open-source dataset with ______ needs it for non-commercial research.", ans: "whoever", wrongs: ["whomever", "no matter who", "whose"], reason: "介系詞 with 後接名詞子句，子句內缺主詞（___ needs it），故選主格 whoever。" },
          { stem: "[超綱延伸] The committee rejected the rumor ______ the historic lighthouse would be demolished.", ans: "that", wrongs: ["which", "what", "whether"], reason: "解釋抽象名詞 rumor 的完整內容，為同位語名詞子句，必用 that（不可換 which）。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反同位語子句、要求類假設語氣或 whoever 格位規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階名詞子句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "區分同位語（完整句＋that）、意志要求假設語氣（(should)+VR）與名詞子句 whoever。",
              t.reason
            ],
            conceptBasis: "同位語名詞子句、suggest/insist 假設語氣與 whoever/no matter who 辨析。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (en1-2-u3) Gen 1: 情態助動詞 + have p.p. ---------- */
    {
      templateId: "en-en1-2-u3-gen1",
      unitId: "en1-2-u3",
      title: "情態助動詞＋have p.p.（過去推測與懊悔）語意判別",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "The pavement is covered in puddles this morning; it ______ heavily overnight.", ans: "must have rained", wrongs: ["should have rained", "needn't have rained", "can't have rained"], reason: "依據滿地水窪的客觀證據對過去做肯定推測，用 must have rained。" },
          { stem: "You ______ bought extra bottled water—the campsite already has a clean filtration tap.", ans: "needn't have", wrongs: ["mustn't have", "can't have", "should have"], reason: "表「當時本不必買卻多買了」，用 needn't have + p.p.。" },
          { stem: "Leo ______ been the one who broke the vase; he was in Hualien with his family all weekend.", ans: "can't have", wrongs: ["mustn't have", "should have", "needn't have"], reason: "依據不在場證明對過去做否定推測（絕不可能），必用 can't have p.p.（禁用 mustn't）。" },
          { stem: "I ______ backed up my essay to the cloud before my laptop battery died last night.", ans: "should have", wrongs: ["must have", "can't have", "needn't have"], reason: "表事後懊悔「當時本應該備份卻沒做」，用 should have p.p.。" },
          { stem: "Hannah isn't answering her phone; she ______ left it inside her locker at the gym.", ans: "might have", wrongs: ["shouldn't have", "needn't have", "mustn't have"], reason: "無確鑿證據、對過去原因做出「有可能」的推測，用 might have p.p.。" },
          { stem: "You ______ spoken so rudely to the librarian; she was only trying to help.", ans: "shouldn't have", wrongs: ["mustn't have", "needn't have", "can't have"], reason: "表責備「當時本不應該如此無禮卻做了」，用 shouldn't have p.p.。" },
          { stem: "With such clear blue skies all afternoon, the hiker ______ lost her way because of fog.", ans: "couldn't have", wrongs: ["mustn't have", "should have", "needn't have"], reason: "晴朗無霧為反證，表過去絕不可能因起霧迷路，用 couldn't have p.p.。" },
          { stem: "The bakery shelves are completely empty by 2 p.m.; their new mango tarts ______ been a huge hit.", ans: "must have", wrongs: ["should have", "needn't have", "couldn't have"], reason: "下午兩點貨架全空，推斷芒果塔「一定大受歡迎」，用 must have p.p.。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」的推測程度或遺憾語氣與上下文線索矛盾。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化情態助動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "判斷上下文屬於「依證據推測過去（must/might/can't）」或「事後懊悔責備（should/shouldn't/needn't）」。",
              t.reason
            ],
            conceptBasis: "情態助動詞＋have p.p. 雙軌語意系統。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (en1-2-u3) Gen 2: 比較級修飾語、倍數比較與對象對等 ---------- */
    {
      templateId: "en-en1-2-u3-gen2",
      unitId: "en1-2-u3",
      title: "比較級修飾語、倍數比較與比較對象對等（that / those）",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "The annual rainfall in Keelung is significantly higher than ______ in Tainan.", ans: "that", wrongs: ["those", "it", "one"], reason: "比較對象須對等：rainfall 為不可數名詞，故用單數代名詞 that 替代 the annual rainfall。" },
          { stem: "The renovated science museum is nearly three times ______ the old building.", ans: "the size of", wrongs: ["as size as", "larger of", "size than"], reason: "倍數比較名詞結構：倍數 + the + 名詞（size/length/weight）+ of。" },
          { stem: "With the upgraded battery, the drone can fly ______ farther than our previous prototype.", ans: "much", wrongs: ["very", "so", "too"], reason: "修飾比較級 farther 須用專用程度副詞 much / far / even / a lot，禁用 very / so / too。" },
          { stem: "The street food prices in this night market are noticeably lower than ______ in downtown malls.", ans: "those", wrongs: ["that", "it", "them"], reason: "替代前文複數名詞 prices（比較對象對等），必須使用複數代名詞 those。" },
          { stem: "This bamboo fiber rope is twice ______ a nylon cord of the same thickness.", ans: "as strong as", wrongs: ["so strong as", "stronger as", "as stronger as"], reason: "倍數比較原級結構：倍數 + as + 原級形容詞 + as。" },
          { stem: "Of the two robotics designs submitted today, Team B's model is definitely ______.", ans: "the more compact", wrongs: ["more compact", "the most compact", "most compact"], reason: "看到「兩者之中（Of the two）」表較……者，比較級前方必加定冠詞 the。" },
          { stem: "No other mountain peak in Northeast Asia is higher ______ Yushan.", ans: "than", wrongs: ["as", "to", "from"], reason: "比較級 higher 表最高級語意（No other + 單數 N + 比較級 + than）。" },
          { stem: "This hybrid engine consumes half ______ fuel as the older model on highway trips.", ans: "as much", wrongs: ["as many", "more", "so much"], reason: "fuel 為不可數名詞，倍數／分數原級比較須用 half as much fuel as。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反比較級修飾、倍數詞序或比較對象單複數對等原則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化倍數與比較結構",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查比較級修飾詞、倍數比較固定句型（倍數 + as 原級 as / the N of）或比較對象單複數（that/those）。",
              t.reason
            ],
            conceptBasis: "比較級修飾語、倍數比較句型與平行比較對象。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (en1-2-u3) Gen 3: The more...the more、拉丁比較級與情態慣用語 ---------- */
    {
      templateId: "en-en1-2-u3-gen3",
      unitId: "en1-2-u3",
      title: "The + 比較級、拉丁比較級（to）與高階情態慣用語",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The higher the altitude climbs, ______ the atmospheric pressure becomes.", ans: "the lower", wrongs: ["lower", "the lowest", "as low as"], reason: "「越……越……」平行句型，後半句比較級前必保留定冠詞 the（the lower）。" },
          { stem: "[超綱延伸] All passengers must complete security screening at least thirty minutes prior ______ boarding.", ans: "to", wrongs: ["than", "from", "of"], reason: "拉丁字源比較詞 prior（在……之前）固定搭配介系詞 to。" },
          { stem: "[超綱延伸] When verifying online health claims, readers cannot be ______ skeptical of miracle cures.", ans: "too", wrongs: ["very", "so", "enough"], reason: "cannot be too + Adj 表「再……也不為過（務必高度懷疑）」，enough 須放形容詞後。" },
          { stem: "[超綱延伸] Since our ferry has been delayed by an hour, we ______ grab a warm bowl of noodles nearby.", ans: "may as well", wrongs: ["may well", "cannot too", "would rather not"], reason: "may as well + VR 表無更好選擇時的「不妨／乾脆就……」。" },
          { stem: "[超綱延伸] A bat is ______ a bird than a dolphin is a fish; both are warm-blooded mammals.", ans: "no more", wrongs: ["not more", "no less", "more than"], reason: "no more...than 表「兩者皆非（蝙蝠不是鳥，正如海豚不是魚）」。" },
          { stem: "[超綱延伸] Although the new camera lens is slightly heavier, its low-light performance is far superior ______ older models.", ans: "to", wrongs: ["than", "over", "with"], reason: "拉丁比較級 superior 固定接介系詞 to，禁用 than。" },
          { stem: "[超綱延伸] The unexpected discovery of underground ice ______ reshape future plans for lunar bases.", ans: "may well", wrongs: ["may as well", "cannot too", "needn't have"], reason: "may well + VR 表「很有可能／極可能（very likely）」。" },
          { stem: "[超綱延伸] The more diverse perspectives a research team includes, ______ creative its solutions tend to be.", ans: "the more", wrongs: ["more", "the most", "so much"], reason: "搭配後半句多音節形容詞 creative 構成「越……越……」，須填 the more。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合該比較結構或高階情態慣用語之精準語意。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化高階比較與情態",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "辨識拉丁比較級（superior/prior + to）、no more...than（兩者皆非）或高階情態慣用語（cannot...too / may well / may as well）。",
              t.reason
            ],
            conceptBasis: "拉丁比較級、The more...the more 與高階情態助動詞慣用語。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  window.ENGLISH_EXTRA_G1 = {
    gradeId: "en1",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
