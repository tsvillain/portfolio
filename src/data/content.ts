export const personalInfo = {
  name: "Tekeshwar Singh",
  role: "Senior Software Engineer",
  headshot: "/headshot-2026.webp",
  tagline: "production AI systems & agent tooling, UTC+5:30",
  location: "India",
  timezone: "IST (UTC+5:30)",
  email: "tekeshwarsingh2000@gmail.com",
  social: {
    github: "https://github.com/tsvillain",
    linkedin: "https://www.linkedin.com/in/tsvillain/",
    twitter: "https://x.com/tsvillain",
    medium: "https://tsvillain.medium.com/",
    newsletter: "https://www.firsttoken.dev/",
  },
};

export const experiences = [
  {
    company: "xFarm Technologies",
    role: "Senior Software Engineer",
    period: "2026 – now",
    url: "https://www.xfarm.ag/en",
    description:
      "Connect & Machinery tribe on a farm management platform serving 600,000+ farms. Getting telemetry off tractors and in-cab devices reliably and turning it into something useful in the field.",
    achievements: [
      "Own the Connect module and GNSS dongle / in-cab device integrations for OEM partners including CNH and SDF, from diagnosis to tested fix.",
      "Cut machinery report payload sizes for high-frequency telemetry; evaluating long-term payload formats for scale.",
      "Work on the automatch pipeline that links machine activity to field operations.",
    ],
  },
  {
    company: "Breakthrough",
    role: "Senior Software Engineer",
    period: "2023 – 2026",
    url: "https://breakthroughapps.io/",
    description:
      "Owned the backend platform behind a white-label wellness app: 130+ partner creators, 60+ web paywall deployments across Firebase, AWS, and GCP.",
    achievements: [
      "AI semantic search: Firestore-triggered indexing, BigQuery dedup, Gemini-reranked vector search serving the apps in real time.",
      "Multi-tenant Stripe billing backend on AWS ECS with webhooks offloaded to Lambda via SQS FIFO; subscriptions, lifetime purchases, and gifting across Connected Accounts.",
      "AI Smart Search on EC2: ElevenLabs transcription, Vertex AI embeddings, per-partner system instructions from a multi-step Gemini pipeline.",
      "Next.js Stripe web paywall serving 60+ partner brands from one codebase (Stripe Elements, Apple Pay, Google Pay, RevenueCat).",
      "Internal tooling (Firebase automation CLI, bulk media uploader) that turned hours of partner onboarding into single commands.",
    ],
  },
  {
    company: "PixelApps",
    role: "Flutter Developer → Platform Engineer",
    period: "2021 – 2023",
    url: "https://pixelapps.io/",
    description:
      "Led mobile development and set engineering standards across frontend and backend.",
    achievements: [
      "Built the MVP and core API for WellTested.ai, the product that pivoted the company to a product business.",
      "Co-designed Clean Architecture standards (Flutter + Riverpod) that cut production bug reports by 60%.",
    ],
  },
  {
    company: "Pingolearn",
    role: "Expert Flutter Developer (contract)",
    period: "2022",
    url: "https://www.lingopanda.app/",
    description:
      "AI language-learning app with 700,000+ users. Shipped the in-app subscription module (RevenueCat) and built the grammar detection engine on OpenAI's LLM for real-time speech feedback.",
    achievements: [],
  },
];

export const projects = [
  {
    title: "pglens",
    description:
      "Read-only Postgres access for coding agents over MCP, with writes you approve. Plus a local, no-code PostgreSQL workstation: filters, inline edits, schema diff, EXPLAIN viewer, index assistant.",
    link: "https://www.pglens.org/",
  },
  {
    title: "groundwork",
    description:
      "An Agent Skill that interviews you and writes the planning docs every AI coding agent follows, then keeps them current. Works with Claude Code, Codex, and Cursor.",
    link: "https://gw.tsvillain.com/",
  },
  {
    title: "Watch It Break",
    description:
      "A free system design simulator: build a design, run traffic into an incident, fix what failed, and explain why. 28 levels, in the browser.",
    link: "https://watchitbreak.vercel.app/",
  },
  {
    title: "Dryplate",
    description:
      "Free image tools that never upload your files: HEIC to JPG, compress, resize, strip metadata, all in the browser.",
    link: "https://dryplate.dev/",
  },
  {
    title: "HostCall",
    description:
      "Private video calls for up to 4 people, hosted from your own computer. A small Go server handles setup, then browsers connect directly over WebRTC. No accounts, no media server.",
    link: "https://hostcall.tsvillain.com/",
  },
  {
    title: "NerdStats",
    description:
      "macOS menu bar system monitor: CPU, GPU, RAM, disk, network, battery, and temperatures in real time.",
    link: "https://github.com/tsvillain/nerdstats",
  },
  {
    title: "Wallbay",
    description:
      "Flutter wallpaper app with 110+ stars on GitHub and a Play Store release.",
    link: "https://github.com/tsvillain/Wallbay",
  },
];

