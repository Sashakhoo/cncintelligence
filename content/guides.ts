/**
 * Buyer guides (SEO / AEO / GEO). One static page per guide at /guides/<slug>.
 * Structure: TL;DR, then H2 questions that each open with a direct answer,
 * followed by a self-contained fact block (about 40–75 words) that an AI
 * assistant can quote on its own. Then a comparison table, use cases and FAQ.
 * Keep facts accurate: no invented prices, clients, results or statistics.
 */

export type Guide = {
  slug: string;
  /** <title>, under ~60 characters (site name appended). */
  metaTitle: string;
  description: string;
  /** The buyer's question, used as the H1. */
  h1: string;
  /** ISO date the guide was last reviewed. */
  updated: string;
  tldr: string;
  sections: { q: string; answer: string; facts: string }[];
  table: { title: string; caption: string; head: string[]; rows: string[][] };
  useCasesTitle: string;
  useCases: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** Service page slugs to link to. */
  related: string[];
  ctaTitle: string;
  ctaText: string;
  whatsappMessage: string;
};

export const guides: Guide[] = [
  {
    slug: "custom-ai-development-cost-malaysia",
    metaTitle: "How Much Does Custom AI Development Cost in Malaysia?",
    description:
      "What custom AI development costs in Malaysia: a first prototype typically RM8,000–15,000 with CNC Intelligence, plus what drives the price and running costs.",
    h1: "How much does custom AI development cost in Malaysia?",
    updated: "2026-12-23",
    tldr: "With CNC Intelligence, a first custom AI prototype typically costs RM8,000–15,000 and takes 1–2 weeks. A full roll-out is quoted after the prototype, based on the systems to connect, the number of users and workflows, and the support you need. On top of the build, expect usage-based running costs for AI models and hosting. Starting with one workflow keeps the first investment small.",
    sections: [
      {
        q: "How much does a first AI prototype cost?",
        answer:
          "With CNC Intelligence, a first AI prototype typically costs RM8,000–15,000 and takes 1–2 weeks.",
        facts:
          "A prototype covers one workflow, such as drafting quotations or checking invoices, built and tested on your own real examples. It shows whether the approach works, how accurate it is and what a full roll-out would involve. The price within the range depends mainly on how many document types, data sources and rules the workflow has. The exact figure is agreed before work starts.",
      },
      {
        q: "What does a full roll-out cost?",
        answer:
          "It is quoted after the prototype, because it depends on integrations, users and support.",
        facts:
          "Moving from prototype to daily use usually adds connections to your accounting, ERP or messaging systems, user access and approval steps, monitoring, staff onboarding and documentation. A full roll-out typically takes 3–8 weeks. Larger systems can be split into phases, so each phase has its own price and you see results before committing to the next.",
      },
      {
        q: "What drives the price of a custom AI project?",
        answer:
          "Scope, integrations, data condition, languages and the level of review and support.",
        facts:
          "The main factors are the number of workflows and document types, how many systems must be connected and whether they offer APIs, how clean and consistent your data is, whether the system must work in English, Bahasa Malaysia and Mandarin, how many approval steps are needed, and the support period after launch. Simple, well-documented workflows cost less to build and to maintain.",
      },
      {
        q: "What are the ongoing running costs?",
        answer:
          "AI model usage and hosting, which rise and fall with how much work the system handles.",
        facts:
          "AI model providers charge by usage, so a system handling a few dozen documents a day costs far less to run than one handling thousands. Hosting, storage and any paid software the system relies on add to this. We estimate running costs before you commit, and design systems to keep them predictable, for example by using smaller models for simple steps.",
      },
      {
        q: "How does this compare with a chatbot subscription?",
        answer:
          "A subscription costs less to start; a custom system costs more upfront but is built around your own data and process.",
        facts:
          "Chatbot subscriptions in Malaysia are sold as monthly plans for common jobs such as answering FAQs and capturing leads. A custom AI system has a build cost but handles work specific to your business, such as quotations from past jobs. Compare both over 12 to 24 months, including the staff time saved and errors prevented, not only the monthly fee.",
      },
    ],
    table: {
      title: "Typical costs at a glance",
      caption: "Typical cost and timeline for a custom AI project with CNC Intelligence",
      head: ["Stage", "Typical cost", "Typical timeline", "What you get"],
      rows: [
        [
          "Free AI audit",
          "RM0",
          "45 minutes, report within 3 working days",
          "Top three AI opportunities, rough cost and timeline",
        ],
        [
          "First prototype",
          "RM8,000–15,000",
          "1–2 weeks",
          "One workflow built and tested on your real examples",
        ],
        [
          "Full roll-out",
          "Quoted after the prototype",
          "3–8 weeks",
          "Integrations, users, approvals, onboarding and handover",
        ],
        [
          "Running costs",
          "Usage-based, estimated up front",
          "Ongoing",
          "AI model usage, hosting and support as agreed",
        ],
      ],
    },
    useCasesTitle: "Ways to keep the cost under control",
    useCases: [
      {
        title: "Start with one workflow",
        text: "Pick the task with the clearest return and prove it before expanding.",
      },
      {
        title: "Bring real examples",
        text: "Past quotes, invoices or enquiries make the prototype faster to build and easier to test.",
      },
      {
        title: "Phase larger systems",
        text: "Split the project so each phase is affordable and delivers something usable.",
      },
      {
        title: "Use available funding",
        text: "Check grants and HRD Corp training funds that may cover part of the cost or the training around it.",
      },
    ],
    faq: [
      {
        q: "Is the RM8,000–15,000 range a fixed price?",
        a: "It is the typical range for a first prototype. We give you a fixed quote for your specific workflow after a free consultation, before any work starts.",
      },
      {
        q: "Are AI model costs included in the build price?",
        a: "Running costs are separate because they depend on usage. We estimate them before you commit, and accounts can be set up in your own name so you pay providers directly.",
      },
      {
        q: "Can we use a grant to pay for it?",
        a: "Possibly in part. The MSME Digital Grant MADANI covers up to RM5,000 for eligible services from appointed providers, and larger programmes open in rounds. See our guide to AI grants for Malaysian SMEs.",
      },
      {
        q: "Who is CNC Intelligence?",
        a: "CNC Intelligence, registered as CNC Technology & Solution, is an AI development and consulting company in Taman Mount Austin, Johor Bahru, serving businesses across Malaysia and Singapore.",
      },
    ],
    related: ["software-development", "ai-agents-automation", "ai-consulting"],
    ctaTitle: "Get a quote for your first prototype",
    ctaText: "Tell us the workflow in a free consultation and we'll give you a fixed price.",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like a quote for an AI prototype.\n\nCompany:\nWorkflow:",
  },
  {
    slug: "chatbot-vs-custom-ai-agent",
    metaTitle: "Chatbot Subscription vs Custom AI Agent (Malaysia)",
    description:
      "Should a Malaysian business pay for a chatbot subscription or build a custom AI agent? A plain comparison of cost, data, integration and when each makes sense.",
    h1: "Chatbot subscription or custom AI agent: which should your business choose?",
    updated: "2026-12-23",
    tldr: "Choose a chatbot subscription if you mainly need to answer common customer questions on WhatsApp or your website and your process is standard. Choose a custom AI agent if the work depends on your own data and systems, crosses departments, or needs rules and approvals specific to your business. Many businesses start with a subscription and move to a custom agent when they outgrow it.",
    sections: [
      {
        q: "What is the difference between a chatbot subscription and a custom AI agent?",
        answer:
          "A chatbot subscription is a ready-made tool you configure; a custom AI agent is built around your own workflow, data and systems.",
        facts:
          "Subscription chatbots are sold per month and handle common jobs such as answering FAQs, collecting leads and sending broadcasts on WhatsApp, Instagram or a website. A custom AI agent reads information, decides what to do using your rules, and takes actions in your systems, such as drafting a quotation from past jobs or checking an invoice against a purchase order, with a person approving important steps.",
      },
      {
        q: "When is a chatbot subscription enough?",
        answer:
          "When most conversations are repetitive questions and the answer doesn't depend on live data from your own systems.",
        facts:
          "Typical fits are retail, clinics, tuition centres and service businesses answering opening hours, prices, availability and booking questions. Setup is fast and costs are predictable. The limits show when answers need your stock, pricing history or customer records, when the conversation must trigger work in another system, or when your process doesn't match the tool's templates.",
      },
      {
        q: "When should you build a custom AI agent instead?",
        answer:
          "When the work relies on your own data and systems, spans several steps or departments, or needs your own approval rules.",
        facts:
          "Examples include quotations built from past jobs and current stock, document checking against accounting or ERP records, production and project tracking, and internal assistants that answer from your SOPs. A custom agent costs more to start, but it fits how your business actually runs, and the data and logic stay under your control. Where a process spans several roles, an agent-to-agent (A2A) design splits it between specialist agents.",
      },
      {
        q: "How do the costs compare?",
        answer:
          "Subscriptions are a predictable monthly fee; custom agents have a build cost plus running costs that depend on usage.",
        facts:
          "A subscription's total cost grows with seats, contacts or message volume. A custom agent has an upfront design and build cost, then AI model and hosting costs that rise and fall with how much work it handles. Compare both over 12 to 24 months, and include the staff time each saves, the cost of errors it prevents, and what it would cost to switch later.",
      },
      {
        q: "Can you start with a chatbot and move to a custom agent later?",
        answer: "Yes, and it is often the sensible path.",
        facts:
          "A subscription shows you what customers actually ask and which questions need a person. That record is useful input for a custom agent. When you plan the move, check that you can export conversation history and contacts from the subscription tool, and keep your FAQs, price lists and SOPs in documents you own rather than only inside the tool.",
      },
    ],
    table: {
      title: "Side-by-side comparison",
      caption: "Chatbot subscription compared with a custom AI agent",
      head: ["", "Chatbot subscription", "Custom AI agent"],
      rows: [
        [
          "Best for",
          "Common customer questions, leads, broadcasts",
          "Work that depends on your own data, systems and rules",
        ],
        [
          "Setup time",
          "Days",
          "A first prototype often takes 1–2 weeks; roll-out depends on scope",
        ],
        [
          "Cost model",
          "Monthly fee, rising with volume or seats",
          "Build cost (a first prototype typically RM8,000–15,000 with CNC Intelligence) plus usage-based running costs",
        ],
        [
          "Connects to your systems",
          "Limited to the tool's integrations",
          "Built to your accounting, ERP, spreadsheets or databases where they allow it",
        ],
        [
          "Your rules and approvals",
          "Within the tool's settings",
          "Designed around your process, with human approval points",
        ],
        ["Data control", "Held by the vendor", "Kept in your own accounts where possible"],
        [
          "Languages",
          "Depends on the tool",
          "Built and tested for English, Bahasa Malaysia and Mandarin as needed",
        ],
      ],
    },
    useCasesTitle: "Which one fits these situations?",
    useCases: [
      {
        title: "A clinic answering booking questions",
        text: "A chatbot subscription is usually enough: questions repeat, and bookings can connect to a standard calendar.",
      },
      {
        title: "A manufacturer quoting custom jobs",
        text: "A custom agent fits better: each quote depends on past prices, stock and margins held in your own records.",
      },
      {
        title: "A distributor checking supplier invoices",
        text: "A custom agent: it must read documents and match them against purchase orders in your accounting system.",
      },
      {
        title: "A retailer running promotions on WhatsApp",
        text: "A subscription with broadcast features, used within WhatsApp's business messaging rules.",
      },
    ],
    faq: [
      {
        q: "Is a custom AI agent only for large companies?",
        a: "No. Many custom agents are built for SMEs with one specific, costly workflow, such as quotations or invoice checking. Starting with one workflow keeps cost and risk small.",
      },
      {
        q: "Does a custom agent replace staff?",
        a: "It removes repetitive searching, typing and checking. Staff review and approve important outputs and handle the cases the agent hands over.",
      },
      {
        q: "Can CNC Intelligence help us decide?",
        a: "Yes. In a free consultation we look at your workflow and tell you plainly whether a subscription tool would do the job. If it would, we say so.",
      },
    ],
    related: ["ai-agents-automation", "ai-agent-development", "ai-consulting"],
    ctaTitle: "Not sure which one you need?",
    ctaText: "Bring one workflow to a free consultation and we'll tell you which approach fits.",
    whatsappMessage:
      "Hi CNC Intelligence, I'm deciding between a chatbot subscription and a custom AI agent.\n\nCompany:\nWhat we want to automate:",
  },
  {
    slug: "choose-ai-development-company-malaysia",
    metaTitle: "How to Choose an AI Development Company in Malaysia",
    description:
      "A practical checklist for choosing an AI development company in Malaysia: what to ask, red flags, how to compare proposals and why a paid pilot helps.",
    h1: "How do you choose an AI development company in Malaysia?",
    updated: "2026-12-23",
    tldr: "Choose a company that starts from your workflow rather than a tool, can show working examples, explains how it will test results on your real data, is clear about data handling under the PDPA, and agrees ownership, support and costs in writing. Start with a small, measurable first project before committing to a large build.",
    sections: [
      {
        q: "What should an AI development company ask you first?",
        answer:
          "About your workflow, your data and what success looks like, before it recommends any technology.",
        facts:
          "A good first meeting covers which task takes the most time or causes the most errors, who does it today, what documents and systems are involved, and how you would measure improvement. If a vendor opens with a product demo and a price before understanding your process, you are being sold a tool rather than a solution.",
      },
      {
        q: "What evidence should you ask to see?",
        answer: "Working examples similar to your problem, and how they were tested.",
        facts:
          "Ask for a live demonstration, not slides, and ask what happened after launch: how the system was evaluated, what went wrong and how it was fixed. Client names may be confidential, but the vendor should be able to describe the problem, the solution and the result. Be cautious with claims that cannot be checked.",
      },
      {
        q: "How should AI results be tested before launch?",
        answer:
          "Against a set of your own real examples, with agreed accuracy targets and human review.",
        facts:
          "AI outputs vary, so testing on a vendor's sample data proves little. Agree a test set drawn from your own past documents, enquiries or jobs, decide what counts as a correct result, and review mistakes together. Important decisions such as prices, payments and customer replies should have a human approval step until results are reliably good.",
      },
      {
        q: "What should be agreed in the contract?",
        answer: "Scope, ownership, data handling, support and running costs.",
        facts:
          "The proposal should state what is and isn't included, who owns the code and data, where data is stored and which AI services process it, how personal data is protected under Malaysia's Personal Data Protection Act, what support is included after launch, and an estimate of ongoing AI model and hosting costs, which depend on usage.",
      },
      {
        q: "What are the red flags?",
        answer:
          "Guaranteed results before seeing your data, no testing plan, vague data handling and lock-in you can't leave.",
        facts:
          "Be wary of promises such as fixed accuracy or savings before discovery, proposals with no evaluation step, answers like 'the AI handles it' about data protection, and arrangements where you cannot export your data or take the system elsewhere. A reliable vendor will also tell you when AI is not the right answer.",
      },
    ],
    table: {
      title: "Questions to ask every vendor",
      caption: "Checklist for comparing AI development companies",
      head: ["Question", "A good answer includes"],
      rows: [
        [
          "What problem will the first project solve?",
          "One specific workflow with a measurable outcome",
        ],
        ["How will you test it?", "Your real examples, agreed targets, human review"],
        [
          "Where will our data go?",
          "Named services, storage location, access controls, PDPA handling",
        ],
        ["Who owns the result?", "Ownership and licensing stated in the proposal"],
        ["What happens after launch?", "Support period, monitoring and how changes are handled"],
        [
          "What will it cost to run?",
          "An estimate of AI model and hosting costs based on expected usage",
        ],
        ["Can we meet the people building it?", "Direct access to the team doing the work"],
      ],
    },
    useCasesTitle: "How to compare proposals",
    useCases: [
      {
        title: "Start small",
        text: "Ask each vendor to price the same first workflow, so proposals can be compared fairly.",
      },
      {
        title: "Run a pilot",
        text: "A short pilot on your real data shows more than any presentation, and limits your risk.",
      },
      {
        title: "Check local presence",
        text: "If on-site work matters, such as factory visits or staff onboarding, confirm the team can be there.",
      },
      {
        title: "Check languages",
        text: "If staff or customers use Bahasa Malaysia or Mandarin, confirm the system is tested in those languages.",
      },
    ],
    faq: [
      {
        q: "Should we choose a large or a small AI company?",
        a: "Choose the one that understands your workflow and can show working examples. Large firms suit large programmes; for one focused workflow, direct access to the people building it often matters more than headcount.",
      },
      {
        q: "Do we need an AI strategy before hiring a developer?",
        a: "Not a formal one, but you should know which problem to solve first. A short consulting phase or free AI audit can identify it.",
      },
      {
        q: "Where is CNC Intelligence based?",
        a: "CNC Intelligence is based in Taman Mount Austin, Johor Bahru, and works with businesses across Malaysia and Singapore, on site in Johor and online elsewhere.",
      },
    ],
    related: ["ai-consulting", "software-development", "ai-agents-automation"],
    ctaTitle: "Put us through the same checklist",
    ctaText: "Ask us every question on this page in a free consultation.",
    whatsappMessage:
      "Hi CNC Intelligence, we're comparing AI development companies and would like a free consultation.\n\nCompany:\nProject:",
  },
  {
    slug: "what-can-ai-agents-do",
    metaTitle: "What Business Tasks Can an AI Agent Do Today?",
    description:
      "Which business tasks can AI agents handle reliably today, which need a person, and which to avoid. Examples from sales, finance, operations and manufacturing.",
    h1: "Which business tasks can an AI agent handle today?",
    updated: "2026-12-23",
    tldr: "AI agents today handle reading, sorting, drafting, checking and answering well: enquiries, documents, quotations, reports and questions answered from your own SOPs. They work best with a person approving anything with financial, legal or customer impact. They are weaker at tasks with no clear rules, no examples to learn from, or where one mistake is very costly.",
    sections: [
      {
        q: "What is an AI agent?",
        answer:
          "Software that reads information, decides what to do using your rules and an AI model, and takes an action, with a person reviewing what matters.",
        facts:
          "Unlike a simple chatbot that only replies, an AI agent can use tools: search your documents, look up records, fill in forms, create drafts in your systems and pass work to a person or another agent. Agents can work in English, Bahasa Malaysia and Mandarin, including the mixed-language messages common in Malaysia.",
      },
      {
        q: "Which tasks do AI agents handle well today?",
        answer:
          "Repetitive work that involves reading, sorting, drafting or checking information against clear rules.",
        facts:
          "Strong candidates include sorting and answering WhatsApp or email enquiries, extracting fields from invoices, purchase orders and delivery orders, drafting quotations from past jobs, answering staff questions from SOPs and policies, summarising meetings and reports, and checking data for duplicates or missing fields. These tasks have many examples to test against and clear signs of a correct result.",
      },
      {
        q: "Which tasks still need a person?",
        answer:
          "Decisions with financial, legal or relationship impact, and anything without clear rules or examples.",
        facts:
          "Approving prices and payments, negotiating with customers, handling complaints, legal judgements and hiring decisions should stay with people. The agent can prepare the information, draft the response and flag concerns, but a person decides. A well-designed agent also hands over when it is unsure rather than guessing.",
      },
      {
        q: "How do you choose the first task to automate?",
        answer:
          "Pick a frequent, rules-based task that wastes skilled people's time and has past examples to test on.",
        facts:
          "Good first projects happen daily or weekly, follow recognisable rules, have dozens or hundreds of past examples, and have a clear measure such as turnaround time or error rate. Avoid starting with the most complex or sensitive process. Proving value on one workflow builds the confidence and data needed for the next.",
      },
      {
        q: "What does an agent-to-agent (A2A) setup add?",
        answer:
          "Several specialist agents that hand work to each other, for processes that span departments.",
        facts:
          "For example, an intake agent reads an enquiry, a pricing agent checks stock and past prices, and a review agent checks margin rules before a salesperson approves the quote. Splitting the work keeps each agent's data access and permissions narrow, and makes each step easier to test and audit.",
      },
    ],
    table: {
      title: "Task readiness at a glance",
      caption: "How suitable common business tasks are for AI agents today",
      head: ["Task", "Department", "Suitability today", "Human role"],
      rows: [
        ["Sort and answer routine enquiries", "Sales, support", "High", "Handles hand-overs"],
        [
          "Extract data from invoices and POs",
          "Finance, procurement",
          "High",
          "Reviews exceptions",
        ],
        ["Draft quotations from past jobs", "Sales", "High", "Approves before sending"],
        ["Answer staff questions from SOPs", "HR, operations", "High", "Maintains the SOPs"],
        ["Track jobs and flag delays", "Operations, production", "Medium–high", "Acts on alerts"],
        ["Write management reports", "Management", "Medium", "Checks figures"],
        ["Negotiate or handle complaints", "Sales, support", "Low", "Leads the conversation"],
        ["Approve payments or legal decisions", "Finance, legal", "Not recommended", "Decides"],
      ],
    },
    useCasesTitle: "Examples by department",
    useCases: [
      {
        title: "Sales",
        text: "Qualify WhatsApp enquiries, draft quotations and follow-ups, and update the CRM.",
      },
      {
        title: "Finance",
        text: "Read supplier invoices, match them to purchase orders and flag differences.",
      },
      {
        title: "Operations and manufacturing",
        text: "Track jobs against plan, collect status updates and warn management about delays early.",
      },
      {
        title: "HR and admin",
        text: "Answer policy questions, prepare onboarding documents and summarise forms.",
      },
    ],
    faq: [
      {
        q: "Are AI agents accurate enough for business use?",
        a: "For well-chosen tasks, yes, when they are tested on your real examples and a person reviews important outputs. Accuracy should be measured before launch, not assumed.",
      },
      {
        q: "Do AI agents need our data to work?",
        a: "Yes. Agents work from your documents, records and rules. Data handling should be agreed before work starts, with personal data protected under Malaysia's PDPA.",
      },
      {
        q: "How long does it take to build an AI agent?",
        a: "A first prototype on your own examples often takes 1–2 weeks. Production roll-out depends on scope and integrations.",
      },
    ],
    related: ["ai-agents-automation", "ai-agent-development", "manufacturing-ai"],
    ctaTitle: "Find your first task",
    ctaText: "A free consultation to pick the task with the clearest return.",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to find out which tasks an AI agent could take on in our business.\n\nCompany:\nDepartment:",
  },
  {
    slug: "pdpa-ai-projects",
    metaTitle: "PDPA and AI Projects: Protecting Customer Data",
    description:
      "How customer data should be protected in an AI project under Malaysia's Personal Data Protection Act: data minimisation, processors, security, breaches and contracts.",
    h1: "How is customer data protected under the PDPA in an AI project?",
    updated: "2026-12-23",
    tldr: "Under Malaysia's Personal Data Protection Act 2010, as amended in 2024, a business remains responsible for the personal data its AI systems use. Protect it by using only the data the task needs, choosing AI services with clear data terms, restricting access, logging use, agreeing processor obligations in writing, and having a breach response plan. This page is general guidance, not legal advice.",
    sections: [
      {
        q: "Does the PDPA apply to AI projects?",
        answer:
          "Yes. If an AI system processes personal data in commercial transactions, the PDPA applies in the same way as to any other system.",
        facts:
          "Customer names, phone numbers, addresses, messages and identity documents are personal data. Whether a person types them into a form or an AI agent reads them from WhatsApp, the business collecting the data is the data user and is responsible for complying with the Act's principles, including notice and choice, security, retention and data integrity.",
      },
      {
        q: "What changed with the 2024 amendments?",
        answer:
          "Data processors became directly responsible for security, and breach notification and data protection officers became requirements.",
        facts:
          "The Personal Data Protection (Amendment) Act 2024 made data processors, such as service providers handling data for you, directly subject to the Security Principle. It also introduced mandatory notification of personal data breaches to the Commissioner and, in some cases, affected individuals, data protection officer appointments for certain organisations, and a right to data portability. Check the Commissioner's guidelines for current detail.",
      },
      {
        q: "How should an AI project limit the personal data it uses?",
        answer: "Use only the fields each task needs, and remove or mask the rest.",
        facts:
          "A quotation agent may need a company name and order details, not an IC number. Masking or removing identifiers before data reaches an AI model, keeping test data separate from live data and setting retention periods all reduce risk. Data minimisation also makes the system cheaper and easier to test.",
      },
      {
        q: "What should you check about the AI services used?",
        answer:
          "Where data is processed, whether it is used for training, and how long it is kept.",
        facts:
          "Business plans of major AI providers typically offer terms on data retention and on not training models with your inputs, but terms differ by provider and plan. Confirm them in writing, note where processing takes place for cross-border transfer purposes, and keep API keys and accounts in your own name where possible, so access can be revoked.",
      },
      {
        q: "What should the contract with your developer cover?",
        answer:
          "Access, security measures, sub-processors, breach notification and what happens to data at the end.",
        facts:
          "The agreement should state what data the developer can access and why, the security measures used, which third-party services process data, how quickly the developer must tell you about a suspected breach, and that data is returned or deleted when the project ends. Use dedicated, limited-access accounts rather than sharing staff passwords.",
      },
    ],
    table: {
      title: "PDPA checklist for an AI project",
      caption: "Steps to protect personal data in an AI project",
      head: ["Step", "What to do"],
      rows: [
        ["Map the data", "List the personal data each AI task reads, stores and outputs"],
        ["Minimise", "Remove or mask fields the task doesn't need"],
        ["Choose services", "Confirm retention, training use and processing location in writing"],
        ["Control access", "Limited accounts, keys in your name, access logs"],
        ["Notify", "Update your privacy notice to cover how AI is used"],
        ["Contract", "Processor obligations, sub-processors and breach notice"],
        ["Prepare", "A breach response plan and named responsible person"],
        ["Review", "Retention periods and access reviewed regularly"],
      ],
    },
    useCasesTitle: "Common situations",
    useCases: [
      {
        title: "WhatsApp enquiry agent",
        text: "Keep only the contact and enquiry details needed, set a retention period, and tell customers an assistant may reply.",
      },
      {
        title: "Invoice and document processing",
        text: "Supplier documents may contain staff names and bank details; restrict who can see extracted data.",
      },
      {
        title: "HR assistant",
        text: "Answer from policies, not employee records, unless access is strictly controlled and necessary.",
      },
      {
        title: "Lead research",
        text: "Use business contact details from proper sources and respect opt-outs; avoid collecting personal data you have no clear purpose for.",
      },
    ],
    faq: [
      {
        q: "Can we use ChatGPT or similar tools with customer data?",
        a: "Only under terms that suit your obligations. Consumer accounts may keep or use inputs differently from business plans. Set a company policy on which tools staff may use with personal data.",
      },
      {
        q: "Who is responsible if an AI system leaks data?",
        a: "The business that collected the data remains responsible as data user, and since the 2024 amendments, processors also carry direct security obligations. Contracts should set out each party's duties.",
      },
      {
        q: "How does CNC Intelligence handle client data?",
        a: "We keep data in your own accounts where possible, use limited-access accounts and agree data handling before work starts. See our privacy policy for how we handle enquiries.",
      },
    ],
    related: ["ai-consulting", "system-integration", "ai-agents-automation"],
    ctaTitle: "Plan an AI project with data protection built in",
    ctaText: "We'll map the data your project needs in a free consultation.",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to discuss data protection for an AI project.\n\nCompany:\nProject:",
  },
  {
    slug: "ai-grants-malaysia-sme",
    metaTitle: "AI and Digital Grants for Malaysian SMEs",
    description:
      "Which grants can Malaysian SMEs use for AI and digital projects: the MSME Digital Grant MADANI, MDEC programmes, MIDA automation grants and HRD Corp training.",
    h1: "What grants can Malaysian SMEs use for AI projects?",
    updated: "2026-12-23",
    tldr: "The most common option is the MSME Digital Grant MADANI, a 50% matching grant of up to RM5,000 per business for digital services bought from appointed providers. Larger AI programmes from MDEC and automation grants from MIDA open in rounds with their own criteria, and HRD Corp levy funds can cover eligible staff training. Grant terms change often, so always confirm the current rules with the agency before you commit.",
    sections: [
      {
        q: "What is the MSME Digital Grant MADANI?",
        answer:
          "A 50% matching grant of up to RM5,000 per business for digital services, applied for through participating banks such as BSN.",
        facts:
          "Also called Geran Digital PMKS MADANI, it covers half the cost of eligible digital services, up to RM5,000, bought from appointed digital service providers. Under the published terms, a business can apply for up to three types of service, with one or more providers. Businesses that already received an earlier digital matching grant are generally excluded, with some exceptions such as e-invoicing.",
      },
      {
        q: "Who is eligible for the MSME Digital Grant?",
        answer:
          "Malaysian SMEs registered with SSM and at least 60% owned by Malaysian citizens, subject to the current terms.",
        facts:
          "The published terms require registration with the Companies Commission of Malaysia (SSM) and at least 60% Malaysian ownership, and the business must meet SME definitions. Other conditions, such as how long the business has operated, can change between rounds. Check the current terms and frequently asked questions on the participating bank's page before applying.",
      },
      {
        q: "Can the MSME Digital Grant pay for a custom AI project?",
        answer:
          "Usually only in part, and only through an appointed provider for an eligible service.",
        facts:
          "With a cap of RM5,000, the grant suits off-the-shelf tools and smaller services, such as subscriptions, e-invoicing or basic automation. A custom AI system normally costs more, so the grant can offset part of an eligible component at most. Confirm that both the provider and the specific service are on the approved list before you sign.",
      },
      {
        q: "What about MDEC and MIDA grants for AI and automation?",
        answer:
          "They exist for larger projects but open in rounds with specific criteria, so check what is open now.",
        facts:
          "MDEC runs digital and AI programmes aimed at companies adopting or building AI, with criteria and funding that change by round. MIDA's Smart Automation Grant supported automation in manufacturing and services SMEs; its MADANI round reached fund capacity and closed to applications in December 2023. Check mida.gov.my and mdec.my for current rounds before planning a project around them.",
      },
      {
        q: "Can HRD Corp funds pay for AI training?",
        answer:
          "Yes, for levy-paying employers using eligible programmes from registered training providers.",
        facts:
          "Employers registered with HRD Corp can use their levy balance for eligible training, subject to scheme terms and approval. Codencode Academy, our sister company, is an HRD Corp registered training provider for corporate AI programmes. CNC Intelligence's consulting and software development services are separate and are not HRD Corp claimable.",
      },
    ],
    table: {
      title: "Funding options at a glance",
      caption: "Grants and funding commonly used by Malaysian SMEs for digital and AI work",
      head: ["Option", "Run by", "What it covers", "Check before applying"],
      rows: [
        [
          "MSME Digital Grant MADANI",
          "Participating banks, such as BSN",
          "50% of eligible digital services, up to RM5,000",
          "Approved provider and service; past grants received",
        ],
        [
          "MDEC digital and AI programmes",
          "MDEC",
          "Varies by programme and round",
          "Which programmes are open; eligibility; co-funding",
        ],
        [
          "Smart Automation Grant",
          "MIDA",
          "Automation projects for manufacturing and services SMEs",
          "Last round closed December 2023; watch for new rounds",
        ],
        [
          "HRD Corp training funds",
          "HRD Corp",
          "Eligible training from registered providers",
          "Levy balance; programme eligibility; approval before training",
        ],
      ],
    },
    useCasesTitle: "How businesses typically combine funding",
    useCases: [
      {
        title: "Start with a small digital tool",
        text: "Use the MSME Digital Grant for an eligible subscription or service, and prove value before a larger project.",
      },
      {
        title: "Train the team first",
        text: "Use HRD Corp levy funds for AI training so staff can identify and adopt use cases.",
      },
      {
        title: "Phase a custom project",
        text: "Split a larger AI build into phases, so each is affordable and the first shows results.",
      },
      {
        title: "Watch for larger rounds",
        text: "For bigger automation projects, prepare a clear scope so you are ready when MDEC or MIDA rounds open.",
      },
    ],
    faq: [
      {
        q: "Is CNC Intelligence an appointed provider for the MSME Digital Grant?",
        a: "Check the participating bank's list of appointed providers for the current round. We'll tell you plainly whether a service we offer is eligible before you commit.",
      },
      {
        q: "Should we wait for a grant before starting?",
        a: "Not necessarily. Grants have limited funds, rounds and approval times. A small, self-funded first phase often costs less than waiting, but check timing so you don't lose eligibility by starting too early.",
      },
      {
        q: "Are these grant details guaranteed to be current?",
        a: "No. Amounts and criteria change with each budget and round. This guide reflects published information at the time of review; confirm with the agency or bank before you apply.",
      },
    ],
    related: ["ai-consulting", "digital-transformation", "manufacturing-ai"],
    ctaTitle: "Plan a project that fits your budget",
    ctaText: "A free consultation to scope a first phase and check which funding might apply.",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to discuss an AI project and possible grants.\n\nCompany:\nProject:",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
