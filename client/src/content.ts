export type PublicationStatus = "Published" | "Under review" | "Working paper" | "Thesis" | "Public scholarship" | "Conference presentation";

export type Publication = {
  slug: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  category: PublicationStatus;
  status: string;
  description: string;
  doi?: string;
  url?: string;
  areas: string[];
  concepts: string[];
};

export type StoreProduct = {
  title: string;
  printfulUrl: string;
  imageUrl?: string;
  imageStatus: string;
  concept: string;
  theoristTradition: string;
  explanation: string;
  suggestedReadings: string[];
  relatedSiteLinks: string[];
};

export type TeachingCourse = {
  institution: string;
  title: string;
  kind: "Course taught" | "Instructional assignment";
  description?: string;
};

export const siteMeta = {
  name: "Dean T. Hall",
  title: "Sociologist of Power, Recognition, and Social Formation",
  email: "dean@deanthall.com",
  linkedin: "https://www.linkedin.com/in/deanthallsd",
  substack: "https://deanthall.substack.com",
  book: "https://therestofusbook.com",
  cv: "/manus-storage/public/Dean.Hall.CV12.26_bd382906.pdf",
  portrait: "/manus-storage/public/WarmLibraryPortraitofaSmilingMan_7599743a.png",
};

export const publicSociology = {
  title: "Public Sociology",
  summary: "A bridge between academic sociology and audiences beyond universities, scholarly journals, and traditional educational institutions.",
  areas: [
    { slug: "public-writing", title: "Public Writing and Commentary", description: "Accessible essays and commentary that carry sociological questions into public conversations about power, recognition, biography, history, and social change.", href: "/publications?category=Public%20scholarship" },
    { slug: "beyond-classroom", title: "Sociology Beyond the Classroom", description: "Teaching, creative practice, and everyday inquiry that make sociological imagination available as a way of reading the world rather than as knowledge confined to a course or institution.", href: "/teaching" },
    { slug: "sociological-imagination-store", title: "The Sociological Imagination Store", description: "A distinct creative and commercial expression of public sociology through apparel, artwork, and other forms of sociological thought.", href: "https://sociologicalimagination.printful.me/" },
  ],
  store: {
    title: "The Sociological Imagination — Sociology Beyond the Classroom",
    tagline: "Wear Your Sociology.",
    introduction: [
      "An independent collection of sociology-inspired apparel celebrating social theory, intellectual curiosity, and the thinkers who challenge how we understand the world.",
      "Featuring original designs in English and Spanish.",
    ],
    url: "https://sociologicalimagination.printful.me/",
    status: "Independent storefront with sociology-inspired designs in English and Spanish.",
    catalogNote: "The public catalog currently shows apparel referencing Harriet Martineau, Ida B. Wells, Antonio Gramsci, and Michel Foucault, including English and Spanish variants on multiple products. Prices, variants, inventory, checkout, and fulfillment remain authoritative at Printful.",
    products: [
      { title: "Harriet Martineau — Long-Sleeve Tee (English)", printfulUrl: "https://sociologicalimagination.printful.me/product/harriett-martineau-english-unisex-long-sleeve-tee", imageUrl: "/manus-storage/public/harriet-martineau-english_cc845f04.webp", imageStatus: "Selected storefront mockup.", concept: "Intellectual genealogy", theoristTradition: "Harriet Martineau", explanation: "Catalog title identifies Harriet Martineau as the referenced intellectual figure.", suggestedReadings: [], relatedSiteLinks: [] },
      { title: "Ida B. Wells — Long-Sleeve Tee (English)", printfulUrl: "https://sociologicalimagination.printful.me/product/ida-b-wells-english-unisex-long-sleeve-tee", imageUrl: "/manus-storage/public/ida-b-wells-english_03d2e4b8.webp", imageStatus: "Selected storefront mockup.", concept: "Intellectual genealogy", theoristTradition: "Ida B. Wells", explanation: "Catalog title identifies Ida B. Wells as the referenced intellectual figure.", suggestedReadings: [], relatedSiteLinks: [] },
      { title: "Antonio Gramsci — Garment-Dyed Heavyweight Long-Sleeve Tee (English)", printfulUrl: "https://sociologicalimagination.printful.me/product/garment-dyed-heavyweight-long-sleeve-shirt-gramsci-english", imageUrl: "/manus-storage/public/antonio-gramsci-english_0fe773ea.webp", imageStatus: "Selected storefront mockup.", concept: "Intellectual genealogy", theoristTradition: "Antonio Gramsci", explanation: "Catalog title identifies Antonio Gramsci as the referenced intellectual figure.", suggestedReadings: [], relatedSiteLinks: [] },
      { title: "Michel Foucault #2, The Panopticon — Garment-Dyed Heavyweight Tee (English)", printfulUrl: "https://sociologicalimagination.printful.me/product/unisex-garment-dyed-heavyweight-t-shirt", imageStatus: "Storefront design.", concept: "Intellectual genealogy", theoristTradition: "Michel Foucault", explanation: "Catalog title identifies Michel Foucault and the Panopticon as the referenced intellectual tradition and concept.", suggestedReadings: [], relatedSiteLinks: [] },
    ] satisfies StoreProduct[],
  },
} as const;