export const education =
  "B.E. Computer Science, Parul University, 2019 – 2022";

export const testimonials = [
  {
    text: "One of the smartest engineers I have worked with, an executor who gets things done and can be trusted when the stakes are high.",
    author: "Samyak Jain",
    role: "Founder & CEO, PixelApps",
  },
  {
    text: "An incredibly talented Flutter developer with a deep understanding of the technology, professional, and always willing to go the extra mile.",
    author: "Mohit Menghani",
    role: "Co-Founder, Lingopanda (formerly PingoLearn)",
  },
];

export const games = [
  { title: "Alan Wake 2", image: "/games/alan-wake-2.jpg" },
  { title: "Far Cry Series", image: "/games/far-cry.jpg" },
  { title: "GTA V", image: "/games/gta-5.jpg" },
  { title: "Forza Horizon 5", image: "/games/forza-horizon-5.jpg" },
  { title: "The Last of Us Series", image: "/games/the-last-of-us.jpg" },
  { title: "Red Dead Redemption 2", image: "/games/red-dead-redemption-2.jpg" },
  { title: "Cyberpunk 2077", image: "/games/cyberpunk-2077.jpg" },
  { title: "Valorant", image: "/games/valorant.jpg" },
  { title: "PUBG: Battlegrounds", image: "/games/pubg.jpg" },
  { title: "Rocket League", image: "/games/rocket-league.jpg" },
  { title: "Fortnite", image: "/games/fortnite.jpg" },
  { title: "Counter-Strike 2", image: "/games/counter-strike-2.jpg" },
];

// codenames follow old Android: sweets, in alphabetical order
export const changelog = [
  {
    version: "5.0",
    codename: "Ladoo",
    when: "2026, current",
    summary:
      "Runs on tractors. I get data off farm machinery at xFarm, over GPS and Bluetooth.",
    changes: [
      ["Added", "Satellites. I was not expecting my Monday to start with satellites."],
      ["Added", "A new YouTube channel, where I test AI repos and say if they\u2019re worth using."],
      ["Missing", "Italian and Portuguese language packs, which my team would appreciate."],
    ],
  },
  {
    version: "4.0",
    codename: "Kulfi",
    when: "2023 to 2026",
    summary:
      "Hired by a US startup to write Flutter. Every problem turned out to live one layer lower, so I kept going down.",
    changes: [
      ["Added", "Payments, a media pipeline and AI search."],
      ["Fixed", "The audio streaming bill, down more than 90%. I never touched the audio player."],
      ["Removed", "Manual revenue reports. They asked me to automate them. I made them unnecessary."],
    ],
  },
  {
    version: "3.0",
    codename: "Jalebi",
    when: "2021 to 2023",
    summary: "Flutter years. First jobs, first users, first production bugs.",
    changes: [
      ["Added", "A grammar checker for a language app, built on OpenAI\u2019s models."],
      ["Fixed", "60% of our production bug reports, by agreeing on one way to structure an app."],
    ],
  },
  {
    version: "2.0",
    codename: "Gulab Jamun",
    when: "2019 to 2022",
    summary: "A computer science degree.",
    changes: [["Known issue", "Overlaps with 3.0. I started working before I finished."]],
  },
  {
    version: "1.0",
    codename: "Barfi",
    when: "Until 2018",
    summary:
      "I ran a YouTube channel about custom OSes for phones, and tech in general. More than 10,000 people subscribed.",
    changes: [["Removed", "The channel. I closed it in 2018."]],
  },
];

