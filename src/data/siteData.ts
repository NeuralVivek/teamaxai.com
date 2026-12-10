export interface ServiceWorkflowStep {
  stage: string;
  title: string;
  detail: string;
  handoff: string;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  outcomeSummary: string;
  iconKey: 'globe' | 'search' | 'bot' | 'database' | 'code';
  image: string;
  imageAlt: string;
  deliverables: string[];
  formOptionValue: string;
  workflow: ServiceWorkflowStep[];
}

export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  filterGroup: 'Real Estate & Property' | 'Industrial & Automotive' | 'Hospitality & Lifestyle' | 'SaaS & Platforms';
  shortDescription: string;
  highlights: string[];
  /** Editable project URL field: leave empty string if not yet live or no public URL supplied */
  url: string;
  image?: string;
  imageAlt: string;
  mockupVariant?: 'hiredoor' | 'challaneasy' | 'investorsavenue';
  yearLabel: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export const SITE_INFO = {
  brandName: 'TeamaxAI',
  domain: 'teamaxai.com',
  tagline: 'Build · Automate · Scale',
  logoUrl: '/assets/aistudio/image_6438b17f.png',
  heroImage: '/src/assets/images/hero_teamax_studio_1796936731681.jpg',
  heroImageAlt: 'TeamaxAI digital engineering and AI automation studio workspace',
};

/**
 * Editable Contact & Social Details
 * Update these fields in one place to reflect across Contact Section and Footer.
 */
export const CONTACT_CONFIG = {
  email: 'hello@teamaxai.com',
  whatsappNumber: '918595661099',
  phoneDisplay: '+91 85956 61099',
  whatsappPrefillText: 'Hello TeamaxAI, I would like to enquire about a website, SEO, or AI automation project.',
  location: 'India · Serving Businesses Worldwide',
  responseWindow: 'Within a few hours on WhatsApp',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X (Twitter)', href: 'https://x.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
  ],
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'AI CRM', href: '#ai-crm' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_PILLARS = [
  {
    index: '01',
    label: 'Web Engineering',
    detail: 'Next.js, React, MERN & high-converting landing systems',
  },
  {
    index: '02',
    label: 'Search & Paid Growth',
    detail: 'Technical SEO, local ranking, Meta Ads & Google Ads campaigns',
  },
  {
    index: '03',
    label: 'AI Automation',
    detail: 'Custom agents, WhatsApp workflows & n8n pipelines',
  },
  {
    index: '04',
    label: 'AI-Powered CRM',
    detail: 'Customizable lead capture, scoring & pipeline intelligence',
  },
];

