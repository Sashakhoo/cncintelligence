/**
 * All site copy lives here. Edit text in this file — no component changes needed.
 *
 * Translations: add a new locale object (e.g. `zh`, `ms`) with the same shape as `en`
 * and register it in `content` below. TypeScript will flag any missing keys.
 * Icon names refer to keys in `lib/icons.tsx`.
 */

export const locales = ["en"] as const; // later: ["en", "zh", "ms"]
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const brand = {
  name: "CNC Intelligence",
  short: "CNC",
  accent: "Intelligence",
  parent: "Code N Code",
  email: "hello@cncintelligence.my",
  domain: "cncintelligence.my",
  /** Office address: keep identical to the Google Business Profile. */
  address: {
    street: "1st Floor - Room 10, 117, Jalan Mutiara Emas 10/19",
    area: "Taman Mount Austin",
    postcode: "81100",
  },
  city: "Johor Bahru",
  region: "Johor",
  country: "MY",
  /** Approximate office coordinates (Taman Mount Austin). Copy exact ones from Google Maps if needed. */
  geo: { latitude: 1.5596, longitude: 103.7787 },
  /** Places we serve — used in JSON-LD, geo targeting and llms.txt. */
  areaServed: {
    countries: [
      { code: "MY", name: "Malaysia" },
      { code: "SG", name: "Singapore" },
    ],
    cities: [
      "Johor Bahru",
      "Kuala Lumpur",
      "Penang",
      "Melaka",
      "Ipoh",
      "Kuching",
      "Kota Kinabalu",
      "Singapore",
    ],
  },
  languages: ["English", "Mandarin Chinese", "Bahasa Malaysia"],
  academy: {
    name: "Codencode Academy",
    url: "https://codencode.my",
  },
} as const;

