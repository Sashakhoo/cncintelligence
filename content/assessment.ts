/**
 * AI adoption self-check: questions, scoring and report wording.
 * Everything here is plain data so it can be edited without touching the component.
 *
 * Scores run 0–3 per readiness area. An answer of "Not sure" scores nothing, and the
 * area then reads "we'll check this in your audit" instead of guessing.
 */

export type Mode = "simple" | "detailed";
export type Area = "data" | "process" | "people" | "tools";

export type Option = {
  id: string;
  label: string;
  /** Plain-language wording for the simple version, when it differs. */
  plain?: string;
  hint?: string;
  score?: Partial<Record<Area, number>>;
};

export type Question = {
  id: string;
  title: string;
  plainTitle?: string;
  help?: string;
  /** Pick up to this many answers (shows a Continue button). */
  multi?: number;
  /** Adds a "Not sure" answer. */
  unsure?: boolean;
  /** Only asked in this version. */
  only?: Mode;
  /** Skip based on earlier answers. */
  skip?: (answers: Answers) => boolean;
  options: Option[];
};

export type Answers = Record<string, string[]>;

export const UNSURE = "unsure";

export const check = {
  slug: "ai-adoption-check",
  metaTitle: "Free AI Adoption Check for Malaysian & Singapore Businesses",
  description:
    "Answer a few quick questions and get a free AI adoption report for your business: readiness by area, your best first AI projects and one step to take this week.",
  h1: "How ready is your business for AI?",
  intro:
    "A quick self-check for business owners in Malaysia and Singapore. No sign-up, no typing, and you choose how detailed it gets. You get a short report at the end.",
  points: ["1 to 3 minutes", "No sign-up", "Free report at the end"],
  start: "Start the check",
  resume: "Continue where you left off",
  restart: "Start again",
  back: "Back",
  next: "Continue",
  unsureLabel: "Not sure",
  pickUpTo: (n: number) => `Pick up to ${n}`,
  switchToSimple: "Too many questions? Switch to the short version",
  switchOffer: "No problem. Want the short version with simpler questions instead?",
  switchYes: "Yes, keep it short",
  switchNo: "No, carry on",
  progress: (i: number, n: number) => `Question ${i} of ${n}`,
  privacy:
    "Your answers stay in this browser. Nothing is sent to us unless you choose to send your report.",
} as const;