export const SERVICES: ServiceCategory[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    shortDescription:
      'High-speed business websites, full-stack web applications, e-commerce platforms, and interactive 3D or animated brand experiences built for conversion.',
    outcomeSummary: 'Fast-loading, responsive web architecture built on React, Next.js, and MERN.',
    iconKey: 'globe',
    image: '/src/assets/images/service_web_engineering_1796937832951.jpg',
    imageAlt: 'Web engineering workstation displaying a clean modern architectural website interface',
    formOptionValue: 'Website Development',
    workflow: [
      {
        stage: 'Step 01',
        title: 'UX Architecture',
        detail: 'Map user journeys, wireframes, and conversion hierarchy.',
        handoff: 'Approved Prototype',
      },
      {
        stage: 'Step 02',
        title: 'React & Next.js Build',
        detail: 'Develop modular components, APIs, and responsive layouts.',
        handoff: 'Staging Build',
      },
      {
        stage: 'Step 03',
        title: 'Speed & Core Vitals',
        detail: 'Optimize images, semantic HTML, and mobile responsiveness.',
        handoff: 'QA Audit Pass',
      },
      {
        stage: 'Step 04',
        title: 'Launch & Lead Capture',
        detail: 'Deploy to production with tracked forms and WhatsApp routing.',
        handoff: 'Live Growth Site',
      },
    ],
    deliverables: [
      'Business Website Development',
      'Custom Website Development',
      'Full-Stack Web Development',
      'React.js and Next.js Development',
      'MERN Stack Development',
      'E-commerce Website Development',
      'Landing Page Development',
      'Premium Animated Websites',
      '3D Website Experiences',
      'Website Redesign and Optimization',
      'Responsive Website Development',
    ],
  },
  {
    id: 'seo-digital-marketing',
    number: '02',
    title: 'SEO & Digital Marketing',
    shortDescription:
      'Search-first and performance marketing systems combining technical SEO, Google Ads, and Meta Ads to rank on Google and turn targeted traffic into qualified leads.',
    outcomeSummary:
      'Technical SEO audits, Google Ads, Meta Ads campaigns, and compounding organic inquiries.',
    iconKey: 'search',
    image: '/src/assets/images/service_seo_growth_1796937832989.jpg',
    imageAlt: 'Digital marketing strategists reviewing search ranking analytics and organic growth charts',
    formOptionValue: 'SEO & Digital Marketing',
    workflow: [
      {
        stage: 'Step 01',
        title: 'Crawl & Ad Account Audit',
        detail: 'Inspect indexability, competitor keyword gaps, and paid audience fit.',
        handoff: 'Growth Baseline',
      },
      {
        stage: 'Step 02',
        title: 'Keyword & Funnel Plan',
        detail: 'Map buyer-intent search terms and ad creatives to high-converting pages.',
        handoff: 'Campaign Matrix',
      },
      {
        stage: 'Step 03',
        title: 'SEO, Google & Meta Ads',
        detail: 'Execute technical SEO, Google Search campaigns, and targeted Meta Ads.',
        handoff: 'Live Traffic & SEO',
      },
      {
        stage: 'Step 04',
        title: 'Qualified Lead Flow',
        detail: 'Track rankings, ad ROAS, cost per lead, and WhatsApp/form inquiries.',
        handoff: 'Compounding Growth',
      },
    ],
    deliverables: [
      'Technical SEO',
      'Meta Ads (Facebook & Instagram)',
      'Google Ads (Search & Performance)',
      'Local SEO',
      'On-Page SEO',
      'Off-Page SEO',
      'Keyword Research',
      'Competitor Analysis',
      'Website SEO Audits',
      'Content Optimization',
      'Google Search Ranking Optimization',
      'Google Business Profile Optimization',
      'Organic & Paid Lead Generation',
    ],
  },
  {
    id: 'ai-automation-agents',
    number: '03',
    title: 'AI Automation & AI Agents',
    shortDescription:
      'Autonomous AI agents, WhatsApp assistants, and n8n workflow pipelines that qualify incoming inquiries, automate support, and connect directly to your tools.',
    outcomeSummary: '24/7 automated lead qualification, customer responses, and cross-app workflows.',
    iconKey: 'bot',
    image: '/src/assets/images/service_ai_automation_1796937833039.jpg',
    imageAlt: 'AI engineering workstation displaying automated workflow orchestration nodes',
    formOptionValue: 'AI Automation & AI Agents',
    workflow: [
      {
        stage: 'Step 01',
        title: 'Inquiry Trigger',
        detail: 'Capture incoming customer messages from Website, WhatsApp, or email.',
        handoff: 'Webhook Event',
      },
      {
        stage: 'Step 02',
        title: 'AI Agent Qualification',
        detail: 'AI extracts intent, budget, and urgency with natural conversation.',
        handoff: 'Structured Intent',
      },
      {
        stage: 'Step 03',
        title: 'n8n Tool Execution',
        detail: 'Sync data across calendars, spreadsheets, WhatsApp, and internal APIs.',
        handoff: 'Automated Action',
      },
      {
        stage: 'Step 04',
        title: 'Instant Team Handoff',
        detail: 'Alert your sales rep only when a lead is qualified and ready to book.',
        handoff: 'Qualified Lead',
      },
    ],
    deliverables: [
      'Custom AI Agent Development',
      'AI-Powered Business Automation',
      'WhatsApp AI Automation',
      'AI Chatbots',
      'Customer Support Automation',
      'Lead Qualification Automation',
      'Workflow Automation',
      'n8n Automation',
      'Multi-Agent AI Systems',
      'AI Integration with Existing Software',
    ],
  },
  {
    id: 'ai-powered-crm',
    number: '04',
    title: 'AI-Powered CRM',
    shortDescription:
      'A customizable AI-powered CRM and business management solution designed around your sales pipeline, WhatsApp conversations, team follow-ups, and analytics.',
    outcomeSummary: 'Centralized lead scoring, automated follow-up reminders, and pipeline visibility.',
    iconKey: 'database',
    image: '/src/assets/images/service_ai_crm_1796937832654.jpg',
    imageAlt: 'Business team collaborating around a customizable CRM pipeline dashboard',
    formOptionValue: 'AI-Powered CRM',
    workflow: [
      {
        stage: 'Step 01',
        title: 'Centralize Leads',
        detail: 'Collect inquiries from forms, ads, and WhatsApp into one unified inbox.',
        handoff: 'Unified Record',
      },
      {
        stage: 'Step 02',
        title: 'AI Lead Scoring',
        detail: 'Prioritize prospects automatically based on fit and engagement signals.',
        handoff: 'Priority Queue',
      },
      {
        stage: 'Step 03',
        title: 'Automated Follow-Ups',
        detail: 'Send WhatsApp check-ins and assign reminders so no inquiry slips.',
        handoff: 'Logged Activity',
      },
      {
        stage: 'Step 04',
        title: 'Pipeline Analytics',
        detail: 'Track stage conversion rates, team output, and revenue forecasts.',
        handoff: 'Executive Insights',
      },
    ],
    deliverables: [
      'Centralized Lead Management',
      'Automated Lead Collection',
      'AI-Based Lead Qualification',
      'Lead Scoring and Prioritization',
      'Customer Follow-Up Automation',
      'WhatsApp Integration',
      'Sales Pipeline Management',
      'Customer Interaction History',
      'Automated Notifications and Reminders',
      'Team and Employee Management',
      'Sales Performance Dashboard',
      'Business Analytics and Reports',
      'AI-Based Customer Insights',
    ],
  },
  {
    id: 'custom-software-development',
    number: '05',
    title: 'Custom Software Development',
    shortDescription:
      'Tailored business applications, admin dashboards, inventory portals, and robust backend APIs structured cleanly around your internal operations.',
    outcomeSummary: 'Reliable databases, scalable APIs, and custom operational dashboards.',
    iconKey: 'code',
    image: '/src/assets/images/service_custom_software_1796937833784.jpg',
    imageAlt: 'Software engineer building custom backend APIs and database architecture on dual screens',
    formOptionValue: 'Custom Software Development',
    workflow: [
      {
        stage: 'Step 01',
        title: 'Database & Schema',
        detail: 'Model entities, roles, and access rules around your business logic.',
        handoff: 'Data Architecture',
      },
      {
        stage: 'Step 02',
        title: 'API & Backend Services',
        detail: 'Build secure endpoints, third-party integrations, and audit trails.',
        handoff: 'Core Services',
      },
      {
        stage: 'Step 03',
        title: 'Admin & Operations UI',
        detail: 'Craft fast internal dashboards for inventory, billing, or staff.',
        handoff: 'Operational Portal',
      },
      {
        stage: 'Step 04',
        title: 'Deploy & Scale',
        detail: 'Ship reliable cloud infrastructure with monitoring and long-term support.',
        handoff: 'Production System',
      },
    ],
    deliverables: [
      'Custom Business Applications',
      'Admin Dashboard Development',
      'Inventory Management Systems',
      'CRM Development',
      'Business Management Software',
      'API Development and Integration',
      'Backend Development',
      'Database Design and Management',
    ],
  },
];