const en = {
  meta: {
    title: "CNC Intelligence | AI Consulting in Malaysia & Singapore",
    description:
      "AI consulting from Johor Bahru for all of Malaysia and Singapore: AI agents, WhatsApp and invoice automation, dashboards and staff training. Free AI audit.",
    ogAlt: "CNC Intelligence: stop doing by hand what a computer can do for you. Free AI audit.",
  },

  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    home: "CNC Intelligence home",
  },

  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "How we work", href: "#how-we-work" },
      { label: "Industries", href: "#industries" },
      { label: "Training", href: "#training" },
      { label: "About", href: "#about" },
    ],
    cta: { label: "Free AI audit", href: "#free-audit" },
  },

  topBar: {
    badge: "FREE",
    text: "AI audit for Malaysian & Singapore businesses. No cost, no obligation.",
    cta: "Claim yours",
    href: "#free-audit",
  },

  hero: {
    offer: "FREE AI AUDIT",
    offerNote: "No cost · No obligation",
    tag: "Johor Bahru · AI for businesses in Malaysia and Singapore",
    title: "Stop doing by hand what a computer can do for you.",
    /** Part of the title shown in the brand colour (must appear in `title`). */
    titleHighlight: "a computer can do",
    lead: "We're a small team in Johor Bahru. We build practical AI tools that read your WhatsApp orders, supplier invoices and Excel sheets, put the data where it belongs (AutoCount, SQL Account, Google Sheets), and tell you when something needs attention. Then we train your staff to run them.",
    primaryCta: { label: "Claim your FREE AI audit", href: "#free-audit" },
    secondaryCta: { label: "Take the 2-minute AI check", href: "/ai-adoption-check" },
    /** Caption on the line under the hero frame. */
    caption: "Practical AI for Malaysian and Singapore businesses",
    /** Corner notes around the hero diagram. Facts about the offer only, never invented stats. */
    facts: [
      { value: "RM 0", label: "AI audit, no obligation" },
      { value: "45 min", label: "online or at your office" },
      { value: "3 days", label: "to your written report" },
      { value: "MY + SG", label: "all states, plus Singapore" },
    ],
    /**
     * The retro terminal on the hero computer: three example jobs that loop.
     * stage: 0 input · 1 AI reading · 2 system · 3 people (lights the strip at the bottom).
     * kind: cmd (prompt line) · out · ok · warn · dim.
     */
    terminal: {
      title: "CNC-1 AGENT",
      status: "ONLINE",
      stages: ["INPUT", "AI", "SYSTEM", "PEOPLE"],
      jobs: [
        [
          { kind: "cmd", stage: 0, text: "> incoming  whatsapp  +60 12-*** 4471" },
          { kind: "out", stage: 0, text: '  "Boss, 20 ctn A4, 5 ctn tape, hantar Khamis ya"' },
          { kind: "cmd", stage: 1, text: "> reading message ............ done" },
          { kind: "out", stage: 1, text: "  A4 paper     20 ctn" },
          { kind: "out", stage: 1, text: "  Tape          5 ctn" },
          { kind: "out", stage: 1, text: "  Deliver      Thursday" },
          { kind: "cmd", stage: 2, text: "> autocount  sales order SO-0187 created" },
          { kind: "ok", stage: 3, text: "✓ pick list sent to warehouse" },
        ],
        [
          { kind: "cmd", stage: 0, text: "> incoming  email  INV-88213.pdf" },
          { kind: "cmd", stage: 1, text: "> reading invoice ............ done" },
          { kind: "out", stage: 1, text: "  ABC Packaging Sdn Bhd" },
          { kind: "out", stage: 1, text: "  Total  RM 4,812.50   due 31 Dec" },
          { kind: "cmd", stage: 2, text: "> matching against PO-1187 ..." },
          { kind: "warn", stage: 2, text: "! line 3 price higher than PO" },
          { kind: "ok", stage: 3, text: "✓ purchasing alerted: check before paying" },
        ],
        [
          { kind: "cmd", stage: 0, text: "> 18:00  daily summary" },
          { kind: "cmd", stage: 1, text: "> collecting today's data ..... done" },
          { kind: "out", stage: 2, text: "  orders    [##########..]" },
          { kind: "out", stage: 2, text: "  invoices  [######......]" },
          { kind: "out", stage: 2, text: "  late      [##..........]" },
          { kind: "ok", stage: 3, text: "✓ summary sent to boss on WhatsApp" },
        ],
      ],
    },
    diagram: {
      windowTitle: "workflow.agent — running",
      ariaLabel:
        "Illustration: an old computer screen where an AI agent reads a WhatsApp order, enters it into AutoCount and notifies the warehouse; checks a supplier invoice against the purchase order and alerts purchasing; and sends the boss a daily summary.",
      inputs: ["WhatsApp", "PDF / email", "Sheets / ERP"],
      core: { title: "AI agent", subtitle: "read · decide · act" },
      outputs: { dashboard: "Dashboard", alert: "Alert sent", alertSub: "to manager" },
      log: [
        { mark: "✓", text: "42 supplier invoices read and logged" },
        { mark: "✓", text: "3 late deliveries flagged to purchasing" },
        { mark: "→", text: "daily summary sent 6:00 pm" },
      ],
      caption: "Illustrative example",
    },
  },

  audit: {
    eyebrow: "Free offer",
    title: "FREE AI AUDIT",
    subtitle:
      "Find out exactly where AI can save your team time, before you spend a single ringgit.",
    badge: "RM 0",
    badgeNote: "No cost · No obligation",
    includesTitle: "What you get",
    includes: [
      {
        icon: "search",
        title: "A walk through your workflows",
        text: "A 45-minute session, online or in person at your office.",
      },
      {
        icon: "target",
        title: "Your top 3 AI opportunities",
        text: "Ranked by time saved and effort, specific to how your business runs.",
      },
      {
        icon: "receipt",
        title: "Rough cost and timeline",
        text: "A ballpark for each opportunity, so you can budget with confidence.",
      },
      {
        icon: "bolt",
        title: "Quick wins for this week",
        text: "Steps and tools your team can start using right away, with or without us.",
      },
    ],
    stepsTitle: "How it works",
    steps: [
      "Message us on WhatsApp",
      "We book your 45-minute session",
      "You get a short written report within 3 working days",
    ],
    cta: "Claim my FREE AI audit",
    message:
      "Hi CNC Intelligence, I'd like to claim a FREE AI audit for my business.\n\nCompany:\nIndustry:\nWhat takes up the most time:",
    fineprint:
      "For businesses in Malaysia and Singapore. No obligation to work with us afterwards.",
    selfCheck: {
      text: "Not ready to talk yet?",
      label: "Do the free AI adoption check first",
      href: "/ai-adoption-check",
    },
  },

  services: {
    eyebrow: "What we do",
    title: "Six things we're good at",
    intro:
      "Most projects start small: one annoying task, automated properly. Then we grow from there.",
    items: [
      {
        icon: "robot",
        title: "AI Agents & Automation",
        summary:
          "For the jobs your staff repeat every day: reading orders from WhatsApp, keying in invoices, sending the same replies.",
        bullets: [
          "WhatsApp & email assistants",
          "Invoice / receipt reading",
          "n8n & API workflows",
        ],
      },
      {
        icon: "layoutDashboard",
        title: "Custom Systems & Dashboards",
        summary:
          "Simple internal tools that fit how you already work, so the boss can see what's happening without asking around.",
        bullets: ["Ops & project trackers", "Boss-view dashboards", "Document generation"],
      },
      {
        icon: "compass",
        title: "AI Strategy & Consulting",
        summary:
          "An honest view of where AI is worth the money for you, and where it isn't. Sometimes the answer is a better spreadsheet.",
        bullets: ["AI readiness audit", "Use-case roadmap", "Vendor & tool selection"],
      },
      {
        icon: "database",
        title: "Data & Integration",
        summary:
          "Get your Excel files, accounting software and other systems talking to each other, so nobody copies and pastes between them.",
        bullets: ["Excel / Sheets clean-up", "ERP & accounting links", "Reporting pipelines"],
      },
      {
        icon: "messages",
        title: "Chatbots & Knowledge Assistants",
        summary:
          "An assistant that answers questions from your own SOPs, price lists and policies, in English, Mandarin or BM.",
        bullets: ["SOP & policy assistants", "Lead-capture bots", "Multilingual EN / 中文 / BM"],
      },
      {
        icon: "school",
        title: "Team Enablement",
        summary: "Training so your people can use, adjust and trust what we build.",
        bullets: ["Hands-on workshops", "HRD Corp claimable via Codencode", "Handover guides"],
      },
    ],
  },

  process: {
    eyebrow: "How we work",
    title: "How a project usually goes",
    intro:
      "No big contract upfront. You see it working on your own data before you commit to anything.",
    steps: [
      {
        icon: "search",
        title: "Discover",
        meta: "Free AI audit",
        text: "We sit down with you, online or at your office, and find the task that wastes the most time.",
      },
      {
        icon: "flask",
        title: "Prototype",
        meta: "1–2 weeks",
        text: "Within a week or two you see a working version on your real data. If it isn't useful, we stop there.",
      },
      {
        icon: "rocket",
        title: "Build & launch",
        meta: "3–8 weeks",
        text: "We make it solid, connect it to your systems and roll it out to the people who will use it.",
      },
      {
        icon: "lifebuoy",
        title: "Train & support",
        meta: "Ongoing",
        text: "We train your team in English, Mandarin or BM, and stay on WhatsApp for when things need changing.",
      },
    ],
  },

  industries: {
    eyebrow: "Who we work with",
    title: "Businesses that run on paperwork and people",
    intro: "We focus on companies where documents, WhatsApp messages and spreadsheets pile up.",
    note: "Not on the list? If your team spends hours on repetitive admin, we can probably help. Just ask.",
    /**
     * Photos shown above the industry chips. Put the files in public/photos/ (see the README there).
     * A photo whose file is missing is simply not shown.
     */
    photos: [
      {
        src: "/photos/manufacturing.jpg",
        alt: "Workers operating machinery on a factory floor",
        caption: "Manufacturing",
        accent: "mint",
      },
      {
        src: "/photos/construction.jpg",
        alt: "Construction workers on a building site",
        caption: "Construction",
        accent: "amber",
      },
      {
        src: "/photos/logistics.jpg",
        alt: "Warehouse shelves stacked with boxes ready for delivery",
        caption: "Packaging & logistics",
        accent: "sky",
      },
    ],
    items: [
      { icon: "building", label: "Manufacturing" },
      { icon: "crane", label: "Construction" },
      { icon: "sofa", label: "Furniture & interior design" },
      { icon: "truck", label: "Packaging & logistics" },
      { icon: "scale", label: "Legal & conveyancing" },
      { icon: "home", label: "Property" },
      { icon: "calculator", label: "Accounting & HR bureaus" },
      { icon: "book", label: "Education" },
    ],
  },

  about: {
    eyebrow: "About us",
    name: "Sasha Khoo",
    initials: "SK",
    role: "Founder, CNC Intelligence",
    /** Founder photo: put it at public/photos/sasha.jpg. Until then, initials are shown. */
    photo: {
      src: "/photos/sasha.jpg",
      alt: "Sasha Khoo, founder of CNC Intelligence",
    },
    title: "Hi, I'm Sasha. I started CNC Intelligence because I kept seeing the same problem.",
    body: [
      "Through Codencode Academy, I spend a lot of time with teams from Johor businesses. The pattern is always the same: capable people spending their day retyping invoices, chasing updates in WhatsApp groups and fixing Excel sheets.",
      "AI can take most of that off their plate, but off-the-shelf software rarely fits how a Johor factory or contractor actually works. So we build small, practical systems around the way you already work, and we teach your team to run them.",
      "We're a small team. You deal with me directly, and we're close enough to come to your office or site in Johor or Singapore.",
    ],
    signoff: "Sasha",
  },

  products: {
    eyebrow: "Products",
    title: "Things we're building",
    intro:
      "Alongside client work, we are building focused products from patterns we see again and again.",
    badge: "In development",
    items: [
      {
        icon: "radar",
        title: "AI Tracking Agent",
        text: "An AI risk-tracking layer for manufacturing, construction and interior design that follows production, materials and site progress and warns you before a delay becomes a loss.",
      },
      {
        icon: "target",
        title: "Lead Intelligence",
        text: "A prospecting CRM that finds, scores and tracks corporate leads.",
      },
    ],
    interest: "Interested in early access? Message us on WhatsApp.",
  },

  training: {
    eyebrow: "Training",
    title: "We train your team, not just hand over a system",
    body: [
      "Our sister company, Codencode Academy, is an HRD Corp registered training provider. That means eligible employers can claim training through HRD Corp.",
      "Every system we deliver comes with hands-on training for your team, in English, Mandarin or Bahasa Malaysia.",
    ],
    languages: ["English", "中文 Mandarin", "Bahasa Malaysia"],
    /** Photo beside the training text (public/photos/training.jpg). Hidden if the file is missing. */
    photo: {
      src: "/photos/training.jpg",
      alt: "A small group learning together around a laptop in a workshop",
      caption: "Hands-on, in your team's language",
      accent: "lime",
    },
    programmesTitle: "Programmes",
    programmes: [
      {
        icon: "briefcase",
        title: "AI for Workplace & Productivity",
        text: "Use AI tools safely and effectively for everyday office work.",
      },
      {
        icon: "brandWhatsapp",
        title: "WhatsApp + n8n Automation",
        text: "Build real automations that connect WhatsApp, email and spreadsheets.",
      },
      {
        icon: "code",
        title: "Vibe Coding & Python",
        text: "Go from idea to working script with AI-assisted coding and Python basics.",
      },
    ],
    cta: { label: "Visit codencode.my", href: "https://codencode.my" },
  },

  contact: {
    eyebrow: "Contact",
    title: "Tell us where your team loses time",
    intro:
      "The fastest way to reach us is WhatsApp. Pick what you need and we'll reply within one working day to arrange a free call.",
    whatsapp: {
      title: "What do you need help with?",
      hint: "Opens WhatsApp with a message ready to send. Add a line about your business if you like.",
      /** Each option opens WhatsApp with its `message` pre-filled. */
      options: [
        {
          icon: "robot",
          label: "AI automation / agent",
          message:
            "Hi CNC Intelligence, I'd like a free AI audit. I'm interested in AI automation or an AI agent for my business.",
        },
        {
          icon: "layoutDashboard",
          label: "Custom system or dashboard",
          message:
            "Hi CNC Intelligence, I'd like a free AI audit. I'm interested in a custom system or dashboard for my team.",
        },
        {
          icon: "compass",
          label: "AI strategy & consulting",
          message:
            "Hi CNC Intelligence, I'd like a free AI audit. I'm interested in AI strategy and consulting.",
        },
        {
          icon: "school",
          label: "Corporate AI training",
          message:
            "Hi CNC Intelligence, I'm interested in corporate AI training for my team (HRD Corp claimable).",
        },
      ],
      cta: "Chat on WhatsApp",
      defaultMessage: "Hi CNC Intelligence, I'd like to ask about a free AI audit.",
      noNumber: "WhatsApp is not set up yet. Please email us instead.",
    },
    details: {
      title: "Prefer email?",
      emailLabel: "Email",
      emailCta: "Email us",
      locationLabel: "Location",
      location: "Taman Mount Austin, Johor Bahru · serving all of Malaysia & Singapore",
      reply: "We reply within one working day.",
    },
    floating: {
      label: "Chat with us on WhatsApp",
      tooltip: "Get your FREE AI audit",
    },
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions businesses ask us",
    intro: "Straight answers for teams in Malaysia and Singapore thinking about AI.",
    items: [
      {
        q: "Is the AI audit really free?",
        a: "Yes. The CNC Intelligence AI audit costs nothing and comes with no obligation. It is a 45-minute session, online or in person at your office anywhere in Malaysia or Singapore, where we look at how your team works and then send a short written report with your top 3 AI opportunities, a rough cost and timeline for each, and quick wins you can start on straight away. Message us on WhatsApp to book.",
      },
      {
        q: "What does CNC Intelligence do?",
        a: "CNC Intelligence is an AI development and consulting company based in Johor Bahru, Malaysia. We design, build and run practical AI systems for small and mid-sized businesses: AI agents that read WhatsApp messages, PDFs, emails and spreadsheets; workflow automation; custom dashboards; and knowledge chatbots. Every system comes with hands-on training for your team.",
      },
      {
        q: "Do you work with businesses in Singapore?",
        a: "Yes. We are based in Johor Bahru, next to Singapore, and work with clients in Singapore and across Malaysia. Discovery calls, prototypes and most build work run remotely, and we can meet on-site when a project needs it.",
      },
      {
        q: "What is an AI agent, and what can it automate for my business?",
        a: "An AI agent is software that reads incoming information, decides what to do using rules and a language model, and takes an action. Typical examples are reading supplier invoices and logging them, answering routine WhatsApp enquiries, flagging late deliveries, and sending a daily summary to a manager. Agents are best for repetitive work involving documents, messages and spreadsheets.",
      },
      {
        q: "How long does an AI project take?",
        a: "We start with a free discovery call. A working prototype on your real data usually takes 1–2 weeks, and building and launching the full system usually takes 3–8 weeks, depending on scope and the systems we need to connect. Training and support continue after launch.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on scope, so we quote after the free AI audit. The audit and discovery call are free, and the prototype stage lets you see results on your own data before committing to a full build.",
      },
      {
        q: "Is AI training HRD Corp claimable?",
        a: "Training is delivered through our sister company, Codencode Academy (codencode.my), an HRD Corp registered training provider. Eligible Malaysian employers can claim the training through HRD Corp. Programmes include AI for Workplace & Productivity, WhatsApp + n8n Automation, and Vibe Coding & Python.",
      },
      {
        q: "Which languages do you support?",
        a: "We work and train in English, Mandarin and Bahasa Malaysia, and we can build chatbots and assistants that answer in all three.",
      },
      {
        q: "Can you connect AI to WhatsApp, Excel and our accounting or ERP system?",
        a: "Yes. We connect AI workflows to WhatsApp, email, Excel and Google Sheets, and to accounting or ERP systems through their APIs or exports, using tools such as n8n and custom integrations.",
      },
      {
        q: "How do you handle our data and privacy?",
        a: "We design systems with Malaysia's Personal Data Protection Act 2010 and Singapore's Personal Data Protection Act 2012 in mind. We keep data in your own accounts where possible, give access only to what each workflow needs, and agree data handling with you before we start.",
      },
    ],
  },

  footer: {
    tagline: "Practical AI development & consulting for Malaysian businesses.",
    copyright: "CNC Intelligence · by Code N Code",
    linksTitle: "Quick links",
    areasTitle: "Where we work",
    companyTitle: "Company",
    privacy: "Privacy policy",
    faq: "FAQ",
    serviceAreas: "Serving all of Malaysia and Singapore",
    address:
      "1st Floor - Room 10, 117, Jalan Mutiara Emas 10/19, Taman Mount Austin, 81100 Johor Bahru, Johor, Malaysia",
    hours: "Monday to Friday, 9am to 6pm",
    /** Company registration, e.g. "SSM 202401234567 (1234567-X)". Hidden while empty. */
    registration: "" as string,
    academy: "Codencode Academy",
  },

  privacy: {
    title: "Privacy policy",
    updated: "Last updated: 10 December 2026",
    sections: [
      {
        heading: "Who we are",
        body: [
          "This website is operated by CNC Intelligence (by Code N Code), Johor Bahru, Malaysia. This policy explains how we handle personal data collected through this website, in line with Malaysia's Personal Data Protection Act 2010 (PDPA).",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "When you contact us by WhatsApp or email, we receive what you send, such as your name, phone number or email address, company and message.",
          "If you use the AI adoption check, your answers stay in your browser. They reach us only if you choose to send your report by WhatsApp, or ask us to email it to you, in which case we receive your name, position, company, phone number, email address and your answers.",
          "Our hosting provider may process technical data such as IP address and browser type to serve the site securely. We do not use advertising or tracking cookies.",
        ],
      },
      {
        heading: "Why we collect it",
        body: [
          "We use your data only to respond to your enquiry, arrange and deliver the free AI audit or services you request, and keep a record of our correspondence.",
          "We do not sell your data or use it for unrelated marketing.",
        ],
      },
      {
        heading: "Who we share it with",
        body: [
          "Messages reach us through WhatsApp (Meta) or our email provider, and the site is hosted on GitHub Pages (GitHub). These providers may process data outside Malaysia under their own security and privacy commitments.",
          "If your enquiry concerns training, we may share it with our sister company Codencode Academy so they can respond, with your agreement.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep enquiry data for as long as needed to respond and for up to 24 months afterwards, unless you become a client, in which case it is kept for the duration of our engagement and any legal retention period.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the PDPA you may request access to, or correction of, your personal data, and you may withdraw consent or ask us to stop processing it. To do so, email hello@cncintelligence.my. We will respond within 21 days.",
        ],
      },
      {
        heading: "Security",
        body: [
          "We take reasonable technical and organisational measures to protect your data, including encrypted connections (HTTPS) and limited access to enquiry records.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "We may update this policy from time to time. The latest version will always be on this page.",
        ],
      },
    ],
    back: "Back to home",
  },

  notFound: {
    code: "404",
    title: "This page could not be found.",
    text: "The link may be broken or the page may have moved.",
    cta: "Back to home",
  },
};

export type SiteContent = typeof en;

export const content: Record<Locale, SiteContent> = { en };

export function getContent(locale: Locale = defaultLocale): SiteContent {
  return content[locale];
}