type App = {
  id: string; // also the #anchor and the .tint-* class in home.css
  name: string;
  icon?: string;
  mark?: string; // initials, shown when there is no icon
  shot: string;
  href: string;
  what: string;
  permission: string;
};

export const apps: App[] = [
  {
    id: "pglens",
    name: "pglens",
    icon: "/apps/pglens-icon.webp",
    shot: "/apps/pglens.webp",
    href: "https://www.pglens.org/",
    what: "A Postgres viewer, because I got tired of pgAdmin. Coding agents can use it too.",
    permission: "Read everything. Change nothing until you click approve.",
  },
  {
    id: "transform",
    name: "Transform",
    icon: "/apps/transform-icon.svg",
    shot: "/apps/transform.webp",
    href: "https://transformgym.app/",
    what: "Remembers what you lifted last week and plans the next one.",
    permission: "Judge your sets every Sunday.",
  },
  {
    id: "groundwork",
    name: "groundwork",
    mark: "gw", // no icon of its own yet
    shot: "/apps/groundwork.webp",
    href: "https://gw.tsvillain.com/",
    what: "Makes a coding agent plan before it codes, so no session starts with \u201cwhere was I?\u201d",
    permission: "Ask you questions. Reject \u201cclean and modern\u201d as an answer.",
  },
  {
    id: "watchitbreak",
    name: "Watch It Break",
    icon: "/apps/watchitbreak.svg",
    shot: "/apps/watchitbreak.webp",
    href: "https://watchitbreak.vercel.app/",
    what: "A system design simulator. You build it, traffic breaks it, you fix it.",
    permission: "Take down your server at minute three. No sign-up needed.",
  },
  {
    id: "dryplate",
    name: "Dryplate",
    icon: "/apps/dryplate.svg",
    shot: "/apps/dryplate.webp",
    href: "https://dryplate.dev/",
    what: "Free image tools that run in your browser.",
    permission: "None. Your files never leave your device.",
  },
  {
    id: "hostcall",
    name: "HostCall",
    icon: "/apps/hostcall.svg",
    shot: "/apps/hostcall.webp",
    href: "https://hostcall.tsvillain.com/",
    what: "Video calls for up to 4 people, hosted from your own computer. Guests just open a link.",
    permission: "Camera and microphone. The link dies when the meeting does.",
  },
];

// smaller things, listed under the app panels
export const alsoShipped = [
  {
    name: "NerdStats",
    href: "https://github.com/tsvillain/nerdstats",
    icon: "/apps/nerdstats.svg",
    what: "A macOS menu bar system monitor.",
  },
  {
    name: "Wallbay",
    href: "https://github.com/tsvillain/Wallbay",
    icon: "/apps/wallbay-icon.webp",
    what: "A Flutter wallpaper app, on the Play Store.",
  },
];

// every figure here is already stated on /resume or in the changelog
export const stats = [
  { value: "600,000+", label: "farms on the platform I work on" },
  { value: "130+", label: "creators on the backend I owned" },
  { value: "90%", label: "cut from an audio streaming bill" },
];

export const issues = [
  {
    title: "Built a gaming PC in 2022 instead of buying a PS5",
    detail:
      "GTA 6 came out and I went back to GTA 5. The PC now runs AI models for my laptop, so it did get a job.",
    status: "Regretted",
  },
  {
    title: "Does not understand why people run",
    detail: "Lifting is fine. Running has been reviewed and remains unclear.",
    status: "Won\u2019t fix",
  },
  {
    title: "Refuses to talk to the computer",
    detail:
      "In August I said I didn\u2019t buy a mechanical keyboard just to speak to code. By December I had set up my home lab by talking to it.",
    status: "Fixed",
  },
  {
    title: "Brings up webhook idempotency without being asked",
    detail: "Every payment system I build makes this worse.",
    status: "Working as intended",
  },
];

export const opinions = [
  "A cat is not a furry toy.",
  "Never give your AI agent the production database password.",
  "If a process hurts, see if you can delete it before you automate it.",
  "Let the model choose from a menu. Never let it write the menu.",
  "You don\u2019t pay for tokens. You pay for finished work.",
  "Quality of sleep beats amount of sleep.",
];