export const CRM_HIGHLIGHT_FEATURES = [
  {
    title: 'Centralized Lead Management',
    detail: 'Capture inquiries from website forms, landing pages, and WhatsApp in one structured workspace.',
  },
  {
    title: 'Automated Lead Collection & Qualification',
    detail: 'AI evaluates inquiry intent, budget, and timeline before routing prospects to sales reps.',
  },
  {
    title: 'Lead Scoring & Prioritization',
    detail: 'Surface high-intent opportunities automatically so your team acts on warm leads first.',
  },
  {
    title: 'Customer Follow-Up & WhatsApp Integration',
    detail: 'Trigger timely WhatsApp replies, interaction logging, and automated follow-up reminders.',
  },
  {
    title: 'Sales Pipeline & Team Management',
    detail: 'Track every stage from initial inquiry to closed deal with clear employee ownership.',
  },
  {
    title: 'Sales Dashboard, Reports & AI Insights',
    detail: 'Monitor conversion rates, team activity, and customer behavior trends in one unified view.',
  },
];

export const CRM_SAMPLE_DATA = {
  kpis: [
    { label: 'Total Leads', value: '1,284', delta: '+18.4% vs last 30d', helper: 'Website · WhatsApp · Direct' },
    { label: 'Qualified Leads', value: '462', delta: '36.0% qualification rate', helper: 'Scored by AI rules' },
    { label: 'Conversion Rate', value: '24.8%', delta: '+4.2 pts this quarter', helper: 'Qualified to closed-won' },
    { label: 'Follow-Up Tasks', value: '38', delta: '12 due today', helper: 'Automated reminders active' },
  ],
  pipelineStages: [
    { stage: 'New Inquiry', count: 312, value: '$142,000', share: 88 },
    { stage: 'AI Qualified', count: 194, value: '$118,500', share: 68 },
    { stage: 'Proposal Sent', count: 96, value: '$84,200', share: 48 },
    { stage: 'Negotiation', count: 44, value: '$52,400', share: 32 },
    { stage: 'Closed Won', count: 31, value: '$41,800', share: 24 },
  ],
  recentActivity: [
    {
      id: 'act-1',
      leadName: 'Aarav Mehta',
      company: 'Apex Realty Group',
      channel: 'WhatsApp AI',
      score: 92,
      stage: 'AI Qualified',
      action: 'AI assistant collected project budget & scheduled discovery call',
      time: '12m ago',
    },
    {
      id: 'act-2',
      leadName: 'Priya Nair',
      company: 'Kaveri Precision Exports',
      channel: 'Web Form',
      score: 86,
      stage: 'Proposal Sent',
      action: 'Automated follow-up reminder queued for tomorrow 10:00 AM',
      time: '48m ago',
    },
    {
      id: 'act-3',
      leadName: 'Rohan Kapoor',
      company: 'Crestline Hospitality',
      channel: 'WhatsApp AI',
      score: 79,
      stage: 'Negotiation',
      action: 'Updated CRM timeline and synced interaction history to sales rep',
      time: '2h ago',
    },
    {
      id: 'act-4',
      leadName: 'Neha Verma',
      company: 'Studio N Interiors',
      channel: 'Organic SEO',
      score: 68,
      stage: 'New Inquiry',
      action: 'Lead captured from landing page and assigned to regional pipeline',
      time: '4h ago',
    },
  ],
  followUpTasks: [
    { id: 'tsk-1', task: 'Send custom CRM scope & timeline to Apex Realty Group', owner: 'Ananya S.', due: 'Today, 04:30 PM', priority: 'High' },
    { id: 'tsk-2', task: 'WhatsApp check-in with Kaveri Precision Exports on portal demo', owner: 'Vikram R.', due: 'Tomorrow, 10:00 AM', priority: 'High' },
    { id: 'tsk-3', task: 'Review Q4 SEO audit metrics with Crestline Hospitality', owner: 'Ananya S.', due: 'Thu, 02:00 PM', priority: 'Normal' },
  ],
};

