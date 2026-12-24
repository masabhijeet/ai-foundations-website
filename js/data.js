// Edit course content here: sessions, packages and the tools shown in the scrolling strip.

const TOOLS = [
  { name: "ChatGPT", glyph: "◎" },
  { name: "Claude", icon: "M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" },
  { name: "Gemini", icon: "M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" },
  { name: "Perplexity", icon: "M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z" },
  { name: "NotebookLM", icon: "M11.999 3.201C5.372 3.201 0 8.528 0 15.101V20.8h2.212v-.568c0-2.666 2.178-4.827 4.866-4.827 2.688 0 4.866 2.16 4.866 4.827v.568h2.212v-.568c0-3.877-3.17-7.019-7.078-7.019A7.075 7.075 0 0 0 2.992 14.5a7.355 7.355 0 0 1 6.568-4.016c4.057 0 7.347 3.264 7.347 7.287V20.8h2.212V17.77c0-5.235-4.28-9.481-9.56-9.481a9.563 9.563 0 0 0-6.217 2.28A9.795 9.795 0 0 1 12 5.393c5.406 0 9.788 4.346 9.788 9.707V20.8H24V15.1c-.001-6.573-5.373-11.9-12.001-11.9Z" },
  { name: "Canva", glyph: "C" },
  { name: "Midjourney", glyph: "M" },
  { name: "Firefly", glyph: "F" },
  { name: "Sora", glyph: "S" },
  { name: "Runway", glyph: "R" },
  { name: "Pika", glyph: "P" },
  { name: "ElevenLabs", icon: "M4.6035 0v24h4.9317V0zm9.8613 0v24h4.9317V0z" },
  { name: "Grammarly", icon: "M12 24H.032V12c0-3.314 1.341-6.314 3.504-8.486C5.703 1.344 8.694 0 12 0c3.305 0 6.297 1.344 8.463 3.514 2.164 2.172 3.505 5.172 3.505 8.486s-1.338 6.314-3.505 8.486C18.297 22.656 15.305 24 12 24m2.889-13.137-1.271 2.205h4.418c-.505 2.882-3.018 5.078-6.036 5.078-3.38 0-6.132-2.757-6.132-6.146S8.618 5.854 12 5.854c1.821 0 3.458.801 4.584 2.069l1.143-1.988c-1.493-1.418-3.506-2.29-5.725-2.29-4.6 0-8.332 3.74-8.332 8.355s3.73 8.354 8.332 8.354c4.603 0 8.332-3.739 8.332-8.354 0-.387-.029-.765-.079-1.137z" },
];

// [number, title, description]
const SESSIONS = [
  ["01", "Orientation", "How AI works, why it hallucinates, account setup, privacy and a four-way assistant comparison."],
  ["02", "Prompting mastery", "Build reliable prompts using role, task, context, format and constraints."],
  ["03", "ChatGPT deep dive", "Custom instructions, Custom GPTs, data analysis, voice and Deep Research."],
  ["04", "Claude deep dive", "Projects, Artifacts, long documents, careful reasoning and assistant comparison."],
  ["05", "Gemini deep dive", "Gems, multimodal input and practical work across Gmail, Docs, Sheets and Slides."],
  ["06", "Perplexity research", "Source-led research, Spaces and a repeatable two-minute verification habit."],
  ["07", "NotebookLM", "Turn your own source library into answers, study guides, briefs and Audio Overviews."],
  ["08", "Canva Magic Studio", "Create a coherent branded set using Magic Design, Magic Media and Brand Kit."],
  ["09", "AI image generation", "Direct coherent visuals with DALL·E, Midjourney and Adobe Firefly."],
  ["10", "AI video generation", "Storyboard and produce a 30–60 second sequence with Sora, Runway or Pika."],
  ["11", "ElevenLabs & voice AI", "Create a polished voiceover, explore dubbing, transcription and consent."],
  ["12", "Grammarly & editing", "Turn an AI draft into publishable work with clarity, tone and rewrite controls."],
  ["13", "Privacy, ethics & safety", "Audit your workflow and produce a personal or team AI use policy."],
  ["14", "Capstone & certification", "Assemble your portfolio, complete a timed practical and present your workflow."],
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
