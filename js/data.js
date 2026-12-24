// Edit course content here: sessions, packages and the tools shown in the scrolling strip.

const TOOLS = [
  { name: "ChatGPT", logo: "assets/tools/chatgpt.svg" },
  { name: "Claude", logo: "assets/tools/claude.svg" },
  { name: "Gemini", logo: "assets/tools/gemini.svg" },
  { name: "Perplexity", logo: "assets/tools/perplexity.svg" },
  { name: "NotebookLM", logo: "assets/tools/notebooklm.svg" },
  { name: "Canva", logo: "assets/tools/canva.svg" },
  { name: "Midjourney", logo: "assets/tools/midjourney.svg" },
  { name: "Adobe Firefly", logo: "assets/tools/adobe-firefly.svg" },
  { name: "Sora", logo: "assets/tools/sora.svg" },
  { name: "Runway", logo: "assets/tools/runway.svg" },
  { name: "ElevenLabs", logo: "assets/tools/elevenlabs.svg" },
  { name: "Grammarly", logo: "assets/tools/grammarly.svg" },
];

// [number, title, description]
const SESSIONS = [
  ["01", "How AI really works", "How AI works, why it hallucinates, account setup, privacy and a four-way assistant comparison."],
  ["02", "Prompting mastery", "Build reliable prompts using role, task, context, format and constraints."],
  ["03", "ChatGPT deep dive", "Custom instructions, Custom GPTs, data analysis, voice and Deep Research."],
  ["04", "Claude deep dive", "Projects, Artifacts, long documents, careful reasoning and assistant comparison."],
  ["05", "Gemini deep dive", "Gems, multimodal input and practical work across Gmail, Docs, Sheets and Slides."],
  ["06", "Perplexity research", "Source-led research, Spaces and a repeatable two-minute verification habit."],
  ["07", "NotebookLM", "Turn your own source library into answers, study guides, briefs and Audio Overviews."],
  ["08", "Canva Magic Studio", "Create a coherent branded set using Magic Design, Magic Media and Brand Kit."],
  ["09", "AI image generation", "Direct coherent visuals with DALL·E, Midjourney and Adobe Firefly."],
  ["10", "AI video generation", "Storyboard and produce a 30–60 second sequence with Sora, Runway or Pika."],
  ["11", "Voice AI", "Create a polished ElevenLabs voiceover, explore dubbing, transcription and consent."],
  ["12", "AI-assisted editing", "Turn an AI draft into publishable work with Grammarly’s clarity, tone and rewrite controls."],
  ["13", "Privacy & ethics", "Audit your workflow and produce a personal or team AI use policy."],
  ["14", "Capstone", "Assemble your portfolio, complete a timed practical and present your workflow."],
];

// "id" is saved with each registration and must match the values the database accepts.
const PACKAGES = [
  {
    id: "foundation",
    name: "Foundation Only",
    price: "499",
    summary: "The complete learning experience using free AI tool tiers.",
    features: [
      "14 live, instructor-led sessions across 8 weeks",
      "42 contact hours with guided demonstrations and practical labs",
      "Hands-on work with leading text, research, image, video and voice tools",
      "Nine-plus portfolio projects and a personal AI workflow",
      "Assessment, one complimentary practical resit and Capsule Certificate",
      "Course materials and in-class faculty guidance",
    ],
  },
  {
    id: "essential",
    name: "Essential Toolkit",
    price: "950",
    recommended: true,
    summary: "The full course plus three core premium tools for two months.",
    features: [
      "Everything included in the Foundation Only package",
      "Two months of ChatGPT Plus for advanced chat and project workflows",
      "Two months of Claude Pro for long documents and deeper analysis",
      "Two months of Canva Pro for polished designs and brand assets",
      "Premium-tool setup guidance during relevant classes",
      "More capacity to practise and refine portfolio work outside class",
    ],
  },
  {
    id: "premium",
    name: "Full Premium Toolkit",
    price: "1,260",
    summary: "The widest creative toolkit for learners who want the complete experience.",
    features: [
      "Everything included in the Foundation Only package",
      "Two months each of ChatGPT Plus, Claude Pro and Canva Pro",
      "Two months each of Midjourney Basic and Runway Standard",
      "Two months each of ElevenLabs Starter and Grammarly Pro",
      "Premium practice across text, design, images, video, voice and editing",
      "Setup guidance for all seven included premium subscriptions",
    ],
  },
];