/**
 * Editable Portfolio Projects List
 * To add a new project or update a live link, add/edit an object in this array.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: '100acress',
    name: '100acress.com',
    category: 'Real Estate Platform',
    filterGroup: 'Real Estate & Property',
    shortDescription:
      'Real estate platform and property discovery experience built for fast property search, project showcases, and buyer lead capture.',
    highlights: ['Property Discovery UX', 'Search & Filtering', 'Buyer Lead Capture'],
    url: '', // Editable project URL field
    image: '/src/assets/images/portfolio_100acress_realestate_1796936732586.jpg',
    imageAlt: '100acress.com modern luxury residential towers real estate platform preview',
    yearLabel: 'Real Estate Tech',
  },
  {
    id: 'hiredoor',
    name: 'Hiredoor',
    category: 'Recruitment & Hiring Platform',
    filterGroup: 'SaaS & Platforms',
    shortDescription:
      'Recruitment and hiring platform streamlining candidate discovery, employer job workflows, and structured applicant pipelines.',
    highlights: ['Candidate Pipeline', 'Employer Dashboard', 'Role Matching'],
    url: '', // Editable project URL field
    mockupVariant: 'hiredoor',
    imageAlt: 'Hiredoor recruitment and hiring platform interface preview',
    yearLabel: 'HR & Talent SaaS',
  },
  {
    id: 'challaneasy',
    name: 'ChallanEasy',
    category: 'Digital Challan Platform',
    filterGroup: 'SaaS & Platforms',
    shortDescription:
      'Digital challan-related platform focused on simplified lookup, guided resolution workflows, and clear status tracking.',
    highlights: ['Digital Lookup Flow', 'Guided Resolution', 'Clean Status Tracking'],
    url: '', // Editable project URL field
    mockupVariant: 'challaneasy',
    imageAlt: 'ChallanEasy digital challan platform interface preview',
    yearLabel: 'Civic & Utility Web',
  },
  {
    id: 'mti-globex',
    name: 'MTI Globex',
    category: 'Industrial & Copper Export',
    filterGroup: 'Industrial & Automotive',
    shortDescription:
      'Copper export and industrial business website engineered to showcase product specifications and generate B2B trade inquiries.',
    highlights: ['B2B Export Catalog', 'Global Trade Credibility', 'Inquiry Funnel'],
    url: 'https://www.mtiglobex.com/',
    image: '/src/assets/images/portfolio_mtiglobex_industrial_1796936732613.jpg',
    imageAlt: 'MTI Globex pure copper coils and industrial export showcase',
    yearLabel: 'Live Website',
  },
  {
    id: 'rawal-motors',
    name: 'Rawal Motors',
    category: 'Luxury Automotive & Parts',
    filterGroup: 'Industrial & Automotive',
    shortDescription:
      'Luxury car scrap purchasing and automotive spare parts website designed for quick valuation inquiries and parts discovery.',
    highlights: ['Vehicle Valuation Flow', 'Spare Parts Showcase', 'Mobile Conversion'],
    url: 'https://rawalmotors.com/',
    image: '/src/assets/images/portfolio_rawalmotors_automotive_1796936733089.jpg',
    imageAlt: 'Rawal Motors luxury automotive engineering and spare parts showcase',
    yearLabel: 'Live Website',
  },
  {
    id: 'grg-home-decoration',
    name: 'GRG Home Decoration',
    category: 'Interior Design & Decor',
    filterGroup: 'Hospitality & Lifestyle',
    shortDescription:
      'Interior design and home decoration business website presenting residential transformations, craftsmanship, and consultation booking.',
    highlights: ['Visual Portfolio Grid', 'Room Showcase', 'Consultation Capture'],
    url: '', // Editable project URL field
    image: '/src/assets/images/portfolio_grg_interior_1796936730913.jpg',
    imageAlt: 'GRG Home Decoration contemporary luxury living room interior showcase',
    yearLabel: 'Interior Studio',
  },
  {
    id: 'investors-avenue',
    name: 'Investors Avenue',
    category: 'Real Estate Investment',
    filterGroup: 'Real Estate & Property',
    shortDescription:
      'Real estate investment and property-related platform highlighting curated developments, market insights, and investor inquiries.',
    highlights: ['Investment Advisory UX', 'Curated Developments', 'Lead Generation'],
    url: 'https://investorsavenue.co.in/',
    mockupVariant: 'investorsavenue',
    imageAlt: 'Investors Avenue real estate investment platform preview',
    yearLabel: 'Live Website',
  },
  {
    id: 'easygo-hospitality',
    name: 'EasyGo Hospitality',
    category: 'Hospitality & Hotel Discovery',
    filterGroup: 'Hospitality & Lifestyle',
    shortDescription:
      'Hospitality and hotel discovery website featuring the property-specific Click Tiger Den landing experience for direct guest bookings.',
    highlights: ['Property Landing Page', 'Click Tiger Den', 'Direct Booking Flow'],
    url: 'https://easygohospitality.in/click-tiger-den',
    image: '/src/assets/images/portfolio_easygo_hospitality_1796936732931.jpg',
    imageAlt: 'EasyGo Hospitality Click Tiger Den luxury wilderness resort showcase',
    yearLabel: 'Live Website',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'One Partner for Multiple Digital Solutions',
    description:
      'Web development, SEO, AI agents, and custom software under one unified engineering and strategy team—eliminating fragmented vendors.',
  },
  {
    number: '02',
    title: 'Modern Technology Stack',
    description:
      'Built on React, Next.js, TypeScript, Node.js, and modern AI orchestration tools for speed, maintainability, and clean code.',
  },
  {
    number: '03',
    title: 'Business-Focused Development',
    description:
      'Every interface, automation rule, and page layout is structured around measurable lead capture, operational efficiency, and revenue.',
  },
  {
    number: '04',
    title: 'SEO-Friendly Website Architecture',
    description:
      'Semantic HTML, clean URL structures, fast Core Web Vitals, and schema markup are engineered from day one—never bolted on later.',
  },
  {
    number: '05',
    title: 'AI-Powered Automation',
    description:
      'Reduce manual follow-ups with intelligent WhatsApp assistants, automated lead qualification, and n8n integrations.',
  },
  {
    number: '06',
    title: 'Scalable Solutions',
    description:
      'Modular architectures and clean database schemas that adapt smoothly as your catalog, traffic, and internal team expand.',
  },
  {
    number: '07',
    title: 'Performance-Focused Development',
    description:
      'Lightweight assets, lazy-loaded media, and disciplined front-end engineering keep loading times snappy across mobile and desktop.',
  },
  {
    number: '08',
    title: 'Dedicated Project Support',
    description:
      'Clear communication, transparent milestones, and ongoing technical support after launch to keep systems running reliably.',
  },
];

export const WORK_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Understand',
    description: 'Understand your business model, target customers, bottlenecks, and technical requirements.',
    deliverable: 'Discovery brief & requirements audit',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Plan the right digital solution across website architecture, SEO structure, and AI workflows.',
    deliverable: 'System blueprint & roadmap',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Design, develop, and implement your website, custom software, or AI-powered CRM solution.',
    deliverable: 'Production code & QA testing',
  },
  {
    step: '04',
    title: 'Grow',
    description: 'Optimize search visibility, automate customer operations, and scale with data-backed iteration.',
    deliverable: 'SEO tuning & automation scaling',
  },
];

export const INDUSTRIES = [
  { name: 'Real Estate', focus: 'Property discovery portals, developer showcases & CRM lead routing' },
  { name: 'Hospitality', focus: 'Resort landing pages, direct booking funnels & guest concierge bots' },
  { name: 'Manufacturing', focus: 'B2B export catalogs, RFQ automation & distributor portals' },
  { name: 'Automotive', focus: 'Inventory showcases, valuation inquiry flows & spare parts catalogs' },
  { name: 'Interior Design', focus: 'Portfolio galleries, project storytelling & consultation booking' },
  { name: 'E-commerce', focus: 'High-converting storefronts, catalog SEO & WhatsApp order support' },
  { name: 'Education', focus: 'Admissions portals, student inquiry CRM & automated counseling workflows' },
  { name: 'Healthcare', focus: 'Clinic websites, local Google ranking & appointment reminders' },
  { name: 'Professional Services', focus: 'Authority websites, organic lead generation & client onboarding' },
  { name: 'Startups & Small Businesses', focus: 'MVP web apps, lean automation & rapid go-to-market launches' },
];