export const questions: Question[] = [
  {
    id: "mode",
    title: "First, how would you like to do this?",
    help: "You can switch later.",
    options: [
      {
        id: "simple",
        label: "Keep it simple",
        hint: "7 quick taps in plain words. About a minute.",
      },
      {
        id: "detailed",
        label: "Give me the detail",
        hint: "12 questions, a few technical ones. About 3 minutes.",
      },
    ],
  },
  {
    id: "industry",
    title: "What kind of business do you run?",
    only: "detailed",
    options: [
      { id: "manufacturing", label: "Manufacturing" },
      { id: "construction", label: "Construction or interior design" },
      { id: "logistics", label: "Packaging, logistics or trading" },
      { id: "retail", label: "Retail or F&B" },
      { id: "professional", label: "Legal, accounting or HR services" },
      { id: "property", label: "Property" },
      { id: "education", label: "Education or training" },
      { id: "other", label: "Something else" },
    ],
  },
  {
    id: "size",
    title: "How many people work in the business?",
    only: "detailed",
    options: [
      { id: "1-5", label: "1 to 5" },
      { id: "6-20", label: "6 to 20" },
      { id: "21-50", label: "21 to 50" },
      { id: "51-200", label: "51 to 200" },
      { id: "200+", label: "More than 200" },
    ],
  },
  {
    id: "records",
    title: "Where does most of your business data live today?",
    plainTitle: "Where do you keep your records?",
    unsure: true,
    options: [
      {
        id: "paper",
        label: "Mostly paper, notebooks or in people's heads",
        plain: "Mostly on paper, or in people's heads",
        score: { data: 0 },
      },
      {
        id: "chat",
        label: "Scattered across WhatsApp chats and Excel files",
        plain: "In WhatsApp chats and Excel files",
        score: { data: 1 },
      },
      {
        id: "software",
        label: "In accounting or business software (AutoCount, SQL Account, Xero…)",
        plain: "In accounting software, like AutoCount or SQL Account",
        score: { data: 2 },
      },
      {
        id: "central",
        label: "In one central system or cloud tools everyone shares",
        plain: "In one system that everyone uses",
        score: { data: 3 },
      },
    ],
  },
  {
    id: "pains",
    title: "Which jobs take up the most time?",
    plainTitle: "What takes up too much of your team's time?",
    multi: 2,
    options: [
      { id: "entry", label: "Typing in invoices, orders or forms" },
      { id: "replies", label: "Answering the same questions on WhatsApp or email" },
      { id: "reports", label: "Putting reports and summaries together" },
      { id: "chasing", label: "Chasing updates, payments and follow-ups" },
      { id: "documents", label: "Writing quotations, letters or documents" },
      { id: "searching", label: "Looking for information or files" },
    ],
  },
  {
    id: "hours",
    title: "Roughly how many hours a week does the team spend on those jobs?",
    plainTitle: "About how much time does that take each week, for the whole team?",
    unsure: true,
    options: [
      { id: "lt5", label: "Under 5 hours" },
      { id: "5-15", label: "5 to 15 hours" },
      { id: "15-40", label: "15 to 40 hours" },
      { id: "40+", label: "More than 40 hours" },
    ],
  },
  {
    id: "aiUse",
    title: "How does your team use AI tools like ChatGPT today?",
    plainTitle: "Does your team use AI tools like ChatGPT?",
    unsure: true,
    options: [
      {
        id: "none",
        label: "We don't use them",
        plain: "No, not yet",
        score: { people: 0, tools: 0 },
      },
      {
        id: "some",
        label: "A few people try them on their own",
        plain: "A few people try it sometimes",
        score: { people: 1, tools: 1 },
      },
      {
        id: "tasks",
        label: "We use them for some regular tasks",
        plain: "Yes, for some regular work",
        score: { people: 2, tools: 2 },
      },
      {
        id: "daily",
        label: "They're part of how we work every day",
        plain: "Yes, every day",
        score: { people: 3, tools: 3 },
      },
    ],
  },
  {
    id: "steps",
    title: "Are the steps for your day-to-day work written down?",
    plainTitle: "If someone new joined tomorrow, how would they learn the job?",
    unsure: true,
    options: [
      {
        id: "heads",
        label: "No, it's all in people's heads",
        plain: "Someone shows them. It's all in our heads",
        score: { process: 0 },
      },
      {
        id: "notes",
        label: "Some notes or checklists",
        plain: "We have a few notes or checklists",
        score: { process: 1 },
      },
      {
        id: "most",
        label: "Most tasks have written steps",
        plain: "Most jobs have written steps",
        score: { process: 2 },
      },
      {
        id: "sops",
        label: "Proper SOPs that people actually follow",
        plain: "We have proper SOPs that people follow",
        score: { process: 3 },
      },
    ],
  },
  {
    id: "owner",
    title: "Who would look after a new AI tool day to day?",
    only: "detailed",
    unsure: true,
    options: [
      { id: "nobody", label: "Nobody has time right now", score: { people: 0 } },
      { id: "me", label: "Me, the owner", score: { people: 1 } },
      { id: "staff", label: "A staff member who's good with computers", score: { people: 2 } },
      { id: "it", label: "Our IT team or IT vendor", score: { people: 3 } },
    ],
  },
  {
    id: "connect",
    title: "Can your main systems export data or connect to other tools?",
    help: "For example, exporting to Excel, built-in integrations, or an API.",
    only: "detailed",
    unsure: true,
    skip: (a) => a.records?.[0] === "paper",
    options: [
      { id: "manual", label: "No, we copy things across by hand", score: { tools: 0 } },
      { id: "export", label: "We can export to Excel or CSV", score: { tools: 1 } },
      {
        id: "some",
        label: "Some tools connect (Zapier, built-in integrations)",
        score: { tools: 2 },
      },
      {
        id: "api",
        label: "Yes, we have APIs or a developer who can connect them",
        score: { tools: 3 },
      },
    ],
  },
  {
    id: "rules",
    title: "Do you have rules about who can see customer and company data?",
    help: "This matters for PDPA in Malaysia and Singapore.",
    only: "detailed",
    unsure: true,
    options: [
      { id: "none", label: "Not really", score: { data: 0 } },
      { id: "informal", label: "Informal rules everyone knows", score: { data: 1 } },
      { id: "written", label: "Written rules", score: { data: 2 } },
      {
        id: "enforced",
        label: "Written rules plus access controls in our systems",
        score: { data: 3 },
      },
    ],
  },
  {
    id: "goal",
    title: "What would you most like AI to help with in the next 6 months?",
    plainTitle: "What would help you most?",
    options: [
      { id: "time", label: "Save my team's time" },
      { id: "errors", label: "Fewer mistakes" },
      { id: "speed", label: "Faster replies to customers" },
      { id: "visibility", label: "A clearer view of how the business is doing" },
      { id: "grow", label: "Grow without hiring more people" },
    ],
  },
];

