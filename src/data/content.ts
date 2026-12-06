export const personalInfo = {
  name: "Tekeshwar Singh",
  role: "Senior Software Engineer",
  headshot: "/headshot-2026.webp",
  tagline: "production AI systems & agent tooling, bengaluru, UTC+5:30",
  location: "Bengaluru, India",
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
    link: "https://github.com/tsvillain/groundwork",
  },
  {
    title: "Dryplate",
    description:
      "Free image tools that never upload your files: HEIC to JPG, compress, resize, strip metadata, all in the browser.",
    link: "https://dryplate.dev/",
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
      "Flutter wallpaper app with 114+ stars on GitHub and a Play Store release.",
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