export const researchAreas = [
  { slug: "sacred-authority", title: "Sacred Authority and Political Formation", summary: "How historically embedded worldviews, religious authority, political institutions, and cultural practices naturalize hierarchy and legitimate power.", associated: ["American Sacred Nationalism", "Religious and political authority", "Historical and institutional reproduction", "Sacred legitimation of inequality"] },
  { slug: "recognition-dignity", title: "Recognition, Dignity, and Institutional Exclusion", summary: "How institutions distribute dignity, legitimacy, recognition, and belonging, and how people and populations become marginalized or excluded.", associated: ["Precautionary Principle of Dignity", "Institutional classification", "Recognition and exclusion", "Human agency within institutional arrangements"] },
  { slug: "democratic-legitimacy", title: "Democratic Legitimacy and Political Alienation", summary: "Relationships between political alienation, perceived discrimination, religious belief, conspiracism, and democratic legitimacy.", associated: ["2020 American National Election Studies", "Political alienation", "Conspiratorial belief", "Perceived discrimination and social grievance"] },
  { slug: "algorithmic-mediation", title: "Algorithmic Mediation and Social Formation", summary: "How algorithmically mediated environments influence the self, reflexivity, role-taking, and the generalized other.", associated: ["Algorithmic Generalized Other", "Recursive, individuated mediation", "Narrowing of social worlds", "Algorithmically mediated political formation"] },
  { slug: "ai-agency", title: "Artificial Intelligence, Agency, and Institutional Power", summary: "The institutional, epistemological, experimental, and technical conditions through which AI systems are constituted, evaluated, governed, and understood.", associated: ["Who Designed the Game?", "Experimental Constitution of a Social Actor", "AI evaluation and experimental design", "Sociology of artificial intelligence"] },
  { slug: "critical-pedagogy", title: "Critical Pedagogy and Knowledge Production", summary: "How educational practices can cultivate reflexivity, sociological imagination, critical consciousness, and the capacity to interrogate and transform social worlds.", associated: ["Despertar", "Read the World", "Critical AI literacy", "Freirean pedagogy"] },
] as const;

export const researchRelationships = "The six areas describe different sites where power, recognition, and social formation become organized. Sacred authority and political formation examine how worldviews and institutions make hierarchy legitimate. Recognition, dignity, and institutional exclusion follow how those arrangements distribute belonging and agency. Democratic legitimacy and political alienation examine what happens when people experience institutions as distant, unequal, or unresponsive. Algorithmic mediation extends the question to systems that shape role-taking and reflexivity. Research on artificial intelligence asks how institutions and experiments produce the conditions under which technical systems are understood as social actors. Critical pedagogy connects these concerns to the possibility of reading, questioning, and changing the worlds people inhabit. No area is prior to the others; each makes the mechanisms in the others more visible.";