export const areas: Record<Area, { name: string; what: string; tip: string }> = {
  data: {
    name: "Data",
    what: "How digital and organised your records are.",
    tip: "Get the records for one job into one place, even a shared Google Sheet. AI works best with data it can read.",
  },
  process: {
    name: "Processes",
    what: "How clearly your everyday work is defined.",
    tip: "Write down the steps for the one job you'd most like to hand over. A one-page checklist is enough.",
  },
  people: {
    name: "People",
    what: "How comfortable your team is with AI, and who would own it.",
    tip: "Pick one person to own your first AI project and give them two hours a week for it.",
  },
  tools: {
    name: "Tools",
    what: "How easily your systems share data.",
    tip: "Check whether your main software can export to Excel or CSV. That's often all we need to start.",
  },
};

export const stages = [
  {
    min: 0,
    name: "Getting ready",
    summary:
      "AI can still help you, but a little groundwork first will make it work much better. Start small and simple.",
  },
  {
    min: 1,
    name: "Ready for a first quick win",
    summary:
      "You have enough in place to try one small, useful AI tool on a single job and see it work.",
  },
  {
    min: 1.75,
    name: "Ready to automate",
    summary:
      "Your data and processes are in good shape. You can automate whole workflows, not just single tasks.",
  },
  {
    min: 2.5,
    name: "Ready to scale AI",
    summary:
      "You're ahead of most businesses. The next step is connecting AI across teams and systems.",
  },
] as const;

/** First AI projects, keyed by the time-wasters picked in the "pains" question. */
export const opportunities: Record<string, { title: string; text: string }> = {
  entry: {
    title: "Automatic invoice and order reading",
    text: "AI reads PDFs, photos and WhatsApp orders and keys them into your system, so staff only check.",
  },
  replies: {
    title: "A WhatsApp assistant for common questions",
    text: "Answers prices, stock and order status questions straight away, and passes the tricky ones to your team.",
  },
  reports: {
    title: "Reports that build themselves",
    text: "Daily or weekly summaries pulled from your sales, stock and job data and sent to you automatically.",
  },
  chasing: {
    title: "Automatic reminders and follow-ups",
    text: "Polite chasers for payments, approvals and late deliveries, sent on time without anyone remembering.",
  },
  documents: {
    title: "AI first drafts for quotes and documents",
    text: "Quotations, letters and proposals drafted from your templates in seconds, ready for a quick review.",
  },
  searching: {
    title: "A company knowledge assistant",
    text: "Staff ask questions in plain words and get answers from your own SOPs, price lists and files.",
  },
};

export const report = {
  title: "Your AI adoption report",
  stageLabel: "Your stage",
  areasTitle: "Readiness by area",
  unknownArea: "Not enough information. We'll check this in your free audit.",
  opportunitiesTitle: "Your best first AI projects",
  noOpportunities:
    "You didn't pick any time-wasters. In the free audit we'll walk through your week and find them together.",
  thisWeekTitle: "One thing to do this week",
  hoursLine: (band: string) =>
    `You said your team spends ${band} a week on these jobs. That's the time we'd aim to give back.`,
  nextTitle: "Want us to look at it properly?",
  nextText:
    "Send this report to Sasha and book a free 45-minute AI audit. We'll check these results against how your business really runs, and give you a written plan within 3 working days.",
  send: "Send my report to Sasha on WhatsApp",
  print: "Save as PDF",
  emailTitle: "Get your full report by email",
  emailText:
    "A detailed version for your inbox: every area explained, what each AI project involves, and a simple plan for the next 30 days.",
  fields: {
    name: { label: "Your name", placeholder: "Your name", autoComplete: "name" },
    position: {
      label: "Position",
      placeholder: "Position (e.g. Owner, Ops Manager)",
      autoComplete: "organization-title",
    },
    company: { label: "Company", placeholder: "Company name", autoComplete: "organization" },
    phone: {
      label: "Phone / WhatsApp",
      placeholder: "Phone / WhatsApp (+60 12-345 6789)",
      autoComplete: "tel",
    },
    email: { label: "Work email", placeholder: "Work email", autoComplete: "email" },
  },
  required: "Please fill this in.",
  emailInvalid: "Please enter a valid email address.",
  phoneInvalid:
    "Please enter a phone number we can reach you on, with country code if outside Malaysia.",
  emailButton: "Email me the full report",
  emailSending: "Sending…",
  emailSent: "Done. Check your inbox in a few minutes (and the spam folder, just in case).",
  emailError: "Something went wrong. Please try again, or send the report on WhatsApp instead.",
  emailConsent:
    "We'll use these details to send your report and contact you about it. No newsletters.",
  disclaimer:
    "This is a self-assessment based only on your answers. It's a starting point for a conversation, not a formal audit.",
} as const;

