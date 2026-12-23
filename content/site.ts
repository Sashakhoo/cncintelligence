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
  /** Registered business name. Keep identical on directories and the Google Business Profile. */
  legalName: "CNC Technology & Solution",
  short: "CNC",
  accent: "Intelligence",
  parent: "Code N Code",
  email: "hello@cncintelligence.my",
  domain: "cncintelligence.my",
  /** Google Business Profile share link (opens the profile in Google Search / Maps). */
  googleProfile: "https://share.google/ysQKrBtK1bc9R2lVM",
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
    title: "AI Consulting & Software Development Malaysia | CNC Intelligence",
    description:
      "AI development company in Johor Bahru: AI consulting, custom software, AI agents, agent-to-agent (A2A) systems and automation for Malaysia and Singapore.",
    ogAlt:
      "CNC Intelligence: AI consulting and custom software development. Intelligence. Engineered.",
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
      { label: "Industries", href: "#industries" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Products", href: "#products" },
      { label: "How we work", href: "#how-we-work" },
      { label: "About", href: "#about" },
    ],
    cta: { label: "Free AI consultation", href: "#free-audit" },
  },

  topBar: {
    badge: "FREE",
    text: "AI audit for Malaysian & Singapore businesses. No cost, no obligation.",
    cta: "Claim yours",
    href: "#free-audit",
  },

  hero: {
    eyebrow: "AI consulting · Software development · Automation",
    title: "AI Consulting & Custom Software Development",
    /** Part of the title shown in the brand colour (must appear in `title`). */
    titleHighlight: "Custom Software Development",
    tagline: "Intelligence. Engineered.",
    lead: "We help businesses solve complex operational challenges through AI consulting, custom software development, intelligent automation and system integration. From strategy to deployment, we build technology around the way your business works.",
    primaryCta: { label: "Book a Free AI Consultation", href: "#free-audit" },
    secondaryCta: { label: "Explore Our Services", href: "#services" },
    trust: "Johor Bahru's No. 1 AI Development & Consulting Company · Serving Malaysia & Singapore",
    selfCheck: { label: "Or take the 2-minute AI readiness check", href: "/ai-adoption-check" },
    /** Caption on the line under the hero frame. */
    caption: "Illustrative: an AI agent at work",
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
    title: "Johor Bahru's No. 1 AI development & consulting company",
    intro:
      "From the first conversation to a system your team relies on every day. Each engagement is scoped after discovery.",
    more: "Learn more",
    /** Each item links to its page in content/services.ts (same slug). */
    items: [
      {
        icon: "compass",
        slug: "ai-consulting",
        title: "AI Consulting & Strategy",
        summary:
          "Identify high-value AI opportunities, assess feasibility and readiness, prioritise use cases and build a practical implementation roadmap.",
        bullets: ["Workflow assessment", "Use-case roadmap", "Tool evaluation"],
      },
      {
        icon: "code",
        slug: "software-development",
        title: "Custom AI & Software Development",
        summary:
          "Business applications and AI-powered tools designed around your operations: internal platforms, portals, CRM systems, dashboards and workflow apps.",
        bullets: ["Management portals", "CRM & workflow apps", "AI features"],
      },
      {
        icon: "robot",
        slug: "ai-agents-automation",
        title: "AI Agents & Automation",
        summary:
          "Assistants, document processing and automated workflows across sales, finance, HR and operations, with human review where it matters.",
        bullets: [
          "Knowledge assistants",
          "Agent-to-agent (A2A) systems",
          "Document processing",
          "Workflow automation",
        ],
      },
      {
        icon: "database",
        slug: "system-integration",
        title: "Enterprise System Integration",
        summary:
          "Connect applications, databases, spreadsheets, accounting platforms and ERP systems through supported APIs or authorised exports.",
        bullets: ["Accounting & ERP links", "Data validation", "Reporting"],
      },
      {
        icon: "rocket",
        slug: "digital-transformation",
        title: "Business Digital Transformation",
        summary:
          "A phased move from paper, spreadsheets and chat threads to connected digital operations, with onboarding and change management to make it stick.",
        bullets: ["Phased roadmap", "Legacy modernisation", "Adoption & handover"],
      },
    ],
  },

  process: {
    eyebrow: "How we work",
    title: "From consultation to continuous improvement",
    intro:
      "A five-stage delivery model. As a guide, a first prototype often takes 1–2 weeks and a full roll-out 3–8 weeks, but timelines depend on scope and are agreed with you before work starts.",
    steps: [
      {
        icon: "search",
        title: "Consult",
        meta: "Discovery",
        text: "Understand your business objectives, workflows, constraints and success criteria.",
      },
      {
        icon: "compass",
        title: "Design",
        meta: "Scope",
        text: "Define requirements, architecture, security and implementation scope.",
      },
      {
        icon: "flask",
        title: "Develop",
        meta: "Build & test",
        text: "Prototype, build, test and validate with your stakeholders.",
      },
      {
        icon: "rocket",
        title: "Deploy",
        meta: "Roll-out",
        text: "Integrate, run acceptance testing and roll out the agreed solution.",
      },
      {
        icon: "lifebuoy",
        title: "Optimise",
        meta: "Ongoing",
        text: "Handover, support and ongoing improvements, as agreed.",
      },
    ],
  },

  industries: {
    eyebrow: "Industries",
    title: "Industry solutions for real business challenges",
    intro:
      "Operational visibility, business systems and decision support, designed around how each industry actually works.",
    note: "Not on the list? Tell us about your operational challenge and we'll tell you honestly whether we can help.",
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
    /** Shown above the cards. */
    hint: "Tap a card to see the problem and what we proposed",
    labels: {
      real: "From a real project",
      typical: "Common problem",
      problem: "Problem",
      solution: "What we proposed",
      typicalSolution: "What we'd propose",
      open: "See the problem and solution",
      close: "Back",
    },
    /**
     * real: true = taken from actual client work (Codencode Academy profile), shown without
     * company names. real: false = a common problem in that industry, not a client claim.
     */
    items: [
      {
        icon: "building",
        label: "Manufacturing",
        real: true,
        problem:
          "An aluminium furnace maker looked up stock, old prices and past customers by hand for every quote. Builds planned for 1.5 months slipped to 2.5.",
        solution:
          "Phased training per department, AI quotations built from past data, and project tracking so builds follow the plan.",
      },
      {
        icon: "crane",
        label: "Construction",
        real: true,
        problem:
          "Quotations, site reports and project documents were prepared by hand and scattered across teams and projects.",
        solution:
          "The team learned to use AI every day, and built reusable tools for quotations, site reports and project documents.",
      },
      {
        icon: "sofa",
        label: "Furniture & interior design",
        real: true,
        problem:
          "A sofa exporter's 2011 loading software couldn't plan by sofa set: 25 sets ordered, only 21 fitted. The stacking rules lived in one person's head.",
        solution:
          "Loading rules written as AI Skills any staff member can use, plus a set-based loading checker beside the old software.",
      },
      {
        icon: "truck",
        label: "Packaging & logistics",
        real: true,
        problem:
          "Updates between sales, production and logistics got lost in spreadsheets and chats, with no single view of order status or delivery risk.",
        solution:
          "An AI automation programme around their own workflows, with prototype order tracking and management reports.",
      },
      {
        icon: "scale",
        label: "Legal & conveyancing",
        real: false,
        problem:
          "Staff retype names, IC numbers and property details from documents into letters, forms and checklists.",
        solution:
          "AI that reads the documents, fills your templates and flags anything missing, for a lawyer to check.",
      },
      {
        icon: "home",
        label: "Property",
        real: false,
        problem:
          "Enquiries arrive on WhatsApp at all hours, and leads go cold before anyone replies.",
        solution:
          "A WhatsApp assistant that answers common questions, qualifies leads and passes the serious ones to your agents.",
      },
      {
        icon: "calculator",
        label: "Accounting & HR bureaus",
        real: false,
        problem:
          "Clients send receipts, invoices and claims as photos and PDFs, and staff key them in by hand.",
        solution:
          "AI that reads them into your accounting or payroll system and flags anything that doesn't match.",
      },
      {
        icon: "book",
        label: "Education",
        real: false,
        problem:
          "Admin answers the same parent questions every day and builds attendance and progress reports by hand.",
        solution:
          "A chatbot that answers from your own handbook, and reports generated from your student records.",
      },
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
    title: "Technology Built Around Real Business Challenges",
    body: [
      "Founded by Sasha Khoo, CNC Intelligence brings together AI consulting, software development and practical business implementation. Our approach starts with understanding how an organisation operates, then designing technology that addresses its specific needs.",
      "Through Codencode Academy, our team works closely with manufacturers, packaging and logistics companies, furniture makers and construction firms. That shapes how we build: start from the real workflow, the real documents and the real bottlenecks.",
      "We work with businesses across Malaysia and Singapore, from initial discovery through implementation and adoption, on-site in Johor and Singapore or remotely.",
    ],
    signoff: "Sasha",
  },

  /**
   * Portfolio / selected use cases. status "engagement" = a real client engagement
   * (delivered through Codencode Academy; not necessarily a completed software deployment).
   * status "capability" = what we build, not a client case study. Add outcomes only when verified,
   * and screenshots only when the client has approved them.
   */
  portfolio: {
    eyebrow: "Portfolio",
    title: "Selected use cases",
    intro:
      "Where we've worked with clients, and what we build. Each card says plainly whether it comes from a client engagement or is a capability example.",
    statusLabels: {
      engagement: "Client engagement",
      capability: "Capability example",
    },
    statusNotes: {
      engagement: "Real engagement · solution proposed with the client's team",
      capability: "What we build · not a client case study",
    },
    problemLabel: "Challenge",
    solutionLabel: "Solution",
    capabilitiesLabel: "Capabilities",
    items: [
      {
        status: "engagement",
        icon: "building",
        title: "Manufacturing intelligence",
        sector: "Aluminium furnace manufacturer",
        problem:
          "Stock, old prices and past customers looked up by hand for every quote, and furnace builds planned for 1.5 months slipping to 2.5 months or more.",
        solution:
          "A phased plan, department by department: AI-assisted quotations from past data, then project tracking so builds follow the plan, with a management dashboard last.",
        capabilities: ["Quotation assistance", "Stock visibility", "Production tracking"],
      },
      {
        status: "engagement",
        icon: "crane",
        title: "Construction project intelligence",
        sector: "Construction company",
        problem:
          "Quotations and project documents prepared by hand, with site reports and updates scattered across teams and projects.",
        solution:
          "AI used in everyday project work, and reusable tools for drafting quotations, compiling site reports and preparing project documents.",
        capabilities: ["Site reporting", "Project documents", "Progress monitoring"],
      },
      {
        status: "engagement",
        icon: "sofa",
        title: "Furniture loading planning",
        sector: "Sofa manufacturer and exporter",
        problem:
          "Container loading software from 2011 couldn't plan by sofa set: 25 sets ordered, only 21 fitted. The stacking rules were known only to the original R&D staff.",
        solution:
          "Loading rules and SOPs written as AI Skills any staff member can use, and a standalone set-based loading checker alongside the existing software.",
        capabilities: ["Set-based loading checks", "Operational rules", "Daily briefings"],
      },
      {
        status: "capability",
        icon: "messages",
        title: "AI customer service",
        sector: "Any business with high enquiry volume",
        problem:
          "Enquiries arrive on WhatsApp at all hours, the same questions get answered again and again, and good leads wait too long for a reply.",
        solution:
          "An assistant that answers from your own information, qualifies leads and escalates to a person with the full conversation.",
        capabilities: ["WhatsApp enquiries", "Lead qualification", "Human escalation"],
      },
      {
        status: "capability",
        icon: "receipt",
        title: "Intelligent document processing",
        sector: "Finance, procurement and admin teams",
        problem:
          "Invoices, purchase orders and receipts keyed in by hand, with errors found only at month end.",
        solution:
          "Documents read automatically, checked against your records, and posted to your accounting system, with anything unusual sent for review.",
        capabilities: ["Data extraction", "Validation", "Accounting integration"],
      },
    ],
  },

  products: {
    eyebrow: "Products",
    title: "Our Technology Products",
    intro:
      "Alongside client work, we're turning the problems we see again and again into products. Both are in development, and early users help shape them.",
    badge: "In development",
    demoNote: "Illustrative example, not real companies or data",
    featuresLabel: "What it does",
    items: [
      {
        id: "leads",
        icon: "target",
        title: "Lead Intelligence",
        /** Shown above the title. Change to e.g. "Available now" once it's ready. */
        status: "In development",
        tagline: "Your next customers, found, scored and ready to contact.",
        text: "Tell it who you sell to. Every day it searches public business sources for companies that match, collects their published business contact details, and tells you who to call first and why. No more buying stale lists or spending Monday mornings on Google.",
        features: [
          {
            icon: "search",
            title: "Finds leads on its own",
            text: "Describe your ideal customer by industry, state and size. It scans business directories, company websites, map listings and job posts for matches, daily.",
          },
          {
            icon: "addressBook",
            title: "Gets the contact details",
            text: "Company phone, business email, website and address, plus the decision-maker's name and role where they're published.",
          },
          {
            icon: "gauge",
            title: "Scores every lead, with reasons",
            text: "A fit score you can read: hiring admin staff, opening a new branch, a website that still says 2019. Call the hottest first.",
          },
          {
            icon: "messages",
            title: "Writes the first message",
            text: "A personalised WhatsApp or email opener in English, Bahasa Malaysia or Mandarin. Nothing is sent until you approve it.",
          },
          {
            icon: "kanban",
            title: "Tracks every follow-up",
            text: "New, contacted, replied, meeting, won. Reminders on WhatsApp so no lead goes cold.",
          },
          {
            icon: "shield",
            title: "Built with PDPA in mind",
            text: "Published business contacts only, with a record of where each one came from and an easy way to remove anyone.",
          },
        ],
        cta: "Ask about early access to Lead Intelligence",
      },
      {
        id: "tracking",
        icon: "radar",
        title: "AI Tracking Agent",
        /** Shown above the title. Change to e.g. "Available now" once it's ready. */
        status: "In development",
        tagline: "Know a job is slipping while there's still time to fix it.",
        text: "For manufacturing, construction and interior design. It follows every job from order to handover: production steps, materials and site progress. When something falls behind, it tells the right person on WhatsApp before the delay becomes a loss.",
        features: [
          {
            icon: "brandWhatsapp",
            title: "Reads updates where they happen",
            text: "Site photos and messages in WhatsApp groups, Excel trackers and orders in your accounting system. Nobody fills in a new app.",
          },
          {
            icon: "timeline",
            title: "Compares against the plan",
            text: "Each job has its steps and dates. The agent knows what should be done by today, and what actually is.",
          },
          {
            icon: "alert",
            title: "Spots risk early",
            text: "Materials not ordered in time, a step running late, a supplier gone quiet: flagged days before they hit the handover date.",
          },
          {
            icon: "bell",
            title: "Alerts the right person",
            text: "A WhatsApp message to the purchaser, supervisor or boss, with what's wrong and the suggested next step.",
          },
          {
            icon: "report",
            title: "A daily summary for the boss",
            text: "Every evening: jobs on track, jobs at risk, and what needs a decision tomorrow.",
          },
        ],
        cta: "Ask about early access to the AI Tracking Agent",
      },
      {
        id: "receipts",
        icon: "receipt",
        title: "Receipt Bot",
        /** Shown above the title. Change to e.g. "Available now" once it's ready. */
        status: "In development",
        tagline: "Snap a receipt on Telegram. It's already in your books.",
        text: "No more shoeboxes of faded receipts at month end. Staff send a photo to a Telegram bot. AI reads it, sorts it and saves it to your expense sheet or accounting system, with the original image kept for audit.",
        features: [
          {
            icon: "brandTelegram",
            title: "Works in Telegram",
            text: "Nothing new to install. Staff snap a photo or forward a PDF invoice to the bot, from anywhere.",
          },
          {
            icon: "receipt",
            title: "Reads every field",
            text: "Supplier, date, receipt number, amount, SST and payment method, from printed, handwritten or e-invoice receipts in English, BM or Chinese.",
          },
          {
            icon: "database",
            title: "Files it for you",
            text: "Sorted into your expense categories and saved to Google Sheets, Excel or your accounting system, with the image linked.",
          },
          {
            icon: "alert",
            title: "Catches problems",
            text: "Duplicate receipts, blurry photos and amounts over a claim limit are flagged and sent back to the right person.",
          },
          {
            icon: "report",
            title: "Month end in one message",
            text: "Type /summary to get spending by category, by staff member or by project, ready for your accountant.",
          },
        ],
        cta: "Ask about early access to Receipt Bot",
      },
    ],
    /** Sample data for the live demos. Fictional, and labelled as such on the page. */
    leadDemo: {
      title: "Lead Intelligence",
      search: "Manufacturers · Johor · 20–200 staff",
      found: "leads found today",
      leads: [
        {
          name: "Precision parts maker",
          place: "Senai",
          score: 92,
          signal: "Hiring 3 admin staff",
          phone: "+60 7-5•• ••••",
          email: "sales@••••.my",
          person: "Operations Director",
        },
        {
          name: "Furniture exporter",
          place: "Muar",
          score: 86,
          signal: "New warehouse opening",
          phone: "+60 6-9•• ••••",
          email: "info@••••.com.my",
          person: "Managing Director",
        },
        {
          name: "Packaging plant",
          place: "Pasir Gudang",
          score: 74,
          signal: "Website last updated 2019",
          phone: "+60 7-2•• ••••",
          email: "admin@••••.my",
          person: "Purchasing Manager",
        },
        {
          name: "Construction firm",
          place: "Iskandar Puteri",
          score: 63,
          signal: "Posted 2 new tenders",
          phone: "+60 7-3•• ••••",
          email: "enquiry@••••.my",
          person: "Project Manager",
        },
      ],
      draftLabel: "Draft opener · waiting for your approval",
      draft:
        "Hi Mr Tan, saw you're hiring admin staff in Senai. We help manufacturers cut order and invoice data entry with AI. Worth a 15-minute chat this week?",
    },
    trackDemo: {
      title: "AI Tracking Agent",
      today: "Today · Day 38",
      jobs: [
        { name: "Furnace build F-12", step: "Assembly", progress: 82, plan: 84, status: "ok" },
        {
          name: "Condo fit-out, Level 7",
          step: "Glass panels",
          progress: 40,
          plan: 65,
          status: "risk",
        },
        { name: "Sofa order, 25 sets", step: "Upholstery", progress: 70, plan: 72, status: "ok" },
        {
          name: "Warehouse racking",
          step: "Steel delivery",
          progress: 30,
          plan: 50,
          status: "watch",
        },
      ],
      statusLabels: { ok: "On track", watch: "Watch", risk: "At risk" },
      alertTitle: "Alert sent on WhatsApp",
      alertTo: "To: Site supervisor, Purchasing",
      alert:
        "Glass panels for Level 7 aren't ordered yet. Order by Friday or installation slips about 6 days past handover.",
    },
    receiptDemo: {
      title: "Receipt Bot",
      status: "bot · online",
      photo: "receipt.jpg",
      reading: "Reading receipt…",
      fields: [
        { label: "Supplier", value: "Hardware shop, Skudai" },
        { label: "Date", value: "12 Dec 2026" },
        { label: "Total", value: "RM 486.50" },
        { label: "SST", value: "RM 27.54" },
        { label: "Category", value: "Site materials" },
      ],
      saved: "Saved to Expenses · Dec 2026 · row 214",
      command: "/summary",
      summaryTitle: "December so far",
      summary: [
        { label: "Site materials", value: 4820, display: "RM 4,820" },
        { label: "Fuel & toll", value: 1310, display: "RM 1,310" },
        { label: "Meals", value: 640, display: "RM 640" },
      ],
    },
    interest: "Interested in early access? Message us on WhatsApp.",
  },

  /** Compact training block on the home page. Full details live on /training. */
  manufacturing: {
    eyebrow: "Manufacturing AI",
    title: "AI built for Malaysian manufacturers",
    body: "Quotations, stock and production know-how often live in spreadsheets, WhatsApp groups and a few experienced people. We turn that into AI tools your team uses every day, starting with the workflow that costs you the most time.",
    proof:
      "Two of our three featured client engagements are with manufacturers: an aluminium furnace maker and a sofa exporter. We visit factories across Johor.",
    points: [
      {
        title: "Quotations from past jobs",
        text: "Draft quotes from past prices and current stock, checked by your salesperson.",
      },
      {
        title: "Production tracking",
        text: "Jobs tracked against plan, with delays flagged before they become late deliveries.",
      },
      {
        title: "Know-how as AI tools",
        text: "Costing, loading and stacking rules any staff member can use, not just one expert.",
      },
    ],
    cta: { label: "Manufacturing AI solutions", href: "/manufacturing-ai" },
    more: { label: "What can an AI agent handle today?", href: "/guides/what-can-ai-agents-do" },
  },

  enablement: {
    eyebrow: "Adoption & training",
    title: "Technology Implementation & Team Enablement",
    body: "We help your team adopt and operate the systems we build. Corporate AI training is available through Codencode Academy, an HRD Corp registered training provider, with eligible programmes subject to applicable scheme terms and approval.",
    points: [
      "Onboarding in English, Bahasa Malaysia or Mandarin",
      "Technical handover and documentation",
      "Corporate AI programmes through Codencode Academy",
    ],
    cta: { label: "Explore Corporate Training", href: "https://codencode.my/" },
    more: { label: "See programmes and trainers", href: "/training" },
  },

  training: {
    eyebrow: "Codencode Academy",
    title: "Corporate AI Training through Codencode Academy",
    body: [
      "Our sister company, Codencode Academy, is an HRD Corp registered training provider. Every programme starts from your team's real files, tools and bottlenecks, and each one ends with something that works.",
      "Training is delivered and invoiced by Codencode Academy. CNC Intelligence's consulting and software development services are separate and are not HRD Corp claimable.",
    ],
    languages: ["English", "中文 Mandarin", "Bahasa Malaysia"],
    /** Facts from the Codencode Academy company profile. Update the numbers there first. */
    facts: [
      { value: "150", label: "staff trained to date" },
      { value: "6", label: "corporate programmes" },
      { value: "3", label: "teaching languages" },
    ],
    hrd: {
      title: "HRD Corp claimable, no upfront payment",
      note: "For eligible Malaysian employers, subject to scheme terms and programme approval.",
      steps: [
        {
          title: "We quote",
          text: "You get a quotation, course content and trainer profile ready for your HRD Corp application.",
        },
        {
          title: "You apply",
          text: "Submit under SBL-Khas, using the documents we prepare for you.",
        },
        {
          title: "We claim",
          text: "After training, we claim the fee directly from HRD Corp.",
        },
      ],
    },
    /** Photo beside the training text (public/photos/training.jpg). Hidden if the file is missing. */
    photo: {
      src: "/photos/training.jpg",
      alt: "A small group learning together around a laptop in a workshop",
      caption: "Hands-on, in your team's language",
      accent: "lime",
    },
    programmesTitle: "Six programmes, each with a working deliverable",
    leavesWith: "Your team leaves with",
    programmes: [
      {
        code: "CCA-001",
        title: "AI for Workplace Productivity",
        length: "1 day · 7 h",
        deliverable: "AI Workplace Productivity Toolkit",
      },
      {
        code: "CCA-002",
        title: "AI Strategy for Management & C-Suite",
        length: "1 day · 7 h",
        deliverable: "90-Day AI Adoption Roadmap",
      },
      {
        code: "CCA-003",
        title: "AI Automation & Business Process Optimisation",
        length: "2 days · 14 h",
        deliverable: "Automation prototype and 30-day implementation plan",
      },
      {
        code: "CCA-004",
        title: "AI Agents & Vibe Coding for Business",
        length: "2 days · 14 h",
        deliverable: "Functional business application prototype",
      },
      {
        code: "CCA-005",
        title: "AI for Sales & Digital Marketing",
        length: "2 days · 14 h",
        deliverable: "AI-assisted marketing campaign toolkit",
      },
      {
        code: "CCA-006",
        title: "AI for HR & Recruitment Automation",
        length: "2 days · 14 h",
        deliverable: "HR automation prototype and implementation checklist",
      },
    ],
    formats:
      "In-house at your premises, live online, or a workshop built around one department. Formats run from a 4-hour discovery workshop to a 2-day bootcamp, plus owner coaching and implementation support.",
    trainersTitle: "Practitioners who teach in three languages",
    trainers: [
      {
        initials: "SK",
        name: "Sasha Khoo",
        role: "Lead Trainer & Managing Director",
        note: "Leads corporate AI programmes and client consultations",
      },
      {
        initials: "LZ",
        name: "Lee Zi Qian",
        role: "Python & ML Trainer",
        note: "BSc (Hons) Computer Science, Asia Pacific University",
      },
      {
        initials: "NA",
        name: "Nurin Aisyah Najwa",
        role: "AI & Coding Trainer",
        note: "BSc Computer Science (Artificial Intelligence), Universiti Kebangsaan Malaysia",
      },
      {
        initials: "DT",
        name: "Darren Teoh",
        role: "Data Science Trainer",
        note: "MSc Data Science, Universiti Sains Malaysia",
      },
      {
        initials: "TR",
        name: "Tan Rou Ka",
        role: "Python Trainer",
        note: "Python courses for adults and young learners",
      },
    ],
    cta: { label: "Explore Corporate Training", href: "https://codencode.my/" },
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's Discuss Your Next Business Challenge",
    intro:
      "WhatsApp is the fastest way to reach us. Pick a topic and we'll reply within one working day to arrange a free consultation.",
    whatsapp: {
      title: "What do you need help with?",
      hint: "Opens WhatsApp with a message ready to send. Add a line about your business if you like.",
      /** Each option opens WhatsApp with its `message` pre-filled. */
      options: [
        {
          icon: "compass",
          label: "AI consulting",
          message:
            "Hi CNC Intelligence, I'd like a free consultation about AI consulting and strategy for my business.",
        },
        {
          icon: "code",
          label: "Custom software development",
          message:
            "Hi CNC Intelligence, I'd like a free consultation about custom software development for my business.",
        },
        {
          icon: "robot",
          label: "AI agents",
          message:
            "Hi CNC Intelligence, I'd like a free consultation about an AI agent for my business.",
        },
        {
          icon: "rocket",
          label: "Digital transformation",
          message:
            "Hi CNC Intelligence, I'd like a free consultation about workflow automation for my business.",
        },
        {
          icon: "database",
          label: "System integration",
          message:
            "Hi CNC Intelligence, I'd like a free consultation about data and system integration for my business.",
        },
        {
          icon: "school",
          label: "Corporate training referral",
          message:
            "Hi CNC Intelligence, I'm interested in corporate AI training through Codencode Academy for my team.",
        },
      ],
      cta: "Chat on WhatsApp",
      defaultMessage: "Hi CNC Intelligence, I'd like to book a free AI consultation.",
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
        q: "What does CNC Intelligence do?",
        a: "CNC Intelligence is an AI consulting and technology development company based in Johor Bahru, Malaysia, serving businesses across Malaysia and Singapore. We consult, design, develop, integrate and support technology: AI consulting and strategy, custom software development, AI agents, business process automation, and data and system integration. Corporate AI training is provided separately by our sister company, Codencode Academy.",
      },
      {
        q: "Can CNC Intelligence develop custom business software?",
        a: "Yes. We design and develop business applications around how your organisation works, such as internal platforms, management portals, CRM systems, dashboards and workflow applications. Each project starts with requirements and scope, and we agree deliverables, testing and handover before development begins.",
      },
      {
        q: "What is the difference between AI consulting and AI development?",
        a: "AI consulting decides what is worth doing: we assess your workflows, data and readiness, prioritise use cases and produce an implementation roadmap. AI development builds it: agents, assistants, document processing or AI features inside your software. Many clients start with consulting and move to development for the highest-value use case.",
      },
      {
        q: "Can you integrate AI with our existing business systems?",
        a: "Usually, yes. We connect AI and software to WhatsApp, email, spreadsheets, accounting platforms and ERP systems through supported APIs or authorised exports. Compatibility depends on what each system allows, so we confirm feasibility during discovery before committing to an approach.",
      },
      {
        q: "Do you serve businesses in Malaysia and Singapore?",
        a: "Yes. We are based in Johor Bahru, next to Singapore, and work with businesses across Malaysia and in Singapore. Discovery, design and most development run remotely, and we meet on-site when a project needs it.",
      },
      {
        q: "How are projects scoped and priced?",
        a: "We scope each project after a free consultation or AI audit, then quote based on the work involved, the systems to connect and the support you need. As a guide, a first AI prototype typically costs RM8,000–15,000 and takes 1–2 weeks; a full roll-out takes 3–8 weeks and is quoted after the prototype. Larger systems can be phased, and the final price and timeline are agreed before work starts.",
      },
      {
        q: "Is the free AI audit really free?",
        a: "Yes. It costs nothing and comes with no obligation. It is a 45-minute session, online or at your office anywhere in Malaysia or Singapore, followed by a short written report with your top three AI opportunities, a rough cost and timeline for each, and quick wins you can start on straight away.",
      },
      {
        q: "How do you handle business data and privacy?",
        a: "We design systems with Malaysia's Personal Data Protection Act 2010 and Singapore's Personal Data Protection Act 2012 in mind. We keep data in your own accounts where possible, give each workflow only the access it needs, and agree data handling with you before we start.",
      },
      {
        q: "Is corporate training available through Codencode Academy?",
        a: "Yes. Corporate AI training is delivered by our sister company, Codencode Academy (codencode.my), an HRD Corp registered training provider. Eligible Malaysian employers may be able to claim eligible programmes, subject to scheme terms and approval. CNC Intelligence's consulting and software development services are separate and are not HRD Corp claimable.",
      },
      {
        q: "Which languages do you work in?",
        a: "English, Bahasa Malaysia and Mandarin. We can also build assistants and agents that work in all three.",
      },
    ],
  },

  footer: {
    tagline:
      "Intelligence. Engineered. AI consulting and custom software development for Malaysia and Singapore.",
    servicesTitle: "Services",
    training: "Corporate training",
    copyright: "CNC Technology & Solution · CNC Intelligence by Code N Code",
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