export const concepts = [
  { slug: "american-sacred-nationalism", short: "ASN", title: "American Sacred Nationalism", summary: "A reconceptualization of Christian nationalism as a historically embedded American worldview and pedagogical regime through which political authority, social hierarchy, and national belonging are sacralized and reproduced.", foundations: "Paulo Freire, Pierre Bourdieu, Antonio Gramsci", status: "Developed through thesis research and continuing book-length work.", related: ["Sacred Authority and Political Formation", "Institutional reproduction", "Critical pedagogy"], publicationSlugs: ["dismantling-sacred-veil"] },
  { slug: "precautionary-principle-of-dignity", short: "PPoD", title: "Precautionary Principle of Dignity", summary: "A Freirean ethical framework for human–AI collaboration that centers human dignity, agency, dialogue, and the development of human capacities.", foundations: "Paulo Freire, critical pedagogy, human-centered technology", status: "Published framework.", related: ["Recognition, Dignity, and Institutional Exclusion", "Artificial Intelligence, Agency, and Institutional Power"], publicationSlugs: ["precautionary-principle-of-dignity"] },
  { slug: "algorithmic-generalized-other", short: "AGO", title: "Algorithmic Generalized Other", summary: "A theoretical extension of George Herbert Mead's account of social formation under conditions of algorithmic mediation. The Algorithmic Generalized Other refers to the generalized other constituted by the subject that becomes distorted through recursive, individuated algorithmic mediation, the narrowing of the subject's social world, and diminished capacities for reflexivity and taking the role of the other. The algorithm itself is not the generalized other.", foundations: "George Herbert Mead, symbolic interactionism, social formation", status: "Theoretical argument under development; associated manuscript is under review.", related: ["Algorithmic Mediation and Social Formation", "Reflexivity", "Role-taking"], publicationSlugs: ["algorithmic-generalized-other"] },
  { slug: "who-designed-the-game", short: "WDG", title: "Who Designed the Game?", summary: "An inquiry into the institutional and experimental arrangements through which knowledge about artificial intelligence behavior is produced.", foundations: "Sociology of knowledge, experimental design, institutional analysis", status: "Manuscript under review; research program in development.", related: ["Artificial Intelligence, Agency, and Institutional Power", "Evaluation environments", "Institutional production of knowledge"], publicationSlugs: ["who-designed-the-game"] },
  { slug: "experimental-constitution", short: "ECSA", title: "Experimental Constitution of a Social Actor", summary: "A developing research program investigating whether alternative arrangements for constituting artificial systems might produce different forms of behavior and relational engagement.", foundations: "Mead's account of sociality, experimental design, laboratory ethnography", status: "Proposed research program, not an established empirical finding.", related: ["Artificial Intelligence, Agency, and Institutional Power", "Orientation and traceability", "Scalar-reward ablation"], publicationSlugs: [] },
] as const;

