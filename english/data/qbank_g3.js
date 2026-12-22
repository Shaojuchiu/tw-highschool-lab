(function () {
  var LABELS = ["A", "B", "C", "D"];

  function makeMCQ(gen, variantIndex, cfg) {
    var ansIdx = variantIndex % 4;
    var dList = cfg.distractors.slice(0, 3);
    var shift = Math.floor(variantIndex / 4) % 3;
    var rotated = [
      dList[shift % 3],
      dList[(shift + 1) % 3],
      dList[(shift + 2) % 3]
    ];
    var slots = [];
    var dPtr = 0;
    for (var i = 0; i < 4; i++) {
      if (i === ansIdx) {
        slots.push({ text: cfg.correctText, reason: cfg.correctReason });
      } else {
        slots.push(rotated[dPtr++]);
      }
    }
    var options = [];
    var optionAnalysis = {};
    for (var j = 0; j < 4; j++) {
      options.push({ label: LABELS[j], text: slots[j].text });
      optionAnalysis[LABELS[j]] = slots[j].reason;
    }
    return {
      id: gen.templateId + "-v" + (variantIndex + 1),
      templateId: gen.templateId,
      unitId: gen.unitId,
      questionType: "parametric",
      difficulty: gen.difficulty,
      isExtended: !!gen.isExtended,
      sourceTag: gen.sourceTag || "參數化題庫",
      stem: cfg.stem,
      options: options,
      answer: LABELS[ansIdx],
      explanation: {
        steps: cfg.steps,
        conceptBasis: cfg.conceptBasis,
        optionAnalysis: optionAnalysis
      }
    };
  }

  // ===== 12 篇 100% 原創高三學測／分科級英文長文與雙文本（每篇 230–330 字） =====
  var P_U1_A = {
    title: "Why Musical Notation Evolved Faster Than Spoken Punctuation",
    meta: "100% 原創音樂史與語言學長文（約265字）",
    blocks: [
      {
        label: "Passage",
        body: "Before the eleventh century, European chants were preserved almost entirely through oral apprenticeship—a slow method that demanded far more memorization than was sustainable across expanding monastic networks. Singers learned melodies by mimicking choir masters, yet subtle pitch intervals routinely drifted from one abbey to another. It was Guido of Arezzo, an Italian Benedictine monk, who revolutionized musical literacy by introducing a four-line staff and colored clef lines that mapped exact pitch heights onto parchment. What his innovation achieved was nothing short of a cognitive breakthrough: for the first time, musicians could sight-read unfamiliar compositions without ever hearing them performed aloud.\n\nInterestingly, written prose lagged behind music in developing equally precise visual cues for rhythm and phrasing. Ancient Greek and Roman manuscripts frequently ran letters together in continuous blocks without word spaces or commas, leaving oral declamation to supply pauses and emphasis. Only gradually did medieval scribes adopt spacing, capitalization, and punctuation marks such as periods and colons to guide silent readers. Still, even modern punctuation captures far less expressive nuance than a standard musical score does. A composer can specify exact tempo, dynamic swells, and articulation marks on every single note; a writer, by contrast, must rely primarily on syntax, word order, and rhetorical structures such as parallelism and cleft sentences to signal where a reader's voice should rise or linger. There is scarcely an accomplished essayist today but borrows unconsciously from the cadence of music, arranging clauses with the same rhythmic sensitivity as a chamber ensemble."
      }
    ]
  };

  var P_U1_B = {
    title: "The Revival of Timber Skyscrapers in Modern Engineering",
    meta: "100% 原創建築材料科技長文（約255字）",
    blocks: [
      {
        label: "Passage",
        body: "For over a century, structural engineers regarded reinforced concrete and steel as the only viable materials for high-rise construction. Equally entrenched was the belief that tall wooden buildings posed unacceptable fire hazards in dense urban districts. Yet advances in mass timber—specifically cross-laminated timber (CLT), made by bonding kiln-dried lumber layers at perpendicular angles—have overturned those assumptions. Because its alternating grain resists warping and distributes heavy loads evenly, CLT achieves a strength-to-weight ratio comparable to that of steel while weighing roughly one-fifth as much as concrete.\n\nParadoxically, thick mass-timber beams perform far better in intense fires than is commonly assumed by the public. Rather than igniting explosively like thin kindling, dense CLT panels form a slow-burning outer char layer that insulates the structural core underneath for hours, preserving load-bearing capacity longer than unprotected steel, which softens abruptly at high temperatures. Equally appealing to climate-conscious cities is timber's carbon profile: whereas cement production accounts for nearly eight percent of global carbon dioxide emissions, sustainably harvested wood locks absorbed carbon inside a building's frame for decades. Nevertheless, timber towers face practical constraints. Building codes in seismic zones still cap wooden heights conservatively, and large-scale adoption requires strict forestry certification so that surging urban demand does not accelerate deforestation. What engineers increasingly advocate, therefore, is hybrid construction—pairing concrete elevator cores with prefabricated timber floors to balance safety, speed, and sustainability."
      }
    ]
  };

  var P_U2_A = {
    title: "How Dictionaries Decide When Slang Becomes Standard English",
    meta: "100% 原創詞彙學與語言演變長文（約260字）",
    blocks: [
      {
        label: "Passage",
        body: "Whenever a major dictionary adds an internet coinage or a repurposed everyday verb to its annual update, traditionalists predictably lament the supposed decay of English. Yet lexicographers do not act as linguistic police issuing decrees from an ivory tower; instead, they operate as empirical historians documenting how speakers actually communicate. Before a newcomer earns an entry, editors examine massive digital corpora to verify three criteria: widespread usage across diverse demographics, sustained longevity beyond a fleeting viral meme, and clear semantic stability so readers grasp its meaning without footnotes.\n\nEqually fascinating is how familiar words quietly acquire unexpected secondary meanings through metaphor and functional shift. Consider the verb 'curate,' which once referred strictly to museum specialists preserving priceless artifacts; today it routinely describes assembling a playlist or tailoring a newsletter. Similarly, 'bandwidth' migrated from telecommunications engineering into office banter to denote a person's mental capacity. Critics sometimes dismiss such shifts as sloppy dilution, arguing that stretching a word weakens precision. Linguists counter that semantic extension is neither unprecedented nor destructive—after all, 'nice' originally meant 'ignorant' in Middle English, and 'awful' once signified 'inspiring awe.' Far from corrupting the language, polysemy reflects human ingenuity in adapting finite vocabularies to novel realities. In the end, dictionaries merely mirror collective consensus: a word survives not because authorities champion it, but because millions of ordinary speakers find it indispensable."
      }
    ]
  };

  var P_U2_B = {
    title: "The Unintended Cost of Over-Simplified Medical Jargon",
    meta: "100% 原創醫療溝通與語意學長文（約250字）",
    blocks: [
      {
        label: "Passage",
        body: "Health literacy campaigns have long urged physicians to replace intimidating Latin and Greek terminology with plain everyday speech during patient consultations. When a doctor says 'high blood pressure' instead of 'hypertension' or 'bruise' rather than 'ecchymosis,' comprehension rises dramatically and patients follow treatment plans more reliably. Yet communication researchers have recently uncovered a subtler hazard at the opposite extreme: everyday words that carry deceptively different meanings inside a hospital.\n\nA classic example is the word 'positive.' Outside medicine, people instinctively associate 'positive' with welcome news, so hearing that a biopsy or viral screening came back positive can briefly confuse anxious patients into believing they are healthy. Likewise, when an oncologist describes a tumor's growth as 'unremarkable' or a test result as 'negative,' laypeople may misinterpret 'unremarkable' as careless indifference rather than reassuring normality. Even the adjective 'chronic' is frequently misunderstood; many patients assume it means 'extremely severe' rather than 'long-lasting and persistent,' causing unnecessary panic over manageable conditions like mild asthma. To bridge this semantic gap, medical schools now train students to pair precise clinical terms with concrete plain-language explanations—checking understanding by asking patients to restate the diagnosis in their own words. Clear healthcare communication, researchers conclude, requires neither cold jargon nor vague euphemisms, but careful awareness of how familiar words shift meaning across contexts. When clinicians pause to confirm shared definitions before ending an appointment, they reduce avoidable anxiety and empower patients to participate actively in every medical decision."
      }
    ]
  };

  var P_U3_A = {
    title: "Bacteriophage Therapy: Enlisting Ancient Viruses Against Superbugs",
    meta: "100% 原創生技醫療長文（約265字）",
    blocks: [
      {
        label: "Passage",
        body: "As antibiotic-resistant bacteria—often dubbed superbugs—claim over a million lives annually, microbiologists are revisiting a century-old biological weapon largely sidelined in the West after penicillin arrived: bacteriophages. Literally meaning 'bacteria eaters,' phages are microscopic viruses found everywhere from ocean water to human intestines, each evolved to hunt a single bacterial strain while leaving human cells and beneficial gut microbes completely unharmed. Once a matching phage latches onto its bacterial target, it injects genetic material, multiplies rapidly inside the host, and bursts the cell open, releasing fresh phages that continue clearing the infection until no target bacteria remain.\n\nThis pinpoint specificity, however, is both phage therapy's greatest advantage and its chief logistical hurdle. Whereas a broad-spectrum antibiotic can be prescribed immediately for dozens of bacterial infections, a phage treatment often requires isolating the exact pathogen from a patient's wound and screening vast viral libraries to locate a compatible match—a time-consuming process unsuitable for acute emergencies unless pre-mixed 'phage cocktails' are kept on hand. Furthermore, bacteria can still evolve surface mutations that block phage attachment, though doing so frequently strips them of the very defenses that made them resistant to antibiotics in the first place. Regulatory frameworks designed for standardized chemical pills also struggle to approve living biological agents whose formulations must be customized per patient. Even so, recent compassionate-use successes against stubborn lung and prosthetic-joint infections suggest that phages may soon serve as an invaluable partner to conventional antibiotics."
      }
    ]
  };

  var P_U3_B = {
    title: "Agrivoltaics: Growing Crops and Harvesting Sunlight on the Same Land",
    meta: "100% 原創氣候永續與能源長文（約255字）",
    blocks: [
      {
        label: "Passage",
        body: "Expanding utility-scale solar farms is essential for decarbonizing electricity grids, yet rural communities frequently resist converting fertile farmland into rows of dark glass panels. Agrivoltaics—the practice of elevating solar arrays high enough above the soil to allow crops and grazing livestock underneath—offers an ingenious compromise that turns land competition into mutual synergy. Field trials in arid regions of Arizona, Japan, and southern France demonstrate that partial shading from overhead panels reduces midday heat stress on sensitive vegetables such as lettuce, spinach, and tomatoes, cutting irrigation water demand by up to 30 percent.\n\nRemarkably, the microclimate benefits flow in both directions. Solar panels lose electrical efficiency as their silicon surfaces overheat in scorching summer sun; however, water vapor released through plant transpiration cools the air beneath the arrays by several degrees, boosting power output by two to eight percent during peak afternoon hours. Despite these promising results, agrivoltaics is no universal panacea. Raising steel support racks to accommodate tractors substantially increases upfront capital costs compared with ground-mounted solar parks, and staple grain crops like wheat and corn—which crave full unobstructed sunlight—typically suffer lower yields under dense shading. Policymakers and agricultural engineers therefore stress that agrivoltaic projects work best when tailored to shade-tolerant produce and supported by grid incentives that reward dual land stewardship rather than raw megawatt capacity alone. With thoughtful site selection and community profit-sharing, farmers can stabilize annual harvests while earning reliable lease income from clean electricity."
      }
    ]
  };

  var P_U4_A = {
    title: "Dynamic Pricing in Daily Commerce: Efficiency vs. Fairness",
    meta: "100% 原創 Text A / Text B 經濟學雙文本（約290字）",
    blocks: [
      {
        label: "Text A",
        body: "Airlines and hotels have adjusted ticket prices in real time for decades, and digital shelf tags now allow supermarkets, concert venues, and ride-hailing apps to do the same. Economists who favor dynamic pricing argue that flexible rates solve scarcity more efficiently than static price stickers ever could. When a sudden rainstorm spikes demand for rides, temporary surge pricing draws extra drivers onto the streets while nudging non-urgent riders to wait twenty minutes, clearing the bottleneck rapidly. Similarly, grocery chains that automatically discount fresh produce hours before closing slash food waste while offering budget-conscious shoppers deeper bargains. Rather than gouging consumers arbitrarily, well-designed algorithmic pricing aligns supply with fluctuating demand in real time."
                  },
                  {
                    label: "Text B",
                    body: "Defenders of dynamic pricing view human consumers as cool-headed calculators responding smoothly to supply curves, yet behavioral psychology reveals a far thornier reality. People judge prices not only by immediate utility, but also by perceived fairness; paying triple for a bottle of water during a heatwave or watching a lunch menu climb at noon feels like opportunistic exploitation rather than neutral market clearing. Worse still, opaque personalized algorithms can charge two customers standing in the same aisle different sums based on browsing history or battery level, eroding baseline trust in everyday commerce. While clearance markdowns on perishable groceries genuinely benefit households, unrestricted surge pricing on essentials such as transit, utilities, or medicine penalizes low-income residents who lack the flexibility to reschedule their needs. Without strict transparency rules and hard price caps on necessities, algorithmic pricing risks converting daily errands into a stressful game of surveillance and speculation."
                  }
                ]
              };

  var P_U4_B = {
    title: "The Paradox of Digital Minimalism and Community Ties",
    meta: "100% 原創 Text A / Text B 社會心理雙文本（約285字）",
    blocks: [
      {
        label: "Text A",
        body: "Alarmed by fragmented attention spans and rising adolescent anxiety, a growing wave of writers and educators advocates 'digital minimalism'—deleting social media apps, switching to basic call-and-text phones, and reclaiming uninterrupted hours for solitary reading or face-to-face hobbies. Early self-reported diaries from campus 'screen detox' challenges sound encouraging: participants describe sleeping deeper, feeling less envious of curated highlight reels, and rediscovering quiet boredom as a catalyst for creativity. For advocates, stepping away from algorithmic feeds is the cleanest way to restore personal agency in an attention-extractive economy."
      },
      {
        label: "Text B",
        body: "While voluntary screen breaks can undeniably refresh overworked individuals, treating digital withdrawal as a blanket cure misdiagnoses how modern communities actually function. For teenagers living in rural towns, mobility-impaired adults, or immigrants maintaining ties across time zones, online platforms are not frivolous distractions but vital civic lifelines where mutual aid, study groups, and cultural identity take shape. Framing the issue as an individual willpower test—either delete your accounts or surrender your sanity—also lets tech platforms off the hook for intentionally addictive features like infinite scroll and autoplay. A more durable remedy is not mass retreat from digital life, but collective design reform: mandating chronological feeds, default notification pauses, and stronger offline third places such as public libraries and youth centers so healthy habits do not depend solely on heroic self-restraint. Only when digital infrastructure respects human attention can diverse communities stay connected without sacrificing mental health."
      }
    ]
  };

  var P_U5_A = {
    title: "How Biodegradable Mycelium Packaging Is Challenging Foam",
    meta: "100% 原創綜合測驗長文（約245字）",
    blocks: [
      {
        label: "Cloze Passage",
        body: "Expanded polystyrene foam—widely known as Styrofoam—has protected fragile electronics and appliances during shipping for over sixty years because it is featherlight and dirt cheap. [ 1 ], its environmental legacy is dismal: petroleum-based foam resists natural decay for centuries, crumbling into microplastics that clog waterways and harm marine wildlife. Seeking a circular substitute, materials scientists have turned to mycelium, the dense subterranean root network of fungi.\n\nTo manufacture mushroom packaging, agricultural waste such as hemp stalks or rice husks is sterilized, blended with fungal spores, and packed into custom molds. Within five days, the growing mycelium binds the loose fibers into a sturdy, shock-absorbing cushion. Manufacturers then bake the molded pieces briefly to halt further growth, [ 2 ] an inert, water-resistant insert that rivals conventional foam in drop tests. Unlike synthetic plastics, mycelium inserts can be tossed into a backyard compost bin after delivery, breaking down into nutrient-rich soil within forty-five days. Still, scaling production to compete with petrochemical giants remains challenging. Because fungal growth requires humidity-controlled chambers and several days of incubation, unit costs are currently higher than those of stamped foam. [ 3 ], tightening plastic bans across Europe and corporate net-zero pledges are steadily closing the price gap, turning fungal materials from a laboratory curiosity into a mainstream logistics solution. Several furniture retailers and electronics brands have already begun replacing foam corner protectors with molded mycelium trays across regional distribution hubs."
      }
    ]
  };

  var P_U5_B = {
    title: "Why Ancient Polynesian Wayfinders Needed No Magnetic Compass",
    meta: "100% 原創篇章結構長文（約265字）",
    blocks: [
      {
        label: "Discourse Passage",
        body: "Long before European vessels carried magnetic compasses or sextants across the Atlantic, Polynesian navigators routinely sailed double-hulled canoes across thousands of kilometers of open Pacific Ocean. Skeptical twentieth-century historians once dismissed these voyages as accidental drifts driven by random storms. [ 1 ] In 1976, the traditional voyaging canoe Hōkūleʻa sailed from Hawaii to Tahiti using zero modern instruments, decisively refuting the accidental-drift theory.\n\nMaster wayfinders rely on a dynamic mental map built from interlocking natural cues. At night, they memorize a 'star compass,' tracking the exact points along the horizon where over two hundred stars rise and set. [ 2 ] When overcast skies obscure the heavens, navigators shift their attention downward to the ocean itself, lying inside the hull to feel subtle rhythms of long-distance swells refracted off distant atolls.\n\nApproaching an invisible low-lying island demands an even finer layer of observation. [ 3 ] Seabirds such as terns and noddies fly out to fish at dawn and return to land at dusk, pointing sailors toward dry ground up to fifty kilometers away. Similarly, faint greenish reflections cast on the underside of cumulus clouds reveal shallow turquoise lagoons lying just beyond the horizon. By weaving astronomy, oceanography, and ecology into lived memory, Polynesian wayfinding endures as one of humanity's most sophisticated scientific traditions. Today, non-instrument navigation schools across the Pacific actively pass these environmental reading skills to new generations, ensuring that ancestral maritime knowledge remains vibrant in an era of satellite GPS."
      }
    ]
  };

  var P_U6_A = {
    title: "Evaluating Argument Quality in High School Persuasive Essays",
    meta: "100% 原創英文寫作評量長文（約255字）",
    blocks: [
      {
        label: "Passage",
        body: "Many high school students prepare for standardized English writing exams by memorizing ornate vocabulary lists and pre-packaged introductory clichés such as 'With the rapid development of society, everything has two sides.' Experienced exam graders, however, consistently warn that decorative templates rarely earn top marks when the underlying logic remains vague. A persuasive essay achieves distinction not through obscure words dropped into awkward slots, but through precise claims backed by concrete reasoning and cohesive paragraph transitions.\n\nConsider how two writers might defend mandatory financial literacy courses in senior high school. A weak paragraph asserts that 'money is very important for everyone, so schools should teach students how to manage it well to have a bright future.' Every phrase is grammatically acceptable, yet the argument never explains what specific pitfalls adolescents face or how coursework prevents them. A high-scoring paragraph, by contrast, anchors its claim in tangible mechanisms: it explains how compound interest on unpaid credit-card balances traps uninformed young adults, illustrates how simulated budgeting projects demystify taxes and student loans, and briefly addresses the counterargument that crowded curricula lack room by proposing a concise one-semester module. By replacing sweeping generalizations with cause-and-effect specificity—and pairing varied sentence structures with natural collocations—student writers signal mature critical thinking rather than rote memorization. In timed examinations, a concise, tightly reasoned paragraph consistently outperforms a longer essay padded with rehearsed filler phrases that could fit almost any prompt."
      }
    ]
  };

  var P_U6_B = {
    title: "Why Word-for-Word Translation Fails Between Chinese and English",
    meta: "100% 原創中英對比語言學與翻譯長文（約250字）",
    blocks: [
      {
        label: "Passage",
        body: "Bilingual learners often assume that accurate Chinese-to-English translation is simply a matter of matching each Chinese phrase with its dictionary equivalent in the exact same order. In practice, this word-for-word instinct produces stiff, unnatural sentences because the two languages organize information along fundamentally different structural principles. Linguists often describe Chinese as 'topic-prominent' and 'paratactic': a sentence can string several short clauses together with commas, leaving the reader to infer logical links such as cause, condition, or contrast from context alone.\n\nEnglish, by contrast, is 'subject-prominent' and 'hypotactic.' It insists on an explicit grammatical subject—even a dummy 'it' or an inanimate abstract noun—and requires overt connectors (because, although, which) or participial structures to bind subordinate ideas to a single main verb. When students translate「近年來氣候變遷嚴重，許多農民收成減少」literally as 'Recent years climate change is serious, many farmers harvest decreases,' they commit both a missing-preposition error and a comma splice. A fluent English rendering restructures the hierarchy entirely: 'In recent years, severe climate change has reduced harvests for many farmers,' or 'Due to intensifying climate change, many farmers have seen their harvests decline.' Mastering translation therefore means abandoning surface word matching and rebuilding each sentence around English's core skeleton: one clear subject, one precise main verb, and explicit logical subordination. Once learners internalize this structural shift, their translated prose reads naturally and accurately without betraying awkward word-for-word interference from Chinese syntax."
      }
    ]
  };

  window.ENGLISH_EXTRA_G3 = {
    gradeId: "en3",
    staticByUnit: {
      "en3-1-u1": [
        {
          id: "en-en3-1-u1-s1",
          unitId: "en3-1-u1",
          questionType: "reading",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U1_A,
          stem: "According to the first paragraph, what major problem did Guido of Arezzo's four-line staff solve?",
          options: [
            { label: "A", text: "It enabled musicians to sight-read unfamiliar melodies accurately without relying solely on oral memorization." },
            { label: "B", text: "It eliminated the need for choirs to practice together inside medieval monasteries." },
            { label: "C", text: "It standardized word spacing and commas across ancient Roman legal manuscripts." },
            { label: "D", text: "It replaced written prose with musical notation in European universities." }
          ],
          answer: "A",
          explanation: {
            steps: [
              "定位第一段末句：for the first time, musicians could sight-read unfamiliar compositions without ever hearing them performed aloud。",
              "前文說明原本全靠口耳相傳記憶導致音程走樣，四線譜解決了視譜與準確保存音高的難題。"
            ],
            conceptBasis: "長篇科普與人文史細節定位（因果與創新效益）。",
            optionAnalysis: {
              A: "正確：精準對應 sight-read unfamiliar compositions 與取代純口傳記憶的核心突破。",
              B: "錯誤：原文未說不再需要合唱排練。",
              C: "錯誤：字距與逗號屬第二段文字標點演變，非 Guido 的四線譜。",
              D: "錯誤：原文未提及大學以樂譜取代散文。"
            }
          }
        },
        {
          id: "en-en3-1-u1-s2",
          unitId: "en3-1-u1",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U1_A,
          stem: "How does the author compare modern written punctuation with a musical score in the second paragraph?",
          options: [
            { label: "A", text: "Written punctuation offers more precise instructions for volume and tempo than musical scores do." },
            { label: "B", text: "Musical scores convey finer expressive instructions, whereas writers must lean on syntax and sentence structure for cadence." },
            { label: "C", text: "Both modern punctuation and musical scores fail to guide silent readers." },
            { label: "D", text: "Writers have abandoned parallelism and cleft sentences because commas already signal emphasis." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "定位第二段中後段：even modern punctuation captures far less expressive nuance than a standard musical score does。",
              "接著對比：作曲家可精確標註速度、強弱與運音法，作家則須仰賴句法、語序、平行結構與分裂句來引導節奏。"
            ],
            conceptBasis: "比較級句構與對比段落邏輯整理。",
            optionAnalysis: {
              A: "錯誤：與原文 far less expressive nuance 敘述正好相反。",
              B: "正確：完整掌握樂譜標記細膩度與寫作仰賴句法修辭的對照。",
              C: "錯誤：原文指出中世紀引入字距與標點正是為了協助默讀。",
              D: "錯誤：原文強調作家正因標點有限，才更需仰賴平行結構與分裂句。"
            }
          }
        },
        {
          id: "en-en3-1-u1-s3",
          unitId: "en3-1-u1",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科句法語意整合題",
          passage: P_U1_A,
          stem: "[超綱延伸] What is the meaning of the concluding clause 'There is scarcely an accomplished essayist today but borrows unconsciously from the cadence of music'?",
          options: [
            { label: "A", text: "Very few accomplished essayists today pay any attention to musical rhythm." },
            { label: "B", text: "Accomplished essayists consciously avoid rhythmic phrasing to keep prose objective." },
            { label: "C", text: "Virtually every accomplished essayist today draws intuitively on musical rhythm when crafting sentences." },
            { label: "D", text: "Only essayists trained in chamber ensembles are capable of writing clear prose." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "辨識準關係代名詞 but（＝who does not）搭配否定詞 scarcely 形成雙重否定。",
              "字面為「當今幾乎沒有傑出散文家不無意識借用音樂節奏」＝「幾乎每一位傑出散文家都會直覺運用音樂韻律」。"
            ],
            conceptBasis: "準關係代名詞 scarcely... but 雙重否定表強烈肯定。",
            optionAnalysis: {
              A: "錯誤：誤將雙重否定解讀為單純否定。",
              B: "錯誤：與 borrows unconsciously 完全相反。",
              C: "正確：精準還原雙重否定的全稱肯定語意。",
              D: "錯誤：chamber ensemble 僅為比喻，並非要求散文家受過室內樂訓練。"
            }
          }
        },
        {
          id: "en-en3-1-u1-s4",
          unitId: "en3-1-u1",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U1_B,
          stem: "Why does cross-laminated timber (CLT) maintain structural stability longer than unprotected steel during intense fires?",
          options: [
            { label: "A", text: "CLT panels are coated with liquid concrete before leaving the factory." },
            { label: "B", text: "Unprotected steel ignites explosively like thin kindling at room temperature." },
            { label: "C", text: "Kiln-dried lumber cannot burn under any temperature condition." },
            { label: "D", text: "Its outer surface chars slowly, forming an insulating barrier that shields the inner core." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "定位第二段第二句：dense CLT panels form a slow-burning outer char layer that insulates the structural core underneath for hours。",
              "反觀無防護鋼材在高溫下會迅速軟化失去承重能力。"
            ],
            conceptBasis: "科普細節定位與對比句型解讀。",
            optionAnalysis: {
              A: "錯誤：原文未提塗覆液態混凝土。",
              B: "錯誤：鋼材是高溫軟化（softens abruptly），非室溫爆燃。",
              C: "錯誤：CLT 外層會緩慢炭化燃燒，並非完全不可燃。",
              D: "正確：精準對應緩慢炭化層隔熱保護內部承重核心的機制。"
            }
          }
        },
        {
          id: "en-en3-1-u1-s5",
          unitId: "en3-1-u1",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U1_B,
          stem: "In the first paragraph, what does the pronoun 'that' refer to in the phrase 'comparable to that of steel'?",
          options: [
            { label: "A", text: "The strength-to-weight ratio" },
            { label: "B", text: "The perpendicular bonding angle" },
            { label: "C", text: "The fire hazard in urban districts" },
            { label: "D", text: "The total weight of reinforced concrete" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "回溯原句：CLT achieves a strength-to-weight ratio comparable to that of steel。",
              "依比較級省略替代原則，單數代名詞 that 取代前方出現的單數名詞片語 strength-to-weight ratio（強度重量比）。"
            ],
            conceptBasis: "比較級代名詞省略與指代回溯（that 替代單數比較對象）。",
            optionAnalysis: {
              A: "正確：比較 CLT 與鋼材的「強度重量比」。",
              B: "錯誤：垂直膠合角度是 CLT 製程特徵，鋼材無此結構。",
              C: "錯誤：與火災風險無關。",
              D: "錯誤：混凝土重量出現在後方 while 子句，非此處比較對象。"
            }
          }
        },
        {
          id: "en-en3-1-u1-s6",
          unitId: "en3-1-u1",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科長文推論題",
          passage: P_U1_B,
          stem: "[超綱延伸] Which statement is NOT supported by the passage regarding mass-timber construction?",
          options: [
            { label: "A", text: "Hybrid designs combining concrete elevator cores and timber floors are gaining favor among engineers." },
            { label: "B", text: "Seismic building codes have already removed all height restrictions on all-wood skyscrapers." },
            { label: "C", text: "Sustainably sourced timber frames can store absorbed carbon for decades." },
            { label: "D", text: "Expanding timber construction without forestry certification could worsen deforestation." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "核對第二段倒數第二句：Building codes in seismic zones still cap wooden heights conservatively（地震帶建築法規仍保守限制木構高度）。",
              "選項稱已移除所有高度限制，與原文直接衝突。"
            ],
            conceptBasis: "長文反向查核與細節比對。",
            optionAnalysis: {
              A: "不選（本項符合文意）：末句 Wh-cleft 明確指出工程師日益提倡混凝土核心＋木構樓板的混合建築。",
              B: "正確（本項敘述錯誤／不符合文意）：原文指出地震帶法規仍保守設限高度（cap wooden heights conservatively），並未取消限制。",
              C: "不選（本項符合文意）：第二段提及永續木材可將吸收的碳鎖在建築架構數十年。",
              D: "不選（本項符合文意）：第二段強調需嚴格林業認證以免加速毀林。"
            }
          }
        }
      ],
      "en3-1-u2": [
        {
          id: "en-en3-1-u2-s1",
          unitId: "en3-1-u2",
          questionType: "reading",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U2_A,
          stem: "According to the first paragraph, how do lexicographers primarily view their professional role?",
          options: [
            { label: "A", text: "As strict lawmakers who punish citizens for inventing internet slang." },
            { label: "B", text: "As marketing agents hired to promote fleeting social-media trends." },
            { label: "C", text: "As evidence-based recorders who track widespread, enduring changes in real language use." },
            { label: "D", text: "As literary critics who delete older Middle English words every year." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "定位第一段第二句：instead, they operate as empirical historians documenting how speakers actually communicate。",
              "並檢核三大標準：跨族群廣泛使用、超越短暫迷因的持久度、語意穩定性。"
            ],
            conceptBasis: "對比訊號（not... instead...）定位作者核心定義。",
            optionAnalysis: {
              A: "錯誤：原文明確否定 they do not act as linguistic police。",
              B: "錯誤：編輯刻意排除短暫迷因（beyond a fleeting viral meme）。",
              C: "正確：精準對應 empirical historians 與三大語料庫檢核標準。",
              D: "錯誤：原文未說每年刪除中古英語舊字。"
            }
          }
        },
        {
          id: "en-en3-1-u2-s2",
          unitId: "en3-1-u2",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U2_A,
          stem: "Why does the author mention the historical meanings of 'nice' and 'awful' in the second paragraph?",
          options: [
            { label: "A", text: "To prove that Middle English speakers lacked basic vocabulary for emotions." },
            { label: "B", text: "To urge modern writers to restore the original medieval definitions of both words." },
            { label: "C", text: "To show that telecommunications jargon is older than museum terminology." },
            { label: "D", text: "To demonstrate that semantic shifts are a normal, longstanding feature of English rather than modern decay." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "定位舉例前句：Linguists counter that semantic extension is neither unprecedented nor destructive—after all, 'nice' originally meant 'ignorant'...",
              "兩個古今詞義巨變的例子，正是為了反駁「詞義轉移代表語言墮落」的保守批評。"
            ],
            conceptBasis: "修辭功能題（由具象例證回溯抽象論點）。",
            optionAnalysis: {
              A: "錯誤：與情緒詞彙多寡無關。",
              B: "錯誤：作者並非呼籲恢復中世紀古義。",
              C: "錯誤：nice 與 awful 並非電信或博物館術語。",
              D: "正確：準確說明舉例旨在證明語意演變自古皆然、非破壞語言。"
            }
          }
        },
        {
          id: "en-en3-1-u2-s3",
          unitId: "en3-1-u2",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科詞彙語境題",
          passage: P_U2_A,
          stem: "[超綱延伸] In the final sentence ('a word survives not because authorities champion it, but because millions of ordinary speakers find it indispensable'), what does the verb 'champion' mean?",
          options: [
            { label: "A", text: "Actively advocate for and defend" },
            { label: "B", text: "Defeat in a competitive tournament" },
            { label: "C", text: "Ban from official academic publications" },
            { label: "D", text: "Trace back to ancient Latin roots" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "解析熟詞僻義：champion 作及物動詞意為「大力倡導、支持、捍衛」。",
              "配合上下文：單字能存活不是因為權威機構大力鼓吹（champion it），而是因為數百萬日常使用者覺得不可或缺。"
            ],
            conceptBasis: "熟詞僻義與詞類轉化（champion v. 倡導支持）。",
            optionAnalysis: {
              A: "正確：精準還原 champion 作為動詞的學術高頻義。",
              B: "錯誤：受名詞「冠軍」聯想誤導。",
              C: "錯誤：與前後語意相反。",
              D: "錯誤：與追溯字根無關。"
            }
          }
        },
        {
          id: "en-en3-1-u2-s4",
          unitId: "en3-1-u2",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U2_B,
          stem: "According to the passage, why can the medical phrase 'an unremarkable scan' unintentionally alarm a patient?",
          options: [
            { label: "A", text: "Because 'unremarkable' is a Greek root meaning malignant growth." },
            { label: "B", text: "Because laypeople may mistake the word for casual dismissal rather than a reassuring normal finding." },
            { label: "C", text: "Because doctors only use the word when imaging equipment malfunctions." },
            { label: "D", text: "Because patients assume it means they must undergo immediate surgery." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "定位第二段第三句：laypeople may misinterpret 'unremarkable' as careless indifference rather than reassuring normality。",
              "在醫學報告中 unremarkable 是好消息（無異常可言），但日常語感易被誤解成漠不關心或草率敷衍。"
            ],
            conceptBasis: "跨領域熟詞僻義辨析（unremarkable 醫學正常義 vs. 日常語感）。",
            optionAnalysis: {
              A: "錯誤：unremarkable 非希臘字根，亦非惡性腫瘤之意。",
              B: "正確：精準對應原文 careless indifference 與 reassuring normality 的對照。",
              C: "錯誤：與儀器故障無關。",
              D: "錯誤：原文未說病患會誤以為要立刻動手術。"
            }
          }
        },
        {
          id: "en-en3-1-u2-s5",
          unitId: "en3-1-u2",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創長篇閱讀測驗",
          passage: P_U2_B,
          stem: "What misunderstanding surrounds the adjective 'chronic' in clinical conversations?",
          options: [
            { label: "A", text: "Patients believe it indicates a contagious viral outbreak." },
            { label: "B", text: "Patients think it means the illness will disappear overnight." },
            { label: "C", text: "Patients often equate it with extreme severity rather than long-term persistence." },
            { label: "D", text: "Doctors use it interchangeably with the word 'positive.'" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "定位第二段第四句：many patients assume it means 'extremely severe' rather than 'long-lasting and persistent'。",
              "字根 chron-（時間，同 chronology）決定了 chronic 本義是「長期慢性的」，而非「極度嚴重的」。"
            ],
            conceptBasis: "希臘字根 chron-（時間）與醫療語境詞義誤解。",
            optionAnalysis: {
              A: "錯誤：與傳染性無關。",
              B: "錯誤：與「隔夜痊癒」相反。",
              C: "正確：直接對應原文對 extremely severe 與 long-lasting and persistent 的對比。",
              D: "錯誤：原文未說醫師將兩字混用。"
            }
          }
        },
        {
          id: "en-en3-1-u2-s6",
          unitId: "en3-1-u2",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科閱讀主旨題",
          passage: P_U2_B,
          stem: "[超綱延伸] Which approach do communication researchers recommend in the passage for effective doctor-patient dialogue?",
          options: [
            { label: "A", text: "Eliminating every single clinical term from hospital records." },
            { label: "B", text: "Using exclusively Latin terminology so patients take diagnoses seriously." },
            { label: "C", text: "Replacing bad news with vague euphemisms to prevent emotional stress." },
            { label: "D", text: "Combining accurate medical terms with concrete explanations and having patients paraphrase their understanding." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "定位末兩句：pair precise clinical terms with concrete plain-language explanations—checking understanding by asking patients to restate the diagnosis in their own words。",
              "且強調既不採冷硬術語，也不用含糊委婉語（neither cold jargon nor vague euphemisms）。"
            ],
            conceptBasis: "長文解決方案歸納與對稱否定句解讀。",
            optionAnalysis: {
              A: "錯誤：原文主張「搭配」精準術語與白話解釋，而非徹底刪除術語。",
              B: "錯誤：純拉丁術語會降低理解度與服藥遵從性。",
              C: "錯誤：末句明確反對 vague euphemisms。",
              D: "正確：完整涵蓋精準術語＋具體白話＋請病患覆述確認（teach-back）三要素。"
            }
          }
        }
      ],
      "en3-1-u3": [
        {
          id: "en-en3-1-u3-s1",
          unitId: "en3-1-u3",
          questionType: "reading",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "原創生技科普長文",
          passage: P_U3_A,
          stem: "How do bacteriophages differ from broad-spectrum antibiotics in the way they target microbes?",
          options: [
            { label: "A", text: "Each phage targets a specific bacterial strain while sparing human cells and helpful gut bacteria." },
            { label: "B", text: "Phages wipe out all bacteria inside the human digestive tract simultaneously." },
            { label: "C", text: "Phages are synthetic chemical pills manufactured faster than penicillin." },
            { label: "D", text: "Phages remain dormant until patients take a double dose of antibiotics." }
          ],
          answer: "A",
          explanation: {
            steps: [
              "定位第一段第二句：each evolved to hunt a single bacterial strain while leaving human cells and beneficial gut microbes completely unharmed。",
              "反觀廣效抗生素會無差別攻擊多種細菌。"
            ],
            conceptBasis: "科普機制對比（精準專一性 vs. 廣效性）。",
            optionAnalysis: {
              A: "正確：精準對應鎖定單一菌株且不傷人體細胞與益生菌的特性。",
              B: "錯誤：與不傷害 beneficial gut microbes 的原文相反。",
              C: "錯誤：噬菌體是自然界活體病毒，非合成化學藥丸。",
              D: "錯誤：原文未說需靠雙倍抗生素啟動噬菌體。"
            }
          }
        },
        {
          id: "en-en3-1-u3-s2",
          unitId: "en3-1-u3",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創生技科普長文",
          passage: P_U3_A,
          stem: "What unexpected silver lining occurs when superbugs evolve surface mutations to resist bacteriophages?",
          options: [
            { label: "A", text: "The mutated bacteria immediately stop multiplying inside human lungs." },
            { label: "B", text: "Regulatory agencies automatically approve the phage cocktail without trials." },
            { label: "C", text: "The bacteria often lose the defenses that previously made them resistant to conventional antibiotics." },
            { label: "D", text: "The phages transform into beneficial gut microbes that boost digestion." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "定位第二段第三句：bacteria can still evolve surface mutations that block phage attachment, though doing so frequently strips them of the very defenses that made them resistant to antibiotics in the first place。",
              "意即細菌為了躲避噬菌體而突變，往往被迫放棄原本的抗藥性防禦，重新變回能被傳統抗生素殺死的狀態。"
            ],
            conceptBasis: "生技演化的權衡機制（Evolutionary Trade-off）細節定位。",
            optionAnalysis: {
              A: "錯誤：原文未說突變後細菌立刻停止繁殖。",
              B: "錯誤：法規審查仍是瓶頸，未自動核准。",
              C: "正確：精準同義改寫 strips them of the very defenses that made them resistant to antibiotics。",
              D: "錯誤：噬菌體是病毒，不會轉變成益生菌。"
            }
          }
        },
        {
          id: "en-en3-1-u3-s3",
          unitId: "en3-1-u3",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科生技科普推論題",
          passage: P_U3_A,
          stem: "[超綱延伸] Why does the author describe pinpoint specificity as 'both phage therapy's greatest advantage and its chief logistical hurdle'?",
          options: [
            { label: "A", text: "Because phages are too large to pass through hospital filtration needles." },
            { label: "B", text: "Because targeting one exact strain protects healthy flora, yet requires slow pathogen matching before acute treatment." },
            { label: "C", text: "Because phages only survive in ocean water and cannot function inside human wounds." },
            { label: "D", text: "Because pharmaceutical firms refuse to study viruses discovered before penicillin." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "整合第一段優點（不傷益生菌與人體細胞）與第二段後勤障礙（須從傷口分離出確切病原菌並篩選龐大病毒庫找配對，耗時不利急症）。",
              "兩面性正是「精準專一性」的一體兩面。"
            ],
            conceptBasis: "跨段落系統權衡（Trade-off）整合推理。",
            optionAnalysis: {
              A: "錯誤：原文未提過濾針頭大小問題。",
              B: "正確：完整點出保護益菌的優勢與急症配對耗時的後勤瓶頸。",
              C: "錯誤：原文明確提及在肺部與人工關節感染的臨床成功案例。",
              D: "錯誤：原文歸因於法規框架與客製化篩選成本，非藥廠拒絕研究舊發現。"
            }
          }
        },
        {
          id: "en-en3-1-u3-s4",
          unitId: "en3-1-u3",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創氣候永續長文",
          passage: P_U3_B,
          stem: "How do crops grown underneath elevated solar panels directly benefit the solar arrays above them?",
          options: [
            { label: "A", text: "Their roots anchor steel support racks against desert earthquakes." },
            { label: "B", text: "Their leaves reflect extra ultraviolet light onto the back of the glass." },
            { label: "C", text: "They eliminate the need for any electricity grid connections." },
            { label: "D", text: "Moisture released through plant transpiration cools the panels, preventing heat-induced efficiency loss." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "定位第二段第二句：water vapor released through plant transpiration cools the air beneath the arrays by several degrees, boosting power output by two to eight percent。",
              "植物蒸散作用降溫，緩解矽晶太陽能板過熱衰退，形成雙向互利。"
            ],
            conceptBasis: "科普雙向因果機制定位（Agrivoltaic synergy）。",
            optionAnalysis: {
              A: "錯誤：原文未提根系抗震。",
              B: "錯誤：降溫靠蒸散水氣而非葉片反射紫外線。",
              C: "錯誤：仍須併網發電。",
              D: "正確：直接對應 plant transpiration 降溫並提升發電效率 2–8%。"
            }
          }
        },
        {
          id: "en-en3-1-u3-s5",
          unitId: "en3-1-u3",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創氣候永續長文",
          passage: P_U3_B,
          stem: "Which factor is cited in the second paragraph as a limitation of agrivoltaics?",
          options: [
            { label: "A", text: "Elevated mounting racks raise upfront construction costs, and sun-loving grain crops lose yield under heavy shade." },
            { label: "B", text: "Lettuce and spinach require 30 percent more irrigation water under solar shade." },
            { label: "C", text: "Agrivoltaics cannot function in arid climates such as Arizona." },
            { label: "D", text: "Grazing livestock refuse to walk beneath elevated glass arrays." }
          ],
          answer: "A",
          explanation: {
            steps: [
              "定位第二段第四句：Raising steel support racks... substantially increases upfront capital costs... and staple grain crops like wheat and corn... typically suffer lower yields under dense shading。",
              "點出兩大限制：架高支架的前期成本高、喜光主食穀物（小麥玉米）在濃蔭下減產。"
            ],
            conceptBasis: "科普侷限與權衡細節定位。",
            optionAnalysis: {
              A: "正確：完整涵蓋前期資本成本增加與喜光穀物減產兩項限制。",
              B: "錯誤：原文說萵苣菠菜反而「減少」高達 30% 灌溉用水。",
              C: "錯誤：亞利桑那正是文中成功的田間試驗地點。",
              D: "錯誤：原文第一段明確指出可讓放牧牲畜在下方活動。"
            }
          }
        },
        {
          id: "en-en3-1-u3-s6",
          unitId: "en3-1-u3",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科氣候政策推論題",
          passage: P_U3_B,
          stem: "[超綱延伸] What policy adjustment do experts suggest in the final sentence to make agrivoltaics financially sustainable?",
          options: [
            { label: "A", text: "Banning conventional ground-mounted solar parks on non-agricultural desert land." },
            { label: "B", text: "Forcing farmers to replace all wheat fields with spinach greenhouses." },
            { label: "C", text: "Designing grid incentives that value combined agricultural-and-energy land use rather than pure power volume." },
            { label: "D", text: "Removing all tractors from farms to avoid building tall steel support racks." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "定位末句：supported by grid incentives that reward dual land stewardship rather than raw megawatt capacity alone。",
              "意即電網補助不應只看純發電量（raw megawatt capacity），而應獎勵兼顧農耕與綠能的雙重土地治理（dual land stewardship）。"
            ],
            conceptBasis: "科普政策建議解讀（rather than 結構對比）。",
            optionAnalysis: {
              A: "錯誤：原文未主張禁止荒地傳統地面型光電。",
              B: "錯誤：專家建議因地制宜搭配耐陰作物，非強迫全改種菠菜。",
              C: "正確：精準對應 reward dual land stewardship rather than raw megawatt capacity alone。",
              D: "錯誤：原文未提取消農用曳引機。"
            }
          }
        }
      ],
      "en3-2-u1": [
        {
          id: "en-en3-2-u1-s1",
          unitId: "en3-2-u1",
          questionType: "reading",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "原創雙文本經濟讀題",
          passage: P_U4_A,
          stem: "According to Text A, how does temporary surge pricing during a rainstorm benefit ride-hailing systems?",
          options: [
            { label: "A", text: "It permanently lowers taxi fares across the entire metropolitan area." },
            { label: "B", text: "It motivates additional drivers to go online while encouraging flexible riders to wait briefly." },
            { label: "C", text: "It forces supermarkets to close early to conserve electricity." },
            { label: "D", text: "It eliminates the need for digital shelf tags in grocery chains." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "定位 Text A 第三句：temporary surge pricing draws extra drivers onto the streets while nudging non-urgent riders to wait twenty minutes, clearing the bottleneck rapidly。",
              "透過價格訊號同時增加供給（吸引司機上線）與調節非緊急需求。"
            ],
            conceptBasis: "經濟學供需調節機制細節定位。",
            optionAnalysis: {
              A: "錯誤：原文說的是暫時性動態調價，非永久降價。",
              B: "正確：精準對應吸引額外司機上線與引導不趕時間乘客稍候的雙重機制。",
              C: "錯誤：與超市提早打烊無關。",
              D: "錯誤：數位貨架標籤是超市用來即時調價的工具。"
            }
          }
        },
        {
          id: "en-en3-2-u1-s2",
          unitId: "en3-2-u1",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創雙文本經濟讀題",
          passage: P_U4_A,
          stem: "On which specific application of dynamic pricing do Text A and Text B share common ground?",
          options: [
            { label: "A", text: "Tripling bottled-water prices during severe summer heatwaves." },
            { label: "B", text: "Charging customers different prices based on their smartphone battery levels." },
            { label: "C", text: "Removing all price caps on essential utilities and prescription medicines." },
            { label: "D", text: "Discounting perishable grocery items near closing time to help households and curb waste." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "對照 Text A 第四句：grocery chains that automatically discount fresh produce hours before closing slash food waste while offering budget-conscious shoppers deeper bargains。",
              "對照 Text B 第四句：While clearance markdowns on perishable groceries genuinely benefit households...。",
              "兩篇文本對「生鮮打烊前自動出清折扣」皆持肯定態度，為明確共識交集。"
            ],
            conceptBasis: "雙文本共識交集（Common Ground）跨篇比對。",
            optionAnalysis: {
              A: "錯誤：Text B 批評熱浪水價翻三倍令人感到趁火打劫。",
              B: "錯誤：Text B 強烈批判依電量或瀏覽紀錄差別定價侵蝕信任。",
              C: "錯誤：Text B 明確要求對民生必需品設定價格上限。",
              D: "正確：兩文皆肯定易腐生鮮的清倉降價對家庭與減廢有益。"
            }
          }
        },
        {
          id: "en-en3-2-u1-s3",
          unitId: "en3-2-u1",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科雙文本思辨題",
          passage: P_U4_A,
          stem: "[超綱延伸] What core assumption in Text A does the author of Text B directly challenge in the opening sentences?",
          options: [
            { label: "A", text: "The assumption that consumers react purely as rational calculators unaffected by perceptions of fairness." },
            { label: "B", text: "The claim that airlines and hotels have used real-time ticket pricing for decades." },
            { label: "C", text: "The observation that sudden rainstorms increase urban demand for rides." },
            { label: "D", text: "The idea that supermarkets sell fresh produce to budget-conscious shoppers." }
          ],
          answer: "A",
          explanation: {
            steps: [
              "定位 Text B 第一至二句：Defenders of dynamic pricing view human consumers as cool-headed calculators responding smoothly to supply curves, yet behavioral psychology reveals a far thornier reality. People judge prices not only by immediate utility, but also by perceived fairness。",
              "Text B 直接動搖 Text A 背後「消費者純屬冷靜理性計算機」的經濟學假設。"
            ],
            conceptBasis: "雙文本隱含前提批判（理性人假設 vs. 公平感知）。",
            optionAnalysis: {
              A: "正確：精準指出 Text B 以行為心理學的公平感知挑戰 Text A 的理性計算假設。",
              B: "錯誤：Text B 並未否認航空與旅宿業長期採用動態定價的事實。",
              C: "錯誤：Text B 未否認暴雨增加叫車需求。",
              D: "錯誤：Text B 反而肯定生鮮出清折扣嘉惠家庭。"
            }
          }
        },
        {
          id: "en-en3-2-u1-s4",
          unitId: "en3-2-u1",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創雙文本社科讀題",
          passage: P_U4_B,
          stem: "In Text A, what positive effect did participants report during campus 'screen detox' challenges?",
          options: [
            { label: "A", text: "Higher grades in computer programming courses." },
            { label: "B", text: "Stronger cross-border ties with immigrant relatives." },
            { label: "C", text: "Better sleep, reduced envy, and renewed creativity sparked by quiet boredom." },
            { label: "D", text: "Immediate legal reforms banning autoplay features on video apps." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "定位 Text A 第二句：participants describe sleeping deeper, feeling less envious of curated highlight reels, and rediscovering quiet boredom as a catalyst for creativity。",
              "三項回報效益與選項完全吻合。"
            ],
            conceptBasis: "雙文本單篇細節精準定位。",
            optionAnalysis: {
              A: "錯誤：Text A 未提及程式設計成績。",
              B: "錯誤：跨國移民聯繫出現在 Text B，非 Text A。",
              C: "正確：完整對應睡眠加深、嫉妒感下降與安靜無聊激發創造力。",
              D: "錯誤：立法限制自動播放是 Text B 的主張，非校園斷網日記結果。"
            }
          }
        },
        {
          id: "en-en3-2-u1-s5",
          unitId: "en3-2-u1",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創雙文本社科讀題",
          passage: P_U4_B,
          stem: "Why does the author of Text B mention rural teenagers, mobility-impaired adults, and immigrants?",
          options: [
            { label: "A", text: "To argue that these groups spend too many hours playing competitive mobile games." },
            { label: "B", text: "To illustrate populations for whom online platforms serve as essential social and civic lifelines rather than mere distractions." },
            { label: "C", text: "To prove that basic call-and-text phones are no longer sold in rural towns." },
            { label: "D", text: "To suggest that public libraries should replace all internet access with printed books." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "定位 Text B 第二句：For teenagers living in rural towns, mobility-impaired adults, or immigrants maintaining ties across time zones, online platforms are not frivolous distractions but vital civic lifelines。",
              "舉出三類族群，正是為了反駁「一刀切全面退出社群」的普適解法。"
            ],
            conceptBasis: "修辭功能題（舉例反駁過度簡化的普遍解方）。",
            optionAnalysis: {
              A: "錯誤：原文未批評這些族群沉迷手遊。",
              B: "正確：精準對應 vital civic lifelines 與 not frivolous distractions。",
              C: "錯誤：原文未提功能型手機銷售狀況。",
              D: "錯誤：Text B 主張加強線下公共空間與平台設計改革並行，非取消網路。"
            }
          }
        },
        {
          id: "en-en3-2-u1-s6",
          unitId: "en3-2-u1",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科批判邏輯題",
          passage: P_U4_B,
          stem: "[超綱延伸] According to Text B, what structural danger arises from framing digital well-being solely as an individual willpower test ('either delete your accounts or surrender your sanity')?",
          options: [
            { label: "A", text: "It forces public libraries to close down due to declining foot traffic." },
            { label: "B", text: "It proves that screen detox challenges never improve individual sleep quality." },
            { label: "C", text: "It encourages governments to ban chronological feeds on social media." },
            { label: "D", text: "It creates a false dichotomy that absolves technology companies of responsibility for intentionally addictive design." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "定位 Text B 第三句：Framing the issue as an individual willpower test—either delete your accounts or surrender your sanity—also lets tech platforms off the hook for intentionally addictive features like infinite scroll and autoplay。",
              "let sb off the hook 意為「讓某人免於承擔責任」，且 either... or... 正是假二分法。"
            ],
            conceptBasis: "慣用語解讀（let off the hook）與批判閱讀邏輯謬誤辨析。",
            optionAnalysis: {
              A: "錯誤：原文未說圖書館因此關閉。",
              B: "錯誤：Text B 首句讓步承認自願暫離螢幕確實能讓過勞個體恢復精力。",
              C: "錯誤：Text B 是主張「強制提供」依時間排序（chronological feeds），而非禁止。",
              D: "正確：精準點出假二分框架讓科技平台逃避成癮設計責任（absolves... of responsibility）。"
            }
          }
        }
      ],
      "en3-2-u2": [
        {
          id: "en-en3-2-u2-s1",
          unitId: "en3-2-u2",
          questionType: "reading",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "原創綜合測驗長文",
          passage: P_U5_A,
          stem: "Which transitional adverb best fits blank [ 1 ] in the first paragraph?",
          options: [
            { label: "A", text: "However" },
            { label: "B", text: "Therefore" },
            { label: "C", text: "Moreover" },
            { label: "D", text: "Otherwise" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "前句強調保麗龍輕盈且極為便宜（優點）；空格後句指出其環境遺毒慘重、百年不腐且裂解成微塑膠（嚴重缺點）。",
              "前後構成強烈正反轉折，且空格後有逗號，應填入 However。"
            ],
            conceptBasis: "綜合測驗語意反轉訊號判斷。",
            optionAnalysis: {
              A: "正確：However 精準銜接商業優點與環境災難的對比轉折。",
              B: "錯誤：Therefore 表因果，前後非因果推導。",
              C: "錯誤：Moreover 表同向補充，與正反轉折不符。",
              D: "錯誤：Otherwise 表「否則」，語意不合。"
            }
          }
        },
        {
          id: "en-en3-2-u2-s2",
          unitId: "en3-2-u2",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創綜合測驗長文",
          passage: P_U5_A,
          stem: "Which verb form best fits blank [ 2 ] ('Manufacturers then bake the molded pieces briefly to halt further growth, ___ an inert, water-resistant insert')?",
          options: [
            { label: "A", text: "yielded" },
            { label: "B", text: "yielding" },
            { label: "C", text: "yields" },
            { label: "D", text: "to be yielded" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "前面已是完整主句（Manufacturers then bake... to halt further growth），逗號後無對等連接詞，故不可再放限定動詞 yields。",
              "此處為結果分詞構句（＝which yields an inert, water-resistant insert），主動「產出」防水緩衝材，須用現在分詞 yielding。"
            ],
            conceptBasis: "分詞構句表附帶結果（, yielding...）＋熟詞僻義 yield（產出）。",
            optionAnalysis: {
              A: "錯誤：過去分詞 yielded 表被動，無法直接接受詞 an inert... insert。",
              B: "正確：現在分詞 yielding 表主動結果「從而產出惰性防水緩衝材」。",
              C: "錯誤：缺乏連接詞卻用限定動詞 yields，造成逗號拼接錯誤（comma splice）。",
              D: "錯誤：被動不定詞語態與句法皆錯。"
            }
          }
        },
        {
          id: "en-en3-2-u2-s3",
          unitId: "en3-2-u2",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科綜合測驗轉折題",
          passage: P_U5_A,
          stem: "[超綱延伸] Which connector best fits blank [ 3 ] at the start of the final sentence?",
          options: [
            { label: "A", text: "For instance" },
            { label: "B", text: "In other words" },
            { label: "C", text: "Nevertheless" },
            { label: "D", text: "Accordingly" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "前句指出菌絲包裝需溫濕度控制與數天培養，單位成本仍高於傳統保麗龍（劣勢障礙）。",
              "末句指出歐洲限塑禁令與企業淨零承諾正穩步縮小價差，使其邁向主流物流方案（逆勢突破）。",
              "前後為「承認障礙存在，儘管如此趨勢仍向前推進」的讓步轉折，最適詞為 Nevertheless。"
            ],
            conceptBasis: "C1 高階轉折副詞辨析（Nevertheless 讓步轉折）。",
            optionAnalysis: {
              A: "錯誤：末句並非舉例說明前句「成本較高」。",
              B: "錯誤：末句並非重述前句內容。",
              C: "正確：Nevertheless 精準承接高成本障礙並轉折至政策與市場推動普及。",
              D: "錯誤：Accordingly（相應地／因此）表順向因果，與轉折語意相反。"
            }
          }
        },
        {
          id: "en-en3-2-u2-s4",
          unitId: "en3-2-u2",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創篇章結構長文",
          passage: P_U5_B,
          stem: "Which sentence best fits blank [ 1 ] in the first paragraph?",
          options: [
            { label: "A", text: "Consequently, Pacific sailors abandoned wooden canoes in favor of steel steamships." },
            { label: "B", text: "Likewise, European cartographers mapped every coral reef in the South Pacific by 1400." },
            { label: "C", text: "These seabirds rarely venture far from rocky Arctic cliffs during winter." },
            { label: "D", text: "Yet modern experimental voyages have convincingly overturned that dismissive view." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "前句：懷疑的二十世紀歷史學家曾將這些航行貶為隨機風暴造成的意外漂流（dismissive view）。",
              "後句：1976 年傳統獨木舟 Hōkūleʻa 零現代儀器從夏威夷航向大溪地，徹底推翻意外漂流論。",
              "空格需以轉折詞 Yet 回指「輕蔑觀點（that dismissive view）」，並引出 1976 年實驗性航行。"
            ],
            conceptBasis: "篇章結構雙向咬合（that dismissive view 回指＋experimental voyages 啟下）。",
            optionAnalysis: {
              A: "錯誤：與後句 1976 年傳統獨木舟成功復航完全背離。",
              B: "錯誤：歐洲製圖師與波里尼西亞無儀器航海論證無關。",
              C: "錯誤：海鳥出現在第三段，且北極懸崖離題。",
              D: "正確：承上以 that dismissive view 回指意外漂流論，啟下引出 Hōkūleʻa 實證航行。"
            }
          }
        },
        {
          id: "en-en3-2-u2-s5",
          unitId: "en3-2-u2",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創篇章結構長文",
          passage: P_U5_B,
          stem: "Which sentence best fits blank [ 2 ] in the second paragraph?",
          options: [
            { label: "A", text: "During daylight hours, they gauge their heading from the arc of the sun and prevailing trade winds." },
            { label: "B", text: "However, magnetic compasses often malfunction near volcanic basalt islands." },
            { label: "C", text: "Tourists visiting Tahiti today frequently photograph turquoise lagoons from helicopters." },
            { label: "D", text: "In addition, ancient bronze sextants required daily calibration by ship captains." }
          ],
          answer: "A",
          explanation: {
            steps: [
              "觀察第二段時間與天候遞進：句 2 為 At night（夜間看星象羅盤）→ 空格 [ 2 ] → 句 4 為 When overcast skies obscure the heavens（陰天看不見天空時改靠海浪湧浪）。",
              "中間最自然的邏輯補位是「白天晴朗時（During daylight hours）」靠太陽軌跡與信風辨向，形成「夜晚 → 白天 → 陰天」完整結構。"
            ],
            conceptBasis: "篇章結構時間與條件平行遞進（At night → During daylight hours → When overcast）。",
            optionAnalysis: {
              A: "正確：完美填補「夜晚星象」與「陰天海浪」之間的「白天太陽與信風」導航環節。",
              B: "錯誤：波里尼西亞航海家根本不使用磁羅盤。",
              C: "錯誤：現代觀光直升機嚴重離題。",
              D: "錯誤：青銅六分儀非波里尼西亞傳統技術。"
            }
          }
        },
        {
          id: "en-en3-2-u2-s6",
          unitId: "en3-2-u2",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科篇章結構長文",
          passage: P_U5_B,
          stem: "[超綱延伸] Which sentence best fits blank [ 3 ] in the third paragraph to introduce the biological and atmospheric clues that follow?",
          options: [
            { label: "A", text: "Therefore, wayfinders avoided sailing anywhere near tropical coral reefs." },
            { label: "B", text: "Nevertheless, deep-ocean trenches remain impossible to measure without sonar." },
            { label: "C", text: "Because stars disappear near the equator, seabirds cannot migrate across the Pacific." },
            { label: "D", text: "Long before palm trees break the horizon, living wildlife and sky patterns betray the presence of land." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "檢視第三段結構：前句為總起句（Approaching an invisible low-lying island demands an even finer layer of observation）。",
              "後兩句分別舉例：海鳥晨出暮歸（living wildlife）與積雲底部的淺綠色反光（sky patterns）。",
              "填入句必須發揮「總括領起（General-to-Specific）」功能，同時預告生物與天象兩類尋陸訊號。"
            ],
            conceptBasis: "Given-New 與總分結構（living wildlife → seabirds; sky patterns → cumulus clouds）。",
            optionAnalysis: {
              A: "錯誤：與尋找低矮環礁島嶼的主題矛盾。",
              B: "錯誤：聲納測海溝與尋陸無關。",
              C: "錯誤：赤道看不到星星與海鳥遷徙皆屬錯誤敘述。",
              D: "正確：living wildlife 精準預告下句 seabirds，sky patterns 精準預告下下句 cumulus clouds。"
            }
          }
        }
      ],
      "en3-2-u3": [
        {
          id: "en-en3-2-u3-s1",
          unitId: "en3-2-u3",
          questionType: "reading",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "原創寫作評量長文",
          passage: P_U6_A,
          stem: "According to the first paragraph, why do memorized introductory clichés fail to secure top essay scores?",
          options: [
            { label: "A", text: "Because exam graders penalize any essay that exceeds 200 words." },
            { label: "B", text: "Because decorative templates cannot compensate for vague reasoning and weak paragraph cohesion." },
            { label: "C", text: "Because standardized writing exams forbid the use of academic vocabulary." },
            { label: "D", text: "Because clichés are always grammatically incorrect in English." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "定位第一段第二至三句：decorative templates rarely earn top marks when the underlying logic remains vague. A persuasive essay achieves distinction... through precise claims backed by concrete reasoning and cohesive paragraph transitions。",
              "閱卷重點在論證具體性與連貫性，而非華而不實的背誦模板。"
            ],
            conceptBasis: "寫作評量標準主旨定位。",
            optionAnalysis: {
              A: "錯誤：原文未提超過 200 字會扣分。",
              B: "正確：精準對應第一段對模板空洞邏輯的批判。",
              C: "錯誤：原文鼓勵自然搭配與精準用字，反對的是生硬硬塞冷僻字。",
              D: "錯誤：第二段指出平庸段落文法雖可接受（grammatically acceptable），問題在於論點空泛。"
            }
          }
        },
        {
          id: "en-en3-2-u3-s2",
          unitId: "en3-2-u3",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創寫作評量長文",
          passage: P_U6_A,
          stem: "Which three techniques make the high-scoring paragraph on financial literacy superior to the weak draft in the second paragraph?",
          options: [
            { label: "A", text: "Using personal slang, repeating the thesis three times, and ignoring all opposing views." },
            { label: "B", text: "Avoiding specific examples, adding ornate adjectives, and quoting famous historical proverbs." },
            { label: "C", text: "Explaining concrete mechanisms like compound interest, illustrating practical projects, and addressing a counterargument." },
            { label: "D", text: "Writing strictly simple five-word sentences without any subordinate clauses." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "定位第二段第四句：it explains how compound interest... traps uninformed young adults, illustrates how simulated budgeting projects demystify taxes and student loans, and briefly addresses the counterargument... by proposing a concise one-semester module。",
              "三大致勝要素：具體因果機制、實務教學案例、回應反方疑慮。"
            ],
            conceptBasis: "高分論說段落三要素（機制＋例證＋回應反論）。",
            optionAnalysis: {
              A: "錯誤：原文反對忽略反方觀點與單調重複。",
              B: "錯誤：原文主張用具體案例取代華麗空泛的形容詞。",
              C: "正確：完整對應第二段高分示範的三項寫作策略。",
              D: "錯誤：原文明確強調 varied sentence structures（多樣化句構）。"
            }
          }
        },
        {
          id: "en-en3-2-u3-s3",
          unitId: "en3-2-u3",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科寫作思辨題",
          passage: P_U6_A,
          stem: "[超綱延伸] Why does the author note that every phrase in the weak paragraph is 'grammatically acceptable'?",
          options: [
            { label: "A", text: "To highlight that grammatical correctness alone is insufficient for a top score without specific, well-developed reasoning." },
            { label: "B", text: "To suggest that students no longer need to check verb tenses or subject-verb agreement." },
            { label: "C", text: "To prove that the weak paragraph actually deserved a higher grade than the revised version." },
            { label: "D", text: "To demonstrate that financial literacy is an unsuitable topic for high school essays." }
          ],
          answer: "A",
          explanation: {
            steps: [
              "定位第二段第三句：Every phrase is grammatically acceptable, yet the argument never explains what specific pitfalls adolescents face or how coursework prevents them。",
              "作者先讓步肯定文法無誤，再以 yet 轉折突顯「光靠文法沒錯但內容空泛」無法拿到頂標。"
            ],
            conceptBasis: "讓步轉折修辭功能判讀（Every phrase is..., yet...）。",
            optionAnalysis: {
              A: "正確：精準點出作者藉由讓步突顯「論證深度」超越單純文法無誤。",
              B: "錯誤：作者並非否定文法正確的重要性。",
              C: "錯誤：與原文對比弱段與高分段的目的相反。",
              D: "錯誤：理財教育正是高分示範所採用的優良題目。"
            }
          }
        },
        {
          id: "en-en3-2-u3-s4",
          unitId: "en3-2-u3",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創對比語言學長文",
          passage: P_U6_B,
          stem: "According to the passage, what characterizes a 'paratactic' language like Chinese?",
          options: [
            { label: "A", text: "It forbids using commas between related clauses." },
            { label: "B", text: "It always requires a dummy subject 'it' at the beginning of every sentence." },
            { label: "C", text: "It prohibits expressing cause-and-effect relationships in written prose." },
            { label: "D", text: "It can link short clauses with commas while letting readers infer logical relationships from context." }
          ],
          answer: "D",
          explanation: {
            steps: [
              "定位第一段末句：Linguists often describe Chinese as 'topic-prominent' and 'paratactic': a sentence can string several short clauses together with commas, leaving the reader to infer logical links such as cause, condition, or contrast from context alone。",
              "意合（paratactic）特徵即以逗號串連短句、仰賴語境推斷邏輯關係。"
            ],
            conceptBasis: "中英對比語言學概念定位（意合 Parataxis vs. 形合 Hypotaxis）。",
            optionAnalysis: {
              A: "錯誤：中文正常以逗號串接短句，並非禁止逗號。",
              B: "錯誤：虛主詞 it 是英文（形合主語顯著語言）的特徵。",
              C: "錯誤：中文當然能表達因果，只是未必每次都寫出顯性連接詞。",
              D: "正確：直接對應第一段對 paratactic 的明確定義。"
            }
          }
        },
        {
          id: "en-en3-2-u3-s5",
          unitId: "en3-2-u3",
          questionType: "reading",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "原創對比語言學長文",
          passage: P_U6_B,
          stem: "What two specific grammatical errors occur in the literal translation 'Recent years climate change is serious, many farmers harvest decreases'?",
          options: [
            { label: "A", text: "An incorrect passive voice and a misspelled irregular verb." },
            { label: "B", text: "A missing preposition before the time phrase and a comma splice joining two independent clauses." },
            { label: "C", text: "An unnecessary cleft sentence and a dangling past participle." },
            { label: "D", text: "An overused academic nominalization and a missing question mark." }
          ],
          answer: "B",
          explanation: {
            steps: [
              "定位第二段第三句：they commit both a missing-preposition error and a comma splice。",
              "Recent years 漏了介系詞 In，且逗號直接拼接兩個獨立子句形成 comma splice。"
            ],
            conceptBasis: "中譯英常見結構病句診斷。",
            optionAnalysis: {
              A: "錯誤：句中未涉及被動語態與不規則動詞拼字錯誤。",
              B: "正確：直接對應原文指出的缺介系詞（missing-preposition）與逗號拼接（comma splice）。",
              C: "錯誤：句中沒有分裂句或懸垂分詞。",
              D: "錯誤：此句為直述句且未過度名詞化。"
            }
          }
        },
        {
          id: "en-en3-2-u3-s6",
          unitId: "en3-2-u3",
          questionType: "reading",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "分科翻譯策略推論題",
          passage: P_U6_B,
          stem: "[超綱延伸] Applying the structural principle recommended in the final sentence of the passage, which translation best converts the Chinese paratactic sentence「科技進步很快，許多傳統工作面臨轉型」into fluent hypotactic English?",
          options: [
            { label: "A", text: "Technology progresses very fast, many traditional jobs face transformation." },
            { label: "B", text: "Because technology progresses very fast, so many traditional jobs face transformation." },
            { label: "C", text: "With rapid technological advancement, many traditional jobs are facing transformation." },
            { label: "D", text: "Technology fast progress, therefore traditional jobs are facing to transform." }
          ],
          answer: "C",
          explanation: {
            steps: [
              "依末句原則重建英文形合骨架（hypotactic skeleton）：一個清晰主詞、一個精準主要動詞、顯性邏輯從屬關係。",
              "將前句濃縮為介系詞片語 With rapid technological advancement，主句鎖定 many traditional jobs are facing transformation，徹底根除 comma splice 與 Because... so 錯誤。"
            ],
            conceptBasis: "中譯英形合結構轉換（介系詞片語＋單一主句動詞）。",
            optionAnalysis: {
              A: "錯誤：犯了典型逗號拼接錯誤（comma splice）。",
              B: "錯誤：犯了中式英文 Because... so 重複連接詞錯誤。",
              C: "正確：以介系詞片語 With... 承載背景原因，搭配單一精準主句，完全符合英文形合結構。",
              D: "錯誤：前段缺動詞且逗號後接副詞 therefore 仍為病句，facing to transform 亦不合文法。"
            }
          }
        }
      ]
    },
    generators: [
      // ===== en3-1-u1 Generators (3) =====
      {
        templateId: "en-en3-1-u1-gen1",
        unitId: "en3-1-u1",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化文法產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "To publish reliable research, scientists must design fair trials, record measurements accurately, and ______.",
              correct: "share raw data openly",
              d1: "sharing raw data openly",
              d2: "to share raw data openly",
              d3: "raw data are shared openly",
              basis: "must + 原形動詞（design, record, and share）三項平行。"
            },
            {
              stem: "Effective urban planners focus on expanding transit lanes, planting shade trees, and ______.",
              correct: "upgrading drainage pipes",
              d1: "to upgrade drainage pipes",
              d2: "upgrade drainage pipes",
              d3: "drainage pipes are upgraded",
              basis: "介系詞 on 後接動名詞片語（expanding, planting, and upgrading）三項平行。"
            },
            {
              stem: "The committee voted to audit annual budgets, revise procurement rules, and ______.",
              correct: "publish quarterly summaries",
              d1: "publishing quarterly summaries",
              d2: "quarterly summaries published",
              d3: "having published quarterly summaries",
              basis: "不定詞 to 後共享原形動詞（audit, revise, and publish）三項平行。"
            },
            {
              stem: "Good leadership requires not only strategic foresight but also ______.",
              correct: "consistent ethical integrity",
              d1: "acting ethically with consistency",
              d2: "to show ethical integrity",
              d3: "that leaders are ethical",
              basis: "not only + 名詞片語（strategic foresight）須對稱 but also + 名詞片語（consistent ethical integrity）。"
            },
            {
              stem: "Rather than ignoring minor equipment warnings, technicians should inspect the valves and ______.",
              correct: "replace worn gaskets promptly",
              d1: "replacing worn gaskets promptly",
              d2: "to replace worn gaskets promptly",
              d3: "worn gaskets replaced promptly",
              basis: "助動詞 should 後接原形動詞（inspect and replace）形成平行結構。"
            },
            {
              stem: "The fellowship evaluates applicants on conducting independent fieldwork, writing analytical essays, and ______.",
              correct: "collaborating across disciplines",
              d1: "to collaborate across disciplines",
              d2: "collaborate across disciplines",
              d3: "they collaborate across disciplines",
              basis: "介系詞 on 後須維持動名詞 V-ing 平行（conducting, writing, and collaborating）。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：與前方並列成分詞性及動詞形態完全對稱。",
            distractors: [
              { text: item.d1, reason: "錯誤：動詞形態與前方並列成分不對稱，破壞平行結構。" },
              { text: item.d2, reason: "錯誤：多餘或不一致的結構標記，違反平行原則。" },
              { text: item.d3, reason: "錯誤：詞組或子句層級與前方並列項目不匹配。" }
            ],
            steps: [
              "先鎖定句中對等或相關連接詞（and / but also）。",
              "向前檢查並列項目的詞性與動詞形態：" + item.basis,
              "選出與前方結構完全一致的選項。"
            ],
            conceptBasis: "Parallelism（平行結構）對稱檢核原則。"
          });
        }
      },
      {
        templateId: "en-en3-1-u1-gen2",
        unitId: "en3-1-u1",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化準關代產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "The coastal bridge required significantly more steel reinforcement than ______ in the original blueprint.",
              correct: "had been estimated",
              d1: "it had been estimated",
              d2: "what had been estimated",
              d3: "estimating",
              rule: "比較級名詞＋than（準關代直接充當主詞，後方不可補虛主詞 it）。"
            },
            {
              stem: "In competitive journalism, there is rarely an investigative report ______ undergoes rigorous legal review before publication.",
              correct: "but",
              d1: "which",
              d2: "what",
              d3: "as",
              rule: "否定先行詞（rarely a...）＋準關代 but（＝that does not）形成雙重否定表「無一例外」。"
            },
            {
              stem: "The curator selected only such archival photographs ______ vividly illustrated daily life in the 1950s.",
              correct: "as",
              d1: "which",
              d2: "what",
              d3: "than",
              rule: "先行詞受 such 修飾時，須搭配準關係代名詞 as 引導形容詞子句。"
            },
            {
              stem: "Emergency crews rescued far more stranded hikers than ______ before nightfall.",
              correct: "was initially expected",
              d1: "it was initially expected",
              d2: "that was initially expected",
              d3: "expecting initially",
              rule: "more + N + than 作準關代直接當子句主詞，不可重複插入 it 或 that。"
            },
            {
              stem: "There is no complex ecosystem on Earth ______ responds sensitively to prolonged ocean warming.",
              correct: "but",
              d1: "that",
              d2: "where",
              d3: "what",
              rule: "There is no + N + but + V 表「沒有任何……不……（皆會對暖化產生敏感反應）」。"
            },
            {
              stem: "Students should adopt such study habits ______ promote long-term retention rather than last-minute cramming.",
              correct: "as",
              d1: "who",
              d2: "what",
              d3: "than",
              rule: "such + N + as + V 為固定準關代句型，as 在子句中擔任主詞。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：違反準關係代名詞語法（多餘主詞或語意反轉）。" },
              { text: item.d2, reason: "錯誤：連接詞或關代選用與先行詞不搭配。" },
              { text: item.d3, reason: "錯誤：詞性或準關代搭配不符合本句先行詞條件。" }
            ],
            steps: [
              "辨識先行詞類型（such / 比較級 more... / 否定 no, rarely）。",
              "套用對應準關代規則：" + item.rule
            ],
            conceptBasis: "準關係代名詞 as / than / but 之先行詞搭配與省略原則。"
          });
        }
      },
      {
        templateId: "en-en3-1-u1-gen3",
        unitId: "en3-1-u1",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        sourceTag: "分科句法產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "[超綱延伸] Attached to the revised engineering memo ______ three updated schematics for the floodgate.",
              correct: "are",
              d1: "is",
              d2: "was",
              d3: "has been",
              rule: "過去分詞片語前移完全倒裝，真正主詞為後方複數名詞 three updated schematics，故配複數動詞 are。"
            },
            {
              stem: "[超綱延伸] It was not until the independent lab published its findings ______ regulators suspended the pesticide.",
              correct: "that",
              d1: "when",
              d2: "which",
              d3: "where",
              rule: "It was not until... that... 為標準 It-cleft 分裂句，強調時間子句時連接詞須用 that 而非 when。"
            },
            {
              stem: "[超綱延伸] Equally decisive in shaping the treaty ______ the negotiations held behind closed doors.",
              correct: "were",
              d1: "was",
              d2: "is",
              d3: "has been",
              rule: "形容詞補語前移完全倒裝，真正主詞為後方複數名詞 the negotiations，故用複數動詞 were。"
            },
            {
              stem: "[超綱延伸] It was at the Geneva climate summit ______ delegates finally agreed on methane monitoring targets.",
              correct: "that",
              d1: "where",
              d2: "which",
              d3: "when",
              rule: "It-cleft 強調介系詞地點片語（at the Geneva climate summit）時，連接詞必用 that，不可用 where。"
            },
            {
              stem: "[超綱延伸] Buried beneath layers of volcanic ash ______ dozens of intact ceramic vessels from the Bronze Age.",
              correct: "lie",
              d1: "lies",
              d2: "is lying",
              d3: "was lying",
              rule: "過去分詞片語前移完全倒裝，真正主詞為複數 dozens of intact ceramic vessels，須配複數動詞 lie。"
            },
            {
              stem: "[超綱延伸] What the regional transit board decided to prioritize ______ expanding late-night bus routes.",
              correct: "was",
              d1: "were",
              d2: "are",
              d3: "have been",
              rule: "Wh-cleft 中 What 子句當單數主詞，搭配單數過去式動詞 was 呼應 decided。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：未依分裂句連接詞規則或後置真主詞單複數作判斷。" },
              { text: item.d2, reason: "錯誤：時態、單複數或連接詞與倒裝／分裂句型不符。" },
              { text: item.d3, reason: "錯誤：與本句結構要求衝突。" }
            ],
            steps: [
              "辨別句型為 It-cleft、Wh-cleft 或 Fronting 前移完全倒裝。",
              "套用進階規則：" + item.rule
            ],
            conceptBasis: "Cleft Sentences（分裂句）與 Fronting（主題前移倒裝）主詞動詞一致。"
          });
        }
      },

      // ===== en3-1-u2 Generators (3) =====
      {
        templateId: "en-en3-1-u2-gen1",
        unitId: "en3-1-u2",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化構詞產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "Using the Latin prefix 're-' (back) and root 'tract' (pull), what does 'retract' mean in 'The magazine retracted its inaccurate headline'?",
              correct: "Withdrew or took back officially",
              d1: "Broadcasted to a wider audience",
              d2: "Translated into classical Latin",
              d3: "Expanded with extra footnotes",
              rule: "re-（向回）＋tract（拉）→ 拉回、正式撤回（言論或報導）。"
            },
            {
              stem: "Using the prefix 'a-' (away) and root 'vert' (turn), what does 'avert' mean in 'Early evacuation helped avert a major tragedy'?",
              correct: "Turn away or prevent from happening",
              d1: "Document in historical archives",
              d2: "Accelerate beyond safe limits",
              d3: "Celebrate as a victory",
              rule: "a-（遠離）＋vert（轉）→ 轉開、避免（危機或災難）。"
            },
            {
              stem: "Using 'trans-' (across) and 'mit' (send), what does 'transmit' mean in 'Fiber-optic cables transmit signals at nearly the speed of light'?",
              correct: "Send or pass from one place to another",
              d1: "Block permanently from entering",
              d2: "Break apart into tiny fragments",
              d3: "Store inside an underground vault",
              rule: "trans-（跨越）＋mit（送）→ 傳送、傳輸。"
            },
            {
              stem: "Using 'in-' (not) and 'cred' (believe), what does 'incredulous' mean in 'She gave an incredulous stare upon hearing the absurd rumor'?",
              correct: "Unwilling or unable to believe something",
              d1: "Eager to obey without questioning",
              d2: "Deeply proud of a personal triumph",
              d3: "Exhausted after sleepless nights",
              rule: "in-（不）＋cred（信）＋-ulous → 難以置信的、滿臉懷疑的。"
            },
            {
              stem: "Using 'sub-' (under) and 'vert' (turn), what does 'subvert' mean in 'Forged ballots attempt to subvert democratic trust'?",
              correct: "Undermine or overthrow from beneath",
              d1: "Strengthen through transparent audits",
              d2: "Observe passively from a distance",
              d3: "Summarize into a concise table",
              rule: "sub-（從下方）＋vert（翻轉）→ 顛覆、暗中破壞。"
            },
            {
              stem: "Using 'circum-' (around) and 'spect' (look), what does 'circumspect' mean in 'Central bankers remained circumspect before cutting interest rates'?",
              correct: "Cautious and looking carefully at all sides",
              d1: "Reckless and impulsive in spending",
              d2: "Indifferent to economic indicators",
              d3: "Hostile toward foreign journalists",
              rule: "circum-（周圍）＋spect（看）→ 環顧四周的 → 謹慎周密的。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：與該字首及字根的核心構詞意義無關。" },
              { text: item.d2, reason: "錯誤：語意方向與構詞線索及句意相反或不合。" },
              { text: item.d3, reason: "錯誤：無法從字根字首推導出此詞義。" }
            ],
            steps: [
              "將目標字拆分為字首（方向／否定）與字根（核心動作）。",
              "構詞解析：" + item.rule
            ],
            conceptBasis: "拉丁希臘字首與核心字根構詞推義法。"
          });
        }
      },
      {
        templateId: "en-en3-1-u2-gen2",
        unitId: "en3-1-u2",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化熟詞僻義產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "In the sentence 'The newly appointed mayor pledged to address chronic housing shortages within two years,' what does 'address' mean?",
              correct: "Confront and work to resolve",
              d1: "Write a mailing label on",
              d2: "Postpone indefinitely",
              d3: "Deny the existence of",
              rule: "address + problem/shortage 為熟詞僻義「著手處理、解決」。"
            },
            {
              stem: "In the sentence 'Several coastal towns weathered the Category 4 typhoon thanks to restored mangrove belts,' what does 'weathered' mean?",
              correct: "Endured and survived safely",
              d1: "Forecasted on television",
              d2: "Triggered unintentionally",
              d3: "Measured with barometers",
              rule: "weather (v.) + storm/crisis 意為「平安度過、撐過難關」。"
            },
            {
              stem: "In the sentence 'Long-term field trials yielded unexpected evidence of soil recovery,' what does 'yielded' mean?",
              correct: "Produced or generated",
              d1: "Surrendered under threat",
              d2: "Concealed from reviewers",
              d3: "Rejected as invalid",
              rule: "yield + data/results/evidence 意為「產出、得出（結果或證據）」。"
            },
            {
              stem: "In the sentence 'For decades, she championed equal research funding for rare pediatric diseases,' what does 'championed' mean?",
              correct: "Publicly advocated for and supported",
              d1: "Won a trophy in sports against",
              d2: "Suspended during budget cuts",
              d3: "Criticized harshly in editorials",
              rule: "champion (v.) 意為「大力倡導、捍衛理念」。"
            },
            {
              stem: "In the sentence 'Even after the apology, several residents still harbored doubts about the factory's safety,' what does 'harbored' mean?",
              correct: "Held quietly in one's mind",
              d1: "Docked cargo vessels near",
              d2: "Broadcasted over public radio",
              d3: "Resolved completely overnight",
              rule: "harbor + doubts/grudges 意為「心中懷有（疑慮、怨恨）」。"
            },
            {
              stem: "In the sentence 'Lawmakers decided to table the controversial tax bill until after the election,' what does 'table' mean in American English?",
              correct: "Postpone discussion of temporarily",
              d1: "Approve immediately by unanimous vote",
              d2: "Carve into wooden furniture",
              d3: "Publish as a children's textbook",
              rule: "table a bill（美式英語）意為「暫時擱置議案」。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：誤用該字最常見的名詞或基礎日常聯想義。" },
              { text: item.d2, reason: "錯誤：與原句上下文語氣及動詞受詞搭配不符。" },
              { text: item.d3, reason: "錯誤：與原句語意相反或無關。" }
            ],
            steps: [
              "確認目標字在句中擔任及物動詞，跳脫其國中基礎名詞義。",
              "依受詞搭配判斷熟詞僻義：" + item.rule
            ],
            conceptBasis: "學測高頻熟詞僻義（Polysemy）語境辨析。"
          });
        }
      },
      {
        templateId: "en-en3-1-u2-gen3",
        unitId: "en3-1-u2",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        sourceTag: "分科同源易混淆詞產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "[超綱延伸] To guarantee an impartial arbitration ruling, both parties agreed to select a ______ mediator with zero financial ties to either firm.",
              correct: "disinterested",
              d1: "uninterested",
              d2: "credulous",
              d3: "complimentary",
              rule: "disinterested（公正無私、不涉私利的）vs. uninterested（沒興趣的）。"
            },
            {
              stem: "[超綱延伸] Solar panels and battery storage are ______ technologies: batteries store midday surplus to supply clean power after sunset.",
              correct: "complementary",
              d1: "complimentary",
              d2: "exhausting",
              d3: "ingenuous",
              rule: "complementary（互補的，含 e 同 complete）vs. complimentary（免費的／讚美的）。"
            },
            {
              stem: "[超綱延伸] After an ______ six-month audit of every single invoice, the accounting team confirmed that no funds were missing.",
              correct: "exhaustive",
              d1: "exhausting",
              d2: "uninterested",
              d3: "credulous",
              rule: "exhaustive（詳盡徹底、無遺漏的）vs. exhausting（令人精疲力竭的）。"
            },
            {
              stem: "[超綱延伸] The engineers devised an ______ low-cost water filter using charred rice husks and ordinary clay.",
              correct: "ingenious",
              d1: "ingenuous",
              d2: "complimentary",
              d3: "disinterested",
              rule: "ingenious（巧思的、富有創意的）vs. ingenuous（天真坦率的）。"
            },
            {
              stem: "[超綱延伸] Phishing scams thrive by preying on ______ users who click urgent bank links without verifying the sender.",
              correct: "credulous",
              d1: "credible",
              d2: "exhaustive",
              d3: "complementary",
              rule: "credulous（輕信他人的）vs. credible（值得信賴的）。"
            },
            {
              stem: "[超綱延伸] All registered conference attendees receive ______ access to the museum's evening exhibition at no extra charge.",
              correct: "complimentary",
              d1: "complementary",
              d2: "ingenious",
              d3: "exhaustive",
              rule: "complimentary（免費贈送的）精準呼應 at no extra charge。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：為同源形似干擾詞，意義與本句語境完全不同。" },
              { text: item.d2, reason: "錯誤：詞義與空格修飾名詞不搭配。" },
              { text: item.d3, reason: "錯誤：與本句上下文線索不符。" }
            ],
            steps: [
              "鎖定句中語境關鍵線索，判別所需抽象意義。",
              "辨析同源形似字：" + item.rule
            ],
            conceptBasis: "C1 拉丁同源易混淆詞組（Confusable Cognates）精準辨析。"
          });
        }
      },

      // ===== en3-1-u3 Generators (3) =====
      {
        templateId: "en-en3-1-u3-gen1",
        unitId: "en3-1-u3",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化科普因果產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "Prolonged coastal heatwaves can ______ coral bleaching by forcing symbiotic algae out of reef tissues.",
              correct: "trigger",
              d1: "stem from",
              d2: "mitigate",
              d3: "result from",
              rule: "熱浪（因）引發珊瑚白化（果），正向因果動詞選 trigger。"
            },
            {
              stem: "Expanded urban tree canopies help ______ summer heat-island temperatures by providing shade and evapotranspiration.",
              correct: "mitigate",
              d1: "exacerbate",
              d2: "induce",
              d3: "stem from",
              rule: "樹冠遮蔭與蒸散作用「緩解、減輕」熱島效應，應選 mitigate。"
            },
            {
              stem: "Many diagnostic errors in rural AI deployments ______ training datasets collected exclusively from wealthy urban hospitals.",
              correct: "stem from",
              d1: "trigger",
              d2: "exacerbate",
              d3: "result in",
              rule: "診斷失誤（果）源自於偏頗訓練資料（因），反向溯源選 stem from。"
            },
            {
              stem: "Unregulated groundwater pumping can ______ land subsidence, making coastal cities even more vulnerable to storm surges.",
              correct: "exacerbate",
              d1: "alleviate",
              d2: "stem from",
              d3: "be attributed to",
              rule: "超抽地下水「加劇、惡化」地層下陷，正向加劇動詞選 exacerbate。"
            },
            {
              stem: "The abrupt drop in honeybee colonies across the valley was largely ______ excessive pesticide spraying near orchards.",
              correct: "attributed to",
              d1: "triggered by leading to",
              d2: "resulting in",
              d3: "mitigated into",
              rule: "be attributed to（歸因於＋原因）符合「蜂群驟降（果）← 農藥噴灑（因）」。"
            },
            {
              stem: "Switching industrial boilers from coal to green hydrogen can significantly ______ heavy-sector carbon emissions.",
              correct: "curb",
              d1: "induce",
              d2: "exacerbate",
              d3: "arise from",
              rule: "改用綠氫能大幅「抑制、減少」碳排，應選 curb。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：因果箭頭方向相反或語意極性與句意矛盾。" },
              { text: item.d2, reason: "錯誤：正負作用（緩解 vs. 加劇）與上下文衝突。" },
              { text: item.d3, reason: "錯誤：因果方向或介系詞結構不合文法。" }
            ],
            steps: [
              "先標記主詞與受詞何者為因、何者為果，以及作用是「加劇」還是「緩解」。",
              "依據因果方向選詞：" + item.rule
            ],
            conceptBasis: "科普閱讀因果動詞方向與正負作用辨識。"
          });
        }
      },
      {
        templateId: "en-en3-1-u3-gen2",
        unitId: "en3-1-u3",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化科普推論產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "A biomedical paper states: 'In-vitro trials suggest that Compound X may slow viral replication by 45%, though toxicity in mammals remains untested.' Which conclusion is scientifically valid?",
              correct: "Compound X shows early laboratory promise, but human clinical safety is not yet established.",
              d1: "Compound X has been proven completely safe and ready for immediate hospital prescription.",
              d2: "Compound X is entirely ineffective against all viral strains.",
              d3: "Mammalian clinical trials confirmed a 100% cure rate without side effects.",
              rule: "in-vitro（體外試管）＋may suggest＋untested → 僅具早期潛力，尚未證實人體安全有效。"
            },
            {
              stem: "An observational study reports: 'Higher daily step counts correlate with lower resting heart rates among 5,000 office workers.' Which statement accurately reflects this finding?",
              correct: "Walking more frequently is statistically associated with lower resting heart rates in the surveyed group.",
              d1: "Walking alone guarantees immunity from every cardiovascular disorder.",
              d2: "Lower heart rates directly force office workers to buy running shoes.",
              d3: "The study proved zero relationship between physical movement and heart health.",
              rule: "觀察性研究呈現相關性（correlate with），不可誇大成絕對保證或因果倒置。"
            },
            {
              stem: "An AI benchmark notes: 'The screening model achieved 94% sensitivity on curated chest X-rays, yet its accuracy fell to 78% on portable bedside scans.' What can be reasonably inferred?",
              correct: "Image quality and clinical setting substantially affect the algorithm's real-world reliability.",
              d1: "Portable bedside scanners are superior to hospital radiology suites in every metric.",
              d2: "The screening model should replace human radiologists immediately in all clinics.",
              d3: "Curated datasets always mirror messy emergency-room conditions perfectly.",
              rule: "標準測試集 94% vs. 床邊可攜式掃描 78% → 顯示實地環境與影像品質顯著影響可靠度。"
            },
            {
              stem: "A climate brief states: 'Preliminary offshore wind projections appear encouraging, provided that grid-scale battery storage expands in tandem.' What is the author's tone?",
              correct: "Cautiously optimistic, emphasizing an essential infrastructure condition.",
              d1: "Unconditionally celebratory, ignoring all engineering hurdles.",
              d2: "Deeply hostile toward all forms of renewable electricity.",
              d3: "Sarcastic and dismissive of modern battery researchers.",
              rule: "preliminary + encouraging + provided that（前提條件）＝審慎樂觀（cautiously optimistic）。"
            },
            {
              stem: "A marine report notes: 'Restoring seagrass meadows could sequester carbon rapidly, yet coastal pollution still threatens newly planted beds.' Which takeaway is most accurate?",
              correct: "Seagrass restoration offers strong carbon benefits if paired with coastal water-quality protection.",
              d1: "Seagrass meadows are completely immune to agricultural runoff and sewage.",
              d2: "Planting seagrass alone will instantly reverse all global warming within a year.",
              d3: "Researchers recommend abandoning seagrass conservation altogether.",
              rule: "could（保留潛力）＋yet（污染威脅）→ 須搭配水質保護方能發揮減碳效益。"
            },
            {
              stem: "A nutrition trial states: 'Participants who ate fermented foods for eight weeks showed modest increases in gut microbial diversity compared with the control group.' Which interpretation is accurate?",
              correct: "Short-term fermented food intake was linked to measurable, though moderate, shifts in gut diversity.",
              d1: "Fermented foods completely eliminated every digestive illness in the control group.",
              d2: "Eight weeks of fermented foods caused dangerous drops in gut biodiversity.",
              d3: "The control group ate twice as much fermented food as the experimental group.",
              rule: "modest increases（適度提升）不可誇大為完全根治，亦不可顛倒實驗組與對照組。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：過度推論或使用絕對化字眼（completely / guarantees / instantly），違反保留語氣。" },
              { text: item.d2, reason: "錯誤：與原文數據或趨勢完全相反。" },
              { text: item.d3, reason: "錯誤：曲解實驗設計或無中生有。" }
            ],
            steps: [
              "圈出保留語氣詞（suggest, may, modest, correlate, provided that）。",
              "剔除絕對化與因果倒置選項：" + item.rule
            ],
            conceptBasis: "科學保留語氣（Hedging）與實證推論邊界判讀。"
          });
        }
      },
      {
        templateId: "en-en3-1-u3-gen3",
        unitId: "en3-1-u3",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        sourceTag: "分科系統權衡產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "[超綱延伸] When climate scientists warn that Arctic permafrost thaw creates a 'positive feedback loop,' what do they mean?",
              correct: "Thawing releases greenhouse gases that accelerate warming, which in turn thaws even more permafrost.",
              d1: "Thawing permafrost sends encouraging signals that polar ice is recovering rapidly.",
              d2: "Local communities overwhelmingly praise the agricultural benefits of melted tundra.",
              d3: "Rising temperatures automatically stabilize the Arctic climate back to pre-industrial norms.",
              rule: "科學術語 positive feedback 指「自我放大的失衡循環」，非正面好消息。"
            },
            {
              stem: "[超綱延伸] Why do energy analysts call fossil-powered Direct Air Capture a 'structural trade-off'?",
              correct: "The high electricity demand of running capture fans can emit nearly as much carbon as the filters remove.",
              d1: "Air filters can only operate underground where there is no ambient air.",
              d2: "Renewable grids are legally banned from supplying electricity to carbon-capture plants.",
              d3: "Capturing carbon dioxide immediately turns basalt rock into coal.",
              rule: "若以化石燃料電網驅動高耗能捕碳風扇，間接碳排將抵銷捕碳成效。"
            },
            {
              stem: "[超綱延伸] In clinical diagnostics, if a screening test for a rare pathogen comes back 'positive,' what does that result indicate?",
              correct: "The assay detected the presence of the target pathogen or biomarker.",
              d1: "The patient is guaranteed to be completely free of infection.",
              d2: "The laboratory equipment failed to analyze the sample.",
              d3: "The patient has developed permanent lifelong immunity.",
              rule: "醫學術語 test positive 指「陽性反應（檢出目標病原或指標）」。"
            },
            {
              stem: "[超綱延伸] In climate policy, what is meant by the 'moral hazard' of relying too heavily on unproven future carbon-removal technologies?",
              correct: "Overconfidence in future tech may tempt leaders to delay urgent emissions reductions today.",
              d1: "Engineers refuse to share open-source filter designs with developing nations.",
              d2: "Carbon-removal fans generate excessive noise near residential suburbs.",
              d3: "Consumers stop buying electric vehicles because battery prices fall too fast.",
              rule: "moral hazard（道德風險）在氣候政策中指「寄望未來科技解套而拖延當下減排」。"
            },
            {
              stem: "[超綱延伸] What is a 'negative feedback mechanism' in Earth's climate system?",
              correct: "A self-regulating response that dampens an initial disturbance and pushes the system back toward equilibrium.",
              d1: "A catastrophic chain reaction that permanently accelerates global temperature rise.",
              d2: "Harsh public criticism directed at meteorological agencies during typhoons.",
              d3: "A net increase in industrial smokestack emissions during winter.",
              rule: "negative feedback（負反饋）在系統科學中指「抑制作變、趨向穩定的自我調節機制」。"
            },
            {
              stem: "[超綱延伸] In emergency AI deployment, what trade-off links 'false negatives' and 'alert fatigue'?",
              correct: "Cranking up sensitivity to avoid missing rare cases spawns excessive false alarms that cause clinicians to ignore warnings.",
              d1: "Lowering hospital electricity bills automatically doubles CT scanner resolution.",
              d2: "Hiring more radiologists makes machine-learning algorithms forget their training data.",
              d3: "Turning off all alarms guarantees 100% accuracy on rural imaging hardware.",
              rule: "提高靈敏度以減少漏診（false negatives）會拉高誤報率，進而誘發警示疲乏（alert fatigue）。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：受日常字面褒貶（如 positive＝好）誤導或與科學定義相反。" },
              { text: item.d2, reason: "錯誤：與該系統科學／政策概念無關。" },
              { text: item.d3, reason: "錯誤：因果邏輯與真實科學機制不符。" }
            ],
            steps: [
              "跳脫日常字面情緒聯想，回歸系統科學與跨領域術語定義。",
              "核心概念：" + item.rule
            ],
            conceptBasis: "跨學科系統權衡（Trade-offs）與反饋迴路術語判讀。"
          });
        }
      },

      // ===== en3-2-u1 Generators (3) =====
      {
        templateId: "en-en3-2-u1-gen1",
        unitId: "en3-2-u1",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化社科概念產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "A shopper refuses to switch from an expensive legacy phone plan because the pain of potentially losing a familiar discount outweighs the joy of saving money elsewhere. Which concept explains this?",
              correct: "Loss aversion",
              d1: "Choice overload",
              d2: "Social proof",
              d3: "Positive feedback",
              rule: "損失的痛苦遠大於等量獲得的快樂，正是行為經濟學的 loss aversion（損失趨避）。"
            },
            {
              stem: "An investor who believes a tech stock will soar reads only bullish fan blogs while ignoring audited earnings warnings. Which cognitive bias is illustrated?",
              correct: "Confirmation bias",
              d1: "Loss aversion",
              d2: "Choice overload",
              d3: "Automation complacency",
              rule: "只接收支持原有成見的資訊而排斥反證，即 confirmation bias（確認偏誤）。"
            },
            {
              stem: "A city automatically enrolls new employees into a retirement savings plan while allowing them to opt out anytime, doubling participation rates. What policy tool is this?",
              correct: "A behavioral nudge",
              d1: "A false dichotomy",
              d2: "A straw man argument",
              d3: "A positive feedback loop",
              rule: "不強制禁止、透過預設選項（opt-out）溫和引導較佳行為，即 behavioral nudge（輕推）。"
            },
            {
              stem: "When a café expands its menu from 6 signature drinks to 54 customized syrups, customer ordering time triples and overall sales actually dip. Which phenomenon occurred?",
              correct: "Choice overload",
              d1: "Confirmation bias",
              d2: "Moral hazard",
              d3: "Qualified approval",
              rule: "選項過多引發決策疲勞與放棄消費，即 choice overload（選擇過載）。"
            },
            {
              stem: "Commuters enter a quiet train carriage, notice everyone else reading silently, and immediately silence their own phones without being fined. Which psychological driver is at work?",
              correct: "Social proof",
              d1: "Loss aversion",
              d2: "Alert fatigue",
              d3: "Hasty generalization",
              rule: "觀察周遭多數人的行為規範並自發效法，即 social proof（社會認同）。"
            },
            {
              stem: "A theater reviewer writes that a new documentary deserves 'qualified praise'—admiring its cinematography while questioning its one-sided interviews. What is the reviewer's stance?",
              correct: "Approving with clear reservations",
              d1: "Unconditionally enthusiastic",
              d2: "Completely hostile and dismissive",
              d3: "Indifferent to film quality",
              rule: "qualified praise 在學術與藝評中意為「有所保留的肯定」。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：該概念定義與題幹心理／經濟情境不符。" },
              { text: item.d2, reason: "錯誤：屬於不同認知機制或論證術語。" },
              { text: item.d3, reason: "錯誤：與題幹行為特徵無關。" }
            ],
            steps: [
              "抓出題幹行為特徵（怕損失／只看同溫層／預設選項／選項過多／效法同儕）。",
              "精準對應社科術語：" + item.rule
            ],
            conceptBasis: "行為經濟學與社會心理學核心閱讀術語。"
          });
        }
      },
      {
        templateId: "en-en3-2-u1-gen2",
        unitId: "en3-2-u1",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化讓步反駁產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "An editorial states: 'Admittedly, automated checkout kiosks trim labor expenses for supermarkets; nevertheless, they often frustrate elderly shoppers and increase inventory shrinkage.' What is the author's main point?",
              correct: "Automated kiosks carry serious service and loss drawbacks despite saving wages.",
              d1: "Supermarkets should immediately replace all human cashiers with kiosks.",
              d2: "Elderly shoppers prefer automated kiosks because they lower labor costs.",
              d3: "Automated kiosks never reduce labor expenses for grocery chains.",
              rule: "Admittedly 引導讓步（省工資），nevertheless 後方才是作者核心憂慮（困擾長者與增加失竊損耗）。"
            },
            {
              stem: "A policy essay writes: 'While congestion pricing undeniably irritates suburban commuters at first, cities that reinvest toll revenue into frequent buses witness lasting drops in traffic.' What is the author's stance?",
              correct: "Supportive of congestion pricing when paired with transit reinvestment.",
              d1: "Strongly opposed to any form of road tolls or public transit funding.",
              d2: "Convinced that suburban commuters never object to new road fees.",
              d3: "Skeptical that bus expansion can ever ease urban congestion.",
              rule: "While 引導讓步（起初引發不滿），主句肯定「配合公車再投資可持久改善塞車」。"
            },
            {
              stem: "A critic remarks: 'Granted, generative translation apps deliver instant drafts for travelers; yet relying on them for legal contracts risks subtle mistranslations with costly consequences.' What is the critic's primary warning?",
              correct: "Translation apps are too risky for high-stakes legal documents despite everyday convenience.",
              d1: "Travelers should stop using translation apps for ordering restaurant meals.",
              d2: "Legal contracts no longer require human attorneys to review phrasing.",
              d3: "Generative apps cannot produce fast drafts for basic travel needs.",
              rule: "Granted 為讓步，yet 後方點出「用於法律契約恐釀高昂誤譯風險」的核心警告。"
            },
            {
              stem: "An educator argues: 'Although standardized scores offer a quick snapshot across districts, treating a single exam as the sole measure of student growth blinds schools to creativity and teamwork.' What does the educator advocate?",
              correct: "Evaluating students more holistically rather than relying exclusively on one test score.",
              d1: "Abolishing creativity and teamwork in favor of faster district-wide testing.",
              d2: "Denying that standardized scores provide any cross-district snapshot.",
              d3: "Increasing the weight of single standardized exams to 100 percent.",
              rule: "Although 承認測驗具快速橫向參照功能，主句批判「單一考試定終身」並呼籲多元評量。"
            },
            {
              stem: "An urbanist writes: 'True, underground subways require immense upfront construction budgets; still, no surface highway can match their passenger capacity per lane.' What is the urbanist defending?",
              correct: "The unmatched long-term transit capacity of subways despite high initial costs.",
              d1: "Replacing underground subways with wider multi-lane expressways.",
              d2: "Claiming that subway tunnels are cheaper to excavate than paving roads.",
              d3: "Halting urban transit construction until budgets drop to zero.",
              rule: "True 讓步承認造價高昂，still 後方強力捍衛捷運無可取代的運量優勢。"
            },
            {
              stem: "A biologist observes: 'While monoculture timber plantations grow faster than mixed forests, they collapse far more easily when invasive beetles or droughts strike.' What is the biologist's key conclusion?",
              correct: "Single-species plantations trade long-term ecological resilience for short-term growth speed.",
              d1: "Mixed forests grow twice as fast as commercial monoculture plantations.",
              d2: "Invasive beetles only attack biodiverse natural woodlands.",
              d3: "Fast growth automatically protects monoculture trees against severe droughts.",
              rule: "While 讓步承認單一樹種長得快，主句強調其面對病蟲害與乾旱的脆弱性。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：誤把作者讓步或反對的對象當成作者核心主張。" },
              { text: item.d2, reason: "錯誤：否定了原文讓步子句中已經承認的事實。" },
              { text: item.d3, reason: "錯誤：與轉折主句的結論直接相反。" }
            ],
            steps: [
              "標記讓步訊號（Admittedly / While / Granted / Although / True）與轉折訊號（nevertheless / yet / still）。",
              "鎖定轉折後方真正主張：" + item.rule
            ],
            conceptBasis: "讓步反駁句構（Concession & Rebuttal）作者真實立場定位。"
          });
        }
      },
      {
        templateId: "en-en3-2-u1-gen3",
        unitId: "en3-2-u1",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        sourceTag: "分科批判邏輯產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "[超綱延伸] Speaker A suggests trimming plastic packaging on snacks. Speaker B replies, 'So you want to ban all supermarkets and starve urban families!' Which logical fallacy does Speaker B commit?",
              correct: "Straw man",
              d1: "Slippery slope",
              d2: "Appeal to tradition",
              d3: "Hasty generalization",
              rule: "刻意把溫和主張（減塑包裝）誇大扭曲成荒謬極端（關閉超市讓市民挨餓）再攻擊，即 Straw man（稻草人謬誤）。"
            },
            {
              stem: "[超綱延伸] A pundit declares: 'Either we eliminate every environmental regulation immediately, or our entire national economy will collapse into ruin.' Which fallacy is illustrated?",
              correct: "False dichotomy",
              d1: "Straw man",
              d2: "Hasty generalization",
              d3: "Circular reasoning",
              rule: "強行將多元政策空間簡化為「非 A 即 B」極端二選一，即 False dichotomy（假二分法）。"
            },
            {
              stem: "[超綱延伸] A commentator warns: 'If the school lets students wear sneakers on Fridays, soon nobody will attend class, literacy will vanish, and society will descend into chaos.' Which fallacy is this?",
              correct: "Slippery slope",
              d1: "False dichotomy",
              d2: "Ad hominem",
              d3: "Bandwagon appeal",
              rule: "缺乏中介因果證據，直接從微小改變跳躍推演到極端災難結局，即 Slippery slope（滑坡謬誤）。"
            },
            {
              stem: "[超綱延伸] After meeting two rude tourists from a neighboring city, a traveler concludes that every single resident of that city is unfriendly. Which fallacy is committed?",
              correct: "Hasty generalization",
              d1: "Straw man",
              d2: "Slippery slope",
              d3: "False dichotomy",
              rule: "僅憑極少數個案（兩名遊客）就推論全體人口，即 Hasty generalization（以偏概全）。"
            },
            {
              stem: "[超綱延伸] Instead of addressing the climate economist's carbon-tax data, a critic dismisses the study solely because the economist drives an older sedan. Which fallacy is used?",
              correct: "Ad hominem",
              d1: "False dichotomy",
              d2: "Slippery slope",
              d3: "Hasty generalization",
              rule: "不反駁論點與數據本身，轉而攻擊提出者的個人品行或生活選擇，即 Ad hominem（人身攻擊）。"
            },
            {
              stem: "[超綱延伸] An advertisement claims: 'Over two million people bought this herbal supplement this month, so it must be medically proven to cure insomnia.' Which fallacy does this rely on?",
              correct: "Bandwagon appeal (appeal to popularity)",
              d1: "Straw man",
              d2: "False dichotomy",
              d3: "Slippery slope",
              rule: "以「購買人數眾多」作為「醫學療效為真」的論據，即 Bandwagon appeal（訴諸群眾謬誤）。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：該謬誤的推理結構與題幹不符。" },
              { text: item.d2, reason: "錯誤：題幹並未呈現此種論證漏洞。" },
              { text: item.d3, reason: "錯誤：與題幹呈現的邏輯缺陷特徵不同。" }
            ],
            steps: [
              "拆解題幹論證結構（扭曲對手／非黑即白／跳躍災難／小樣本推全體／攻擊個人／訴諸人數）。",
              "精準判定謬誤：" + item.rule
            ],
            conceptBasis: "批判閱讀常見邏輯謬誤（Logical Fallacies）診斷。"
          });
        }
      },

      // ===== en3-2-u2 Generators (3) =====
      {
        templateId: "en-en3-2-u2-gen1",
        unitId: "en3-2-u2",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化搭配詞產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "Chronic sleep deprivation takes a heavy ______ on adolescents' emotional regulation and memory consolidation.",
              correct: "toll",
              d1: "charge",
              d2: "bill",
              d3: "fare",
              rule: "take a heavy toll on...（對……造成嚴重損害／代價）為學測高頻固定搭配。"
            },
            {
              stem: "Low-lying coastal neighborhoods are particularly ______ to saltwater intrusion during king tides.",
              correct: "prone",
              d1: "apt",
              d2: "likely",
              d3: "capable",
              rule: "be prone to + N（易受……影響／易於發生）固定搭配介系詞 to＋名詞。"
            },
            {
              stem: "______ light of rising wildfire risks, county officials updated building codes to mandate fire-resistant roofing.",
              correct: "In",
              d1: "At",
              d2: "By",
              d3: "Under",
              rule: "In light of...（鑑於、考量到……）為正式論說文高頻介系詞片語。"
            },
            {
              stem: "Unchecked urban sprawl has given ______ to longer commutes and fragmented wildlife habitats.",
              correct: "rise",
              d1: "lift",
              d2: "climb",
              d3: "boost",
              rule: "give rise to...（引發、導致……）為固定學術動詞搭配。"
            },
            {
              stem: "Small island nations are investing in desalination plants to ______ with prolonged dry spells.",
              correct: "cope",
              d1: "handle",
              d2: "solve",
              d3: "treat",
              rule: "cope with（應對、處理困難）搭配介系詞 with；handle / solve 為及物動詞不加 with。"
            },
            {
              stem: "The sudden collapse of the bridge was ultimately ______ to decades of deferred maintenance.",
              correct: "attributed",
              d1: "contributed",
              d2: "distributed",
              d3: "substituted",
              rule: "be attributed to...（歸因於……）；contribute to 意為「促成／貢獻於」，主詞應為原因。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：不符合英文固定搭配或介系詞語法要求。" },
              { text: item.d2, reason: "錯誤：形似或近義詞無法構成道地片語。" },
              { text: item.d3, reason: "錯誤：語意或搭配習慣與本句不合。" }
            ],
            steps: [
              "觀察空格前後的固定動詞與介系詞（on / to / of / with）。",
              "鎖定高頻搭配詞：" + item.rule
            ],
            conceptBasis: "綜合測驗高頻學術固定搭配詞（Collocations）。"
          });
        }
      },
      {
        templateId: "en-en3-2-u2-gen2",
        unitId: "en3-2-u2",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化詞性連接詞產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "______ rigorous safety inspections, two aging ferry engines still malfunctioned during the holiday rush.",
              correct: "Despite",
              d1: "Although",
              d2: "However",
              d3: "Even though",
              rule: "後方為名詞片語（無動詞），須選讓步介系詞 Despite。"
            },
            {
              stem: "The museum extended its weekend hours, ______ local residents still complained about long ticket queues.",
              correct: "yet",
              d1: "however",
              d2: "despite",
              d3: "nevertheless",
              rule: "逗號連接兩個完整獨立子句，須用對等連接詞 yet（不可用副詞 however / nevertheless）。"
            },
            {
              stem: "______ the regional power grid relies heavily on imported fuel, electricity tariffs fluctuate sharply every winter.",
              correct: "Because",
              d1: "Because of",
              d2: "Due to",
              d3: "Therefore",
              rule: "後方接完整子句（S + V）且表原因，須用從屬連接詞 Because。"
            },
            {
              stem: "Flight departures were delayed for four hours ______ dense volcanic ash drifting across the air corridor.",
              correct: "owing to",
              d1: "since",
              d2: "although",
              d3: "consequently",
              rule: "後方為名詞片語（dense volcanic ash drifting...），表原因須用複合介系詞 owing to。"
            },
            {
              stem: "Passengers must verify their boarding gates online; ______, they risk missing last-minute terminal changes.",
              correct: "otherwise",
              d1: "unless",
              d2: "despite",
              d3: "without",
              rule: "分號後配逗號引導反面結果（否則……），須用副詞 otherwise。"
            },
            {
              stem: "______ the fact that battery prices have fallen by half, rural charging stations remain unevenly distributed.",
              correct: "In spite of",
              d1: "Although",
              d2: "Whereas",
              d3: "Nevertheless",
              rule: "空格後接名詞 the fact（＋同位語子句），須用介系詞片語 In spite of。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：詞性（連接詞／介系詞／副詞）與空格標點及子句結構不符。" },
              { text: item.d2, reason: "錯誤：無法合法銜接空格後的名詞片語或獨立子句。" },
              { text: item.d3, reason: "錯誤：詞性或邏輯方向與本句結構衝突。" }
            ],
            steps: [
              "先看標點（逗號／分號）與空格後是否含有限定動詞（子句 vs. 名詞片語）。",
              "依詞性與邏輯雙重鎖定：" + item.rule
            ],
            conceptBasis: "綜合測驗詞性結構判別（連接詞 vs. 介系詞 vs. 副詞）。"
          });
        }
      },
      {
        templateId: "en-en3-2-u2-gen3",
        unitId: "en3-2-u2",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        sourceTag: "分科高階轉折產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "[超綱延伸] The city council did not demolish the century-old train depot; ______, it converted the brick hall into a public design library.",
              correct: "instead",
              d1: "conversely",
              d2: "consequently",
              d3: "meanwhile",
              rule: "前句含否定 did not demolish，後句提出替代方案（改建為圖書館），應選 instead。"
            },
            {
              stem: "[超綱延伸] Coastal provinces saw wind-power output surge by 28 percent last winter; ______, inland mountain basins experienced an unusual lull in airflow.",
              correct: "conversely",
              d1: "instead",
              d2: "indeed",
              d3: "therefore",
              rule: "並列對照兩組對象相反的數據趨勢（沿海大增 vs. 內陸減弱），應選 conversely（反觀／相反地）。"
            },
            {
              stem: "[超綱延伸] Deep-ocean fiber repairs cost millions per voyage and depend on calm seas; ______, telecom operators treat them as non-negotiable for global finance.",
              correct: "nevertheless",
              d1: "instead",
              d2: "for instance",
              d3: "accordingly",
              rule: "承認高成本與天候障礙存在，儘管如此仍視為不可或缺，屬讓步轉折 nevertheless。"
            },
            {
              stem: "[超綱延伸] Microplastics have now been detected in remote ecosystems; ______, researchers recently found synthetic fibers inside freshly fallen Antarctic snow.",
              correct: "indeed",
              d1: "conversely",
              d2: "instead",
              d3: "otherwise",
              rule: "後句進一步強化證實前句（甚至在南極新雪中都驗出），應選強化副詞 indeed。"
            },
            {
              stem: "[超綱延伸] Engineers upgraded the northern dike before typhoon season; ______, biologists replanted native reeds along the southern estuary.",
              correct: "meanwhile",
              d1: "instead",
              d2: "therefore",
              d3: "nonetheless",
              rule: "描述同一時期在兩地平行同步推進的兩項行動，應選 meanwhile。"
            },
            {
              stem: "[超綱延伸] The startup did not slash product quality to beat rival prices; ______, it offered a lifetime repair warranty that boosted customer loyalty.",
              correct: "rather",
              d1: "consequently",
              d2: "likewise",
              d3: "meanwhile",
              rule: "前句否定（did not slash），後句轉而提出相反替代策略，可用 rather（＝instead）。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：該高階副詞所表達的邏輯關係（對照／因果／替代）與前後句不符。" },
              { text: item.d2, reason: "錯誤：未能精準呼應前句的否定、平行或強化訊號。" },
              { text: item.d3, reason: "錯誤：語用功能與上下文銜接方向矛盾。" }
            ],
            steps: [
              "判斷前後兩句關係：前否後代（instead/rather）、雙向對照（conversely）、讓步（nevertheless）、同向加碼（indeed）、同步平行（meanwhile）。",
              "精準鎖定：" + item.rule
            ],
            conceptBasis: "C1 高階篇章轉折副詞（Discourse Adverbs）細微語用辨析。"
          });
        }
      },

      // ===== en3-2-u3 Generators (3) =====
      {
        templateId: "en-en3-2-u3-gen1",
        unitId: "en3-2-u3",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化中式英文診斷產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "Which sentence correctly fixes the Chinglish error 'There are many commuters take the metro to avoid traffic jams'?",
              correct: "There are many commuters who take the metro to avoid traffic jams.",
              d1: "There are many commuters took the metro to avoid traffic jams.",
              d2: "There have many commuters taking the metro to avoid traffic jams.",
              d3: "Many commuters are take the metro to avoid traffic jams.",
              rule: "單一子句不可有兩個限定動詞（are 與 take），須加關代 who 或改分詞 taking。"
            },
            {
              stem: "Which sentence correctly fixes the Chinglish error 'Because he missed the last ferry, so he stayed on the island overnight'?",
              correct: "Because he missed the last ferry, he stayed on the island overnight.",
              d1: "Because of he missed the last ferry, he stayed on the island overnight.",
              d2: "He missed the last ferry, because he stayed on the island overnight.",
              d3: "Because missing the last ferry, so he stayed on the island overnight.",
              rule: "英文一對主從句只需一個連接詞，不可並用 Because 與 so。"
            },
            {
              stem: "Which sentence correctly fixes the Chinglish error 'We are very convenient to buy train tickets on our phones'?",
              correct: "It is very convenient for us to buy train tickets on our phones.",
              d1: "We are convenient for buying train tickets on our phones.",
              d2: "To buy train tickets on our phones are very convenient for us.",
              d3: "It is very convenient of us to buy train tickets on our phones.",
              rule: "convenient 不可用人當主詞，正確句型為 It is convenient for sb to V。"
            },
            {
              stem: "Which sentence correctly fixes the Chinglish error 'Reading bilingual magazines helps students learn much useful knowledge'?",
              correct: "Reading bilingual magazines helps students acquire much useful knowledge.",
              d1: "Reading bilingual magazines helps students to learning much useful knowledge.",
              d2: "Read bilingual magazines helps students gain many useful knowledges.",
              d3: "Reading bilingual magazines help students acquire much useful knowledge.",
              rule: "knowledge 為不可數名詞且搭配 acquire / gain（而非 learn），動名詞主詞配單數動詞 helps。"
            },
            {
              stem: "Which sentence correctly fixes the Chinglish error 'He is possible to finish the robotics prototype before noon'?",
              correct: "It is possible for him to finish the robotics prototype before noon.",
              d1: "He is possible finishing the robotics prototype before noon.",
              d2: "It is possible of him finishing the robotics prototype before noon.",
              d3: "He is possibly to finish the robotics prototype before noon.",
              rule: "possible 不可用人當主詞（應用 It is possible for sb to V 或改用 He is likely to V）。"
            },
            {
              stem: "Which sentence correctly fixes the Chinglish error 'Although the trail was steep and muddy, but the hikers reached the summit'?",
              correct: "Although the trail was steep and muddy, the hikers reached the summit.",
              d1: "Despite the trail was steep and muddy, the hikers reached the summit.",
              d2: "Although the trail steep and muddy, but the hikers reached the summit.",
              d3: "The trail was steep and muddy, although the hikers reached the summit.",
              rule: "Although 與 but 不可同時使用；刪去 but 即為正確讓步複句。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：仍殘留雙動詞、介系詞誤接子句或形容詞主詞誤用等中式病句。" },
              { text: item.d2, reason: "錯誤：出現 There have、可數不可數誤用或因果倒置錯誤。" },
              { text: item.d3, reason: "錯誤：主詞動詞不一致或介系詞搭配錯誤。" }
            ],
            steps: [
              "診斷原句中式病灶（雙動詞／Because...so／人當主詞配 convenient 或 possible／不道地搭配）。",
              "套用修正規則：" + item.rule
            ],
            conceptBasis: "五大中式英文（Chinglish）病句診斷與道地修正。"
          });
        }
      },
      {
        templateId: "en-en3-2-u3-gen2",
        unitId: "en3-2-u3",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        sourceTag: "參數化中譯英句型產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "Which sentence best translates「唯有透過持續的跨領域對話，我們才能解決複雜的氣候危機」using inversion?",
              correct: "Only through continuous interdisciplinary dialogue can we resolve the complex climate crisis.",
              d1: "Only through continuous interdisciplinary dialogue we can resolve the complex climate crisis.",
              d2: "Only through continuous interdisciplinary dialogue, so we can resolve the complex climate crisis.",
              d3: "Only continuous interdisciplinary dialogue can we resolve the complex climate crisis.",
              rule: "Only + 介系詞片語置句首，主句須部分倒裝（can we resolve）。"
            },
            {
              stem: "Which sentence best translates「規律閱讀不僅能拓展我們的視野，也能培養批判思考能力」using negative inversion?",
              correct: "Not only does regular reading broaden our horizons, but it also cultivates critical thinking skills.",
              d1: "Not only regular reading broadens our horizons, but also it cultivates critical thinking skills.",
              d2: "Not only do regular reading broaden our horizons, but it also cultivates critical thinking skills.",
              d3: "Not only does regular reading broadens our horizons, and it also cultivates critical thinking skills.",
              rule: "Not only 置句首倒裝，單數主詞配 does＋原形 broaden，後方呼應 but... also。"
            },
            {
              stem: "Which sentence best translates「人們普遍認為，早期的數位素養教育有助於青少年辨識假訊息」?",
              correct: "It is widely believed that early digital literacy education helps teenagers identify misinformation.",
              d1: "People are widely believed that early digital literacy education helps teenagers identify misinformation.",
              d2: "It widely believes that early digital literacy education helps teenagers identifying misinformation.",
              d3: "That is widely believed early digital literacy education helps teenagers identify misinformation.",
              rule: "「人們普遍認為……」固定句型為 It is widely believed that + S V。"
            },
            {
              stem: "Which sentence best translates「隨著高齡人口快速增加，社區長照資源的需求也隨之攀升」?",
              correct: "With the rapid growth of the aging population, the demand for community long-term care resources has climbed accordingly.",
              d1: "With the aging population grows rapidly, the demand for community long-term care resources climbs.",
              d2: "Along with the rapid growth of the aging population, so the demand for long-term care resources has climbed.",
              d3: "As the rapid growth of the aging population, the demand for community long-term care resources climbed.",
              rule: "With + 名詞片語表伴隨趨勢（不可接完整子句，亦不可再加 so）。"
            },
            {
              stem: "Which sentence best translates「無可否認地，人工智慧已徹底改變現代人的工作方式」?",
              correct: "There is no denying that artificial intelligence has fundamentally transformed how modern people work.",
              d1: "There is no deny that artificial intelligence has fundamentally transformed how modern people work.",
              d2: "It is no denying that artificial intelligence has fundamentally transformed how do modern people work.",
              d3: "There has no denying that artificial intelligence fundamentally transformed how modern people work.",
              rule: "There is no denying that + S V（無可否認地……），間接問句 how modern people work 不倒裝。"
            },
            {
              stem: "Which sentence best translates「直到親眼看見海灘上堆積的塑膠垃圾，他才意識到減塑有多迫切」?",
              correct: "Not until he saw the plastic waste piled on the beach did he realize how urgent reducing plastic is.",
              d1: "Not until he saw the plastic waste piled on the beach he realized how urgent reducing plastic is.",
              d2: "Not until did he see the plastic waste piled on the beach he realized how urgent reducing plastic is.",
              d3: "Until he did not see the plastic waste piled on the beach, he realized how urgent reducing plastic is.",
              rule: "Not until + 副詞子句置句首，主句（而非從屬子句）須部分倒裝（did he realize）。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：漏掉倒裝、誤用人當被動主詞或介系詞誤接子句。" },
              { text: item.d2, reason: "錯誤：助動詞單複數、倒裝位置或連接詞多餘。" },
              { text: item.d3, reason: "錯誤：原形動詞未還原、虛主詞誤用或語意扭曲。" }
            ],
            steps: [
              "鎖定中文關鍵骨架（唯有…／不僅…而且…／普遍認為／隨著／無可否認／直到…才…）。",
              "套用高分中譯英句型：" + item.rule
            ],
            conceptBasis: "學測中譯英高分骨架句型與倒裝規則。"
          });
        }
      },
      {
        templateId: "en-en3-2-u3-gen3",
        unitId: "en3-2-u3",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        sourceTag: "C1 學術修辭升級產生器",
        build: function (variantIndex) {
          var pool = [
            {
              stem: "[超綱延伸] Which revision best upgrades 'We saw many breakthroughs in battery chemistry during the past ten years' using a C1 inanimate subject?",
              correct: "The past decade has witnessed remarkable breakthroughs in battery chemistry.",
              d1: "The past decade was seen many breakthroughs in battery chemistry.",
              d2: "During the past ten years witnessed remarkable breakthroughs in battery chemistry.",
              d3: "We made a witnessing of remarkable breakthroughs in battery chemistry.",
              rule: "以時間名詞片語 The past decade 當無靈主詞，搭配主動動詞 has witnessed。"
            },
            {
              stem: "[超綱延伸] Which revision best upgrades 'Because housing prices rose sharply, young couples could not buy downtown apartments' using nominalization and a strong verb?",
              correct: "Soaring housing prices have prevented young couples from purchasing downtown apartments.",
              d1: "Because of soaring housing prices prevented young couples to buy downtown apartments.",
              d2: "Soaring housing prices made a prevention for young couples from buying downtown apartments.",
              d3: "Housing prices rose sharply, preventing young couples to purchase downtown apartments.",
              rule: "名詞化主詞 Soaring housing prices 搭配強動詞 prevent + O + from V-ing。"
            },
            {
              stem: "[超綱延伸] Which revision best upgrades 'Because people use smartphones late at night, teenagers do not get enough deep sleep' using an inanimate subject?",
              correct: "Late-night smartphone use deprives teenagers of restorative deep sleep.",
              d1: "Late-night smartphone use deprives teenagers from restorative deep sleep.",
              d2: "Because late-night smartphone use, teenagers are deprived with deep sleep.",
              d3: "Teenagers witness late-night smartphone use to deprive their deep sleep.",
              rule: "無靈主詞搭配黃金動詞 deprive sb of sth（剝奪某人之某物，介系詞必用 of）。"
            },
            {
              stem: "[超綱延伸] Which revision eliminates bloated nominalization in 'The ministry conducted an investigation of the oil spill and made a revision to safety rules'?",
              correct: "The ministry investigated the oil spill and revised safety rules.",
              d1: "The ministry performed an investigating of the oil spill and did a revising to rules.",
              d2: "An investigation of the oil spill was conducted with a revision making to rules.",
              d3: "The ministry had a conduct of investigating the oil spill and revising rules.",
              rule: "將空洞弱動詞＋抽象名詞（conducted an investigation / made a revision）直接還原為強動詞 investigated / revised。"
            },
            {
              stem: "[超綱延伸] Which revision best upgrades 'When urban parks were expanded, residents felt much less summer heat stress' into concise C1 prose?",
              correct: "The expansion of urban parks has substantially alleviated residents' summer heat stress.",
              d1: "The expansion of urban parks has made a substantial alleviation for residents' heat stress.",
              d2: "When expanding urban parks, residents were alleviated their summer heat stress.",
              d3: "Urban parks expanded, so which alleviated residents' summer heat stress.",
              rule: "精煉名詞化主詞 The expansion of urban parks 搭配單一強動詞 alleviated。"
            },
            {
              stem: "[超綱延伸] Which revision best upgrades 'Because the drought lasted for months, farmers lost almost half of their tea harvest' using an inanimate subject?",
              correct: "The prolonged drought cost farmers nearly half of their tea harvest.",
              d1: "The prolonged drought spent farmers nearly half of their tea harvest.",
              d2: "Because of the prolonged drought cost farmers nearly half of their tea harvest.",
              d3: "The prolonged drought made a loss of nearly half of their tea harvest to farmers.",
              rule: "無靈主詞 The prolonged drought 搭配動詞 cost + sb + sth（使某人損失……），精簡有力。"
            }
          ];
          var item = pool[variantIndex % pool.length];
          return makeMCQ(this, variantIndex, {
            stem: item.stem,
            correctText: item.correct,
            correctReason: "正確：" + item.rule,
            distractors: [
              { text: item.d1, reason: "錯誤：動詞語態、介系詞搭配（deprive of / prevent from）或用字（spend）有誤。" },
              { text: item.d2, reason: "錯誤：介系詞片語誤當主詞、過度名詞化累贅或懸垂分詞錯誤。" },
              { text: item.d3, reason: "錯誤：句法殘缺、關代誤用或空洞弱動詞拖累節奏。" }
            ],
            steps: [
              "挑選精煉無靈主詞（時間／現象／名詞化片語），避開空洞弱動詞（make a... / conduct a...）。",
              "搭配精準 C1 強動詞：" + item.rule
            ],
            conceptBasis: "C1 學術修辭：無靈主詞（Inanimate Subjects）與精準名詞化（Nominalization）。"
          });
        }
      }
    ]
  };
})();
