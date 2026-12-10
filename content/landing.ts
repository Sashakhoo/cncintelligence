/**
 * Landing pages for local and offer searches (SEO / AEO / GEO).
 * Each entry becomes a static page at /<slug>. Keep facts accurate: no invented
 * clients, results or statistics.
 */

export type LandingPage = {
  slug: string;
  /** <title> (the site name is appended automatically). Aim for under 60 characters. */
  metaTitle: string;
  /** Meta description. Aim for 140–160 characters. */
  description: string;
  eyebrow: string;
  h1: string;
  intro: string[];
  /** City or country this page targets, for structured data. */
  place?: { type: "City" | "Country"; name: string };
  highlightsTitle: string;
  highlights: { title: string; text: string }[];
  bodyTitle: string;
  body: string[];
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  whatsappMessage: string;
};

export const landingPages: LandingPage[] = [
  {
    slug: "free-ai-audit",
    metaTitle: "Free AI Audit for Businesses in Malaysia & Singapore",
    description:
      "Book a free, no-obligation AI audit with CNC Intelligence. A 45-minute session and a written report with your top 3 AI opportunities, costs and quick wins.",
    eyebrow: "Free AI audit",
    h1: "Free AI audit for businesses in Malaysia and Singapore",
    intro: [
      "Not sure where AI fits in your business? Start with a free AI audit. In one 45-minute session, online or in person at your office, we look at how your team works and find the tasks that AI can take off their plate.",
      "Within 3 working days you get a short written report. It costs nothing, and there is no obligation to work with us afterwards.",
    ],
    highlightsTitle: "What the free AI audit includes",
    highlights: [
      {
        title: "A walk through your workflows",
        text: "We look at where time goes: WhatsApp orders, invoices, reports, spreadsheets and approvals.",
      },
      {
        title: "Your top 3 AI opportunities",
        text: "Ranked by time saved and effort, specific to how your business runs.",
      },
      {
        title: "Rough cost and timeline",
        text: "A ballpark for each opportunity, so you can budget before committing to anything.",
      },
      {
        title: "Quick wins for this week",
        text: "Tools and steps your team can start using straight away, with or without us.",
      },
    ],
    bodyTitle: "Who the AI audit is for",
    body: [
      "The audit suits small and mid-sized companies whose teams spend hours on repetitive admin: manufacturers, contractors, furniture and interior design firms, logistics companies, property and legal firms, accounting and HR bureaus, and education providers.",
      "You don't need any technical knowledge or existing AI tools. Bring the person who knows the day-to-day work best, and a few examples of the documents or messages your team handles.",
    ],
    faq: [
      {
        q: "Is the AI audit really free?",
        a: "Yes. The CNC Intelligence AI audit costs nothing and comes with no obligation to buy anything afterwards.",
      },
      {
        q: "How long does the AI audit take?",
        a: "The session takes about 45 minutes. You receive a short written report within 3 working days.",
      },
      {
        q: "Is the AI audit online or in person?",
        a: "Either. We run it online for businesses anywhere in Malaysia or Singapore, or in person at your office.",
      },
      {
        q: "What happens after the AI audit?",
        a: "You keep the report. If you want help building one of the opportunities, we can quote for a small prototype first, so you can see it working on your own data before committing to a full build.",
      },
    ],
    ctaTitle: "Book your free AI audit",
    ctaText: "Message us on WhatsApp and we'll arrange a time that suits you.",
    ctaLabel: "Book my free AI audit",
    whatsappMessage:
      "Hi CNC Intelligence, I'd like to book a FREE AI audit for my business.\n\nCompany:\nIndustry:\nWhat takes up the most time:",
  },
  {
    slug: "ai-consultant-malaysia",
    metaTitle: "AI Consultant & AI Development Company in Malaysia",
    description:
      "CNC Intelligence is a Malaysian AI consulting and development company. We build AI agents, automation and dashboards for businesses across Malaysia.",
    eyebrow: "Malaysia",
    h1: "AI consultant and AI development company in Malaysia",
    place: { type: "Country", name: "Malaysia" },
    intro: [
      "CNC Intelligence is a Malaysian AI development and consulting company, based in Johor Bahru and serving businesses across the country: Kuala Lumpur and the Klang Valley, Penang, Melaka, Ipoh, Kuching, Kota Kinabalu and everywhere in between.",
      "We build practical AI for small and mid-sized companies: agents that read WhatsApp messages, emails and invoices, automation that removes copy-and-paste work, and dashboards that show the boss what's happening.",
    ],
    highlightsTitle: "What we do for Malaysian businesses",
    highlights: [
      {
        title: "AI agents and automation",
        text: "WhatsApp and email assistants, invoice and receipt reading, and n8n workflows.",
      },
      {
        title: "Works with the tools you use",
        text: "Excel, Google Sheets, WhatsApp and accounting software such as AutoCount and SQL Account.",
      },
      {
        title: "English, Mandarin and Bahasa Malaysia",
        text: "Systems and training in the languages your team actually works in.",
      },
      {
        title: "HRD Corp claimable AI training",
        text: "Hands-on training through our sister company Codencode Academy, an HRD Corp registered training provider.",
      },
    ],
    bodyTitle: "How we work with clients across Malaysia",
    body: [
      "Discovery calls, prototypes and most build work run online, so location is no barrier. When a project needs it, we come to your office, factory or site in person.",
      "Every project starts with a free AI audit, then a working prototype on your real data, so you can judge the result before committing to a full build.",
    ],
    faq: [
      {
        q: "Do you serve businesses outside Johor?",
        a: "Yes. CNC Intelligence serves businesses across Malaysia, including Kuala Lumpur, Selangor, Penang, Melaka, Perak, Sarawak and Sabah, as well as Singapore. Most work runs online, with on-site visits when a project needs them.",
      },
      {
        q: "What does an AI consultant do for a Malaysian SME?",
        a: "We find the repetitive tasks that cost your team the most time, such as keying in invoices, answering routine WhatsApp enquiries or building reports, then build and run AI tools that handle them, and train your staff to use them.",
      },
      {
        q: "Is AI training HRD Corp claimable?",
        a: "Training delivered through our sister company Codencode Academy, an HRD Corp registered training provider, can be claimable for eligible employers. Check your company's eligibility with HRD Corp.",
      },
    ],
    ctaTitle: "Talk to an AI consultant in Malaysia",
    ctaText: "Start with a free AI audit. Message us on WhatsApp.",
    ctaLabel: "Book a free AI audit",
    whatsappMessage:
      "Hi CNC Intelligence, I'm a business in Malaysia and I'd like a FREE AI audit.\n\nCompany:\nLocation:\nIndustry:\nWhat takes up the most time:",
  },
  {
    slug: "ai-consultant-johor-bahru",
    metaTitle: "AI Consultant & AI Development in Johor Bahru",
    description:
      "CNC Intelligence is an AI consulting and development company in Johor Bahru. We build AI agents, WhatsApp and invoice automation for Johor businesses.",
    eyebrow: "Johor Bahru",
    h1: "AI consultant and AI development in Johor Bahru",
    place: { type: "City", name: "Johor Bahru" },
    intro: [
      "CNC Intelligence is an AI development and consulting company based in Johor Bahru. We help Johor businesses use AI for the work that eats up their team's day: reading WhatsApp orders, keying in supplier invoices, chasing updates and building reports.",
      "Because we're local, we can meet you at your office, factory or site anywhere in Johor, from the city centre to Iskandar Puteri, Skudai, Senai, Tebrau and Pasir Gudang.",
    ],
    highlightsTitle: "What we do for Johor businesses",
    highlights: [
      {
        title: "AI agents and automation",
        text: "WhatsApp and email assistants, invoice and receipt reading, and n8n workflows.",
      },
      {
        title: "Custom systems and dashboards",
        text: "Simple internal tools and boss-view dashboards that fit how you already work.",
      },
      {
        title: "Data and integration",
        text: "Connect Excel, Google Sheets and accounting software such as AutoCount and SQL Account.",
      },
      {
        title: "HRD Corp claimable AI training",
        text: "Hands-on training through our sister company Codencode Academy, an HRD Corp registered training provider.",
      },
    ],
    bodyTitle: "Why work with a Johor Bahru AI team",
    body: [
      "Johor's manufacturing, construction and logistics companies run on documents, WhatsApp groups and spreadsheets. Off-the-shelf software rarely fits that way of working. We build small, practical AI systems around it, and train your staff to run them in English, Mandarin or Bahasa Malaysia.",
      "Every project starts with a free AI audit, then a working prototype on your real data, so you can judge the result before committing to a full build.",
    ],
    faq: [
      {
        q: "Is there an AI consultant in Johor Bahru?",
        a: "Yes. CNC Intelligence is an AI development and consulting company based in Johor Bahru, Johor, serving businesses across Malaysia and Singapore.",
      },
      {
        q: "Can you visit our office or factory in Johor?",
        a: "Yes. We meet clients on-site across Johor, including Johor Bahru city, Iskandar Puteri, Skudai, Senai, Tebrau and Pasir Gudang, as well as online.",
      },
      {
        q: "Is AI training HRD Corp claimable in Johor?",
        a: "Training delivered through our sister company Codencode Academy, an HRD Corp registered training provider, can be claimable for eligible employers. Check your company's eligibility with HRD Corp.",
      },
      {
        q: "Which languages do you work in?",
        a: "English, Mandarin and Bahasa Malaysia, for both the systems we build and the training we deliver.",
      },
    ],
    ctaTitle: "Talk to an AI consultant in Johor Bahru",
    ctaText: "Start with a free AI audit. Message us on WhatsApp.",
    ctaLabel: "Book a free AI audit",
    whatsappMessage:
      "Hi CNC Intelligence, I'm a business in Johor and I'd like a FREE AI audit.\n\nCompany:\nIndustry:\nWhat takes up the most time:",
  },
  {
    slug: "ai-consultant-singapore",
    metaTitle: "AI Consultant for Singapore Businesses",
    description:
      "CNC Intelligence builds AI agents, automation and dashboards for Singapore businesses from Johor Bahru, just across the Causeway. Start with a free AI audit.",
    eyebrow: "Singapore",
    h1: "AI consultant and AI development for Singapore businesses",
    place: { type: "Country", name: "Singapore" },
    intro: [
      "CNC Intelligence works with Singapore businesses from our base in Johor Bahru, just across the Causeway. We build practical AI systems: agents that read WhatsApp messages, emails and invoices, automation that removes copy-and-paste work, and dashboards that show what's happening.",
      "Most of the work runs remotely, and we can meet you in person in Singapore when a project needs it.",
    ],
    highlightsTitle: "What we do for Singapore businesses",
    highlights: [
      {
        title: "AI agents and automation",
        text: "WhatsApp and email assistants, document reading and workflow automation.",
      },
      {
        title: "Knowledge assistants",
        text: "Assistants that answer questions from your own SOPs, policies and product information.",
      },
      {
        title: "Johor operations support",
        text: "For Singapore companies with a factory, warehouse or office in Johor, we can be on-site there.",
      },
      {
        title: "AI strategy and consulting",
        text: "An honest view of where AI is worth the money for your business, and where it isn't.",
      },
    ],
    bodyTitle: "Why a Johor Bahru team for a Singapore business",
    body: [
      "Working with a team based in Johor Bahru gives Singapore companies a close, same-time-zone partner with a lower cost base. For businesses with operations on both sides of the Causeway, one team can work with your staff in Singapore and in Johor.",
      "We start with a free AI audit, then build a working prototype on your real data before any larger commitment.",
    ],
    faq: [
      {
        q: "Do you work with businesses in Singapore?",
        a: "Yes. CNC Intelligence is based in Johor Bahru, next to Singapore, and works with Singapore businesses remotely and in person.",
      },
      {
        q: "Can you support our operations in both Singapore and Johor?",
        a: "Yes. That is a good fit for us: we can work with your team in Singapore and visit your factory, warehouse or office in Johor.",
      },
      {
        q: "How do we start?",
        a: "Book a free AI audit on WhatsApp. It is a 45-minute session, followed by a short written report with your top 3 AI opportunities, a rough cost and timeline for each, and quick wins.",
      },
    ],
    ctaTitle: "Talk to us about AI for your Singapore business",
    ctaText: "Start with a free AI audit. Message us on WhatsApp.",
    ctaLabel: "Book a free AI audit",
    whatsappMessage:
      "Hi CNC Intelligence, I'm a business in Singapore and I'd like a FREE AI audit.\n\nCompany:\nIndustry:\nWhat takes up the most time:",
  },
];

export function getLanding(slug: string): LandingPage | undefined {
  return landingPages.find((p) => p.slug === slug);
}
