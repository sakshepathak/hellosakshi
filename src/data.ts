/* ============================================================
   All editable content lives here. Swap "#" links for real ones.
   ============================================================ */

export const NAV = [
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "timeline", label: "timeline" },
  { id: "life", label: "life" },
  { id: "toolbox", label: "toolbox" },
  { id: "writing", label: "writing" },
  { id: "contact", label: "contact" },
];

export const LINKS = {
  email: "sakshipathak237@gmail.com",
  phone: "8824377227", // dialed as +91 below; change if not India
  github: "https://github.com/sakshepathak",
  linkedin: "https://www.linkedin.com/in/sakshi-pathak-681077260/",
  blog: "https://medium.com/@sakshepathak",
  resume: "resume.pdf", // lives in /public
};

export interface Project {
  title: string;
  kind: string;
  short: string;
  long: string;
  tags: string[];
  challenge: string;
  learned: string;
  next: string;
  links: { label: string; href: string }[];
}

export const PROJECTS: Project[] = [
  {
    title: "Matcha",
    kind: "agentic AI · fintech",
    short:
      "A multi-agent system that reconciles messy bank statements against invoices and bills. The tedious accounting grind, automated. Built entirely by me, end to end.",
    long:
      "Matcha takes a bank statement and a pile of invoices and bills, and works out what matches what, even when the vendor names are misspelled, the dates are off, a payment got split across two transactions, or someone overpaid. It learns each vendor's quirks over time (name aliases, their usual late-payment window) so it gets sharper the more you use it. I designed and built the whole thing solo: the agents, the matching engine, the API, and the UI.",
    tags: ["Python", "FastAPI", "LLM Agents", "Qdrant", "SQL", "React"],
    challenge:
      "Real-world reconciliation is gloriously messy: split payments, vendor typos, prepayments, recurring bills. Rigid rules snap, and a pure-LLM approach is slow, pricey, and unreliable.",
    learned:
      "Skip the LLM when the data already gives you the answer. Match deterministically first and only escalate the genuinely ambiguous cases to reasoning. Cheaper, faster, and easier to trust.",
    next: "Deeper self-learning, multi-currency support, and tighter hooks into accounting tools.",
    links: [
      { label: "GitHub", href: "https://github.com/sakshepathak/bank-reconcillation-agent" },
    ],
  },
  {
    title: "Spreadsheet Enricher Agent",
    kind: "AI · automation",
    short:
      "An AI agent that does the boring spreadsheet research so humans don't have to. You ask it a question per row, it goes and finds the answer.",
    long:
      "People were drowning in manual data entry: copy, paste, google, repeat. I built a workflow that takes a custom query, searches the web, verifies what it finds, and writes it straight back into the sheet in real time. It quietly removed 75+ hours of grunt work a month.",
    tags: ["Python", "OpenAI API", "SerpAPI", "Google Sheets API", "JSON"],
    challenge:
      "Web answers are noisy and sometimes confidently wrong. Trusting one source = garbage in the sheet.",
    learned:
      "A verification step beats a smarter prompt. Make the agent doubt itself before it writes.",
    next: "Confidence scores per cell + a 'why' trail so a human can audit any answer.",
    links: [
      { label: "GitHub", href: "https://github.com/sakshepathak/csv-enricher" },
    ],
  },
  {
    title: "URL Shortener",
    kind: "backend · systems",
    short:
      "A small, fast link shortener with clean redirects, secure link management, and none of the bloat.",
    long:
      "I wanted to actually understand the boring-but-essential backend stuff: routing, persistence, redirects at speed. So I built one. It handled 1,000+ requests and cut link size by ~85%. A small project, but I came out of it actually getting how the plumbing fits together.",
    tags: ["Node.js", "Express", "MongoDB", "REST APIs", "Git"],
    challenge:
      "Keeping redirects fast while keeping links unique and collision-free.",
    learned:
      "The 'simple' CRUD app teaches you the most about indexes, validation, and edge cases.",
    next: "Click analytics + rate limiting + custom aliases.",
    links: [{ label: "GitHub", href: "https://github.com/sakshepathak/UrlShortner" }],
  },
  {
    title: "Blood Cell Classification Model",
    kind: "ML · healthcare",
    short:
      "A model that looks at microscope images and flags abnormalities that can point to leukemia.",
    long:
      "This one mattered to me. Healthcare is one of those fields I keep circling back to. I trained an EfficientNet model across 17,000+ microscopic images and hit 93% validation accuracy detecting leukemia indicators. Not a diagnosis, just a second pair of eyes to help a clinical decision along.",
    tags: ["Python", "TensorFlow", "Keras", "EfficientNet", "OpenCV", "NumPy"],
    challenge:
      "Medical image datasets are imbalanced and messy, so accuracy alone lies to you.",
    learned:
      "In healthcare a false negative isn't just a number. Recall and humility matter more than a leaderboard score.",
    next: "Explainability (heatmaps over the cells) so a human can see where the model is looking.",
    links: [{ label: "GitHub", href: "https://github.com/sakshepathak/Blood-cell-Classification-and-cancer-detection" }],
  },
];