// Corporate and group trainings. "id" must match the values the database accepts.
const TRAININGS = [
  {
    id: "ai-training-for-teams",
    name: "AI Training for Teams",
    audience: "Companies, HR and L&D teams · 10 to 200 people",
    description: [
      "Our complete hands-on program for company teams. People learn by doing: short explanations, then real prompts on real tasks from their own jobs. In the longer formats, each group also builds a simple AI assistant for something they do every week.",
      "No coding is needed, and technical teams can take a deeper build track. We use the AI tools your company allows and adapt to your policy.",
    ],
    covers: [
      "Why AI, why now: what changed this year, with live examples from teams like yours",
      "AI for everyday work: writing, research, planning and data",
      "Build your own assistant, in small groups",
      "Show, share, next steps: agree what to use from tomorrow",
    ],
    outcomes: [
      "Live sessions tailored to your team",
      "Slides, practice exercises and a take-home guide",
      "One working assistant per team in the longer program",
      "A short summary for HR and L&D on what to do next",
    ],
  },
  {
    id: "ai-for-everyday-work",
    name: "AI for everyday work",
    audience: "Non-technical teams",
    description: [
      "A practical session for people who want to save time on the work they already do. Everyone practises prompts, tools and workflows on their own tasks, so they can use them the next morning.",
    ],
    covers: [
      "Writing: emails, documents and reports",
      "Research and planning",
      "Working with data",
      "Safe habits that follow your company’s rules on data",
    ],
    outcomes: [
      "Prompts and workflows tested on real tasks",
      "A take-home guide to keep using",
      "Less fear and more practical confidence with AI",
    ],
  },
  {
    id: "build-your-own-assistant",
    name: "Build your own assistant",
    audience: "Teams ready to go further",
    description: [
      "Teams move from using AI to building with it. In small groups, people pick a task they do every week and build a simple AI assistant that helps with it. No coding is needed.",
    ],
    covers: [
      "Choosing a task that is worth handing to an assistant",
      "Building the assistant step by step in small groups",
      "Trying it on a real task",
      "Demonstrating it to the other teams",
    ],
    outcomes: [
      "A simple assistant built by each group",
      "An understanding of what assistants can and cannot do",
      "Clear next steps for using it at work",
    ],
  },
  {
    id: "gen-z-gen-alpha",
    name: "Gen Z & Gen Alpha",
    audience: "Leaders, HR teams and brands",
    description: [
      "An honest view of how the next generation of employees and customers learns, decides, works and uses AI, from a founder who belongs to that generation.",
    ],
    covers: [
      "How Gen Z and Gen Alpha learn and make decisions",
      "How they use AI",
      "What they expect at work",
      "What this means for hiring, teaching and selling",
    ],
    outcomes: [
      "Workforce insights your leaders can discuss and use",
      "Time to put your own questions to someone from that generation",
    ],
  },
  {
    id: "student-workshops",
    name: "Student Workshops & Bootcamps",
    audience: "Schools, clubs and camps · ages 9 to 18",
    description: [
      "Students don’t learn AI by hearing about it. They learn by building it. Working in pairs and small teams, they create real projects in coding, AI, apps and entrepreneurship.",
      "Choose a single workshop or a multi-day bootcamp that ends with a demo day. We adapt the project and pace to the age group and can link it to your curriculum. Laptops are best, but we can plan around shared devices or a computer lab.",
    ],
    covers: [
      "Warm-up challenge: a quick, fun problem to solve",
      "Learn and build: an AI chatbot, a game or a small app, depending on age",
      "Make it yours: each team adds its own idea",
      "Mini demo: teams present their projects",
    ],
    outcomes: [
      "A finished project every student can show",
      "Student certificates",
      "A project showcase or demo day",
      "Follow-up resources for teachers",
    ],
  },
];
