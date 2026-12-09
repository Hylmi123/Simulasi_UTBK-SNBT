/** Bank soal Minggu 1 — Literasi Bahasa Inggris. */
(() => {
  const target = typeof window !== "undefined" ? window : globalThis;
  const bank = {
    minggu1: [
      {
        id: "LBE-W1-01",
        topic: "Main Idea & Central Theme",
        stimulus: "Urban heat islands occur when cities replace natural land cover with dense concentrations of pavement, buildings, and other surfaces that absorb and retain heat. This effect increases energy costs for air conditioning, elevates air pollution levels, and exacerbates heat-related illnesses. Implementing green roofs, expanding urban tree canopies, and utilizing reflective paving materials have proven effective in mitigating these elevated urban temperatures.",
        question: "What is the main idea of the passage?",
        options: [
          "Air conditioning is the primary cause of global climate change in modern cities.",
          "Urban heat islands pose serious environmental and health challenges, yet they can be mitigated through sustainable urban design.",
          "Reflective paving materials are far more expensive than traditional asphalt.",
          "Urban tree canopies eliminate air pollution entirely within metropolitan areas.",
          "Buildings in rural regions retain more heat than pavements in dense cities."
        ],
        answer: 1,
        explanation: "The passage defines urban heat islands, outlines their negative impacts (energy, pollution, health), and presents effective mitigation strategies (green roofs, trees, reflective surfaces)."
      },
      {
        id: "LBE-W1-02",
        topic: "Specific Information (Access & Retrieve)",
        stimulus: "Urban heat islands occur when cities replace natural land cover with dense concentrations of pavement, buildings, and other surfaces that absorb and retain heat. This effect increases energy costs for air conditioning, elevates air pollution levels, and exacerbates heat-related illnesses. Implementing green roofs, expanding urban tree canopies, and utilizing reflective paving materials have proven effective in mitigating these elevated urban temperatures.",
        question: "According to the passage, which of the following is NOT mentioned as a consequence of urban heat islands?",
        options: [
          "Higher energy expenses for cooling systems",
          "Increased levels of air pollution",
          "Worsening of heat-related health conditions",
          "Frequent flooding of underground transit stations",
          "Retention of heat by dense buildings and pavement"
        ],
        answer: 3,
        explanation: "Flooding of underground transit stations is never mentioned in the text; the other four options are explicitly stated."
      },
      {
        id: "LBE-W1-03",
        topic: "Vocabulary in Context",
        stimulus: "Implementing green roofs, expanding urban tree canopies, and utilizing reflective paving materials have proven effective in <i>mitigating</i> these elevated urban temperatures.",
        question: "The word <i>mitigating</i> in the passage is closest in meaning to ....",
        options: [
          "intensifying",
          "alleviating",
          "measuring",
          "ignoring",
          "accelerating"
        ],
        answer: 1,
        explanation: "In this context, 'mitigating' means reducing the severity or alleviating elevated temperatures."
      },
      {
        id: "LBE-W1-04",
        topic: "Author's Tone & Attitude",
        stimulus: "While artificial intelligence tools offer unprecedented speed in synthesizing vast datasets, relying on them uncritically in academic research risks perpetuating algorithmic biases and fabricated citations. Scholars must therefore treat AI as an auxiliary instrument rather than a substitute for rigorous human verification.",
        question: "What is the author's attitude toward the use of artificial intelligence in academic research?",
        options: [
          "Entirely dismissive and hostile",
          "Unconditionally enthusiastic",
          "Cautious and pragmatic",
          "Indifferent and detached",
          "Skeptical of all technological advancements"
        ],
        answer: 2,
        explanation: "The author acknowledges AI's benefit ('unprecedented speed') while warning against uncritical reliance and advocating careful human verification—demonstrating a cautious and pragmatic tone."
      },
      {
        id: "LBE-W1-05",
        topic: "Logical Inference",
        stimulus: "While artificial intelligence tools offer unprecedented speed in synthesizing vast datasets, relying on them uncritically in academic research risks perpetuating algorithmic biases and fabricated citations. Scholars must therefore treat AI as an auxiliary instrument rather than a substitute for rigorous human verification.",
        question: "It can be inferred from the passage that researchers who rely solely on AI-generated outputs without verification are likely to ....",
        options: [
          "publish groundbreaking discoveries twice as fast as their peers",
          "compromise the accuracy and integrity of their scholarly work",
          "eliminate all forms of human bias from their datasets",
          "receive higher funding from academic institutions",
          "reduce the need for peer review in scientific journals"
        ],
        answer: 1,
        explanation: "Because uncritical reliance risks 'algorithmic biases and fabricated citations', doing so will compromise scholarly accuracy and integrity."
      },
      {
        id: "LBE-W1-06",
        topic: "Reference / Pronoun Resolution",
        stimulus: "Deep-sea hydrothermal vents support thriving ecosystems without sunlight. Instead of photosynthesis, specialized bacteria use chemosynthesis to convert toxic hydrogen sulfide into organic matter, providing sustenance for giant tube worms and blind crabs. <i>These organisms</i> have adapted to extreme pressures and temperatures exceeding 300 degrees Celsius.",
        question: "The phrase <i>These organisms</i> in the last sentence refers to ....",
        options: [
          "sunlight and organic matter",
          "hydrothermal vents",
          "specialized bacteria, giant tube worms, and blind crabs",
          "toxic hydrogen sulfide compounds",
          "shallow-water photosynthetic plants"
        ],
        answer: 2,
        explanation: "'These organisms' refers back to the living creatures inhabiting the hydrothermal vent ecosystem mentioned in the preceding sentence."
      },
      {
        id: "LBE-W1-07",
        topic: "Purpose of the Passage",
        stimulus: "Deep-sea hydrothermal vents support thriving ecosystems without sunlight. Instead of photosynthesis, specialized bacteria use chemosynthesis to convert toxic hydrogen sulfide into organic matter, providing sustenance for giant tube worms and blind crabs. These organisms have adapted to extreme pressures and temperatures exceeding 300 degrees Celsius.",
        question: "What is the primary purpose of this passage?",
        options: [
          "To argue against deep-sea mining near hydrothermal vents",
          "To explain how life sustains itself in deep-sea ecosystems without sunlight",
          "To compare photosynthesis in forests with marine algae",
          "To describe the geological formation of underwater volcanoes",
          "To prove that blind crabs are the dominant predators in the ocean"
        ],
        answer: 1,
        explanation: "The passage explains the mechanism (chemosynthesis) by which deep-sea vent ecosystems thrive in the absence of sunlight."
      },
      {
        id: "LBE-W1-08",
        topic: "Transition & Coherence",
        stimulus: "Behavioral economics challenges the classical assumption that human beings always make purely rational financial decisions. ________, empirical studies reveal that cognitive biases, such as loss aversion and herd mentality, frequently drive investors to make suboptimal choices during market volatility.",
        question: "Which transitional word or phrase best fills the blank?",
        options: [
          "Conversely",
          "Instead",
          "Nevertheless",
          "Otherwise",
          "Meanwhile"
        ],
        answer: 1,
        explanation: "'Instead' logically introduces what actually happens in reality as an alternative to the challenged classical assumption."
      },
      {
        id: "LBE-W1-09",
        topic: "Cause and Effect Analysis",
        stimulus: "The rapid melting of Arctic sea ice reduces the Earth's albedo—its ability to reflect solar radiation back into space. As bright reflective ice is replaced by dark ocean water, more solar energy is absorbed, which further accelerates regional warming in a self-reinforcing cycle known as Arctic amplification.",
        question: "According to the passage, why does the melting of Arctic sea ice accelerate regional warming?",
        options: [
          "Dark ocean water absorbs more solar radiation than bright reflective ice.",
          "Melting ice increases the salinity of surface ocean currents.",
          "Solar radiation is completely blocked by dense Arctic cloud cover.",
          "Sea ice releases trapped methane gas directly into the upper stratosphere.",
          "Dark ocean water reflects more sunlight back into space than ice."
        ],
        answer: 0,
        explanation: "The passage states that replacing bright reflective ice with dark ocean water reduces albedo, causing more solar energy to be absorbed and accelerating warming."
      },
      {
        id: "LBE-W1-10",
        topic: "Evaluating Statements (True/False Logic)",
        stimulus: "Circadian rhythms are internal biological clocks that regulate sleep-wake cycles, hormone release, and body temperature over a roughly 24-hour period. Exposure to short-wavelength blue light from electronic screens late at night suppresses the secretion of melatonin, a hormone essential for initiating sleep, thereby delaying sleep onset and degrading sleep quality.",
        question: "Based on the passage, which statement is TRUE?",
        options: [
          "Melatonin secretion is stimulated by exposure to blue light from electronic devices.",
          "Circadian rhythms regulate body temperature and hormone release over a 24-hour cycle.",
          "Electronic screens emit long-wavelength red light that improves sleep quality.",
          "Sleep onset occurs faster when circadian rhythms are disrupted at night.",
          "Hormone release is completely independent of internal biological clocks."
        ],
        answer: 1,
        explanation: "The first sentence explicitly confirms that circadian rhythms regulate sleep-wake cycles, hormone release, and body temperature over a roughly 24-hour period."
      },
      {
        id: "LBE-W1-11",
        topic: "Author's Recommendation / Implication",
        stimulus: "Circadian rhythms are internal biological clocks that regulate sleep-wake cycles, hormone release, and body temperature over a roughly 24-hour period. Exposure to short-wavelength blue light from electronic screens late at night suppresses the secretion of melatonin, a hormone essential for initiating sleep, thereby delaying sleep onset and degrading sleep quality.",
        question: "What practical recommendation would the author most likely endorse?",
        options: [
          "Increasing screen brightness during late-night reading sessions",
          "Minimizing exposure to electronic screens at least an hour before bedtime",
          "Taking melatonin supplements while continuously using smartphones in bed",
          "Sleeping during daylight hours to reset circadian rhythms",
          "Replacing sleep with short afternoon naps"
        ],
        answer: 1,
        explanation: "Since late-night blue light suppresses melatonin and delays sleep, reducing screen exposure before bedtime directly follows from the text."
      },
      {
        id: "LBE-W1-12",
        topic: "Sentence Insertion / Organization",
        stimulus: "[1] Pollinators such as bees, butterflies, and bats play an indispensable role in global agriculture. [2] Approximately 75 percent of the world's flowering plants and about 35 percent of global food crops depend on animal pollination to reproduce. [3] Habitat fragmentation, pesticide overuse, and climate change have caused alarming declines in pollinator populations worldwide. [4] Protecting wildflower corridors and adopting integrated pest management are therefore vital for safeguarding global food security.",
        question: "Where would the following sentence best fit? <i>'However, these essential species are currently facing unprecedented environmental threats.'</i>",
        options: [
          "Before sentence [1]",
          "Between sentence [1] and sentence [2]",
          "Between sentence [2] and sentence [3]",
          "Between sentence [3] and sentence [4]",
          "After sentence [4]"
        ],
        answer: 2,
        explanation: "Sentence [2] highlights the importance of pollinators, and sentence [3] lists the specific threats (habitat fragmentation, pesticides, climate change). The transitional sentence bridges [2] and [3] seamlessly."
      },
      {
        id: "LBE-W1-13",
        topic: "Vocabulary in Context (Academic Verb)",
        stimulus: "Habitat fragmentation, pesticide overuse, and climate change have caused alarming declines in pollinator populations worldwide.",
        question: "In this context, the word <i>fragmentation</i> refers to the process of ....",
        options: [
          "expanding natural reserves into contiguous forests",
          "breaking up large continuous habitats into smaller, isolated patches",
          "restoring degraded agricultural land with native wildflowers",
          "eliminating chemical pesticides from commercial farms",
          "migrating across continents during seasonal changes"
        ],
        answer: 1,
        explanation: "Habitat fragmentation in ecology means dividing large habitats into smaller, disconnected fragments."
      },
      {
        id: "LBE-W1-14",
        topic: "Compare & Contrast",
        stimulus: "Unlike traditional linear economies that follow a 'take-make-dispose' model, a circular economy is restorative and regenerative by design. It aims to keep products, components, and materials at their highest utility and value at all times through reuse, repair, remanufacturing, and recycling.",
        question: "How does a circular economy primarily differ from a traditional linear economy?",
        options: [
          "A circular economy relies exclusively on single-use raw materials.",
          "A circular economy eliminates the need for manufacturing and product design.",
          "A circular economy retains material utility through continuous reuse and regeneration rather than disposal.",
          "A linear economy prioritizes repair and remanufacturing over resource extraction.",
          "A linear economy generates zero industrial waste."
        ],
        answer: 2,
        explanation: "The contrast lies between 'take-make-dispose' (linear) and keeping materials in continuous use via reuse, repair, remanufacturing, and recycling (circular)."
      },
      {
        id: "LBE-W1-15",
        topic: "Drawing Conclusions",
        stimulus: "Studies on bilingualism demonstrate that regularly switching between two languages strengthens executive control functions in the brain, including attention switching, working memory, and cognitive flexibility. Moreover, lifelong bilinguals tend to exhibit symptoms of cognitive decline several years later than monolinguals with comparable health profiles.",
        question: "What conclusion can be logically drawn from the passage?",
        options: [
          "Bilingualism prevents all neurodegenerative diseases permanently.",
          "Managing two languages acts as a form of cognitive exercise that enhances brain resilience.",
          "Monolinguals lack working memory and attention control.",
          "Learning a second language is only beneficial during early childhood.",
          "Language switching causes confusion and weakens executive brain functions."
        ],
        answer: 1,
        explanation: "Strengthening executive functions and delaying cognitive decline symptoms support the conclusion that bilingualism enhances cognitive resilience."
      },
      {
        id: "LBE-W1-16",
        topic: "Figurative / Idiomatic Meaning",
        stimulus: "Although the startup's initial prototype failed to attract venture capital, the founders treated the setback as a <i>stepping stone</i> rather than a stumbling block, refining their business model until it became profitable.",
        question: "The idiom <i>a stepping stone</i> in the passage means ....",
        options: [
          "a permanent obstacle that halts progress",
          "an opportunity or experience that helps achieve advancement toward a goal",
          "a financial debt owed to early investors",
          "an exact copy of a competitor's product",
          "a sudden withdrawal from the market"
        ],
        answer: 1,
        explanation: "Contrasted with 'stumbling block' (obstacle), 'stepping stone' means an experience used to advance toward success."
      },
      {
        id: "LBE-W1-17",
        topic: "Identifying Supporting Evidence",
        stimulus: "Microfinance programs have empowered millions of low-income entrepreneurs, particularly women in developing economies, by providing small collateral-free loans. Data from longitudinal rural surveys indicate that households led by female microfinance borrowers allocate a significantly higher proportion of their profits toward children's education and family nutrition.",
        question: "How does the author support the claim that microfinance empowers low-income entrepreneurs?",
        options: [
          "By citing longitudinal survey data showing increased household spending on education and nutrition",
          "By comparing interest rates between commercial banks and informal lenders",
          "By listing the names of prominent microfinance institutions worldwide",
          "By arguing that collateral requirements should be increased for rural borrowers",
          "By criticizing government welfare programs in developing countries"
        ],
        answer: 0,
        explanation: "The second sentence provides empirical survey data demonstrating positive socioeconomic outcomes in education and nutrition."
      },
      {
        id: "LBE-W1-18",
        topic: "Author's Assumption",
        stimulus: "To curb plastic waste effectively, municipalities should pair bans on single-use plastic bags with investments in affordable reusable alternatives and public awareness campaigns.",
        question: "Which assumption underlies the author's recommendation?",
        options: [
          "Bans on single-use plastics alone may fail if consumers lack affordable alternatives and understanding.",
          "Reusable bags are completely free to manufacture and distribute.",
          "Public awareness campaigns are unnecessary once legal bans are enacted.",
          "Single-use plastic bags decompose rapidly in municipal landfills.",
          "Consumers prefer paying fines rather than carrying reusable bags."
        ],
        answer: 0,
        explanation: "Recommending that bans be paired with affordable alternatives and awareness assumes that a ban by itself is insufficient without practical substitutes and behavioral support."
      },
      {
        id: "LBE-W1-19",
        topic: "Paraphrasing Complex Sentences",
        stimulus: "<i>Not until renewable energy storage technologies become cost-competitive at utility scale will intermittent sources like wind and solar fully displace fossil-fuel baseload power plants.</i>",
        question: "Which sentence best restates the meaning of the statement above?",
        options: [
          "Wind and solar power have already replaced all fossil-fuel power plants globally.",
          "Fossil-fuel baseload plants will remain necessary until grid-scale renewable energy storage becomes affordable.",
          "Renewable energy storage is currently cheaper than coal and natural gas generation.",
          "Intermittent energy sources will never be able to store electricity at utility scale.",
          "Utility-scale batteries are no longer needed for wind and solar integration."
        ],
        answer: 1,
        explanation: "'Not until X will Y happen' means Y (full displacement of fossil-fuel baseload plants) cannot occur before X (cost-competitive utility-scale storage) is achieved."
      },
      {
        id: "LBE-W1-20",
        topic: "Target Audience & Source",
        stimulus: "Recent breakthroughs in CRISPR-Cas9 base editing allow precise single-nucleotide substitutions without inducing double-strand DNA breaks, thereby minimizing unintended off-target mutations in therapeutic gene correction.",
        question: "For which audience is this passage primarily written?",
        options: [
          "Elementary school students learning basic cell parts",
          "Readers with a background or interest in molecular biology and biotechnology",
          "Agricultural farmers seeking organic fertilizer techniques",
          "Software engineers developing mobile gaming applications",
          "Historians studying ancient medical manuscripts"
        ],
        answer: 1,
        explanation: "Specialized terminology ('single-nucleotide substitutions', 'double-strand DNA breaks', 'off-target mutations') indicates an audience familiar with molecular biology/biotechnology."
      }
    ],
    minggu3: [],
    minggu4: []
  };

  bank.minggu1 = bank.minggu1.map((question, index) => ({
    ...question,
    no: index + 1,
    type: question.type || "pg",
    difficulty: question.difficulty || (index % 3 === 0 ? "hard" : index % 3 === 1 ? "medium" : "easy"),
    category: question.category || question.topic
  }));

  target.bankSoal = target.bankSoal || {};
  target.bankSoal.LBE = bank;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = bank;
  }
})();