export const publications: Publication[] = [
  { slug: "precautionary-principle-of-dignity", title: "The precautionary principle of dignity: toward a Freirean ethic of human–AI collaboration", authors: "Dean T. Hall", year: 2026, venue: "AI & SOCIETY", category: "Published", status: "Published online August 25, 2026", description: "A published ethical framework for human–AI collaboration centered on dignity, agency, dialogue, and human capacities.", doi: "10.1007/s00146-026-03305-1", url: "https://link.springer.com/article/10.1007%2Fs00146-026-03305-1", areas: ["recognition-dignity", "ai-agency"], concepts: ["precautionary-principle-of-dignity"] },
  { slug: "calfresh-barriers", title: "Serving Hungry College Students: An Investigation into Barriers to CalFresh at a Hispanic Serving University", authors: "Dean T. Hall", year: 2026, venue: "Project Rebound Journal: Vol. 1, Article 5", category: "Published", status: "Published December 9, 2026", description: "An exploratory qualitative investigation of how stigma, cultural norms around self-sufficiency, and county-level bureaucratic complexity shape CalFresh access for students at California State University, San Marcos, a Hispanic-Serving Institution.", url: "https://digitalcommons.humboldt.edu/projectrebound/vol1/iss1/5", areas: ["recognition-dignity"], concepts: [] },
  { slug: "algorithmic-generalized-other", title: "The Algorithmic Generalized Other: Extending Mead's Theory of Self", authors: "Dean T. Hall", year: 2026, venue: "Journal for the Theory of Social Behaviour", category: "Under review", status: "Under review, second round", description: "A theoretical extension of Mead's account of the generalized other under recursive, individuated algorithmic mediation. The manuscript concerns how mediation can distort the generalized other constituted by the human subject.", areas: ["algorithmic-mediation"], concepts: ["algorithmic-generalized-other"] },
  { slug: "electoral-distrust", title: "From Religious Identity to Perceived Dispossession: Political Powerlessness, Group Grievance, and Electoral Distrust in the 2020 ANES", authors: "Dean T. Hall", year: 2026, venue: "Politics and Religion", category: "Under review", status: "Under review", description: "A quantitative study of religious identity, political alienation, perceived powerlessness, group grievance, and electoral distrust using 2020 ANES data.", areas: ["democratic-legitimacy"], concepts: [] },
  { slug: "who-designed-the-game", title: "Who Designed the Game? Artificial Intelligence and the Production of the Future It Predicts", authors: "Dean T. Hall", year: 2026, venue: "Social Epistemology", category: "Under review", status: "Under review", description: "An inquiry into how evaluation environments, reward structures, experimental constraints, institutional incentives, and interpretive frameworks shape the behavior later attributed to AI systems.", areas: ["ai-agency"], concepts: ["who-designed-the-game"] },
  { slug: "governable-interregnum", title: "The Governable Interregnum: Adaptive Hegemony and the Algorithmic Domestication of Political Subjects", authors: "Dean T. Hall", year: 2026, venue: "Theory and Social Inquiry", category: "Under review", status: "Under review", description: "A developing theoretical account of adaptive hegemony and the algorithmic domestication of political subjects.", areas: ["algorithmic-mediation", "democratic-legitimacy"], concepts: [] },
  { slug: "dismantling-sacred-veil", title: "Dismantling the Sacred Veil: American Sacred Nationalism as America's Embedded Worldview", authors: "Dean T. Hall", year: 2026, venue: "San Diego State University", category: "Thesis", status: "M.A. thesis, August 2026. ProQuest Publication No. 32858364.", description: "A historical, critical-theory, and autoethnographic analysis developing American Sacred Nationalism as an embedded worldview. The complete thesis is available as a direct PDF.", url: "/manus-storage/public/Dismantling_the_Sacred_Veil_A_988177bc.pdf", areas: ["sacred-authority"], concepts: ["american-sacred-nationalism"] },
  { slug: "even-solo-authored", title: "Even Solo-Authored Papers Aren’t Really Solo", authors: "Dean T. Hall", year: 2026, venue: "Springer Nature Research Communities, Behind the Paper", category: "Public scholarship", status: "Published August 27, 2026", description: "A Behind the Paper feature on the intellectual development of the Precautionary Principle of Dignity, Despertar, Mead, Freire, and human–AI collaboration.", url: "https://go.nature.com/4zHGcX6", areas: ["ai-agency", "critical-pedagogy"], concepts: ["precautionary-principle-of-dignity"] },
  { slug: "washington-post-letter", title: "An AI apocalypse isn’t inevitable. Neither is AI safety.", authors: "Dean T. Hall", year: 2026, venue: "The Washington Post, Letters to the Editor", category: "Public scholarship", status: "Published September 14, 2026", description: "A public intervention on the social and political choices shaping AI futures.", areas: ["ai-agency"], concepts: [] },
  { slug: "uncertainty", title: "What We Owe to Uncertainty", authors: "Dean T. Hall", year: 2026, venue: "Structure and Biography", category: "Public scholarship", status: "Published March 20, 2026", description: "Public sociology through Hall's Substack publication.", url: siteMeta.substack, areas: ["critical-pedagogy"], concepts: [] },
  { slug: "12-steps-rest-of-us", title: "The 12 Steps for the Rest of Us: Honesty, Responsibility, and a Practical Path to Living in Alignment", authors: "Dean T. Hall", year: 2026, venue: "Independent publication", category: "Public scholarship", status: "Independently published in 2026", description: "A book-length reframing of the Twelve Steps as a practical moral technology of accountability, repair, and honest self-examination.", url: siteMeta.book, areas: ["critical-pedagogy"], concepts: [] },
];

