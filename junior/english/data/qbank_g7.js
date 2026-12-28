/* 台灣國中英文七年級高密度原創閱讀題組（36 題）與確定性參數化文法產生器（18 組）— 108 課綱 */
(function () {
  const LABELS = ["A", "B", "C", "D"];

  /**
   * 確定性洗牌與選項組裝：保證 v=0..19 正解精準均勻落於 A/B/C/D，且 4 選項嚴格互異
   */
  function buildOptions(correctObj, wrongObjs, variantIndex) {
    const v = Math.abs(Number(variantIndex) || 0);
    const ansPos = v % 4;
    const shift = Math.floor(v / 4) % 3;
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

  /* ==================== 12 篇 100% 原創七年級會考素養英文閱讀文本（每單元 2 篇，各衍 3 題） ==================== */
  const PASSAGES = {
    /* ---------- Unit 1 (jh7-1-u1) ---------- */
    u1P1: {
      title: "A Corner of Warmth: Grandpa's Old Bicycle Shop",
      meta: "Original Reading | ~195 words",
      blocks: [
        {
          label: "Reading",
          body: "My grandfather is seventy-two years old, and he is the owner of a small bicycle shop on Zhongzheng Road. His shop is not fancy, and its green sign is a little faded, yet it is a favorite stop for students and neighbors. Inside the shop, there are rows of shiny bells, rubber tires, and colorful helmets. Grandpa's tools are always neat on a wooden board behind the counter. He is an honest mechanic. When a kid's bicycle chain is loose or a tire is flat, Grandpa fixes it carefully and never charges too much money. Sometimes, when a seventh grader's tire has a tiny hole, he pumps air into it for free and gives the student a piece of useful advice about riding safely on rainy days. My cousin Emma and I are proud of him. Every Saturday afternoon, we are his little helpers: Emma sweeps the floor, and I hand him his wrenches. People say Grandpa's shop is like a friendly neighborhood station, and its door is always open to anyone who needs a hand."
        }
      ]
    },
    u1P2: {
      title: "Dual Texts: Two Classrooms Around the World",
      meta: "Original Dual Texts (Text A / Text B) | ~210 words",
      blocks: [
        {
          label: "Text A (Liam from Melbourne, Australia)",
          body: "Welcome to my school in Melbourne! I am a seventh grader, and my homeroom is bright and colorful. Unlike some schools, we do not have a fixed classroom for every subject. Instead, our teachers stay in their own subject rooms, and we carry our notebooks from room to room between classes. My favorite space is the outdoor courtyard. Its wooden benches are under tall gum trees, and many students eat their sandwiches there at lunchtime. Our school uniform is a navy blue polo shirt with a gold badge."
        },
        {
          label: "Text B (Yuna from Sapporo, Japan)",
          body: "Hello from Sapporo! My junior high school is near a quiet park, and in winter its playground is covered with white snow. Our class has twenty-six students, and we stay in the same homeroom for most lessons while teachers walk in. Before entering the building, every student changes from outdoor shoes into clean indoor slippers at a small shoe locker. After lunch, we are all responsible for cleaning our classroom and hallways together. It is a daily habit that keeps our school spotless and teaches us teamwork."
        }
      ]
    },

    /* ---------- Unit 2 (jh7-1-u2) ---------- */
    u2P1: {
      title: "Maple Community Library — Weekend Reading Festival",
      meta: "Original Poster & Notice | ~190 words",
      blocks: [
        {
          label: "Festival Notice",
          body: "Celebrate reading with your neighbors at the Maple Community Library! Our annual Weekend Reading Festival is on Saturday, November 8, and Sunday, November 9, from 10:00 a.m. to 5:00 p.m. The library is located at 42 Forest Avenue, right next to the post office and across from Maple Park. On the first floor, there is a Picture Book Tent for young children and a Poetry Wall where visitors can write a short line on a leaf-shaped card. On the second floor, there are two workshop rooms: a Bookmark Craft Room and a Storytelling Stage. At 2:00 p.m. on Saturday, local writer Ms. Lin is sharing tips on writing short mystery stories. Please keep these rules in mind: Turn off your phone ringer inside the reading hall, do not bring pets except guide dogs, and return festival stamps to the front desk before 4:30 p.m. to claim a free cloth book bag! Let's enjoy a peaceful weekend surrounded by great stories."
        }
      ]
    },
    u2P2: {
      title: "Safety Tips for Riding a Bicycle to School",
      meta: "Original Guide | ~195 words",
      blocks: [
        {
          label: "Safety Guide",
          body: "Riding a bicycle to junior high school is healthy and eco-friendly, yet road safety must always come first. Before you leave home in the morning, check your brakes and tires carefully. Wear a bright helmet that fits your head tightly, or a sudden fall could cause a serious injury. On busy streets, stay in the bike lane on the right side of the road, and never ride side by side with your friends. When you arrive at an intersection, slow down and look left and right—even when the traffic light is green! There are often large buses and delivery trucks near school gates, and their drivers cannot always see small bicycles right behind them. If it is rainy or foggy on a winter evening, turn on your front white light and back red reflector. Do not wear headphones while cycling, because you need to hear car horns and sirens clearly. Follow these simple habits every day, and your ride to school will be both safe and enjoyable."
        }
      ]
    },

    /* ---------- Unit 3 (jh7-1-u3) ---------- */
    u3P1: {
      title: "Live Report from the School Sports Day!",
      meta: "Original Campus Report | ~195 words",
      blocks: [
        {
          label: "Campus Broadcast",
          body: "Good morning, everyone! It is 9:45 a.m., and I am reporting live from the main sports field at Harbor Junior High School. The sun is shining brightly, and colorful flags are waving above the track. Right now, our seventh-grade relay runners are warming up near the starting line, while their classmates are cheering loudly from the blue tents. Over on the grass court, Class 703 and Class 706 are playing a tense tug-of-war match. Look! Their homeroom teachers are jumping up and down and shouting encouragement! Meanwhile, inside the shaded refreshment area behind the bleachers, parent volunteers are handing out cold water and sliced oranges. Who is taking all the wonderful photos along the sidelines? That is Kevin from the Photography Club—he is kneeling near the finish line with his camera ready. Remember, the 800-meter race starts at half past ten, and the award ceremony is at a quarter to twelve. Stay hydrated, keep cheering, and let's make this Sports Day unforgettable!"
        }
      ]
    },
    u3P2: {
      title: "Dual Texts: Saturday Morning at Two Different Homes",
      meta: "Original Dual Texts (Text A / Text B) | ~205 words",
      blocks: [
        {
          label: "Text A (Hannah's Message to Her Cousin)",
          body: "Hi Ryan! It is half past nine on Saturday morning, and our apartment is unusually lively today. My dad is painting the balcony railings, so the whole living room smells like fresh paint. In the kitchen, my mom is making scallion pancakes, and my little sister is sitting at the table drawing a comic strip about a flying cat. I am packing my backpack right now because my badminton team is leaving for a friendly match in Taoyuan at 11:00 a.m. I know the rules of the tournament well, so I feel excited rather than nervous!"
        },
        {
          label: "Text B (Ryan's Reply from Tainan)",
          body: "Sounds like a fun morning, Hannah! Over here in Tainan, things are much quieter. My parents are shopping at the traditional market for fresh mangoes and milkfish. I am lying on the wooden floor next to our electric fan and reading a detective book. Wait—my phone is buzzing! My friend Jay is texting me because we are meeting at the public library at a quarter past ten to prepare our science poster. Good luck with your badminton match! Send me a photo when you win!"
        }
      ]
    },

    /* ---------- Unit 4 (jh7-2-u1) ---------- */
    u4P1: {
      title: "A Day in the Life of a Guide Dog Trainer",
      meta: "Original Career Profile | ~200 words",
      blocks: [
        {
          label: "Profile",
          body: "Do you wonder how a playful puppy becomes a calm, reliable guide dog? Meet Clara Hsu, a guide dog trainer who works at a training center in New Taipei City. Clara starts her workday at 7:30 a.m. First, she feeds the dogs, cleans their kennels, and checks their health. At 9:00 a.m., training begins on real city streets! Clara teaches young Labrador retrievers how to stop at curbs, avoid low tree branches, and ignore distractions like stray cats or delicious street food. A good guide dog can even make a 'smart refusal'—if a blind owner asks the dog to cross the street while a scooter is speeding by, the dog refuses to move until the road is safe. Clara says patience is the most important skill for her job. She never shouts at a dog when it makes a mistake; instead, she rewards every correct step with gentle praise and a small treat. Although the work takes months of repetition, Clara loves seeing a trained dog give its new partner confidence and freedom."
        }
      ]
    },
    u4P2: {
      title: "Dual Texts: Should Junior High Schools Have Longer Recess?",
      meta: "Original Dual Texts (Text A / Text B) | ~210 words",
      blocks: [
        {
          label: "Text A (Ms. Lin, P.E. Teacher)",
          body: "In most junior high schools, students only get a ten-minute break between forty-five-minute classes. By the time teenagers walk to the restroom and refill their water bottles, the bell rings again! If schools extend morning recess to twenty minutes, students can stretch their legs, chat with friends, and rest their tired eyes from textbooks and screens. Research shows that short bursts of fresh air and movement improve memory and focus in the next class. A longer break does not waste study time; it makes learning much more effective."
        },
        {
          label: "Text B (Mr. Chao, Academic Coordinator)",
          body: "While I agree that rest matters, lengthening every break creates a practical schedule problem. If we add ten extra minutes to three morning breaks, the school day ends half an hour later. Many students live far away or attend evening music and sports practices, so a later dismissal puts pressure on their families. Besides, ten minutes is enough if students organize their desks before class ends. Instead of changing the bell schedule, teachers can include two minutes of simple stretching right inside the classroom."
        }
      ]
    },

    /* ---------- Unit 5 (jh7-2-u2) ---------- */
    u5P1: {
      title: "How Much Sugar Is Hiding in Your Favorite Drink?",
      meta: "Original Health Article | ~200 words",
      blocks: [
        {
          label: "Health Note",
          body: "On a hot afternoon after school, many students stop by a beverage shop for a large cup of iced milk tea or fruit juice. It tastes refreshing, yet few teenagers check how much sugar is actually inside one cup! According to nutritionists, a regular 700 ml cup of full-sugar bubble tea often contains around twelve to fifteen teaspoons of sugar—that is more than the daily limit for a growing teenager. Even bottled lemon tea or sports drinks sometimes hold eight teaspoons of sugar per bottle. Drinking too many sugary beverages can cause tooth decay, weight gain, and sudden afternoon sleepiness in class. Does this mean you can never enjoy a sweet drink again? Not at all! Experts suggest making small, realistic changes: order 'micro-sugar' or 'sugar-free' tea, share a large drink with a friend, or switch to plain water with a few slices of fresh lemon. Seldom do people notice the difference after two weeks, because taste buds quickly adjust to lighter, natural flavors."
        }
      ]
    },
    u5P2: {
      title: "Green Basket Zero-Waste Grocery Store",
      meta: "Original Store Guide | ~195 words",
      blocks: [
        {
          label: "Store Guide",
          body: "Welcome to Green Basket, our neighborhood's first zero-waste grocery store! Unlike ordinary supermarkets, we do not wrap rice, oats, dried fruit, or laundry soap in single-use plastic bags. Instead, customers bring their own clean glass jars, cloth bags, or lunchboxes from home. Here is how shopping works in three easy steps:\n1. Weigh your empty container at the front scale and write its weight on a paper tag.\n2. Fill your container with exactly how much you need—whether it is two hundred grams of brown rice, a little cinnamon powder, or five scoops of roasted almonds.\n3. Bring your container to the cashier. We subtract the weight of the empty jar, so you only pay for the food inside!\nHow much does it cost to borrow a store jar if you forget yours? Just a NT$30 deposit, which you get back the next time you return the jar. Our store also offers free recipes every Friday so families waste less food at home."
        }
      ]
    },

    /* ---------- Unit 6 (jh7-2-u3) ---------- */
    u6P1: {
      title: "The Mystery of the Missing Class Mascot",
      meta: "Original Short Story | ~205 words",
      blocks: [
        {
          label: "Story",
          body: "Last Wednesday morning, Class 702 walked into their classroom and gasped: Barnaby, their handmade stuffed owl mascot, was gone from the top of the bookshelf! Everyone looked worried because Barnaby always sat there during English quizzes for good luck. Class leader Maya decided to investigate right away. First, she checked the windows—they were all locked from the inside. Next, she asked Leo, who arrived at 7:15 a.m., if he saw anyone near the shelf. Leo shook his head and said, 'No, I only saw a stray orange cat sitting outside the hallway.' Then Maya noticed something strange on the floor beside the teacher's desk: three tiny blue buttons and a trail of white chalk dust leading toward the art room! Maya and Leo followed the trail down the stairs and peeked through the art room window. There sat Barnaby on a wooden table, wearing a brand-new red paper cape! Ms. Ho, the art teacher, laughed when she saw them. She had borrowed Barnaby the evening before to sew back a loose button and make him a cape for the upcoming talent show!"
        }
      ]
    },
    u6P2: {
      title: "A Weekend Without Smartphones at Grandpa's Orchard",
      meta: "Original Narrative Reading | ~205 words",
      blocks: [
        {
          label: "Reading",
          body: "Two weeks ago, my parents announced a surprise rule for our family trip to Grandpa's pomelo orchard in Hualien: no smartphones or tablets from Friday night until Sunday afternoon! At first, I felt annoyed because I usually check messages and watch short videos before bed. On Friday evening, the mountain air was crisp and quiet. Without screens to stare at, my sister and I stepped onto the porch and stared up at the night sky. We saw hundreds of bright stars and even spotted two shooting stars! On Saturday morning, while Grandpa was trimming low branches, I carried woven baskets and helped Grandma sort ripe pomelos under the shade. In the afternoon, it rained heavily, so we stayed indoors, played Chinese chess, and listened to Grandpa tell funny stories about how he used to walk five kilometers to school every day. By Sunday afternoon, when Mom finally handed our phones back, I didn't even feel eager to turn mine on. That screen-free weekend reminded me how rich real-world moments can be."
        }
      ]
    }
  };

  /* ==================== 36 題 100% 附原創英文 passage 之會考高密度閱讀題組 ==================== */
  const staticByUnit = {
    /* ---------- Unit 1 (jh7-1-u1): 6 題（u1P1 ×3, u1P2 ×3） ---------- */
    "jh7-1-u1": [
      {
        id: "jhe7-u1-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度閱讀測驗",
        passage: PASSAGES.u1P1,
        stem: "What does Grandpa sometimes do for free when a seventh grader's tire has a tiny hole?",
        options: [
          { label: "A", text: "He gives the student a brand-new bicycle helmet." },
          { label: "B", text: "He pumps air into the tire and shares useful safety advice." },
          { label: "C", text: "He paints a bright green sign for the student's school." },
          { label: "D", text: "He lends his wrenches to the student's parents." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 for free 與 tiny hole。",
            "原文指出：he pumps air into it for free and gives the student a piece of useful advice about riding safely on rainy days。"
          ],
          conceptBasis: "生活記敘文細節掃讀與不可數名詞 advice 用法。",
          optionAnalysis: {
            A: "錯誤：文中雖提到店裡有彩色安全帽，但並未免費贈送。",
            B: "正確：免費打氣並給予雨天騎車安全建議。",
            C: "錯誤：綠色招牌是爺爺店門口的招牌，非幫學校畫的。",
            D: "錯誤：遞扳手給爺爺的是作者本人，並非外借給家長。"
          }
        }
      },
      {
        id: "jhe7-u1-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度閱讀測驗",
        passage: PASSAGES.u1P1,
        stem: "What does the word \"faded\" in \"its green sign is a little faded\" most likely mean?",
        options: [
          { label: "A", text: "Very expensive and brand new" },
          { label: "B", text: "No longer bright in color because of age" },
          { label: "C", text: "Broken into many small pieces" },
          { label: "D", text: "Hidden behind tall wooden shelves" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "結合上下文線索：標題為 Grandpa's Old Bicycle Shop，且該句寫 His shop is not fancy, and its green sign is a little faded, yet it is a favorite stop。",
            "由 Old 與 not fancy 推知綠色招牌顏色有些「褪色、不再鮮豔」。"
          ],
          conceptBasis: "上下文語境推測詞義（Context Clues）。",
          optionAnalysis: {
            A: "錯誤：與前文 not fancy（不華麗）及老店形象相反。",
            B: "正確：faded 意為褪色、色彩變淡，完全吻合老舊單車店招牌的描寫。",
            C: "錯誤：招牌只是顏色變淡，並未碎裂。",
            D: "錯誤：招牌掛在店外，並非藏在木架後。"
          }
        }
      },
      {
        id: "jhe7-u1-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度閱讀測驗",
        passage: PASSAGES.u1P1,
        stem: "What is the main idea of the passage?",
        options: [
          { label: "A", text: "Grandpa's honest and warm bicycle shop is a beloved place in the neighborhood." },
          { label: "B", text: "Emma wants to close Grandpa's shop and build a modern bike store." },
          { label: "C", text: "Riding a bicycle on rainy days is against the law on Zhongzheng Road." },
          { label: "D", text: "Repairing bicycle chains is too difficult for seventh graders to learn." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "歸納首句與末句主題：老店雖不華麗卻深受學生與鄰居喜愛，末句以 friendly neighborhood station 總結其溫暖人情味。"
          ],
          conceptBasis: "段落主旨歸納（Main Idea）。",
          optionAnalysis: {
            A: "正確：精準概括爺爺誠實溫暖的修車店是社區深受喜愛的角落。",
            B: "錯誤：Emma 每週六幫忙掃地且為爺爺感到驕傲，從未想關店。",
            C: "錯誤：文中僅提醒雨天騎車安全，未提違法。",
            D: "錯誤：文章焦點是爺爺的熱心與溫暖，非修鏈條太難。"
          }
        }
      },
      {
        id: "jhe7-u1-r4",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀",
        passage: PASSAGES.u1P2,
        stem: "How is Liam's school in Melbourne different from Yuna's school in Sapporo?",
        options: [
          { label: "A", text: "Liam's students move between subject rooms, while Yuna's students stay in one homeroom for most lessons." },
          { label: "B", text: "Liam's school has no trees, while Yuna's school is inside a forest." },
          { label: "C", text: "Liam changes into indoor slippers at school, while Yuna wears boots in class." },
          { label: "D", text: "Liam is a ninth grader, while Yuna is in elementary school." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "比對 Text A：our teachers stay in their own subject rooms, and we carry our notebooks from room to room（跑班制）。",
            "比對 Text B：we stay in the same homeroom for most lessons while teachers walk in（固定班級教室）。"
          ],
          conceptBasis: "跨文本比較（Text A vs. Text B 異同對照）。",
          optionAnalysis: {
            A: "正確：精準對照澳洲跑班制與日本固定教室制之差異。",
            B: "錯誤：Liam 學校中庭有高大的桉樹（tall gum trees）。",
            C: "錯誤：換穿室內拖鞋的是日本札幌的 Yuna，非 Liam。",
            D: "錯誤：兩人皆為國中七年級學生。"
          }
        }
      },
      {
        id: "jhe7-u1-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對讀",
        passage: PASSAGES.u1P2,
        stem: "In Text B, why do Yuna and her classmates clean their classroom and hallways after lunch?",
        options: [
          { label: "A", text: "Because the school has no shoe lockers near the entrance." },
          { label: "B", text: "Because it is a daily habit that keeps the school spotless and teaches teamwork." },
          { label: "C", text: "Because teachers pay students money for sweeping the snow." },
          { label: "D", text: "Because they want to eat sandwiches in the hallway." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 最後兩句：After lunch, we are all responsible for cleaning... It is a daily habit that keeps our school spotless and teaches us teamwork。"
          ],
          conceptBasis: "雙文本細節定位與因果理解。",
          optionAnalysis: {
            A: "錯誤：Yuna 明確提到入口處有鞋櫃（small shoe locker）。",
            B: "正確：這是維持校園整潔並培養團隊合作的日常習慣。",
            C: "錯誤：文中未提及老師付錢請學生掃雪。",
            D: "錯誤：吃三明治是在墨爾本中庭的 Liam 學校。"
          }
        }
      },
      {
        id: "jhe7-u1-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "拔尖雙文本推論",
        passage: PASSAGES.u1P2,
        stem: "[超綱延伸] In Text A, what does the possessive determiner \"Its\" in \"Its wooden benches are under tall gum trees\" refer to?",
        options: [
          { label: "A", text: "The navy blue polo shirt" },
          { label: "B", text: "The outdoor courtyard" },
          { label: "C", text: "The gold badge" },
          { label: "D", text: "The quiet park in Sapporo" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "回溯 Text A 前一句：My favorite space is the outdoor courtyard. Its wooden benches are under tall gum trees...",
            "所有格 Its（它的）承接前句單數地點名詞 the outdoor courtyard。"
          ],
          conceptBasis: "所有格代名詞 its 之跨句指涉定位。",
          optionAnalysis: {
            A: "錯誤：深藍色 Polo 衫是末句才提到的制服。",
            B: "正確：Its 指代前句的戶外中庭（the outdoor courtyard）。",
            C: "錯誤：金色徽章在末句才出現。",
            D: "錯誤：公園出現在 Text B，非 Text A。"
          }
        }
      }
    ],

    /* ---------- Unit 2 (jh7-1-u2): 6 題（u2P1 ×3, u2P2 ×3） ---------- */
    "jh7-1-u2": [
      {
        id: "jhe7-u2-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度海報閱讀",
        passage: PASSAGES.u2P1,
        stem: "Where is the Maple Community Library located?",
        options: [
          { label: "A", text: "Inside the post office on the second floor" },
          { label: "B", text: "At 42 Forest Avenue, next to the post office and across from Maple Park" },
          { label: "C", text: "Behind the Storytelling Stage at Maple Junior High" },
          { label: "D", text: "On the corner of Zhongzheng Road and River Street" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀地點介系詞 at / next to / across from：The library is located at 42 Forest Avenue, right next to the post office and across from Maple Park。"
          ],
          conceptBasis: "地址介系詞（at + 門牌號）與相對方位掃讀。",
          optionAnalysis: {
            A: "錯誤：圖書館在郵局「旁邊（next to）」，並非郵局二樓。",
            B: "正確：精準對應門牌地址與郵局、楓葉公園之相對位置。",
            C: "錯誤：說故事舞台在圖書館二樓裡面。",
            D: "錯誤：文中未出現這兩條路名。"
          }
        }
      },
      {
        id: "jhe7-u2-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度海報閱讀",
        passage: PASSAGES.u2P1,
        stem: "What must a visitor do to receive a free cloth book bag at the festival?",
        options: [
          { label: "A", text: "Bring a pet dog to the Picture Book Tent" },
          { label: "B", text: "Write a full mystery novel for Ms. Lin" },
          { label: "C", text: "Return festival stamps to the front desk before 4:30 p.m." },
          { label: "D", text: "Arrive at the Bookmark Craft Room at 9:00 a.m." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀關鍵字 free cloth book bag。",
            "原文寫明：return festival stamps to the front desk before 4:30 p.m. to claim a free cloth book bag。"
          ],
          conceptBasis: "祈使句規則條文與時間期限定位。",
          optionAnalysis: {
            A: "錯誤：公告明確禁止攜帶寵物（導盲犬除外）。",
            B: "錯誤：林老師週六下午兩點分享寫作技巧，不需交整本小說。",
            C: "正確：在下午 4:30 前將活動集章交回服務台即可兌換免費布書袋。",
            D: "錯誤：活動上午 10:00 才開始。"
          }
        }
      },
      {
        id: "jhe7-u2-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度海報閱讀",
        passage: PASSAGES.u2P1,
        stem: "If David wants to attend Ms. Lin's talk on mystery stories, when and where should he go?",
        options: [
          { label: "A", text: "Sunday at 2:00 p.m. on the first floor" },
          { label: "B", text: "Saturday at 2:00 p.m. on the second floor" },
          { label: "C", text: "Saturday at 4:30 p.m. across from Maple Park" },
          { label: "D", text: "Sunday at 10:00 a.m. at the Poetry Wall" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀 Ms. Lin：At 2:00 p.m. on Saturday, local writer Ms. Lin is sharing tips on writing short mystery stories。",
            "推論樓層：一樓是繪本帳篷與詩牆，二樓設有工作坊與說故事舞台（Storytelling Stage），故應於週六下午兩點上二樓。"
          ],
          conceptBasis: "跨句整合時間（Saturday 2:00 p.m.）與樓層空間資訊。",
          optionAnalysis: {
            A: "錯誤：林老師的講座在週六（Saturday），非週日。",
            B: "正確：週六下午兩點於二樓說故事舞台／工作坊區參加。",
            C: "錯誤：4:30 p.m. 是兌換書袋截止時間。",
            D: "錯誤：週日上午十點是開館時間，非林老師講座。"
          }
        }
      },
      {
        id: "jhe7-u2-r4",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "安全指南閱讀",
        passage: PASSAGES.u2P2,
        stem: "According to the guide, why should students NOT wear headphones while riding a bicycle?",
        options: [
          { label: "A", text: "Because headphones might fall into the bicycle chain." },
          { label: "B", text: "Because riders need to hear car horns and sirens clearly." },
          { label: "C", text: "Because headphones make the bicycle helmet too bright." },
          { label: "D", text: "Because listening to music uses up the front white light's battery." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 headphones：Do not wear headphones while cycling, because you need to hear car horns and sirens clearly。"
          ],
          conceptBasis: "否定祈使句與因果連接詞（because）定位。",
          optionAnalysis: {
            A: "錯誤：文中未提及耳機捲入鏈條。",
            B: "正確：騎車時必須清楚聽見汽車喇叭與警笛聲以確保安全。",
            C: "錯誤：與安全帽亮度無關。",
            D: "錯誤：與車頭白燈電池無關。"
          }
        }
      },
      {
        id: "jhe7-u2-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "安全指南閱讀",
        passage: PASSAGES.u2P2,
        stem: "Which of the following is a SAFE habit mentioned in the bicycle guide?",
        options: [
          { label: "A", text: "Riding side by side with two friends in the bike lane" },
          { label: "B", text: "Speeding through an intersection whenever the light is green" },
          { label: "C", text: "Checking brakes and tires before leaving home in the morning" },
          { label: "D", text: "Riding closely behind large delivery trucks near the school gate" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "核對各選項與原文祈使句：Before you leave home in the morning, check your brakes and tires carefully。"
          ],
          conceptBasis: "指南類文章正反行為辨識。",
          optionAnalysis: {
            A: "錯誤：原文警告 never ride side by side with your friends（絕不並排騎車）。",
            B: "錯誤：原文要求即使綠燈到路口也要減速左右察看（slow down and look left and right）。",
            C: "正確：出門前檢查煞車與輪胎是原文第一條安全建議。",
            D: "錯誤：大貨車司機看不到車後單車，應遠離而非緊跟。"
          }
        }
      },
      {
        id: "jhe7-u2-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "拔尖句構閱讀",
        passage: PASSAGES.u2P2,
        stem: "[超綱延伸] Compare the two sentences in the guide: \"Wear a bright helmet..., or a sudden fall could cause a serious injury\" and \"Follow these simple habits..., and your ride will be safe.\" What is the role of \"or\" and \"and\" here?",
        options: [
          { label: "A", text: "\"Or\" warns about a negative result if you don't follow the advice; \"and\" promises a positive result if you do." },
          { label: "B", text: "Both \"or\" and \"and\" mean you only need to choose one habit per week." },
          { label: "C", text: "\"Or\" introduces a past event, while \"and\" introduces a question." },
          { label: "D", text: "Both words are prepositions showing the location of the bike lane." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "辨識進階「祈使句 + or（否則）」與「祈使句 + and（那麼就會）」雙重條件結構。"
          ],
          conceptBasis: "[超綱延伸] 祈使句 + or（負向警告）vs. 祈使句 + and（正向結果）語意對照。",
          optionAnalysis: {
            A: "正確：or 引出未遵照指示的負面後果，and 引出遵照指示的正面結果。",
            B: "錯誤：此處並非二選一的挑選，而是條件結果構式。",
            C: "錯誤：兩者皆為連接詞，與過去式或疑問句無關。",
            D: "錯誤：and / or 為對等連接詞，非地點介系詞。"
          }
        }
      }
    ],

    /* ---------- Unit 3 (jh7-1-u3): 6 題（u3P1 ×3, u3P2 ×3） ---------- */
    "jh7-1-u3": [
      {
        id: "jhe7-u3-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度現場報導",
        passage: PASSAGES.u3P1,
        stem: "What are the parent volunteers doing at 9:45 a.m. during Sports Day?",
        options: [
          { label: "A", text: "Playing a tug-of-war match against Class 706" },
          { label: "B", text: "Taking photos near the finish line" },
          { label: "C", text: "Handing out cold water and sliced oranges behind the bleachers" },
          { label: "D", text: "Running the 800-meter race on the main track" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀關鍵字 parent volunteers。",
            "原文指出：inside the shaded refreshment area behind the bleachers, parent volunteers are handing out cold water and sliced oranges。"
          ],
          conceptBasis: "現在進行式現場報導人物與動作對應。",
          optionAnalysis: {
            A: "錯誤：拔河比賽是 703 班與 706 班學生在比。",
            B: "錯誤：在終點線附近拍照的是攝影社的 Kevin。",
            C: "正確：家長志工正在看台後方陰涼區發放冰水與切片柳丁。",
            D: "錯誤：800 公尺賽跑十點半才開始。"
          }
        }
      },
      {
        id: "jhe7-u3-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度現場報導",
        passage: PASSAGES.u3P1,
        stem: "How long is it between the start of the 800-meter race and the award ceremony?",
        options: [
          { label: "A", text: "45 minutes" },
          { label: "B", text: "1 hour and 15 minutes" },
          { label: "C", text: "1 hour and 45 minutes" },
          { label: "D", text: "2 hours and 15 minutes" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "換算時刻：half past ten = 10:30；a quarter to twelve = 11:45。",
            "計算時間差：11:45 - 10:30 = 1 小時 15 分鐘（1 hour and 15 minutes）。"
          ],
          conceptBasis: "英文時刻逆讀法（half past / a quarter to）換算與時間差計算。",
          optionAnalysis: {
            A: "錯誤：10:30 到 11:15 才是 45 分鐘。",
            B: "正確：10:30 到 11:45 剛好相隔 1 小時 15 分鐘。",
            C: "錯誤：若將 a quarter to twelve 誤看成 12:15 才會算出 1 小時 45 分。",
            D: "錯誤：時間計算過長。"
          }
        }
      },
      {
        id: "jhe7-u3-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "高密度現場報導",
        passage: PASSAGES.u3P1,
        stem: "What does the phrase \"Stay hydrated\" at the end of the broadcast mean?",
        options: [
          { label: "A", text: "Keep drinking enough water" },
          { label: "B", text: "Stay inside the blue tents all day" },
          { label: "C", text: "Run as fast as you can on the grass" },
          { label: "D", text: "Take off your running shoes before the race" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "結合上下文線索：前文提到太陽耀眼（sun is shining brightly）且志工發放冰水（cold water），推知 Stay hydrated 意為「保持水分充足、記得多喝水」。"
          ],
          conceptBasis: "生活素養詞彙語境推論（hydrate 字根 hydr- 表水）。",
          optionAnalysis: {
            A: "正確：Stay hydrated 意即隨時補充水分，預防運動脫水。",
            B: "錯誤：與躲在帳篷裡無關。",
            C: "錯誤：與在草地上快跑無關。",
            D: "錯誤：與脫鞋無關。"
          }
        }
      },
      {
        id: "jhe7-u3-r4",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對話閱讀",
        passage: PASSAGES.u3P2,
        stem: "Why does Hannah's living room smell like fresh paint on Saturday morning?",
        options: [
          { label: "A", text: "Her mom is cooking scallion pancakes in the living room." },
          { label: "B", text: "Her dad is painting the balcony railings." },
          { label: "C", text: "Her little sister is painting a giant cat on the wall." },
          { label: "D", text: "Her badminton team is painting a science poster." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text A：My dad is painting the balcony railings, so the whole living room smells like fresh paint。"
          ],
          conceptBasis: "因果連接詞（so）細節定位。",
          optionAnalysis: {
            A: "錯誤：媽媽是在廚房煎蔥油餅，與油漆味無關。",
            B: "正確：爸爸正在粉刷陽台欄杆。",
            C: "錯誤：妹妹是在餐桌畫飛天貓漫畫，並非刷牆。",
            D: "錯誤：做科學海報的是台南的 Ryan 與 Jay。"
          }
        }
      },
      {
        id: "jhe7-u3-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本對話閱讀",
        passage: PASSAGES.u3P2,
        stem: "What is Ryan going to do at 10:15 a.m.?",
        options: [
          { label: "A", text: "Shop for mangoes and milkfish at the market" },
          { label: "B", text: "Travel to Taoyuan for a badminton tournament" },
          { label: "C", text: "Meet his friend Jay at the public library to work on a science poster" },
          { label: "D", text: "Finish painting the balcony with Hannah's dad" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀 Text B：we are meeting at the public library at a quarter past ten to prepare our science poster。",
            "換算時刻：a quarter past ten = 10:15 a.m.。"
          ],
          conceptBasis: "時刻換算與現在進行式表近未來計畫判讀。",
          optionAnalysis: {
            A: "錯誤：去市場買芒果和虱目魚的是 Ryan 的父母。",
            B: "錯誤：去桃園打羽球友誼賽的是表姊妹 Hannah。",
            C: "正確：10:15 與 Jay 在公共圖書館碰面做科學海報。",
            D: "錯誤：Ryan 人在台南，並未去刷陽台。"
          }
        }
      },
      {
        id: "jhe7-u3-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "拔尖時態閱讀",
        passage: PASSAGES.u3P2,
        stem: "[超綱延伸] In Text A and Text B, what do \"my badminton team is leaving at 11:00 a.m.\" and \"we are meeting at a quarter past ten\" both express?",
        options: [
          { label: "A", text: "Past habits that no longer happen" },
          { label: "B", text: "Actions that are already arranged for the near future" },
          { label: "C", text: "Complaints about something annoying" },
          { label: "D", text: "Scientific facts that never change" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "觀察時間點：對話當下是 9:30 a.m.，而 11:00 a.m. 與 10:15 a.m. 均為稍後已排定的確定行程。",
            "連結進階時態：現在進行式搭配近期未來時間點，表達「已安排妥當的近未來計畫」。"
          ],
          conceptBasis: "[超綱延伸] 現在進行式表達既定近未來行程（Arranged Future）。",
          optionAnalysis: {
            A: "錯誤：並非過去習慣。",
            B: "正確：兩句皆以進行式表達稍後已經約定好的近未來行程。",
            C: "錯誤：抱怨語氣須搭配 always（如 is always taking）。",
            D: "錯誤：科學事實應使用現在簡單式。"
          }
        }
      }
    ],
    /* ---------- Unit 4 (jh7-2-u1): 6 題（u4P1 ×3, u4P2 ×3） ---------- */
    "jh7-2-u1": [
      {
        id: "jhe7-u4-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "職業人物閱讀",
        passage: PASSAGES.u4P1,
        stem: "What does Clara Hsu do FIRST when she starts her workday at 7:30 a.m.?",
        options: [
          { label: "A", text: "She walks the dogs across busy city streets." },
          { label: "B", text: "She feeds the dogs, cleans their kennels, and checks their health." },
          { label: "C", text: "She teaches stray cats how to sit quietly." },
          { label: "D", text: "She meets new blind owners at the train station." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀順序副詞 First 與 7:30 a.m.。",
            "原文寫明：Clara starts her workday at 7:30 a.m. First, she feeds the dogs, cleans their kennels, and checks their health。"
          ],
          conceptBasis: "日常流程順序（First / At 9:00 a.m.）細節定位。",
          optionAnalysis: {
            A: "錯誤：街頭實地訓練是 9:00 a.m. 才開始。",
            B: "正確：早上七點半先餵狗、清犬舍並檢查健康。",
            C: "錯誤：流浪貓是導盲犬必須學會忽略的干擾物。",
            D: "錯誤：文中未提及早上七點半在車站見新主人。"
          }
        }
      },
      {
        id: "jhe7-u4-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "職業人物閱讀",
        passage: PASSAGES.u4P1,
        stem: "According to the profile, what is a \"smart refusal\" made by a guide dog?",
        options: [
          { label: "A", text: "Refusing to eat dog treats during street training" },
          { label: "B", text: "Refusing to cross a street when an owner asks, because an oncoming vehicle makes it unsafe" },
          { label: "C", text: "Refusing to stop at curbs or avoid low tree branches" },
          { label: "D", text: "Refusing to wake up before 9:00 a.m." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀破折號後的定義說明：if a blind owner asks the dog to cross the street while a scooter is speeding by, the dog refuses to move until the road is safe。"
          ],
          conceptBasis: "破折號定義句（Dash Definition）詞義理解。",
          optionAnalysis: {
            A: "錯誤：與拒絕吃零食無關。",
            B: "正確：當主人下令過馬路但前方有疾駛機車時，導盲犬為了安全而拒絕前進。",
            C: "錯誤：導盲犬本就要在路緣停下並避開低樹枝。",
            D: "錯誤：與起床時間無關。"
          }
        }
      },
      {
        id: "jhe7-u4-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "職業人物閱讀",
        passage: PASSAGES.u4P1,
        stem: "How does Clara respond when a young guide dog makes a mistake during training?",
        options: [
          { label: "A", text: "She shouts loudly so the dog remembers the rule." },
          { label: "B", text: "She stops training the dog for the rest of the month." },
          { label: "C", text: "She stays patient, never shouts, and rewards correct steps with praise and treats." },
          { label: "D", text: "She sends the dog back to its previous owner immediately." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀關鍵字 makes a mistake：She never shouts at a dog when it makes a mistake; instead, she rewards every correct step with gentle praise and a small treat。"
          ],
          conceptBasis: "轉折副詞 instead 與正面行為理解。",
          optionAnalysis: {
            A: "錯誤：原文明確說 She never shouts。",
            B: "錯誤：文中未提及停訓一個月。",
            C: "正確：保持耐心、絕不大吼，並用溫柔稱讚與小零食獎勵正確步驟。",
            D: "錯誤：文中未提及送回原主人。"
          }
        }
      },
      {
        id: "jhe7-u4-r4",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本觀點對讀",
        passage: PASSAGES.u4P2,
        stem: "Why does Ms. Lin (Text A) support extending morning recess to twenty minutes?",
        options: [
          { label: "A", text: "Because students can leave school half an hour earlier." },
          { label: "B", text: "Because fresh air and short movement help students focus better in the next class." },
          { label: "C", text: "Because teachers do not want to teach forty-five-minute lessons." },
          { label: "D", text: "Because ten-minute breaks make evening music practice too long." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀 Text A：Research shows that short bursts of fresh air and movement improve memory and focus in the next class。"
          ],
          conceptBasis: "雙文本正反論點核心依據抓取。",
          optionAnalysis: {
            A: "錯誤：延長下課會讓放學變晚，非提早放學。",
            B: "正確：呼吸新鮮空氣與活動筋骨能提升下節課記憶與專注力。",
            C: "錯誤：林老師並未反對 45 分鐘上課長度。",
            D: "錯誤：傍晚音樂練習是 Text B 趙主任的擔憂。"
          }
        }
      },
      {
        id: "jhe7-u4-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "雙文本觀點對讀",
        passage: PASSAGES.u4P2,
        stem: "What alternative solution does Mr. Chao (Text B) suggest instead of changing the bell schedule?",
        options: [
          { label: "A", text: "Canceling all morning breaks completely" },
          { label: "B", text: "Letting students skip evening sports practices" },
          { label: "C", text: "Adding two minutes of simple stretching inside the classroom" },
          { label: "D", text: "Moving the restrooms closer to the playground" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀 Text B 末句：Instead of changing the bell schedule, teachers can include two minutes of simple stretching right inside the classroom。"
          ],
          conceptBasis: "反方替代方案（Instead of...）定位。",
          optionAnalysis: {
            A: "錯誤：趙主任並未提議取消所有下課時間。",
            B: "錯誤：他擔心影響傍晚社團，並非叫學生翹課。",
            C: "正確：建議老師在課堂內安排兩分鐘簡易伸展。",
            D: "錯誤：文中未提及遷移廁所。"
          }
        }
      },
      {
        id: "jhe7-u4-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "拔尖雙文本推論",
        passage: PASSAGES.u4P2,
        stem: "[超綱延伸] What do Ms. Lin (Text A) and Mr. Chao (Text B) BOTH agree on?",
        options: [
          { label: "A", text: "School days should end thirty minutes later." },
          { label: "B", text: "Rest and physical stretching are helpful for students." },
          { label: "C", text: "Ten minutes is never enough time to refill a water bottle." },
          { label: "D", text: "Students should not attend evening music clubs." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "交叉比對兩文共識：Text A 強調 stretch their legs 與休息提升學習；Text B 首句寫 While I agree that rest matters，末句亦建議 two minutes of simple stretching。"
          ],
          conceptBasis: "[超綱延伸] 雙文本對立觀點中之「共同前提（Common Ground）」歸納。",
          optionAnalysis: {
            A: "錯誤：Text B 明確反對放學晚半小時。",
            B: "正確：兩位老師都認同休息與適度伸展對學生有益，差別僅在執行方式。",
            C: "錯誤：Text B 認為只要提早整理桌面，十分鐘其實足夠。",
            D: "錯誤：Text B 尊重學生傍晚的音樂與運動練習。"
          }
        }
      }
    ],

    /* ---------- Unit 5 (jh7-2-u2): 6 題（u5P1 ×3, u5P2 ×3） ---------- */
    "jh7-2-u2": [
      {
        id: "jhe7-u5-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "健康科普閱讀",
        passage: PASSAGES.u5P1,
        stem: "How much sugar does a regular 700 ml cup of full-sugar bubble tea often contain?",
        options: [
          { label: "A", text: "Two to three teaspoons of sugar" },
          { label: "B", text: "Exactly five teaspoons of sugar" },
          { label: "C", text: "Around twelve to fifteen teaspoons of sugar" },
          { label: "D", text: "Zero teaspoons of sugar" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀數字 700 ml 與 full-sugar bubble tea：contains around twelve to fifteen teaspoons of sugar。"
          ],
          conceptBasis: "科普數據掃讀（How much + 不可數名詞 sugar）。",
          optionAnalysis: {
            A: "錯誤：數值遠低於原文數據。",
            B: "錯誤：與原文數據不符。",
            C: "正確：全糖 700 毫升珍奶常含約 12 至 15 茶匙糖。",
            D: "錯誤：無糖茶才是不含額外添加糖。"
          }
        }
      },
      {
        id: "jhe7-u5-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "健康科普閱讀",
        passage: PASSAGES.u5P1,
        stem: "Which of the following is NOT listed as a problem caused by drinking too many sugary drinks?",
        options: [
          { label: "A", text: "Tooth decay" },
          { label: "B", text: "Weight gain" },
          { label: "C", text: "Afternoon sleepiness in class" },
          { label: "D", text: "Losing the ability to taste sour lemons" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "掃讀問題列舉句：Drinking too many sugary beverages can cause tooth decay, weight gain, and sudden afternoon sleepiness in class。",
            "反向排除（NOT listed）：唯有選項 (D) 未被提及。"
          ],
          conceptBasis: "否定細節題（NOT listed）三刪一精準檢核。",
          optionAnalysis: {
            A: "錯誤：原文明確提及蛀牙（tooth decay）。",
            B: "錯誤：原文明確提及體重增加（weight gain）。",
            C: "錯誤：原文明確提及下午上課突然嗜睡（afternoon sleepiness）。",
            D: "正確：文中未提及會失去品嚐酸檸檬的能力，反而建議喝水加幾片新鮮檸檬。"
          }
        }
      },
      {
        id: "jhe7-u5-r3",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "拔尖健康閱讀",
        passage: PASSAGES.u5P1,
        stem: "[超綱延伸] What does the final sentence \"Seldom do people notice the difference after two weeks\" imply?",
        options: [
          { label: "A", text: "People almost never miss the extra sweetness once their taste buds adapt in two weeks." },
          { label: "B", text: "People always return to full-sugar drinks after fourteen days." },
          { label: "C", text: "Most people cannot drink plain water for two weeks." },
          { label: "D", text: "Beverage shops seldom sell lemon slices after two weeks." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "還原否定頻率副詞倒裝句：Seldom do people notice... = People seldom notice the difference after two weeks（兩週後人們幾乎不會察覺少糖的差別）。",
            "結合後句 because taste buds quickly adjust to lighter, natural flavors（味蕾會迅速適應清爽天然風味）。"
          ],
          conceptBasis: "[超綱延伸] 否定頻率副詞倒裝句（Seldom do...）文意推論。",
          optionAnalysis: {
            A: "正確：味蕾兩週內適應減糖後，人們幾乎不會懷念原本過甜的口味。",
            B: "錯誤：與味蕾適應清爽口味的結論相反。",
            C: "錯誤：文中鼓勵改喝白開水配檸檬片。",
            D: "錯誤：語意完全扭曲原句主詞 people。"
          }
        }
      },
      {
        id: "jhe7-u5-r4",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "無包裝商店指南",
        passage: PASSAGES.u5P2,
        stem: "Why do shoppers weigh their empty glass jars at the front scale BEFORE filling them?",
        options: [
          { label: "A", text: "To check if the glass jar is clean enough" },
          { label: "B", text: "So the cashier can subtract the jar's weight and charge only for the food" },
          { label: "C", text: "To earn a NT$30 deposit from the store" },
          { label: "D", text: "To receive a free plastic bag at the exit" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "連結步驟 1 與步驟 3：Weigh your empty container... → We subtract the weight of the empty jar, so you only pay for the food inside!"
          ],
          conceptBasis: "步驟型說明文因果連結（subtract = 扣除）。",
          optionAnalysis: {
            A: "錯誤：秤重是為了扣重計價，非檢查清潔度。",
            B: "正確：結帳時扣除空罐重量，顧客只需為內容食物付費。",
            C: "錯誤：30 元押金是忘記帶容器借用店內玻璃罐時才付的。",
            D: "錯誤：無包裝商店不提供一次性塑膠袋。"
          }
        }
      },
      {
        id: "jhe7-u5-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "無包裝商店指南",
        passage: PASSAGES.u5P2,
        stem: "What happens if a customer forgets to bring a container to Green Basket?",
        options: [
          { label: "A", text: "They are not allowed to buy anything that day." },
          { label: "B", text: "They can borrow a store jar with a NT$30 deposit and get it back when returning the jar." },
          { label: "C", text: "They must pay NT$30 for a single-use plastic box." },
          { label: "D", text: "They have to come back on Friday to buy brown rice." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 forget yours：Just a NT$30 deposit, which you get back the next time you return the jar。"
          ],
          conceptBasis: "生活消費規則掃讀與字詞 deposit（押金）理解。",
          optionAnalysis: {
            A: "錯誤：仍可借用店內玻璃罐購物。",
            B: "正確：付 30 元押金借罐，下次歸還時退回押金。",
            C: "錯誤：借的是可重複使用的玻璃罐，非一次性塑膠盒。",
            D: "錯誤：週五是免費提供食譜的日子，與忘記帶罐無關。"
          }
        }
      },
      {
        id: "jhe7-u5-r6",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "無包裝商店指南",
        passage: PASSAGES.u5P2,
        stem: "What is the main purpose of Green Basket's shopping model?",
        options: [
          { label: "A", text: "To reduce single-use plastic packaging and cut down on food waste" },
          { label: "B", text: "To sell expensive glass jars as birthday gifts" },
          { label: "C", text: "To replace all school cafeterias in the neighborhood" },
          { label: "D", text: "To encourage customers to buy huge bags of rice at once" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "歸納全文核心：zero-waste grocery store、do not wrap... in single-use plastic bags、Fill your container with exactly how much you need、waste less food at home。"
          ],
          conceptBasis: "文章主旨與寫作目的（Main Purpose）。",
          optionAnalysis: {
            A: "正確：透過自備容器與按需秤重，減少一次性塑膠包裝並降低食物浪費。",
            B: "錯誤：玻璃罐是借用環保容器，非高價禮品。",
            C: "錯誤：文中未提及取代學校餐廳。",
            D: "錯誤：店家鼓勵按實際需求購買，避免浪費。"
          }
        }
      }
    ],

    /* ---------- Unit 6 (jh7-2-u3): 6 題（u6P1 ×3, u6P2 ×3） ---------- */
    "jh7-2-u3": [
      {
        id: "jhe7-u6-r1",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "校園推理故事",
        passage: PASSAGES.u6P1,
        stem: "What clue finally led Maya and Leo to the art room?",
        options: [
          { label: "A", text: "An unlocked classroom window" },
          { label: "B", text: "A stray orange cat holding a red cape" },
          { label: "C", text: "Three tiny blue buttons and a trail of white chalk dust" },
          { label: "D", text: "A note written by Ms. Ho on the bookshelf" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀線索句：Then Maya noticed something strange on the floor beside the teacher's desk: three tiny blue buttons and a trail of white chalk dust leading toward the art room!"
          ],
          conceptBasis: "敘事故事關鍵線索（clue）掃讀。",
          optionAnalysis: {
            A: "錯誤：所有窗戶都是從裡面鎖好的（all locked from the inside）。",
            B: "錯誤：橘貓只是坐在走廊外，沒有叼紅披風。",
            C: "正確：三顆藍色小鈕扣與通往美術教室的白色粉筆灰痕跡。",
            D: "錯誤：何老師並未在書架留紙條。"
          }
        }
      },
      {
        id: "jhe7-u6-r2",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "校園推理故事",
        passage: PASSAGES.u6P1,
        stem: "Why did Ms. Ho take Barnaby the evening before?",
        options: [
          { label: "A", text: "To hide it as a prank before the English quiz" },
          { label: "B", text: "To fix a loose button and make a red cape for the talent show" },
          { label: "C", text: "To give it to Leo as a birthday gift" },
          { label: "D", text: "To wash off the white chalk dust on its wings" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀末句揭曉真相：She had borrowed Barnaby the evening before to sew back a loose button and make him a cape for the upcoming talent show!"
          ],
          conceptBasis: "故事結局因果定位（目的不定詞 to sew back / make）。",
          optionAnalysis: {
            A: "錯誤：老師並非惡作劇。",
            B: "正確：縫回鬆掉的鈕扣，並為即將到來的才藝表演製作紅色紙披風。",
            C: "錯誤：並非送給 Leo 當生日禮物。",
            D: "錯誤：粉筆灰是老師帶走時留下的痕跡，非帶去清洗。"
          }
        }
      },
      {
        id: "jhe7-u6-r3",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "校園推理故事",
        passage: PASSAGES.u6P1,
        stem: "Put the following events in the correct chronological order (from earliest to latest):\n(1) Maya and Leo followed the chalk trail to the art room.\n(2) Ms. Ho borrowed Barnaby to repair a loose button.\n(3) Class 702 walked into the room and realized Barnaby was missing.\n(4) Maya checked the windows and interviewed Leo.",
        options: [
          { label: "A", text: "(2) → (3) → (4) → (1)" },
          { label: "B", text: "(3) → (2) → (4) → (1)" },
          { label: "C", text: "(2) → (4) → (3) → (1)" },
          { label: "D", text: "(3) → (4) → (1) → (2)" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "還原真實時間軸：最先發生的是「前一天傍晚（the evening before）」何老師借走貓頭鷹（2）。",
            "隔天週三早上全班發現不見（3）→ Maya 檢查窗戶並詢問 Leo（4）→ 循粉筆灰找到美術教室（1）。"
          ],
          conceptBasis: "會考高頻「事件時間軸排序題」（注意插敘／補述時間點 the evening before）。",
          optionAnalysis: {
            A: "正確：精準還原 (2) 前一晚借走 → (3) 隔早發現失蹤 → (4) 調查窗戶與目擊者 → (1) 循跡尋獲。",
            B: "錯誤：何老師是在週二傍晚就先借走了，早於週三早上發現失蹤。",
            C: "錯誤：Maya 先發現失蹤才會開始調查。",
            D: "錯誤：將 (2) 排在最後是誤把「敘述順序」當成「發生順序」。"
          }
        }
      },
      {
        id: "jhe7-u6-r4",
        difficulty: "basic",
        isExtended: false,
        questionType: "reading",
        sourceTag: "旅遊經驗閱讀",
        passage: PASSAGES.u6P2,
        stem: "How did the writer feel at the BEGINNING of the screen-free weekend?",
        options: [
          { label: "A", text: "Thrilled to leave the smartphone at home" },
          { label: "B", text: "Annoyed, because the writer usually checked messages and watched videos before bed" },
          { label: "C", text: "Afraid of walking through the pomelo orchard in the dark" },
          { label: "D", text: "Bored with playing Chinese chess with Grandpa" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀第二句：At first, I felt annoyed because I usually check messages and watch short videos before bed。"
          ],
          conceptBasis: "敘事文主角心情轉折起點（At first）定位。",
          optionAnalysis: {
            A: "錯誤：起初感到煩躁，並非興奮。",
            B: "正確：起初因為習慣睡前滑手機看訊息與短片而感到惱怒。",
            C: "錯誤：文中未提及怕黑不敢進果園。",
            D: "錯誤：週六下午下大雨時下象棋是愉快回憶，非感到無聊。"
          }
        }
      },
      {
        id: "jhe7-u6-r5",
        difficulty: "standard",
        isExtended: false,
        questionType: "reading",
        sourceTag: "旅遊經驗閱讀",
        passage: PASSAGES.u6P2,
        stem: "What did the family do on Saturday afternoon when it rained heavily?",
        options: [
          { label: "A", text: "They stepped onto the porch to watch shooting stars." },
          { label: "B", text: "They trimmed low branches and sorted ripe pomelos." },
          { label: "C", text: "They stayed indoors, played Chinese chess, and listened to Grandpa's childhood stories." },
          { label: "D", text: "They drove back to the city early to turn on their tablets." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "掃讀 Saturday afternoon：In the afternoon, it rained heavily, so we stayed indoors, played Chinese chess, and listened to Grandpa tell funny stories..."
          ],
          conceptBasis: "時間軸細節定位（Friday evening / Saturday morning / Saturday afternoon）。",
          optionAnalysis: {
            A: "錯誤：看流星是週五晚上（Friday evening）。",
            B: "錯誤：修剪樹枝與挑柚子是週六早上（Saturday morning）。",
            C: "正確：週六下午下大雨，全家待在室內下象棋並聽爺爺講童年趣事。",
            D: "錯誤：他們週日下午才拿回手機，並未提前返家。"
          }
        }
      },
      {
        id: "jhe7-u6-r6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "reading",
        sourceTag: "拔尖敘事推論",
        passage: PASSAGES.u6P2,
        stem: "[超綱延伸] What lesson did the writer learn by Sunday afternoon?",
        options: [
          { label: "A", text: "Smartphones are completely useless for junior high students." },
          { label: "B", text: "Real-world experiences with family and nature can be deeply rewarding even without screens." },
          { label: "C", text: "Grandpa still walks five kilometers to school every morning." },
          { label: "D", text: "Hualien is too rainy to grow ripe pomelos." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位末兩句心境昇華：I didn't even feel eager to turn mine on. That screen-free weekend reminded me how rich real-world moments can be。"
          ],
          conceptBasis: "[超綱延伸] 記敘文收束主旨推論與 used to 語意確認。",
          optionAnalysis: {
            A: "錯誤：文章未全盤否定手機功能，僅強調離線時光的珍貴。",
            B: "正確：精準對應「無螢幕週末讓我體會到真實世界與家人自然的時光如此豐富」。",
            C: "錯誤：used to walk 表示爺爺「過去曾」每天走五公里上學，現在已非如此。",
            D: "錯誤：果園有許多熟柚子（ripe pomelos），與事實相反。"
          }
        }
      }
    ]
  };
  /* ==================== 18 組確定性參數化文法產生器（每單元 3 組，v=0..19 嚴格互異、均勻 A/B/C/D） ==================== */
  const generators = [
    /* ---------- Unit 1 (jh7-1-u1) Gen 1~3 ---------- */
    {
      id: "jhe7-u1-gen1",
      templateId: "jhe7-u1-gen1",
      unitId: "jh7-1-u1",
      title: "Be 動詞（am / is / are）主詞單複數一致",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "My homeroom teacher ______ very patient with every student.", ans: "is", wrongs: ["am", "are", "be"], reason: "主詞 My homeroom teacher 為第三人稱單數，配 is。" },
          { stem: "Kevin and his twin brother ______ members of the school band.", ans: "are", wrongs: ["is", "am", "be"], reason: "主詞 Kevin and his twin brother 為兩人複數，配 are。" },
          { stem: "I ______ excited about our first science experiment today.", ans: "am", wrongs: ["is", "are", "be"], reason: "第一人稱單數主詞 I 固定搭配 am。" },
          { stem: "The latest news about the field trip ______ on the whiteboard.", ans: "is", wrongs: ["are", "am", "be"], reason: "news 雖以 s 結尾但為不可數名詞，配單數動詞 is。" },
          { stem: "Those wooden desks near the window ______ clean and sturdy.", ans: "are", wrongs: ["is", "am", "be"], reason: "主詞 Those wooden desks 為複數名詞，配 are。" },
          { stem: "My cousin's homework ______ not difficult at all tonight.", ans: "is", wrongs: ["are", "am", "be"], reason: "homework 為不可數名詞，一律配單數動詞 is。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」與本句主詞人稱或單複數不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化 Be 動詞檢核",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨識主詞人稱與可數／不可數單複數屬性。", t.reason],
            conceptBasis: "Be 動詞（am / is / are）與主詞一致性。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u1-gen2",
      templateId: "jhe7-u1-gen2",
      unitId: "jh7-1-u1",
      title: "人稱代名詞格位（主格／受格／所有格）與 its/it's",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "The stray puppy is hungry. Please give ______ a bowl of warm water.", ans: "it", wrongs: ["its", "it's", "they"], reason: "及物動詞 give 後面須接單數受格代名詞 it。" },
          { stem: "Look at that old library! ______ red brick wall is over eighty years old.", ans: "Its", wrongs: ["It's", "It", "Their"], reason: "修飾單數名詞 red brick wall 表「它的」，須用所有格 Its（無撇號）。" },
          { stem: "Ms. Chen is our English teacher. We all enjoy talking with ______ after class.", ans: "her", wrongs: ["she", "hers", "him"], reason: "介系詞 with 後面須接女性單數受格 her。" },
          { stem: "My parents are busy today, so ______ asked my aunt to pick me up.", ans: "they", wrongs: ["them", "their", "theirs"], reason: "動詞 asked 前缺主詞，複數主格為 they。" },
          { stem: "______ a breezy morning in Yilan, so let's ride bikes along the river.", ans: "It's", wrongs: ["Its", "It", "They're"], reason: "空格缺「主詞 It + Be 動詞 is」，縮寫為 It's。" },
          { stem: "David forgot his ruler, so Emma lent ______ hers during math class.", ans: "him", wrongs: ["he", "his", "them"], reason: "授與動詞 lent 後接男性間接受詞，用受格 him。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」的格位（主／受／所有格）或單複數不合此句位。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化代名詞格位",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["確認空格在動詞前（主格）、動詞／介系詞後（受格）或名詞前（所有格）。", t.reason],
            conceptBasis: "人稱代名詞三格位與 its / it's 辨析。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u1-gen3",
      templateId: "jhe7-u1-gen3",
      unitId: "jh7-1-u1",
      title: "[超綱延伸] 冠詞 a / an / the 與零冠詞進階判別",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "[超綱延伸] It takes ______ hour to reach the mountain village by bus.", ans: "an", wrongs: ["a", "the", "X (不填)"], reason: "hour 的 h 不發音，首音素為母音 [aʊ]，不定冠詞用 an。" },
          { stem: "[超綱延伸] My older sister studies at ______ university in Hsinchu.", ans: "a", wrongs: ["an", "the", "X (不填)"], reason: "university 首音素為子音 [j]，不定冠詞用 a。" },
          { stem: "[超綱延伸] After dinner, Kenji practices ______ violin for forty minutes.", ans: "the", wrongs: ["a", "an", "X (不填)"], reason: "彈奏樂器（play / practice + 樂器）固定加定冠詞 the。" },
          { stem: "[超綱延伸] Every Friday afternoon, our classmates play ______ basketball on the court.", ans: "X (不填)", wrongs: ["the", "a", "an"], reason: "球類運動（play basketball）採零冠詞，不加 the。" },
          { stem: "[超綱延伸] Uncle Ben broke his leg, so he is staying in ______ hospital for treatment.", ans: "X (不填)", wrongs: ["the", "a", "an"], reason: "以病人身分住院接受醫療功能（in hospital），採零冠詞。" },
          { stem: "[超綱延伸] This guidebook gives travelers ______ useful tip about night markets.", ans: "a", wrongs: ["an", "X (不填)", "the"], reason: "useful 首音素為子音 [j] 且 tip 為單數可數名詞，用 a。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符發音規則或零冠詞／樂器冠詞規範。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化冠詞進階",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢查首音素（非拼字字母），並判斷是否屬樂器、球類或機構功能零冠詞。", t.reason],
            conceptBasis: "[超綱延伸] a / an 發音判定、樂器加 the 與零冠詞規則。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (jh7-1-u2) Gen 1~3 ---------- */
    {
      id: "jhe7-u2-gen1",
      templateId: "jhe7-u2-gen1",
      unitId: "jh7-1-u2",
      title: "祈使句（原形動詞 / Don't / Be / Let's）",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "______ noisy in the science lab, everyone! Listen to Mr. Wu.", ans: "Don't be", wrongs: ["Not be", "Aren't", "Isn't"], reason: "形容詞 noisy 的否定祈使句結構為 Don't be + Adj。" },
          { stem: "It is raining heavily outside. Let's ______ to the park today.", ans: "not go", wrongs: ["don't go", "not going", "no go"], reason: "Let's 的否定形式固定為 Let's not + 原形動詞。" },
          { stem: "Amy, ______ your umbrella before you step out of the classroom.", ans: "take", wrongs: ["takes", "taking", "to take"], reason: "稱呼語 Amy 後有逗點，本句為祈使句，須用原形動詞 take。" },
          { stem: "Please ______ careful when you cross the busy intersection.", ans: "be", wrongs: ["are", "is", "being"], reason: "形容詞 careful 前須補上原形 Be 動詞 be 構成祈使句。" },
          { stem: "______ your phone off before the movie begins, please.", ans: "Turn", wrongs: ["Turns", "Turning", "To turn"], reason: "肯定祈使句直接以原形動詞 Turn 開頭。" },
          { stem: "Let's ______ a short break and drink some cold water.", ans: "take", wrongs: ["taking", "to take", "takes"], reason: "Let's 後面一律接原形動詞 take。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反祈使句或 Let's 須接原形動詞之規範。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化祈使句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["判斷是否為祈使句（稱呼語逗點、Please 或 Let's），確認須用原形動詞或 Don't be / Let's not。", t.reason],
            conceptBasis: "祈使句與 Let's 建議句結構。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u2-gen2",
      templateId: "jhe7-u2-gen2",
      unitId: "jh7-1-u2",
      title: "時間與地點介系詞（in / on / at）金字塔選填",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "Our school's autumn concert begins ______ 6:30 p.m. this Friday.", ans: "at", wrongs: ["on", "in", "to"], reason: "精確時刻（6:30 p.m.）一律使用介系詞 at。" },
          { stem: "The robotics workshop takes place ______ Saturday morning.", ans: "on", wrongs: ["in", "at", "by"], reason: "「特定某天的早／午／晚（Saturday morning）」須用介系詞 on。" },
          { stem: "Many cherry trees bloom beautifully ______ March in Alishan.", ans: "in", wrongs: ["on", "at", "for"], reason: "月份（March）屬於大範圍時間，使用介系詞 in。" },
          { stem: "The new comic bookstore is located ______ the third floor of the mall.", ans: "on", wrongs: ["in", "at", "under"], reason: "樓層（the third floor）視為平面，使用介系詞 on。" },
          { stem: "Please meet our tour guide ______ 15 Park Road before nine o'clock.", ans: "at", wrongs: ["on", "in", "between"], reason: "附有明確門牌號碼的完整地址（15 Park Road）視為座標點，用 at。" },
          { stem: "The quiet library sits right ______ the post office and the bakery.", ans: "between", wrongs: ["in", "on", "at"], reason: "「在 A 與 B 兩者之間」固定使用 between A and B。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」與本題時間尺度或空間維度不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化介系詞金字塔",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["套用 in（大範圍/內部）、on（特定日/平面）、at（精確點/門牌）金字塔法則。", t.reason],
            conceptBasis: "時間與空間介系詞 in / on / at 與方位片語。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u2-gen3",
      templateId: "jhe7-u2-gen3",
      unitId: "jh7-1-u2",
      title: "[超綱延伸] There be 存在句與「祈使句 + and / or」條件構式",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "[超綱延伸] Bring a warm jacket to the mountain camp, ______ you will catch a cold.", ans: "or", wrongs: ["and", "so", "but"], reason: "「祈使句, or + S + will...」表「快……，否則就會……」。" },
          { stem: "[超綱延伸] Practice ten new words every evening, ______ your reading speed will improve.", ans: "and", wrongs: ["or", "but", "because"], reason: "「祈使句, and + S + will...」表「只要……，那麼就會……」。" },
          { stem: "[超綱延伸] There ______ a big science fair in our school gym next Friday.", ans: "will be", wrongs: ["will have", "is having", "are"], reason: "未來存在句固定用 There will be（絕不可用 There will have）。" },
          { stem: "[超綱延伸] Years ago, there ______ a quiet lotus pond right behind this building.", ans: "used to be", wrongs: ["used to have", "use to be", "was having"], reason: "表「過去曾有（現在已無）」用 There used to be。" },
          { stem: "[超綱延伸] There ______ some cold milk and two apples in the lunchbox.", ans: "is", wrongs: ["are", "has", "have"], reason: "There be 採就近原則，緊鄰的不可數名詞 some cold milk 配單數 is。" },
          { stem: "[超綱延伸] Leave five minutes early, ______ you will not miss the school bus.", ans: "and", wrongs: ["or", "until", "if"], reason: "正面條件結果（早五分鐘出門就不會錯過校車）用 and 連接。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符 There be 存在句或祈使句條件構式語意。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階存在與條件句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨識祈使句後為正向結果（and）或負向警告（or），以及 There 永不配 have 之鐵律。", t.reason],
            conceptBasis: "[超綱延伸] 祈使句 + and/or 與 There will/used to be 複合存在句。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (jh7-1-u3) Gen 1~3 ---------- */
    {
      id: "jhe7-u3-gen1",
      templateId: "jhe7-u3-gen1",
      unitId: "jh7-1-u3",
      title: "現在進行式（be + V-ing）與四大拼字變化",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "Look! The two puppies ______ happily across the green grass.", ans: "are running", wrongs: ["is running", "are runing", "running"], reason: "Look! 提示此刻進行；複數主詞配 are，短母音 run 須重複字尾為 running。" },
          { stem: "Be quiet! Grandma ______ a short nap in the living room.", ans: "is taking", wrongs: ["is takeing", "are taking", "taking"], reason: "Grandma 為單數配 is，字尾不發音 e（take）須去 e 加 ing。" },
          { stem: "Right now, our cat Mochi ______ comfortably on the warm sofa.", ans: "is lying", wrongs: ["is lieing", "are lying", "lying"], reason: "字尾 ie（lie）須改 y 加 ing 為 lying，且不可漏掉 Be 動詞 is。" },
          { stem: "At the moment, Leo and I ______ for our Friday English quiz.", ans: "are studying", wrongs: ["are studing", "is studying", "study"], reason: "study 字尾 y 不去 y 直接加 ing，複數主詞 Leo and I 配 are。" },
          { stem: "Listen! The students in Room 201 ______ to an English story.", ans: "are listening", wrongs: ["are listenning", "is listening", "listening"], reason: "listen 重音在第一音節，不重複 n，直接加 ing 為 listening。" },
          { stem: "Wait a second—Mom ______ vegetable soup in the kitchen right now.", ans: "is making", wrongs: ["is makeing", "makes", "making"], reason: "right now 提示進行式，make 去 e 加 ing 為 making。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」漏掉 Be 動詞、單複數錯誤或 V-ing 拼寫有誤。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化現在進行式",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["確認進行式提示詞與主詞單複數，並檢查 V-ing 四大拼寫規則。", t.reason],
            conceptBasis: "現在進行式（am / is / are + V-ing）與現在分詞拼寫。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u3-gen2",
      templateId: "jhe7-u3-gen2",
      unitId: "jh7-1-u3",
      title: "Wh- 疑問詞與英文時刻（past / to / quarter / half）",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "A: ______ is the science club meeting?\nB: It is on Thursday afternoon.", ans: "What day", wrongs: ["What time", "Where", "Who"], reason: "答句為星期四（on Thursday），問星期幾用 What day。" },
          { stem: "The train leaves at 8:45 a.m., which is also called ______.", ans: "a quarter to nine", wrongs: ["a quarter past nine", "a quarter to eight", "half past eight"], reason: "8:45 即差 15 分鐘九點，英文為 a quarter to nine。" },
          { stem: "A: ______ are the seventh graders practicing in the gym?\nB: They are practicing a relay race.", ans: "What", wrongs: ["Who", "Where", "What time"], reason: "答句說明正在練習的「項目／動作」，疑問詞選 What。" },
          { stem: "Our lunch break begins at 12:15 p.m., or ______.", ans: "a quarter past twelve", wrongs: ["a quarter to twelve", "half past twelve", "a quarter to one"], reason: "12:15 即十二點過 15 分，英文為 a quarter past twelve。" },
          { stem: "A: ______ is waving at us from the school gate?\nB: That is Coach Lin!", ans: "Who", wrongs: ["What", "Where", "How"], reason: "答句為人（Coach Lin），詢問動作主詞用 Who。" },
          { stem: "The music class ends at 3:30 p.m., which is ______.", ans: "half past three", wrongs: ["half to three", "a quarter past three", "half past four"], reason: "3:30 英文逆讀固定為 half past three。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」與答句資訊類別或鐘面時刻換算不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化 Wh- 與時刻換算",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["對應答句核心資訊（人/事/地/星期）或套用 past（≤30分）/ to（>30分）換算。", t.reason],
            conceptBasis: "Wh- 疑問詞辨析與英文時刻逆讀法。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u3-gen3",
      templateId: "jhe7-u3-gen3",
      unitId: "jh7-1-u3",
      title: "[超綱延伸] 狀態動詞禁用進行式 vs. 進行式表近未來",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "[超綱延伸] After Ms. Wu's clear diagram, I finally ______ this math rule now.", ans: "understand", wrongs: ["am understanding", "understands", "understanding"], reason: "understand 為認知狀態動詞，即使有 now 仍用現在簡單式。" },
          { stem: "[超綱延伸] My uncle ______ a tiny coffee shop near Tainan Station right now.", ans: "owns", wrongs: ["is owning", "own", "owning"], reason: "own（擁有）為狀態動詞，不可用進行式，三單配 owns。" },
          { stem: "[超綱延伸] Look at the dining table—the whole family ______ a hot pot dinner together!", ans: "is having", wrongs: ["has", "have", "are have"], reason: "have 表「用餐」時為動作動詞，配合 Look 可用現在進行式 is having。" },
          { stem: "[超綱延伸] Pack your bag tonight! Our class ______ for the eco-camp at 7:30 tomorrow morning.", ans: "is leaving", wrongs: ["leave", "leaves now", "leaving"], reason: "往來動詞 leave 搭配 tomorrow 表既定近未來行程，可用 is leaving。" },
          { stem: "[超綱延伸] Grace ______ the answer to question five now, so she is raising her hand.", ans: "knows", wrongs: ["is knowing", "know", "knowing"], reason: "know 為狀態動詞，禁用進行式，三單主詞 Grace 配 knows。" },
          { stem: "[超綱延伸] That red bicycle in the yard ______ to our neighbor, Mr. Lin.", ans: "belongs", wrongs: ["is belonging", "belong", "belonging"], reason: "belong（屬於）為狀態動詞，不可用進行式，三單配 belongs。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」誤將狀態動詞套用進行式或主詞單複數不合。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化狀態動詞辨析",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["判斷動詞屬狀態動詞（know / own / understand / belong）或動作／近未來往來動詞。", t.reason],
            conceptBasis: "[超綱延伸] 狀態動詞時態限制與進行式近未來用法。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (jh7-2-u1) Gen 1~3 ---------- */
    {
      id: "jhe7-u4-gen1",
      templateId: "jhe7-u4-gen1",
      unitId: "jh7-2-u1",
      title: "現在簡單式三單變化與助動詞 do / does 還原",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "Every morning, my sister ______ English vocabulary for fifteen minutes.", ans: "studies", wrongs: ["study", "studys", "is study"], reason: "主詞 my sister 為三單，子音+y（study）須去 y 加 ies 為 studies。" },
          { stem: "Does your cousin ______ a bicycle to school on weekdays?", ans: "ride", wrongs: ["rides", "riding", "to ride"], reason: "助動詞 Does 後方一般動詞一律還原為原形 ride。" },
          { stem: "Kevin's father ______ two cups of black tea after lunch every day.", ans: "has", wrongs: ["have", "haves", "is have"], reason: "三單主詞搭配 have 的不規則變化為 has。" },
          { stem: "My little brother doesn't ______ horror movies at night.", ans: "watch", wrongs: ["watches", "watching", "watched"], reason: "助動詞 doesn't 後方動詞必須還原為原形 watch。" },
          { stem: "After dinner, Grandpa always ______ the dishes with Grandma.", ans: "washes", wrongs: ["wash", "washs", "washing"], reason: "字尾 sh 的動詞在三單肯定句須加 es → washes。" },
          { stem: "A: Do Mia and Leo play badminton on Sundays?\nB: Yes, they ______.", ans: "do", wrongs: ["does", "are", "can"], reason: "Do 開頭的疑問句，複數肯定簡答須以 do 呼應。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」三單變化錯誤、未還原原形或助動詞不對應。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化三單與助動詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["確認是否為三單肯定句，或前方已有助動詞 do / does / doesn't 須還原原形。", t.reason],
            conceptBasis: "現在簡單式三單變化規則與助動詞還原鐵律。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u4-gen2",
      templateId: "jhe7-u4-gen2",
      unitId: "jh7-2-u1",
      title: "情態助動詞 can 與 Be / do 疑問句混用鑑別",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "My classmate Yuna is talented—she ______ speak both Japanese and English.", ans: "can", wrongs: ["cans", "is can", "can to"], reason: "情態助動詞 can 無人稱變化，後面直接接原形 speak。" },
          { stem: "______ your brother good at fixing broken computers?", ans: "Is", wrongs: ["Does", "Do", "Can"], reason: "句中核心為形容詞片語 good at（無一般動詞原形），單數主詞配 Is。" },
          { stem: "______ you lend me your colored pencils for art class?", ans: "Can", wrongs: ["Are", "Does", "Is"], reason: "詢問請求並接原形動詞 lend，選情態助動詞 Can。" },
          { stem: "A: Does Owen like spicy curry?\nB: No, he ______. He prefers mild soup.", ans: "doesn't", wrongs: ["isn't", "don't", "can't"], reason: "Does 問句的第三人稱單數否定簡答為 doesn't。" },
          { stem: "Wait—______ your parents work near Taipei Main Station?", ans: "Do", wrongs: ["Are", "Does", "Is"], reason: "句中有一般動詞原形 work 且主詞 your parents 為複數，選 Do。" },
          { stem: "Little Ben is only four, so he ______ ride a two-wheel bicycle yet.", ans: "cannot", wrongs: ["doesn't can", "can't to", "isn't can"], reason: "can 的否定全寫為 cannot（或 can't），絕不與 doesn't / isn't 並用。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」混用了 Be 動詞與助動詞，或違反 can 後接原形規則。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化 can 與助字辨析",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢查句中有無一般動詞原形或形容詞，並遵守 can 不加 s、不接 to、不混 do/be。", t.reason],
            conceptBasis: "情態助動詞 can 與 Be / do / does 疑問句辨析。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u4-gen3",
      templateId: "jhe7-u4-gen3",
      unitId: "jh7-2-u1",
      title: "[超綱延伸] 條件／時間副詞子句「主將從現」與時刻表現在式",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "[超綱延伸] If it ______ tomorrow afternoon, our class will hold the picnic indoors.", ans: "rains", wrongs: ["will rain", "rain", "is rain"], reason: "表未來條件的 if 子句須「以現在簡單式代未來式」，且 it 為三單配 rains。" },
          { stem: "[超綱延伸] Please call me as soon as your train ______ at Taichung Station tonight.", ans: "arrives", wrongs: ["will arrive", "arrive", "arriving"], reason: "時間副詞子句（as soon as）指涉未來時，須改用現在簡單式 arrives。" },
          { stem: "[超綱延伸] According to the timetable, the morning ferry to Cijin ______ at 8:15 tomorrow.", ans: "leaves", wrongs: ["leave", "is leave", "left"], reason: "公開固定時刻表（渡輪／火車）即使配 tomorrow 仍慣用現在簡單式 leaves。" },
          { stem: "[超綱延伸] When Kevin ______ his homework later, he will help Dad wash the car.", ans: "finishes", wrongs: ["will finish", "finish", "finished"], reason: "when 引導的未來時間子句適用「主將從現」，三單配 finishes。" },
          { stem: "[超綱延伸] In this adventure novel, a young baker ______ a map inside an old oven.", ans: "discovers", wrongs: ["discover", "will discover", "discovering"], reason: "書評與劇情簡介採「歷史現在式」，三單主詞配 discovers。" },
          { stem: "[超綱延伸] We will start the group discussion if every member ______ on time.", ans: "comes", wrongs: ["will come", "come", "coming"], reason: "if 條件副詞子句不可用 will，且 every member 視為三單配 comes。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反「主將從現」鐵律、歷史現在式或三單一致性。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化主將從現進階",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨識 if / when / as soon as 副詞子句、公開時刻表或書評歷史現在式，並檢查三單 -s。", t.reason],
            conceptBasis: "[超綱延伸] 條件／時間副詞子句以現在簡單式代未來式與歷史現在式。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (jh7-2-u2) Gen 1~3 ---------- */
    {
      id: "jhe7-u5-gen1",
      templateId: "jhe7-u5-gen1",
      unitId: "jh7-2-u2",
      title: "頻率副詞句中位置、簡答特例與 How often",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "A: Are you always on time for morning assembly?\nB: Yes, I ______.", ans: "always am", wrongs: ["am always", "always do", "do always"], reason: "簡答句中頻率副詞須移至 Be 動詞之前，故選 always am。" },
          { stem: "My grandfather ______ sweet soda because he prefers hot oolong tea.", ans: "never drinks", wrongs: ["drinks never", "doesn't never drink", "never drink"], reason: "頻率副詞置於一般動詞前，never 本身含否定義，三單配 never drinks。" },
          { stem: "A: ______ does your sister go to the public library?\nB: Twice a week.", ans: "How often", wrongs: ["How many", "How much", "What time"], reason: "答句 Twice a week 表頻率，疑問詞選 How often。" },
          { stem: "Coach Lin ______ polite and encouraging to every player on the team.", ans: "is always", wrongs: ["always is", "always be", "does always"], reason: "直述句中頻率副詞置於 Be 動詞之後，故選 is always。" },
          { stem: "We ______ to the night market on rainy days.", ans: "seldom go", wrongs: ["go seldom", "don't seldom go", "are seldom go"], reason: "seldom 置於一般動詞 go 之前，且不可與 don't 雙重否定。" },
          { stem: "A: Does Ben usually walk his dog after dinner?\nB: Yes, he ______.", ans: "usually does", wrongs: ["does usually", "usually is", "is usually"], reason: "Does 問句簡答須以 does 呼應，且簡答句頻率副詞放助動詞前。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」頻率副詞位置錯誤、雙重否定或助字不對應。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化頻率副詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["牢記「直述句：Be助後、一般前；簡答句：一律放 Be／助之前」，且 seldom/never 不與 not 並用。", t.reason],
            conceptBasis: "頻率副詞句中位置、簡答特例與 How often 問答。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u5-gen2",
      templateId: "jhe7-u5-gen2",
      unitId: "jh7-2-u2",
      title: "How many / How much 與容器量詞單複數",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "A: ______ bottles of green tea did you buy for the picnic?\nB: Four bottles.", ans: "How many", wrongs: ["How much", "How often", "How long"], reason: "空格後緊接可數複數量詞 bottles，故選 How many。" },
          { stem: "A: ______ orange juice is left in the glass pitcher?\nB: Just a little.", ans: "How much", wrongs: ["How many", "How often", "How old"], reason: "空格後緊接不可數名詞 orange juice（無容器量詞），選 How much。" },
          { stem: "Please put two ______ of whole-wheat bread into the shopping basket.", ans: "loaves", wrongs: ["loaf", "breads", "loafes"], reason: "loaf（一條麵包）字尾 f 改複數為 loaves，不可數名詞 bread 不加 s。" },
          { stem: "A: ______ are those canvas sneakers in the shop window?\nB: They are NT$1,200.", ans: "How much", wrongs: ["How many", "What color", "How often"], reason: "詢問商品價格一律用 How much（複數物品配 are）。" },
          { stem: "There ______ three glasses of iced lemon tea on the wooden tray.", ans: "are", wrongs: ["is", "has", "have"], reason: "量詞 three glasses 為複數，There be 動詞須依量詞改用 are。" },
          { stem: "We don't have ______ butter left, so let's buy a small box at the market.", ans: "much", wrongs: ["many", "a few", "several"], reason: "butter 為不可數名詞，須配不可數數量詞 much。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」與名詞可數性、量詞複數或問價句型不符。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化數量與量詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢查空格後是複數可數名詞／容器量詞（How many / are）或不可數名詞／價格（How much）。", t.reason],
            conceptBasis: "How many / How much 與不可數名詞容器量詞法則。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u5-gen3",
      templateId: "jhe7-u5-gen3",
      unitId: "jh7-2-u2",
      title: "[超綱延伸] 否定頻率副詞句首倒裝與雙性名詞",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "[超綱延伸] Seldom ______ my grandfather miss his 6:00 a.m. walk in the park.", ans: "does", wrongs: ["is", "do", "was"], reason: "否定頻率副詞 Seldom 置於句首須部分倒裝，三單主詞配助動詞 does。" },
          { stem: "[超綱延伸] Never ______ I late for an important science presentation.", ans: "am", wrongs: ["do", "is", "are"], reason: "句中為形容詞 late（Be 動詞句），Never 置首倒裝將 am 移至 I 之前。" },
          { stem: "[超綱延伸] Could you move your backpack so there is enough ______ for my notebook?", ans: "room", wrongs: ["rooms", "a room", "many rooms"], reason: "room 表「空間」時為不可數名詞，不加 a 亦不加 s。" },
          { stem: "[超綱延伸] Volunteering at the animal shelter last summer was ______ unforgettable experience.", ans: "an", wrongs: ["much", "a", "many"], reason: "experience 表「一次具體經歷」時為可數名詞，unforgettable 為母音開頭配 an。" },
          { stem: "[超綱延伸] Rarely ______ our coach allow players to skip warm-up stretches.", ans: "does", wrongs: ["do", "is", "are"], reason: "Rarely 置首觸發部分倒裝，三單主詞 our coach 搭配助動詞 does + 原形 allow。" },
          { stem: "[超綱延伸] Never ______ we forget the kindness of the neighbors who helped us.", ans: "will", wrongs: ["are", "does", "were"], reason: "Never 置首倒裝，未來助動詞 will 移至主詞 we 前接原形 forget。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符否定副詞倒裝助字或雙性名詞可數／不可數用法。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化倒裝與雙性名詞",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["辨識句首 Never / Seldom / Rarely 觸發之部分倒裝，或判斷 room / experience 之語意可數性。", t.reason],
            conceptBasis: "[超綱延伸] 否定頻率副詞部分倒裝與雙性名詞語意轉換。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (jh7-2-u3) Gen 1~3 ---------- */
    {
      id: "jhe7-u6-gen1",
      templateId: "jhe7-u6-gen1",
      unitId: "jh7-2-u3",
      title: "過去式 Be 動詞（was / were）與規則動詞 -ed",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "There ______ many tourists at Lukang Old Street last Sunday.", ans: "were", wrongs: ["was", "are", "did"], reason: "last Sunday 提示過去式，複數主詞 many tourists 配 were。" },
          { stem: "My classmates ______ hard for the history exam two days ago.", ans: "studied", wrongs: ["studyed", "studies", "study"], reason: "two days ago 提示過去式，study（子音+y）去 y 加 ied 為 studied。" },
          { stem: "The bus ______ suddenly when a puppy ran across the street.", ans: "stopped", wrongs: ["stoped", "stops", "stopping"], reason: "單音節短母音＋單子音 stop 改過去式須重複字尾為 stopped。" },
          { stem: "______ your cousin at the night market with you last night?", ans: "Was", wrongs: ["Were", "Did", "Is"], reason: "last night 為過去式，地點片語句無一般動詞，單數主詞配 Was。" },
          { stem: "We ______ our grandparents in Chiayi during the winter vacation.", ans: "visited", wrongs: ["visitted", "visit", "visiting"], reason: "visit 重音在第一音節，不重複 t，過去式直接加 ed 為 visited。" },
          { stem: "I ______ very sleepy yesterday morning because I went to bed late.", ans: "was", wrongs: ["were", "am", "did"], reason: "yesterday morning 提示過去式，第一人稱單數 I 配 was。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」時態錯誤、單複數不符或規則 -ed 拼寫有誤。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化過去式基礎",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["抓出過去時間信號（yesterday / last / ago），選擇 was/were 或正確 -ed 拼法。", t.reason],
            conceptBasis: "過去式 Be 動詞與規則動詞 -ed 四大拼寫規則。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u6-gen2",
      templateId: "jhe7-u6-gen2",
      unitId: "jh7-2-u3",
      title: "高頻不規則動詞過去式與助動詞 did 還原",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "Did you ______ the shooting stars in the sky last Friday night?", ans: "see", wrongs: ["saw", "seen", "seeing"], reason: "助動詞 Did 後方一般動詞必須還原為原形 see。" },
          { stem: "Yesterday afternoon, Dad ______ a basket of sweet mangoes from the market.", ans: "bought", wrongs: ["buyed", "brought", "buys"], reason: "buy（買）的不規則過去式為 bought（無 r）。" },
          { stem: "Hannah didn't ______ her raincoat, so she got wet on her way home.", ans: "bring", wrongs: ["brought", "brings", "bringing"], reason: "否定助動詞 didn't 後方必須接原形動詞 bring。" },
          { stem: "Last weekend, our family ______ the morning train to Hualien.", ans: "took", wrongs: ["taked", "take", "taken"], reason: "take（搭乘）的不規則過去式為 took。" },
          { stem: "Be careful! Leo ______ off his bicycle yesterday and hurt his knee.", ans: "fell", wrongs: ["felt", "falled", "falls"], reason: "fall（跌落）的過去式為 fell；felt 是 feel（覺得）的過去式。" },
          { stem: "She ______ an entire mystery novel in one quiet afternoon last week.", ans: "read", wrongs: ["readed", "reads", "reading"], reason: "read 為 A-A 同形不規則動詞，過去式拼法不變為 read（發音 [rɛd]）。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不規則動詞形誤拼、混淆語意或未於 did 後還原。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化不規則與 did 還原",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["檢查句中有無 did / didn't（有則必還原原形），若為肯定句則套用正確不規則過去式。", t.reason],
            conceptBasis: "高頻不規則動詞過去式與 did / didn't 還原鐵律。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhe7-u6-gen3",
      templateId: "jhe7-u6-gen3",
      unitId: "jh7-2-u3",
      title: "[超綱延伸] 過去進行式（while / when）與 used to / be used to 辨析",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        const items = [
          { stem: "[超綱延伸] While Grandma ______ oolong tea on the porch, a sudden rainstorm started.", ans: "was brewing", wrongs: ["brewed", "is brewing", "brews"], reason: "while 引導過去持續進行的背景動作，單數主詞配過去進行式 was brewing。" },
          { stem: "[超綱延伸] Five years ago, my uncle ______ live in a quiet village in Nantou.", ans: "used to", wrongs: ["is used to", "use to", "was used to"], reason: "「過去曾經（現在已無）」+ 原形動詞 live，須用 used to。" },
          { stem: "[超綱延伸] After living in Taipei for three years, Mia is used to ______ the MRT to school.", ans: "taking", wrongs: ["take", "took", "to take"], reason: "be used to（現在習慣於）中的 to 為介系詞，後面須接動名詞 taking。" },
          { stem: "[超綱延伸] We were playing chess indoors when the lights suddenly ______ out.", ans: "went", wrongs: ["were going", "go", "going"], reason: "過去進行式背景中突然發生的短暫事件，須用過去簡單式 went。" },
          { stem: "[超綱延伸] Did your father ______ walk five kilometers to junior high school?", ans: "use to", wrongs: ["used to", "using to", "be used to"], reason: "疑問句前方已有過去助動詞 Did，used to 須還原為 use to。" },
          { stem: "[超綱延伸] While I was folding paper boats, my little brother ______ a comic book.", ans: "was reading", wrongs: ["reads", "is reading", "readed"], reason: "兩個動作在過去同一時間點同時持續進行，兩邊皆採過去進行式 was reading。" }
        ];
        const t = items[Math.abs(v) % items.length];
        const wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」混淆過去背景／突發時態，或混淆 used to 與 be used to。" };
        });
        const built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化敘事雙時態與 used to",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: ["區分持續背景（was/were + V-ing）與突發事件（V-ed），並檢查 used 前有無 Be 動詞決定原形或 V-ing。", t.reason],
            conceptBasis: "[超綱延伸] 過去進行式敘事切換與 used to / be used to 辨析。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  window.JH_ENGLISH_EXTRA_G7 = {
    gradeId: "jh7",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
