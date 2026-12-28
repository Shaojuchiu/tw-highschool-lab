/* 國中英文八年級高密度原創閱讀測驗題組與確定性參數化文法產生器 — 108 課綱 */
(function () {
  const LABELS = ["A", "B", "C", "D"];

  /**
   * 確定性洗牌與選項組裝：保證正解均勻落於 A/B/C/D，且 4 選項嚴格互異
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
        items.push({
          label: LABELS[i],
          text: String(correctObj.text),
          analysis: String(correctObj.analysis)
        });
      } else {
        const w = rotatedWrongs[wIdx++];
        items.push({
          label: LABELS[i],
          text: String(w.text),
          analysis: String(w.analysis)
        });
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

  /* ==================== 12 篇 100% 原創八年級會考級英文閱讀文本（每單元 2 篇，每篇出 3 題） ==================== */
  const PASSAGES = {
    u1P1: {
      title: "Midnight Rescue on Pine Ridge Trail",
      meta: "Original Reading | ~215 words",
      blocks: [
        {
          label: "Reading",
          body: "On Saturday evening, mountain rescuers in Nantou received an urgent call from a pair of teenage hikers who had lost their way on Pine Ridge Trail. At 6:15 p.m., when thick fog suddenly covered the ridge, sixteen-year-old Owen and his cousin Ryan were taking photos near an old wooden lookout. While they were packing their tripods to head back, the temperature dropped sharply and the trail markers disappeared into the mist. Instead of wandering deeper into the dark woods, Owen remembered his scout leader's advice: stay put and conserve phone battery. He sent their GPS location to emergency services and turned on his whistle every few minutes. Meanwhile, three local rangers were already checking the lower gate when the alert came through on their radios. Carrying thermal blankets and high-beam headlamps, the team hiked uphill for forty minutes. When the rescuers finally spotted a blinking flashlight beam beside a large cedar tree, both boys were shivering but completely unhurt. Back at the trailhead, Owen admitted they had underestimated how fast mountain weather shifts. The ranger captain praised their calm decision to stay in one spot, noting that panicking hikers often make rescue searches far harder."
        }
      ]
    },
    u1P2: {
      title: "Dual Texts: The Rainstorm During Sports Day",
      meta: "Original Dual Texts | ~220 words",
      blocks: [
        {
          label: "Text A (School Newspaper Report)",
          body: "Friday's annual Sports Day at Riverside Junior High ended with an unforgettable twist. At 2:10 p.m., eighth-grade runners were warming up for the final 400-meter relay while cheerleaders were waving handmade paper flags in the stands. Just as the starting whistle blew, heavy rain poured down out of nowhere. Teachers quickly guided all students into the gymnasium, where the student council turned the delay into an indoor trivia contest."
        },
        {
          label: "Text B (Relay Runner's Journal)",
          body: "I couldn't believe our luck! While my teammates were stretching near Lane 3, I noticed dark clouds racing over the mountains, yet nobody expected rain so quickly. When the downpour hit, I had already stepped onto the starting block, and within ten seconds my sneakers were soaked. I felt disappointed at first, whereas my teammate Leo immediately began laughing and cheering up the younger runners. Running the postponed relay under a clear Monday sky actually felt even better."
        }
      ]
    },
    u2P1: {
      title: "The Hidden Cost of Impulse Snacking",
      meta: "Original Reading | ~215 words",
      blocks: [
        {
          label: "Reading",
          body: "Have you ever walked into a convenience store just to buy a notebook, only to walk out carrying a bottled milk tea and two bags of chips? Psychologists call this habit 'impulse buying,' and teenagers are especially likely to fall into it after a long day at school. Stores are carefully designed to encourage quick spending: bright snack racks sit right next to the checkout counter, where waiting customers easily grab extra treats without thinking. Although a single NT$45 drink seems harmless, buying one every weekday costs over NT$900 a month—nearly NT$11,000 a year! In a class project last semester, eighth-grade teacher Ms. Kao asked her students to keep a two-week spending diary. Many students were shocked to discover that they spent more money on after-school snacks than on books or movie tickets. To break the habit, Ms. Kao suggested practicing a simple 'ten-second pause': before paying for any unplanned item, stop to ask yourself whether you truly need it or are simply bored. Within a month, several students managed to save enough allowance to buy headphones they had wanted all year."
        }
      ]
    },
    u2P2: {
      title: "Dual Texts: Paper Planners vs. Digital Calendar Apps",
      meta: "Original Dual Texts | ~225 words",
      blocks: [
        {
          label: "Text A (Stationery Lover's Blog)",
          body: "In a world full of notifications, writing homework deadlines in a paper planner helps me stay calm and focused. It takes only two minutes each night to list tomorrow's tasks and highlight upcoming quizzes. Unlike a phone, a notebook never tempts me to start scrolling through short videos while checking my schedule. Plus, physically crossing off finished tasks gives me a satisfying sense of progress that no app can match."
        },
        {
          label: "Text B (Tech-Savvy Student's Reply)",
          body: "I used to carry a thick paper planner everywhere, yet I kept forgetting to bring it home from school! Switching to a free digital calendar solved that problem completely. Setting automatic reminders fifteen minutes before club practice keeps me from arriving late, and sharing a group schedule makes it easy for my science teammates to coordinate project meetings. For busy students who hate carrying extra weight in their backpacks, going digital is well worth trying."
        }
      ]
    },
    u3P1: {
      title: "A Floating Classroom on the Tamsui River",
      meta: "Original Reading | ~215 words",
      blocks: [
        {
          label: "Reading",
          body: "Next month, sixty eighth graders from Harbor Junior High will trade their desks and chalkboards for a solar-powered ferry on the Tamsui River. As part of a new marine science program, the school is going to launch a 'Floating Classroom' every second Friday of the semester. During the two-hour voyage, river biologists will teach students how to measure water clarity, record bird species along the mangroves, and test how tides change water saltiness. 'Reading about wetland ecosystems in a textbook sounds fine, but feeling the salty river breeze and smelling the tidal mud makes the lessons stick forever,' says science teacher Mr. Chang. Each student will receive a waterproof field notebook, and local fishermen are going to show the class traditional bamboo nets used fifty years ago. Before the trip, parents will attend an evening safety briefing, and the school will lend life vests and binoculars to every participant free of charge. If the first semester's voyages succeed, the city education bureau plans to open the program to ten more junior high schools next autumn."
        }
      ]
    },
    u3P2: {
      title: "Dual Texts: Will Robot Servers Replace Human Waiters?",
      meta: "Original Dual Texts | ~220 words",
      blocks: [
        {
          label: "Text A (Restaurant Owner's Interview)",
          body: "Next week, our noodle shop is going to introduce two rolling delivery robots. During busy weekend lunches, carrying heavy bowls of hot soup across a crowded room is exhausting for our staff. The robots will deliver orders straight to tables without spilling a drop, giving human waiters more time to greet guests warmly and answer menu questions. By next summer, I expect robotic helpers will have become a common sight in family restaurants."
        },
        {
          label: "Text B (Regular Diner's Comment)",
          body: "Watching a smiling robot roll past with a tray of dumplings looks amusing at first, especially for young kids. However, dining out is about more than fast food delivery. A machine cannot sense when an elderly guest needs a quieter seat, nor can it recommend a dish that tastes just right on a rainy evening. Robots may handle heavy trays well, but warm human hospitality will always remain the heart of a great meal."
        }
      ]
    },
    u4P1: {
      title: "Comparing Three Portable Bluetooth Speakers",
      meta: "Original Reading & Spec Table | ~225 words",
      blocks: [
        {
          label: "Reading",
          body: "Our school dance club needs a portable Bluetooth speaker for outdoor practices, so club officers tested three models within our NT$2,500 budget:\n\n• PocketBeat Mini: Price NT$1,190 | Weight 280g | Battery 8 hours | Water Resistance: Splash-proof only | Sound: Clear indoors, slightly weak outdoors.\n• TrailBoom Air: Price NT$1,850 | Weight 520g | Battery 15 hours | Water Resistance: Fully waterproof | Sound: Loud bass, steady even in wind.\n• StudioCube Pro: Price NT$2,390 | Weight 890g | Battery 12 hours | Water Resistance: Splash-proof only | Sound: Richest tone, ideal for quiet rooms.\n\nPocketBeat Mini is the lightest and least expensive model, yet its sound fades quickly in an open courtyard. StudioCube Pro produces the clearest vocals of the three, though it is more than three times as heavy as PocketBeat Mini and costs the most. For outdoor club rehearsals that sometimes face sudden drizzle, TrailBoom Air offers the longest battery life, stronger water protection than the other two, and louder outdoor volume—making it far more practical than either rival."
        }
      ]
    },
    u4P2: {
      title: "Why Smaller Class Libraries Get Read More Often",
      meta: "Original Reading | ~210 words",
      blocks: [
        {
          label: "Reading",
          body: "You might assume that the larger a school library is, the more books students will borrow. Surprisingly, a recent reading survey across twelve junior high schools found an unexpected twist: tiny 'corner bookshelves' placed inside homerooms often achieved higher checkout rates per book than massive central libraries. Why? Librarians explain that convenience plays a much bigger role than most adults realize. Walking three floors down to the main library during a ten-minute recess takes effort, whereas picking up a novel two steps from your desk takes five seconds. Moreover, when a homeroom shelf holds only thirty carefully chosen titles—rotated every month by student editors—readers feel less overwhelmed than when staring at ten thousand spines. 'The fewer choices staring at you during a short break, the faster you actually start reading,' noted reading coach Ms. Lin. Of course, central libraries remain irreplaceable for deep research reports; yet pairing a rich main library with lively classroom shelves proves far more effective than relying on either one alone."
        }
      ]
    },
    u5P1: {
      title: "Learning Pottery: When Clay Teaches Patience",
      meta: "Original Reading | ~215 words",
      blocks: [
        {
          label: "Reading",
          body: "When my aunt invited me to try a beginner pottery workshop in Yingge last month, I imagined shaping a neat teacup in ten minutes. Reality quickly humbled me! As soon as the instructor, Master Chen, had us center a wet lump of clay on the spinning wheel, my clay wobbled wildly and collapsed into a flat pancake. Watching Master Chen guide the wheel effortlessly made it look simple, yet every time I pressed slightly too hard, the walls tore apart. Instead of fixing my cup for me, Master Chen let me start over twice and simply told me to feel the clay turning steadily beneath my palms. On my third attempt, I slowed my breathing, kept my elbows steady, and finally watched a smooth little bowl rise between my fingers. After drying for a week, the studio had all our bowls glazed and fired in a hot kiln. Yesterday, the package arrived at my doorstep. Holding a crooked but glossy blue bowl I shaped completely by myself gave me a quiet pride that buying a perfect factory mug never could."
        }
      ]
    },
    u5P2: {
      title: "Dual Texts: Should Kids Do Household Chores Every Week?",
      meta: "Original Dual Texts | ~220 words",
      blocks: [
        {
          label: "Text A (Family Counselor's Column)",
          body: "Many well-meaning parents do all the cooking and laundry themselves so their teenagers can focus strictly on schoolwork. However, long-term studies show that letting children handle weekly chores—like folding clothes, washing rice, or taking out recycling—builds real-world confidence. When teens learn to take care of themselves early, they transition smoothly into dorm life later without feeling helpless."
        },
        {
          label: "Text B (Eighth-Grade Student's View)",
          body: "Last year, my parents had my older sister and me take turns cooking Saturday breakfast. At first, I hated being made to wake up early on weekends, and I even burned my first batch of toast. Still, after a few months, I noticed how proud I felt hearing my family compliment my scrambled eggs. Now I don't need anyone to remind me—making a good meal by myself actually helps me relax after a stressful exam week."
        }
      ]
    },
    u6P1: {
      title: "Taiwan's Nighttime Firefly Guardians",
      meta: "Original Reading | ~215 words",
      blocks: [
        {
          label: "Reading",
          body: "Every April and May, gentle yellow lights begin dancing along quiet mountain streams across Miaoli, Taichung, and Chiayi. Although fireflies appear tiny and delicate, they are one of nature's most reliable signs of a clean environment because their larvae can survive only in unpolluted soil and clear water. In the past, bright streetlights and chemical sprays caused firefly numbers to drop sharply in several valleys. Fortunately, local villages teamed up with schools to protect these glowing insects. Today, if visitors plan to join a nighttime firefly tour, guides ask everyone to follow three strict rules: cover flashlights with red cellophane, stay on marked paths, and never catch a single insect. Some visitors wonder why red light matters; biologists explain that fireflies rely on faint flashes to find mates, so harsh white camera beams blind them completely. One group of student volunteers guides tourists along the trail, while another group monitors water quality every weekend. Thanks to these shared efforts, most of the restored valleys now welcome thousands of fireflies each spring, proving that human communities and wildlife can thrive side by side."
        }
      ]
    },
    u6P2: {
      title: "Dual Texts: Two Ways to Spend Summer Vacation",
      meta: "Original Dual Texts | ~225 words",
      blocks: [
        {
          label: "Text A (Outdoor Camp Director)",
          body: "Although summer heat can be intense, spending July indoors staring at air-conditioned screens wastes a precious season. Joining a five-day coastal or mountain camp challenges teenagers to pitch tents, cook outdoors, and cooperate with new friends. Despite occasional mosquito bites and sore legs, almost every camper leaves with stronger resilience and unforgettable memories. If you want a summer story worth telling in September, step outside!"
        },
        {
          label: "Text B (Independent Learner's Essay)",
          body: "Summer camps sound exciting, yet they are not the only meaningful way to spend two free months. Some students thrive in noisy group camps, while others—like me—recharge best through quiet self-directed projects at home. Last summer, because I wanted to improve my drawing skills, I sketched one neighborhood building every morning and visited two local museums each week. If I were given ten summers again, I would still mix peaceful solo exploration with occasional trips with friends."
        }
      ]
    }
  };

  /* ==================== 靜態高密度閱讀題庫（每單元 6 題，共 36 題，100% 附原創英文 passage） ==================== */
  const staticByUnit = {
    "jh8-1-u1": [
      {
        id: "jhe8-u1-s1",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創閱讀細節題",
        passage: PASSAGES.u1P1,
        stem: "What were Owen and Ryan doing at 6:15 p.m. when thick fog suddenly covered Pine Ridge Trail?",
        options: [
          { label: "A", text: "They were building a campfire near the lower gate." },
          { label: "B", text: "They were taking photos near an old wooden lookout." },
          { label: "C", text: "They were hiking downhill with three local rangers." },
          { label: "D", text: "They were blowing whistles beside a cedar tree." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "依題幹關鍵字 6:15 p.m. 與 thick fog 回原文第二句掃讀。",
            "原文明確寫道：At 6:15 p.m., when thick fog suddenly covered the ridge, sixteen-year-old Owen and his cousin Ryan were taking photos near an old wooden lookout。"
          ],
          conceptBasis: "利用過去進行式定位突發事件發生當下的背景活動。",
          optionAnalysis: {
            A: "錯誤：文中未提及生火，且在起霧當下他們位於高處觀景台，非下方入口。",
            B: "正確：與原文 were taking photos near an old wooden lookout 完全相符。",
            C: "錯誤：三名巡山員是接到通報後才上山搜救，並非一開始同行。",
            D: "錯誤：吹哨子與站在雪松樹旁是迷路後待援的行動，非 6:15 p.m. 起霧當下。"
          }
        }
      },
      {
        id: "jhe8-u1-s2",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創閱讀語境猜字",
        passage: PASSAGES.u1P1,
        stem: "In the passage, what does the phrase 'stay put' most likely mean?",
        options: [
          { label: "A", text: "Run quickly toward the nearest town." },
          { label: "B", text: "Remain in the same place without moving away." },
          { label: "C", text: "Turn off all electronic devices immediately." },
          { label: "D", text: "Climb to the top of the tallest tree." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "檢視 stay put 前後文：Instead of wandering deeper into the dark woods, Owen remembered his scout leader's advice: stay put...。",
            "後段巡山員隊長也呼應 praised their calm decision to stay in one spot，直接點出 stay put 等於「待在原地不動」。"
          ],
          conceptBasis: "透過對比片語（Instead of wandering）與後文同義重述（stay in one spot）推測片語意義。",
          optionAnalysis: {
            A: "錯誤：與 Instead of wandering deeper 語意相反。",
            B: "正確：與後文 stay in one spot 完全同義。",
            C: "錯誤：Owen 有保留電量並發送 GPS，並非關掉所有電子設備。",
            D: "錯誤：文中並未建議爬上最高的樹。"
          }
        }
      },
      {
        id: "jhe8-u1-s3",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀推論題",
        passage: PASSAGES.u1P1,
        stem: "[超綱延伸] What can be inferred from the ranger captain's final comment?",
        options: [
          { label: "A", text: "Teenagers should never be allowed to bring cameras onto mountain trails." },
          { label: "B", text: "Hikers who keep moving in panic are much more difficult for rescue teams to locate." },
          { label: "C", text: "Thick fog on Pine Ridge Trail only happens after midnight in winter." },
          { label: "D", text: "Owen and Ryan waited more than four hours before calling for help." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位結尾句：The ranger captain praised their calm decision to stay in one spot, noting that panicking hikers often make rescue searches far harder。",
            "由此推論：恐慌亂跑的登山客會讓搜救隊更難找到位置。"
          ],
          conceptBasis: "[超綱延伸] 敘事結尾評論的深層推論與因果理解。",
          optionAnalysis: {
            A: "錯誤：隊長並未禁止青少年帶相機上山。",
            B: "正確：由 panicking hikers often make rescue searches far harder 合理推得。",
            C: "錯誤：文中事件發生於傍晚 6:15 p.m.，非僅限冬季午夜。",
            D: "錯誤：搜救隊上山花了 40 分鐘，文中未提及他們等了超過四小時才求救。"
          }
        }
      },
      {
        id: "jhe8-u1-s4",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創雙文本細節題",
        passage: PASSAGES.u1P2,
        stem: "According to Text A, how did the student council use the delay inside the gymnasium?",
        options: [
          { label: "A", text: "They held an indoor trivia contest for the students." },
          { label: "B", text: "They ran the 400-meter relay around the basketball court." },
          { label: "C", text: "They taught cheerleaders how to fold paper flags." },
          { label: "D", text: "They handed out dry sneakers to all eighth-grade runners." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "掃讀 Text A 最後一句：Teachers quickly guided all students into the gymnasium, where the student council turned the delay into an indoor trivia contest。",
            "對應選項 A。"
          ],
          conceptBasis: "雙文本細節定位與事件轉換理解。",
          optionAnalysis: {
            A: "正確：與原文 turned the delay into an indoor trivia contest 完全吻合。",
            B: "錯誤：Text B 顯示接力賽改到週一晴天舉行，未在體育館跑。",
            C: "錯誤：啦啦隊原本就已做好手繪紙旗。",
            D: "錯誤：文中未提及學生會發放乾球鞋。"
          }
        }
      },
      {
        id: "jhe8-u1-s5",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本比較題",
        passage: PASSAGES.u1P2,
        stem: "How did the writer's initial reaction to the rain in Text B differ from Leo's reaction?",
        options: [
          { label: "A", text: "The writer laughed loudly, while Leo felt angry about getting wet." },
          { label: "B", text: "The writer felt disappointed at first, whereas Leo started laughing and cheering others up." },
          { label: "C", text: "Both the writer and Leo wanted to cancel the relay race permanently." },
          { label: "D", text: "Leo ran into the gymnasium first, while the writer stayed on the track." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 關鍵對比句：I felt disappointed at first, whereas my teammate Leo immediately began laughing and cheering up the younger runners。",
            "whereas 表示「然而」，呈現兩人截然不同的情緒反應。"
          ],
          conceptBasis: "對比連接詞（whereas / while）在雙人情緒比較中的精準解讀。",
          optionAnalysis: {
            A: "錯誤：將作者與 Leo 的反應完全顛倒。",
            B: "正確：完整對照作者起初失望、Leo 立刻大笑並鼓舞學弟妹的差異。",
            C: "錯誤：兩人都未主張永久取消比賽。",
            D: "錯誤：Text B 未提及誰先跑進體育館。"
          }
        }
      },
      {
        id: "jhe8-u1-s6",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本整合題",
        passage: PASSAGES.u1P2,
        stem: "[超綱延伸] Which detail appears ONLY in Text B and NOT in Text A?",
        options: [
          { label: "A", text: "Heavy rain interrupted the eighth-grade relay race on Friday." },
          { label: "B", text: "Runners were preparing for the race before the rain started." },
          { label: "C", text: "The postponed relay race was eventually held under a clear Monday sky." },
          { label: "D", text: "Teachers guided students into the gymnasium during the storm." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "交叉比對 Text A 與 Text B 的資訊範圍。",
            "選項 (A)、(B) 兩篇皆有提及；選項 (D) 僅見於 Text A；選項 (C)（週一晴空補賽）僅出現在 Text B 最後一句。"
          ],
          conceptBasis: "[超綱延伸] 雙文本資訊來源歸屬（Cross-text Verification）判讀。",
          optionAnalysis: {
            A: "錯誤：Text A 與 Text B 均有提到週五大雨中斷接力賽。",
            B: "錯誤：Text A 寫 warming up，Text B 寫 stretching，兩篇皆有提及。",
            C: "正確：僅 Text B 結尾提及 Running the postponed relay under a clear Monday sky。",
            D: "錯誤：老師帶學生進體育館的細節在 Text A，不在 Text B。"
          }
        }
      }
    ],

    "jh8-1-u2": [
      {
        id: "jhe8-u2-s1",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創閱讀細節題",
        passage: PASSAGES.u2P1,
        stem: "Why do convenience stores place bright snack racks right next to the checkout counter?",
        options: [
          { label: "A", text: "To encourage waiting customers to grab extra treats quickly without thinking." },
          { label: "B", text: "To help junior high students finish their spending diaries faster." },
          { label: "C", text: "To remind customers to buy notebooks and pens before leaving." },
          { label: "D", text: "To make checkout lines move twice as slowly after school." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位原文第三句：Stores are carefully designed to encourage quick spending: bright snack racks sit right next to the checkout counter, where waiting customers easily grab extra treats without thinking。",
            "對應選項 A。"
          ],
          conceptBasis: "不定詞表目的（to encourage...）之閱讀細節定位。",
          optionAnalysis: {
            A: "正確：與原文 encourage quick spending... grab extra treats without thinking 完全相符。",
            B: "錯誤：記帳日記是高老師的班級作業，與超商陳設目的無關。",
            C: "錯誤：文中是指本來只想買筆記本卻順手多買零食飲料。",
            D: "錯誤：超商並非刻意讓結帳變慢。"
          }
        }
      },
      {
        id: "jhe8-u2-s2",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創閱讀語境猜字",
        passage: PASSAGES.u2P1,
        stem: "In the passage, what does the 'ten-second pause' method ask students to do?",
        options: [
          { label: "A", text: "Hold their breath for ten seconds before walking into a store." },
          { label: "B", text: "Stop and ask themselves whether they truly need an unplanned item before paying." },
          { label: "C", text: "Count their allowance in ten seconds at the checkout counter." },
          { label: "D", text: "Wait ten seconds before drinking a cold bottle of milk tea." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "回原文定位 'ten-second pause' 冒號後的解釋：before paying for any unplanned item, stop to ask yourself whether you truly need it or are simply bored。",
            "注意 stop to ask yourself 表「停下來去問自己」。"
          ],
          conceptBasis: "冒號釋義掃讀與 stop + to V（停下來去做某事）句意理解。",
          optionAnalysis: {
            A: "錯誤：文中未提及憋氣。",
            B: "正確：精準對應結帳前停下來自我檢視是否真的需要該項計畫外商品。",
            C: "錯誤：並非十秒數零用錢。",
            D: "錯誤：與喝奶茶前等待無關。"
          }
        }
      },
      {
        id: "jhe8-u2-s3",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀推論題",
        passage: PASSAGES.u2P1,
        stem: "[超綱延伸] What is the main lesson Ms. Kao's class project proved to her students?",
        options: [
          { label: "A", text: "Small daily snacks add up to a surprisingly large amount of money over time." },
          { label: "B", text: "Buying headphones is always cheaper than buying books or movie tickets." },
          { label: "C", text: "Students should stop going to convenience stores completely for an entire year." },
          { label: "D", text: "Keeping a diary takes too much time away from studying for exams." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "整合全篇論點：每天一杯 45 元看似無害，一年竟近 NT$11,000；記帳後學生驚覺零食花費竟高於買書看電影，戒除衝動消費後一個月就存下耳機錢。",
            "歸納核心啟示：看似微小的日常零食開銷累積起來非常可觀。"
          ],
          conceptBasis: "[超綱延伸] 段落主旨歸納與數據論證理解。",
          optionAnalysis: {
            A: "正確：精準總結「小額衝動消費日積月累成大筆支出」的核心主旨。",
            B: "錯誤：文中未比較耳機與書本、電影票的價格。",
            C: "錯誤：高老師是教導「十秒暫停思考」，非禁止進入超商一年。",
            D: "錯誤：文中完全肯定記帳日記的正面效果。"
          }
        }
      },
      {
        id: "jhe8-u2-s4",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創雙文本細節題",
        passage: PASSAGES.u2P2,
        stem: "According to Text A, why does the blogger prefer a paper planner over a phone?",
        options: [
          { label: "A", text: "A paper planner automatically reminds them fifteen minutes before club practice." },
          { label: "B", text: "A paper planner never tempts them to scroll through short videos while checking tasks." },
          { label: "C", text: "A paper planner lets science teammates edit the same schedule online." },
          { label: "D", text: "A paper planner makes their backpack much lighter than carrying a phone." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text A 第三句：Unlike a phone, a notebook never tempts me to start scrolling through short videos while checking my schedule。",
            "對應選項 B。"
          ],
          conceptBasis: "雙文本核心理由定位與動名詞（scrolling）理解。",
          optionAnalysis: {
            A: "錯誤：自動提醒功能是 Text B 數位行事曆的優點。",
            B: "正確：直接對應紙本手帳不會讓人分心滑短影音的優勢。",
            C: "錯誤：共享群組行事曆是 Text B 數位工具的優點。",
            D: "錯誤：Text B 反而說帶厚紙本手帳會增加書包重量。"
          }
        }
      },
      {
        id: "jhe8-u2-s5",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本細節題",
        passage: PASSAGES.u2P2,
        stem: "What problem did the writer of Text B have when using a paper planner in the past?",
        options: [
          { label: "A", text: "They spent over two hours every night highlighting quizzes." },
          { label: "B", text: "They kept forgetting to bring the paper planner home from school." },
          { label: "C", text: "They disliked the feeling of crossing off finished tasks." },
          { label: "D", text: "They could not afford to buy a new paper planner each semester." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 第一句：I used to carry a thick paper planner everywhere, yet I kept forgetting to bring it home from school!。",
            "注意 used to V（過去常常）與 keep + V-ing（不斷地……）及 forget to V（忘記要帶）。"
          ],
          conceptBasis: "used to + V、keep + V-ing 與 forget to V 綜合語意判讀。",
          optionAnalysis: {
            A: "錯誤：Text A 提到每晚只要兩分鐘，非兩小時。",
            B: "正確：與原文 kept forgetting to bring it home from school 完全一致。",
            C: "錯誤：Text B 未表示討厭劃掉已完成事項的感覺。",
            D: "錯誤：文中未提及紙本手帳太貴買不起。"
          }
        }
      },
      {
        id: "jhe8-u2-s6",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本推論題",
        passage: PASSAGES.u2P2,
        stem: "[超綱延伸] Based on Text A and Text B, who would most likely prefer a digital calendar app?",
        options: [
          { label: "A", text: "A student who gets distracted by phone notifications every two minutes." },
          { label: "B", text: "A student who enjoys writing with colorful pens and crossing off paper checklists." },
          { label: "C", text: "A student who needs to share meeting times with teammates and often forgets notebooks at school." },
          { label: "D", text: "A student who does not own a smartphone or computer." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "整合 Text B 數位行事曆的適用對象特徵：常忘記帶筆記本、需要自動提醒、需要與組員共享進度、不想增加書包重量。",
            "選項 C 完整契合 Text B 所描述的適用情境。"
          ],
          conceptBasis: "[超綱延伸] 跨文本情境應用與讀者需求配對推理。",
          optionAnalysis: {
            A: "錯誤：容易被手機通知分心的學生更適合 Text A 的紙本手帳。",
            B: "錯誤：喜歡手寫與劃掉紙本清單的是 Text A 的紙本愛好者。",
            C: "正確：精準呼應 Text B 的團隊共享與防忘帶兩大痛點解方。",
            D: "錯誤：沒有手機或電腦者無法使用數位行事曆 App。"
          }
        }
      }
    ],

    "jh8-1-u3": [
      {
        id: "jhe8-u3-s1",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創閱讀細節題",
        passage: PASSAGES.u3P1,
        stem: "What will the school lend to every student participant for free before the river voyage?",
        options: [
          { label: "A", text: "Traditional bamboo nets and fishing poles." },
          { label: "B", text: "Life vests and binoculars." },
          { label: "C", text: "Solar panels and water bottles." },
          { label: "D", text: "Marine science textbooks and chalkboards." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀原文關鍵字 lend 與 free of charge。",
            "原文明確寫道：the school will lend life vests and binoculars to every participant free of charge。"
          ],
          conceptBasis: "授與動詞 lend + 物 + to + 人之細節擷取。",
          optionAnalysis: {
            A: "錯誤：傳統竹網是當地漁民要「展示（show）」給學生看的，非免費出借。",
            B: "正確：救生衣（life vests）與雙筒望遠鏡（binoculars）與原文完全吻合。",
            C: "錯誤：太陽能是渡輪動力來源，文中未提及出借太陽能板。",
            D: "錯誤：文中開頭說學生將「離開」課本與黑板到船上學習。"
          }
        }
      },
      {
        id: "jhe8-u3-s2",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創閱讀語境猜字",
        passage: PASSAGES.u3P1,
        stem: "In Mr. Chang's quote, what does 'makes the lessons stick forever' most likely mean?",
        options: [
          { label: "A", text: "Makes the students' shoes stick in the muddy riverbank." },
          { label: "B", text: "Helps students remember what they learned for a very long time." },
          { label: "C", text: "Forces students to glue mangrove leaves into their notebooks." },
          { label: "D", text: "Causes the ferry to stop moving in shallow tidal water." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "檢視上下文：Reading about wetland ecosystems in a textbook sounds fine, but feeling the salty river breeze and smelling the tidal mud makes the lessons stick forever。",
            "對比課本閱讀與親身五官體驗，stick forever 指「讓所學深深烙印在腦海中、長久不忘」。"
          ],
          conceptBasis: "透過語境對比理解英文慣用語 stick（牢記於心）。",
          optionAnalysis: {
            A: "錯誤：誤將 stick 望文生義為鞋子黏在泥巴裡。",
            B: "正確：精準詮釋親身感官學習帶來的長久記憶效果。",
            C: "錯誤：文中未提及將紅樹林葉子黏進筆記本。",
            D: "錯誤：與渡輪擱淺無關。"
          }
        }
      },
      {
        id: "jhe8-u3-s3",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀推論題",
        passage: PASSAGES.u3P1,
        stem: "[超綱延伸] What can we learn about the future of the 'Floating Classroom' program?",
        options: [
          { label: "A", text: "It will replace all regular math and English classes at Harbor Junior High." },
          { label: "B", text: "It may expand to ten additional junior high schools next fall if the first semester goes well." },
          { label: "C", text: "Parents are not allowed to learn about the safety rules before the trip." },
          { label: "D", text: "Students must pay a high fee to borrow waterproof notebooks and binoculars." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位最後一句：If the first semester's voyages succeed, the city education bureau plans to open the program to ten more junior high schools next autumn。",
            "autumn 與選項 B 的 fall 同義，open to ten more 對應 expand to ten additional。"
          ],
          conceptBasis: "[超綱延伸] 未來條件句與同義改寫（autumn = fall / ten more = ten additional）推理。",
          optionAnalysis: {
            A: "錯誤：課程僅在每兩週一次的週五進行兩小時，不會取代所有常規課程。",
            B: "正確：完整對應最後一句的條件與擴展計畫。",
            C: "錯誤：家長行前將參加晚間安全說明會（evening safety briefing）。",
            D: "錯誤：望遠鏡與救生衣免費出借（free of charge）。"
          }
        }
      },
      {
        id: "jhe8-u3-s4",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創雙文本細節題",
        passage: PASSAGES.u3P2,
        stem: "According to Text A, why is the noodle shop owner introducing delivery robots?",
        options: [
          { label: "A", text: "To fire all human waiters and cut staff costs to zero." },
          { label: "B", text: "To carry heavy bowls of hot soup so human waiters have more time to greet guests." },
          { label: "C", text: "To cook dumplings faster during quiet weekday mornings." },
          { label: "D", text: "To entertain children who refuse to eat noodles." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text A 第二、三句：carrying heavy bowls of hot soup across a crowded room is exhausting... The robots will deliver orders... giving human waiters more time to greet guests warmly。",
            "對應選項 B。"
          ],
          conceptBasis: "雙文本觀點細節定位與未來式行動目的理解。",
          optionAnalysis: {
            A: "錯誤：老闆是為了分擔端湯重物、讓員工有更多時間招呼客人，非開除所有員工。",
            B: "正確：與原文完全相符。",
            C: "錯誤：機器人負責送餐（delivery），不負責煮水餃，且重點在週末尖峰時段。",
            D: "錯誤：逗小孩開心是 Text B 顧客的觀察，非老闆引進的主因。"
          }
        }
      },
      {
        id: "jhe8-u3-s5",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本觀點題",
        passage: PASSAGES.u3P2,
        stem: "What limitation of delivery robots does the diner in Text B point out?",
        options: [
          { label: "A", text: "Robots frequently spill hot soup onto crowded restaurant floors." },
          { label: "B", text: "Robots cannot sense a guest's personal needs or offer warm human hospitality." },
          { label: "C", text: "Robots are too noisy for elderly customers to enjoy their dumplings." },
          { label: "D", text: "Robots break down every rainy evening during weekend lunches." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 轉折句 However 之後：A machine cannot sense when an elderly guest needs a quieter seat, nor can it recommend a dish that tastes just right... warm human hospitality will always remain the heart of a great meal。",
            "歸納出機器人缺乏察覺個人需求與人情溫度（warm human hospitality）的能力。"
          ],
          conceptBasis: "連綴動詞（tastes just right）與雙文本核心反論擷取。",
          optionAnalysis: {
            A: "錯誤：Text A 明確指出機器人送餐不會灑出一滴湯（without spilling a drop）。",
            B: "正確：精準概括 Text B 對機器人缺乏同理與人情溫度的核心評析。",
            C: "錯誤：文中未提及機器人很吵。",
            D: "錯誤：文中提到雨夜是舉例推薦合適菜色，並非指機器人雨夜會故障。"
          }
        }
      },
      {
        id: "jhe8-u3-s6",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本共識題",
        passage: PASSAGES.u3P2,
        stem: "[超綱延伸] On which point do the writers of Text A and Text B AGREE?",
        options: [
          { label: "A", text: "Delivery robots are good at carrying heavy trays or bowls, while human warmth still matters." },
          { label: "B", text: "Human waiters will completely disappear from family restaurants by next summer." },
          { label: "C", text: "Customers should never visit restaurants that use robotic helpers." },
          { label: "D", text: "Robots are better than humans at recommending dishes on rainy nights." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "交叉比對雙方共識：Text A 強調機器人分擔重碗讓員工有時間溫暖招呼客人；Text B 最後一句也承認 Robots may handle heavy trays well, but warm human hospitality will always remain the heart of a great meal。",
            "兩者都認同「機器人擅長搬重物送餐，但人情溫度依然關鍵」。"
          ],
          conceptBasis: "[超綱延伸] 跨文本共識（Consensus）整合與未來完成式（will have become）精準判讀。",
          optionAnalysis: {
            A: "正確：精準捕捉兩篇文章共同肯定的分工平衡點。",
            B: "錯誤：Text A 說機器人將變得常見（a common sight），並未說人類服務生會消失。",
            C: "錯誤：Text B 並未呼籲抵制機器人餐廳。",
            D: "錯誤：Text B 明確指出機器人「無法」在雨夜推薦最合胃口的菜。"
          }
        }
      }
    ],
    "jh8-2-u1": [
      {
        id: "jhe8-u4-s1",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創規格表細節題",
        passage: PASSAGES.u4P1,
        stem: "Which Bluetooth speaker has the longest battery life among the three models?",
        options: [
          { label: "A", text: "PocketBeat Mini" },
          { label: "B", text: "TrailBoom Air" },
          { label: "C", text: "StudioCube Pro" },
          { label: "D", text: "TrailBoom Air and StudioCube Pro have the same battery life." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀三款喇叭電池續航數據：PocketBeat Mini 8 小時、TrailBoom Air 15 小時、StudioCube Pro 12 小時。",
            "15 小時為三者最長，對應 TrailBoom Air。"
          ],
          conceptBasis: "商品規格表數據掃讀與最高級 the longest 核對。",
          optionAnalysis: {
            A: "錯誤：PocketBeat Mini 僅 8 小時，為三者最短。",
            B: "正確：15 小時為三者中續航力最長。",
            C: "錯誤：StudioCube Pro 為 12 小時，次於 TrailBoom Air。",
            D: "錯誤：15 小時與 12 小時不同。"
          }
        }
      },
      {
        id: "jhe8-u4-s2",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創規格表比較題",
        passage: PASSAGES.u4P1,
        stem: "According to the table and description, why is TrailBoom Air considered the most practical pick for the dance club?",
        options: [
          { label: "A", text: "It is lighter and cheaper than PocketBeat Mini." },
          { label: "B", text: "It offers full waterproofing, the longest battery life, and loud outdoor sound." },
          { label: "C", text: "It produces the richest quiet-room tone among all three models." },
          { label: "D", text: "It is more than three times as heavy as PocketBeat Mini." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位最後一句：For outdoor club rehearsals that sometimes face sudden drizzle, TrailBoom Air offers the longest battery life, stronger water protection than the other two, and louder outdoor volume。",
            "對應選項 B。"
          ],
          conceptBasis: "多維度規格比較（防水、續航、戶外音量）與最高級／比較級句意整合。",
          optionAnalysis: {
            A: "錯誤：最輕最便宜的是 PocketBeat Mini（280g / NT$1,190），非 TrailBoom Air。",
            B: "正確：完整符合戶外熱舞社團的三大實用優勢。",
            C: "錯誤：室內細緻音質最佳的是 StudioCube Pro。",
            D: "錯誤：重達 PocketBeat Mini 三倍以上的是 StudioCube Pro（890g vs. 280g）。"
          }
        }
      },
      {
        id: "jhe8-u4-s3",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖規格表推理題",
        passage: PASSAGES.u4P1,
        stem: "[超綱延伸] If a student only plans to listen to classical music in a quiet bedroom and does NOT mind weight or price within NT$2,500, which model best fits their needs?",
        options: [
          { label: "A", text: "PocketBeat Mini, because its sound is weakest outdoors." },
          { label: "B", text: "TrailBoom Air, because it is completely waterproof in heavy rain." },
          { label: "C", text: "StudioCube Pro, because it delivers the richest tone and clearest vocals for quiet rooms." },
          { label: "D", text: "None of the three, because all of them cost more than NT$2,500." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "分析新情境條件：安靜臥室聽古典樂、不在意重量、預算 NT$2,500 內。",
            "核對 StudioCube Pro：價格 NT$2,390（預算內），特色為 Richest tone, ideal for quiet rooms 與 clearest vocals of the three，完美符合需求。"
          ],
          conceptBasis: "[超綱延伸] 跨條件規格匹配與倍數／最高級資訊應用。",
          optionAnalysis: {
            A: "錯誤：PocketBeat Mini 強項在輕便便宜，音質不如 StudioCube Pro。",
            B: "錯誤：臥室聽音樂不需要強調完全防水與戶外重低音。",
            C: "正確：StudioCube Pro 價格在預算內且專攻安靜室內的豐富音色與清晰人聲。",
            D: "錯誤：三款價格皆低於 NT$2,500（最貴的 StudioCube Pro 為 NT$2,390）。"
          }
        }
      },
      {
        id: "jhe8-u4-s4",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創閱讀細節題",
        passage: PASSAGES.u4P2,
        stem: "According to the librarians, why do homeroom corner bookshelves often have higher checkout rates per book?",
        options: [
          { label: "A", text: "Because homeroom shelves hold ten thousand more books than central libraries." },
          { label: "B", text: "Because students can grab a book in five seconds during a short recess without walking three floors." },
          { label: "C", text: "Because central libraries are closed to eighth-grade students during school hours." },
          { label: "D", text: "Because students are paid extra credit every time they touch a classroom shelf." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原文 Why? 之後的解釋：Walking three floors down to the main library during a ten-minute recess takes effort, whereas picking up a novel two steps from your desk takes five seconds。",
            "對應選項 B：便利性讓學生在短下課即可五秒拿到書。"
          ],
          conceptBasis: "比較級因果細節定位（higher checkout rates / much bigger role）。",
          optionAnalysis: {
            A: "錯誤：班級書架只放三十本精選書，中央圖書館才有一萬本書。",
            B: "正確：完整對應「不用走三層樓、五秒隨手取閱」的便利優勢。",
            C: "錯誤：文中未提及中央圖書館對八年級關閉。",
            D: "錯誤：文中未提及額外加分獎勵。"
          }
        }
      },
      {
        id: "jhe8-u4-s5",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創閱讀語境猜字",
        passage: PASSAGES.u4P2,
        stem: "In the passage, what does the word 'overwhelmed' most likely mean when students stare at ten thousand book spines?",
        options: [
          { label: "A", text: "Too flooded by too many choices to decide easily." },
          { label: "B", text: "Excited to carry all ten thousand books home at once." },
          { label: "C", text: "Annoyed because the library has no books on science." },
          { label: "D", text: "Relaxed and ready to fall asleep on the library floor." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "結合前後句推斷：when a homeroom shelf holds only thirty carefully chosen titles... readers feel less overwhelmed than when staring at ten thousand spines. 'The fewer choices staring at you..., the faster you actually start reading.'",
            "由「選擇越少越快開始讀」反推 overwhelmed 意指「面對過多選擇而不知所措、感到壓迫」。"
          ],
          conceptBasis: "透過「The + 比較級, the + 比較級」上下文線索推測詞義（overwhelmed）。",
          optionAnalysis: {
            A: "正確：精準對應面對海量書背時的選擇困難與資訊過載感。",
            B: "錯誤：與「選擇越多越慢開始讀」語意相反。",
            C: "錯誤：文中未提及圖書館缺少科學書籍。",
            D: "錯誤：overwhelmed 並非放鬆想睡之意。"
          }
        }
      },
      {
        id: "jhe8-u4-s6",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀主旨題",
        passage: PASSAGES.u4P2,
        stem: "[超綱延伸] What is the writer's final conclusion about central libraries and classroom bookshelves?",
        options: [
          { label: "A", text: "Schools should close their central libraries and move every book into homerooms." },
          { label: "B", text: "Combining a rich central library with accessible classroom shelves works better than using only one." },
          { label: "C", text: "Classroom bookshelves are useless for writing deep research reports, so they should be removed." },
          { label: "D", text: "The larger a classroom shelf is, the fewer students will want to read novels." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位結尾句：Of course, central libraries remain irreplaceable for deep research reports; yet pairing a rich main library with lively classroom shelves proves far more effective than relying on either one alone。",
            "對應選項 B：兩者搭配效果遠勝單靠其中之一。"
          ],
          conceptBasis: "[超綱延伸] 議論文平衡結論（pairing A with B proves far more effective）掌握。",
          optionAnalysis: {
            A: "錯誤：原文明確肯定中央圖書館對深度研究無可取代（irreplaceable）。",
            B: "正確：精準改寫 pairing a rich main library with lively classroom shelves proves far more effective。",
            C: "錯誤：作者大力推薦班級書架，未主張移除。",
            D: "錯誤：作者並非否定書架規模，而是強調兩者互補的價值。"
          }
        }
      }
    ],

    "jh8-2-u2": [
      {
        id: "jhe8-u5-s1",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創閱讀細節題",
        passage: PASSAGES.u5P1,
        stem: "What happened to the writer's clay during their first attempt on the spinning wheel?",
        options: [
          { label: "A", text: "It turned into a perfect teacup in ten minutes." },
          { label: "B", text: "It wobbled wildly and collapsed into a flat pancake." },
          { label: "C", text: "It cracked inside the hot kiln after glazing." },
          { label: "D", text: "Master Chen immediately shaped it into a blue bowl for the writer." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原文第三句：As soon as the instructor, Master Chen, had us center a wet lump of clay on the spinning wheel, my clay wobbled wildly and collapsed into a flat pancake。",
            "對應選項 B。"
          ],
          conceptBasis: "使役動詞（had us center）與敘事事件細節定位。",
          optionAnalysis: {
            A: "錯誤：十分鐘做出完美茶杯只是作者課前的想像（imagined）。",
            B: "正確：與原文 wobbled wildly and collapsed into a flat pancake 完全吻合。",
            C: "錯誤：碗最後完整寄達家門口，並未在窯裡裂開。",
            D: "錯誤：陳師傅並未幫作者代修（Instead of fixing my cup for me, Master Chen let me start over twice）。"
          }
        }
      },
      {
        id: "jhe8-u5-s2",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創閱讀語境猜字",
        passage: PASSAGES.u5P1,
        stem: "In the last sentence, why does the writer describe the finished blue bowl as 'crooked'?",
        options: [
          { label: "A", text: "It was slightly uneven in shape, not as perfectly symmetrical as a factory mug." },
          { label: "B", text: "It was broken into three pieces during shipping." },
          { label: "C", text: "It was painted with dark gray stripes instead of blue glaze." },
          { label: "D", text: "It was too heavy for anyone to lift with one hand." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "檢視最後一句對比：Holding a crooked but glossy blue bowl I shaped completely by myself gave me a quiet pride that buying a perfect factory mug never could。",
            "由 crooked 與 perfect factory mug 的對比可知，crooked 指手工拉坯「略微歪斜不工整」的外觀。"
          ],
          conceptBasis: "利用對比詞（crooked vs. perfect factory mug）推測字義與反身代名詞 by myself 語意理解。",
          optionAnalysis: {
            A: "正確：精準點出「略微歪斜不對稱，不像工廠量產馬克杯般完美」的語意。",
            B: "錯誤：碗完好無缺且光亮（glossy）。",
            C: "錯誤：碗上了藍色釉（blue bowl）。",
            D: "錯誤：文中未提及碗太重拿不動。"
          }
        }
      },
      {
        id: "jhe8-u5-s3",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀推論題",
        passage: PASSAGES.u5P1,
        stem: "[超綱延伸] What does the sentence 'the studio had all our bowls glazed and fired in a hot kiln' imply?",
        options: [
          { label: "A", text: "The students stayed at the studio for a week to operate the hot kiln themselves." },
          { label: "B", text: "The studio arranged for the bowls to undergo glazing and kiln-firing after they dried." },
          { label: "C", text: "The bowls were thrown away because they did not dry within seven days." },
          { label: "D", text: "The writer's aunt painted every student's bowl before mailing them." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "解析高中銜接句型「have + 物 + p.p.」：the studio had all our bowls glazed and fired（工作室安排讓所有碗完成上釉與窯燒）。",
            "這代表是工作室後續處理完成後再寄送（Yesterday, the package arrived at my doorstep），非學生留宿操作窯爐。"
          ],
          conceptBasis: "[超綱延伸] 使役動詞被動受詞補語（have + 物 + p.p.）之精準語意判讀。",
          optionAnalysis: {
            A: "錯誤：作品晾乾一週後由工作室處理並寄到家，學生並未留宿燒窯。",
            B: "正確：精準對應 have + O + p.p.「安排讓物品接受某種專業處理」的語意。",
            C: "錯誤：作品成功燒製並寄達。",
            D: "錯誤：阿姨只是邀請作者參加體驗課，並未幫全班上釉。"
          }
        }
      },
      {
        id: "jhe8-u5-s4",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創雙文本細節題",
        passage: PASSAGES.u5P2,
        stem: "According to Text A, how do weekly household chores benefit teenagers in the long run?",
        options: [
          { label: "A", text: "They guarantee that teenagers will earn higher scores on math exams." },
          { label: "B", text: "They build real-world confidence and help teens adjust smoothly to dorm life later." },
          { label: "C", text: "They give parents extra time to watch television on Saturday mornings." },
          { label: "D", text: "They stop teenagers from ever burning toast in the kitchen." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text A 後兩句：letting children handle weekly chores... builds real-world confidence. When teens learn to take care of themselves early, they transition smoothly into dorm life later without feeling helpless。",
            "對應選項 B。"
          ],
          conceptBasis: "雙文本細節定位與反身代名詞 take care of themselves 理解。",
          optionAnalysis: {
            A: "錯誤：Text A 並未保證做家事能直接提高數學成績。",
            B: "正確：完整對應建立自信與未來順利銜接宿舍生活兩大益處。",
            C: "錯誤：文中未提及家長看電視。",
            D: "錯誤：Text B 的學生起初還是烤焦了吐司，做家事是透過練習累積能力。"
          }
        }
      },
      {
        id: "jhe8-u5-s5",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本態度變化題",
        passage: PASSAGES.u5P2,
        stem: "In Text B, how did the student's feeling about cooking Saturday breakfast change over time?",
        options: [
          { label: "A", text: "From loving it at first to hating it after exam weeks." },
          { label: "B", text: "From hating being made to wake up early to feeling proud and relaxed while cooking." },
          { label: "C", text: "From cooking alone every day to asking their sister to do all the work." },
          { label: "D", text: "From making scrambled eggs easily to burning toast every weekend." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "追蹤 Text B 情緒轉折：At first, I hated being made to wake up early... Still, after a few months, I noticed how proud I felt... Now... making a good meal by myself actually helps me relax。",
            "情緒從最初的討厭早起，轉變為感到驕傲且能藉此放鬆。"
          ],
          conceptBasis: "感官動詞（hearing my family compliment）、被動使役（being made to wake up）與人物態度演變理解。",
          optionAnalysis: {
            A: "錯誤：情緒變化方向完全相反。",
            B: "正確：精準涵蓋起初抗拒（hated being made to wake up early）到後來驕傲放鬆的轉變。",
            C: "錯誤：文中最後說現在不用人提醒就會自己做，並非推給姊姊。",
            D: "錯誤：烤焦吐司發生在剛開始，後來炒蛋獲得全家稱讚。"
          }
        }
      },
      {
        id: "jhe8-u5-s6",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本結構題",
        passage: PASSAGES.u5P2,
        stem: "[超綱延伸] How does Text B relate to the main argument presented in Text A?",
        options: [
          { label: "A", text: "Text B strongly disagrees with Text A by arguing that chores waste study time." },
          { label: "B", text: "Text B provides a real personal story that supports Text A's claim about gaining confidence through chores." },
          { label: "C", text: "Text B explains why counselors should never advise parents on family rules." },
          { label: "D", text: "Text B shows that only older sisters should be responsible for weekend cooking." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "比對兩篇篇章功能：Text A 從諮商師角度提出論點（做家事培養自信與獨立），Text B 則以八年級生的親身經歷印證從抗拒到建立成就感與自理能力。",
            "因此 Text B 是支持 Text A 論點的真實個人案例。"
          ],
          conceptBasis: "[超綱延伸] 雙文本篇章關係（論點與例證支持關係）分析。",
          optionAnalysis: {
            A: "錯誤：Text B 並未反對 Text A，反而肯定做早餐讓自己考後放鬆且有成就感。",
            B: "正確：精準指出兩篇文本「理論主張＋親身實證」的相輔相成關係。",
            C: "錯誤：Text B 完全未批評諮商師。",
            D: "錯誤：Text B 明確指出是「姊姊和我輪流（take turns）」做早餐。"
          }
        }
      }
    ],

    "jh8-2-u3": [
      {
        id: "jhe8-u6-s1",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創閱讀細節題",
        passage: PASSAGES.u6P1,
        stem: "Why are fireflies considered a reliable sign of a clean environment?",
        options: [
          { label: "A", text: "Because they prefer living under bright city streetlights." },
          { label: "B", text: "Because their larvae can survive only in unpolluted soil and clear water." },
          { label: "C", text: "Because they can eat chemical sprays along mountain streams." },
          { label: "D", text: "Because tourists cover their flashlights with red cellophane." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原文第二句因果子句：they are one of nature's most reliable signs of a clean environment because their larvae can survive only in unpolluted soil and clear water。",
            "對應選項 B。"
          ],
          conceptBasis: "because 因果子句細節定位與生態常識理解。",
          optionAnalysis: {
            A: "錯誤：強光路燈（bright streetlights）反而曾造成螢火蟲數量銳減。",
            B: "正確：與原文 because their larvae can survive only in unpolluted soil and clear water 完全一致。",
            C: "錯誤：農藥噴灑（chemical sprays）傷害螢火蟲，並非牠們的食物。",
            D: "錯誤：包紅色玻璃紙是賞螢守則，並非牠們作為環境指標的原因。"
          }
        }
      },
      {
        id: "jhe8-u6-s2",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創閱讀因果題",
        passage: PASSAGES.u6P1,
        stem: "According to biologists in the passage, why must visitors avoid using harsh white camera beams during a firefly tour?",
        options: [
          { label: "A", text: "Because white light blinds fireflies and disrupts their ability to find mates." },
          { label: "B", text: "Because white light makes mountain streams dry up in April and May." },
          { label: "C", text: "Because red cellophane is cheaper than camera batteries." },
          { label: "D", text: "Because student volunteers cannot see marked trails under white light." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位原文 biologists explain 句：fireflies rely on faint flashes to find mates, so harsh white camera beams blind them completely。",
            "對應選項 A。"
          ],
          conceptBasis: "so 因果句與不定代名詞（some visitors / another group）閱讀理解。",
          optionAnalysis: {
            A: "正確：強白光會讓依靠微弱閃光求偶的螢火蟲暫時失明，干擾繁殖。",
            B: "錯誤：光線不會讓溪流乾涸。",
            C: "錯誤：包紅紙是為了生態保育，與電池價格無關。",
            D: "錯誤：志工引導遊客是為了安全與護生態，非看不見白光下的步道。"
          }
        }
      },
      {
        id: "jhe8-u6-s3",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀語境猜字",
        passage: PASSAGES.u6P1,
        stem: "[超綱延伸] In the last sentence, what does the word 'thrive' most likely mean in 'human communities and wildlife can thrive side by side'?",
        options: [
          { label: "A", text: "Disappear quietly during rainy seasons." },
          { label: "B", text: "Grow strongly and live healthily together." },
          { label: "C", text: "Compete for the same bright streetlights." },
          { label: "D", text: "Move away from valleys into large cities." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "檢視結尾句語境：most of the restored valleys now welcome thousands of fireflies each spring, proving that human communities and wildlife can thrive side by side。",
            "由復育山谷重現數千隻螢火蟲的正向成果，可推知 thrive 意為「蓬勃發展、健康繁榮地共存」。"
          ],
          conceptBasis: "[超綱延伸] 依正向結果語境推測高頻學術動詞 thrive 的字義。",
          optionAnalysis: {
            A: "錯誤：與復育成功、迎來數千隻螢火蟲的語意相反。",
            B: "正確：精準詮釋 thrive（興盛、蓬勃成長）之含義。",
            C: "錯誤：side by side 強調和諧共存，非爭奪路燈。",
            D: "錯誤：文中強調在地村落與山谷生態共存，非遷往大城市。"
          }
        }
      },
      {
        id: "jhe8-u6-s4",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創雙文本細節題",
        passage: PASSAGES.u6P2,
        stem: "According to Text A, what activities do teenagers experience at a five-day outdoor camp?",
        options: [
          { label: "A", text: "Sketching neighborhood buildings and visiting two local museums." },
          { label: "B", text: "Pitching tents, cooking outdoors, and cooperating with new friends." },
          { label: "C", text: "Staring at air-conditioned screens inside a quiet classroom." },
          { label: "D", text: "Monitoring river water quality with local biologists." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text A 第二句：Joining a five-day coastal or mountain camp challenges teenagers to pitch tents, cook outdoors, and cooperate with new friends。",
            "對應選項 B。"
          ],
          conceptBasis: "雙文本細節精準區辨（避免將 Text B 的活動誤當成 Text A）。",
          optionAnalysis: {
            A: "錯誤：寫生與逛博物館是 Text B 獨立學習者的暑假活動。",
            B: "正確：與 Text A 搭帳篷、野炊、與新朋友合作完全相符。",
            C: "錯誤：吹冷氣看螢幕是 Text A 營隊主任反對的浪費時間方式。",
            D: "錯誤：監測水質出自上一篇賞螢文章，與本篇無關。"
          }
        }
      },
      {
        id: "jhe8-u6-s5",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本觀點對照",
        passage: PASSAGES.u6P2,
        stem: "How does the writer of Text B view summer camps compared with solo projects?",
        options: [
          { label: "A", text: "Summer camps are completely pointless and should be banned." },
          { label: "B", text: "Summer camps suit some students, while others recharge better through quiet self-directed projects." },
          { label: "C", text: "Solo projects are only useful for students who dislike all outdoor activities." },
          { label: "D", text: "Every student should spend both summer months painting indoors without seeing friends." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 核心句：Some students thrive in noisy group camps, while others—like me—recharge best through quiet self-directed projects at home。",
            "同時結尾句說會結合獨自探索與偶爾跟朋友出遊（mix peaceful solo exploration with occasional trips with friends），立場包容多元。"
          ],
          conceptBasis: "不定代名詞 some... while others... 結構與雙文本立場平衡判讀。",
          optionAnalysis: {
            A: "錯誤：Text B 開頭肯定營隊聽起來很精彩（sound exciting），未主張禁止。",
            B: "正確：精準對應「有人適合熱鬧營隊，有人適合安靜自主專題」的觀點。",
            C: "錯誤：Text B 作者本身也喜歡偶爾和朋友出遊（occasional trips with friends）。",
            D: "錯誤：作者並非排斥見朋友，而是喜歡動靜搭配。"
          }
        }
      },
      {
        id: "jhe8-u6-s6",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本語法推理",
        passage: PASSAGES.u6P2,
        stem: "[超綱延伸] In Text B, what does the sentence 'If I were given ten summers again, I would still mix peaceful solo exploration with occasional trips with friends' express?",
        options: [
          { label: "A", text: "A real schedule the student has already booked for the next ten years." },
          { label: "B", text: "An imagined situation showing how strongly the writer values their balanced summer style." },
          { label: "C", text: "A regret that the writer did not join the outdoor camp in Text A." },
          { label: "D", text: "A warning that museum visits are much more expensive than mountain camps." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "辨識假設語氣結構：If I were given ten summers again, I would still mix... 屬與事實相反的假設語氣（Second Conditional）。",
            "藉此強化語氣，表達作者非常滿意並珍視「獨自探索＋偶爾結伴出遊」的平衡暑假方式。"
          ],
          conceptBasis: "[超綱延伸] 假設語氣（If + 過去式/were, S + would + V）的語用修辭功能解讀。",
          optionAnalysis: {
            A: "錯誤：此句為假設想像（不可能重來十個暑假），非已預訂的真實行程。",
            B: "正確：精準解讀假設語氣所傳達的強烈認同與個人價值觀。",
            C: "錯誤：作者毫不後悔，反而說「即使重來十次仍會做同樣選擇」。",
            D: "錯誤：文中未比較博物館與營隊費用。"
          }
        }
      }
    ]
  };

  /* ==================== 18 組確定性文法參數產生器（每單元 3 組：basic / standard / advanced） ==================== */
  const generators = [
    /* ---------- Unit 1 (jh8-1-u1) Gen 1~3 ---------- */
    {
      id: "jhe8-u1-gen1",
      templateId: "jhe8-u1-gen1",
      unitId: "jh8-1-u1",
      title: "過去進行式主詞單複數與時間點搭配",
      difficulty: "basic",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "At 9:00 last night, Emily ______ her math notes in the living room.", ans: "was reviewing", wrongs: ["were reviewing", "reviews", "is reviewing"], reason: "主詞 Emily 為單數，配合過去明確時間點 At 9:00 last night，須用 was reviewing。" },
          { stem: "My brothers ______ basketball at the park at 5:30 yesterday afternoon.", ans: "were playing", wrongs: ["was playing", "play", "are playing"], reason: "主詞 My brothers 為複數，配合過去時間點須用 were playing。" },
          { stem: "What ______ you ______ at ten o'clock last Sunday morning?", ans: "were; doing", wrongs: ["was; doing", "are; doing", "did; doing"], reason: "主詞 you 過去進行式疑問句固定配 were + V-ing。" },
          { stem: "The students ______ quietly for the science quiz at that moment.", ans: "were studying", wrongs: ["was studying", "study", "are studying"], reason: "at that moment（在當時）為過去進行式提示，複數主詞配 were studying。" },
          { stem: "At noon yesterday, Grandpa ______ a nap on the sofa.", ans: "was taking", wrongs: ["were taking", "takes", "is taking"], reason: "單數主詞 Grandpa 搭配過去時刻 At noon yesterday，用 was taking。" },
          { stem: "We ______ dinner together when the clock struck seven last night.", ans: "were having", wrongs: ["was having", "have", "are having"], reason: "have dinner 表「吃晚餐」屬動作，複數主詞 We 配合過去進行式用 were having。" },
          { stem: "Mia and her cousin ______ lanterns in the yard all evening yesterday.", ans: "were making", wrongs: ["was making", "make", "are making"], reason: "Mia and her cousin 為複數主詞，all evening yesterday 用過去進行式 were making。" },
          { stem: "At 7:15 this morning, Leo ______ to catch the school bus.", ans: "was running", wrongs: ["were running", "runs", "is running"], reason: "單數主詞 Leo 配合過去明確時間點，run 雙寫 n 加 ing 為 was running。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」主詞單複數或過去進行式時態與題幹時間點不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化過去進行式",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨識過去明確時間點（at + 過去時刻 / at that moment）。", t.reason],
            conceptBasis: "過去進行式（was/were + V-ing）主詞一致與拼字規則。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u1-gen2",
      templateId: "jhe8-u1-gen2",
      unitId: "jh8-1-u1",
      title: "when / while 瞬間打斷與持續背景時態配對",
      difficulty: "standard",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "While I ______ my bicycle along the river, a stray dog ran across the path.", ans: "was riding", wrongs: ["rode", "am riding", "ride"], reason: "while 後接持續背景動作，主詞 I 用過去進行式 was riding。" },
          { stem: "The lights suddenly went out ______ we were watching a movie.", ans: "while", wrongs: ["because of", "during", "until"], reason: "後方為完整過去進行式子句 we were watching...，須用連接詞 while（during 為介系詞不可接子句）。" },
          { stem: "Nora was baking cookies when her best friend ______ at the front door.", ans: "knocked", wrongs: ["was knocking", "knocks", "is knocking"], reason: "when 引導突然打斷烤餅乾的瞬間動作，用過去簡單式 knocked。" },
          { stem: "Dad was washing the car while Mom ______ the flowers in the garden.", ans: "was watering", wrongs: ["waters", "is watering", "water"], reason: "兩件持續動作於過去同時平行進行，while 後配過去進行式 was watering。" },
          { stem: "When the earthquake ______ at midnight, most residents were sleeping.", ans: "hit", wrongs: ["was hitting", "hits", "is hitting"], reason: "地震襲擊為瞬間動作，hit 的過去式仍為 hit。" },
          { stem: "I ______ a comic book when my teacher called my name.", ans: "was reading", wrongs: ["readed", "am reading", "reads"], reason: "when 後接過去瞬間動作 called，主句背景動作須用過去進行式 was reading。" },
          { stem: "While the choir ______ on stage, someone's phone rang loudly.", ans: "was singing", wrongs: ["sings", "is singing", "sang loudly"], reason: "合唱團在台上唱歌為持續背景，while 子句用過去進行式 was singing。" },
          { stem: "Ben ______ his backpack when he realized his keys were missing.", ans: "was packing", wrongs: ["packs", "is packing", "packed yesterday"], reason: "整理書包為背景進行動作，與 when he realized 構成打斷關係，填 was packing。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合 when/while 瞬間與持續動作的時態搭配。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化 when/while 子句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["判斷兩動作是「長背景＋短打斷」或「雙長動作平行進行」。", t.reason],
            conceptBasis: "when / while 時間子句與過去進行式／過去簡單式搭配。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u1-gen3",
      templateId: "jhe8-u1-gen3",
      unitId: "jh8-1-u1",
      title: "進階 While 分詞簡化、對比用法與過去完成式區辨",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] While ______ for the train at Platform 2, Claire spotted an old classmate.", ans: "waiting", wrongs: ["waited", "she waits", "to wait"], reason: "前後主詞皆為 Claire，While she was waiting 可簡化為 While waiting。" },
          { stem: "[超綱延伸] By the time we arrived at the theater, the movie ______ ten minutes earlier.", ans: "had started", wrongs: ["was starting", "starts", "is starting"], reason: "電影在我們抵達「之前十分鐘就已開始」，須用過去完成式 had started。" },
          { stem: "[超綱延伸] My sister prefers quiet museums, ______ I enjoy lively night markets.", ans: "while", wrongs: ["during", "because", "when"], reason: "前後對比兩種相反喜好，須用表「然而（whereas）」的 while。" },
          { stem: "[超綱延伸] While ______ through the old photo album, Grandpa smiled warmly.", ans: "looking", wrongs: ["looked", "to look", "looks"], reason: "同主詞主動進行省略，While Grandpa was looking 簡化為 While looking。" },
          { stem: "[超綱延伸] When Ken reached the bus stop, the 7:10 bus ______ already ______, so he had to wait for the next one.", ans: "had; left", wrongs: ["was; leaving", "is; leaving", "has; left"], reason: "由「只好等下一班」可知公車在他到達前早已開走，用過去完成式 had left。" },
          { stem: "[超綱延伸] I ______ the answer right away during yesterday's quiz, so I finished early.", ans: "knew", wrongs: ["was knowing", "am knowing", "know"], reason: "know 為狀態動詞，不可寫作過去進行式 was knowing，須用過去簡單式 knew。" },
          { stem: "[超綱延伸] My little brother was always ______ my headphones without asking me first.", ans: "borrowing", wrongs: ["borrowed", "borrow", "to borrow"], reason: "was always + V-ing 表過去「老是做某事」的抱怨語氣。" },
          { stem: "[超綱延伸] While ______ along the mountain trail, the hikers heard an owl hooting.", ans: "walking", wrongs: ["walked", "walk", "to walk"], reason: "前後主詞皆為 the hikers，省略 they were 簡化為 While walking。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合高中銜接時態（分詞簡化／過去完成式／狀態動詞）規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化拔尖時態銜接",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨別同主詞分詞簡化、對比語意、狀態動詞禁區或動作先後完成關係。", t.reason],
            conceptBasis: "[超綱延伸] While + V-ing 簡化、while 對比用法與過去完成式 had + p.p.。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (jh8-1-u2) Gen 1~3 ---------- */
    {
      id: "jhe8-u2-gen1",
      templateId: "jhe8-u2-gen1",
      unitId: "jh8-1-u2",
      title: "專接不定詞 (to V) 與專接動名詞 (V-ing) 核心動詞",
      difficulty: "basic",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "Eric really enjoys ______ wooden models in his free time.", ans: "building", wrongs: ["to build", "build", "built"], reason: "enjoy 後面固定接動名詞 V-ing。" },
          { stem: "Our class decided ______ a charity bake sale next Friday.", ans: "to hold", wrongs: ["holding", "hold", "held"], reason: "decide 表計畫決定，後面固定接不定詞 to V。" },
          { stem: "Thank you for ______ me carry these heavy science boxes.", ans: "helping", wrongs: ["to help", "help", "helped"], reason: "介系詞 for 後面一律接動名詞 helping。" },
          { stem: "Do you mind ______ the classroom window a little? It is warm inside.", ans: "opening", wrongs: ["to open", "open", "opened"], reason: "mind（介意）固定接動名詞 V-ing。" },
          { stem: "Mia promised ______ her homework before watching television.", ans: "to finish", wrongs: ["finishing", "finish", "finished"], reason: "promise（承諾）固定接不定詞 to V。" },
          { stem: "Reading English short stories every day ______ a great way to build vocabulary.", ans: "is", wrongs: ["are", "were", "be"], reason: "動名詞片語當主詞視為單數，搭配單數動詞 is。" },
          { stem: "You should practice ______ aloud if you want to speak more clearly.", ans: "reading", wrongs: ["to read", "read", "reads"], reason: "practice（練習）固定接動名詞 V-ing。" },
          { stem: "It is important for junior high students ______ at least eight hours a night.", ans: "to sleep", wrongs: ["sleeping", "sleep", "slept"], reason: "虛主詞句型 It is + Adj + for 人 + to V，真正主詞須用不定詞 to sleep。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合該動詞或介系詞接 to V / V-ing 之規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化不定詞與動名詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["判斷主要動詞是專接 to V、專接 V-ing，或位於介系詞與虛主詞結構後。", t.reason],
            conceptBasis: "專接 to V / V-ing 動詞分類與虛主詞 It 句型。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u2-gen2",
      templateId: "jhe8-u2-gen2",
      unitId: "jh8-1-u2",
      title: "兩用動詞語意分水嶺與花費四動詞轉換",
      difficulty: "standard",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "After cycling uphill for an hour, we stopped ______ some water and rest.", ans: "to drink", wrongs: ["drinking", "drank", "drink"], reason: "stop to V 表「停下騎車為了去喝水」。" },
          { stem: "The doctor advised Grandpa to stop ______ salty snacks at midnight.", ans: "eating", wrongs: ["to eat", "ate", "eat"], reason: "stop V-ing 表「停止、戒除正在做或既有的習慣」。" },
          { stem: "Kevin spent two whole hours ______ his history timeline last night.", ans: "drawing", wrongs: ["to draw", "draw", "drew"], reason: "人 + spend + 時間 + (in) V-ing，故填 drawing。" },
          { stem: "It ______ me only fifteen minutes to walk from the MRT station to school.", ans: "takes", wrongs: ["spends", "costs", "pays"], reason: "虛主詞 It 搭配花費「時間」＋ to V，必用 takes。" },
          { stem: "That durable canvas backpack ______ Leo NT$1,200 at the department store.", ans: "cost", wrongs: ["spent", "took", "paid"], reason: "物當主詞＋花費「金錢」，過去式為 cost（三態同形）。" },
          { stem: "Please remember ______ the classroom lights before you lock the door.", ans: "to turn off", wrongs: ["turning off", "turned off", "turn off"], reason: "鎖門前「還沒關燈、提醒等一下要去關」，須用 remember to V。" },
          { stem: "I will never forget ______ fireflies along the stream in Miaoli last spring.", ans: "seeing", wrongs: ["to see", "saw", "see"], reason: "表示永遠不會忘記「去年曾經看過」的回憶，須用 forget + V-ing。" },
          { stem: "How much did your sister ______ for her new badminton racket?", ans: "pay", wrongs: ["cost", "take", "spend on"], reason: "人當主詞且後方有介系詞 for + 物品，必用 pay。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」主詞人／物搭配錯誤，或 to V / V-ing 語意與情境相反。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化花費與兩用動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨別主詞為人或物（It），或判斷動作為「尚未做 (to V)」抑或「已做／戒除 (V-ing)」。", t.reason],
            conceptBasis: "spend / take / cost / pay 四動詞公式與 stop / remember / forget 語意分野。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u2-gen3",
      templateId: "jhe8-u2-gen3",
      unitId: "jh8-1-u2",
      title: "拔尖銜接：of/for 虛主詞、介系詞 to + V-ing 與虛受詞 it",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] It was very generous ______ Uncle Lin to donate fifty books to our school library.", ans: "of", wrongs: ["for", "to", "with"], reason: "generous（慷慨的）評價人的人格特質（Uncle Lin is generous），必填 of。" },
          { stem: "[超綱延伸] All the eighth graders are looking forward to ______ the science museum next month.", ans: "visiting", wrongs: ["visit", "visited", "be visited"], reason: "look forward to 的 to 為介系詞，後必接動名詞 visiting。" },
          { stem: "[超綱延伸] Many learners find ______ helpful to review vocabulary flashcards before bedtime.", ans: "it", wrongs: ["that", "this", "them"], reason: "虛受詞句型「find it + Adj + to V」固定用 it 代替後方的 to V。" },
          { stem: "[超綱延伸] After living in Taipei for two years, Mina is finally used to ______ the crowded MRT.", ans: "taking", wrongs: ["take", "took", "taken"], reason: "be used to（習慣於）的 to 為介系詞，後必接動名詞 taking。" },
          { stem: "[超綱延伸] It was careless ______ Tom to leave his student ID card on the bus seat.", ans: "of", wrongs: ["for", "by", "from"], reason: "careless（粗心的）形容人的特質（Tom was careless），虛主詞句型填 of。" },
          { stem: "[超綱延伸] That documentary about ocean turtles is truly worth ______ twice.", ans: "watching", wrongs: ["to watch", "watch", "watched"], reason: "be worth + V-ing（值得……）以主動動名詞表被動意義。" },
          { stem: "[超綱延伸] Did you have any trouble ______ the train station in the heavy rain?", ans: "finding", wrongs: ["to find", "find", "found"], reason: "have trouble (in) + V-ing 固定接動名詞 finding。" },
          { stem: "[超綱延伸] My grandfather used to ______ up at five every morning when he ran his bakery.", ans: "get", wrongs: ["getting", "got", "be getting"], reason: "無 be 動詞的 used to + 原形動詞，表「過去常常（現在沒有了）」。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合 of/for 虛主詞、介系詞 to + V-ing 或虛受詞 it 規範。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化拔尖非限定動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢視形容詞是否評價人格（of）、to 是否為介系詞（+ V-ing）或虛受詞結構。", t.reason],
            conceptBasis: "[超綱延伸] It is Adj of/for 人 + to V、look forward to / be used to + V-ing 與 find it Adj to V。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (jh8-1-u3) Gen 1~3 ---------- */
    {
      id: "jhe8-u3-gen1",
      templateId: "jhe8-u3-gen1",
      unitId: "jh8-1-u3",
      title: "未來式 will / be going to 與 There will be 句型",
      difficulty: "basic",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "Look at those thick black clouds! It ______ rain in a few minutes.", ans: "is going to", wrongs: ["will be", "going to", "was going to"], reason: "眼前已有明顯烏雲徵兆，用 is going to + 原形動詞 rain。" },
          { stem: "There ______ an outdoor movie night on our school field this Friday.", ans: "will be", wrongs: ["will have", "is going to have", "are going to be"], reason: "「將會有」固定用 There will be，單數名詞不可用 are，且嚴禁混用 have。" },
          { stem: "A: This box is too heavy for me! B: Don't worry. I ______ carry it for you.", ans: "will", wrongs: ["am going", "was going to", "did"], reason: "說話當下臨時決定伸出援手，最自然用 will。" },
          { stem: "How soon ______ the high-speed train arrive in Kaohsiung? — In thirty minutes.", ans: "will", wrongs: ["does", "did", "is"], reason: "In thirty minutes（三十分鐘後）配 How soon，動詞用未來式助動詞 will。" },
          { stem: "My cousins ______ visit Alishan during the winter break next month.", ans: "are going to", wrongs: ["is going to", "will going to", "were going to"], reason: "複數主詞 My cousins 的事先計畫，須用 are going to。" },
          { stem: "I promise I ______ forget to bring your umbrella back tomorrow.", ans: "won't", wrongs: ["don't", "didn't", "am not"], reason: "承諾未來不會忘記，未來式否定縮寫為 won't。" },
          { stem: "There ______ two new metro stations near our neighborhood in three years.", ans: "are going to be", wrongs: ["are going to have", "will have", "is going to be"], reason: "複數名詞 two new metro stations 搭配 There be 未來式，用 are going to be。" },
          { stem: "Wait a second—I ______ check the bus schedule on my phone right now.", ans: "will", wrongs: ["going to", "am", "was"], reason: "當下臨時起意查看時刻表，用 will + 原形動詞 check。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符未來式構造、There will be 規則或主詞單複數一致。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化未來式句型",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["判斷是臨場決定（will）、明顯徵兆／計畫（be going to）或存在句（There will be）。", t.reason],
            conceptBasis: "will vs. be going to 與 There will be 未來式規範。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u3-gen2",
      templateId: "jhe8-u3-gen2",
      unitId: "jh8-1-u3",
      title: "授與動詞介系詞轉換與五官連綴動詞搭配",
      difficulty: "standard",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "That freshly baked cinnamon bread smells ______! May I try a slice?", ans: "delicious", wrongs: ["deliciously", "like delicious", "a delicious"], reason: "smell 為五官連綴動詞，後方直接接形容詞 delicious。" },
          { stem: "Your new plan for the class fair sounds ______ a brilliant idea.", ans: "like", wrongs: ["as", "about", "for"], reason: "五官連綴動詞後面接「名詞片語 a brilliant idea」時，必加介系詞 like。" },
          { stem: "Grandma knitted a warm wool scarf ______ my little sister last winter.", ans: "for", wrongs: ["to", "of", "at"], reason: "knit（編織）屬為某人製作的代勞類授與動詞，物在人前須配介系詞 for。" },
          { stem: "If you have finished reading the comic book, please pass ______.", ans: "it to me", wrongs: ["me it", "it for me", "to me it"], reason: "直接受詞為代名詞 it 時，強制採「物 + to/for + 人」，pass 搭配 to，故為 it to me。" },
          { stem: "After the long hike, the cool mountain breeze felt ______ on our faces.", ans: "refreshing", wrongs: ["refreshingly", "like refreshing", "to refresh"], reason: "feel 作連綴動詞表「感覺起來……」，後接形容詞 refreshing。" },
          { stem: "Mr. Chen sent a handwritten postcard ______ his students from Kyoto.", ans: "to", wrongs: ["for", "of", "with"], reason: "send（寄送）強調傳遞方向，物在人前搭配介系詞 to。" },
          { stem: "May I ask a quick question ______ you before the bell rings?", ans: "of", wrongs: ["to", "for", "at"], reason: "授與動詞 ask 將問題（物）置於人前時，固定搭配介系詞 of。" },
          { stem: "In late October, the maple leaves in the mountains gradually turn ______.", ans: "red", wrongs: ["redly", "like red", "redness"], reason: "turn 作狀態變化連綴動詞表「變成……」，後直接接形容詞 red。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符連綴動詞補語詞性（Adj / like + N）或授與動詞介系詞規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化授與與連綴動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨識動詞屬於五官連綴動詞（+ Adj / + like N）或授與動詞（to / for / of）。", t.reason],
            conceptBasis: "連綴動詞補語規則與授與動詞雙賓轉換。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u3-gen3",
      templateId: "jhe8-u3-gen3",
      unitId: "jh8-1-u3",
      title: "拔尖銜接：動作動詞 vs. 連綴動詞與未來完成式",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The soup chef tasted the broth ______ to make sure it was not too salty.", ans: "carefully", wrongs: ["careful", "like careful", "care"], reason: "主詞為人且有受詞 the broth，tasted 為「動作動詞」（主動品嚐），須用副詞 carefully 修飾。" },
          { stem: "[超綱延伸] By the end of next month, our club ______ over five hundred recycled bottles.", ans: "will have collected", wrongs: ["collected", "was collecting", "collects"], reason: "By + 未來時間點（By the end of next month）搭配未來完成式 will have + p.p.。" },
          { stem: "[超綱延伸] The librarian looked at the noisy boys ______ until they lowered their voices.", ans: "angrily", wrongs: ["angry", "like angry", "anger"], reason: "look at 某人為「主動盯著看」的動作動詞，須配副詞 angrily。" },
          { stem: "[超綱延伸] Our flight to Okinawa ______ at 8:15 tomorrow morning, so we must arrive early.", ans: "is leaving", wrongs: ["left", "was leaving", "has left"], reason: "來去動詞 leave 可用現在進行式 is leaving 表「已排定之近期未來」。" },
          { stem: "[超綱延伸] Although the herbal tea looked ______, it actually tasted surprisingly ______.", ans: "dark; sweet", wrongs: ["darkly; sweetly", "dark; sweetly", "darkly; sweet"], reason: "looked 與 tasted 在此皆為連綴動詞（可換成 was），後方兩空皆須填形容詞 dark; sweet。" },
          { stem: "[超綱延伸] By 10:00 tonight, Amy ______ all three chapters for tomorrow's biology quiz.", ans: "will have reviewed", wrongs: ["reviewed", "is reviewing", "reviews"], reason: "By 10:00 tonight 表未來某刻前即已完成，選未來完成式 will have reviewed。" },
          { stem: "[超綱延伸] The police dog smelled the luggage ______ and sat down beside the blue suitcase.", ans: "closely", wrongs: ["close", "like close", "closeness"], reason: "警犬「仔細嗅聞行李」屬主動動作（有受詞 the luggage），須填副詞 closely。" },
          { stem: "[超綱延伸] By the time you finish junior high, you ______ more than two thousand English words.", ans: "will have learned", wrongs: ["learned", "were learning", "are learning"], reason: "By the time + 現在式（表未來時間點），主句須用未來完成式 will have learned。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」未正確區分動作動詞／連綴動詞詞性，或未配合未來完成式時間軸。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化拔尖連綴與未來完成",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["測試動詞能否替換為 be 動詞以辨詞性，或檢查是否出現 by + 未來時間點。", t.reason],
            conceptBasis: "[超綱延伸] 感官詞動作／連綴雙重詞性與未來完成式（will have + p.p.）。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    /* ---------- Unit 4 (jh8-2-u1) Gen 1~3 ---------- */
    {
      id: "jhe8-u4-gen1",
      templateId: "jhe8-u4-gen1",
      unitId: "jh8-2-u1",
      title: "比較級、最高級拼字規則與原級 as...as 句型",
      difficulty: "basic",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "Summer in Kaohsiung is usually ______ than summer in Keelung.", ans: "sunnier", wrongs: ["more sunny", "sunniest", "sunny"], reason: "兩者比較且 sunny 為子音 + y 結尾，去 y 改 sunnier。" },
          { stem: "Mt. Jade is ______ mountain in Taiwan.", ans: "the highest", wrongs: ["higher", "most high", "highest of"], reason: "in Taiwan 為三者以上範圍，單音節形容詞最高級前加 the，寫作 the highest。" },
          { stem: "This portable fan is not as ______ as the one I bought last year.", ans: "noisy", wrongs: ["noisier", "noisiest", "more noisy"], reason: "原級比較「not as + 原級 + as」中間必須放原級形容詞 noisy。" },
          { stem: "Which subject is ______ for you, math or physics?", ans: "more difficult", wrongs: ["difficulter", "the most difficult", "most difficult"], reason: "兩者比較（math or physics）且 difficult 為多音節詞，用 more difficult。" },
          { stem: "Mia is ______ of the two sisters in the school orchestra.", ans: "the taller", wrongs: ["taller", "the tallest", "most tall"], reason: "特指兩者之中較高的一位（of the two），比較級前必加 the，寫作 the taller。" },
          { stem: "Of all the players on our team, Leo practiced ______ before the finals.", ans: "the hardest", wrongs: ["harder", "more hard", "most hard"], reason: "Of all the players 為三者以上範圍，單音節副詞 hard 最高級為 (the) hardest。" },
          { stem: "My sister's handwriting is much ______ than mine.", ans: "better", wrongs: ["gooder", "more good", "best"], reason: "good 的不規則比較級為 better。" },
          { stem: "This museum ticket is ______ expensive than the theme park ticket.", ans: "less", wrongs: ["fewer", "little", "least"], reason: "表示「較不昂貴（less + 原級形容詞）」，搭配 than 用 less。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合比較對象數量、原級／比較級／最高級拼字或不規則變化。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化比較級最高級",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["先判斷對象數量（原級 as...as / 兩者比較級 / 三者以上最高級），再套拼字規則。", t.reason],
            conceptBasis: "比較級、最高級拼字規則、不規則變化與 as...as 原級比較。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u4-gen2",
      templateId: "jhe8-u4-gen2",
      unitId: "jh8-2-u1",
      title: "比較級修飾副詞、對等代名詞與 fewer/less 辨析",
      difficulty: "standard",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "The new high-speed train runs ______ faster than the old express train.", ans: "much", wrongs: ["very", "so", "more"], reason: "修飾比較級 faster 須用程度副詞 much / far / a lot，不可用 very、so 或重複加 more。" },
          { stem: "The air in the mountain village is fresher than ______ in the downtown area.", ans: "that", wrongs: ["those", "it", "them"], reason: "對等比較不可數名詞 the air，須用單數替代詞 that。" },
          { stem: "The prices at the night market are usually lower than ______ in the department store.", ans: "those", wrongs: ["that", "it", "one"], reason: "對等比較複數名詞 The prices，須用複數替代詞 those。" },
          { stem: "Because of the heavy rain, there were ______ visitors at the zoo today than yesterday.", ans: "fewer", wrongs: ["less", "least", "fewest"], reason: "visitors 為可數複數名詞且有 than，表「較少」須填 fewer。" },
          { stem: "Please add ______ salt to the soup; Grandpa shouldn't eat salty food.", ans: "less", wrongs: ["fewer", "few", "many"], reason: "salt 為不可數名詞，表「較少」須填 less。" },
          { stem: "Grace speaks English ______ than anyone else in her study group.", ans: "more fluently", wrongs: ["more fluent", "most fluently", "very fluently"], reason: "主要動詞 speaks 為一般動作動詞，須用副詞比較級 more fluently 修飾。" },
          { stem: "Today's math quiz was ______ easier than last week's, so everyone finished early.", ans: "a lot", wrongs: ["very", "so", "more"], reason: "a lot 可修飾比較級 easier（表「簡單得多」），very 與 so 僅能修飾原級。" },
          { stem: "The battery life of the new tablet is ______ longer than that of my old one.", ans: "even", wrongs: ["very", "too", "most"], reason: "even（甚至更）可修飾比較級 longer，very 與 too 不可修飾比較級。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符比較級修飾副詞、可數／不可數或比較對象單複數對等規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化比較級進階搭配",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢查修飾詞（much/far/a lot/even）、對象單複數（that/those）或名詞可數性（fewer/less）。", t.reason],
            conceptBasis: "比較級程度修飾語、that/those 對等原則與 fewer vs. less。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u4-gen3",
      templateId: "jhe8-u4-gen3",
      unitId: "jh8-2-u1",
      title: "拔尖銜接：The + 比較級..., the + 比較級... 與倍數／最高級改寫",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] The ______ you practice speaking English, the ______ confident you will feel.", ans: "more; more", wrongs: ["most; most", "much; more", "more; much"], reason: "「越……越……」雙比較級結構：The more..., the more confident...。" },
          { stem: "[超綱延伸] Taipei 101 is taller than ______ in Taipei.", ans: "any other building", wrongs: ["any other buildings", "all other building", "any building"], reason: "同範圍內用比較級表最高級，固定寫作 than any other + 單數名詞 building。" },
          { stem: "[超綱延伸] The new school gymnasium is ______ as large as the old one.", ans: "twice", wrongs: ["two", "second", "double than"], reason: "倍數比較公式為「倍數 + as + 原級 + as」，兩倍固定用 twice。" },
          { stem: "[超綱延伸] The earlier we leave for the station, the ______ traffic we will meet.", ans: "less", wrongs: ["fewer", "little", "least"], reason: "traffic 為不可數名詞，搭配 The + 比較級結構須填 less。" },
          { stem: "[超綱延伸] The more carefully you check your answers, the ______ careless mistakes you will make.", ans: "fewer", wrongs: ["less", "few", "fewest"], reason: "mistakes 為可數複數名詞，搭配雙比較級結構須填 fewer。" },
          { stem: "[超綱延伸] Kevin swims faster than ______ in his junior high class.", ans: "all the other boys", wrongs: ["any other boys", "all the other boy", "all boys"], reason: "同範圍複數改寫須加 other 排除自己，寫作 all the other + 複數名詞 boys。" },
          { stem: "[超綱延伸] This lightweight camping tent is ______ as heavy as my father's old canvas tent.", ans: "half", wrongs: ["a half of", "halves", "less half"], reason: "表「一半重」的倍數比較直接寫作 half as heavy as。" },
          { stem: "[超綱延伸] The higher we climbed up the mountain trail, the ______ the air became.", ans: "cooler", wrongs: ["coolest", "cool", "more cool"], reason: "The + 比較級..., the + 比較級... 結構，單音節形容詞 cool 須用 cooler。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合雙比較級連動、any other + 單數名詞或倍數比較句型。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化拔尖比較句型",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨認雙比較級（The + 比較級, the + 比較級）、than any other + 單數N 或倍數 + as...as。", t.reason],
            conceptBasis: "[超綱延伸] The more..., the more...、比較級代最高級與倍數比較。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (jh8-2-u2) Gen 1~3 ---------- */
    {
      id: "jhe8-u5-gen1",
      templateId: "jhe8-u5-gen1",
      unitId: "jh8-2-u2",
      title: "感官動詞與使役動詞（make / have / let）基本受詞補語",
      difficulty: "basic",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "Mom made my brother ______ his messy desk before playing video games.", ans: "tidy", wrongs: ["to tidy", "tidied", "tidies"], reason: "使役動詞 make + 人（主動）後面一律接原形動詞 tidy。" },
          { stem: "Did you hear someone ______ the violin in the courtyard just now?", ans: "playing", wrongs: ["to play", "played", "plays"], reason: "感官動詞 hear + O（主動）可接原形 V 或 V-ing，絕不加 to 或 -s。" },
          { stem: "Our teacher let us ______ our favorite comic books during the free reading hour.", ans: "bring", wrongs: ["to bring", "bringing", "brought"], reason: "使役動詞 let + 人後面必接原形動詞 bring。" },
          { stem: "We sat on the beach and watched the fishing boats ______ back to the harbor.", ans: "return", wrongs: ["to return", "returned", "returns"], reason: "感官動詞 watch + O（主動）接原形動詞 return 表看到完整過程。" },
          { stem: "Mr. Wu had the class leader ______ all the science worksheets after class.", ans: "collect", wrongs: ["to collect", "collected", "collecting"], reason: "使役動詞 have + 人（主動）後面固定接原形動詞 collect。" },
          { stem: "I felt a tiny raindrop ______ on my nose while I was waiting for the bus.", ans: "fall", wrongs: ["to fall", "fell", "falls"], reason: "感官動詞 feel + O（主動）須接原形動詞 fall（或 falling），不可加 to 或用過去式 fell。" },
          { stem: "That funny cartoon always makes everyone in the room ______ out loud.", ans: "laugh", wrongs: ["to laugh", "laughing", "laughed"], reason: "使役動詞 make + O（主動）接原形動詞 laugh。" },
          { stem: "Look! I saw a bright green tree frog ______ onto the banana leaf!", ans: "jump", wrongs: ["to jump", "jumped", "jumps"], reason: "感官動詞 see + O（主動）接原形動詞 jump（或 jumping）。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反感官／使役動詞主動補語（原形 V / V-ing，禁加 to）規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化感官與使役動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["確認動詞為感官動詞（see/watch/hear/feel）或使役動詞（make/have/let），且受詞為主動。", t.reason],
            conceptBasis: "感官動詞（+ O + V/V-ing）與使役動詞（+ O + V）基礎結構。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u5-gen2",
      templateId: "jhe8-u5-gen2",
      unitId: "jh8-2-u2",
      title: "使役 vs. get/ask 辨析與反身代名詞慣用語",
      difficulty: "standard",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "Welcome to our home, kids! Please help ______ to the fruit and cookies on the table.", ans: "yourselves", wrongs: ["yourself", "themselves", "ourselves"], reason: "呼語 kids 為複數，祈使句省略主詞 you（你們），故反身代名詞必用複數 yourselves。" },
          { stem: "Leo fixed the loose bookshelf all by ______ without asking his dad for help.", ans: "himself", wrongs: ["hisself", "him", "itself"], reason: "by oneself 表「獨自、靠自己」，男性單數反身代名詞拼作 himself（非 hisself）。" },
          { stem: "Finally, I got my little brother ______ his wet umbrella outside the door.", ans: "to leave", wrongs: ["leave", "leaving", "left"], reason: "get 不是三大不加 to 的使役動詞，表「叫某人做某事」固定用 get + 人 + to V。" },
          { stem: "Did you and your teammates enjoy ______ at the summer science camp?", ans: "yourselves", wrongs: ["yourself", "themselves", "you"], reason: "主詞 you and your teammates 為第二人稱複數，enjoy oneself 須填 yourselves。" },
          { stem: "My parents asked me ______ home before seven o'clock on school nights.", ans: "to come", wrongs: ["come", "coming", "came"], reason: "ask + 人 + to V 必須加上不定詞 to。" },
          { stem: "Be careful with that sharp knife, Mia, or you might cut ______.", ans: "yourself", wrongs: ["yourselves", "herself", "you"], reason: "呼語 Mia 為單數且主詞為 you，避免傷到自己填 yourself。" },
          { stem: "The twin sisters learned how to fold origami cranes completely by ______.", ans: "themselves", wrongs: ["theirselves", "herself", "them"], reason: "複數第三人稱反身代名詞正確拼法為 themselves（非 theirselves）。" },
          { stem: "Mrs. Lin told us to make ______ at home while she went to brew some tea.", ans: "ourselves", wrongs: ["ourself", "themselves", "us"], reason: "對應受詞 us（我們自己），片語 make oneself at home 須填複數 ourselves。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反反身代名詞人稱／單複數拼法，或混淆 get/ask (+ to V) 與 make/have/let。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化反身代名詞與類使役",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["核對主詞／呼語人稱單複數以選反身代名詞，或區分 get/ask (+ to V) 與 make/have/let (+ V)。", t.reason],
            conceptBasis: "反身代名詞單複數拼寫與 get / ask + O + to V 句型。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u5-gen3",
      templateId: "jhe8-u5-gen3",
      unitId: "jh8-2-u2",
      title: "拔尖銜接：被動受詞補語 (+ p.p.) 與被動還原 to V",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] Before the school concert, Kevin had his hair ______ at the corner barbershop.", ans: "cut", wrongs: ["cutting", "to cut", "cuts"], reason: "頭髮是「被剪（被動）」，have + 物 + p.p.，cut 的過去分詞仍為 cut。" },
          { stem: "[超綱延伸] Because he forgot his lab goggles, Tim was made ______ outside the chemistry room.", ans: "to wait", wrongs: ["wait", "waiting", "waited"], reason: "使役動詞 make 改為被動語態（be made）時，必須還原不定詞 to，填 to wait。" },
          { stem: "[超綱延伸] My bicycle chain snapped yesterday, so I got it ______ at the neighborhood bike shop.", ans: "repaired", wrongs: ["repair", "to repair", "repairing"], reason: "鏈條（it）是「被修理」，get + 物 + p.p. 填 repaired。" },
          { stem: "[超綱延伸] The stray puppy was seen ______ across the quiet alley early this morning.", ans: "to run", wrongs: ["run", "ran", "runs"], reason: "感官動詞 see 改為被動語態（be seen）時，原形動詞須還原 to，填 to run（或 running）。" },
          { stem: "[超綱延伸] Standing in the noisy train station, she had to raise her voice to make herself ______.", ans: "heard", wrongs: ["hear", "hearing", "to hear"], reason: "固定句型 make oneself heard / understood（讓自己被聽見／聽懂），用過去分詞 heard。" },
          { stem: "[超綱延伸] I heard my name ______ over the loudspeaker while I was buying lunch.", ans: "called", wrongs: ["call", "to call", "calling"], reason: "名字（my name）是「被廣播叫到」，感官動詞受詞被動用過去分詞 called。" },
          { stem: "[超綱延伸] Every swimmer was made ______ a five-minute warm-up before entering the pool.", ans: "to do", wrongs: ["do", "doing", "done"], reason: "be made（被動使役）後方必還原 to，填 to do。" },
          { stem: "[超綱延伸] Grandma needs to have her reading glasses ______ because the left lens is cracked.", ans: "replaced", wrongs: ["replace", "to replace", "replacing"], reason: "眼鏡是「被更換」，have + 物 + p.p. 填 replaced。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」未正確使用被動受詞補語 p.p. 或未於被動語態還原 to V。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化拔尖使役感官被動",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["判斷受詞是主動還是被動（物被處理 → p.p.），或主要動詞是否為被動（be made/seen → to V）。", t.reason],
            conceptBasis: "[超綱延伸] have/get/hear + O + p.p. 與 be made / be seen + to V。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (jh8-2-u3) Gen 1~3 ---------- */
    {
      id: "jhe8-u6-gen1",
      templateId: "jhe8-u6-gen1",
      unitId: "jh8-2-u3",
      title: "if 條件句現在代未來與 although / because 單一連接詞",
      difficulty: "basic",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "If it ______ sunny this Sunday, our family will go cycling along the coast.", ans: "is", wrongs: ["will be", "was", "being"], reason: "if 條件副詞子句須以現在簡單式代替未來式，主詞 it 搭配 is。" },
          { stem: "______ the mountain trail was steep, all of the students reached the top safely.", ans: "Although", wrongs: ["Because", "If", "So"], reason: "前後呈「步道陡峭」卻「全員安全登頂」的讓步轉折，且逗點後無 but，選 Although。" },
          { stem: "Although the soup was a little salty, ______ we still finished every drop.", ans: "(不填)", wrongs: ["but", "so", "and"], reason: "句首已有 Although，英文兩子句間不可重複加連接詞 but（可搭配副詞 still）。" },
          { stem: "We will miss the opening movie trailer if we ______ hurry up right now.", ans: "don't", wrongs: ["won't", "didn't", "aren't"], reason: "if 條件子句以現在簡單式代未來，一般動詞 hurry 否定用 don't。" },
          { stem: "______ Kevin stayed up late finishing his science poster, he felt sleepy in first period.", ans: "Because", wrongs: ["Although", "Unless", "But"], reason: "熬夜做海報是第一節想睡的「原因」，且逗點後無 so，選 Because。" },
          { stem: "If Mia ______ enough money by June, she will buy a secondhand acoustic guitar.", ans: "saves", wrongs: ["will save", "saved", "saving"], reason: "if 條件子句現在代未來，主詞 Mia 為第三人稱單數，須填 saves。" },
          { stem: "The outdoor concert was postponed ______ a strong typhoon was approaching Taiwan.", ans: "because", wrongs: ["although", "so", "but"], reason: "颱風逼近是演唱會延期的「原因」，置句中引導子句填 because。" },
          { stem: "You can borrow my rain jacket if you ______ to bring yours tomorrow.", ans: "forget", wrongs: ["will forget", "forgot", "forgetting"], reason: "if 條件子句以現在簡單式 forget 代替未來式。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反 if 現在代未來法則，或違反 although/because 單一連接詞邏輯。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化從屬連接詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["先判別邏輯關係（條件／讓步／因果），再檢查時態與單一連接詞規則。", t.reason],
            conceptBasis: "if 條件句現在代未來與 although ✕ but / because ✕ so 鐵律。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u6-gen2",
      templateId: "jhe8-u6-gen2",
      unitId: "jh8-2-u3",
      title: "不定代名詞數量配對與 of 結構主詞動詞一致",
      difficulty: "standard",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "I bought two potted plants. One is on my desk, and ______ is by the window.", ans: "the other", wrongs: ["another", "others", "the others"], reason: "總數為 2，單數指定剩下的那一個，固定用 the other。" },
          { stem: "This pair of sneakers feels too narrow. Could you show me ______ size?", ans: "another", wrongs: ["the other", "others", "the others"], reason: "鞋店裡有許多尺寸（三者以上不特定另一雙），單數修飾名詞 size 用 another。" },
          { stem: "One of the exchange students in our class ______ from Okinawa, Japan.", ans: "comes", wrongs: ["come", "are", "were"], reason: "One of + 複數名詞的核心主詞是 One（單數），動詞必用單數 comes。" },
          { stem: "Most of the orange juice in the glass pitcher ______ fresh and unsweetened.", ans: "is", wrongs: ["are", "were", "have"], reason: "Most of 後面接不可數名詞 orange juice，動詞須配單數 is。" },
          { stem: "Some students enjoy studying in groups, while ______ prefer quiet solo review.", ans: "others", wrongs: ["the other", "another", "other"], reason: "多數人中舉例兩類且仍有未點到的其他學生（無總數限制），用複數 others。" },
          { stem: "There are ten chairs in the lab. Four are green, and ______ are blue.", ans: "the others", wrongs: ["others", "the other", "another"], reason: "總數明確為 10 張，扣除 4 張剩下的 6 張（複數全部指定完畢）必加 the，選 the others。" },
          { stem: "Both of my cousins ______ going to enter senior high school next September.", ans: "are", wrongs: ["is", "was", "be"], reason: "Both of（兩者都）永遠視為複數，動詞必用 are。" },
          { stem: "Most of the library books on that shelf ______ written for junior high readers.", ans: "are", wrongs: ["is", "was", "has"], reason: "Most of 後面接可數複數名詞 library books，動詞須用複數 are。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合總數與剩餘指定規則，或主詞動詞單複數不一致。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化不定代名詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["確認總數與有無剩餘（決定 the 與單複數），或依 of 後名詞判斷動詞單複數。", t.reason],
            conceptBasis: "one / the other / another / others 數量配對與不定代名詞主詞一致。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe8-u6-gen3",
      templateId: "jhe8-u6-gen3",
      unitId: "jh8-2-u3",
      title: "拔尖銜接：Despite vs. Although、if 名詞子句與假設語氣初探",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (variantIndex) {
        const items = [
          { stem: "[超綱延伸] ______ the sudden afternoon thunderstorm, the charity concert went on smoothly.", ans: "Despite", wrongs: ["Although", "Though", "Because"], reason: "空格後為名詞片語 the sudden afternoon thunderstorm 且表讓步，須選介系詞 Despite。" },
          { stem: "[超綱延伸] If I ______ you, I would join the debate club to practice public speaking.", ans: "were", wrongs: ["am", "will be", "have been"], reason: "與現在事實相反的假設語氣（主句 would join），If 子句 be 動詞一律用 were。" },
          { stem: "[超綱延伸] I don't know if the school bus ______ on time tomorrow morning because of the road repair.", ans: "will arrive", wrongs: ["arrives", "arrived", "arriving"], reason: "此處 if 位於 know 後表「是否（名詞子句）」，非條件句，依明天時間須用未來式 will arrive。" },
          { stem: "[超綱延伸] The mountain highway was closed ______ a small rockslide near kilometer twelve.", ans: "because of", wrongs: ["because", "although", "despite"], reason: "空格後為名詞片語 a small rockslide 表原因，須用介系詞片語 because of。" },
          { stem: "[超綱延伸] If I ______ a magic time machine right now, I would visit ancient Tainan.", ans: "had", wrongs: ["have", "will have", "having"], reason: "與現在事實相反的假設語氣，If 子句一般動詞須退一格用過去式 had。" },
          { stem: "[超綱延伸] ______ feeling exhausted after the race, Claire still cheered for the last runner.", ans: "In spite of", wrongs: ["Although", "Because", "Even though"], reason: "空格後為動名詞片語 feeling exhausted（非完整子句）且表讓步，須用介系詞片語 In spite of。" },
          { stem: "[超綱延伸] Could you ask Mr. Lin if there ______ a make-up quiz next Monday?", ans: "will be", wrongs: ["is going to have", "will have", "was"], reason: "ask + 人 + if 表「是否」（名詞子句）配下週一用未來式，且「有」須用 there will be。" },
          { stem: "[超綱延伸] If our school ______ a rooftop garden, students could grow fresh herbs for lunch.", ans: "built", wrongs: ["builds", "will build", "building"], reason: "主句為 could grow（假設語氣），If 子句動詞須用過去式 built 表與現在事實相反之想像。" }
        ];
        const t = items[variantIndex % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」混淆連接詞與介系詞詞性，或混淆真實條件／名詞子句／假設語氣時態。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, variantIndex);
        return {
          id: this.templateId + "-v" + (variantIndex + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化拔尖讓步與假設",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢視空格後為名詞／V-ing 或完整子句，並辨別 if 為條件、是否（名詞子句）或假設語氣。", t.reason],
            conceptBasis: "[超綱延伸] Despite / In spite of / Because of 介系詞轉換、if 名詞子句與假設語氣。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  window.JH_ENGLISH_EXTRA_G8 = {
    gradeId: "jh8",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