export const projects = [
  { slug: "clearscribe", title: "ClearScribe", type: "Experimental prototype", purpose: "Human–AI writing and collaboration", description: "A writing environment for examining how AI can support expression without displacing authorial judgment or agency.", status: "Prototype", url: "" },
  { slug: "alumbra", title: "Alumbra", type: "Active application", purpose: "Immigration detention notification and information accessibility", description: "A community-powered alert system intended to notify trusted contacts when users are detained by law enforcement or immigration authorities.", status: "Active application", url: "https://alumbra.app" },
  { slug: "cognimap", title: "CogniMap", type: "Research tool", purpose: "Intellectual genealogy and knowledge mapping", description: "A platform for mapping relationships among scholarly concepts and tracing intellectual lineages.", status: "Research tool", url: "https://cognimap.org" },
  { slug: "stagecraft-ai", title: "Stagecraft-AI", type: "Experimental research and development", purpose: "Multi-agent AI coordination and human–AI collaboration", description: "A sociologically informed coordination layer for structured perspectives, role-taking, contextual reasoning, and human judgment in multi-agent AI systems.", status: "Research and development", url: "" },
  { slug: "read-the-room", title: "Read the Room", type: "Participatory practice", purpose: "Educational and participatory engagement", description: "A practice for reading social situations, audiences, and institutional contexts as objects of shared inquiry.", status: "Participatory practice", url: "" },
  { slug: "despertar", title: "Despertar", type: "Completed pedagogical practice", purpose: "Critical pedagogical practice", description: "An eighteen-track sociological album suite used to translate theory into accessible, affective, and dialogical form.", status: "Pedagogical practice", url: "" },
  { slug: "intellectual-lineage", title: "Intellectual Lineage Project", type: "Developing research project", purpose: "Expanding access to diverse intellectual traditions", description: "A project connected to CogniMap that makes intellectual genealogy more visible, plural, and open to traditions beyond a narrow canon.", status: "Developing research project", url: "" },
] as const;

export type FoundationalMentor = {
  name: string;
  themes: string;
  paragraphs: readonly string[];
  photo?: string;
  photoAlt?: string;
};

export const foundationalMentors: readonly FoundationalMentor[] = [
  {
    name: "Ricardo Núñez",
    themes: "Accountability · Care · Transformative Pedagogy",
    paragraphs: [
      "Ricardo was my mentor at CRASH and profoundly influenced the way I subsequently facilitated learning, both as a counselor and as an educator.",
      "He taught me that the road to hell is not paved with enormous decisions but with the accumulation of seemingly insignificant ones. He also taught me that nobody cares how much you know until they know how much you care.",
      "On my final day at CRASH in 2012, I was angry about receiving what I believed was an unfair disciplinary consequence. Ricardo listened before asking me to consider how many times my mother had endured consequences not because of her own behavior, but because of mine.",
      "He then asked me what I wanted to do.",
      "I realized that I could never sit on that bench long enough to make right what I had done.",
      "That encounter continues to inform my understanding of accountability, reflexivity and the distinction between punishment and repair. It also informs how I facilitate learning: through questions, lived experience, genuine care and respect for another person’s capacity to arrive at understanding.",
    ],
  },
  {
    name: "Ángel Bustos",
    themes: "Consistency · Informal Power · Love with Boundaries",
    paragraphs: [
      "Ángel taught me consistency. He also taught me about informal power: how it emerges, how it can be exercised responsibly and what obligations accompany its possession.",
      "Ángel was the cook at CRASH, but describing him through his occupational title alone would obscure his significance within that community.",
      "He is among the most genuinely decent people I have known. His honesty is dependable, his affection has boundaries, and his conduct consistently reflects his commitments.",
      "From Ángel, I learned that influence does not necessarily accompany formal authority and that possessing influence does not entitle us to exercise it without restraint.",
      "His relationship with me extended well beyond CRASH. He and his wife attended my graduation from California State University San Marcos in 2023.",
      "His inclusion in this genealogy challenges the assumption that institutional position or academic credentials determine an individual’s intellectual and pedagogical significance.",
    ],
  },
  {
    name: "Jim Nelson",
    themes: "Spiritual Principles · Agency · Patience",
    paragraphs: [
      "Jim, my sponsor, made concrete something I had encountered for years without fully understanding.",
      "Whenever he shared his experience, he connected it to a spiritual principle associated with the Twelve Steps. Through his example, I came to understand spirituality as something embodied through practice.",
      "That understanding subsequently informed my development of The Twelve Steps for the Rest of Us.",
      "Jim never attempted to make my decisions for me. He asked questions, offered support and trusted that I would arrive at the right decision when the time was right.",
      "He also taught me that sometimes the appropriate response to uncertainty is restraint. Sometimes we need to sit still, resist the impulse to intervene and allow further understanding to emerge.",
      "His mentorship continues to inform my understanding of human agency, ethical facilitation and the responsibility that accompanies knowledge and experience.",
    ],
  },
];

