/* 台灣國中英文九年級（九上＋九下）5 倍高密度原創閱讀測驗題組與確定性參數化文法產生器 */
(function () {
  var LABELS = ["A", "B", "C", "D"];

  /**
   * 確定性選項組裝與洗牌：確保 v = 0..19 答案均勻分布 A/B/C/D 且四選項嚴格互異
   */
  function buildOptions(correctObj, wrongObjs, variantIndex) {
    var ansPos = variantIndex % 4;
    var shift = Math.floor(variantIndex / 4) % 3;
    var rotatedWrongs = [
      wrongObjs[shift % 3],
      wrongObjs[(shift + 1) % 3],
      wrongObjs[(shift + 2) % 3]
    ];
    var items = [];
    var wIdx = 0;
    for (var i = 0; i < 4; i++) {
      if (i === ansPos) {
        items.push({ label: LABELS[i], text: String(correctObj.text), analysis: String(correctObj.analysis) });
      } else {
        var w = rotatedWrongs[wIdx++];
        items.push({ label: LABELS[i], text: String(w.text), analysis: String(w.analysis) });
      }
    }
    var options = items.map(function (it) {
      return { label: it.label, text: it.text };
    });
    var optionAnalysis = {};
    items.forEach(function (it) {
      optionAnalysis[it.label] = it.analysis;
    });
    return {
      options: options,
      answer: LABELS[ansPos],
      optionAnalysis: optionAnalysis
    };
  }

  /* ==================== 12 篇 100% 原創國中九年級會考級英文閱讀文本（每單元 2 篇，每篇出 3 題） ==================== */
  var PASSAGES = {
    u1P1: {
      title: "The Rooftop Garden That Changed Our School Lunch",
      meta: "Original Reading | ~220 words",
      blocks: [
        {
          label: "Reading",
          body: "Three years ago, the flat concrete roof above our school cafeteria was nothing more than an empty gray space where pigeons gathered. Everything changed when Ms. Lin, our biology teacher, invited ninth-grade volunteers to turn it into an edible garden. Since October 2023, over eighty students have taken turns watering spinach, cherry tomatoes, and sweet basil before homeroom class. At first, several classmates doubted whether vegetables could survive strong coastal winds and scorching summer sun. However, the club built low wooden windbreaks and installed a rainwater barrel that collects storms off the stairs. Over the past six semesters, the garden has produced more than four hundred kilograms of fresh greens—all served directly in the school kitchen! Even better, students who had never touched soil before have learned how compost turns fruit peels into rich earth. Last month, a group of teachers from Kaohsiung visited our rooftop to see how we run the schedule. 'We have been to five different eco-schools this year,' one visitor remarked, 'but this is the first garden that students truly manage by themselves.'"
        }
      ]
    },
    u1P2: {
      title: "Dual Texts: Should Teenagers Keep a Paper Diary or a Digital Journal?",
      meta: "Original Dual Texts | ~235 words",
      blocks: [
        {
          label: "Text A (Hannah, 9th Grader)",
          body: "I have kept a handwritten notebook by my bed since seventh grade, and I have already filled four thick volumes. Writing with a real pen slows my racing thoughts down after a long day of cram school. Whenever I open my old diaries, I can even spot coffee stains or hasty handwriting that remind me exactly how I felt during midterms. Best of all, a paper notebook never flashes pop-up messages to distract me."
        },
        {
          label: "Text B (Derek, Tech Club Leader)",
          body: "While paper diaries feel nostalgic, I have used a password-protected journal app for almost two years and would never switch back. First, I can attach photos from class trips and search past entries by keyword in two seconds—something impossible with stacks of paper notebooks. Second, I have never worried about my little brother accidentally reading my private thoughts, because my entries stay locked and backed up safely in the cloud."
        }
      ]
    },
    u2P1: {
      title: "How Old Fishing Nets Are Turned Into Skateboards",
      meta: "Original Science Reading | ~225 words",
      blocks: [
        {
          label: "Reading",
          body: "Every year, thousands of tons of torn nylon fishing nets are left behind in the ocean. Known as 'ghost nets,' these drifting traps are dangerous because sea turtles and dolphins can easily get tangled in them. In 2013, three young engineers who loved surfing along the coast of Chile were shocked by the piles of plastic nets washed onto local beaches. Instead of simply complaining, they launched a recycling project that pays local fishermen for every kilogram of worn-out net they bring back to the harbor. Once collected, the salty nets are washed, shredded into tiny strips, and melted into smooth plastic pellets. Those pellets are then injected into steel molds to create sturdy, colorful skateboard decks! Because the recycled plastic is extremely tough, the boards can handle rough street tricks without cracking. Today, the project has expanded to coastal towns across South America, and hundreds of tons of ocean waste have been removed from marine habitats. Consumers around the world are excited about owning gear that not only rides smoothly but also protects sea life."
        }
      ]
    },
    u2P2: {
      title: "The Secret Behind Noise-Canceling Headphones",
      meta: "Original Tech Reading | ~220 words",
      blocks: [
        {
          label: "Reading",
          body: "Anyone who has ever tried to study on a rattling train knows how tiring constant engine roar can be. Fortunately, modern noise-canceling headphones are designed to turn loud cabins into peaceful reading corners. Many students assume these headphones simply block sound with thick foam cushions, yet the real magic is far more clever. Tiny microphones are built into the outside of each earcup to listen to surrounding noises—such as airplane engines or air-conditioner hum. Inside the headphone chip, a sound wave with the exact opposite shape is created in a split second and played through the speaker. When the outside noise wave and the opposite wave meet inside your ear, they cancel each other out! This process, called 'active noise cancellation,' works best on steady, low-pitched sounds. Sudden voices or barking dogs are harder to erase completely because their wave patterns change too quickly. Still, engineers are continuously amazed by how an invisible physics trick discovered in the 1930s is now worn by millions of commuters every day."
        }
      ]
    },
    u3P1: {
      title: "Why Do We Forget What We Walked Into a Room For?",
      meta: "Original Psychology Reading | ~225 words",
      blocks: [
        {
          label: "Reading",
          body: "Have you ever walked briskly into the kitchen, stopped in front of the refrigerator, and wondered why you went there in the first place? Psychologists have a playful name for this universal puzzle: the 'Doorway Effect.' Researchers at the University of Notre Dame wanted to test whether simply walking through a doorway makes people forget recent goals. In their study, volunteers carried virtual objects from one table to another inside a computer simulation. Some walked across a single large room, while others walked the exact same distance through a doorway into a second room. Surprisingly, participants who crossed a doorway forgot what object they were carrying far more often! Scientists explain that our brains organize daily life into separate 'event chapters.' Whenever we pass through a door, the mind files away the old room's details to make space for whatever new information awaits in the next space. So if you forget what you wanted after stepping into your bedroom, do not worry that your memory is failing—just walk back to the hallway where the thought began, and it will often pop right back!"
        }
      ]
    },
    u3P2: {
      title: "Dual Texts: Should Cities Offer Free Public Wi-Fi Everywhere?",
      meta: "Original Dual Texts | ~235 words",
      blocks: [
        {
          label: "Text A (City Digital Officer)",
          body: "Many citizens ask whether spending public taxes on free citywide Wi-Fi is still necessary when most people own mobile data plans. Our answer is an enthusiastic yes. Free hotspots in parks, bus shelters, and plazas help low-income students look up homework resources and allow foreign tourists to check subway maps without buying costly SIM cards. Whenever emergencies such as typhoons knock out certain phone towers, city hotspots also serve as a vital backup."
        },
        {
          label: "Text B (Cybersecurity Educator)",
          body: "Providing free internet sounds generous, yet few residents realize how risky open public networks can be. Because anyone nearby can connect to the same unsecured signal, hackers can sometimes steal passwords or banking details from careless users. Rather than building thousands of slow street hotspots that cost millions to maintain, cities should focus on strengthening fast, protected Wi-Fi inside public libraries, schools, and community centers—and teach teens how to browse safely."
        }
      ]
    },
    u4P1: {
      title: "The Bookstore Cat Who Helped Save a Neighborhood Shop",
      meta: "Original Story Reading | ~225 words",
      blocks: [
        {
          label: "Reading",
          body: "On a narrow brick lane in Tainan sits a cozy second-hand bookstore whose wooden sign has faded from decades of sunshine. Five years ago, online shopping nearly forced the owner, Mr. Tsai, to close the doors forever. One rainy evening, however, a thin orange tabby cat with a crooked tail wandered inside to escape the storm. Mr. Tsai, who had always been soft-hearted, dried the cat with a towel and gave it a warm corner beside the history shelves. Soon, the cat—named 'Comma' because of its curled tail—became the shop's unofficial host. Customers who came in looking for old novels stayed twice as long just to pet the sleepy cat curled up on the counter. Local students started posting photos of Comma sitting beside handwritten book recommendations that Mr. Tsai placed on each shelf. Before long, book lovers from neighboring cities began visiting on weekends, which doubled the store's monthly sales. Today, the shop is busier than ever, proving that the warmest charm of a real bookstore is something no website can ever copy."
        }
      ]
    },
    u4P2: {
      title: "Trees That Talk Through Underground Networks",
      meta: "Original Nature Reading | ~225 words",
      blocks: [
        {
          label: "Reading",
          body: "Walk through an old mountain forest, and each giant pine or oak looks like a lonely tower competing silently for sunlight. Yet beneath the mossy ground lies a hidden web of thread-like fungi that connects the roots of neighboring trees. Forest ecologists who study this underground network—often nicknamed the 'Wood Wide Web'—have made astonishing discoveries. Through these tiny fungal threads, tall 'mother trees' whose leaves soak up plenty of sunshine can pump extra sugar and nutrients down to shaded seedlings that struggle on the dark forest floor. Even more remarkably, when insects attack one tree's bark, chemical warning signals travel through the underground web to nearby trees, which then begin producing bitter leaf chemicals to defend themselves before the pests arrive! Of course, scientists remind us that trees do not think or talk like humans; the system evolved because both fungi and trees benefit from trading food and minerals. Still, understanding this hidden partnership has changed how foresters decide which older trees must be protected during logging."
        }
      ]
    },
    u5P1: {
      title: "Why Left-Handed Athletes Often Surprise Their Opponents",
      meta: "Original Sports Science Reading | ~225 words",
      blocks: [
        {
          label: "Reading",
          body: "Roughly ten percent of people worldwide are left-handed, yet in fast-paced sports like baseball, table tennis, and fencing, left-handed champions appear far more often than ten percent—surprising, isn't it? Sports scientists call this advantage the 'frequency-dependent effect.' Because most athletes train daily against right-handed teammates, their eyes and muscles automatically expect balls to spin and curve from the right side. When a left-handed pitcher or table tennis player steps up, neither the ball's angle nor its spin follows the familiar pattern! Not only must right-handed opponents react in a fraction of a second, but they also have far fewer chances to practice against lefties. In contrast, left-handed players spend almost their entire careers facing right-handed rivals, so they grow completely comfortable reading standard plays. However, this edge only shows up in interactive one-on-one sports where athletes directly face each other. In solo races like swimming or track sprinting—where competitors stay in separate lanes—left-handedness offers no special advantage at all, does it?"
        }
      ]
    },
    u5P2: {
      title: "Dual Texts: Should Middle Schools Cancel Summer Homework?",
      meta: "Original Dual Texts | ~235 words",
      blocks: [
        {
          label: "Text A (Parent Association Statement)",
          body: "Summer vacation is meant to give teenagers time to explore hobbies, travel with family, and recover from a demanding school year. Neither endless workbook pages nor copied reading logs spark genuine curiosity. Instead of assigning thick packets that most students rush through on the final weekend of August, schools should trust families to plan meaningful projects—such as learning to cook, volunteering, or reading novels chosen by the teens themselves."
        },
        {
          label: "Text B (Math Department Chair)",
          body: "We agree that boring, repetitive worksheets help nobody, and we have already cut our summer packets in half. Yet research shows that students who do zero math or English review for two full months experience 'summer slide'—forgetting up to twenty percent of the core skills they mastered in June. Not only does a light weekly review keep their minds sharp, but it also prevents ninth graders from feeling overwhelmed when September classes jump straight into exam preparation."
        }
      ]
    },
    u6P1: {
      title: "Starlight Night Market — Eco-Cup Challenge & Map Guide",
      meta: "Original Chart & Cloze Reading | ~230 words",
      blocks: [
        {
          label: "Reading",
          body: "Welcome to Starlight Night Market's Green Summer Event (July 1 – August 31)!\nHow the Eco-Cup Program Works:\n1. Borrow a reusable cup at Booth A (Main Gate) or Booth C (West Exit) with a NT$50 deposit.\n2. Show your Eco-Cup at any of the 45 partner drink stalls to get NT$10 off every drink.\n3. Return your rinsed cup to Booth A, B, or C before 10:30 p.m. to get your full NT$50 deposit back.\nBonus Stamp Card:\n* Collect 5 Eco-Stamps (1 stamp per drink) to trade for a free canvas tote bag at Booth A.\n* Note: Bringing your OWN clean thermos also earns NT$10 off AND 1 Eco-Stamp per drink, with no deposit needed!\nMarket Info: Open Tue.–Sun. 17:00–23:00 (Closed Mondays). Last cup return is 30 minutes before closing. Last year, shoppers saved over 38,000 single-use plastic cups during the two-month event. (1)______, organizers hope to pass 50,000 cups this summer by adding ten more partner stalls along the riverside walk."
        }
      ]
    },
    u6P2: {
      title: "Dual Texts: The Rise of 'Quiet Cars' on High-Speed Trains",
      meta: "Original Dual Texts | ~245 words",
      blocks: [
        {
          label: "Text A (Railway Service Announcement)",
          body: "Starting next month, Car 4 on all express trains will be designated as a 'Quiet Car' in response to thousands of passenger surveys. Inside Car 4, travelers are asked to switch phones to silent mode, use headphones for videos, and step into the hallway between cars before answering phone calls. Conversations with seatmates should be kept to a brief whisper. Tickets for Car 4 cost the exact same price as regular seats and can be selected freely during online booking."
        },
        {
          label: "Text B (Frequent Commuter's Column)",
          body: "Designating a Quiet Car is a thoughtful step for passengers who need to nap or prepare presentations during long rides. Still, railway staff will need a clear yet polite way to handle travelers who ignore the signs. Even more importantly, we must remember that young children and toddlers cannot always stay silent for two hours—and families should never be made to feel unwelcome on public trains. Keeping Car 4 strictly optional while leaving the remaining eleven cars friendly for lively chatter strikes the fairest balance for everyone."
        }
      ]
    }
  };

  /* ==================== 36 題 100% 附原創英文閱讀文本靜態題庫（每單元 6 題） ==================== */
  var staticByUnit = {
    "jh9-1-u1": [
      {
        id: "jhe9-u1-s1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u1P1,
        stem: "How did the rooftop club solve the problem of strong coastal winds?",
        options: [
          { label: "A", text: "They moved all the vegetable pots indoors to the cafeteria." },
          { label: "B", text: "They built low wooden windbreaks on the roof." },
          { label: "C", text: "They stopped growing spinach and only planted trees." },
          { label: "D", text: "They asked teachers from Kaohsiung to water the plants." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 strong coastal winds：原文寫道「However, the club built low wooden windbreaks and installed a rainwater barrel...」。",
            "確認正解為建造低矮木製防風柵欄（low wooden windbreaks）。"
          ],
          conceptBasis: "細節掃讀與現在完成式校園科普長文理解。",
          optionAnalysis: {
            A: "錯誤：蔬果仍在屋頂種植，收成後才送到餐廳廚房烹煮。",
            B: "正確：明確對應原文 built low wooden windbreaks。",
            C: "錯誤：原文列出種植菠菜、小番茄與甜羅勒，未改種樹木。",
            D: "錯誤：高雄老師只是來參訪學習排班方式，並非來幫忙澆水。"
          }
        }
      },
      {
        id: "jhe9-u1-s2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u1P1,
        stem: "What impressed the visiting teachers from Kaohsiung most about the rooftop garden?",
        options: [
          { label: "A", text: "It was the largest concrete roof they had ever seen." },
          { label: "B", text: "Students genuinely manage the garden schedule on their own." },
          { label: "C", text: "The school sold four hundred kilograms of vegetables for profit." },
          { label: "D", text: "Pigeons helped spread seeds across the vegetable beds." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位末句引述：「'We have been to five different eco-schools this year,' one visitor remarked, 'but this is the first garden that students truly manage by themselves.'」。",
            "核對選項，確認重點是「由學生真正自主管理（truly manage by themselves）」。"
          ],
          conceptBasis: "have been to 語境理解與引述句關鍵點提取。",
          optionAnalysis: {
            A: "錯誤：訪客稱讚的是管理模式，而非屋頂面積大小。",
            B: "正確：精準對應末句 students truly manage by themselves。",
            C: "錯誤：收成的蔬菜全數直接供應學校廚房（served directly in the school kitchen），並未販售營利。",
            D: "錯誤：鴿子是三年前屋頂荒廢時聚集的，並未幫忙播種。"
          }
        }
      },
      {
        id: "jhe9-u1-s3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u1P1,
        stem: "[超綱延伸] Why does the author write 'students who had never touched soil before have learned how compost turns fruit peels into rich earth'?",
        options: [
          { label: "A", text: "To show that students touched soil only after graduating from junior high." },
          { label: "B", text: "To contrast their past lack of farming experience with the skills they have gained up to now." },
          { label: "C", text: "To complain that compost smells bad inside the school kitchen." },
          { label: "D", text: "To prove that fruit peels cannot be used in rooftop gardens." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "分析雙完成式對比：had never touched（過去完成式：加入社團「之前」從未碰過泥土）vs. have learned（現在完成式：如今已經學會堆肥）。",
            "理解修辭效果：藉過去完成式與現在完成式的時間落差，凸顯屋頂菜園帶給學生的成長轉變。"
          ],
          conceptBasis: "[超綱延伸] 過去完成式（had + p.p.）與現在完成式（have + p.p.）的對比修辭。",
          optionAnalysis: {
            A: "錯誤：他們是在九年級參與社團時接觸泥土，非畢業後。",
            B: "正確：以過去的零經驗（had never touched）對比至今已習得的堆肥知識（have learned）。",
            C: "錯誤：作者語氣為正面讚許（Even better），毫無抱怨。",
            D: "錯誤：果皮正可經由堆肥轉化為肥沃土壤（rich earth）。"
          }
        }
      },
      {
        id: "jhe9-u1-s4",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u1P2,
        stem: "According to Text A, what does Hannah like BEST about keeping a paper diary?",
        options: [
          { label: "A", text: "She can search old pages by keyword in two seconds." },
          { label: "B", text: "She can lock it with a password in the cloud." },
          { label: "C", text: "It never distracts her with pop-up notifications." },
          { label: "D", text: "It helps her finish cram school homework faster." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位 Text A 末句：「Best of all, a paper notebook never flashes pop-up messages to distract me.」。",
            "辨識同義替換：pop-up messages = pop-up notifications（彈出通知）。"
          ],
          conceptBasis: "雙文本細節定位與 Best of all 訊號詞追蹤。",
          optionAnalysis: {
            A: "錯誤：關鍵字搜尋是 Text B 中 Derek 的數位日記優點。",
            B: "錯誤：密碼鎖與雲端備份同樣是 Text B 的優點。",
            C: "正確：對應 Text A 末句紙本筆記本不會跳出干擾訊息。",
            D: "錯誤：她是在補習班漫長一天結束後寫日記讓思緒慢下來，非加速寫作業。"
          }
        }
      },
      {
        id: "jhe9-u1-s5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u1P2,
        stem: "Why does Derek prefer using a digital journal app instead of paper notebooks?",
        options: [
          { label: "A", text: "He enjoys seeing coffee stains and hasty handwriting on old pages." },
          { label: "B", text: "He can add photos, search entries quickly, and protect his privacy with a password." },
          { label: "C", text: "He has already filled four thick notebooks and ran out of pens." },
          { label: "D", text: "His little brother helps him write daily entries on the phone." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "統整 Text B 兩大理由：First, attach photos + search past entries by keyword in two seconds；Second, locked with a password + backed up safely in the cloud（不用擔心弟弟偷看）。",
            "核對選項 B 完整囊括三大特色。"
          ],
          conceptBasis: "雙文本論點歸納與細節辨別。",
          optionAnalysis: {
            A: "錯誤：咖啡漬與倉促筆跡是 Text A 中 Hannah 喜愛的紙本記憶。",
            B: "正確：完整對應 Derek 提到的附照片、快速搜尋與密碼隱私保護。",
            C: "錯誤：寫滿四本厚筆記本的是 Hannah。",
            D: "錯誤：他是不想被弟弟意外偷看到私密想法，並非請弟弟代寫。"
          }
        }
      },
      {
        id: "jhe9-u1-s6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本題組",
        passage: PASSAGES.u1P2,
        stem: "[超綱延伸] What do Hannah and Derek have in common based on both texts?",
        options: [
          { label: "A", text: "Both have kept a personal journaling habit for around two years or longer." },
          { label: "B", text: "Both agree that paper notebooks are safer than cloud backups." },
          { label: "C", text: "Both stopped keeping journals after entering ninth grade." },
          { label: "D", text: "Both use their journals mainly to record cram school math formulas." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "交叉計算兩人寫日記的時間：Hannah 是九年級生，從七年級起寫（since seventh grade → 約兩年以上）；Derek 寫了將近兩年（for almost two years）。",
            "驗證其他選項是否僅限單方或與原文矛盾。"
          ],
          conceptBasis: "[超綱延伸] 跨文本時間推論（since vs. for）與共識歸納。",
          optionAnalysis: {
            A: "正確：Hannah 從七年級寫到九年級、Derek 寫了近兩年，兩人皆長期維持寫日記習慣。",
            B: "錯誤：Derek 明確認為雲端與密碼鎖比紙本更防偷看。",
            C: "錯誤：兩人皆用現在完成式表示習慣持續至今（have kept / have used），並未停止。",
            D: "錯誤：兩文皆未提及用日記抄數學公式。"
          }
        }
      }
    ],

    "jh9-1-u2": [
      {
        id: "jhe9-u2-s1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u2P1,
        stem: "Why are abandoned fishing nets in the ocean called 'ghost nets' and considered dangerous?",
        options: [
          { label: "A", text: "Because they glow brightly in the dark at night." },
          { label: "B", text: "Because marine animals like sea turtles and dolphins can get trapped in them." },
          { label: "C", text: "Because they melt instantly when they touch warm seawater." },
          { label: "D", text: "Because they are made of heavy steel molds." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原文第二句：「Known as 'ghost nets,' these drifting traps are dangerous because sea turtles and dolphins can easily get tangled in them.」。",
            "同義對應：get tangled in = get trapped in（被纏住受困）。"
          ],
          conceptBasis: "被動語態科普閱讀細節掃讀。",
          optionAnalysis: {
            A: "錯誤：原文未提及漁網會在夜晚發光。",
            B: "正確：海龜與海豚等海洋生物容易被漂流廢棄漁網纏住。",
            C: "錯誤：尼龍漁網不會在海水中融化，是在回收工廠才經高溫融化成塑膠粒。",
            D: "錯誤：鋼模（steel molds）是用來壓製滑板板身的模具，非漁網材質。"
          }
        }
      },
      {
        id: "jhe9-u2-s2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u2P1,
        stem: "How did the three young engineers encourage local fishermen to join the recycling project?",
        options: [
          { label: "A", text: "By giving every fisherman a free surfboard." },
          { label: "B", text: "By paying them for each kilogram of worn-out net brought back to the harbor." },
          { label: "C", text: "By forcing them to clean the beaches without any reward." },
          { label: "D", text: "By teaching them how to ride skateboards on the streets." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位關鍵句：「they launched a recycling project that pays local fishermen for every kilogram of worn-out net they bring back to the harbor.」。",
            "確認為按重量付費收購廢棄漁網。"
          ],
          conceptBasis: "環保科普文章解決方案細節定位。",
          optionAnalysis: {
            A: "錯誤：未提及贈送免費衝浪板。",
            B: "正確：精準對應按每公斤廢棄漁網付費給漁民的誘因設計。",
            C: "錯誤：並非強制無償清理，而是有經濟報酬的回收計畫。",
            D: "錯誤：未提及教漁民玩滑板。"
          }
        }
      },
      {
        id: "jhe9-u2-s3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u2P1,
        stem: "[超綱延伸] What is the grammatical function of 'Once collected' in 'Once collected, the salty nets are washed, shredded into tiny strips, and melted...'?",
        options: [
          { label: "A", text: "It is a shortened passive adverb clause meaning 'Once the salty nets are collected.'" },
          { label: "B", text: "It shows that the salty nets actively collected the fishermen." },
          { label: "C", text: "It is the main verb of the sentence in the simple past tense." },
          { label: "D", text: "It means the nets were collected only one time in 2013." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "還原分詞構句：Once (the salty nets are) collected, the salty nets are washed...。",
            "確認語態：主句主詞 the salty nets 與動詞 collect 呈被動關係，故保留連接詞 Once 與過去分詞 collected 形成被動分詞構句。"
          ],
          conceptBasis: "[超綱延伸] 保留連接詞之被動分詞構句（Once + p.p.）。",
          optionAnalysis: {
            A: "正確：為 Once the salty nets are collected 的精簡被動分詞構句。",
            B: "錯誤：漁網是「被收集」而非主動收集漁民。",
            C: "錯誤：主要動詞為後方的 are washed, shredded... and melted。",
            D: "錯誤：此處 Once 作連接詞表「一旦……」，並非副詞「一次」。"
          }
        }
      },
      {
        id: "jhe9-u2-s4",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u2P2,
        stem: "How do active noise-canceling headphones mainly reduce steady background noise?",
        options: [
          { label: "A", text: "By playing loud rock music to cover up train engines." },
          { label: "B", text: "By generating an opposite sound wave that cancels out the outside noise wave." },
          { label: "C", text: "By using only extra-thick foam cushions with no electronics." },
          { label: "D", text: "By turning off the air conditioner inside the train cabin." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原理句：「Inside the headphone chip, a sound wave with the exact opposite shape is created in a split second and played through the speaker. When the outside noise wave and the opposite wave meet inside your ear, they cancel each other out!」。",
            "確認原理為晶片產生反相聲波與外界噪音互相抵銷。"
          ],
          conceptBasis: "科技原理說明文被動語態細節理解。",
          optionAnalysis: {
            A: "錯誤：不是用大聲音樂蓋過，而是用反相聲波抵銷。",
            B: "正確：精準對應產生相反波形（opposite sound wave）抵銷噪音。",
            C: "錯誤：原文說許多學生以為只靠厚泡棉，但真正的秘密是內建麥克風與晶片。",
            D: "錯誤：耳機顯然無法關掉火車空調。"
          }
        }
      },
      {
        id: "jhe9-u2-s5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u2P2,
        stem: "Which type of noise is HARDEST for noise-canceling headphones to erase completely?",
        options: [
          { label: "A", text: "The steady hum of an airplane engine." },
          { label: "B", text: "The continuous sound of an air conditioner." },
          { label: "C", text: "Sudden human voices or barking dogs." },
          { label: "D", text: "Low-pitched rattling from a moving train." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位轉折細節：「This process... works best on steady, low-pitched sounds. Sudden voices or barking dogs are harder to erase completely because their wave patterns change too quickly.」。",
            "選出突然的人聲或狗叫聲。"
          ],
          conceptBasis: "科技原理限制條件掃讀與比較級判別。",
          optionAnalysis: {
            A: "錯誤：飛機引擎聲屬穩定低頻噪音，正是降噪耳機最擅長消除的。",
            B: "錯誤：冷氣持續嗡鳴聲同樣屬穩定噪音，易於抵銷。",
            C: "正確：原文明確指出突然的說話聲或狗吠因波形變化太快，最難完全消除。",
            D: "錯誤：火車穩定低頻聲屬於降噪效果佳的類別。"
          }
        }
      },
      {
        id: "jhe9-u2-s6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u2P2,
        stem: "[超綱延伸] What can be inferred from the last sentence of the passage?",
        options: [
          { label: "A", text: "Active noise cancellation was only invented five years ago." },
          { label: "B", text: "A physics principle discovered nearly a century ago eventually became a popular everyday product." },
          { label: "C", text: "Commuters in the 1930s already wore wireless noise-canceling headphones." },
          { label: "D", text: "Engineers have lost interest in improving headphone chips." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "精讀末句：「Still, engineers are continuously amazed by how an invisible physics trick discovered in the 1930s is now worn by millions of commuters every day.」。",
            "推論整合：1930 年代發現的物理原理，如今化為數百萬通勤族每日配戴的普及產品。"
          ],
          conceptBasis: "[超綱延伸] 過去分詞後位修飾（discovered in the 1930s）與閱讀推論。",
          optionAnalysis: {
            A: "錯誤：原理早在 1930 年代就被發現，非五年前才發明。",
            B: "正確：精準同義改寫 1930 年代物理原理演變為現代百萬通勤族日常穿戴產品。",
            C: "錯誤：1930 年代是發現物理原理，如今（now）才被數百萬通勤族配戴。",
            D: "錯誤：工程師仍持續對此感到驚嘆（continuously amazed），未失去興趣。"
          }
        }
      }
    ],

    "jh9-1-u3": [
      {
        id: "jhe9-u3-s1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u3P1,
        stem: "In the University of Notre Dame experiment, what made participants more likely to forget the object they were carrying?",
        options: [
          { label: "A", text: "Walking a much longer distance inside a huge empty hall." },
          { label: "B", text: "Walking through a doorway from one room into another." },
          { label: "C", text: "Opening a real refrigerator inside the laboratory." },
          { label: "D", text: "Talking loudly with other volunteers during the test." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位實驗對照結果：「Some walked across a single large room, while others walked the exact same distance through a doorway into a second room. Surprisingly, participants who crossed a doorway forgot what object they were carrying far more often!」。",
            "確認關鍵變因是「穿過門框進入另一房間」。"
          ],
          conceptBasis: "名詞子句（whether / what）與心理實驗對照組理解。",
          optionAnalysis: {
            A: "錯誤：兩組走的是完全相同的距離（the exact same distance）。",
            B: "正確：穿過門框（crossed a doorway）的受試者遺忘率明顯更高。",
            C: "錯誤：實驗是在電腦模擬中搬運虛擬物品，開冰箱只是首句的生活情境引子。",
            D: "錯誤：文中完全未提及受試者大聲交談。"
          }
        }
      },
      {
        id: "jhe9-u3-s2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u3P1,
        stem: "According to the passage, what simple trick can help you remember why you entered a room?",
        options: [
          { label: "A", text: "Close your eyes and count backward from one hundred." },
          { label: "B", text: "Walk back to the previous space where the thought first started." },
          { label: "C", text: "Write down every single object inside your bedroom." },
          { label: "D", text: "See a doctor immediately because your memory is failing." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位末句建議：「just walk back to the hallway where the thought began, and it will often pop right back!」。",
            "確認為退回原本產生念頭的空間。"
          ],
          conceptBasis: "實驗結論應用與細節定位。",
          optionAnalysis: {
            A: "錯誤：文中未提及閉眼倒數。",
            B: "正確：走回原本起念頭的走廊／空間，記憶常會立刻浮現。",
            C: "錯誤：文中未建議抄寫臥室物品清單。",
            D: "錯誤：原文明確安撫讀者 do not worry that your memory is failing。"
          }
        }
      },
      {
        id: "jhe9-u3-s3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u3P1,
        stem: "[超綱延伸] Why do scientists compare the human brain to someone organizing 'event chapters'?",
        options: [
          { label: "A", text: "Because the brain treats entering a new room as a boundary and stores away the old room's details." },
          { label: "B", text: "Because people can only remember things that they read in paper books." },
          { label: "C", text: "Because doorways physically block brain waves from passing through walls." },
          { label: "D", text: "Because human memory deletes every past event forever once a door closes." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位比喻解釋句：「our brains organize daily life into separate 'event chapters.' Whenever we pass through a door, the mind files away the old room's details to make space for whatever new information awaits in the next space.」。",
            "理解其核心機制為「大腦將換房間視為事件章節分界，先將舊空間資訊歸檔（files away）以騰出工作記憶」。"
          ],
          conceptBasis: "[超綱延伸] 科普隱喻（event chapters）推論與 whatever 名詞子句理解。",
          optionAnalysis: {
            A: "正確：大腦把進新房間當作新章節起點，將舊房間細節先行歸檔，因而暫時忘記原本目的。",
            B: "錯誤：event chapters 是比喻記憶分段，與紙本書無關。",
            C: "錯誤：門框並非物理阻擋腦波，純屬大腦認知邊界機制。",
            D: "錯誤：並非永久刪除（deletes forever），退回原空間常能立刻想起。"
          }
        }
      },
      {
        id: "jhe9-u3-s4",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u3P2,
        stem: "In Text A, which group is mentioned as benefiting from free citywide Wi-Fi?",
        options: [
          { label: "A", text: "Hackers who want to test banking websites." },
          { label: "B", text: "Low-income students and foreign tourists." },
          { label: "C", text: "Telecom companies selling expensive SIM cards." },
          { label: "D", text: "Library staff who want fewer visitors." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀 Text A 受益對象：「help low-income students look up homework resources and allow foreign tourists to check subway maps without buying costly SIM cards.」。",
            "精準鎖定選項 B。"
          ],
          conceptBasis: "雙文本單篇細節定位。",
          optionAnalysis: {
            A: "錯誤：駭客是 Text B 警告的資安威脅，非 Text A 欲幫助的對象。",
            B: "正確：原文明確列舉弱勢學生與外籍觀光客。",
            C: "錯誤：Text A 說免買昂貴 SIM 卡，對遊客有利而非幫電信商賣卡。",
            D: "錯誤：文中未提及圖書館員希望減少訪客。"
          }
        }
      },
      {
        id: "jhe9-u3-s5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u3P2,
        stem: "What alternative plan does the cybersecurity educator in Text B recommend?",
        options: [
          { label: "A", text: "Shutting down all internet access in schools and libraries." },
          { label: "B", text: "Investing in fast, secure Wi-Fi inside public buildings like libraries and schools, plus safety education." },
          { label: "C", text: "Building thousands more open street hotspots in every park." },
          { label: "D", text: "Forcing foreign tourists to use public Wi-Fi for online banking." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位 Text B 末句替代方案：「Rather than building thousands of slow street hotspots..., cities should focus on strengthening fast, protected Wi-Fi inside public libraries, schools, and community centers—and teach teens how to browse safely.」。",
            "核對選項 B 完全吻合。"
          ],
          conceptBasis: "雙文本替代方案（Rather than...）與名詞子句理解。",
          optionAnalysis: {
            A: "錯誤：Text B 主張在學校與圖書館強化安全 Wi-Fi，並非關閉網路。",
            B: "正確：聚焦室內公共場域的高速安全網路並搭配資安素養教學。",
            C: "錯誤：Text B 明確反對花大錢維護數千個緩慢且不安全的街頭熱點。",
            D: "錯誤：Text B 警告開放網路易遭竊取銀行資料，絕不可能鼓勵在公用 Wi-Fi 用網銀。"
          }
        }
      },
      {
        id: "jhe9-u3-s6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本題組",
        passage: PASSAGES.u3P2,
        stem: "[超綱延伸] What is the main point of disagreement between Text A and Text B?",
        options: [
          { label: "A", text: "Whether smartphones can connect to subway maps." },
          { label: "B", text: "Whether maintaining open street hotspots everywhere is worth the cost and security risk." },
          { label: "C", text: "Whether typhoons ever happen in big cities." },
          { label: "D", text: "Whether public libraries should allow teenagers inside." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "比對雙方核心交鋒：Text A 認為花稅金建全城免費戶外熱點（公園、公車亭、廣場）對弱勢、觀光與防災極具價值；Text B 則質疑到處鋪設開放街頭熱點既耗資數百萬又有駭客竊資風險，不如集中資源在室內安全場域。",
            "確認核心分歧即為「廣泛設置開放街頭熱點是否值得其成本與資安風險」。"
          ],
          conceptBasis: "[超綱延伸] 雙文本核心分歧點（Point of Disagreement）歸納。",
          optionAnalysis: {
            A: "錯誤：雙方皆未爭論手機技術上能否開地圖。",
            B: "正確：精準抓住兩文在公共預算效益與開放熱點資安風險上的核心對立。",
            C: "錯誤：颱風只是 Text A 舉的緊急備援例子，非雙方爭點。",
            D: "錯誤：雙方對圖書館開放青少年並無異議。"
          }
        }
      }
    ],

    "jh9-2-u1": [
      {
        id: "jhe9-u4-s1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u4P1,
        stem: "Why was the orange tabby cat named 'Comma'?",
        options: [
          { label: "A", text: "Because it liked sleeping on grammar textbooks." },
          { label: "B", text: "Because it had a curled, crooked tail shaped like a comma." },
          { label: "C", text: "Because Mr. Tsai found it on a sunny morning." },
          { label: "D", text: "Because it was the only cat in Tainan." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 named 'Comma'：原文寫道「Soon, the cat—named 'Comma' because of its curled tail—became the shop's unofficial host.」，前文亦提及 with a crooked tail。",
            "確認命名源自其捲曲如逗號般的尾巴。"
          ],
          conceptBasis: "關係子句與介系詞片語（with a crooked tail）細節定位。",
          optionAnalysis: {
            A: "錯誤：原文提到牠睡在歷史書架旁與櫃檯上，非文法書。",
            B: "正確：直接對應 because of its curled tail。",
            C: "錯誤：貓是在一個雨夜（One rainy evening）跑進店裡躲雨的。",
            D: "錯誤：原文未說牠是台南唯一的貓。"
          }
        }
      },
      {
        id: "jhe9-u4-s2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u4P1,
        stem: "How did local students help increase the bookstore's monthly sales?",
        options: [
          { label: "A", text: "They bought all the history books in the shop themselves." },
          { label: "B", text: "They shared photos online of Comma beside Mr. Tsai's handwritten book recommendations." },
          { label: "C", text: "They designed a new online shopping website for Mr. Tsai." },
          { label: "D", text: "They repainted the faded wooden sign outside the brick lane." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位因果鏈：「Local students started posting photos of Comma sitting beside handwritten book recommendations... Before long, book lovers from neighboring cities began visiting on weekends, which doubled the store's monthly sales.」。",
            "確認關鍵為學生在網路貼出貓咪與手寫書評的照片，吸引鄰近城市書迷前來。"
          ],
          conceptBasis: "關係子句長句拆解與事件因果追蹤。",
          optionAnalysis: {
            A: "錯誤：學生並未買空所有歷史書。",
            B: "正確：精準對應貼出 Comma 與手寫書評照片帶動跨城書迷造訪。",
            C: "錯誤：末句反倒強調實體書店的溫暖魅力是網站無法複製的。",
            D: "錯誤：原文未提重漆木頭招牌。"
          }
        }
      },
      {
        id: "jhe9-u4-s3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u4P1,
        stem: "[超綱延伸] In the sentence 'whose wooden sign has faded from decades of sunshine,' what does 'whose' refer to?",
        options: [
          { label: "A", text: "The narrow brick lane in Tainan." },
          { label: "B", text: "The cozy second-hand bookstore." },
          { label: "C", text: "Mr. Tsai's orange tabby cat." },
          { label: "D", text: "The online shopping websites." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "還原倒裝存在句：「On a narrow brick lane in Tainan sits a cozy second-hand bookstore whose wooden sign has faded...」。",
            "確認先行詞：whose 緊接在 a cozy second-hand bookstore 之後，表「這家溫馨二手書店的木頭招牌」。"
          ],
          conceptBasis: "[超綱延伸] 所有格關代 whose 指代事物（bookstore's wooden sign）與地點倒裝句解讀。",
          optionAnalysis: {
            A: "錯誤：巷子不會掛商店招牌，且先行詞緊鄰 whose 為 bookstore。",
            B: "正確：whose wooden sign ＝ the bookstore's wooden sign。",
            C: "錯誤：貓咪 Comma 在後文才登場。",
            D: "錯誤：網路購物網站並未掛實體木招牌。"
          }
        }
      },
      {
        id: "jhe9-u4-s4",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u4P2,
        stem: "How do tall 'mother trees' help shaded seedlings survive on the dark forest floor?",
        options: [
          { label: "A", text: "By cutting down neighboring trees to let sunlight in." },
          { label: "B", text: "By sending extra sugar and nutrients through underground fungal threads." },
          { label: "C", text: "By dropping bitter leaves onto the seedlings for shade." },
          { label: "D", text: "By pushing the seedlings above the mossy ground with their roots." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原文：「Through these tiny fungal threads, tall 'mother trees' whose leaves soak up plenty of sunshine can pump extra sugar and nutrients down to shaded seedlings...」。",
            "確認是透過地下真菌絲輸送多餘糖分與養分。"
          ],
          conceptBasis: "所有格關代 whose 與自然科普細節理解。",
          optionAnalysis: {
            A: "錯誤：母樹不會砍倒鄰樹。",
            B: "正確：直接對應透過真菌絲輸送糖分與養分給陰暗林床上的幼苗。",
            C: "錯誤：苦味葉片化學物質是為了抵禦害蟲，非用來遮蔭。",
            D: "錯誤：根部是透過真菌網絡傳遞養分，非把幼苗頂出地面。"
          }
        }
      },
      {
        id: "jhe9-u4-s5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u4P2,
        stem: "What happens when insects start attacking the bark of one tree in the network?",
        options: [
          { label: "A", text: "The fungi immediately leave the forest and die." },
          { label: "B", text: "Chemical warning signals travel underground so nearby trees can produce defensive chemicals." },
          { label: "C", text: "The attacked tree sends extra sugar to attract even more insects." },
          { label: "D", text: "Foresters immediately cut down all the older trees in the area." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀關鍵字 insects attack：「when insects attack one tree's bark, chemical warning signals travel through the underground web to nearby trees, which then begin producing bitter leaf chemicals to defend themselves before the pests arrive!」。",
            "核對選項 B 完全一致。"
          ],
          conceptBasis: "非限定關代（, which）於科普因果句中的理解。",
          optionAnalysis: {
            A: "錯誤：真菌持續作為訊號傳遞媒介，並未死亡離開。",
            B: "正確：化學警訊經地下網絡通知鄰樹提前製造苦味防禦物質。",
            C: "錯誤：與防禦害蟲的文意相反。",
            D: "錯誤：末句指出這項發現促使林業人員決定「保護」哪些老樹，非全部砍伐。"
          }
        }
      },
      {
        id: "jhe9-u4-s6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u4P2,
        stem: "[超綱延伸] Why do scientists remind readers that 'trees do not think or talk like humans'?",
        options: [
          { label: "A", text: "To warn readers not to take the nickname 'Wood Wide Web' too literally, as the network evolved through mutual survival benefits." },
          { label: "B", text: "To prove that underground fungi do not actually connect tree roots." },
          { label: "C", text: "To argue that logging old trees has no effect on young seedlings." },
          { label: "D", text: "To show that trees only trade nutrients during winter." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "精讀轉折澄清句：「Of course, scientists remind us that trees do not think or talk like humans; the system evolved because both fungi and trees benefit from trading food and minerals.」。",
            "推論寫作目的：避免讀者過度擬人化「樹木會說話」，強調此網絡是真菌與樹木互利共生的演化結果。"
          ],
          conceptBasis: "[超綱延伸] 科普文章作者寫作目的（Author's Purpose）推論。",
          optionAnalysis: {
            A: "正確：精準點出科學家澄清擬人化比喻、回歸互利共生演化機制的用意。",
            B: "錯誤：科學家並未推翻真菌網絡的存在，只是澄清樹木沒有人類意識。",
            C: "錯誤：末句反而強調這項發現改變了保護老樹的伐木決策。",
            D: "錯誤：文中完全未限定冬季才交換養分。"
          }
        }
      }
    ],

    "jh9-2-u2": [
      {
        id: "jhe9-u5-s1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u5P1,
        stem: "Why do right-handed players often struggle against left-handed opponents in table tennis or baseball?",
        options: [
          { label: "A", text: "Because left-handed players are always physically taller and faster." },
          { label: "B", text: "Because right-handers rarely practice against left-handed angles and spins." },
          { label: "C", text: "Because left-handed players are allowed to use special equipment." },
          { label: "D", text: "Because more than half of the world's population is left-handed." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位原因句：「Because most athletes train daily against right-handed teammates... Not only must right-handed opponents react in a fraction of a second, but they also have far fewer chances to practice against lefties.」。",
            "確認主因是右撇子平常較少有機會對練左撇子，不習慣其出球角度與旋轉方向。"
          ],
          conceptBasis: "neither...nor / Not only...but also 科普閱讀細節定位。",
          optionAnalysis: {
            A: "錯誤：文中未稱左撇子天生更高更快，優勢來自「稀少頻率效應」。",
            B: "正確：右撇子平時面對左撇子的練習機會少，難以瞬間適應相反角度與旋轉。",
            C: "錯誤：並無特殊器材規定。",
            D: "錯誤：首句明確指出全球左撇子僅約 10%（Roughly ten percent）。"
          }
        }
      },
      {
        id: "jhe9-u5-s2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "高密度閱讀題組",
        passage: PASSAGES.u5P1,
        stem: "According to the passage, in which sport does being left-handed offer NO special advantage?",
        options: [
          { label: "A", text: "Fencing" },
          { label: "B", text: "Baseball" },
          { label: "C", text: "Swimming" },
          { label: "D", text: "Table tennis" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位末兩句對照：「However, this edge only shows up in interactive one-on-one sports... In solo races like swimming or track sprinting—where competitors stay in separate lanes—left-handedness offers no special advantage at all, does it?」。",
            "選出各游各道的游泳（Swimming）。"
          ],
          conceptBasis: "轉折細節對比與附加問句（offers no..., does it?）閱讀理解。",
          optionAnalysis: {
            A: "錯誤：西洋劍（fencing）是一對一互動項目，左撇子具優勢。",
            B: "錯誤：棒球（baseball）為原文列舉左撇子具優勢的項目。",
            C: "正確：游泳與田徑短跑屬分道個人競速，左撇子無特殊優勢。",
            D: "錯誤：桌球（table tennis）為原文列舉左撇子具優勢的項目。"
          }
        }
      },
      {
        id: "jhe9-u5-s3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖閱讀題組",
        passage: PASSAGES.u5P1,
        stem: "[超綱延伸] Why does the last sentence end with the affirmative tag question ', does it?'",
        options: [
          { label: "A", text: "Because the main clause contains 'no special advantage,' making the statement negative." },
          { label: "B", text: "Because the author is unsure whether swimming is a sport." },
          { label: "C", text: "Because 'left-handedness' is a plural subject requiring 'does.'" },
          { label: "D", text: "Because every sentence in English must end with an affirmative tag." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "檢查前句極性：「left-handedness offers NO special advantage at all」含有否定詞 no，使整個主要子句成為否定陳述。",
            "套用附加問句規則：前否後肯，且主詞為單數抽象名詞 left-handedness、動詞為一般動詞 offers，故配肯定附加問句 does it?。"
          ],
          conceptBasis: "[超綱延伸] 含否定限定詞（no）之附加問句極性判別。",
          optionAnalysis: {
            A: "正確：no 使前句為否定句，依「前否後肯」規則須配肯定附加問句 does it?。",
            B: "錯誤：此附加問句為修辭性確認，作者並非不確定游泳是否為運動。",
            C: "錯誤：left-handedness 為不可數單數名詞，代名詞為 it，非複數。",
            D: "錯誤：前肯須配後否，並非所有英文句都接肯定附加問句。"
          }
        }
      },
      {
        id: "jhe9-u5-s4",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u5P2,
        stem: "According to Text A, what happens to thick summer homework packets for most students?",
        options: [
          { label: "A", text: "Students finish them carefully during the first week of July." },
          { label: "B", text: "Students rush through them on the very last weekend of August." },
          { label: "C", text: "Parents enjoy completing the math worksheets together with teens." },
          { label: "D", text: "Teachers grade every page before summer vacation begins." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀 Text A：「thick packets that most students rush through on the final weekend of August」。",
            "精準鎖定八月最後一個週末趕工完成。"
          ],
          conceptBasis: "雙文本單篇論據細節定位。",
          optionAnalysis: {
            A: "錯誤：與原文趕在八月底最後週末才寫相反。",
            B: "正確：精準對應 rush through on the final weekend of August。",
            C: "錯誤：家長會認為無止盡的練習本與抄寫閱讀紀錄毫無啟發性。",
            D: "錯誤：邏輯與原文不符。"
          }
        }
      },
      {
        id: "jhe9-u5-s5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u5P2,
        stem: "In Text B, what does the term 'summer slide' mean?",
        options: [
          { label: "A", text: "A fun water slide that schools open during summer camp." },
          { label: "B", text: "Losing a noticeable share of learned academic skills after two months without review." },
          { label: "C", text: "Cutting summer homework packets in half every year." },
          { label: "D", text: "Feeling excited when September classes begin." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "運用破折號定義線索：Text B 寫道「experience 'summer slide'—forgetting up to twenty percent of the core skills they mastered in June.」。",
            "確認意指暑假完全不複習導致遺忘大量六月已學會的核心能力。"
          ],
          conceptBasis: "破折號語境猜字（Context Clues）與雙文本論點理解。",
          optionAnalysis: {
            A: "錯誤：切勿望文生義將 slide 誤當滑水道。",
            B: "正確：破折號後直接解釋為遺忘高達兩成的核心學科能力。",
            C: "錯誤：減半作業是數學科採取的折衷做法，非 summer slide 詞義。",
            D: "錯誤：Text B 說的是九月開學時感到不知所措（overwhelmed），非興奮。"
          }
        }
      },
      {
        id: "jhe9-u5-s6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本題組",
        passage: PASSAGES.u5P2,
        stem: "[超綱延伸] What do BOTH Text A and Text B agree on?",
        options: [
          { label: "A", text: "All summer assignments should be completely canceled for ninth graders." },
          { label: "B", text: "Boring, repetitive worksheets are NOT an effective way to help students learn." },
          { label: "C", text: "Students should spend at least three hours every day doing math drills in August." },
          { label: "D", text: "Families should never plan travel or volunteer work during summer break." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "比對雙文本共識：Text A 批評「Neither endless workbook pages nor copied reading logs spark genuine curiosity.」；Text B 開頭回應「We agree that boring, repetitive worksheets help nobody...」。",
            "雙方雖對是否完全取消暑假作業意見分歧，但一致否定枯燥重複的練習單。"
          ],
          conceptBasis: "[超綱延伸] 雙文本立場交集（Common Ground）精準判讀。",
          optionAnalysis: {
            A: "錯誤：Text B 主張保留輕量每週複習以防遺忘，反對完全歸零。",
            B: "正確：兩文皆明確反對枯燥重複、無意義的練習本與抄寫單。",
            C: "錯誤：Text B 主張的是「輕量每週複習（a light weekly review）」，非每天三小時刷題。",
            D: "錯誤：Text A 反而大力支持旅遊與志工體驗，Text B 也未反對。"
          }
        }
      }
    ],

    "jh9-2-u3": [
      {
        id: "jhe9-u6-s1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考圖表掃讀題組",
        passage: PASSAGES.u6P1,
        stem: "Leo brings his OWN clean thermos to Starlight Night Market on Wednesday evening and buys 2 drinks (original price NT$55 each). How much does he pay in total, and how many Eco-Stamps does he get?",
        options: [
          { label: "A", text: "He pays NT$160 (including deposit) and gets 2 stamps." },
          { label: "B", text: "He pays NT$90 and gets 2 stamps." },
          { label: "C", text: "He pays NT$110 and gets 0 stamps." },
          { label: "D", text: "He pays NT$90 and gets a free canvas tote bag right away." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "盯緊附註（* Note）：自帶環保杯（Bringing your OWN clean thermos）每杯同樣享 NT$10 折扣＋1 點 Eco-Stamp，且免付押金（no deposit needed）！",
            "計算金額：每杯 55 - 10 = 45 元，2 杯合計 NT$90，獲得 2 點 Eco-Stamps（須滿 5 點才換帆布袋）。"
          ],
          conceptBasis: "會考活動海報附註掃讀與金額點數驗算。",
          optionAnalysis: {
            A: "錯誤：自帶環保杯免付 NT$50 押金，誤加押金導致多算。",
            B: "正確：每杯折 10 元共付 90 元，並累積 2 點集點。",
            C: "錯誤：漏看附註，誤以為自帶杯無折扣也無集點。",
            D: "錯誤：免費帆布袋需要集滿 5 點（Collect 5 Eco-Stamps），買 2 杯僅得 2 點。"
          }
        }
      },
      {
        id: "jhe9-u6-s2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考克漏字題組",
        passage: PASSAGES.u6P1,
        stem: "Which transitional phrase best fits blank (1) near the end of the passage?",
        options: [
          { label: "A", text: "For instance" },
          { label: "B", text: "This year" },
          { label: "C", text: "Although" },
          { label: "D", text: "Instead" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "檢視前後句時間對照：前句說「Last year, shoppers saved over 38,000 single-use plastic cups...」（去年省下 38,000 個杯子）；後句說「(1)______, organizers hope to pass 50,000 cups this summer...」（主辦單位希望今年夏天突破 50,000 個）。",
            "確認前後為「去年 vs. 今年」時間承接，且空格後有逗點，選 This year 最自然精準。"
          ],
          conceptBasis: "克漏字跨句時間軸對照與語篇銜接。",
          optionAnalysis: {
            A: "錯誤：後句是今年的新目標，非去年數據的舉例。",
            B: "正確：與前句 Last year 形成工整時間對照，語意連貫。",
            C: "錯誤：Although 為從屬連接詞，後方不可直接加逗點且不構成讓步子句。",
            D: "錯誤：Instead 用於否定前句後的替代方案，但今年目標是在去年成功基礎上加碼。"
          }
        }
      },
      {
        id: "jhe9-u6-s3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖圖表推論題組",
        passage: PASSAGES.u6P1,
        stem: "[超綱延伸] Which of the following visitors will FAIL to get their NT$50 deposit back on the same night?",
        options: [
          { label: "A", text: "Amy, who borrows a cup at Booth A at 6:00 p.m. and returns it rinsed to Booth B at 9:45 p.m." },
          { label: "B", text: "Kevin, who borrows a cup at Booth C at 7:30 p.m. and returns it rinsed to Booth A at 10:15 p.m." },
          { label: "C", text: "Mia, who borrows a cup at Booth A at 8:00 p.m. and brings it back to Booth C at 10:45 p.m." },
          { label: "D", text: "Ben, who borrows a cup at Booth C on Sunday at 5:30 p.m. and returns it at 8:00 p.m." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "核對還杯規則：須在 10:30 p.m. 前（營業時間至 23:00，最後還杯為閉市前 30 分鐘）將沖洗過的杯子還至 A、B 或 C 任一攤位。",
            "逐一比對四位訪客時間：Mia 在 10:45 p.m. 才還杯，已超過 10:30 p.m. 截止期限！"
          ],
          conceptBasis: "[超綱延伸] 多重條件交叉核對（地點、星期與截止時間）。",
          optionAnalysis: {
            A: "錯誤：A 借 B 還合乎規定（Booth A, B, or C），且 9:45 p.m. 早於 10:30 p.m.。",
            B: "錯誤：C 借 A 還且 10:15 p.m. 早於 10:30 p.m.，可順利退押金。",
            C: "正確：10:45 p.m. 已逾最後還杯時間 10:30 p.m.，當晚無法退還押金。",
            D: "錯誤：週日夜市照常營業（僅週一公休），且 8:00 p.m. 早於截止時間。"
          }
        }
      },
      {
        id: "jhe9-u6-s4",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u6P2,
        stem: "According to Text A, what should a passenger inside Car 4 do if their phone rings?",
        options: [
          { label: "A", text: "Answer it quietly at their seat in a normal speaking voice." },
          { label: "B", text: "Walk out to the hallway between cars before answering the call." },
          { label: "C", text: "Pay an extra fee to the train conductor." },
          { label: "D", text: "Ask all nearby seatmates to put on headphones." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "掃讀 Text A 規則：「switch phones to silent mode, use headphones for videos, and step into the hallway between cars before answering phone calls.」。",
            "精準鎖定走到車廂間通道接聽電話。"
          ],
          conceptBasis: "公告文本規則掃讀。",
          optionAnalysis: {
            A: "錯誤：車廂內不可接電話，與鄰座交談也僅限簡短低語。",
            B: "正確：直接對應 step into the hallway between cars before answering phone calls。",
            C: "錯誤：靜音車廂票價與一般座位完全相同，亦未提加收罰費。",
            D: "錯誤：是自己看影片要戴耳機，並非要求別人戴耳機。"
          }
        }
      },
      {
        id: "jhe9-u6-s5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "雙文本閱讀題組",
        passage: PASSAGES.u6P2,
        stem: "Based on Text B, how many passenger cars does one express train have in total?",
        options: [
          { label: "A", text: "4 cars" },
          { label: "B", text: "11 cars" },
          { label: "C", text: "12 cars" },
          { label: "D", text: "15 cars" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位 Text B 末句線索：「Keeping Car 4 strictly optional while leaving the remaining eleven cars friendly for lively chatter...」。",
            "簡單推算：1 節靜音車廂（Car 4）＋其餘 11 節一般車廂（the remaining eleven cars）＝ 12 節車廂！"
          ],
          conceptBasis: "細節數字推算（1 + 11 = 12）與閱讀細心度檢核。",
          optionAnalysis: {
            A: "錯誤：4 只是第 4 車廂的編號，非總車廂數。",
            B: "錯誤：11 是「其餘（remaining）」一般車廂的數量，漏算了第 4 車廂本身。",
            C: "正確：1 節第 4 車廂加上其餘 11 節，全列車共 12 節車廂。",
            D: "錯誤：誤將編號 4 與 11 直接相加（4 + 11 = 15）。"
          }
        }
      },
      {
        id: "jhe9-u6-s6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖雙文本題組",
        passage: PASSAGES.u6P2,
        stem: "[超綱延伸] What is the columnist's overall tone in Text B regarding the new 'Quiet Car' policy?",
        options: [
          { label: "A", text: "Supportive yet thoughtful, praising the idea while reminding staff to stay welcoming to families." },
          { label: "B", text: "Strongly hostile, demanding that the railway cancel Car 4 immediately." },
          { label: "C", text: "Sarcastic and mocking toward passengers who want to sleep on trains." },
          { label: "D", text: "Completely indifferent because the writer never takes high-speed trains." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "追蹤 Text B 語氣詞：首句「a thoughtful step」（正面肯定）；中段「Still, railway staff will need a clear yet polite way... families should never be made to feel unwelcome」（周全提醒）；末句「strikes the fairest balance for everyone」（高度肯定平衡做法）。",
            "判定整體語氣為「支持肯定且考量周全（Supportive yet thoughtful）」。"
          ],
          conceptBasis: "[超綱延伸] 專欄作者語氣（Tone & Attitude）精準判讀。",
          optionAnalysis: {
            A: "正確：既肯定靜音車廂體貼設計，又周全提醒友善對待親子家庭並維護自願選擇制。",
            B: "錯誤：作者並非敵對反對，反而稱讚這是對所有人最公平的平衡。",
            C: "錯誤：作者認同需要補眠或準備簡報的通勤者需求，毫無諷刺語氣。",
            D: "錯誤：作者身分即為 Frequent Commuter（常搭高鐵的通勤族），且高度關心此政策。"
          }
        }
      }
    ]
  };

  /* ==================== 18 組確定性參數化文法／句構產生器（每單元 3 組：basic / standard / advanced） ==================== */
  var generators = [
    /* ---------- Unit 1 (jh9-1-u1) Gen 1: 現在完成式與 since / for ---------- */
    {
      id: "jhe9-u1-gen1",
      templateId: "jhe9-u1-gen1",
      unitId: "jh9-1-u1",
      title: "現在完成式（have/has + p.p.）與 since / for 基礎配對",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Leo ______ the piano since he was eight years old.", ans: "has played", wrongs: ["played", "plays", "is playing"], reason: "since 引導過去起點子句，主句須用現在完成式，單數主詞 Leo 配 has played。" },
          { stem: "My parents ______ in Taichung for more than twenty years.", ans: "have lived", wrongs: ["lived", "live", "are living"], reason: "for + 一段時間表持續至今，複數主詞 My parents 配 have lived。" },
          { stem: "Have you ______ tried the mango shaved ice at that night market?", ans: "ever", wrongs: ["yet", "since", "ago"], reason: "詢問「是否曾經」的疑問句中，置於主詞後、p.p. 前須用 ever。" },
          { stem: "Mia has already ______ her science report, so she can rest now.", ans: "finished", wrongs: ["finish", "finishing", "finishes"], reason: "現在完成式結構為 have/has + 過去分詞（p.p.），故選 finished。" },
          { stem: "We haven't received the summer camp schedule ______.", ans: "yet", wrongs: ["already", "just", "ever"], reason: "否定句句尾表「尚未」須用副詞 yet。" },
          { stem: "Our English teacher has taught at this junior high school ______ 2018.", ans: "since", wrongs: ["for", "during", "ago"], reason: "2018 為明確過去時間點，表示「自從 2018 年以來」必用 since。" },
          { stem: "The twins have studied Japanese ______ almost three semesters.", ans: "for", wrongs: ["since", "from", "at"], reason: "almost three semesters 為一段時間長度，必用介系詞 for。" },
          { stem: "______ your older brother ever climbed Jade Mountain?", ans: "Has", wrongs: ["Have", "Did", "Does"], reason: "主詞 your older brother 為第三人稱單數且後接過去分詞 climbed，句首助動詞用 Has。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合現在完成式結構或 since / for / 副詞搭配規則。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化現在完成式",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "辨識句中的完成式時間訊號（since / for / ever / already / yet）。",
              t.reason
            ],
            conceptBasis: "現在完成式（have/has + p.p.）與 since / for 基礎配對。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 1 (jh9-1-u1) Gen 2: have been to / gone to / 瞬間動詞轉換 ---------- */
    {
      id: "jhe9-u1-gen2",
      templateId: "jhe9-u1-gen2",
      unitId: "jh9-1-u1",
      title: "have been to / gone to 與瞬間動詞持續改寫",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "A: Is Kevin at home? B: No, he ______ the library to prepare for his math quiz.", ans: "has gone to", wrongs: ["has been to", "has been in", "went to been"], reason: "Kevin 目前不在家（已前往未回），須用 has gone to。" },
          { stem: "I ______ Hualien three times, and I love the coastal bike trail there.", ans: "have been to", wrongs: ["have gone to", "have been in", "am going to"], reason: "表示「曾經去過某地三次（人已回來）」，須用 have been to。" },
          { stem: "Aunt Mei ______ Canada for six years; she teaches music in Vancouver now.", ans: "has been in", wrongs: ["has been to", "has gone to", "has arrived in"], reason: "搭配 for six years 表「持續待在某地長達六年」，須用 has been in。" },
          { stem: "My uncle ______ that blue bicycle since he graduated from college.", ans: "has had", wrongs: ["has bought", "bought", "had bought"], reason: "buy 為瞬間動作不可接 since，持續擁有須改為狀態動詞 have 的完成式 has had。" },
          { stem: "The old stray dog ______ for two months, and the whole neighborhood still misses it.", ans: "has been dead", wrongs: ["has died", "died", "is dying"], reason: "die 為瞬間動作不可配 for two months，持續狀態須改用 has been dead。" },
          { stem: "A: When ______ you ______ this comic book? B: Last Friday afternoon.", ans: "did; buy", wrongs: ["have; bought", "have; had", "do; buy"], reason: "疑問詞 When 詢問明確過去時間點（Last Friday），絕不可用現在完成式，必用過去簡單式 did...buy。" },
          { stem: "How long ______ your cousin ______ away from Taiwan?", ans: "has; been", wrongs: ["has; left", "did; leave", "is; leaving"], reason: "leave 為瞬間動詞不可配 How long，須改為延續狀態 has...been away。" },
          { stem: "Lisa ______ the library novel for ten days; she must return it tomorrow.", ans: "has kept", wrongs: ["has borrowed", "borrowed", "borrows"], reason: "borrow 為瞬間動作不可配 for ten days，持續借閱保留須用 has kept。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」混淆了 been to / gone to / been in、When 過去式或瞬間動詞規則。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化完成式辨析",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "確認說話者目前位置（去過已回／去了未回／待在當地）或檢核是否為瞬間動詞配 for/since。",
              t.reason
            ],
            conceptBasis: "have been to / gone to / been in 與瞬間動詞轉延續狀態。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 1 (jh9-1-u1) Gen 3: [超綱延伸] 過去完成式與完成進行式 ---------- */
    {
      id: "jhe9-u1-gen3",
      templateId: "jhe9-u1-gen3",
      unitId: "jh9-1-u1",
      title: "[超綱延伸] 過去完成式（had + p.p.）與現在完成進行式",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "[超綱延伸] By the time we arrived at the train station, the express train ______ already ______.", ans: "had; left", wrongs: ["has; left", "was; leaving", "did; leave"], reason: "火車開走發生在過去「我們抵達（arrived）」之前，屬「過去的過去」，必用過去完成式 had left。" },
          { stem: "[超綱延伸] Before Mia moved to Taipei in 2022, she ______ in Penghu for ten years.", ans: "had lived", wrongs: ["has lived", "lives", "is living"], reason: "住在澎湖發生在 2022 年搬到台北（moved）之前，須用過去完成式 had lived。" },
          { stem: "[超綱延伸] Look at the puddles on the playground! It ______ heavily for the past two hours.", ans: "has been raining", wrongs: ["had rained", "rained", "rains"], reason: "眼前操場積水且持續過去兩小時至今，強調動作持續不間斷用現在完成進行式 has been raining。" },
          { stem: "[超綱延伸] When the rescue team reached the cabin, the hikers ______ for help since noon.", ans: "had been waiting", wrongs: ["have waited", "are waiting", "wait"], reason: "從中午等到過去救援隊抵達為止，表過去某時點前的持續進行，用過去完成進行式 had been waiting。" },
          { stem: "[超綱延伸] I ______ my best friend since elementary school, and we still text every week.", ans: "have known", wrongs: ["have been knowing", "had known", "am knowing"], reason: "know 為狀態動詞不可用進行式，持續至今須用現在完成式 have known。" },
          { stem: "[超綱延伸] Tom couldn't enter his apartment because he ______ his keys inside the classroom.", ans: "had forgotten", wrongs: ["has forgotten", "forgets", "is forgetting"], reason: "忘記帶鑰匙發生在過去「進不了家門（couldn't enter）」之前，用過去完成式 had forgotten。" },
          { stem: "[超綱延伸] By 8:00 p.m. last night, the students ______ all twenty posters for the school fair.", ans: "had finished", wrongs: ["have finished", "finish", "are finishing"], reason: "By + 過去時間點（last night）表截至當時已完成，須用過去完成式 had finished。" },
          { stem: "[超綱延伸] Why are your hands covered in blue paint? ______ you ______ the scenery all morning?", ans: "Have; been painting", wrongs: ["Had; painted", "Did; paint", "Do; paint"], reason: "解釋眼前（現在）手上沾滿油漆的痕跡，強調整個早上的持續過程用 Have you been painting。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」不符合過去完成式「過去的過去」參照點或狀態動詞不採進行式規則。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階完成式",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先找句中是否有「過去參照點（arrived / moved / couldn't）」決定是否用 had + p.p.，再檢查狀態動詞禁忌。",
              t.reason
            ],
            conceptBasis: "[超綱延伸] 過去完成式（had + p.p.）與現在完成進行式（have/has been V-ing）。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (jh9-1-u2) Gen 1: 被動語態各時態與助動詞 ---------- */
    {
      id: "jhe9-u2-gen1",
      templateId: "jhe9-u2-gen1",
      unitId: "jh9-1-u2",
      title: "被動語態（be + p.p.）各時態與助動詞轉換",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Fresh bread ______ in this small neighborhood bakery every morning at 6:00.", ans: "is baked", wrongs: ["bakes", "was baked", "is baking"], reason: "麵包是被烘烤的，且 every morning 表現在習慣，不可數名詞 bread 配 is baked。" },
          { stem: "The wooden bridge across the river ______ by local craftsmen in 1954.", ans: "was built", wrongs: ["built", "is built", "has built"], reason: "橋是被建造的，且 in 1954 為明確過去時間，單數主詞配 was built。" },
          { stem: "All borrowed library books must ______ before the end of the semester.", ans: "be returned", wrongs: ["return", "returned", "been returned"], reason: "助動詞 must 後方被動公式為 must + be + p.p.，故選 be returned。" },
          { stem: "A brand-new science museum ______ near the harbor next autumn.", ans: "will be opened", wrongs: ["will open be", "was opened", "is opening"], reason: "next autumn 表未來且博物館是被開幕啟用，未來被動為 will be opened。" },
          { stem: "Look! The classroom windows ______ already ______ by the cleaning team.", ans: "have; been cleaned", wrongs: ["have; cleaned", "were; cleaned", "are; cleaning"], reason: "搭配 already 表已經被擦乾淨，現在完成被動為 have/has + been + p.p.。" },
          { stem: "Chinese and English ______ in many international schools around Taipei.", ans: "are spoken", wrongs: ["speak", "is spoken", "spoke"], reason: "兩種語言為複數主詞且是被使用／說的，現在被動用 are spoken。" },
          { stem: "Can these plastic bottles ______ into reusable shopping bags?", ans: "be recycled", wrongs: ["recycle", "recycled", "be recycling"], reason: "助動詞 Can 疑問句被動公式為 Can + S + be + p.p.，故選 be recycled。" },
          { stem: "The sudden earthquake ______ early yesterday morning, waking up the whole town.", ans: "happened", wrongs: ["was happened", "is happened", "has been happened"], reason: "happen 為不及物動詞，絕對沒有被動語態！配 yesterday morning 用過去主動 happened。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」語態錯誤、時態不符，或誤將不及物動詞寫成被動。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化被動語態",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先判斷主詞是主動執行還是被動承受，並排除無被動的不及物動詞（happen / take place）。",
              t.reason
            ],
            conceptBasis: "被動語態（be + p.p.）五大時態與不及物動詞檢核。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (jh9-1-u2) Gen 2: 情緒分詞與感官使役被動還原 to ---------- */
    {
      id: "jhe9-u2-gen2",
      templateId: "jhe9-u2-gen2",
      unitId: "jh9-1-u2",
      title: "情緒分詞（V-ing / V-ed）暨使役感官被動還原 to",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "The young actor was made ______ the difficult scene five times until it looked natural.", ans: "to repeat", wrongs: ["repeat", "repeating", "repeated"], reason: "使役動詞 make 改為被動（be made）時，原本省略的不定詞 to 必須還原，選 to repeat。" },
          { stem: "A stranger was seen ______ the locked bicycle shed right before midnight.", ans: "to enter", wrongs: ["enter", "entered", "enters"], reason: "感官動詞 see 改為被動（be seen）時，原形動詞須還原 to，選 to enter。" },
          { stem: "All the ninth graders were ______ at the unexpected ending of the mystery movie.", ans: "surprised", wrongs: ["surprising", "surprise", "surprises"], reason: "主詞為人（ninth graders）且表「感到驚訝的」，配介系詞 at 須用過去分詞 surprised。" },
          { stem: "Climbing up the steep mountain trail for four hours was truly ______ for the beginners.", ans: "tiring", wrongs: ["tired", "tire", "tires"], reason: "主詞為事件（Climbing up the steep trail），表「令人精疲力竭的」須用 V-ing（tiring）。" },
          { stem: "Is your younger sister interested ______ joining the school robotics club this term?", ans: "in", wrongs: ["by", "at", "with"], reason: "情緒分詞片語「對……感興趣」固定搭配介系詞 in（be interested in）。" },
          { stem: "After eating instant noodles for a whole week, Leo got totally tired ______ them.", ans: "of", wrongs: ["by", "in", "at"], reason: "片語「對……感到厭煩」固定搭配介系詞 of（be/get tired of）。" },
          { stem: "A handmade leather wallet was bought ______ Grandpa on his seventieth birthday.", ans: "for", wrongs: ["to", "by", "of"], reason: "授與動詞 buy 改為「物作主詞」的被動句時，表示「為了某人買」須補介系詞 for。" },
          { stem: "Don't worry—your injured puppy will be taken good care ______ by the clinic nurses.", ans: "of", wrongs: ["by", "for", "with"], reason: "片語動詞 take care of 改為被動語態時，尾端介系詞 of 絕對不可省略。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反被動還原 to、情緒分詞主被動或專屬介系詞搭配規則。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化分詞與進階被動",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查是否為 be made/seen + to V、情緒分詞修飾對象（人 V-ed / 事 V-ing）或專屬介系詞搭配。",
              t.reason
            ],
            conceptBasis: "感官使役被動還原 to、情緒分詞與授與／片語動詞被動。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2 (jh9-1-u2) Gen 3: [超綱延伸] 分詞構句與報導被動句 ---------- */
    {
      id: "jhe9-u2-gen3",
      templateId: "jhe9-u2-gen3",
      unitId: "jh9-1-u2",
      title: "[超綱延伸] 分詞構句（V-ing / p.p.）與報導動詞被動轉換",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "[超綱延伸] ______ from the top of Taipei 101, the city streets look like tiny glowing ribbons.", ans: "Seen", wrongs: ["Seeing", "To seeing", "Saw"], reason: "逗點後主詞 the city streets 是「被從高處俯瞰」，表被動關係，分詞構句必用過去分詞 Seen。" },
          { stem: "[超綱延伸] ______ the dark storm clouds gathering quickly, the hikers hurried back to the shelter.", ans: "Seeing", wrongs: ["Seen", "Saw", "Be seen"], reason: "逗點後主詞 the hikers 是「主動看見」烏雲，表主動關係，分詞構句用現在分詞 Seeing。" },
          { stem: "[超綱延伸] ______ in 1912, the historic red-brick library still welcomes thousands of readers each week.", ans: "Built", wrongs: ["Building", "Build", "To building"], reason: "主詞 the historic red-brick library 是「被建造於 1912 年」，被動分詞構句選 Built。" },
          { stem: "[超綱延伸] ______ with solar panels on its roof, the eco-house cuts its power bill in half.", ans: "Equipped", wrongs: ["Equipping", "Equip", "Be equipped"], reason: "片語 be equipped with 簡化為分詞構句時省去 be 動詞，直接保留過去分詞 Equipped。" },
          { stem: "[超綱延伸] It is widely ______ that regular morning walks improve both mood and memory.", ans: "believed", wrongs: ["believing", "believe", "to believe"], reason: "報導被動句型「It is believed that...（一般認為……）」，選過去分詞 believed。" },
          { stem: "[超綱延伸] The ancient sunken ship is reported ______ near the eastern coral reef.", ans: "to lie", wrongs: ["lying", "lay", "that it lies"], reason: "報導被動主詞提前句型為「S + is reported + to VR」，故選 to lie。" },
          { stem: "[超綱延伸] ______ in plain, everyday English, the guidebook is easy for seventh graders to understand.", ans: "Written", wrongs: ["Writing", "Wrote", "To writing"], reason: "主詞 the guidebook 是「被以淺白英文撰寫」，被動分詞構句用 Written。" },
          { stem: "[超綱延伸] ______ carefully by the rescue vet, the injured sea turtle was finally released into the sea.", ans: "Treated", wrongs: ["Treating", "Treat", "Was treated"], reason: "主詞 the injured sea turtle 是「被獸醫細心治療」，分詞構句保留過去分詞 Treated。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反分詞構句與主句主詞的邏輯語態，或違反報導被動句結構。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化分詞構句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "鎖定逗點後方主句的真正主詞，判斷該主詞與句首動詞呈「主動（V-ing）」或「被動（p.p.）」關係。",
              t.reason
            ],
            conceptBasis: "[超綱延伸] 分詞構句簡化（V-ing vs. p.p.）與報導動詞被動句。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (jh9-1-u3) Gen 1: Wh- 間接問句語序與 Wh- + to V ---------- */
    {
      id: "jhe9-u3-gen1",
      templateId: "jhe9-u3-gen1",
      unitId: "jh9-1-u3",
      title: "間接問句直述語序（Wh- + S + V）與 Wh- + to V",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Could you tell me ______?", ans: "what time the last bus leaves", wrongs: ["what time does the last bus leave", "what time leaves the last bus", "what time did the last bus leaves"], reason: "間接問句須用直述語序「疑問詞 + S + V」，刪除 does 並將三單 -s 還原給 leaves。" },
          { stem: "I have no idea ______ yesterday afternoon.", ans: "where Kevin went", wrongs: ["where did Kevin go", "where went Kevin", "where does Kevin go"], reason: "刪除過去助動詞 did 並將過去式還原為 went，採直述語序 where Kevin went。" },
          { stem: "Do you remember ______?", ans: "how much the concert ticket cost", wrongs: ["how much did the concert ticket cost", "how much cost the concert ticket", "how much does the concert ticket costed"], reason: "間接問句取消助動詞倒裝，直接採 how much + 主詞 + 動詞 cost。" },
          { stem: "Mia didn't know ______ for her grandmother's birthday gift.", ans: "what to buy", wrongs: ["how to buy", "what buying", "why to buy"], reason: "buy 缺少受詞（買什麼），簡化為「疑問詞 + to VR」須選 what to buy。" },
          { stem: "Can you show me ______ this coffee machine properly?", ans: "how to use", wrongs: ["what to use", "how using", "that to use"], reason: "use 後方已有受詞 this coffee machine，表「如何使用」須用 how to use。" },
          { stem: "Nobody in the classroom knew ______ the window during recess.", ans: "who broke", wrongs: ["who did break", "whom broke", "who was break"], reason: "疑問詞 who 本身即主詞，語序直接維持 who + 動詞 broke。" },
          { stem: "Please ask the guide ______ the night train will arrive in Hualien.", ans: "when", wrongs: ["what", "who", "which"], reason: "後方子句主述完整且詢問抵達時間，引導詞選 when。" },
          { stem: "It is clear ______ regular practice helps students speak more fluently.", ans: "that", wrongs: ["what", "which", "whether"], reason: "虛主詞 It is clear 後接完整陳述事實子句，必用連接詞 that。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」保留了直接問句倒裝語序，或誤用疑問詞／不定詞搭配。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化間接問句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "確認間接問句是否取消倒裝（Wh- + S + V）並還原動詞時態，或檢核 Wh- + to V 是否缺受詞。",
              t.reason
            ],
            conceptBasis: "Wh- 間接問句直述語序與疑問詞 + to V 簡化。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (jh9-1-u3) Gen 2: whether / if 位置禁忌與雙 if 時態 ---------- */
    {
      id: "jhe9-u3-gen2",
      templateId: "jhe9-u3-gen2",
      unitId: "jh9-1-u3",
      title: "whether / if 禁用界線與 if「是否 vs. 如果」時態決戰",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Our outdoor picnic depends on ______ it stops raining before noon.", ans: "whether", wrongs: ["if", "that", "what"], reason: "介系詞 on 後方表「是否」絕對不可用 if，只能用 whether。" },
          { stem: "Ken hasn't decided ______ to join the basketball team or the debate club.", ans: "whether", wrongs: ["if", "that", "which"], reason: "緊接不定詞 to V（whether to V）表「是否要……」，只能用 whether。" },
          { stem: "______ or not we win the trophy, we will celebrate our teamwork tonight.", ans: "Whether", wrongs: ["If", "That", "What"], reason: "置於句首且緊接 or not，必須使用 Whether。" },
          { stem: "I don't know if Aunt Lisa ______ us next Sunday. If she ______, we'll make dumplings.", ans: "will visit; visits", wrongs: ["visits; will visit", "will visit; will visit", "visited; visits"], reason: "前 if =「是否」（名詞子句配未來式 will visit）；後 if =「如果」（條件副詞子句現在式代未來 visits）。" },
          { stem: "Ask Ben if he ______ free tomorrow evening. If he ______, invite him to the movie.", ans: "will be; is", wrongs: ["is; will be", "will be; will be", "was; is"], reason: "名詞子句 if 表「是否」用未來式 will be；條件子句 If 表「如果」用現在式 is。" },
          { stem: "______ the museum stays open on national holidays is still unclear.", ans: "Whether", wrongs: ["If", "That", "What"], reason: "名詞子句置於句首當主詞表「是否」，只能用 Whether（禁用 If）。" },
          { stem: "Where ______ she bought that handmade notebook?", ans: "do you think", wrongs: ["you think", "are you think", "think you"], reason: "think / believe 接間接問句時，疑問詞 Where 拉至句首，中間插入 do you think。" },
          { stem: "Please check ______ the train tickets are still available for Friday night.", ans: "whether", wrongs: ["what", "which", "who"], reason: "後方子句結構完整且表「是否仍有票」，選 whether（或 if）。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反 whether 專屬位置禁區或混淆了 if「是否／如果」時態。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化whether與if",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先確認是否觸發 whether 四大禁區（句首／介系詞後／or not 前／to V 前），或辨別 if 詞性。",
              t.reason
            ],
            conceptBasis: "whether 與 if 四大禁區暨雙 if 時態判別。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3 (jh9-1-u3) Gen 3: [超綱延伸] 複合關代 what 與同位語子句 ---------- */
    {
      id: "jhe9-u3-gen3",
      templateId: "jhe9-u3-gen3",
      unitId: "jh9-1-u3",
      title: "[超綱延伸] 複合關代 what vs. 連接詞 that 與同位語子句",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "[超綱延伸] ______ impressed the judges most was the student's calm voice during the debate.", ans: "What", wrongs: ["That", "Which", "Whether"], reason: "主詞子句缺少主詞（___ impressed the judges）且無先行詞，須選複合關代 What。" },
          { stem: "[超綱延伸] ______ the small rural team reached the national finals amazed everyone in town.", ans: "That", wrongs: ["What", "If", "Which"], reason: "後方子句主述完整（the small rural team reached the finals）且置於句首陳述事實，必用 That。" },
          { stem: "[超綱延伸] The news ______ our school band won first prize spread across the campus in minutes.", ans: "that", wrongs: ["which", "what", "where"], reason: "抽象名詞 The news 後接完整子句說明內容，屬同位語名詞子句，必用 that（禁用 which）。" },
          { stem: "[超綱延伸] Please write down ______ you notice when the vinegar mixes with baking soda.", ans: "what", wrongs: ["that", "whether", "which"], reason: "動詞 notice 缺少受詞且前方無先行詞，選 what (= the things that)。" },
          { stem: "[超綱延伸] The fact ______ plastic takes centuries to break down worries marine biologists.", ans: "that", wrongs: ["which", "what", "if"], reason: "The fact 後接完整子句說明事實內容，屬同位語子句，只能用 that。" },
          { stem: "[超綱延伸] What matters most before the exam ______ getting enough sleep every night.", ans: "is", wrongs: ["are", "were", "be"], reason: "What 引導的名詞子句作主詞且表單一概念時，主要動詞用單數 is。" },
          { stem: "[超綱延伸] We cannot ignore the belief ______ daily reading builds stronger writing skills.", ans: "that", wrongs: ["which", "what", "who"], reason: "the belief 後接完整子句解釋信念內容，為同位語名詞子句，必用 that。" },
          { stem: "[超綱延伸] She donated ______ she had saved from her weekend jobs to the animal shelter.", ans: "what", wrongs: ["that", "whether", "why"], reason: "saved 缺少受詞且前方無先行詞，表示「她所存下來的錢」，選複合關代 what。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反 what（缺主受詞）與 that（完整子句／同位語）的結構判準。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化what與同位語",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查空格後方子句缺不缺主詞／受詞：缺主受詞用 what，主述完整且補述抽象名詞（fact/news/belief）用 that。",
              t.reason
            ],
            conceptBasis: "[超綱延伸] 複合關代 what 與同位語名詞子句（the fact/news that...）。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (jh9-2-u1) Gen 1: 主格關代與介系詞片語後位修飾 ---------- */
    {
      id: "jhe9-u4-gen1",
      templateId: "jhe9-u4-gen1",
      unitId: "jh9-2-u1",
      title: "主格關代（who / which / that）、動詞單複數與介系詞後位修飾",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "The student who ______ in the front row asks the sharpest questions in science class.", ans: "sits", wrongs: ["sit", "sitting", "are sitting"], reason: "先行詞 The student 為單數，主格關代 who 後方動詞須配單數 sits。" },
          { stem: "The bikes which ______ parked outside the gym belong to the soccer team.", ans: "are", wrongs: ["is", "was", "has"], reason: "先行詞 The bikes 為複數，主格關代 which 後方須配複數動詞 are。" },
          { stem: "Do you know the lady ______ a bright yellow raincoat standing by the bus stop?", ans: "in", wrongs: ["with", "on", "who"], reason: "表「穿著某衣物或顏色」作名詞後位修飾，介系詞必用 in。" },
          { stem: "The boy ______ curly hair and round glasses is our class president.", ans: "with", wrongs: ["in", "on", "which"], reason: "表「有著某身體特徵或配戴眼鏡」作後位修飾，介系詞必用 with。" },
          { stem: "The cafe ______ sells handmade lemon pies near the station is always crowded.", ans: "which", wrongs: ["who", "whose", "whom"], reason: "先行詞 The cafe 為事物且子句缺主詞，選主格關代 which（或 that）。" },
          { stem: "The woman with three energetic puppies ______ walking slowly along the river.", ans: "is", wrongs: ["are", "were", "have"], reason: "括號剝離介系詞片語 (with three energetic puppies) 後，真主詞為單數 The woman，配單數 is。" },
          { stem: "The tourists who ______ visiting Tainan for the first time loved the beef soup.", ans: "were", wrongs: ["was", "is", "has"], reason: "先行詞 The tourists 為複數且搭配過去式 loved，選複數過去 be 動詞 were。" },
          { stem: "Look at the wooden bench ______ the big banyan tree—that's where Grandpa reads.", ans: "under", wrongs: ["with", "who", "which"], reason: "後方為名詞片語 the big banyan tree 表空間位置「在大榕樹下」，用介系詞 under。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反先行詞人／物配對、主詞動詞單複數一致或 in / with 穿著特徵區分。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化關係子句基礎",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先括號標出修飾成分，確認先行詞是人還是物、單數還是複數，並區分穿衣用 in、特徵用 with。",
              t.reason
            ],
            conceptBasis: "主格關代（who / which）、主詞動詞一致與介系詞片語後位修飾。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (jh9-2-u1) Gen 2: 受格省略、whose 與限定用 that ---------- */
    {
      id: "jhe9-u4-gen2",
      templateId: "jhe9-u4-gen2",
      unitId: "jh9-2-u1",
      title: "所有格 whose、限定必用 that 與受格關代去冗詞",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Look at the hiker and his golden retriever ______ are resting beside the waterfall.", ans: "that", wrongs: ["who", "which", "whose"], reason: "先行詞同時包含「人（hiker）與動物（dog）」，關係代名詞限定只能用 that。" },
          { stem: "This is the most touching documentary ______ I have ever watched in class.", ans: "that", wrongs: ["which", "who", "what"], reason: "先行詞前有最高級 the most touching，限定關係子句標準選用 that。" },
          { stem: "We visited an elderly painter ______ watercolors are displayed in the city gallery.", ans: "whose", wrongs: ["who", "which", "that"], reason: "painter 與後方名詞 watercolors 具「所屬關係（他的水彩畫）」，須用所有格關代 whose。" },
          { stem: "Who is the girl ______ won the national speech contest last month?", ans: "that", wrongs: ["who", "which", "whose"], reason: "疑問句開頭已有 Who，為避免重複，關係代名詞須改用 that。" },
          { stem: "The only book ______ survived the flood was Grandfather's handwritten recipe notebook.", ans: "that", wrongs: ["which", "who", "what"], reason: "先行詞前有唯一限定詞 the only，關係代名詞須選用 that。" },
          { stem: "They moved into an old stone cottage ______ roof was covered with bright green moss.", ans: "whose", wrongs: ["which", "that", "who"], reason: "cottage 與 roof 具所屬關係（小屋的屋頂），指物所有格一樣用 whose。" },
          { stem: "The handmade scarf ______ yesterday afternoon keeps my neck warm in the wind.", ans: "Mom knitted", wrongs: ["Mom knitted it", "which Mom knitted it", "who Mom knitted"], reason: "受格關代 which/that 可省略，且子句動詞 knitted 後絕對不可重複多寫受詞 it！" },
          { stem: "All ______ you need for this watercolor class is a clean brush and a cup of water.", ans: "that", wrongs: ["which", "who", "what"], reason: "先行詞為不定代名詞 All，關係代名詞限定只能用 that。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反限定用 that 條件、whose 所有格結構或受格關代禁重複受詞規則。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化進階關代",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查五大限定用 that 條件（人+物／最高級／the only／All／Who 問句）、whose 所有格或受格冗詞 it。",
              t.reason
            ],
            conceptBasis: "所有格關代 whose、限定用 that 五條件與受格關代省略。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4 (jh9-2-u1) Gen 3: [超綱延伸] 非限定關代與介系詞+關代 / where ---------- */
    {
      id: "jhe9-u4-gen3",
      templateId: "jhe9-u4-gen3",
      unitId: "jh9-2-u1",
      title: "[超綱延伸] 非限定關係子句（, which）與介系詞 + whom / which / where",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "[超綱延伸] Sun Moon Lake, ______ sits in the heart of Nantou, attracts cyclists from all over Asia.", ans: "which", wrongs: ["that", "where", "what"], reason: "專有名詞後接逗點構成非限定關係子句且缺主詞，必用 which（逗點後絕對禁用 that）。" },
          { stem: "[超綱延伸] Ben practiced his speech every evening, ______ helped him win first place.", ans: "which", wrongs: ["that", "what", "who"], reason: "逗點後 , which 指代前面「每天練習演講」整件事實，絕不可用 that。" },
          { stem: "[超綱延伸] The professor to ______ I sent my science fair report replied within two hours.", ans: "whom", wrongs: ["who", "that", "which"], reason: "介系詞 to 緊接在關代前且先行詞為人（professor），只能用受格 whom（禁用 who / that）。" },
          { stem: "[超綱延伸] This is the quiet mountain village in ______ my grandmother grew up.", ans: "which", wrongs: ["that", "where", "what"], reason: "介系詞 in 提前至關代前且指物／地點，只能用 in which（禁用 in that 或 in where）。" },
          { stem: "[超綱延伸] This is the quiet mountain village ______ my grandmother grew up.", ans: "where", wrongs: ["which", "that", "whose"], reason: "後方子句 my grandmother grew up 完整無介系詞 in，須用關係副詞 where (= in which)。" },
          { stem: "[超綱延伸] This is the quiet mountain village ______ my family visited during Lunar New Year.", ans: "which", wrongs: ["where", "when", "what"], reason: "及物動詞 visited 缺少受詞（參觀村莊），雖先行詞是地點仍須用受格關代 which（不可用 where）。" },
          { stem: "[超綱延伸] My uncle, ______ works as a marine biologist in Penghu, sent us coral photos.", ans: "who", wrongs: ["that", "whom", "which"], reason: "逗點後非限定關係子句指人且作主詞，只能用 who（禁用 that）。" },
          { stem: "[超綱延伸] The sudden rain canceled our sports day, which ______ all the ninth graders.", ans: "disappointed", wrongs: ["disappoint", "are disappointing", "were disappointed"], reason: ", which 指代前面整個事件視為單數主詞，且主動使學生失望，用過去主動 disappointed。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反逗點／介系詞禁用 that，或混淆了 which（缺受詞）與 where（完整子句）。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化非限定關代",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查逗點與介系詞（一律禁 that），並核對地點子句缺不缺受詞（缺用 which，完整用 where）。",
              t.reason
            ],
            conceptBasis: "[超綱延伸] 非限定關係子句（, who / , which）、介系詞 + whom/which 與 where。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (jh9-2-u2) Gen 1: 對等連接詞與倒裝附和句 ---------- */
    {
      id: "jhe9-u5-gen1",
      templateId: "jhe9-u5-gen1",
      unitId: "jh9-2-u2",
      title: "四大對等連接詞（複數 vs. 就近原則）與 so / neither 倒裝附和",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Both Mia and her twin sister ______ going to join the summer orchestra camp.", ans: "are", wrongs: ["is", "was", "has"], reason: "Both A and B 永遠視為複數主詞，故選複數動詞 are。" },
          { stem: "Neither the coach nor the players ______ ready to give up before the final whistle.", ans: "were", wrongs: ["was", "is", "has been"], reason: "Neither A nor B 遵守就近原則，緊鄰動詞的 the players 為複數，選 were。" },
          { stem: "Either the twins or their older brother ______ responsible for feeding the cat tonight.", ans: "is", wrongs: ["are", "were", "have"], reason: "Either A or B 遵守就近原則，緊鄰動詞的 their older brother 為單數，選 is。" },
          { stem: "Not only the students but also the homeroom teacher ______ looking forward to the trip.", ans: "is", wrongs: ["are", "were", "have"], reason: "Not only A but also B 遵守就近原則，緊鄰動詞的 the homeroom teacher 為單數，選 is。" },
          { stem: "Kevin has already finished his English essay, and ______.", ans: "so has Amy", wrongs: ["so Amy has", "so does Amy", "neither has Amy"], reason: "前句為肯定現在完成式（has finished），肯定倒裝附和須呼應助動詞 has → so has Amy。" },
          { stem: "I didn't stay up late last night, and ______.", ans: "neither did Leo", wrongs: ["neither didn't Leo", "so did Leo", "neither was Leo"], reason: "前句為否定過去一般動詞（didn't stay），否定倒裝附和用 neither + 肯定助動詞 did + Leo。" },
          { stem: "My sister can't swim across the deep pool, and I can't, ______.", ans: "either", wrongs: ["too", "neither", "so"], reason: "否定附和置於直述否定句尾（I can't, ____）須用 either。" },
          { stem: "Lisa enjoys hiking on weekends, and ______.", ans: "so do her parents", wrongs: ["so does her parents", "so are her parents", "neither do her parents"], reason: "前句為肯定現在一般動詞 enjoys，新主詞 her parents 為複數，肯定倒裝選 so do her parents。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反對等連接詞單複數規則，或倒裝附和助動詞／正反極性錯誤。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化對等與附和",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "確認 both...and 必複數、其餘三組看緊鄰主詞 B；附和句先判前句肯定／否定，再對齊助動詞種類。",
              t.reason
            ],
            conceptBasis: "成對對等連接詞就近原則與 so / neither 倒裝附和句。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (jh9-2-u2) Gen 2: 附加問句與隱形否定字陷阱 ---------- */
    {
      id: "jhe9-u5-gen2",
      templateId: "jhe9-u5-gen2",
      unitId: "jh9-2-u2",
      title: "附加問句（隱形否定字、祈使句、Let's 與 have 詞性辨析）",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Your brother seldom eats spicy noodles, ______?", ans: "does he", wrongs: ["doesn't he", "is he", "isn't he"], reason: "前句含隱形否定副詞 seldom 視為否定，一般動詞 eats 配肯定附加問句 does he。" },
          { stem: "There is little orange juice left in the fridge, ______?", ans: "is there", wrongs: ["isn't there", "is it", "isn't it"], reason: "little（幾乎沒有）具否定意，There is 句型配肯定附加問句 is there。" },
          { stem: "Let's visit the lantern festival together after dinner, ______?", ans: "shall we", wrongs: ["will you", "don't we", "aren't we"], reason: "Let's 開頭（包含聽者的提議），附加問句固定用 shall we。" },
          { stem: "Don't forget to lock the classroom windows before leaving, ______?", ans: "will you", wrongs: ["do you", "shall we", "won't you"], reason: "否定祈使句（Don't...）附加問句固定使用 will you。" },
          { stem: "Ben has a brand-new electric scooter, ______?", ans: "doesn't he", wrongs: ["hasn't he", "does he", "isn't he"], reason: "句中 has 為一般實義動詞「擁有」（非完成式助動詞），附加問句必用 doesn't he。" },
          { stem: "Ben has already returned the library books, ______?", ans: "hasn't he", wrongs: ["doesn't he", "has he", "didn't he"], reason: "句中 has + returned 為現在完成式助動詞，前肯後否必用 hasn't he。" },
          { stem: "I am the last speaker on today's schedule, ______?", ans: "aren't I", wrongs: ["amn't I", "am I", "isn't I"], reason: "肯定句 I am... 的標準附加問句為特例 aren't I。" },
          { stem: "A: You didn't break Mom's favorite teacup, did you? B: ______. The cat knocked it off the table.", ans: "No, I didn't", wrongs: ["Yes, I didn't", "No, I did", "Yes, I did"], reason: "客觀事實為「我沒打破（是貓弄倒的）」，事實為否定必答 No, I didn't。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」忽略了隱形否定字、特殊句型（Let's/祈使句/I am）或 have 詞性差別。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化附加問句",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "檢查前句是否含隱形否定字（seldom / rarely / little / few）、是否為 Let's / 祈使句 / I am，並分辨 have 詞性。",
              t.reason
            ],
            conceptBasis: "附加問句正反極性、隱形否定字與特殊句型。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5 (jh9-2-u2) Gen 3: [超綱延伸] 分裂強調句與否定副詞句首倒裝 ---------- */
    {
      id: "jhe9-u5-gen3",
      templateId: "jhe9-u5-gen3",
      unitId: "jh9-2-u2",
      title: "[超綱延伸] It is...that 分裂強調句與否定副詞置句首倒裝",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "[超綱延伸] It was in this small coastal town ______ my grandparents met sixty years ago.", ans: "that", wrongs: ["where", "which", "when"], reason: "分裂強調句（It was + 地點 + that...）拿掉 It was 與 that 仍成完整句，強調地點仍必用 that（禁用 where）。" },
          { stem: "[超綱延伸] Not only ______ the math contest, but she also broke the school speed record.", ans: "did Mia win", wrongs: ["Mia won", "won Mia", "does Mia won"], reason: "否定副詞片語 Not only 置於句首須觸發助動詞倒裝，對應過去式 broke 選 did Mia win。" },
          { stem: "[超綱延伸] Never ______ such a brilliant meteor shower in my entire life.", ans: "have I seen", wrongs: ["I have seen", "did I saw", "I saw"], reason: "否定副詞 Never 置於句首，現在完成式助動詞 have 須提前倒裝至主詞 I 之前。" },
          { stem: "[超綱延伸] Seldom ______ late for morning volleyball practice, even on freezing rainy days.", ans: "is Kevin", wrongs: ["Kevin is", "does Kevin", "Kevin does"], reason: "否定副詞 Seldom 置於句首，原句動詞為 be 動詞（is late），直接將 is 提前倒裝為 is Kevin。" },
          { stem: "[超綱延伸] It was on a rainy Friday evening ______ the stray cat wandered into the bookstore.", ans: "that", wrongs: ["when", "which", "what"], reason: "分裂強調句強調時間片語（on a rainy Friday evening），連接詞必用 that（禁用 when）。" },
          { stem: "[超綱延伸] Little ______ how much effort his parents had put into preparing the surprise party.", ans: "did Leo know", wrongs: ["Leo knew", "knew Leo", "does Leo knew"], reason: "表「一點也不」的否定副詞 Little 置於句首，過去式須助動詞倒裝為 did Leo know。" },
          { stem: "[超綱延伸] It was ______ that repaired the broken microphone ten minutes before the concert.", ans: "the sound engineer", wrongs: ["because the engineer", "in the engineer", "what the engineer"], reason: "It was + 主詞 + that + 動詞，空格須填入可作 repaired 主詞的名詞片語 the sound engineer。" },
          { stem: "[超綱延伸] Not only ______ fluent English, but he also teaches sign language on weekends.", ans: "does our coach speak", wrongs: ["our coach speaks", "speaks our coach", "is our coach speak"], reason: "Not only 置於句首且後半句為現在式 teaches，前半句須採現在式助動詞倒裝 does our coach speak。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」違反分裂強調句必用 that（禁 where/when）或句首否定副詞助動詞倒裝規則。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化強調與倒裝",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "若為 It is/was... 測試刪掉 It is/was 與空格是否成完整句（必選 that）；若句首為 Not only/Never/Seldom/Little 則採「助動詞/be + S + V」倒裝。",
              t.reason
            ],
            conceptBasis: "[超綱延伸] 分裂強調句（It is...that...）與否定副詞置句首倒裝。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (jh9-2-u3) Gen 1: 會考克漏字轉折與邏輯訊號詞 ---------- */
    {
      id: "jhe9-u6-gen1",
      templateId: "jhe9-u6-gen1",
      unitId: "jh9-2-u3",
      title: "會考克漏字邏輯轉折訊號詞（However / Therefore / Instead / Besides）",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "The trail looked short on the map. ______, the steep stone steps took us nearly two hours to climb.", ans: "However", wrongs: ["Therefore", "For example", "Besides"], reason: "前句「地圖看起來很短」與後句「實際爬了將近兩小時」呈明顯轉折，句首接逗點選 However。" },
          { stem: "Mia didn't spend her prize money on video games. ______, she donated half of it to an animal shelter.", ans: "Instead", wrongs: ["Therefore", "Although", "Because"], reason: "前句否定做 A（沒買電玩），後句改做替代方案 B（捐給收容所），句首選 Instead。" },
          { stem: "Heavy fog closed the airport runway early this morning. ______, three flights to Kinmen were delayed.", ans: "Therefore", wrongs: ["However", "Instead", "Although"], reason: "濃霧封閉跑道是因、班機延誤是果，表因果推論選 Therefore。" },
          { stem: "Riding a bike to school saves bus fare. ______, it gives teenagers thirty minutes of daily exercise.", ans: "Besides", wrongs: ["However", "Instead", "Although"], reason: "前句省車錢、後句增加運動量，屬同向正面優點遞進補充，選 Besides。" },
          { stem: "Many Taiwanese snacks use sweet potatoes—______, fried sweet potato balls and taro-ball soup.", ans: "for example", wrongs: ["however", "therefore", "instead"], reason: "後方列舉地瓜球與芋圓湯作為具體實例，選 for example。" },
          { stem: "______ the museum ticket was slightly expensive, the interactive space show was worth every dollar.", ans: "Although", wrongs: ["However", "Despite", "Therefore"], reason: "空格後方為完整讓步子句（the museum ticket was...），須選從屬連接詞 Although。" },
          { stem: "______ the sudden afternoon shower, the outdoor night market remained lively and crowded.", ans: "Despite", wrongs: ["Although", "However", "Because"], reason: "空格後方僅為名詞片語 the sudden afternoon shower（無動詞），表讓步必用介系詞 Despite。" },
          { stem: "The train arrived twenty minutes late; ______, we still caught the ferry to Xiaoliuqiu.", ans: "however", wrongs: ["therefore", "because", "although"], reason: "分號與逗點之間表轉折對比（「然而我們仍趕上了渡輪」），選轉折副詞 however。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」語意邏輯不符，或違反連接詞／介系詞／副詞之標點與詞性規範。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化克漏字訊號",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先判前後句邏輯（轉折／因果／替代／補充），再看空格後方是逗點、名詞片語還是完整子句。",
              t.reason
            ],
            conceptBasis: "會考克漏字轉折、因果與讓步訊號詞判別。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (jh9-2-u3) Gen 2: 語境猜生字（Context Clues）實戰 ---------- */
    {
      id: "jhe9-u6-gen2",
      templateId: "jhe9-u6-gen2",
      unitId: "jh9-2-u3",
      title: "會考閱讀語境猜字（Context Clues）反義／因果／舉例線索",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var items = [
          { stem: "Unlike his talkative older sister, Ken is quite 'reticent' and rarely speaks during group discussions. What does 'reticent' mean?", ans: "Quiet and not inclined to talk much", wrongs: ["Loud and eager to argue", "Always late for class", "Careless with money"], reason: "由反義線索 Unlike his talkative older sister 與後文 rarely speaks，明確推知 reticent 意為「沉默寡言的」。" },
          { stem: "Because the old glass vase was extremely 'fragile,' Mom wrapped it in three layers of soft newspaper before moving. What does 'fragile' mean?", ans: "Easily broken or damaged", wrongs: ["Too heavy to lift", "Completely waterproof", "Made of solid iron"], reason: "由因果線索「包了三層軟報紙才敢搬運」推知 fragile 意為「易碎的」。" },
          { stem: "After hiking twelve kilometers without lunch, the scouts were 'famished' and finished two large pots of soup in minutes. What does 'famished' mean?", ans: "Extremely hungry", wrongs: ["Deeply bored", "Slightly sleepy", "Very angry"], reason: "健行 12 公里沒吃午餐且幾分鐘喝光兩大鍋湯，明確推知 famished 意為「極度飢餓的」。" },
          { stem: "Solar energy is a 'renewable' resource—that is, nature keeps supplying sunlight every day without running out. What does 'renewable' mean?", ans: "Able to be naturally replaced and never used up", wrongs: ["Too dangerous to use near homes", "Found only deep underground", "Banned by modern scientists"], reason: "由破折號定義線索 that is, nature keeps supplying... without running out 直接推知為「可再生的」。" },
          { stem: "Instead of throwing away worn-out jeans, Amy is very 'thrifty' and sews old denim into sturdy pencil cases. What does 'thrifty' mean?", ans: "Careful about saving money and avoiding waste", wrongs: ["Wasteful and fond of shopping", "Afraid of using scissors", "Unwilling to share with friends"], reason: "不亂丟舊牛仔褲反而改做成鉛筆盒，正面線索顯示 thrifty 意為「節儉惜物的」。" },
          { stem: "The mountain road became 'hazardous' after the landslide, so police closed it immediately to keep drivers safe. What does 'hazardous' mean?", ans: "Full of danger and risk", wrongs: ["Smooth and freshly paved", "Famous for scenic views", "Wide enough for tour buses"], reason: "土石流後警方為保護駕駛安全立刻封路，推知 hazardous 意為「危險的」。" },
          { stem: "Though the math puzzle looked 'daunting' at first glance, breaking it into three small steps made it surprisingly simple. What does 'daunting' mean?", ans: "Intimidating and seemingly very difficult", wrongs: ["Too easy to be interesting", "Written in colorful ink", "Finished in two seconds"], reason: "由轉折 Though... made it surprisingly simple 反推，起初看起來是「令人生畏、看似艱難的」。" },
          { stem: "Our science teacher gave a 'concise' summary—using just four clear sentences to explain the entire chapter. What does 'concise' mean?", ans: "Short, clear, and to the point", wrongs: ["Long and confusing", "Full of funny jokes", "Impossible to hear"], reason: "由破折號補充「只用四句清楚的話就講完整章」推知 concise 意為「簡明扼要的」。" }
        ];
        var t = items[v % items.length];
        var wrongs = t.wrongs.map(function (w) {
          return { text: w, analysis: "錯誤：「" + w + "」與上下文的反義、因果或定義線索互相矛盾。" };
        });
        var built = buildOptions({ text: t.ans, analysis: "正確：" + t.reason }, wrongs, v);
        return {
          id: this.templateId + "-v" + (v + 1),
          templateId: this.templateId,
          unitId: this.unitId,
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化語境猜字",
          stem: t.stem,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "鎖定句中的語境線索（Unlike 反義、Because 因果、破折號定義或 Though 轉折）並判斷詞義正負向。",
              t.reason
            ],
            conceptBasis: "會考語境猜字（Context Clues）四大線索實戰。",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6 (jh9-2-u3) Gen 3: [超綱延伸] 票價折扣驗算與作者態度判讀 ---------- */
    {
      id: "jhe9-u6-gen3",
      templateId: "jhe9-u6-gen3",
      unitId: "jh9-2-u3",
      title: "[超綱延伸] 圖表折扣驗算與作者態度（Tone）進階判讀",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var basePrices = [200, 300, 400, 500];
        var discounts = [10, 20, 25, 30];
        if (v % 2 === 0) {
          var p = basePrices[(v / 2) % basePrices.length];
          var d = discounts[Math.floor(v / 2) % discounts.length];
          var paid = Math.round(p * (100 - d) / 100);
          var wrongDiscountAmt = Math.round(p * d / 100);
          var wrongPlus = p + wrongDiscountAmt;
          var wrongHalf = Math.round(p * 0.5);
          if (wrongHalf === paid) wrongHalf = paid + 20;
          if (wrongDiscountAmt === paid) wrongDiscountAmt = paid - 20;
          var stem = "[超綱延伸] A museum ticket originally costs NT$" + p + ". A weekday coupon offers '" + d + "% off' for students. How much does a student pay for ONE ticket on Wednesday?";
          var reason = d + "% off 表示減去 " + d + "%（即實付 " + (100 - d) + "%）：" + p + " × " + ((100 - d) / 100) + " = NT$" + paid + "。";
          var built = buildOptions(
            { text: "NT$" + paid, analysis: "正確：" + reason },
            [
              { text: "NT$" + wrongDiscountAmt, analysis: "錯誤：NT$" + wrongDiscountAmt + " 是「折抵掉的金額」（誤把 " + d + "% off 當成只付 " + d + "%）。" },
              { text: "NT$" + wrongPlus, analysis: "錯誤：折扣應減價而非加價。" },
              { text: "NT$" + wrongHalf, analysis: "錯誤：金額與 " + d + "% off 折扣計算結果不符。" }
            ],
            v
          );
          return {
            id: this.templateId + "-v" + (v + 1),
            templateId: this.templateId,
            unitId: this.unitId,
            questionType: "parametric",
            difficulty: "advanced",
            isExtended: true,
            sourceTag: "參數化圖表折扣驗算",
            stem: stem,
            options: built.options,
            answer: built.answer,
            explanation: {
              steps: [
                "確認週三（Wednesday）符合 weekday 平日優惠資格。",
                reason
              ],
              conceptBasis: "[超綱延伸] 英文折扣標示（X% off）精準換算與條件檢核。",
              optionAnalysis: built.optionAnalysis
            }
          };
        } else {
          var toneItems = [
            { stem: "[超綱延伸] An article praises electric buses for cutting city smog, yet warns that battery recycling rules must improve before fleets expand. What is the author's tone?", ans: "Balanced and cautious", wrongs: ["Furious and mocking", "Completely indifferent", "Blindly enthusiastic"], reason: "同時肯定減碳優點並提醒電池回收規範，屬於客觀平衡且審慎（Balanced and cautious）。" },
            { stem: "[超綱延伸] A science column presents rainfall statistics from 1980 to 2025 without blaming any group or expressing personal emotion. What is the author's tone?", ans: "Objective and informative", wrongs: ["Sarcastic and angry", "Playful and humorous", "Fearful and panicked"], reason: "單純陳述 45 年降雨統計且不帶個人情緒，屬客觀中立資訊型（Objective and informative）。" },
            { stem: "[超綱延伸] An editorial argues that cutting school music classes to add more test drills is 'a shortsighted mistake that drains students' joy.' What is the author's attitude toward cutting music classes?", ans: "Strongly critical", wrongs: ["Warmly supportive", "Neutral and undecided", "Amused and entertained"], reason: "使用 shortsighted mistake（短視的錯誤）與 drains joy 等強烈負評詞，立場為明確批評（Strongly critical）。" },
            { stem: "[超綱延伸] A community newsletter celebrates ninth graders who planted 200 coastal trees and urges readers to join next month's planting day. What is the author's tone?", ans: "Encouraging and supportive", wrongs: ["Doubtful and skeptical", "Cold and indifferent", "Bitter and regretful"], reason: "讚揚種樹行動並號召讀者參與，屬於正面鼓勵與支持（Encouraging and supportive）。" }
          ];
          var ti = toneItems[Math.floor(v / 2) % toneItems.length];
          var tWrongs = ti.wrongs.map(function (w) {
            return { text: w, analysis: "錯誤：「" + w + "」與文本中形容詞及作者論證方向不符。" };
          });
          var tBuilt = buildOptions({ text: ti.ans, analysis: "正確：" + ti.reason }, tWrongs, v);
          return {
            id: this.templateId + "-v" + (v + 1),
            templateId: this.templateId,
            unitId: this.unitId,
            questionType: "parametric",
            difficulty: "advanced",
            isExtended: true,
            sourceTag: "參數化作者語氣判讀",
            stem: ti.stem,
            options: tBuilt.options,
            answer: tBuilt.answer,
            explanation: {
              steps: [
                "抓出題幹中的評價性形容詞與轉折詞（yet / warns / shortsighted / celebrates），排除極端或不符語氣。",
                ti.reason
              ],
              conceptBasis: "[超綱延伸] 高中先修作者語氣與態度（Tone & Attitude）精準判讀。",
              optionAnalysis: tBuilt.optionAnalysis
            }
          };
        }
      }
    }
  ];

  window.JH_ENGLISH_EXTRA_G9 = {
    gradeId: "jh9",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