/** Optional "in your own words" step, with a microphone. Shown after the time-wasters question. */
export const story = {
  title: "Want to tell us about it in your own words?",
  plainTitle: "Want to just tell us what's bothering you?",
  help: "Tap the mic and talk, or type. This is optional. Skip it if you like.",
  mic: "Tap to speak",
  stop: "Stop",
  listening: "Listening… speak naturally",
  placeholder:
    "For example: we get 50 orders a day on WhatsApp and someone types them all into AutoCount…",
  label: "Your words (you can edit this)",
  languages: [
    { code: "en-MY", label: "English" },
    { code: "ms-MY", label: "Bahasa Malaysia" },
    { code: "zh-CN", label: "中文" },
  ],
  noMic:
    "Your browser can't turn speech into text, so please type instead, or send us a voice note on WhatsApp later.",
  denied: "The microphone is blocked. Allow it in your browser settings, or just type.",
  failed: "Couldn't catch that. Try again, or type instead.",
  speechNote:
    "Your browser turns speech into text (Chrome uses Google's speech service for this). Nothing reaches us unless you send your report.",
  picked: "From what you said, we also picked:",
  skip: "Skip",
  next: "Continue",
} as const;

/** Words in the story that point to a time-waster from the "pains" question. */
export const storyKeywords: Record<string, string[]> = {
  entry: [
    "invoice",
    "order",
    "key in",
    "data entry",
    "typing",
    "type in",
    "form",
    "receipt",
    "invois",
    "pesanan",
    "发票",
    "订单",
    "输入",
  ],
  replies: [
    "whatsapp",
    "reply",
    "replies",
    "enquir",
    "inquir",
    "same question",
    "customer ask",
    "balas",
    "pertanyaan",
    "回复",
    "客户问",
  ],
  reports: ["report", "summary", "dashboard", "laporan", "报告", "报表"],
  chasing: [
    "follow up",
    "follow-up",
    "chase",
    "chasing",
    "remind",
    "payment",
    "collect",
    "overdue",
    "late",
    "susulan",
    "bayaran",
    "催",
    "提醒",
  ],
  documents: [
    "quotation",
    "quote",
    "letter",
    "proposal",
    "document",
    "contract",
    "sebut harga",
    "surat",
    "报价",
    "文件",
  ],
  searching: ["find", "search", "look for", "where is", "file", "cari", "找"],
};

/** Home page band that invites visitors to take the check. */
export const band = {
  title: "How ready is your business for AI?",
  text: "Find out in about two minutes. Tap through a few simple questions, or just tell us your problem out loud, and get a free AI adoption report.",
  cta: "Take the free check",
  note: "No sign-up · English, BM or 中文 voice input",
} as const;

/** Booking the free AI audit straight from the report: WhatsApp link and QR code. */
export const booking = {
  /** International format, digits only (019-681 1628 in Malaysia). */
  number: "60196811628",
  display: "019-681 1628",
  message:
    "Hi Sasha, I just did the AI adoption check and I'd like to book the free 45-minute AI audit.",
  qrTitle: "Scan to WhatsApp Sasha",
  qrText: "Point your phone camera at the code to book your free AI audit.",
  qrAlt: "QR code that opens WhatsApp to message Sasha at 019-681 1628",
  tap: "WhatsApp Sasha to book",
} as const;

export const bookingLink = (message: string = booking.message) =>
  `https://wa.me/${booking.number}?text=${encodeURIComponent(message)}`;