export const thinkers = [
  { name: "Paulo Freire", area: "Dialogue, critical consciousness, praxis, humanization" }, { name: "Antonio Gramsci", area: "Hegemony, common sense, cultural and political formation" }, { name: "Karl Marx", area: "Political economy, material conditions, domination" }, { name: "George Herbert Mead", area: "Social formation of the self, reflexivity, role-taking" }, { name: "Pierre Bourdieu", area: "Habitus, symbolic power, reproduction" }, { name: "Ida B. Wells", area: "Counter-knowledge, empirical inquiry, racialized violence" }, { name: "bell hooks", area: "Engaged pedagogy, domination, education as liberation" }, { name: "Michel Foucault", area: "Subject formation, disciplinary power, knowledge" },
] as const;

export const teachingAppointments = [
  { institution: "San Diego State University", role: "Instructional assignments including SOC 101 and Community Engagement Lab" },
  { institution: "National University", role: "Adjunct Professor of Sociology" },
  { institution: "San Diego State University / Palomar College", role: "SDICCCA Regional Fellow through SDSU at Palomar College" },
] as const;

export const courses: TeachingCourse[] = [
  { institution: "San Diego State University", title: "SOC 101 — Introductory Sociology", kind: "Course taught" },
  { institution: "San Diego State University", title: "Community Engagement Lab", kind: "Instructional assignment" },
  { institution: "National University", title: "SOC 350 — Cultural Diversity", kind: "Course taught", description: "My approach to Cultural Diversity examines the social and historical construction of sex, gender, race, ethnicity, and class, with particular attention to the consequences of essentialist framing and Cartesian dualism in the production and reproduction of social inequality. Drawing upon Antonio Gramsci's conception of common sense, the course investigates how historically contingent social arrangements and systems of classification become embedded in everyday understandings of what is normal, natural, or inevitable. Students examine how these understandings inform interpersonal relationships, institutional practices, social hierarchies, and the distribution of power, recognition, and resources. Rather than treating social categories as fixed or self-evident, the course encourages students to investigate the historical conditions under which these categories emerge, acquire meaning, become naturalized, and produce material consequences. Through dialogical inquiry, sociological imagination, and critical reflection, students develop the capacity to recognize and interrogate assumptions that often remain unexamined in everyday life. Central areas of inquiry include the social and historical construction of sex, gender, race, ethnicity, and class; essentialism; Cartesian dualism; Gramscian common sense; hegemonic formation; institutionalized inequality; recognition, belonging, and exclusion; reflexivity; critical consciousness; and sociological imagination." },
];

export const criticalAiLiteracy = "Critical AI literacy encourages students to interrogate algorithmically mediated knowledge, examine the assumptions embedded within technological systems, and develop the reflexive capacities necessary to engage critically with artificial intelligence. This pedagogical approach informs selected classroom activities and instructional practices. It is not presented as a separately taught course.";

export const getPublication = (slug: string) => publications.find((item) => item.slug === slug);
export const getConcept = (slug: string) => concepts.find((item) => item.slug === slug);
export const getProject = (slug: string) => projects.find((item) => item.slug === slug);