export interface TimelineItem {
  when: string;
  title: string;
  where?: string;
  body?: string;
  bullets?: string[];
}

export const TIMELINE: TimelineItem[] = [
  {
    when: "now",
    title: "Full-stack Intern — Peakeaze",
    where: "Bengaluru, IN",
    body:
      "Full-stack work across the product: shipping features on both the front-end and back-end, collaborating with the team, and learning how a real product actually holds together under real users and real bugs.",
  },
  {
    when: "2022 — 2026",
    title: "B.Tech, Computer Science — KIIT",
    where: "Bhubaneswar, IN · CGPA 8.03/10",
    body:
      "Four years of CS fundamentals, plus a lot of self-directed rabbit-holing into ML, agents, and systems that the syllabus never asked me to.",
  },
  {
    when: "along the way",
    title: "Things I'm a little proud of",
    bullets: [
      "Ran community events for 3,000+ people as a Microsoft Learn Student Ambassador.",
      "Wrote technical pieces on Medium with 700+ engagement.",
      "Built a research-backed solar fuel solution for HPCL, top 50 teams nationwide.",
      "Argued in 6+ competitive debates (great for thinking on your feet).",
    ],
  },
];

export const LIFE = [
  { emoji: "📚", title: "reading, always", body: "Books, papers, articles, the occasional questionable internet deep-dive. If there's something I don't know, I'm reading my way into it." },
  { emoji: "🏋️", title: "training the body too", body: "Exercise and staying healthy keep the brain sharp. Hard to think well if you feel like garbage." },
  { emoji: "🧠", title: "learning across everything", body: "Tech, biology, healthcare, psychology, business, ecommerce, anything that sparks the itch. I genuinely enjoy learning, not just finishing tasks." },
  { emoji: "🗣️", title: "people & stories", body: "I love a real conversation. Meeting new people, hearing their stories, stealing new perspectives. Networking that isn't fake." },
];

export const TOOLBOX = [
  { group: "languages", items: ["Java", "Python", "C++", "SQL", "JavaScript", "HTML/CSS"] },
  { group: "backend", items: ["Node.js", "Express.js", "REST APIs", "Microservices"] },
  { group: "ai / ml", items: ["TensorFlow", "Scikit-learn", "Pandas", "NumPy", "LLM apps", "Agentic AI"] },
  { group: "data & tools", items: ["MongoDB", "Excel (VBA)", "Tableau", "Git", "Agile"] },
];

export const WRITING = [
  {
    tag: "math · nature",
    title: "Is God a Mathematician? Fractal Geometry of Nature",
    blurb: "On fractals, self-similarity, and whether the patterns hiding in nature are maths or something stranger.",
    href: "https://medium.com/msackiit/is-god-a-mathematician-fractal-geometry-of-nature-b6db2d976373",
  },
  {
    tag: "computer vision",
    title: "Can Machines See? Understanding Computer Vision",
    blurb: "How machines learn to 'see': the intuition behind computer vision, minus the jargon.",
    href: "https://medium.com/msackiit/can-machines-see-understanding-computer-vision-eda9940281ca",
  },
  {
    tag: "personal",
    title: "I tugged my hair up and tied a knot at 3 in the morning",
    blurb: "A raw, 3am one. Not about tech at all, just me, thinking out loud in the dark.",
    href: "https://medium.com/@sakshepathak/i-tugged-my-hair-up-and-tied-a-knot-at-3-in-the-morning-i-was-in-my-bathroom-d39145ae1f4c",
  },
];

export const MARQUEE = [
  "curious human", "backend brain", "AI agents", "compulsive reader",
  "problem solver", "perpetual learner", "idea connector",
];
