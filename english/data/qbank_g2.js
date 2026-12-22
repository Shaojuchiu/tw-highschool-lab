/* ==========================================================================
   台灣高中 108 課綱互動學習網 — 英文科高二擴充題庫（36 題長篇閱讀＋18 組參數化產生器）
   掛載全域變數：window.ENGLISH_EXTRA_G2
   版權聲明：所有英文長篇閱讀、雙文本、數據表、題目、詳解與產生器皆為 100% 原創撰寫。
   ========================================================================== */
(function () {
  var LABELS = ["A", "B", "C", "D"];

  function buildShuffledMC(cfg) {
    var ansIdx = cfg.variantIndex % 4;
    var slots = [null, null, null, null];
    slots[ansIdx] = { text: cfg.correctText, reason: cfg.correctReason };
    var dPtr = 0;
    for (var i = 0; i < 4; i++) {
      if (i !== ansIdx) {
        slots[i] = {
          text: cfg.distractors[dPtr].text,
          reason: cfg.distractors[dPtr].reason
        };
        dPtr++;
      }
    }
    var options = [];
    var optionAnalysis = {};
    for (var j = 0; j < 4; j++) {
      var lbl = LABELS[j];
      options.push({ label: lbl, text: slots[j].text });
      optionAnalysis[lbl] = slots[j].reason;
    }
    return {
      id: cfg.templateId + "-v" + (cfg.variantIndex + 1),
      templateId: cfg.templateId,
      unitId: cfg.unitId,
      questionType: "parametric",
      difficulty: cfg.difficulty,
      isExtended: !!cfg.isExtended,
      sourceTag: cfg.sourceTag,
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

  /* ========================================================================
     12 篇原創學測級英文長文／雙文本（每篇 210–300 字，每篇衍 3 題，共 36 題）
     ======================================================================== */
  var P_U1_A = {
    title: "Vertical Forests and Urban Microclimates",
    meta: "原創素養長文｜都市設計｜約 235 字",
    blocks: [
      {
        label: "Passage",
        body: "Rising above crowded avenues in Milan, Singapore, and Taipei, residential towers wrapped in hundreds of living trees have become emblems of sustainable architecture. Known as vertical forests, these high-rises replace reflective glass facades with staggered concrete balconies capable of supporting mature shrubs and medium-sized trees. Designed to mimic natural woodland layers, the greenery shades exterior walls from direct summer sunlight while filtering airborne particulate matter.\n\nAdvocates emphasize measurable microclimate gains. Monitoring studies conducted across two subtropical cities found that shaded apartment walls remained up to 6 degrees Celsius cooler than exposed concrete slabs nearby, trimming summer air-conditioning loads by nearly a fifth. With rainwater collected on roofs and routed through automated drip lines, irrigation requires far less municipal water than critics initially feared. Furthermore, birds and pollinating insects have colonized upper balconies, creating unexpected ecological corridors high above street traffic.\n\nYet structural engineers and housing analysts urge caution before treating vertical forests as a universal blueprint. Supporting tons of wet soil and resisting typhoon-force winds demand reinforced steel frames and thicker concrete decks, driving up construction carbon emissions before a single tree is planted. Ongoing pruning by rope-access arborists also raises monthly maintenance fees, often placing such residences beyond middle-income budgets. Viewed realistically, vertical forests offer valuable ecological lessons, though planting dense street-level canopies remains a far more affordable strategy for cooling entire neighborhoods."
      }
    ]
  };

  var P_U1_B = {
    title: "Biomimicry in High-Speed Rail and Wind Power",
    meta: "原創素養長文｜生物仿生｜約 235 字",
    blocks: [
      {
        label: "Passage",
        body: "When Japan's earliest bullet trains exceeded 270 kilometers per hour in the 1990s, engineers encountered an unexpected acoustic problem. Plunging into narrow mountain tunnels at high speed, the blunt-nosed locomotives compressed air ahead of them like pistons, triggering thunderous sonic booms at the tunnel exits that rattled windows hundreds of meters away. Searching for a quieter geometry, an engineer who happened to be an avid birdwatcher noticed how kingfishers dive from air into water—two fluids of drastically different density—without creating a splash.\n\nModeling the train's nose after the kingfisher's tapered beak, the design team reshaped the front car into a fifteen-meter streamlined wedge. Having tested prototypes in wind tunnels, they achieved striking results: the redesigned train not only met strict residential noise standards, but also consumed 15 percent less electricity while traveling 10 percent faster.\n\nA similar biological insight later transformed wind turbine blades. Studying humpback whales, marine biologists discovered that the bumpy ridges along the whales' flippers, called tubercles, delay aerodynamic stall and allow agile underwater turns. Applying scalloped edges inspired by these ridges to turbine blades, engineers enabled wind farms to capture energy smoothly even in turbulent gusts. Far from copying nature blindly, biomimicry succeeds when designers translate evolutionary trade-offs into practical mechanical solutions."
      }
    ]
  };

  var P_U2_A = {
    title: "Counterfactual Thinking in Human Decision Science",
    meta: "原創素養長文｜認知心理｜約 235 字",
    blocks: [
      {
        label: "Passage",
        body: "Whenever an athlete misses a medal by a hundredth of a second or a commuter watches train doors slide shut two steps ahead, the human mind instinctively launches into 'what-if' simulations. Psychologists call this mental habit counterfactual thinking—imagining how past events might have unfolded differently had a single choice been altered. Far from being mere daydreaming, counterfactuals fall into two distinct directions: upward counterfactuals imagine better outcomes ('If I had reviewed that chapter, I would have passed'), whereas downward ones imagine worse fates ('Had the driver braked a second later, the crash would have been fatal').\n\nExperimental studies reveal a fascinating emotional paradox. Olympic bronze medalists frequently appear happier on the podium than silver medalists, even though silver objectively ranks higher. Researchers explain that silver winners naturally generate upward counterfactuals—fixating on how close they came to gold—while bronze winners rely on downward comparisons, feeling relieved that they nearly missed the podium altogether.\n\nDespite the sting of regret, upward counterfactuals serve a vital adaptive function. By pinpointing controllable mistakes, they help people formulate concrete plans for future challenges. However, therapists caution that when counterfactuals focus on unchangeable circumstances, persistent rumination can fuel anxiety rather than growth. The healthiest thinkers treat regret not as a permanent verdict, but as diagnostic feedback."
      }
    ]
  };

  var P_U2_B = {
    title: "What If Earth Had No Axial Tilt?",
    meta: "原創雙文本｜氣候與天文｜約 260 字",
    blocks: [
      {
        label: "Text A (Climate Modeling Perspective)",
        body: "Earth's 23.5-degree axial tilt is the primary engine behind our familiar cycle of spring, summer, autumn, and winter. Were our planet to orbit upright at zero degrees, every latitude would receive a nearly constant angle of sunlight year-round. Equatorial regions would endure relentless heat without seasonal relief, while polar zones would remain locked in perpetual twilight. Climate simulations suggest that without summer thawing in the high latitudes, snow would accumulate over millennia into vast ice sheets, reflecting more solar energy back into space and cooling the entire globe dramatically."
      },
      {
        label: "Text B (Ecological & Agricultural Impact)",
        body: "Beyond reshaping temperature belts, a tilt-free Earth would dismantle biological rhythms evolved over millions of years. Countless migratory birds, hibernating mammals, and flowering plants rely on changing day length to trigger breeding and dormancy. Had seasons never existed, staple grain crops such as wheat and rice—which depend on distinct wet, dry, and cool phases—might never have been domesticated at scale. Moreover, human societies would face permanent regional traps: tropical populations would struggle against year-round mosquito-borne diseases, since freezing winters would no longer interrupt insect life cycles. In short, seasonal hardship has ironically been one of civilization's greatest catalysts for innovation."
      }
    ]
  };

  var P_U3_A = {
    title: "The Architecture of Attention in Digital Media",
    meta: "原創素養長文｜數位媒體｜約 245 字",
    blocks: [
      {
        label: "Passage",
        body: "For most of human history, information was scarce and costly to distribute; today, it is abundant, while human attention has become the scarcest commodity. Recognizing this shift, major social platforms abandoned chronological feeds in favor of algorithmic streams engineered to maximize time spent on screen. Features such as infinite scroll, autoplay previews, and intermittent notification badges borrow directly from behavioral psychology, removing natural stopping cues that once prompted readers to close a newspaper or finish a television broadcast.\n\n[  SLOT 1  ] When users refresh a feed, they never know whether the next swipe will deliver an inspiring clip, a friend's update, or nothing interesting at all. This unpredictability triggers small surges of dopamine, keeping fingers moving even when viewers report feeling bored or fatigued. Consequently, brief five-minute breaks routinely stretch into forty-minute sessions.\n\nIn response, a growing movement of designers advocates 'humane technology' that respects cognitive limits. Several news apps now publish finite daily editions with a clear 'You are all caught up' screen, deliberately restoring a sense of completion. Likewise, some operating systems allow users to switch displays to grayscale at night, stripping away the vivid red icons that hijack peripheral vision. Ultimately, reclaiming focus requires not only individual willpower, but also digital environments designed to let people leave."
      }
    ]
  };

  var P_U3_B = {
    title: "Sponge Cities: Rethinking Urban Flood Management",
    meta: "原創素養長文｜都市水文｜約 240 字",
    blocks: [
      {
        label: "Passage",
        body: "Throughout the twentieth century, municipal engineers fought urban flooding with a single philosophy: channel rainwater off streets and into concrete pipes as rapidly as possible. While this 'gray infrastructure' worked adequately during moderate storms, decades of paving over wetlands and soil have left modern cities sealed beneath waterproof asphalt. When climate-intensified cloudbursts dump a month's rainfall in two hours, underground drains quickly overwhelm, sending contaminated runoff surging across roads and subway entrances.\n\nTo address this vulnerability, urban planners in Asia and Europe are embracing the 'sponge city' model. Rather than treating storm water solely as a nuisance to expel, sponge designs absorb, filter, and store rain where it falls. Permeable pavements allow water to seep into gravel beds below; sunken rain gardens planted with native reeds temporarily hold excess runoff; and restored riverfront parks act as sacrificial floodplains during peak typhoons. Later, during dry summer weeks, the stored water irrigates street trees and cools overheated neighborhoods.\n\nNevertheless, hydrologists stress that green infrastructure cannot completely replace underground drainage in dense megacities. Extreme typhoons still exceed soil absorption capacity, meaning cities must pair permeable parks with upgraded detention tanks. Combining natural absorption with engineered capacity offers the most resilient defense against unpredictable skies."
      }
    ]
  };

  var P_U4_A = {
    title: "Direct Air Capture: Promise and Thermodynamic Limits",
    meta: "原創素養長文｜氣候科技｜約 245 字",
    blocks: [
      {
        label: "Passage",
        body: "Rarely has a climate technology sparked both intense optimism and fierce skepticism as quickly as Direct Air Capture, or DAC. Using giant banks of fans and chemical filters, DAC facilities pull ambient air through absorbents that selectively bind carbon dioxide. Once saturated, the filters are heated to release concentrated CO2, which can then be pumped deep underground into basalt rock formations where it mineralizes permanently into stone.\n\nNot only can DAC plants operate almost anywhere without competing for arable farmland, but they also offer a potential tool for offsetting emissions from sectors that are notoriously hard to electrify, such as long-haul aviation and steelmaking. In Iceland, pilot facilities powered by abundant geothermal steam have already demonstrated that captured carbon can be locked underground within two years.\n\nYet physicists remind policymakers of an unforgiving thermodynamic reality. Because carbon dioxide makes up only about 0.04 percent of Earth's atmosphere—roughly 250 times more diluted than smokestack exhaust—extracting it directly from open air demands enormous amounts of energy. Unless DAC plants run strictly on surplus zero-carbon electricity, their net climate benefit shrinks dramatically. Furthermore, at current costs exceeding 600 dollars per ton, DAC remains far pricier than preventing emissions at the source. Only when paired with rapid cuts in fossil fuel use can carbon removal play a meaningful supporting role."
      }
    ]
  };

  var P_U4_B = {
    title: "The Hidden Economy of Nighttime Pollination",
    meta: "原創素養長文｜生態研究｜約 235 字",
    blocks: [
      {
        label: "Passage",
        body: "Mention pollinators, and most people immediately picture honeybees and butterflies zigzagging across sunlit meadows. Little did ecologists realize until recently how heavily flowering ecosystems also depend on an overlooked nocturnal workforce: moths. Tracking pollen grains stuck to insects across British farmlands, a research team discovered that moths visited nearly half of all wildflower species—including several clover and bramble varieties that daytime bees largely ignored.\n\nUnlike bees, which collect pollen purposefully to feed their larvae and often stick to a single plant species per trip, moths feed on nectar alone and transport pollen accidentally on their fuzzy undersides. Yet this seemingly casual habit yields a major ecological advantage. Flying longer distances under the cover of darkness, moths connect isolated hedgerows and fragmented forest patches, sustaining genetic diversity across plant populations that might otherwise become inbred.\n\nUnfortunately, the spread of bright LED streetlights is disrupting this nocturnal network. Field experiments revealed that artificially lit meadows experienced a 60 percent drop in nighttime moth visits compared with dark control plots, leading to a measurable decline in fruit production even when daytime bees remained plentiful. Seldom has a simple conservation fix been so clear: shielding outdoor lamps downward and dimming unnecessary rural lighting can protect vital midnight pollinators without sacrificing human safety."
      }
    ]
  };

  var P_U5_A = {
    title: "How Bilingual Brains Manage Cognitive Control",
    meta: "原創素養長文｜神經語言學｜約 245 字",
    blocks: [
      {
        label: "Passage",
        body: "For much of the early twentieth century, educators worried that raising children with two languages would confuse developing minds and delay academic progress. Modern neuroimaging, however, has overturned that assumption completely. Brain scans demonstrate that in a fluent bilingual speaker, both language systems remain simultaneously active—even when the person is reading, listening, or speaking in only one language. To prevent words from the unintended language from intruding, the brain continuously recruits networks in the prefrontal cortex responsible for attention switching and conflict monitoring.\n\nThis constant mental workout led cognitive scientists to hypothesize a broad 'bilingual advantage' in non-verbal executive tasks, such as ignoring visual distractors or adapting to shifting rules. Yet recent large-scale replications — involving thousands of participants across multiple countries — have yielded far more nuanced findings. While bilinguals do not consistently outperform monolinguals on simple laboratory reaction tests, longitudinal clinical records suggest that lifelong active bilingualism may delay the outward behavioral symptoms of dementia by an average of four years, even when physical brain scans show comparable levels of tissue aging.\n\nResearchers attribute this resilience to 'cognitive reserve' — the brain's ability to reroute functions through alternative neural pathways strengthened by decades of managing two linguistic systems. Thus, the value of bilingualism lies less in instant test-score boosts than in long-term neural flexibility."
      }
    ]
  };

  var P_U5_B = {
    title: "Deep-Sea Hydrothermal Vents and the Origins of Life",
    meta: "原創素養長文｜海洋地質｜約 240 字",
    blocks: [
      {
        label: "Passage",
        body: "Until 1977, biology textbooks stated as an unshakable rule that all complex ecosystems on Earth ultimately depend on sunlight and photosynthesis. That consensus shattered when oceanographers descending 2,500 meters near the Galápagos Rift encountered towering mineral chimneys — known as hydrothermal vents — gushing superheated, mineral-rich water into pitch-black abyssal plains. Thriving around these scalding vents were dense colonies of giant red tubeworms, pale shrimp, and eyeless crabs, none of which had ever seen a ray of sunlight.\n\nSubsequent chemical analyses revealed that the foundation of this abyssal food web is chemosynthesis: specialized bacteria oxidize hydrogen sulfide and methane dissolved in vent fluids to convert carbon into organic nutrients. Giant tubeworms, which lack both mouths and digestive tracts, harbor billions of these symbiotic microbes inside a specialized organ, exchanging oxygen from seawater for a steady supply of bacterial sugars.\n\nThe discovery that life can flourish solely on geochemical energy has reshaped astrobiology as well. Evidence has steadily accumulated that icy moons such as Jupiter's Europa and Saturn's Enceladus conceal salty subsurface oceans warmed by tidal friction against rocky cores. If hydrothermal vents operate on those distant seafloors, planetary scientists argue, alien microbial ecosystems could exist far beyond the Sun's traditional habitable zone."
      }
    ]
  };

  var P_U6_A = {
    title: "Algorithmic Dynamic Pricing: Efficiency or Exploitation?",
    meta: "原創雙文本｜科技與經濟｜約 265 字",
    blocks: [
      {
        label: "Text A",
        body: "Dynamic pricing — adjusting rates in real time based on demand, inventory, and weather — has long governed airline seats and hotel rooms. Today, software enables grocery chains, concert venues, and ride-hailing apps to update prices by the minute. Supporters argue that flexible pricing allocates scarce resources far more rationally than rigid price tags. When a sudden downpour doubles ride requests, higher fares incentivize more drivers to log on, shortening wait times for passengers who urgently need transport. Similarly, supermarkets using electronic shelf labels can automatically discount perishable produce hours before closing, slashing food waste while helping budget-conscious shoppers."
      },
      {
        label: "Text B",
        body: "While real-time discounts on expiring groceries clearly benefit both consumers and the environment, algorithmic pricing crosses an ethical line when it exploits personal data rather than transparent market supply. Several retail investigations have documented 'surveillance pricing,' where two shoppers browsing the exact same flight or household item receive different quotes based on their device type, location history, or urgency signals. Unlike a visible snowstorm that explains higher delivery fees, hidden individualized markups erode public trust and leave ordinary households unable to budget reliably. Policymakers should distinguish between open demand-based adjustments and opaque personal profiling, requiring firms to disclose whenever algorithms tailor prices to an individual user."
      }
    ]
  };

  var P_U6_B = {
    title: "Global Grid-Scale Battery Storage Expansion (2020–2024)",
    meta: "原創圖表混合長文｜能源科技｜約 250 字",
    blocks: [
      {
        label: "Passage",
        body: "As wind and solar farms supply a growing share of national electricity, power grids face an unavoidable mismatch: sunlight peaks at midday, whereas household demand surges after sunset. Grid-scale battery installations have emerged as the fastest-growing bridge across this gap, storing surplus midday power and discharging it within milliseconds during evening peaks. Falling lithium-iron-phosphate (LFP) cell costs — down nearly 40 percent since 2020 — have accelerated utility adoption across every major continent.\n\nYet regional growth patterns vary sharply depending on policy incentives and grid bottlenecks. East Asia led total installed capacity throughout the five-year span, backed by domestic battery manufacturing and mandatory storage quotas for new solar plants. North America recorded the second-largest volume, driven largely by rapid deployments in Texas and California to stabilize summer heatwave loads. Meanwhile, Europe's share remained smaller in absolute gigawatt-hours (GWh) but posted a steep relative surge in 2024 after energy security reforms streamlined grid permits. Analysts caution, however, that current lithium batteries excel mainly at 2-to-4-hour daily shifts; bridging multi-day winter wind lulls will still require complementary technologies such as pumped hydro or green hydrogen."
      },
      {
        label: "Installed Grid-Scale Battery Capacity (GWh)",
        body: "Region | 2020 | 2022 | 2024 | 2020–2024 Growth\nEast Asia | 12 | 34 | 86 | +617%\nNorth America | 8 | 25 | 62 | +675%\nEurope | 4 | 11 | 28 | +600%\nRest of World | 2 | 6 | 16 | +700%\nGlobal Total | 26 | 76 | 192 | +638%"
      }
    ]
  };

  /* ========================================================================
     staticByUnit：每單元 6 題（2 篇長文 × 3 題），全冊 36 題精準 A=9, B=9, C=9, D=9
     ======================================================================== */
  var staticByUnit = {
    "en2-1-u1": [
      {
        id: "en-en2-1-u1-r1",
        unitId: "en2-1-u1",
        questionType: "reading",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U1_A,
        stem: "According to the second paragraph, what measurable cooling benefit did vertical forests achieve in two subtropical cities?",
        options: [
          { label: "A", text: "Shaded apartment walls stayed up to 6°C cooler, cutting summer cooling loads by almost 20 percent." },
          { label: "B", text: "Street-level temperatures dropped by 15 degrees across entire metropolitan areas." },
          { label: "C", text: "Automated drip lines eliminated the need for air conditioning in all seasons." },
          { label: "D", text: "Reflective glass facades bounced away 80 percent of direct summer sunlight." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位第二段第二句：shaded apartment walls remained up to 6 degrees Celsius cooler than exposed concrete slabs nearby, trimming summer air-conditioning loads by nearly a fifth.",
            "nearly a fifth（近五分之一）即 almost 20 percent。"
          ],
          conceptBasis: "細節定位與分數／百分比同義轉換（nearly a fifth = almost 20%）。",
          optionAnalysis: {
            A: "正確：精準對應 6°C 降溫與減少近五分之一夏季空調負荷。",
            B: "錯誤：降溫 6°C 發生在受遮蔭的公寓外牆，並非整個大都會降溫 15 度。",
            C: "錯誤：原文只說減少空調負荷，並非完全不需要冷氣。",
            D: "錯誤：垂直森林是用陽台植栽「取代」反光玻璃帷幕（replace reflective glass facades）。"
          }
        }
      },
      {
        id: "en-en2-1-u1-r2",
        unitId: "en2-1-u1",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U1_A,
        stem: "Why do structural engineers and housing analysts hesitate to view vertical forests as a universal solution?",
        options: [
          { label: "A", text: "Birds and insects refuse to nest on high-rise concrete balconies." },
          { label: "B", text: "Reinforced structures raise upfront carbon emissions and specialized upkeep drives up housing costs." },
          { label: "C", text: "Roof rainwater collection systems violate municipal safety codes in subtropical cities." },
          { label: "D", text: "Trees planted on balconies fail to filter any airborne particulate matter." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位第三段：為承重濕土與抗颱風，需強化鋼構與加厚樓板（driving up construction carbon emissions）；此外高空垂降修剪樹木推升每月管理費（beyond middle-income budgets）。"
          ],
          conceptBasis: "轉折段（Yet...）核心限制歸納。",
          optionAnalysis: {
            A: "錯誤：第二段明言鳥類與授粉昆蟲已進駐高樓陽台。",
            B: "正確：完整涵蓋建造碳排提高與高昂維護費拉高居住門檻兩大理由。",
            C: "錯誤：原文未提及屋頂集水違反市政安全法規。",
            D: "錯誤：第一段明言植栽可過濾空氣懸浮微粒。"
          }
        }
      },
      {
        id: "en-en2-1-u1-r3",
        unitId: "en2-1-u1",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U1_A,
        stem: "[超綱延伸] What is the author's overall stance toward vertical forests in the passage?",
        options: [
          { label: "A", text: "Completely dismissive of their ecological value." },
          { label: "B", text: "Unconditionally enthusiastic about replacing all apartments with them." },
          { label: "C", text: "Appreciative of their design insights while favoring street-level greenery for broad affordability." },
          { label: "D", text: "Indifferent to both urban heat islands and housing affordability." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "綜觀末句總結：Viewed realistically, vertical forests offer valuable ecological lessons, though planting dense street-level canopies remains a far more affordable strategy for cooling entire neighborhoods.",
            "作者肯定其生態設計啟發，但務實指出街道行道樹林蔭在全面降溫上更平價可行。"
          ],
          conceptBasis: "從結論段讓步結構（offer valuable lessons, though...）判別作者整體立場。",
          optionAnalysis: {
            A: "錯誤：作者明確肯定其降溫與生態廊道價值，並非全面否定。",
            B: "錯誤：作者反對將其視為放諸四海皆準的萬用藍圖。",
            C: "正確：精準捕捉「肯定生態啟發＋主張平價街道植樹更適合大範圍推廣」的平衡立場。",
            D: "錯誤：全文高度關注微氣候降溫與中產負擔能力，絕非冷漠。"
          }
        }
      },
      {
        id: "en-en2-1-u1-r4",
        unitId: "en2-1-u1",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U1_B,
        stem: "What originally caused the loud tunnel booms experienced by Japan's early bullet trains?",
        options: [
          { label: "A", text: "Wind turbine blades spinning near mountain railway tracks." },
          { label: "B", text: "Kingfishers colliding with train windows at high speed." },
          { label: "C", text: "Excessive electricity surging through overhead power lines." },
          { label: "D", text: "Blunt train noses compressing air ahead of them inside narrow tunnels." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位第一段第二句分詞構句：Plunging into narrow mountain tunnels at high speed, the blunt-nosed locomotives compressed air ahead of them like pistons, triggering thunderous sonic booms..."
          ],
          conceptBasis: "分詞構句（Plunging... / triggering...）因果鏈理解。",
          optionAnalysis: {
            A: "錯誤：風力發電機是第三段另舉的仿生案例。",
            B: "錯誤：翠鳥是設計靈感來源，並非撞擊車窗。",
            C: "錯誤：原文未提及電力過載造成音爆。",
            D: "正確：鈍頭車頭像活塞般壓縮狹窄隧道內的空氣，在出口引發音爆。"
          }
        }
      },
      {
        id: "en-en2-1-u1-r5",
        unitId: "en2-1-u1",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U1_B,
        stem: "How did humpback whale flippers inspire improvements in wind energy technology?",
        options: [
          { label: "A", text: "Scalloped blade edges modeled on whale tubercles helped turbines run smoothly in gusty winds." },
          { label: "B", text: "Whale skin coatings prevented turbine towers from rusting near the ocean." },
          { label: "C", text: "Turbine blades were lengthened to fifteen meters to match whale flippers." },
          { label: "D", text: "Engineers eliminated all aerodynamic drag by making blades completely flat and smooth." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位第三段：座頭鯨鰭上的瘤狀突起（tubercles）可延緩失速；工程師將波浪狀邊緣（scalloped edges）應用於葉片，使風機在亂流強陣風中仍能平順捕獲能量。"
          ],
          conceptBasis: "科普長文仿生機制與分詞片語（Studying... / Applying...）細節對應。",
          optionAnalysis: {
            A: "正確：精準對應 tubercles 啟發波浪狀葉片邊緣，在亂流陣風下平順發電。",
            B: "錯誤：原文未提及防鏽塗層。",
            C: "錯誤：十五公尺是第二段新幹線車頭的長度，屬於移花接木干擾。",
            D: "錯誤：設計正是刻意加上波浪凹凸而非完全平坦光滑。"
          }
        }
      },
      {
        id: "en-en2-1-u1-r6",
        unitId: "en2-1-u1",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U1_B,
        stem: "[超綱延伸] What does the final sentence imply about successful biomimicry?",
        options: [
          { label: "A", text: "Engineers should duplicate biological shapes identically without considering physics." },
          { label: "B", text: "Only birdwatchers and marine biologists are qualified to design modern machines." },
          { label: "C", text: "Designers must understand underlying evolutionary principles and adapt them to engineering needs." },
          { label: "D", text: "Biomimicry is useful for transportation but ineffective for renewable energy." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "解析末句：Far from copying nature blindly, biomimicry succeeds when designers translate evolutionary trade-offs into practical mechanical solutions.",
            "關鍵在於「絕非盲目抄襲外觀」，而是將演化權衡轉化為務實的機械解法。"
          ],
          conceptBasis: "結論句核心理念推論與 Far from... 否定對比理解。",
          optionAnalysis: {
            A: "錯誤：與 Far from copying nature blindly（絕非盲目複製）正相反。",
            B: "錯誤：原文舉例有賞鳥工程師，但不代表只有他們能設計機器（過度推論）。",
            C: "正確：精準詮釋將演化原理轉化為工程實務解法。",
            D: "錯誤：第三段風力發電機正是再生能源成功案例。"
          }
        }
      }
    ],

    "en2-1-u2": [
      {
        id: "en-en2-1-u2-r1",
        unitId: "en2-1-u2",
        questionType: "reading",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U2_A,
        stem: "Which of the following is an example of a 'downward counterfactual' as defined in the first paragraph?",
        options: [
          { label: "A", text: "'If I had practiced two more hours, I would have won first place.'" },
          { label: "B", text: "'Had I not worn my seatbelt, the minor collision could have been far worse.'" },
          { label: "C", text: "'If the store opens at nine tomorrow, I will buy fresh bread.'" },
          { label: "D", text: "'Whenever water freezes, its volume expands slightly.'" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位第一段定義：downward counterfactuals imagine worse fates（向下反事實思考想像更糟的結局，例如「要是晚一秒煞車就會致命」）。",
            "比對四個選項，只有「要是沒繫安全帶，這場小擦撞本來會糟得多」符合想像更糟結局的定義。"
          ],
          conceptBasis: "專有名詞語境定義與假設語氣實例套用。",
          optionAnalysis: {
            A: "錯誤：想像更好結果（贏得第一名），屬於 upward counterfactual。",
            B: "正確：想像更壞後果（原本會更嚴重），精準符合 downward counterfactual。",
            C: "錯誤：對未來的真實條件（Type 1），非對過去的反事實思考。",
            D: "錯誤：科學真理（Type 0），非假設情境。"
          }
        }
      },
      {
        id: "en-en2-1-u2-r2",
        unitId: "en2-1-u2",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U2_A,
        stem: "Why do Olympic bronze medalists often look happier than silver medalists according to the passage?",
        options: [
          { label: "A", text: "Bronze medalists receive larger cash bonuses from national sponsors." },
          { label: "B", text: "Silver medalists are usually too exhausted to smile on the podium." },
          { label: "C", text: "Bronze medalists rarely care about winning gold in future competitions." },
          { label: "D", text: "Silver winners dwell on narrowly missing gold, whereas bronze winners feel relieved to make the podium." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位第二段第三句：銀牌得主傾向產生向上反事實思考（耿耿於懷差一點拿金牌），而銅牌得主傾向向下比較（慶幸自己差點連頒獎台都上不去）。"
          ],
          conceptBasis: "心理學對比實驗因果理解。",
          optionAnalysis: {
            A: "錯誤：原文未提及獎金多寡。",
            B: "錯誤：原文未提體力耗盡。",
            C: "錯誤：原文並未說銅牌選手不在乎未來奪金。",
            D: "正確：精準對應銀牌向上比較（差點奪金）與銅牌向下比較（差點無牌）。"
          }
        }
      },
      {
        id: "en-en2-1-u2-r3",
        unitId: "en2-1-u2",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U2_A,
        stem: "[超綱延伸] According to the final paragraph, when does upward counterfactual thinking become harmful rather than helpful?",
        options: [
          { label: "A", text: "When people repeatedly obsess over past factors they had no power to change." },
          { label: "B", text: "When athletes analyze controllable errors to improve their next performance." },
          { label: "C", text: "When commuters compare their travel time with a worse traffic jam." },
          { label: "D", text: "When thinkers use past regret as practical feedback for future planning." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位第三段轉折句：However, therapists caution that when counterfactuals focus on unchangeable circumstances, persistent rumination can fuel anxiety rather than growth.",
            "當反覆執著於「無法改變的環境因素（unchangeable circumstances）」時，反芻思考只會助長焦慮而非成長。"
          ],
          conceptBasis: "轉折條件子句細節定位與詞彙 rumination（反芻思慮）語境理解。",
          optionAnalysis: {
            A: "正確：對應 focus on unchangeable circumstances 與 persistent rumination can fuel anxiety。",
            B: "錯誤：分析可控錯誤屬於正向適應功能。",
            C: "錯誤：與更糟塞車比較屬於向下反事實思考。",
            D: "錯誤：把遺憾當作診斷回饋正是末句推薦的健康思維。"
          }
        }
      },
      {
        id: "en-en2-1-u2-r4",
        unitId: "en2-1-u2",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本閱讀",
        passage: P_U2_B,
        stem: "In Text A, what long-term effect would the absence of summer thawing in polar zones trigger?",
        options: [
          { label: "A", text: "Equatorial oceans would freeze solid within a single decade." },
          { label: "B", text: "Earth's axial tilt would automatically rebound back to 23.5 degrees." },
          { label: "C", text: "Growing polar ice sheets would reflect more sunlight and cool the planet globally." },
          { label: "D", text: "High-latitude forests would expand rapidly due to year-round warmth." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位 Text A 末句：without summer thawing in the high latitudes, snow would accumulate over millennia into vast ice sheets, reflecting more solar energy back into space and cooling the entire globe dramatically."
          ],
          conceptBasis: "Text A 假設情境（Were our planet... / without...）因果鏈解析。",
          optionAnalysis: {
            A: "錯誤：赤道反而會面臨持續酷熱（relentless heat）。",
            B: "錯誤：原文未提地軸會自動恢復傾斜。",
            C: "正確：冰雪累積成冰蓋，反射更多太陽能回太空，導致全球劇烈降溫。",
            D: "錯誤：高緯度地區會陷入永恆微光與冰封，而非終年溫暖。"
          }
        }
      },
      {
        id: "en-en2-1-u2-r5",
        unitId: "en2-1-u2",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本閱讀",
        passage: P_U2_B,
        stem: "How does Text B expand upon the scenario introduced in Text A?",
        options: [
          { label: "A", text: "It challenges Text A's claim that Earth currently tilts at 23.5 degrees." },
          { label: "B", text: "It shifts from physical climate mechanics to consequences for wildlife, farming, and human health." },
          { label: "C", text: "It argues that a tilt-free Earth would make staple grains easier to harvest." },
          { label: "D", text: "It proposes engineering solutions to eliminate mosquito-borne diseases." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "Text B 開頭以 Beyond reshaping temperature belts（除了重塑溫度帶之外）銜接 Text A，接著依序探討候鳥／植物生態節律、小麥稻米馴化與熱帶蚊媒疾病。"
          ],
          conceptBasis: "雙文本結構分工與銜接關係分析。",
          optionAnalysis: {
            A: "錯誤：Text B 並未質疑地軸傾角數據。",
            B: "正確：由 Text A 的物理氣候模擬延伸至生態、農業與人類健康衝擊。",
            C: "錯誤：Text B 指出沒有季節，小麥與稻米可能根本無法大規模馴化。",
            D: "錯誤：文中未提出消滅蚊媒疾病的工程解方。"
          }
        }
      },
      {
        id: "en-en2-1-u2-r6",
        unitId: "en2-1-u2",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階雙文本",
        passage: P_U2_B,
        stem: "[超綱延伸] Why does the author of Text B describe seasonal hardship as 'ironically one of civilization's greatest catalysts for innovation'?",
        options: [
          { label: "A", text: "Because severe winters forced people to invent ways to tilt Earth's axis." },
          { label: "B", text: "Because freezing temperatures eliminated all migratory birds and mammals." },
          { label: "C", text: "Because human societies can only survive in perpetual polar twilight." },
          { label: "D", text: "Because though seasons bring harsh conditions, they also enabled crop cycles and broke pest patterns." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "回顧 Text B 全段論證：雖然季節交替帶來寒冬考驗（hardship），但也提供小麥稻米所需的乾濕冷暖循環，且嚴冬能中斷熱帶蚊媒昆蟲的生命週期。",
            "因此作者以 ironically（諷刺／出乎意料地）點出季節考驗反而催化了人類文明發展。"
          ],
          conceptBasis: "修辭語氣 ironically 與全文論點整合推論。",
          optionAnalysis: {
            A: "錯誤：人類無法改變地軸傾角。",
            B: "錯誤：季節交替是候鳥與哺乳動物演化的節律，而非消滅牠們。",
            C: "錯誤：原文未說人類只能在極地微光中生存。",
            D: "正確：精準整合季節循環促成穀物馴化與寒冬中斷病媒害蟲兩大正面效應。"
          }
        }
      }
    ],

    "en2-1-u3": [
      {
        id: "en-en2-1-u3-r1",
        unitId: "en2-1-u3",
        questionType: "reading",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創篇章結構長文",
        passage: P_U3_A,
        stem: "Which sentence best fits [ SLOT 1 ] at the beginning of the second paragraph?",
        options: [
          { label: "A", text: "Newspaper printing presses were invented in Europe during the fifteenth century." },
          { label: "B", text: "Most social media users prefer paying high monthly fees for printed magazines." },
          { label: "C", text: "At the heart of this design lies the principle of variable rewards." },
          { label: "D", text: "As a result, grayscale displays have already eliminated all online advertising." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "前段結尾提到無限捲動、自動播放與間歇通知借鏡行為心理學。",
            "後句緊接解釋：使用者刷新動態時永遠不知道下一次滑動會看到精采影片還是無聊內容（unpredictability 不確定性觸發多巴胺）。",
            "只有「這套設計的核心在於『不定期獎勵（variable rewards）』原則」同時回指 this design 並引出後句的隨機刷新機制。"
          ],
          conceptBasis: "篇章結構之指示詞回指（this design）與段落主題句功能。",
          optionAnalysis: {
            A: "錯誤：十五世紀印刷機與第二段演算法多巴胺機制完全脫節。",
            B: "錯誤：原文未提使用者偏好付費紙本雜誌。",
            C: "正確：this design 承接前段介面設計，variable rewards 精準總領後句的隨機刷新與多巴胺效應。",
            D: "錯誤：灰階模式在第三段才首次出現，此處提前出現違反篇章順序。"
          }
        }
      },
      {
        id: "en-en2-1-u3-r2",
        unitId: "en2-1-u3",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U3_A,
        stem: "Why do some news applications display a 'You are all caught up' screen according to the third paragraph?",
        options: [
          { label: "A", text: "To restore a clear stopping cue that infinite scrolling removed." },
          { label: "B", text: "To encourage readers to refresh the feed continuously for dopamine boosts." },
          { label: "C", text: "To hide breaking news stories behind bright red notification badges." },
          { label: "D", text: "To force users to switch their phones off before noon." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "對照第一段（removing natural stopping cues）與第三段（deliberately restoring a sense of completion）。",
            "顯示「您已讀完今日內容」的有限版本，正是為了重建被無限捲動移除的「停止訊號／完成感」。"
          ],
          conceptBasis: "跨段前後呼應（stopping cues ↔ sense of completion）理解。",
          optionAnalysis: {
            A: "正確：呼應首段移除停止訊號與末段刻意重建完成感。",
            B: "錯誤：與「人本科技」尊重認知極限的宗旨正相反。",
            C: "錯誤：紅點通知是搶奪注意力的設計，非「讀完提示」的目的。",
            D: "錯誤：原文未說強迫使用者中午前關機。"
          }
        }
      },
      {
        id: "en-en2-1-u3-r3",
        unitId: "en2-1-u3",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U3_A,
        stem: "[超綱延伸] What does the phrase 'this shift' in the second sentence of the first paragraph refer to?",
        options: [
          { label: "A", text: "The move from smartphone screens back to printed newspapers." },
          { label: "B", text: "The switch from colorful icons to nighttime grayscale displays." },
          { label: "C", text: "The replacement of television broadcasts by five-minute coffee breaks." },
          { label: "D", text: "The transition from information scarcity to an abundance of content competing for limited attention." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "往回定位首句：過去資訊稀缺且分發昂貴；今日資訊過剩，反而是人類注意力成了最稀缺的商品。",
            "外殼名詞 this shift 完整打包這項「從資訊稀缺轉為注意力稀缺」的結構性轉變。"
          ],
          conceptBasis: "外殼名詞（this shift）跨句回指前句完整命題。",
          optionAnalysis: {
            A: "錯誤：首句未提回歸紙本報紙。",
            B: "錯誤：灰階顯示出現在第三段。",
            C: "錯誤：首句並未說五分鐘休息取代電視。",
            D: "正確：完整對應首句資訊從稀缺變豐富、注意力轉為最稀缺資源的轉變。"
          }
        }
      },
      {
        id: "en-en2-1-u3-r4",
        unitId: "en2-1-u3",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U3_B,
        stem: "How does the 'sponge city' approach differ fundamentally from twentieth-century 'gray infrastructure'?",
        options: [
          { label: "A", text: "It seals entire urban districts under thicker waterproof asphalt." },
          { label: "B", text: "It absorbs, filters, and stores rainwater locally instead of solely rushing it into pipes." },
          { label: "C", text: "It bans all underground drainage tanks and relies only on rooftop fans." },
          { label: "D", text: "It pumps contaminated runoff directly into subway stations during typhoons." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "對照第一段與第二段：灰色基礎建設追求盡快將雨水排入混凝土管線；海綿城市則採 Rather than... 對比句構，強調就地吸收、過濾並儲存雨水（absorb, filter, and store rain where it falls）。"
          ],
          conceptBasis: "對比轉承語（Rather than...）核心概念差異定位。",
          optionAnalysis: {
            A: "錯誤：鋪滿不透水瀝青正是導致淹水的舊問題。",
            B: "正確：精準對比就地吸收過濾儲水與單純快速排入管線的差異。",
            C: "錯誤：第三段明言仍需搭配升級的地下滯洪池，並未禁止。",
            D: "錯誤：雨水灌入地鐵是傳統排水超載的災情，非海綿城市設計。"
          }
        }
      },
      {
        id: "en-en2-1-u3-r5",
        unitId: "en2-1-u3",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U3_B,
        stem: "Which of the following is NOT mentioned as a feature of sponge city design in the second paragraph?",
        options: [
          { label: "A", text: "Giant offshore seawalls built to block ocean tides." },
          { label: "B", text: "Permeable pavements that let rainwater seep into gravel beds." },
          { label: "C", text: "Sunken rain gardens planted with native reeds." },
          { label: "D", text: "Restored riverfront parks functioning as temporary floodplains." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "本題為反向題（NOT mentioned）。",
            "核對第二段分號列舉的三項設計：permeable pavements、sunken rain gardens planted with native reeds、restored riverfront parks as sacrificial floodplains。",
            "原文完全未提及外海巨型防波堤（offshore seawalls）。"
          ],
          conceptBasis: "列舉細節核對與反向題排除法。",
          optionAnalysis: {
            A: "正確（本項敘述錯誤／不符合文意）：第二段並未提及外海防波堤。",
            B: "不選（本項符合文意）：對應 Permeable pavements allow water to seep into gravel beds below。",
            C: "不選（本項符合文意）：對應 sunken rain gardens planted with native reeds。",
            D: "不選（本項符合文意）：對應 restored riverfront parks act as sacrificial floodplains。"
          }
        }
      },
      {
        id: "en-en2-1-u3-r6",
        unitId: "en2-1-u3",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U3_B,
        stem: "[超綱延伸] What is the main purpose of the third paragraph beginning with 'Nevertheless'?",
        options: [
          { label: "A", text: "To prove that sponge cities fail to store any water for dry summer weeks." },
          { label: "B", text: "To argue that European cities never experience extreme cloudbursts." },
          { label: "C", text: "To qualify the sponge city concept by stressing the need to combine green and engineered drainage." },
          { label: "D", text: "To urge urban planners to remove all native reeds from riverfront parks." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "轉折副詞 Nevertheless 引導水文學家的保留意見：極端颱風仍會超越土壤吸水上限，因此高密度大都會必須將「綠色海綿設施」與「地下滯洪工程」結合。",
            "修辭動詞 qualify（限定／補充保留條件）精準描繪第三段功能。"
          ],
          conceptBasis: "轉折段修辭目的與高階動詞 qualify 語意辨識。",
          optionAnalysis: {
            A: "錯誤：第二段已肯定其夏季蓄水降溫功能，第三段並非推翻此點。",
            B: "錯誤：原文未說歐洲城市從不遭遇豪雨。",
            C: "正確：透過 Nevertheless 為海綿城市加上務實條件，主張綠能吸收與工程排水並重。",
            D: "錯誤：原文未建議移除原生蘆葦。"
          }
        }
      }
    ],

    "en2-2-u1": [
      {
        id: "en-en2-2-u1-r1",
        unitId: "en2-2-u1",
        questionType: "reading",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U4_A,
        stem: "According to the first and second paragraphs, what happens to captured CO2 at pilot DAC facilities in Iceland?",
        options: [
          { label: "A", text: "It is released back into smokestacks to boost steel production." },
          { label: "B", text: "It is mixed with jet fuel to power long-haul passenger aircraft." },
          { label: "C", text: "It is spread across arable farmland as chemical fertilizer." },
          { label: "D", text: "It is injected underground into basalt rock where it turns permanently into stone." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位第一段末句與第二段末句：濃縮後的二氧化碳被泵入地下玄武岩層（basalt rock formations），並在兩年內永久礦化為岩石（mineralizes permanently into stone）。"
          ],
          conceptBasis: "科普流程閱讀與細節定位。",
          optionAnalysis: {
            A: "錯誤：並非排回煙囪。",
            B: "錯誤：航空業是難減排部門的例子，冰島廠並非將碳混入航空燃油。",
            C: "錯誤：第二段明言 DAC 不與農地競爭，也未提及製成化肥。",
            D: "正確：精準對應 pumped deep underground into basalt rock formations where it mineralizes permanently into stone。"
          }
        }
      },
      {
        id: "en-en2-2-u1-r2",
        unitId: "en2-2-u1",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U4_A,
        stem: "Why does Direct Air Capture require such massive amounts of energy according to physicists?",
        options: [
          { label: "A", text: "Geothermal steam is only available in tropical countries." },
          { label: "B", text: "Carbon dioxide is extremely diluted in open air compared with factory exhaust." },
          { label: "C", text: "Basalt rock formations constantly leak trapped gas back into the atmosphere." },
          { label: "D", text: "Chemical filters must be replaced every twenty minutes." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位第三段第二句：大氣中二氧化碳濃度僅約 0.04%，比煙囪廢氣稀薄約 250 倍（250 times more diluted），因此在開放空氣中直接捕碳極度耗能。"
          ],
          conceptBasis: "熱力學因果解釋與比較數據閱讀。",
          optionAnalysis: {
            A: "錯誤：冰島位於高緯度，地熱並非僅存於熱帶。",
            B: "正確：精準對應 0.04% 與 250 times more diluted than smokestack exhaust。",
            C: "錯誤：原文說礦化後會永久封存為石頭。",
            D: "錯誤：原文未提及濾網每二十分鐘更換一次。"
          }
        }
      },
      {
        id: "en-en2-2-u1-r3",
        unitId: "en2-2-u1",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U4_A,
        stem: "[超綱延伸] What does the final inverted sentence ('Only when paired with rapid cuts in fossil fuel use can carbon removal play a meaningful supporting role') emphasize?",
        options: [
          { label: "A", text: "DAC alone can replace all efforts to cut fossil fuel emissions." },
          { label: "B", text: "Governments should ban geothermal power plants near basalt formations." },
          { label: "C", text: "Carbon removal is only effective as a supplement alongside rapid emission reductions." },
          { label: "D", text: "Direct Air Capture costs less than preventing emissions at power plants." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "解析末句 Only when... 倒裝句：唯有搭配快速削減化石燃料使用，碳移除技術才能扮演有意義的「輔助角色（supporting role）」。",
            "前移 Only when 強調「源頭減排」是不可或缺的先決條件。"
          ],
          conceptBasis: "Only when 倒裝句之核心主張與修飾詞 supporting role 理解。",
          optionAnalysis: {
            A: "錯誤：與 supporting role（輔助角色）正相反。",
            B: "錯誤：冰島地熱驅動 DAC 在文中屬正面示範。",
            C: "正確：精準對應「僅能作為快速減排之外的輔助工具」。",
            D: "錯誤：原文明言每噸逾 600 美元，遠比源頭減排昂貴（far pricier）。"
          }
        }
      },
      {
        id: "en-en2-2-u1-r4",
        unitId: "en2-2-u1",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U4_B,
        stem: "What unexpected ecological advantage comes from moths' casual, long-distance nighttime foraging?",
        options: [
          { label: "A", text: "They link separated plant patches and help maintain genetic diversity." },
          { label: "B", text: "They collect pollen specifically to feed their larvae inside hives." },
          { label: "C", text: "They eliminate daytime bees from British farmlands." },
          { label: "D", text: "They thrive best under bright, unshielded LED streetlights." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位第二段後半：Flying longer distances under the cover of darkness, moths connect isolated hedgerows and fragmented forest patches, sustaining genetic diversity across plant populations..."
          ],
          conceptBasis: "對比句構（Unlike bees...）與生態優勢定位。",
          optionAnalysis: {
            A: "正確：精準對應連結孤立樹籬與破碎林地、維持植物基因多樣性。",
            B: "錯誤：刻意採花粉餵幼蟲的是蜜蜂，而非蛾類。",
            C: "錯誤：原文未說蛾類排擠蜜蜂。",
            D: "錯誤：第三段指出強光 LED 街燈使蛾類造訪量銳減 60%。"
          }
        }
      },
      {
        id: "en-en2-2-u1-r5",
        unitId: "en2-2-u1",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U4_B,
        stem: "What did the field experiment on artificially lit meadows reveal?",
        options: [
          { label: "A", text: "Daytime bees fully compensated for the loss of nighttime moth visits." },
          { label: "B", text: "Artificial light increased wildflower fruit production by 60 percent." },
          { label: "C", text: "Moths ignored clover and bramble species completely." },
          { label: "D", text: "Nighttime moth visits plunged by 60 percent and fruit yields fell despite abundant daytime bees." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位第三段第二句：人工照明草地的夜間蛾類造訪下降 60%，導致結果量明顯下滑，即使白天蜜蜂數量依然充足（even when daytime bees remained plentiful）。"
          ],
          conceptBasis: "實驗對照組數據與讓步子句（even when...）理解。",
          optionAnalysis: {
            A: "錯誤：白天蜜蜂充足但結果量仍下滑，顯示蜜蜂無法完全彌補。",
            B: "錯誤：是蛾類造訪「下降」60%，且結果量減少。",
            C: "錯誤：第一段指出蛾類造訪了蜜蜂常忽略的苜蓿與荊棘。",
            D: "正確：完整符合 60% 降幅與結果量下降的實驗結果。"
          }
        }
      },
      {
        id: "en-en2-2-u1-r6",
        unitId: "en2-2-u1",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U4_B,
        stem: "[超綱延伸] What practical solution does the final inverted sentence recommend to protect nocturnal pollinators?",
        options: [
          { label: "A", text: "Removing all streetlights from major urban highways." },
          { label: "B", text: "Directing outdoor lamp shields downward and dimming needless rural lights." },
          { label: "C", text: "Replacing wildflower meadows with brightly lit greenhouses." },
          { label: "D", text: "Introducing honeybee colonies into dark forest patches at night." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "定位末句倒裝句（Seldom has a simple conservation fix been so clear:）冒號後的具體做法：shielding outdoor lamps downward and dimming unnecessary rural lighting（加裝向下遮光罩並調暗非必要鄉村照明）。"
          ],
          conceptBasis: "否定副詞倒裝（Seldom has...）引導結論解方定位。",
          optionAnalysis: {
            A: "錯誤：原文強調「不犧牲人類安全（without sacrificing human safety）」，並未主張拆除所有高速公路路燈。",
            B: "正確：精準對應向下遮光與調暗非必要鄉村照明。",
            C: "錯誤：原文未提及溫室。",
            D: "錯誤：蜜蜂為日行性授粉者，原文未提此做法。"
          }
        }
      }
    ],

    "en2-2-u2": [
      {
        id: "en-en2-2-u2-r1",
        unitId: "en2-2-u2",
        questionType: "reading",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U5_A,
        stem: "According to the first paragraph, what happens inside a fluent bilingual's brain when speaking just one language?",
        options: [
          { label: "A", text: "Both language systems stay active at the same time, requiring control networks to block interference." },
          { label: "B", text: "The unused language shuts down completely until the speaker switches topics." },
          { label: "C", text: "The prefrontal cortex stops monitoring attention to save mental energy." },
          { label: "D", text: "Academic progress slows down because words from both languages merge randomly." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位第一段第三、四句：腦部掃描顯示雙語者的兩套語言系統會「同時保持活躍（remain simultaneously active）」，大腦須持續動用前額葉皮質（prefrontal cortex）抑制非目標語言的詞彙干擾。"
          ],
          conceptBasis: "神經科學長難句核心機制讀取。",
          optionAnalysis: {
            A: "正確：精準對應兩套系統同時活躍與前額葉皮質抑制干擾。",
            B: "錯誤：與 simultaneously active 正相反。",
            C: "錯誤：前額葉皮質反而是「持續被徵召（continuously recruits）」。",
            D: "錯誤：延緩學業進展是二十世紀初已被推翻的舊觀念。"
          }
        }
      },
      {
        id: "en-en2-2-u2-r2",
        unitId: "en2-2-u2",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U5_A,
        stem: "What did recent large-scale studies and longitudinal clinical records reveal about the 'bilingual advantage'?",
        options: [
          { label: "A", text: "Bilinguals always score dramatically higher on every short reaction-time test." },
          { label: "B", text: "Bilingualism completely prevents physical aging of brain tissue." },
          { label: "C", text: "Simple lab reaction gains are inconsistent, yet lifelong bilingualism may delay dementia symptoms by about four years." },
          { label: "D", text: "Monolinguals develop greater cognitive reserve than lifelong bilinguals." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位第二段末句（While... 讓步長句）：雙語者在簡單實驗室反應測驗上未必穩定勝過單語者，但長期臨床紀錄顯示終身雙語者出現失智外顯症狀的時間平均延後約四年（即使腦部組織物理老化程度相當）。"
          ],
          conceptBasis: "多層讓步長難句（While..., longitudinal records suggest that..., even when...）精準拆解。",
          optionAnalysis: {
            A: "錯誤：原文明言 do not consistently outperform monolinguals on simple laboratory reaction tests。",
            B: "錯誤：原文指出物理腦組織老化程度相當（comparable levels of tissue aging），延後的是「外顯行為症狀」。",
            C: "正確：精準整合實驗室測驗結果分歧與臨床失智症狀延後四年兩大發現。",
            D: "錯誤：認知儲備（cognitive reserve）是長期管理雙語系統所強化，非單語者較高。"
          }
        }
      },
      {
        id: "en-en2-2-u2-r3",
        unitId: "en2-2-u2",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U5_A,
        stem: "[超綱延伸] In the third paragraph, how does the author clarify the term 'cognitive reserve'?",
        options: [
          { label: "A", text: "By quoting a twentieth-century educator's criticism of bilingual schooling." },
          { label: "B", text: "By using a dash to attach an appositive explanation about rerouting functions through alternative neural pathways." },
          { label: "C", text: "By listing four specific languages that build stronger memory than others." },
          { label: "D", text: "By contrasting it with physical exercise and dietary habits." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "檢視第三段第一句結構：'cognitive reserve' — the brain's ability to reroute functions through alternative neural pathways strengthened by decades of managing two linguistic systems.",
            "作者直接以破折號（—）引出同位語名詞片語，精準定義該術語。"
          ],
          conceptBasis: "破折號同位語定義結構（Term — Appositive Definition）辨識。",
          optionAnalysis: {
            A: "錯誤：二十世紀初教育家在第一段被反駁，未用於定義此詞。",
            B: "正確：破折號後緊接同位語片語，清楚解釋大腦透過替代神經路徑重新繞道的能力。",
            C: "錯誤：原文未列舉特定語言比較。",
            D: "錯誤：原文未提及運動或飲食。"
          }
        }
      },
      {
        id: "en-en2-2-u2-r4",
        unitId: "en2-2-u2",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U5_B,
        stem: "How do giant red tubeworms survive without mouths or digestive tracts near hydrothermal vents?",
        options: [
          { label: "A", text: "They swim up to sunlit surface waters once a month to photosynthesize." },
          { label: "B", text: "They filter sunken leaves and plankton through their outer shells." },
          { label: "C", text: "They consume eyeless crabs and pale shrimp whole." },
          { label: "D", text: "They host chemosynthetic bacteria inside an internal organ that supply them with sugars." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位第二段第二句：Giant tubeworms, which lack both mouths and digestive tracts, harbor billions of these symbiotic microbes inside a specialized organ, exchanging oxygen from seawater for a steady supply of bacterial sugars."
          ],
          conceptBasis: "含非限定關係子句與分詞片語的科普長句理解。",
          optionAnalysis: {
            A: "錯誤：牠們棲息於 2,500 公尺深海，從未見過陽光。",
            B: "錯誤：原文未提濾食落葉或浮游生物。",
            C: "錯誤：沒有口器與消化道，不可能吞食蟹蝦。",
            D: "正確：體內特化器官共生數十億化能合成細菌，以氧氣換取細菌製造的糖分。"
          }
        }
      },
      {
        id: "en-en2-2-u2-r5",
        unitId: "en2-2-u2",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創長篇閱讀",
        passage: P_U5_B,
        stem: "Why did the 1977 discovery near the Galápagos Rift alter astrobiologists' search for extraterrestrial life?",
        options: [
          { label: "A", text: "It proved that photosynthesis can occur even in total darkness." },
          { label: "B", text: "It confirmed that giant tubeworms already live on Jupiter's moon Europa." },
          { label: "C", text: "It showed ecosystems can run on geochemical energy, making subsurface oceans on icy moons plausible habitats." },
          { label: "D", text: "It demonstrated that tidal friction freezes rocky planetary cores solid." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "定位第三段：生命可純靠地球化學能量（geochemical energy）繁衍，加上木衛二（Europa）與土衛二（Enceladus）冰層下可能存在受潮汐摩擦加熱的鹹水海洋，意味著傳統太陽適居帶之外也可能孕育微生物生態系。"
          ],
          conceptBasis: "同位語子句（The discovery that... / Evidence... that...）邏輯推展理解。",
          optionAnalysis: {
            A: "錯誤：深海依靠的是「化能合成（chemosynthesis）」而非光合作用。",
            B: "錯誤：原文僅推測「可能存在外星微生物」，並非已證實木衛二有管蟲。",
            C: "正確：精準對應化能生態系拓展了冰衛星冰下海洋的適居可能性。",
            D: "錯誤：潮汐摩擦是「加熱（warmed）」而非凍結地核。"
          }
        }
      },
      {
        id: "en-en2-2-u2-r6",
        unitId: "en2-2-u2",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階閱讀",
        passage: P_U5_B,
        stem: "[超綱延伸] In the first paragraph, what is the grammatical function of 'none of which had ever seen a ray of sunlight'?",
        options: [
          { label: "A", text: "A non-defining relative clause referring back to the vent colonies of tubeworms, shrimp, and crabs." },
          { label: "B", text: "An appositive clause explaining the noun 'photosynthesis'." },
          { label: "C", text: "A dangling participial phrase modifying 'oceanographers'." },
          { label: "D", text: "The main subject of the sentence 'Thriving around these scalding vents...'." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "分析原句：Thriving around these scalding vents were dense colonies of giant red tubeworms, pale shrimp, and eyeless crabs, none of which had ever seen a ray of sunlight.",
            "前半為分詞倒裝主句，逗點後 none of which 引導非限定關係子句，which 回指前述管蟲、白蝦與盲蟹群落。"
          ],
          conceptBasis: "量詞 + of + which 非限定關係子句在長難句中的先行詞與句法角色。",
          optionAnalysis: {
            A: "正確：none of which 引導非限定關係子句，補充說明前述深海生物群落從未見過陽光。",
            B: "錯誤：photosynthesis 在第一句，非本句先行詞，且 which 不引導同位語子句。",
            C: "錯誤：該子句含有定式動詞 had seen，並非分詞片語，亦不修飾海洋學家。",
            D: "錯誤：該句主詞是 dense colonies of giant red tubeworms, pale shrimp, and eyeless crabs。"
          }
        }
      }
    ],

    "en2-2-u3": [
      {
        id: "en-en2-2-u3-r1",
        unitId: "en2-2-u3",
        questionType: "reading",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "原創雙文本閱讀",
        passage: P_U6_A,
        stem: "Which practice do BOTH Text A and Text B view favorably?",
        options: [
          { label: "A", text: "Charging two shoppers different flight prices based on their phone model." },
          { label: "B", text: "Using real-time shelf discounts on perishable groceries to reduce food waste." },
          { label: "C", text: "Keeping all airline and hotel rates permanently fixed year-round." },
          { label: "D", text: "Hiding algorithmic pricing criteria from retail regulators." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "比對 Text A 末句（discount perishable produce... slashing food waste）與 Text B 首句讓步（While real-time discounts on expiring groceries clearly benefit both consumers and the environment...）。",
            "兩文皆正面肯定超市對即期生鮮採即時折扣以減少食物浪費。"
          ],
          conceptBasis: "雙文本共識交集（Shared Ground）定位。",
          optionAnalysis: {
            A: "錯誤：Text B 強烈批評依裝置類型差別定價的「監控定價」。",
            B: "正確：Text A 與 Text B 皆明確認可即期生鮮即時降價的環保與消費效益。",
            C: "錯誤：Text A 主張彈性定價優於僵化定價，Text B 也未要求全數固定價格。",
            D: "錯誤：Text B 主張強制揭露（disclose），而非隱瞞。"
          }
        }
      },
      {
        id: "en-en2-2-u3-r2",
        unitId: "en2-2-u3",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創雙文本閱讀",
        passage: P_U6_A,
        stem: "In Text B, why does the author contrast 'a visible snowstorm' with 'surveillance pricing'?",
        options: [
          { label: "A", text: "To argue that weather never affects food delivery costs." },
          { label: "B", text: "To prove that airlines should stop adjusting ticket prices during holidays." },
          { label: "C", text: "To suggest that snowstorms destroy electronic shelf labels in supermarkets." },
          { label: "D", text: "To show why transparent supply-and-demand shifts are easier to accept than hidden personal profiling." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位 Text B 第三句：Unlike a visible snowstorm that explains higher delivery fees, hidden individualized markups erode public trust...",
            "暴風雪是人人可見、透明合理的供需因素，而隱藏的個人化加價則不透明且摧毀公眾信任。"
          ],
          conceptBasis: "修辭對比（Unlike...）目的分析。",
          optionAnalysis: {
            A: "錯誤：作者承認暴風雪能合理說明外送費上漲。",
            B: "錯誤：原文未提假期機票禁止調價。",
            C: "錯誤：暴風雪與電子標籤無關。",
            D: "正確：對比「透明可見的供需因素」與「不透明的個人化監控加價」。"
          }
        }
      },
      {
        id: "en-en2-2-u3-r3",
        unitId: "en2-2-u3",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階雙文本",
        passage: P_U6_A,
        stem: "[超綱延伸] What regulatory distinction does Text B urge policymakers to make?",
        options: [
          { label: "A", text: "Separating open demand-driven price shifts from opaque, user-tailored profiling with disclosure rules." },
          { label: "B", text: "Banning electronic shelf labels in all grocery chains worldwide." },
          { label: "C", text: "Requiring ride-hailing drivers to work without pay during heavy rainstorms." },
          { label: "D", text: "Allowing retailers to charge higher prices only to customers who live near airports." }
        ],
        answer: "A",
        explanation: {
          steps: [
            "定位 Text B 末句：Policymakers should distinguish between open demand-based adjustments and opaque personal profiling, requiring firms to disclose whenever algorithms tailor prices to an individual user."
          ],
          conceptBasis: "政策主張句精準理解與同義改寫。",
          optionAnalysis: {
            A: "正確：完整對應區分「公開供需調整」與「不透明個人側寫」並要求揭露。",
            B: "錯誤：Text B 反而肯定電子標籤用於即期生鮮降價。",
            C: "錯誤：無中生有，與文意毫無關聯。",
            D: "錯誤：Text B 反對依據位置紀錄差別加價。"
          }
        }
      },
      {
        id: "en-en2-2-u3-r4",
        unitId: "en2-2-u3",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創圖表混合閱讀",
        passage: P_U6_B,
        stem: "According to the table, which statement accurately compares regional battery storage in 2024?",
        options: [
          { label: "A", text: "Europe had a higher total installed capacity than North America in 2024." },
          { label: "B", text: "Rest of World had the largest absolute capacity because its percentage growth was highest." },
          { label: "C", text: "East Asia accounted for more than 40 percent of global installed grid-scale capacity in 2024." },
          { label: "D", text: "Global total capacity grew by less than 500 percent between 2020 and 2024." }
        ],
        answer: "C",
        explanation: {
          steps: [
            "核對 2024 年數據：East Asia 為 86 GWh，Global Total 為 192 GWh。",
            "計算比例：86 / 192 ≈ 44.8%，確切超過 40%。",
            "檢驗其餘選項：歐洲 28 GWh 低於北美 62 GWh；Rest of World 成長率 +700% 最高，但絕對量僅 16 GWh（最低）；全球總成長率為 +638%。"
          ],
          conceptBasis: "圖表絕對數值、佔比計算與成長率陷阱辨析。",
          optionAnalysis: {
            A: "錯誤：2024 年歐洲 28 GWh，低於北美 62 GWh。",
            B: "錯誤：典型「成長率 vs 總量」陷阱，其成長率 +700% 最高，但 2024 總量僅 16 GWh 為各區最低。",
            C: "正確：86 ÷ 192 ≈ 44.8% > 40%。",
            D: "錯誤：表格顯示全球成長率為 +638%，遠高於 500%。"
          }
        }
      },
      {
        id: "en-en2-2-u3-r5",
        unitId: "en2-2-u3",
        questionType: "reading",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "原創圖表混合閱讀",
        passage: P_U6_B,
        stem: "Based on the passage, why can current lithium-ion grid batteries NOT solve every renewable-energy storage challenge by themselves?",
        options: [
          { label: "A", text: "Their cell costs have risen by 40 percent since 2020." },
          { label: "B", text: "They take several hours to begin discharging electricity during evening peaks." },
          { label: "C", text: "East Asia refuses to export LFP cells to North America and Europe." },
          { label: "D", text: "They are best suited for short 2-to-4-hour daily shifts rather than multi-day winter wind lulls." }
        ],
        answer: "D",
        explanation: {
          steps: [
            "定位第二段末句：current lithium batteries excel mainly at 2-to-4-hour daily shifts; bridging multi-day winter wind lulls will still require complementary technologies such as pumped hydro or green hydrogen."
          ],
          conceptBasis: "文字限制條款定位與技術適用邊界理解。",
          optionAnalysis: {
            A: "錯誤：LFP 電芯成本是「下降」近 40%（down nearly 40 percent）。",
            B: "錯誤：第一段明言電池可在毫秒內放電（within milliseconds）。",
            C: "錯誤：原文完全未提禁止出口。",
            D: "正確：現有鋰電池擅長 2–4 小時日內調度，跨日冬季無風期仍需抽蓄水力或綠氫互補。"
          }
        }
      },
      {
        id: "en-en2-2-u3-r6",
        unitId: "en2-2-u3",
        questionType: "reading",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "原創進階圖表閱讀",
        passage: P_U6_B,
        stem: "[超綱延伸] Which inference is best supported by combining the passage and the data table?",
        options: [
          { label: "A", text: "Battery storage will completely replace pumped hydro and green hydrogen before 2026." },
          { label: "B", text: "A region's policy framework and permitting speed strongly shape how fast lower battery costs translate into grid capacity." },
          { label: "C", text: "Solar farms produce their highest electricity output after sunset." },
          { label: "D", text: "Europe installed fewer gigawatt-hours in 2024 than it did in 2022." }
        ],
        answer: "B",
        explanation: {
          steps: [
            "整合第二段與表格：雖然全球共享 LFP 降價紅利，但東亞靠強制配儲配額領先、北美靠德州加州熱浪調度、歐洲在 2024 精簡併網許可後急升（11→28 GWh）。",
            "合理一步推論：各地政策誘因與許可效率深刻影響低成本電池轉化為實質併網容量的速度。"
          ],
          conceptBasis: "跨文字與表格資訊整合之合法一步推論。",
          optionAnalysis: {
            A: "錯誤：末句明確指出仍需抽蓄水力與綠氫互補，不會完全取代。",
            B: "正確：結合各地政策差異（配額、熱浪調度、簡化許可）與表格成長落差，推論完全成立。",
            C: "錯誤：太陽能發電高峰在正午（midday），日落後是用電高峰。",
            D: "錯誤：歐洲 2024 年 28 GWh 遠高於 2022 年的 11 GWh。"
          }
        }
      }
    ]
  };

  /* ========================================================================
     18 組確定性參數化高二文法與閱讀訊號產生器（每單元 3 組，每組 defaultCount: 8）
     ======================================================================== */
  var generators = [
    /* ---------------- en2-1-u1 (3 組) ---------------- */
    {
      templateId: "en2-1-u1-gen1",
      unitId: "en2-1-u1",
      title: "分詞構句主動 V-ing vs 被動 V-pp 判別",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "______ by the sudden applause, the young violinist bowed deeply to the audience.",
            ok: "Moved",
            d: ["Moving", "To move", "Having moving"],
            subj: "the young violinist",
            voice: "被動（被掌聲感動）"
          },
          {
            stem: "______ through the telescope for hours, Maya finally spotted the comet near the horizon.",
            ok: "Peering",
            d: ["Peered", "Been peering", "To peered"],
            subj: "Maya",
            voice: "主動（主動透過望遠鏡觀察）"
          },
          {
            stem: "______ in volcanic soil on the hillside, these tea leaves develop a distinctive floral aroma.",
            ok: "Grown",
            d: ["Growing", "To grow", "Having grew"],
            subj: "these tea leaves",
            voice: "被動（茶葉被種植在火山土中）"
          },
          {
            stem: "______ a heavy backpack across the suspension bridge, Ken kept his eyes fixed on the planks.",
            ok: "Carrying",
            d: ["Carried", "Having carried been", "To carried"],
            subj: "Ken",
            voice: "主動（主動背著重背包）"
          },
          {
            stem: "______ in 1895 as a coastal lighthouse, the white tower now operates as a maritime museum.",
            ok: "Built",
            d: ["Building", "Having build", "To building"],
            subj: "the white tower",
            voice: "被動（燈塔是被建造的）"
          },
          {
            stem: "______ the emergency siren echo down the corridor, the lab interns shut off the gas valves.",
            ok: "Hearing",
            d: ["Heard", "Being heard", "To hearing"],
            subj: "the lab interns",
            voice: "主動（實習生主動聽見警報）"
          },
          {
            stem: "______ by centuries of sea wind, the sandstone arches along the cape resemble giant sculptures.",
            ok: "Shaped",
            d: ["Shaping", "Having shape", "To shaped"],
            subj: "the sandstone arches",
            voice: "被動（砂岩拱門被海風雕琢）"
          },
          {
            stem: "______ her breath to steady the lens, Elena captured a crisp photo of the kingfisher.",
            ok: "Holding",
            d: ["Held", "Being held", "To holding"],
            subj: "Elena",
            voice: "主動（主動屏住呼吸）"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u1-gen1",
          unitId: "en2-1-u1",
          variantIndex: variantIndex,
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：主詞 " + it.subj + " 與分詞動作屬" + it.voice + "，應選 " + it.ok + "。",
          distractors: [
            { text: it.d[0], reason: "錯誤：語態與主詞 " + it.subj + " 之關係相反。" },
            { text: it.d[1], reason: "錯誤：形態或語態不合分詞構句規範。" },
            { text: it.d[2], reason: "錯誤：非合法分詞構句動詞變化。" }
          ],
          steps: [
            "先找出逗點後的主要子句主詞：" + it.subj + "。",
            "判斷主詞與句首動作的關係：" + it.voice + "。",
            "主動用 V-ing、被動用 V-pp，鎖定正解 " + it.ok + "。"
          ],
          conceptBasis: "分詞構句主動 V-ing 與被動 V-pp 語態判別。"
        });
      }
    },
    {
      templateId: "en2-1-u1-gen2",
      unitId: "en2-1-u1",
      title: "完成分詞 Having p.p. 與 with + O + OC 補語變化",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "______ all the safety checks twice, the flight crew cleared the drone for takeoff.",
            ok: "Having completed",
            d: ["Completed", "Completing been", "To completing"],
            note: "安全檢查「先完成」後才准許起飛，主動先發動作用 Having completed。"
          },
          {
            stem: "During the violin solo, the hall grew silent with every smartphone ______ off.",
            ok: "switched",
            d: ["switching", "was switched", "to switching"],
            note: "with + O + OC 結構中，smartphone 與 switch off 為被動關係，須用過去分詞 switched。"
          },
          {
            stem: "______ in three different countries before turning twenty, Sofia adapts quickly to new cultures.",
            ok: "Having lived",
            d: ["Lived", "Being lived", "Living been"],
            note: "二十歲前「曾居住過」明顯早於現在適應力，主動完成分詞用 Having lived。"
          },
          {
            stem: "The hikers paused at the ridge with icy fog ______ rapidly across the valley below.",
            ok: "rolling",
            d: ["rolled", "was rolling", "to rolled"],
            note: "with + O + OC 中，fog 主動瀰漫（不及物進行動作），須用現在分詞 rolling。"
          },
          {
            stem: "______ twice for speeding on the highway, the driver finally installed a cruise-control alert.",
            ok: "Having been fined",
            d: ["Having fined", "Fining", "Being fining"],
            note: "駕駛是「被開罰單兩次」且發生在安裝提醒器之前，被動完成分詞用 Having been fined。"
          },
          {
            stem: "With the final blueprint ______ by the committee, construction on the footbridge began in May.",
            ok: "approved",
            d: ["approving", "was approved", "has approved"],
            note: "with + O + OC 中，blueprint 是被核准的，且不可出現定式動詞，故填 approved。"
          },
          {
            stem: "______ her thesis draft before the deadline, Nora rewarded herself with a coastal train trip.",
            ok: "Having submitted",
            d: ["Submitted", "Being submitted", "Submit"],
            note: "先繳交草稿再犒賞自己，主動先發動作用 Having submitted。"
          },
          {
            stem: "He sat by the harbor with his sketchbook ______ on his knees and gulls circling overhead.",
            ok: "resting",
            d: ["rested was", "to resting", "has rested"],
            note: "with + O + OC 中，sketchbook 靜置於膝上（不及物動詞 rest），須用現在分詞 resting。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u1-gen2",
          unitId: "en2-1-u1",
          variantIndex: variantIndex,
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：語態或時序與句意不符。" },
            { text: it.d[1], reason: "錯誤：結構不合法或誤用定式動詞。" },
            { text: it.d[2], reason: "錯誤：動詞變化形式錯誤。" }
          ],
          steps: [
            "辨別句構屬「先發動作完成分詞」或「with + O + OC 伴隨狀態」。",
            it.note
          ],
          conceptBasis: "完成分詞構句（Having (been) p.p.）與 with + O + OC 補語判定。"
        });
      }
    },
    {
      templateId: "en2-1-u1-gen3",
      unitId: "en2-1-u1",
      title: "懸垂修飾語偵錯與獨立分詞構句",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "[超綱延伸] Which sentence is free of a dangling modifier?",
            ok: "Walking out of the subway station, we noticed dark clouds gathering overhead.",
            d: [
              "Walking out of the subway station, dark clouds were gathering overhead.",
              "Walking out of the subway station, the rain soaked our jackets immediately.",
              "Walking out of the subway station, a bus splashed water onto the curb."
            ],
            note: "主詞 we 能合理執行 Walking out of the subway station，無懸垂問題。"
          },
          {
            stem: "[超綱延伸] Which sentence correctly uses an absolute participial construction?",
            ok: "The last ferry having departed, the travelers booked rooms near the pier.",
            d: [
              "Having departed the last ferry, the travelers booked rooms near the pier.",
              "The last ferry departed, the travelers booked rooms near the pier.",
              "Being departed the last ferry, the travelers booked rooms near the pier."
            ],
            note: "兩子句主詞不同（the last ferry ≠ the travelers），保留獨立主詞＋完成分詞 having departed。"
          },
          {
            stem: "[超綱延伸] Choose the sentence that avoids a dangling modifier.",
            ok: "To improve battery longevity, engineers redesigned the cooling vents.",
            d: [
              "To improve battery longevity, the cooling vents were redesigned.",
              "To improve battery longevity, the smartphone case became slightly thicker.",
              "To improve battery longevity, charging cables must remain unplugged overnight."
            ],
            note: "目的不定詞片語 To improve... 的邏輯執行者須是人（engineers），而非散熱孔或手機殼。"
          },
          {
            stem: "[超綱延伸] Which sentence uses a grammatically valid absolute phrase?",
            ok: "Time permitting, the seminar will include an open Q&A session.",
            d: [
              "Time permitted, the seminar will include an open Q&A session.",
              "Permitting time, the seminar will include an open Q&A session.",
              "Time permits, the seminar will include an open Q&A session."
            ],
            note: "Time permitting（若時間允許）為標準獨立分詞構句，主動分詞表條件。"
          },
          {
            stem: "[超綱延伸] Identify the sentence with NO dangling modifier.",
            ok: "Exhausted after the 20-kilometer climb, the mountaineers pitched their tents.",
            d: [
              "Exhausted after the 20-kilometer climb, the tents were pitched quickly.",
              "Exhausted after the 20-kilometer climb, hot soup tasted unusually delicious.",
              "Exhausted after the 20-kilometer climb, the mountain trail grew steeper."
            ],
            note: "Exhausted 修飾的主詞必須是會疲憊的人（the mountaineers）。"
          },
          {
            stem: "[超綱延伸] Which sentence correctly forms a passive absolute construction?",
            ok: "All budget items reviewed, the board voted to fund the library wing.",
            d: [
              "All budget items reviewing, the board voted to fund the library wing.",
              "Reviewed all budget items, the board voted to fund the library wing.",
              "All budget items were reviewed, the board voted to fund the library wing."
            ],
            note: "budget items 是被審查的對象，保留主詞配過去分詞 reviewed 構成獨立分詞構句。"
          },
          {
            stem: "[超綱延伸] Select the grammatically sound sentence without a dangling modifier.",
            ok: "Having read the contract thoroughly, Clara spotted a hidden renewal clause.",
            d: [
              "Having read the contract thoroughly, a hidden renewal clause surprised Clara.",
              "Having read the contract thoroughly, the printer jammed before signing.",
              "Having read the contract thoroughly, the deadline seemed unreasonably short."
            ],
            note: "能主動閱讀合約的是 Clara，而非條款、印表機或截止日。"
          },
          {
            stem: "[超綱延伸] Which sentence correctly uses an idiomatic independent participial phrase?",
            ok: "Judging from the tide charts, low water will occur around four o'clock.",
            d: [
              "Judged from the tide charts, low water will occur around four o'clock.",
              "Having judged from the tide charts, low water will occur around four o'clock.",
              "To judge from the tide charts, low water occurring around four o'clock."
            ],
            note: "Judging from... 為慣用獨立分詞片語，固定採主動 V-ing 形式修飾全句。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u1-gen3",
          unitId: "en2-1-u1",
          variantIndex: variantIndex,
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階文法",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：出現懸垂修飾語或主被動結構不合。" },
            { text: it.d[1], reason: "錯誤：主詞錯位或缺少連接詞導致逗點拼接錯誤。" },
            { text: it.d[2], reason: "錯誤：邏輯主詞無法執行句首修飾語動作或語法殘缺。" }
          ],
          steps: [
            "檢核句首分詞或不定詞片語的邏輯主詞，是否與逗點後主詞一致；若不同，須保留獨立主詞形成獨立分詞構句。",
            it.note
          ],
          conceptBasis: "懸垂修飾語（Dangling Modifier）避坑與獨立分詞構句。"
        });
      }
    },

    /* ---------------- en2-1-u2 (3 組) ---------------- */
    {
      templateId: "en2-1-u2-gen1",
      unitId: "en2-1-u2",
      title: "條件句 Type 1 / Type 2 / Type 3 動詞時態配對",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "If the train arrives on schedule, we ______ the opening keynote at nine.",
            ok: "will catch",
            d: ["would catch", "would have caught", "caught"],
            note: "If 子句用現在式 arrives，屬 Type 1 未來可能條件，主句用 will catch。"
          },
          {
            stem: "If I ______ the location of the spare key, I would unlock the shed right now.",
            ok: "knew",
            d: ["know", "had known", "would know"],
            note: "主句 would unlock ... right now 表與現在事實相反（Type 2），if 子句用過去式 knew。"
          },
          {
            stem: "If they had checked the weather radar before sailing, they ______ into the squall.",
            ok: "would not have run",
            d: ["will not run", "would not run", "did not run"],
            note: "If 子句用 had checked（Type 3 過去相反），主句須配 would not have run。"
          },
          {
            stem: "If the clinic ______ closer to the station, more seniors would attend the weekly workshop.",
            ok: "were",
            d: ["is", "had been", "would be"],
            note: "主句 would attend 表與現在事實相反（Type 2），正式假設 be 動詞用 were。"
          },
          {
            stem: "If you heat copper wire to a high temperature, its electrical resistance ______.",
            ok: "increases",
            d: ["would increase", "would have increased", "increased"],
            note: "描述物理定律（Type 0 真理），前後子句皆採現在簡單式 increases。"
          },
          {
            stem: "If Nora ______ the scholarship deadline last month, she would have submitted her portfolio.",
            ok: "had not missed",
            d: ["did not miss", "does not miss", "would not miss"],
            note: "last month 與主句 would have submitted 明確指向 Type 3 過去相反，填 had not missed。"
          },
          {
            stem: "We would adopt the new scheduling app if it ______ offline access.",
            ok: "supported",
            d: ["supports", "had supported", "will support"],
            note: "主句 would adopt 為 Type 2 現在相反，if 子句用過去式 supported。"
          },
          {
            stem: "If the volunteers ______ enough blankets before dusk, the shelter will stay comfortable tonight.",
            ok: "gather",
            d: ["will gather", "gathered", "had gathered"],
            note: "主句 will stay 為 Type 1 未來條件，if 子句以現在式 gather 代替未來式。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u2-gen1",
          unitId: "en2-1-u2",
          variantIndex: variantIndex,
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：時態層級與對應條件句類型不符。" },
            { text: it.d[1], reason: "錯誤：假設時間軸錯位或助動詞搭配違規。" },
            { text: it.d[2], reason: "錯誤：未遵守條件句時態退位規則。" }
          ],
          steps: [
            "觀察已知子句的動詞時態與時間副詞，鎖定條件句類型（Type 0 / 1 / 2 / 3）。",
            it.note
          ],
          conceptBasis: "四大條件句（Type 0–3）時態配對。"
        });
      }
    },
    {
      templateId: "en2-1-u2-gen2",
      unitId: "en2-1-u2",
      title: "省略 if 倒裝（Were / Had / Should）與混合假設",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "______ the bridge been inspected last autumn, the structural crack would have been repaired in time.",
            ok: "Had",
            d: ["Were", "Should", "Did"],
            note: "後方接過去分詞 been inspected 且主句為 would have been repaired，屬 Type 3 省略 if 倒裝，填 Had。"
          },
          {
            stem: "______ any passenger require medical assistance during the flight, please press the overhead button.",
            ok: "Should",
            d: ["Had", "Were", "Would"],
            note: "後方接原形動詞 require 且主句為祈使句，表未來「萬一」，省略 if 倒裝填 Should。"
          },
          {
            stem: "______ I in charge of the city's transit budget, I would expand nighttime bus routes immediately.",
            ok: "Were",
            d: ["Had", "Should", "Was"],
            note: "與現在事實相反（Type 2）省略 if 倒裝，be 動詞提前一律用 Were。"
          },
          {
            stem: "If Leo had accepted the Kyoto fellowship five years ago, he ______ working in Japan today.",
            ok: "would be",
            d: ["would have been", "will be", "was"],
            note: "過去條件（had accepted）配現在時間副詞 today，屬混合假設，主句填 would be。"
          },
          {
            stem: "______ it not for the coastal mangroves, the village would face far stronger storm surges every summer.",
            ok: "Were",
            d: ["Had", "Should", "If"],
            note: "主句 would face ... every summer 表現在習慣事實相反，Were it not for = If it were not for。"
          },
          {
            stem: "Had the team ______ the backup files yesterday, they would not be rebuilding the database now.",
            ok: "saved",
            d: ["save", "saving", "would save"],
            note: "Had + S + V-pp 構成過去相反條件，搭配主句 now 形成混合假設，須填過去分詞 saved。"
          },
          {
            stem: "______ the museum to relocate downtown, visitor numbers would likely double.",
            ok: "Were",
            d: ["Had", "Did", "Should"],
            note: "Were + S + to V 表未來極不可能之假設省略 if 倒裝（＝If the museum were to relocate...）。"
          },
          {
            stem: "If Clara weren't so afraid of heights, she ______ the cable car with us yesterday.",
            ok: "would have ridden",
            d: ["would ride", "will ride", "had ridden"],
            note: "現在性格（weren't afraid）影響過去結果（yesterday），反向混合假設主句填 would have ridden。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u2-gen2",
          unitId: "en2-1-u2",
          variantIndex: variantIndex,
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：倒裝助動詞或時態與後方動詞形態不匹配。" },
            { text: it.d[1], reason: "錯誤：無法正確構成該假設語氣或混合假設。" },
            { text: it.d[2], reason: "錯誤：違反省略 if 倒裝或混合假設時間軸規則。" }
          ],
          steps: [
            "檢視句首是否省略 if（僅限 Were / Had / Should），並比對前後時間副詞是否跨時間軸。",
            it.note
          ],
          conceptBasis: "省略 if 倒裝（Were/Had/Should）與混合假設。"
        });
      }
    },
    {
      templateId: "en2-1-u2-gen3",
      unitId: "en2-1-u2",
      title: "虛擬現在式（建議／要求／必要動詞與暗示事實辨析）",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "[超綱延伸] The safety inspector recommended that the laboratory ______ an automatic shutoff valve immediately.",
            ok: "install",
            d: ["installs", "installed", "to install"],
            note: "recommend（建議）引導虛擬現在式 that 子句，無論主詞單複數一律用原形動詞 install。"
          },
          {
            stem: "[超綱延伸] It is imperative that every medical record ______ encrypted before cloud transfer.",
            ok: "be",
            d: ["is", "was", "being"],
            note: "It is imperative that... 屬必要形容詞虛擬現在式，被動語態用 (should) be + p.p.。"
          },
          {
            stem: "[超綱延伸] The committee insisted that the revised draft ______ published until all figures are verified.",
            ok: "not be",
            d: ["is not", "was not", "does not be"],
            note: "insist（堅持要求）後接否定被動虛擬式：not + be + p.p.，不可加助動詞 does。"
          },
          {
            stem: "[超綱延伸] The muddy footprints on the porch suggested that someone ______ through the garden earlier.",
            ok: "had walked",
            d: ["walk", "be walking", "should walk"],
            note: "此處 suggest 意為「暗示／顯示事實」而非建議，不用虛擬式，須依過去先發事實填 had walked。"
          },
          {
            stem: "[超綱延伸] The union demanded that management ______ overtime rates transparently.",
            ok: "disclose",
            d: ["discloses", "disclosed", "disclosing"],
            note: "demand（要求）觸發虛擬現在式，子句動詞填原形 disclose。"
          },
          {
            stem: "[超綱延伸] Although questioned twice, the witness insisted that he ______ the red sedan at the corner.",
            ok: "had seen",
            d: ["see", "be seen", "should see"],
            note: "此處 insist 表「堅稱某既成事實為真」，不用虛擬原形，須用過去完成式 had seen。"
          },
          {
            stem: "[超綱延伸] The doctor urged that the patient ______ strenuous exercise for at least three weeks.",
            ok: "avoid",
            d: ["avoids", "avoided", "avoiding"],
            note: "urge（力促）引導虛擬現在式，第三人稱單數主詞 the patient 後仍填原形 avoid。"
          },
          {
            stem: "[超綱延伸] It was essential that the delegation ______ notified of the schedule change in advance.",
            ok: "be",
            d: ["was", "were", "has been"],
            note: "essential 觸發虛擬現在式，即使主句為過去式 was，that 子句被動仍用原形 be。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u2-gen3",
          unitId: "en2-1-u2",
          variantIndex: variantIndex,
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階文法",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：誤用一般直說語氣動詞變化或混淆虛擬與事實語意。" },
            { text: it.d[1], reason: "錯誤：時態或語態不符合虛擬現在式／事實陳述規則。" },
            { text: it.d[2], reason: "錯誤：非合法 that 子句動詞結構。" }
          ],
          steps: [
            "先判斷主句動詞是否表「建議／要求／命令／必要」（虛擬式），抑或表「暗示／堅稱事實」（一般時態）。",
            it.note
          ],
          conceptBasis: "虛擬現在式（Mandative Subjunctive）與 suggest/insist 雙義辨析。"
        });
      }
    },

    /* ---------------- en2-1-u3 (3 組) ---------------- */
    {
      templateId: "en2-1-u3-gen1",
      unitId: "en2-1-u3",
      title: "核心轉承語邏輯判別（轉折／遞進／因果／反面條件）",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "The solar ferry costs more to build initially; ______, its fuel savings pay back the difference within four years.",
            ok: "however",
            d: ["therefore", "moreover", "otherwise"],
            note: "前句提缺點（造價高），後句轉折提優點（四年回本），須用轉折副詞 however。"
          },
          {
            stem: "Excessive fertilizer washed into the estuary after the storm; ______, algal blooms depleted oxygen levels.",
            ok: "consequently",
            d: ["nevertheless", "likewise", "on the contrary"],
            note: "過量肥料流入河口導致藻華缺氧，前後為明確因果關係，填 consequently。"
          },
          {
            stem: "The community library extended its evening hours; ______, it launched a free weekend coding club.",
            ok: "furthermore",
            d: ["however", "otherwise", "in contrast"],
            note: "延長夜間開放與增設免費程式社團皆為正面服務，屬同向遞進，填 furthermore。"
          },
          {
            stem: "Backup the research dataset onto an encrypted drive tonight; ______, a power surge could erase months of work.",
            ok: "otherwise",
            d: ["moreover", "therefore", "similarly"],
            note: "祈使句提出建議，後句警示不這麼做的反面後果，須填 otherwise（否則）。"
          },
          {
            stem: "Urban parks cool surrounding blocks during heatwaves; ______, rooftop gardens help lower building temperatures.",
            ok: "likewise",
            d: ["nevertheless", "otherwise", "on the contrary"],
            note: "公園降溫與屋頂花園降溫屬同性質類比，填 likewise（同樣地）。"
          },
          {
            stem: "The prototype passed every laboratory stress test; ______, it failed when exposed to salty ocean air.",
            ok: "nevertheless",
            d: ["consequently", "furthermore", "for instance"],
            note: "實驗室全過關但實測海風失敗，語氣強烈轉折，填 nevertheless（然而）。"
          },
          {
            stem: "Several coastal bridges were closed due to high winds; ______, regional freight deliveries were delayed by six hours.",
            ok: "therefore",
            d: ["however", "in addition", "meanwhile"],
            note: "封橋直接造成貨運延誤六小時，屬因果推論，填 therefore。"
          },
          {
            stem: "The new transit pass did not decrease bus revenue; ______, ridership surged by 18 percent in the first quarter.",
            ok: "on the contrary",
            d: ["as a result", "for example", "in addition"],
            note: "前句否定「營收下降」，後句提出運量暴增的反證推翻，填 on the contrary。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u3-gen1",
          unitId: "en2-1-u3",
          variantIndex: variantIndex,
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化閱讀訊號",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：邏輯方向與前後句語意關係不符。" },
            { text: it.d[1], reason: "錯誤：該轉承詞無法正確銜接兩句邏輯。" },
            { text: it.d[2], reason: "錯誤：語意功能與句中因果／轉折／遞進訊號衝突。" }
          ],
          steps: [
            "判斷分號前後兩句的語意方向（同向遞進、因果、轉折、反面條件或反駁）。",
            it.note
          ],
          conceptBasis: "英文核心連接副詞（轉折、因果、遞進、反面條件）邏輯判別。"
        });
      }
    },
    {
      templateId: "en2-1-u3-gen2",
      unitId: "en2-1-u3",
      title: "讓步／因果連接詞 vs 介系詞詞性壁壘辨析",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "______ the dense morning fog, the coastal marathon started right on schedule.",
            ok: "Despite",
            d: ["Although", "Even though", "However"],
            note: "空格後為名詞片語 the dense morning fog（無動詞），須填讓步介系詞 Despite。"
          },
          {
            stem: "______ the funding was cut by twenty percent, the marine station maintained all coral surveys.",
            ok: "Although",
            d: ["Despite", "In spite of", "Due to"],
            note: "空格後為完整子句 the funding was cut...，須填讓步從屬連接詞 Although。"
          },
          {
            stem: "Several flights were rerouted ______ sudden ash plumes rising from the island volcano.",
            ok: "due to",
            d: ["because", "since", "although"],
            note: "空格後為名詞片語 sudden ash plumes rising...（無定式動詞），須填因果介系詞片語 due to。"
          },
          {
            stem: "______ relying on single-use plastic cups, the festival provides refundable steel tumblers.",
            ok: "Instead of",
            d: ["Instead", "Whereas", "Because"],
            note: "空格後接動名詞片語 relying on...，表「取代／而不是」，須填介系詞片語 Instead of。"
          },
          {
            stem: "Northern valleys received record snowfall, ______ southern plains experienced an unusually mild winter.",
            ok: "whereas",
            d: ["despite", "unlike", "because of"],
            note: "前後皆為完整子句且形成強烈對比，須填對比連接詞 whereas（而／反觀）。"
          },
          {
            stem: "______ having little formal training in carpentry, Clara built a sturdy cedar bookshelf.",
            ok: "In spite of",
            d: ["Though", "Even if", "Nevertheless"],
            note: "空格後為動名詞片語 having little formal training...，須填讓步介系詞片語 In spite of。"
          },
          {
            stem: "The observatory closed its main dome early ______ high humidity threatened the mirror coating.",
            ok: "because",
            d: ["because of", "due to", "despite"],
            note: "空格後為完整子句 high humidity threatened...，須填因果連接詞 because。"
          },
          {
            stem: "______ most nocturnal owls, the short-eared owl frequently hunts across open marshes in daylight.",
            ok: "Unlike",
            d: ["Whereas", "Although", "However"],
            note: "空格後僅有名詞片語 most nocturnal owls，表對比須填介系詞 Unlike。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u3-gen2",
          unitId: "en2-1-u3",
          variantIndex: variantIndex,
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：詞性與後方接續結構（子句 vs 名詞/V-ing）衝突。" },
            { text: it.d[1], reason: "錯誤：詞性或邏輯關係不符。" },
            { text: it.d[2], reason: "錯誤：副詞或介系詞不可置於此語法位置。" }
          ],
          steps: [
            "先掃描空格後方是「完整子句（S + V）」還是「名詞／V-ing 片語」。",
            it.note
          ],
          conceptBasis: "從屬連接詞、介系詞與連接副詞之詞性壁壘。"
        });
      }
    },
    {
      templateId: "en2-1-u3-gen3",
      unitId: "en2-1-u3",
      title: "語篇外殼名詞與篇章銜接回指判斷",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "[超綱延伸] 'Cities want cheaper housing yet also restrict building heights to preserve skyline views. To navigate this ______, planners are testing mid-rise mixed-use zones.' Which shell noun best fits?",
            ok: "dilemma",
            d: ["triumph", "coincidence", "myth"],
            note: "前句同時追求低房價又限高，構成兩難衝突，最精準的外殼名詞為 dilemma（兩難）。"
          },
          {
            stem: "[超綱延伸] 'A lightweight battery charges in five minutes and survives ten thousand cycles. Industry analysts hailed this ______ as a turning point for electric aviation.' Which shell noun best fits?",
            ok: "breakthrough",
            d: ["oversight", "setback", "rumor"],
            note: "五分鐘快充且壽命極長屬重大技術突破，正向外殼名詞填 breakthrough。"
          },
          {
            stem: "[超綱延伸] 'Early software tests checked desktop browsers thoroughly, but nobody tested mobile touchscreens. Because of this ______, thousands of users could not complete checkout.' Which shell noun best fits?",
            ok: "oversight",
            d: ["incentive", "consensus", "milestone"],
            note: "漏測手機觸控螢幕屬於疏漏失察，負向精準外殼名詞填 oversight。"
          },
          {
            stem: "[超綱延伸] 'Adding wider highway lanes temporarily eases jams, yet soon attracts even more drivers, leaving congestion worse than before. Economists call this ______ induced demand.' Which shell noun best fits?",
            ok: "paradox",
            d: ["guarantee", "remedy", "permission"],
            note: "拓寬道路反而讓塞車更嚴重的反直覺現象，最精準外殼名詞為 paradox（弔詭／悖論）。"
          },
          {
            stem: "[超綱延伸] 'Wait times at clinics fell after nurses began triaging patients via secure chat. Encouraged by this ______, three neighboring hospitals adopted the same workflow.' Which shell noun best fits?",
            ok: "outcome",
            d: ["shortage", "objection", "dispute"],
            note: "等待時間下降是正向成效結果，填 outcome（結果／成效）。"
          },
          {
            stem: "[超綱延伸] 'Despite rising tuition, applications to vocational robotics programs jumped 35 percent this year. Educators attribute this ______ to strong starting salaries.' Which shell noun best fits?",
            ok: "trend",
            d: ["flaw", "ban", "excuse"],
            note: "申請人數躍升 35% 屬社會趨勢現象，中性外殼名詞填 trend。"
          },
          {
            stem: "[超綱延伸] 'While remote work eliminates daily commutes, many junior hires report feeling isolated from mentors. Addressing this ______ requires intentional in-person onboarding.' Which shell noun best fits?",
            ok: "drawback",
            d: ["advantage", "surplus", "guarantee"],
            note: "新人感到孤立無援是遠距工作的缺點，負向打包詞填 drawback。"
          },
          {
            stem: "[超綱延伸] 'Every coastal mayor at the summit agreed that wetland restoration must precede new seawall construction. Guided by this ______, the ministry revised its five-year grant rules.' Which shell noun best fits?",
            ok: "consensus",
            d: ["contradiction", "hazard", "delay"],
            note: "所有市長一致同意某原則，打包前句共識的外殼名詞填 consensus。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-1-u3-gen3",
          unitId: "en2-1-u3",
          variantIndex: variantIndex,
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階閱讀",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：該抽象名詞的情感色彩或語意無法打包前句內容。" },
            { text: it.d[1], reason: "錯誤：與前句描述之事件性質不符。" },
            { text: it.d[2], reason: "錯誤：無法作為前文命題的合理回指外殼詞。" }
          ],
          steps: [
            "閱讀第一句判斷其核心情境屬於「兩難、突破、疏漏、弔詭、共識、趨勢或缺點」。",
            it.note
          ],
          conceptBasis: "語篇外殼名詞（Shell Nouns）跨句打包與篇章銜接。"
        });
      }
    },

    /* ---------------- en2-2-u1 (3 組) ---------------- */
    {
      templateId: "en2-2-u1-gen1",
      unitId: "en2-2-u1",
      title: "否定副詞置句首部分倒裝（Never / Seldom / Little / Nowhere）",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "Never ______ so many migrating cranes gathered in this wetland at once.",
            ok: "have",
            d: ["did", "are", "were being"],
            note: "後方動詞為過去分詞 gathered（現在完成式），否定副詞 Never 置句首須將助動詞 have 提前。"
          },
          {
            stem: "Little ______ the hikers know that the mountain pass had been closed by a landslide.",
            ok: "did",
            d: ["were", "had", "do"],
            note: "後方為原形動詞 know 且副句為過去完成式 had been closed，過去簡單式倒裝須補助動詞 did。"
          },
          {
            stem: "Rarely ______ our city council pass a zoning reform without months of public hearings.",
            ok: "does",
            d: ["is", "has", "did passed"],
            note: "主詞 our city council 為單數且後方為原形動詞 pass，現在簡單式部分倒裝補 does。"
          },
          {
            stem: "Nowhere else in the archipelago ______ you find such well-preserved coral terraces.",
            ok: "can",
            d: ["are", "have", "were"],
            note: "後方為原形動詞 find，表能力／可能性之情態助動詞倒裝填 can。"
          },
          {
            stem: "Seldom ______ the orchestra performed that symphony without an encore.",
            ok: "has",
            d: ["does", "did", "is"],
            note: "主詞 the orchestra 為單數且後方為過去分詞 performed（主動完成式），倒裝助動詞填 has。"
          },
          {
            stem: "Under no circumstances ______ visitors touch the fragile limestone formations inside the cave.",
            ok: "should",
            d: ["are", "have", "were"],
            note: "Under no circumstances（絕不）置句首觸發倒裝，後接原形動詞 touch，填情態助動詞 should。"
          },
          {
            stem: "At no point during the negotiations ______ the representatives agree to cut safety inspections.",
            ok: "did",
            d: ["were", "had", "does"],
            note: "At no point（從未）置句首，過去情境配原形動詞 agree，須補助動詞 did。"
          },
          {
            stem: "By no means ______ this single experiment settle the entire scientific debate.",
            ok: "does",
            d: ["is", "has", "was"],
            note: "By no means（絕非）置句首，單數主詞 this single experiment 配原形動詞 settle，填 does。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u1-gen1",
          unitId: "en2-2-u1",
          variantIndex: variantIndex,
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：助動詞與後方主要動詞型態或時態不合。" },
            { text: it.d[1], reason: "錯誤：無法正確搭配主詞單複數或動詞形態。" },
            { text: it.d[2], reason: "錯誤：構成不合法倒裝語序或語態衝突。" }
          ],
          steps: [
            "辨認句首否定副詞或否定介系詞片語，確認須採部分倒裝（Aux + S + V）。",
            it.note
          ],
          conceptBasis: "否定副詞置句首部分倒裝之助動詞配對。"
        });
      }
    },
    {
      templateId: "en2-2-u1-gen2",
      unitId: "en2-2-u1",
      title: "Not only...but also、Hardly...when 與 Not until 倒裝",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "Not only ______ the new ferry cut travel time, but it also runs silently on electric motors.",
            ok: "does",
            d: ["is", "has", "did cut"],
            note: "Not only 前子句倒裝，主詞 the new ferry 為單數配原形動詞 cut，且後句 runs 為現在式，填 does。"
          },
          {
            stem: "Hardly ______ the curtains risen when the auditorium lights flickered out.",
            ok: "had",
            d: ["did", "were", "have"],
            note: "Hardly...when 固定搭配過去完成式倒裝（Hardly had + S + p.p.），填 had。"
          },
          {
            stem: "Not until the fog lifted ______ the rescue crew locate the stranded sailboat.",
            ok: "could",
            d: ["the rescue crew could", "did the rescue crew located", "were"],
            note: "Not until 採「前不倒、後倒裝」，主要子句將助動詞 could 移至主詞前。"
          },
          {
            stem: "No sooner had the stadium gates opened ______ thousands of fans poured into the stands.",
            ok: "than",
            d: ["when", "that", "then"],
            note: "No sooner 內含比較級，固定搭配連接詞 than。"
          },
          {
            stem: "Not until midnight ______ she realize she had left her lab badge inside the office.",
            ok: "did",
            d: ["was", "had", "does"],
            note: "Not until + 時間片語置句首，主句配原形 realize 與過去完成式從句，補助動詞 did。"
          },
          {
            stem: "Scarcely had the professor finished the formula ______ three students raised their hands.",
            ok: "when",
            d: ["than", "that", "which"],
            note: "Scarcely / Hardly 固定搭配 when（不可與 than 混用）。"
          },
          {
            stem: "Not only ______ the volunteers clear the coastal trail, but they also cataloged native ferns.",
            ok: "did",
            d: ["were", "have", "do"],
            note: "後句 cataloged 為過去式，前句配原形動詞 clear，倒裝助動詞填 did。"
          },
          {
            stem: "It was not until the final audit ______ the accounting error came to light.",
            ok: "that",
            d: ["when", "did", "than"],
            note: "It was not until...that 為分裂強調句，不倒裝，固定以 that 連接。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u1-gen2",
          unitId: "en2-2-u1",
          variantIndex: variantIndex,
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：搭配詞混用或未正確倒裝。" },
            { text: it.d[1], reason: "錯誤：助動詞與動詞型態衝突或標記詞錯誤。" },
            { text: it.d[2], reason: "錯誤：違反該複合倒裝句型之固定結構。" }
          ],
          steps: [
            "確認句型屬「前倒後不倒（Not only / Hardly / No sooner）」或「前不倒後倒（Not until）」，並核對固定配對詞。",
            it.note
          ],
          conceptBasis: "複合否定倒裝與分裂強調句型。"
        });
      }
    },
    {
      templateId: "en2-2-u1-gen3",
      unitId: "en2-2-u1",
      title: "Only + 副詞片語/子句倒裝與 So/Such...that 倒裝",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "[超綱延伸] Only by reducing packaging waste ______ the supermarket meet its zero-landfill pledge.",
            ok: "can",
            d: ["the supermarket can", "is", "has"],
            note: "Only + 介系詞片語置句首，主句採部分倒裝（can + S + meet）。"
          },
          {
            stem: "[超綱延伸] So intense ______ the coastal gale that ferry service halted for forty-eight hours.",
            ok: "was",
            d: ["did", "the coastal gale was", "were"],
            note: "So + 形容詞置句首，單數主詞 the coastal gale 配過去式 be 動詞倒裝填 was。"
          },
          {
            stem: "[超綱延伸] Only a handful of archivists ______ access to the sixteenth-century manuscripts.",
            ok: "have",
            d: ["do have", "have they", "does"],
            note: "Only 直接修飾句首主詞 a handful of archivists 時「不可倒裝」，複數主詞配 have。"
          },
          {
            stem: "[超綱延伸] Such ______ the precision of the laser scanner that microscopic cracks became visible.",
            ok: "was",
            d: ["were", "did", "the precision was"],
            note: "Such + Be + S + that 倒裝，核心主詞為單數 the precision，故填 was。"
          },
          {
            stem: "[超綱延伸] Only when the satellite calibrated its sensors ______ accurate ocean temperatures appear.",
            ok: "did",
            d: ["were", "accurate ocean temperatures did", "have"],
            note: "Only when 引導從屬子句不倒裝，主要子句配原形動詞 appear，倒裝填 did。"
          },
          {
            stem: "[超綱延伸] So swiftly ______ the rumor spread across campus that the dean issued a statement before noon.",
            ok: "did",
            d: ["was", "had", "the rumor did"],
            note: "So + 副詞（swiftly）置句首修飾一般動詞 spread（原形），過去式倒裝補 did。"
          },
          {
            stem: "[超綱延伸] Only in recent decades ______ paleoclimatologists been able to drill three-kilometer ice cores.",
            ok: "have",
            d: ["did", "are", "were"],
            note: "Only + 介系詞片語置句首，後方為 been able to（現在完成式），複數主詞配倒裝助動詞 have。"
          },
          {
            stem: "[超綱延伸] Such ______ the enthusiasm among local volunteers that all 500 saplings were planted by noon.",
            ok: "was",
            d: ["were", "did", "is"],
            note: "Such + Be + 不可數單數主詞 the enthusiasm，配後句過去式 were planted，填 was。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u1-gen3",
          unitId: "en2-2-u1",
          variantIndex: variantIndex,
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階文法",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：漏倒裝、誤倒裝或單複數／動詞形態不合。" },
            { text: it.d[1], reason: "錯誤：助動詞選擇錯誤或違反 Only 修飾主詞不倒裝規則。" },
            { text: it.d[2], reason: "錯誤：時態或語序與倒裝句型規範不符。" }
          ],
          steps: [
            "先確認 Only 修飾的是「副詞／片語／子句（須倒裝）」還是「主詞（不倒裝）」，或核對 So/Such 倒裝後主詞單複數。",
            it.note
          ],
          conceptBasis: "Only 倒裝判別與 So/Such...that 強調倒裝。"
        });
      }
    },

    /* ---------------- en2-2-u2 (3 組) ---------------- */
    {
      templateId: "en2-2-u2-gen1",
      unitId: "en2-2-u2",
      title: "長難句核心主詞與動詞單複數一致性",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "The collection of vintage railway posters donated by retired conductors ______ currently on display in Hall B.",
            ok: "is",
            d: ["are", "were", "have been"],
            note: "剝離 of... 與 donated by... 修飾語，核心主詞為單數 The collection，配現在式單數 is。"
          },
          {
            stem: "The lead architect, along with three structural engineers, ______ inspecting the bridge cables this morning.",
            ok: "is",
            d: ["are", "were", "have been"],
            note: "A, along with B 的動詞僅跟隨前方主詞 A（單數 The lead architect），配 this morning 填 is。"
          },
          {
            stem: "Several studies examining the impact of nighttime street lighting on moths ______ published last year.",
            ok: "were",
            d: ["was", "is", "has been"],
            note: "核心主詞為複數 Several studies，搭配過去時間 last year，填複數被動助動詞 were。"
          },
          {
            stem: "A series of unexpected power outages across the industrial park ______ delayed chip shipments this week.",
            ok: "has",
            d: ["have", "are", "were"],
            note: "A series of + 複數名詞的核心中心詞為單數 series，故配單數助動詞 has。"
          },
          {
            stem: "Every student enrolled in the marine ecology seminars ______ required to submit a field journal.",
            ok: "is",
            d: ["are", "were", "have"],
            note: "Every + 單數名詞永遠視為單數主詞，不因後方 seminars 複數而改變，填 is。"
          },
          {
            stem: "The rapid melting of alpine glaciers in both hemispheres ______ threatening downstream water supplies.",
            ok: "is",
            d: ["are", "were", "have been"],
            note: "動名詞核心主詞 The rapid melting 為單數，配進行式單數助動詞 is。"
          },
          {
            stem: "Neither the sensor readings nor the satellite map ______ any sudden rise in surface salinity.",
            ok: "shows",
            d: ["show", "are showing", "have shown"],
            note: "Neither A nor B 動詞採「就近原則」，緊鄰動詞的 the satellite map 為單數，故填 shows。"
          },
          {
            stem: "The number of commuters using shared electric bicycles in the district ______ doubled since 2021.",
            ok: "has",
            d: ["have", "are", "were"],
            note: "The number of + 複數名詞意指「…的數量」，視為單數主詞，配 since 2021 填 has。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u2-gen1",
          unitId: "en2-2-u2",
          variantIndex: variantIndex,
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：受到介系詞片語或插入語內的干擾名詞影響，單複數誤判。" },
            { text: it.d[1], reason: "錯誤：時態或單複數與核心主詞不一致。" },
            { text: it.d[2], reason: "錯誤：助動詞單複數或語態不合。" }
          ],
          steps: [
            "用括號剝離介系詞片語、分詞片語或 along with 插入語，鎖定核心主詞。",
            it.note
          ],
          conceptBasis: "長難句主幹抽取與主詞動詞單複數一致。"
        });
      }
    },
    {
      templateId: "en2-2-u2-gen2",
      unitId: "en2-2-u2",
      title: "同位語子句 that vs 關係代名詞 which 及分隔同位語",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "The hypothesis ______ ancient Polynesians reached South America has gained fresh genetic support.",
            ok: "that",
            d: ["which", "what", "where"],
            note: "後方子句主詞動詞受詞皆完整，說明抽象名詞 The hypothesis 的內容，屬同位語子句，僅能填 that。"
          },
          {
            stem: "The hypothesis ______ the linguist presented at the conference drew lively questions from the floor.",
            ok: "which",
            d: ["where", "what", "whether"],
            note: "後方 presented 缺少受詞，須由關係代名詞 which 指代先行詞 The hypothesis。"
          },
          {
            stem: "Word soon reached the harbor ______ the cargo vessel had weathered the typhoon safely.",
            ok: "that",
            d: ["which", "what", "whose"],
            note: "分隔式同位語子句，that 後為完整句，說明主詞 Word（消息）的內容。"
          },
          {
            stem: "Despite the fact ______ battery costs have dropped sharply, rural charging stations remain sparse.",
            ok: "that",
            d: ["which", "what", "when"],
            note: "Despite the fact that + 完整子句，that 引導同位語子句說明 the fact。"
          },
          {
            stem: "The observatory confirmed the report ______ a faint comet will pass near Mars next winter.",
            ok: "that",
            d: ["which", "what", "whom"],
            note: "後方子句結構完整，說明 the report 內容，同位語子句填 that。"
          },
          {
            stem: "The ferry was delayed by dense fog, ______ forced commuters to take the coastal express bus.",
            ok: "which",
            d: ["that", "what", "where"],
            note: "逗點後非限定關係代名詞 which 可回指前面整個子句事件，不可用 that。"
          },
          {
            stem: "There is little doubt ______ regular sleep strengthens long-term memory consolidation.",
            ok: "that",
            d: ["which", "what", "who"],
            note: "否定／幾乎否定之 doubt 後接完整同位語子句，固定用 that 引導。"
          },
          {
            stem: "The museum acquired forty antique maps, several of ______ depict seventeenth-century trade routes.",
            ok: "which",
            d: ["them", "that", "whom"],
            note: "後方有定式動詞 depict 且介系詞 of 後指物（maps），須用關係代名詞 which。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u2-gen2",
          unitId: "en2-2-u2",
          variantIndex: variantIndex,
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化文法產生器",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：混淆同位語子句與關係子句之成分完整性或介系詞接續規則。" },
            { text: it.d[1], reason: "錯誤：該連接詞或代名詞不可置於此句構位置。" },
            { text: it.d[2], reason: "錯誤：先行詞語性或句法功能不符。" }
          ],
          steps: [
            "檢查空格後方子句是否完整（不缺主詞／受詞）：完整表抽象名詞內容用 that；缺成分或非限定逗點後用 which。",
            it.note
          ],
          conceptBasis: "同位語子句 that 與關係代名詞 which 之結構辨析。"
        });
      }
    },
    {
      templateId: "en2-2-u2-gen3",
      unitId: "en2-2-u2",
      title: "學術長難句主幹辨識與量詞+of+which/them 精微判別",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "[超綱延伸] The expedition cataloged 60 deep-sea species, nearly half of ______ previously unknown to marine biologists.",
            ok: "them",
            d: ["which", "whom", "that"],
            note: "空格後為形容詞片語 previously unknown（無定式動詞），構成獨立分詞／無動詞結構，須選代名詞 them。"
          },
          {
            stem: "[超綱延伸] The expedition cataloged 60 deep-sea species, nearly half of ______ were previously unknown to marine biologists.",
            ok: "which",
            d: ["them", "whom", "that"],
            note: "空格後出現定式動詞 were，須用具備連接功能的關係代名詞 which（指物 species）。"
          },
          {
            stem: "[超綱延伸] 'Although early prototypes—built from heavy aluminum frames—consumed excessive power, the carbon-fiber model cuts energy use by 40 percent.' What is the main subject and main verb?",
            ok: "the carbon-fiber model cuts",
            d: ["early prototypes consumed", "heavy aluminum frames consumed", "excessive power cuts"],
            note: "Although 引導從屬子句，雙破折號為插入語，無連接詞引導的主要子句主幹為 the carbon-fiber model cuts。"
          },
          {
            stem: "[超綱延伸] The clinic interviewed 90 night-shift nurses, most of ______ reported improved alertness after lighting adjustments.",
            ok: "whom",
            d: ["them", "which", "who"],
            note: "後方有定式動詞 reported，先行詞為人（nurses）且位於介系詞 of 後，填受格關代 whom。"
          },
          {
            stem: "[超綱延伸] The clinic interviewed 90 night-shift nurses, most of ______ working rotating schedules across three wards.",
            ok: "them",
            d: ["whom", "which", "who"],
            note: "後方 working 為現在分詞（無定式動詞），屬獨立分詞構句，不需連接詞，填代名詞 them。"
          },
          {
            stem: "[超綱延伸] 'What distinguishes urban microgrids from conventional utility networks is their capacity to isolate faults rapidly.' What serves as the subject of the verb 'is'?",
            ok: "The entire noun clause beginning with 'What distinguishes...'",
            d: ["conventional utility networks", "urban microgrids", "their capacity to isolate faults"],
            note: "What 引導的名詞子句（主詞子句）整體作為單數主詞，故後方配單數動詞 is。"
          },
          {
            stem: "[超綱延伸] The archive stores 300 glass-plate negatives, each of ______ carefully sealed inside climate-controlled sleeves.",
            ok: "them",
            d: ["which", "whom", "that"],
            note: "後方 sealed 為過去分詞（無定式動詞），構成獨立分詞構句，故填代名詞 them。"
          },
          {
            stem: "[超綱延伸] 'Evidence—drawn from tree rings and ice cores alike—points to a prolonged drought that reshaped trade routes.' What is the core main clause?",
            ok: "Evidence points to a prolonged drought",
            d: ["tree rings and ice cores reshaped trade routes", "a prolonged drought drawn from tree rings", "Evidence reshaped trade routes"],
            note: "剝離雙破折號分詞插入語與 that 關係子句，核心主幹為 Evidence points to a prolonged drought。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u2-gen3",
          unitId: "en2-2-u2",
          variantIndex: variantIndex,
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階長難句",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：誤判是否有定式動詞，或誤把修飾從句當成主幹。" },
            { text: it.d[1], reason: "錯誤：先行詞語性不合或受插入語干擾。" },
            { text: it.d[2], reason: "錯誤：違反介系詞受格規則或主幹抽取錯誤。" }
          ],
          steps: [
            "判斷逗點後半段有無「定式動詞」（有→關代 which/whom；無→獨立分詞代名詞 them），或剝離從句與破折號鎖定主幹。",
            it.note
          ],
          conceptBasis: "學術長難句主幹抽取與量詞+of+which/them 精微辨析。"
        });
      }
    },

    /* ---------------- en2-2-u3 (3 組) ---------------- */
    {
      templateId: "en2-2-u3-gen1",
      unitId: "en2-2-u3",
      title: "作者語氣與態度詞彙判別（Tone Spectrum）",
      difficulty: "basic",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "Sentence: 'Oh sure, building a ten-lane highway through a protected wetland will definitely solve our climate crisis.' The speaker's tone is best described as ______.",
            ok: "sarcastic",
            d: ["objective", "enthusiastic", "indifferent"],
            note: "以 Oh sure... definitely 說反話嘲諷破壞濕地能解決氣候危機，屬典型諷刺語氣（sarcastic）。"
          },
          {
            stem: "Sentence: 'Between 2019 and 2024, municipal solar output rose from 42 to 78 megawatts, while coal generation declined by 14 percent.' The writer's tone is ______.",
            ok: "objective",
            d: ["sarcastic", "furious", "cynical"],
            note: "純粹呈現客觀年份與發電數據，無個人情緒評價，屬客觀中立（objective）。"
          },
          {
            stem: "Sentence: 'The startup's claim that its bracelet cures insomnia within forty-eight hours rests on a tiny, unverified survey of twelve volunteers.' The author's attitude is ______.",
            ok: "skeptical",
            d: ["supportive", "indifferent", "nostalgic"],
            note: "點出樣本極小且未經查證（tiny, unverified），展現理性懷疑（skeptical）。"
          },
          {
            stem: "Sentence: 'This neighborhood repair café is a triumph of community spirit—every Saturday, retired technicians joyfully teach teenagers how to revive broken appliances.' The tone is ______.",
            ok: "appreciative",
            d: ["hostile", "doubtful", "indifferent"],
            note: "使用 triumph、joyfully 等高度正面詞彙讚揚社區精神，屬讚賞肯定（appreciative）。"
          },
          {
            stem: "Sentence: 'While lab-grown meat could sharply reduce agricultural land use, high production costs and consumer hesitation suggest widespread adoption will take years.' The tone is ______.",
            ok: "cautiously optimistic",
            d: ["sarcastic", "outraged", "dismissive"],
            note: "既肯定減地潛力，也務實點出成本與消費者接受度門檻，屬審慎樂觀（cautiously optimistic）。"
          },
          {
            stem: "Sentence: 'Unless coastal municipalities upgrade floodgates before the next decade, rising tides will threaten vital port infrastructure.' The writer's tone is ______.",
            ok: "urgent",
            d: ["humorous", "indifferent", "complacent"],
            note: "以 Unless... threaten 強調迫切危機，屬急迫警示語氣（urgent）。"
          },
          {
            stem: "Sentence: 'Looking back at the handwritten letters tucked inside my grandfather's cedar chest, I still miss the unhurried rhythm of waiting weeks for a reply.' The tone is ______.",
            ok: "nostalgic",
            d: ["critical", "skeptical", "scientific"],
            note: "懷念手寫信與緩慢等待的舊日時光，屬懷舊感性（nostalgic）。"
          },
          {
            stem: "Sentence: 'Approving the zoning variance without consulting affected residents was a blatant disregard for public accountability.' The author's tone is ______.",
            ok: "critical",
            d: ["neutral", "amused", "enthusiastic"],
            note: "使用 blatant disregard（公然漠視）嚴詞抨擊程序缺失，屬批判語氣（critical）。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u3-gen1",
          unitId: "en2-2-u3",
          variantIndex: variantIndex,
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化閱讀素養",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：該態度詞與句中修飾詞的情感方向相反或過於極端。" },
            { text: it.d[1], reason: "錯誤：文中並無對應情緒線索。" },
            { text: it.d[2], reason: "錯誤：誤判作者評價立場。" }
          ],
          steps: [
            "圈出句中的評價性形容詞、副詞、反話標記或數據呈現方式。",
            it.note
          ],
          conceptBasis: "作者態度光譜（Author's Tone）詞彙精準判別。"
        });
      }
    },
    {
      templateId: "en2-2-u3-gen2",
      unitId: "en2-2-u3",
      title: "語境詞義推論（Vocabulary in Context 四大線索）",
      difficulty: "standard",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "Unlike the fleeting trends that vanish after a single season, classic wool coats remain stylish for decades. 'Fleeting' is closest in meaning to ______.",
            ok: "brief",
            d: ["expensive", "permanent", "colorful"],
            note: "透過 Unlike 對比 remain stylish for decades 與 vanish after a single season，推知 fleeting 意為「短暫的（brief）」。"
          },
          {
            stem: "The committee reached a unanimous decision—every single one of the nine members voted in favor. 'Unanimous' means ______.",
            ok: "fully agreed upon",
            d: ["fiercely disputed", "secretly delayed", "barely legal"],
            note: "破折號後直接定義 every single one of the nine members voted in favor，意為「全體一致同意的」。"
          },
          {
            stem: "To mitigate flood damage along the valley, engineers restored wetlands, widened riverbeds, and built retention ponds. 'Mitigate' is closest in meaning to ______.",
            ok: "lessen",
            d: ["accelerate", "ignore", "measure"],
            note: "舉例復育濕地、拓寬河道與建滯洪池皆為減輕水患，推知 mitigate 意為「減輕／緩和（lessen）」。"
          },
          {
            stem: "Because freshwater is scarce in the desert oasis, villagers collect morning dew with mesh nets to irrigate seedlings. 'Scarce' is closest in meaning to ______.",
            ok: "rare and limited",
            d: ["abundant", "polluted", "frozen"],
            note: "因果線索：必須用網子收集晨露灌溉，推知淡水極度稀缺（rare and limited）。"
          },
          {
            stem: "Rather than giving an explicit answer, the spokesperson offered only vague hints that left reporters guessing. 'Explicit' is closest in meaning to ______.",
            ok: "clear and direct",
            d: ["hidden", "rude", "temporary"],
            note: "Rather than 對比 vague hints（模糊暗示），推知 explicit 意為「明確直接的（clear and direct）」。"
          },
          {
            stem: "The ancient bridge weathered five major earthquakes without suffering a single structural fracture. Here, 'weathered' is closest in meaning to ______.",
            ok: "withstood",
            d: ["predicted", "caused", "abandoned"],
            note: "一字多義動詞用法：古橋歷經五次強震而無結構裂縫，weathered 意為「經受住／撐過（withstood）」。"
          },
          {
            stem: "Strict privacy laws curb how much location data mobile apps can sell to third-party brokers. 'Curb' is closest in meaning to ______.",
            ok: "restrict",
            d: ["advertise", "double", "invent"],
            note: "嚴格隱私法對資料販售的作用是「限制／約束（restrict）」。"
          },
          {
            stem: "Though the new vaccine showed promising results in small trials, researchers remained cautious until larger data could corroborate the findings. 'Corroborate' means ______.",
            ok: "confirm with evidence",
            d: ["erase completely", "postpone indefinitely", "mock publicly"],
            note: "研究者審慎等待更大型數據來「佐證確認（confirm with evidence）」小型試驗結果。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u3-gen2",
          unitId: "en2-2-u3",
          variantIndex: variantIndex,
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化閱讀素養",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：與上下文對比或因果語境相悖。" },
            { text: it.d[1], reason: "錯誤：代回原句後語意不通。" },
            { text: it.d[2], reason: "錯誤：偏離定義／舉例線索所示範圍。" }
          ],
          steps: [
            "定位生字周圍的對比（Unlike / Rather than）、定義（—）、舉例或因果（Because / To）線索。",
            it.note
          ],
          conceptBasis: "Vocabulary in Context 四大語境推字線索與一字多義。"
        });
      }
    },
    {
      templateId: "en2-2-u3-gen3",
      unitId: "en2-2-u3",
      title: "推論題合理度與過度推論（Overgeneralization）辨識",
      difficulty: "advanced",
      defaultCount: 8,
      build: function (variantIndex) {
        var items = [
          {
            stem: "[超綱延伸] Fact: 'A 2024 survey of three Taipei high schools found that students who slept at least 8 hours scored 12% higher on morning math quizzes.' Which inference is MOST reasonable?",
            ok: "Adequate sleep may be associated with stronger morning math performance among surveyed students.",
            d: [
              "Sleeping 8 hours guarantees a perfect math score for every teenager worldwide.",
              "Afternoon math quizzes are completely unaffected by sleep duration.",
              "Students who sleep 7 hours never pass high school mathematics."
            ],
            note: "克制語氣（may be associated with）且限定於受訪群體，屬合法一步推論；其餘皆含極端詞過度推論。"
          },
          {
            stem: "[超綱延伸] Fact: 'After Harbor City replaced asphalt plazas with permeable tiles, street flooding dropped 35% during summer storms, though typhoon surges still required underground pumps.' Which conclusion is valid?",
            ok: "Permeable tiles reduced ordinary storm runoff but did not eliminate the need for mechanical drainage in extreme weather.",
            d: [
              "Harbor City can safely dismantle all underground drainage pumps immediately.",
              "Permeable tiles failed to absorb any rainwater during summer storms.",
              "Every coastal city in Asia has already replaced its asphalt plazas."
            ],
            note: "精準忠於原文「常規暴雨減洪 35%＋極端颱風仍需抽水機」的邊界。"
          },
          {
            stem: "[超綱延伸] Fact: 'Sales of printed poetry books rose 22% among readers under twenty-five after short-video book clubs popularized classic verses.' Which inference is best supported?",
            ok: "Digital short-video communities can sometimes stimulate interest in physical books.",
            d: [
              "Young readers have completely abandoned digital screens for paper books.",
              "Readers over twenty-five no longer buy poetry books of any kind.",
              "Short-video platforms were created exclusively to sell classic poetry."
            ],
            note: "以 can sometimes 適度推論數位社群可能帶動實體書需求，避免絕對化。"
          },
          {
            stem: "[超綱延伸] Fact: 'In a controlled trial, classrooms with indoor greenery recorded 18% lower carbon dioxide levels and slightly higher student comfort ratings.' Which statement is a valid inference?",
            ok: "Adding indoor plants coincided with measurable air-quality improvements in the tested classrooms.",
            d: [
              "Indoor plants alone can replace all school ventilation systems permanently.",
              "Students in classrooms without plants always fail to concentrate.",
              "Carbon dioxide levels dropped to zero once greenery was added."
            ],
            note: "緊扣「受測教室出現可量測的空氣品質改善」，不誇大為取代空調或降為零。"
          },
          {
            stem: "[超綱延伸] Fact: 'Although electric ferries cost 30% more upfront than diesel models, their lower maintenance and zero fuel bills offset the gap after five years of daily operation.' What can be inferred?",
            ok: "Over a long operating lifespan, electric ferries may prove more economical than diesel ones.",
            d: [
              "Electric ferries are cheaper to purchase on day one than diesel ferries.",
              "Diesel ferries never require routine mechanical maintenance.",
              "No shipping company has ever purchased a diesel vessel since 2020."
            ],
            note: "營運五年後即可抵銷初期價差，合理一步推論長期營運更具經濟效益。"
          },
          {
            stem: "[超綱延伸] Fact: 'Museums that dropped admission fees on Wednesday evenings saw attendance among first-time visitors triple, while weekend paid ticket revenue remained steady.' What is a sound inference?",
            ok: "Targeted free-entry hours can broaden museum access without necessarily cannibalizing paid weekend visits.",
            d: [
              "Charging admission fees on weekends is illegal in most major cities.",
              "Every museum that eliminates all ticket prices will double its annual profits.",
              "First-time visitors refuse to attend museums on weekends."
            ],
            note: "忠實整合平日夜間免費擴大新客群且未侵蝕週末票房的事實。"
          },
          {
            stem: "[超綱延伸] Fact: 'Researchers found that bilingual adults did not outperform monolinguals on a brief button-pressing test, yet showed greater adaptability when sorting rules switched unexpectedly.' Which inference holds?",
            ok: "Potential cognitive benefits of bilingualism may appear more clearly in flexible rule-switching than in simple reaction speed.",
            d: [
              "Monolingual adults cannot adapt when sorting rules change.",
              "Learning a second language slows down physical finger movement.",
              "Brief button-pressing tests are the only valid measure of human intelligence."
            ],
            note: "精準對比簡單反應速度與規則切換彈性，語氣克制合理。"
          },
          {
            stem: "[超綱延伸] Fact: 'When a town dimmed unshielded streetlights by 40% after midnight, nighttime moth pollination rebounded within one season and traffic accidents did not increase.' What can be inferred?",
            ok: "Moderate late-night dimming can support nocturnal ecosystems without necessarily compromising road safety.",
            d: [
              "Turning off all city lights at sunset eliminates traffic accidents completely.",
              "Moths are the only insects capable of pollinating wildflower meadows.",
              "Bright streetlights have no measurable effect on nocturnal wildlife."
            ],
            note: "克制推論適度深夜調暗可兼顧夜間生態與道路安全，無極端詞陷阱。"
          }
        ];
        var it = items[variantIndex % items.length];
        return buildShuffledMC({
          templateId: "en2-2-u3-gen3",
          unitId: "en2-2-u3",
          variantIndex: variantIndex,
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化進階推論",
          stem: it.stem,
          correctText: it.ok,
          correctReason: "正確：" + it.note,
          distractors: [
            { text: it.d[0], reason: "錯誤：含極端詞（guarantees / always / all / completely）屬過度推論。" },
            { text: it.d[1], reason: "錯誤：超出原文本證據範圍或與事實矛盾。" },
            { text: it.d[2], reason: "錯誤：無中生有或偷換適用群體。" }
          ],
          steps: [
            "淘汰含極端詞（all / never / only / completely / guarantees）與無中生有的選項。",
            it.note
          ],
          conceptBasis: "學測推論題合法一步推論與過度推論（Overgeneralization）辨識。"
        });
      }
    }
  ];

  window.ENGLISH_EXTRA_G2 = {
    gradeId: "en2",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
