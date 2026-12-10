/**
 * Service pages (one static page per service at /<slug>).
 * Same shape as the landing pages, plus deliverables and a process.
 * Keep facts accurate: capabilities are subject to discovery and feasibility,
 * and timelines and costs always depend on scope.
 */
import type { LandingPage } from "./landing";

export type ServicePage = LandingPage & {
  /** Short name used in cards and links. */
  name: string;
  icon: string;
  whoTitle: string;
  who: string[];
  deliverablesTitle: string;
  deliverables: string[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
};

const steps = (design: string, develop: string, deploy: string): ServicePage["steps"] => [
  {
    title: "Consult",
    text: "A free consultation to understand your objectives, current workflows, constraints and what success looks like.",
  },
  { title: "Design", text: design },
  { title: "Develop", text: develop },
  { title: "Deploy", text: deploy },
  {
    title: "Optimise",
    text: "Handover, support and improvements as agreed, so the solution keeps up with how your business changes.",
  },
];

export const servicePages: ServicePage[] = [
  {
    slug: "ai-consulting",
    name: "AI Consulting & Strategy",
    icon: "compass",
    metaTitle: "AI Consulting & Strategy in Malaysia & Singapore",
    description:
      "AI consulting from Johor Bahru: find high-value AI opportunities, assess readiness, prioritise use cases and get a practical implementation roadmap.",
    eyebrow: "AI Consulting & Strategy",
    h1: "AI Consulting & Strategy",
    intro: [
      "AI consulting helps you decide where AI is worth investing in, and where it isn't. We look at how your business actually runs, identify the opportunities with real commercial value, and turn them into a roadmap your team can act on.",
      "We work with business owners, C-suite leaders and operations managers across Malaysia and Singapore, from our base in Johor Bahru.",
    ],
    whoTitle: "Who it helps",
    who: [
      "Owners and directors who hear a lot about AI but want a clear, commercially grounded view of what it means for their business",
      "Operations and finance leaders with processes that depend on manual data entry, spreadsheets and chasing updates",
      "Organisations that have tried AI tools informally and want a structured, safer approach",
    ],
    highlightsTitle: "Typical use cases",
    highlights: [
      {
        title: "Opportunity assessment",
        text: "Map the workflows that consume the most time or create the most risk, and estimate where AI, automation or better software would help.",
      },
      {
        title: "Readiness and feasibility",
        text: "Review your data, systems, people and processes to judge what is feasible now and what needs to be in place first.",
      },
      {
        title: "Use-case prioritisation",
        text: "Rank opportunities by value, effort and risk, so the first project earns its keep and builds confidence.",
      },
      {
        title: "Tool and vendor evaluation",
        text: "Compare off-the-shelf tools with custom development, and recommend what fits your budget and systems.",
      },
    ],
    deliverablesTitle: "What you receive",
    deliverables: [
      "Workflow assessment of the areas in scope",
      "Prioritised AI opportunities with reasoning",
      "Recommendations on tools, build or buy",
      "Scope for the first project",
      "A practical implementation roadmap",
    ],
    stepsTitle: "How a consulting engagement runs",
    steps: steps(
      "We agree the questions to answer, the workflows to review and who we need to speak to.",
      "Workshops and interviews with your team, a review of documents and systems, then analysis of the options.",
      "We present findings and the roadmap to your leadership team, and agree next steps.",
    ),
    bodyTitle: "Cost and timeline",
    body: [
      "Many engagements start with the free 45-minute AI audit, which gives you a short written report with your top three opportunities. A deeper consulting engagement is quoted after that conversation, based on the number of departments and workflows in scope.",
      "Timelines depend on scope and how quickly we can meet the people involved. We agree them with you before work starts.",
    ],
    faq: [
      {
        q: "What is the difference between AI consulting and AI development?",
        a: "AI consulting decides what is worth doing: we assess workflows, data and readiness, prioritise use cases and produce a roadmap. AI development builds it. Many clients start with consulting and then move to development for the highest-value use case, but you are free to take the roadmap elsewhere.",
      },
      {
        q: "Do we need clean data before we start?",
        a: "No. Part of the assessment is understanding what data you have and its condition. If data quality is a blocker, the roadmap will say so and suggest how to fix it.",
      },
      {
        q: "Will you recommend AI even when it isn't the right answer?",
        a: "No. Sometimes the better answer is a simpler process, a spreadsheet template or an existing tool. We say so.",
      },
    ],
    ctaTitle: "Start with a free AI consultation",
    ctaText:
      "45 minutes, online or at your office, with a written summary of your top opportunities.",
    ctaLabel: "Book a free AI consultation",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like a free AI consultation about AI strategy for my business.\n\nCompany:\nIndustry:",
  },
  {
    slug: "software-development",
    name: "Custom AI & Software Development",
    icon: "code",
    metaTitle: "Custom AI & Software Development in Malaysia",
    description:
      "Custom AI and business software from Johor Bahru: internal platforms, portals, CRM systems, dashboards and AI-powered workflow applications built around you.",
    eyebrow: "Custom AI & Software Development",
    h1: "Custom AI & Software Development",
    intro: [
      "Off-the-shelf software often fits the average business, not yours. We design and develop business applications around your operations: internal platforms, management portals, CRM systems, dashboards and workflow applications.",
      "Projects start from your real processes and documents, and we agree requirements, scope, testing and handover before development begins.",
    ],
    whoTitle: "Who it helps",
    who: [
      "Businesses running key operations on spreadsheets, WhatsApp groups and paper forms",
      "Teams whose existing software can't handle the way they quote, plan, produce or deliver",
      "Management who need one reliable view of orders, projects, stock or performance",
    ],
    highlightsTitle: "What we build",
    highlights: [
      {
        title: "Internal platforms and portals",
        text: "Order, job and project management systems, approval workflows and staff portals.",
      },
      {
        title: "CRM and sales systems",
        text: "Lead, quotation and customer tracking designed around your sales process.",
      },
      {
        title: "Dashboards and reporting",
        text: "Live views of operations, finance or projects, drawn from the systems you already use.",
      },
      {
        title: "Workflow applications",
        text: "Forms, checklists, inspections and requests that replace paper and chat threads, with AI features where they help.",
      },
    ],
    deliverablesTitle: "What you receive, as agreed in scope",
    deliverables: [
      "Requirements and scope",
      "Application design and user flows",
      "Working software",
      "Testing with your team",
      "Deployment and handover documentation",
    ],
    stepsTitle: "How a software project runs",
    steps: steps(
      "We document requirements, design the screens and data, and agree architecture, security and scope.",
      "We build in stages and show you working software early, so feedback shapes the product.",
      "Acceptance testing with your users, data migration where needed, and roll-out.",
    ),
    bodyTitle: "Cost and timeline",
    body: [
      "Cost depends on the number of users, screens, integrations and the level of support you need. We quote after a free consultation, and can split larger systems into phases so you see value before committing to the whole build.",
      "As a guide, a first working prototype often takes 1–2 weeks and a full roll-out 3–8 weeks, but every project is different and we agree the timeline with you before work starts.",
    ],
    faq: [
      {
        q: "Can CNC Intelligence develop custom business software?",
        a: "Yes. We design and develop business applications such as internal platforms, management portals, CRM systems, dashboards and workflow applications, from requirements through testing and handover.",
      },
      {
        q: "Who owns the software?",
        a: "Ownership, licensing and hosting are agreed in the proposal before development starts.",
      },
      {
        q: "Can it connect to our accounting system or ERP?",
        a: "Often, through supported APIs or authorised exports. We confirm what each system allows during discovery before committing to an approach.",
      },
    ],
    ctaTitle: "Tell us what your team needs",
    ctaText: "A free consultation to understand the workflow and outline a practical scope.",
    ctaLabel: "Book a free consultation",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to discuss custom software development for my business.\n\nCompany:\nWhat we need:",
  },
  {
    slug: "ai-agents-automation",
    name: "AI Agents & Intelligent Automation",
    icon: "robot",
    metaTitle: "AI Agents & Intelligent Automation in Malaysia",
    description:
      "AI agents and intelligent automation from Johor Bahru: assistants, document processing and automated workflows across sales, finance, HR and operations.",
    eyebrow: "AI Agents & Intelligent Automation",
    h1: "AI Agents & Intelligent Automation",
    intro: [
      "An AI agent reads incoming information, decides what to do using your rules and a language model, and takes an action, with a person reviewing what matters. We develop AI-powered applications, knowledge assistants, document processing systems and multilingual agents.",
      "We combine agents with process automation across sales, finance, HR, procurement, manufacturing and operations: rules and APIs where they are enough, AI where reading or judgement is needed, with exception handling and monitoring throughout. Agents work in English, Bahasa Malaysia and Mandarin.",
    ],
    whoTitle: "Who it helps",
    who: [
      "Teams answering the same questions from customers or staff every day",
      "Finance, procurement and admin teams processing invoices, orders and forms by hand",
      "Organisations whose know-how sits in SOPs, price lists and a few experienced people",
    ],
    highlightsTitle: "Typical use cases",
    highlights: [
      {
        title: "Knowledge assistants",
        text: "Answers from your own SOPs, policies and price lists, with sources, for staff or customers.",
      },
      {
        title: "Document processing",
        text: "Read invoices, purchase orders, delivery orders and forms, extract the fields and check them against your records.",
      },
      {
        title: "Customer enquiry agents",
        text: "Handle routine WhatsApp or email enquiries, qualify leads and hand over to a person when needed.",
      },
      {
        title: "Workflow automation",
        text: "Orders, approvals, reminders and reports moved between systems automatically, with exceptions routed to the right person.",
      },
    ],
    deliverablesTitle: "What you receive",
    deliverables: [
      "Configured or custom-built agents",
      "Human review steps for important decisions",
      "Evaluation against your real examples",
      "Mapped workflows and automation implementation",
      "Exception handling, monitoring and integration documentation",
    ],
    stepsTitle: "How an AI agent project runs",
    steps: steps(
      "We define what the agent should do, what it must never do, where a person reviews its work, and how we will measure it.",
      "We build and test against real examples from your business, and tune until the results are reliable enough to use.",
      "We connect the agent to your channels and systems, monitor early use closely and adjust.",
    ),
    bodyTitle: "Cost and timeline",
    body: [
      "Cost depends on the number of tasks, channels and systems involved, and on the volume of work the agent handles. Running costs for AI models are estimated up front and depend on usage.",
      "A first prototype on your own examples often takes 1–2 weeks; production roll-out depends on scope and integrations and is agreed with you.",
    ],
    faq: [
      {
        q: "Will the agent make decisions without anyone checking?",
        a: "Only where you decide it should. We design review steps for anything with financial, legal or customer impact, and the agent hands over when it is unsure.",
      },
      {
        q: "Can it work in Bahasa Malaysia and Mandarin?",
        a: "Yes. We build and test agents in English, Bahasa Malaysia and Mandarin, including mixed-language messages common in Malaysia.",
      },
      {
        q: "Where is our data kept?",
        a: "We keep data in your own accounts where possible and agree data handling with you before we start. Details depend on the AI services chosen.",
      },
    ],
    ctaTitle: "Find out what an agent could take on",
    ctaText: "Bring a few real examples to a free consultation and we'll assess feasibility.",
    ctaLabel: "Book a free consultation",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to discuss AI agents and automation for my business.\n\nCompany:\nTask to automate:",
  },
  {
    slug: "system-integration",
    name: "Enterprise System Integration",
    icon: "database",
    metaTitle: "Enterprise System Integration in Malaysia",
    description:
      "Connect business applications, databases, spreadsheets, accounting platforms and ERP systems through supported APIs or authorised exports, with reporting.",
    eyebrow: "Enterprise System Integration",
    h1: "Enterprise System Integration",
    intro: [
      "When systems don't talk to each other, people become the integration: copying, pasting and reconciling. We connect business applications, databases, spreadsheets, accounting platforms and ERP systems through supported APIs or authorised exports.",
      "Every integration includes data validation, so mismatches are caught before they reach your reports.",
    ],
    whoTitle: "Who it helps",
    who: [
      "Businesses re-entering the same data into accounting, inventory and sales systems",
      "Management teams that can't get one reliable number without asking three people",
      "Organisations preparing data for AI, dashboards or a new system",
    ],
    highlightsTitle: "Typical use cases",
    highlights: [
      {
        title: "Accounting and ERP links",
        text: "Move orders, invoices and stock data between your accounting platform or ERP and other systems.",
      },
      {
        title: "Spreadsheet consolidation",
        text: "Bring scattered Excel and Google Sheets files into one structured, validated source.",
      },
      {
        title: "Reporting and dashboards",
        text: "Combine data from several systems into reports and dashboards, where scoped.",
      },
      {
        title: "Data validation",
        text: "Checks that flag duplicates, missing fields and numbers that don't add up.",
      },
    ],
    deliverablesTitle: "What you receive",
    deliverables: [
      "Integration design",
      "Data mapping and validation rules",
      "Working integrations",
      "Reporting and dashboards, where scoped",
      "Documentation for maintenance",
    ],
    stepsTitle: "How an integration project runs",
    steps: steps(
      "We review each system's available APIs or export options, map the data and agree the integration design and security.",
      "We build and test the integration with real data, including validation and error handling.",
      "We switch on, monitor data quality and confirm reports match your records.",
    ),
    bodyTitle: "Cost and timeline",
    body: [
      "Cost depends on the number of systems, the volume of data and what each system allows. Compatibility is confirmed during discovery; we don't guarantee an integration until we have checked it.",
      "Timelines are agreed after discovery and depend on scope and access to each system.",
    ],
    faq: [
      {
        q: "Can you integrate AI with our existing business systems?",
        a: "Usually, yes, through supported APIs or authorised exports. What is possible depends on each system, so we confirm feasibility during discovery before committing to an approach.",
      },
      {
        q: "Do you need our system passwords?",
        a: "We use dedicated, limited-access accounts or API keys set up with you, and only the access each integration needs.",
      },
      {
        q: "What if a system has no API?",
        a: "There may be other routes, such as scheduled exports or reports. We'll tell you plainly if a reliable integration isn't possible.",
      },
    ],
    ctaTitle: "Which systems need to talk to each other?",
    ctaText: "Tell us in a free consultation and we'll check what's possible.",
    ctaLabel: "Book a free consultation",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to discuss connecting our business systems.\n\nCompany:\nSystems:",
  },
  {
    slug: "digital-transformation",
    name: "Business Digital Transformation",
    icon: "rocket",
    metaTitle: "Business Digital Transformation in Malaysia",
    description:
      "Move from paper, spreadsheets and chat threads to connected digital operations, with a phased plan, new systems and the change management to make it stick.",
    eyebrow: "Business Digital Transformation",
    h1: "Business Digital Transformation",
    intro: [
      "Digital transformation is not one big system. It is moving the way your business runs, step by step, from paper, spreadsheets and chat threads to connected digital operations that give you reliable information and room to grow.",
      "We plan the change in phases, build or connect the systems each phase needs, and support your people through onboarding, handover and adoption. Formal corporate AI training is available through our sister company, Codencode Academy.",
    ],
    whoTitle: "Who it helps",
    who: [
      "Growing businesses whose processes still depend on paper, Excel files and a few key people",
      "Companies running old software that no longer fits how they operate",
      "Leadership teams that want a clear, phased plan rather than one risky big-bang project",
    ],
    highlightsTitle: "What it covers",
    highlights: [
      {
        title: "Digitising core processes",
        text: "Replace paper forms, manual logs and chat-based approvals with structured digital workflows.",
      },
      {
        title: "Modernising legacy systems",
        text: "Replace or work alongside outdated software, keeping your data and the know-how built into it.",
      },
      {
        title: "Connected operations",
        text: "Sales, production, logistics and finance working from the same information, with dashboards for management.",
      },
      {
        title: "Change management and adoption",
        text: "Onboarding, technical handover and champions in each team, in English, Bahasa Malaysia or Mandarin.",
      },
    ],
    deliverablesTitle: "What you receive",
    deliverables: [
      "Current-state review and phased transformation plan",
      "New or connected systems for each phase, as scoped",
      "Roll-out and communication plan",
      "Onboarding sessions and handover documentation",
      "Post-launch reviews, as agreed",
    ],
    stepsTitle: "How a transformation programme runs",
    steps: steps(
      "We review how the business runs today, agree priorities and break the change into phases with clear outcomes.",
      "Each phase delivers working systems: built, integrated or configured, and tested with the people who will use them.",
      "We roll out phase by phase, support users through the change and confirm each phase is working before the next.",
    ),
    bodyTitle: "Cost, timeline and training",
    body: [
      "Transformation is phased, so cost and timeline are agreed per phase after a free consultation. You see results from the first phase before committing to the next.",
      "Corporate AI training is delivered by Codencode Academy (codencode.my), an HRD Corp registered training provider; eligible programmes may be claimable subject to scheme terms and approval. CNC Intelligence's consulting and development services are separate and are not HRD Corp claimable.",
    ],
    faq: [
      {
        q: "Where should a digital transformation start?",
        a: "Usually with the process that causes the most delays, errors or management blind spots. The free AI consultation is a practical way to find it.",
      },
      {
        q: "Do we have to replace all our systems?",
        a: "No. We often keep what works, connect it, and replace only what holds the business back.",
      },
      {
        q: "Is corporate training available through Codencode Academy?",
        a: "Yes. Codencode Academy, our sister company, provides corporate AI training and is an HRD Corp registered training provider. Eligible programmes may be claimable, subject to scheme terms and approval.",
      },
    ],
    ctaTitle: "Plan your next phase",
    ctaText: "A free consultation to review where you are today and what to change first.",
    ctaLabel: "Book a free consultation",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to discuss digital transformation for my business.\n\nCompany:\nIndustry:",
  },
];

export function getService(slug: string): ServicePage | undefined {
  return servicePages.find((p) => p.slug === slug);
}
