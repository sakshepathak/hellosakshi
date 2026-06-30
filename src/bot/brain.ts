/* ============================================================
   Sakshi's AI bot — frontend-only, 100% canned, 100% true.
   keyword -> reply pool. first matching node wins.
   Add/edit nodes freely.
   ============================================================ */

interface Node {
  keys: string[];
  replies: string[];
}

export const BRAIN: Node[] = [
  {
    keys: ["how are you", "how r u", "how are u", "you doing", "hows it going", "how's it going", "wyd", "sup", "whats up", "what's up"],
    replies: [
      "o god i hate texting 😬 just reach out to me directly, i promise i'm nicer in person. but i'm good — reading too much, sleeping too little, the usual.",
      "i'm great actually! deep in a rabbit hole about something i don't need to know. you?",
      "o god texting. i'm fine i promise, just call me and i'll tell you properly 🙏",
    ],
  },
  {
    keys: ["text", "texting", "call", "phone", "message"],
    replies: [
      "you've found my villain origin story: i HATE texting. it's 100% true. call me, voice notes, smoke signals, anything but this.",
      "real talk i will reply to this in 3-5 business days. call me and i'm instant ☎️",
    ],
  },
  {
    keys: ["who are you", "about you", "tell me about", "introduce", "yourself", "who is sakshi", "who's sakshi"],
    replies: [
      "i'm sakshi — CS student, backend + AI agents person, compulsive reader. i want to know everything about everything, which is exhausting but fun.",
      "short version: curious human who builds things. long version: scroll up, i wrote a whole 'about me' section so i wouldn't have to type it here.",
    ],
  },
  {
    keys: ["project", "built", "build", "work on", "made", "matcha"],
    replies: [
      "my baby is Matcha — a multi-agent system i built solo that reconciles messy bank statements against invoices and bills. it even learns each vendor's quirks over time. also did a spreadsheet agent that killed 75+ hours of data entry a month, and a blood-cell model at 93% accuracy. all up in the projects section ↑",
      "Matcha's the one i'm proudest of — bank reconciliation, fully agentic, built end to end by me. then there's an AI spreadsheet agent, a url shortener, and an ML model for blood cells. go scroll, they're clickable.",
    ],
  },
  {
    keys: ["ai", "agent", "agentic", "llm", "machine learning", " ml"],
    replies: [
      "AI agents are my current obsession. the thing nobody tells you: making the agent doubt itself beats writing a 'smarter' prompt. verification > cleverness, every time.",
      "agentic workflows are where my brain lives right now. building stuff that can actually reason through a task instead of just autocompleting is unreasonably satisfying.",
    ],
  },
  {
    keys: ["hire", "job", "recruit", "work with", "opportunity", "looking for", "available", "internship"],
    replies: [
      "ooh hi recruiter 👀 yes, i love interesting problems. easiest way to reach me: sakshipathak237@gmail.com. and pleeease email, don't text.",
      "if it's meaningful and lets me learn, i'm interested. grab my resume in the contact section, or just email me — i actually check that.",
    ],
  },
  {
    keys: ["read", "book", "reading", "hobby", "hobbies", "free time", "fun"],
    replies: [
      "reading is basically my whole personality. books, papers, weird 2am articles. give me a topic i don't know and i'll disappear into it.",
      "outside code: reading, gym, and cornering people for good conversations. i collect perspectives like other people collect playlists.",
    ],
  },
  {
    keys: ["skill", "stack", "tech", "language", "code in", "know"],
    replies: [
      "java, python, c++, sql, js. backend with node/express, ML with tensorflow & friends. full toolbox is up in the 'toolbox' section ↑",
      "backend + AI is my lane. python and java mostly. there's a whole toolbox section if you want the receipts.",
    ],
  },
  {
    keys: ["resume", "cv", "download"],
    replies: [
      "resume's right there in the contact section — hit 'grab my resume' to download the pdf. or email her: sakshipathak237@gmail.com.",
    ],
  },
  {
    keys: ["peakeaze", "intern", "experience", "currently", "company"],
    replies: [
      "right now i'm a full-stack intern at Peakeaze — full-stack feature work, front-end and back-end, shipping to real users. great place to learn how a real product actually holds together.",
    ],
  },
  {
    keys: ["hello", "hi ", "hey", "yo ", "hii", "heyy", "namaste"],
    replies: [
      "hey hey 👋 ask me anything — projects, what i'm into, why i refuse to text like a normal person.",
      "hi! you can ask about my work, my chaos hobbies, or just vibe. (but if this gets long i'm making you call me.)",
    ],
  },
  {
    keys: ["love", "marry", "date", "single", "cute", "rizz"],
    replies: [
      "absolutely not answering that over TEXT of all things 😭 next question.",
      "haha nice try. i'm married to my reading list rn.",
    ],
  },
  {
    keys: ["why", "motivat", "drive", "goal", "purpose"],
    replies: [
      "what drives me: making things that actually help someone, and getting better every single day. impact + learning, that's the whole engine.",
      "i want to build useful things and never stop learning. recognition is nice but the real high is finally understanding something hard.",
    ],
  },
  {
    keys: ["bye", "see you", "goodbye", "later", "cya"],
    replies: [
      "byee! and remember — call, don't text 🤙",
      "okay go touch grass (or a book). see ya!",
    ],
  },
  {
    keys: ["thank", "thanks", "ty ", "appreciate"],
    replies: [
      "anytime! now go email the real sakshi, she's nicer than me.",
      "np 🫶 tell sakshi her bot is doing great, she doesn't believe me.",
    ],
  },
];

export const FALLBACKS = [
  "ooh that one's above my little canned-bot pay grade 😅 honestly, just reach out to sakshi directly — sakshipathak237@gmail.com — she'll give you a real answer.",
  "hmm i don't have a line for that. better to reach out personally: sakshipathak237@gmail.com 💌",
  "no clue on that one, sorry! drop sakshi a note directly at sakshipathak237@gmail.com and she'll sort you out.",
];

// the very first thing the bot shows — it nudges the visitor to greet first
export const INVITE = "go on, say hi first 👋";

// played only AFTER the visitor says hi/hey
export const GREETING = [
  "o god i hate texting 😬 if you actually need me, just reach out directly — sakshipathak237@gmail.com.",
  "but okay, i'm sakshi's bot 🤖 here's what you can ask me ↓",
];

export const QUICK_REPLIES = [
  "tell me about your projects",
  "what are your hobbies?",
  "how do i reach you?",
];

// words that count as a greeting
const GREETING_KEYS = ["hi", "hii", "hey", "heyy", "hello", "yo", "hola", "namaste", "sup", "wassup", "howdy"];

export function isGreeting(input: string): boolean {
  const t = input.toLowerCase().trim();
  return GREETING_KEYS.some((k) => t === k || t.startsWith(k + " ") || t.startsWith(k + "!"));
}

// deterministic rotation so we don't need Math.random
let i = 0;
const pick = (arr: string[]) => arr[i++ % arr.length];

export function reply(input: string): string {
  const text = ` ${input.toLowerCase()} `;
  for (const node of BRAIN) {
    if (node.keys.some((k) => text.includes(k))) return pick(node.replies);
  }
  return pick(FALLBACKS);
}
