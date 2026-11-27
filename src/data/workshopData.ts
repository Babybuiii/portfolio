export interface ArchitectureStage {
  step: string;
  label: string;
  module: string;
  detail: string;
}

export interface ProjectCaseStudy {
  slug: string;
  number: string;
  year: string;
  name: string;
  tagline: string;
  category: string;
  status: string;
  summary: string;
  problem: string;
  process: string;
  architectureSummary: string;
  stack: string[];
  highlights: string[];
  stages: ArchitectureStage[];
  capabilityTitle: string;
  capabilities: string[];
  liveUrl?: string;
  confidentialNote: string;
  visualType: 'knaf-erp' | 'uhc-registry' | 'ebazar-market' | 'unieats-mern';
  emblemSrc?: string;
  emblemAlt?: string;
}

export const WORKSHOP_OWNER = {
  brand: 'THE DIGITAL WORKSHOP',
  tagline: 'Built with intent. Not just code.',
  name: 'Sadman Shariare',
  role: 'Full-Stack Developer & System Architect',
  location: 'Chittagong, BD',
  country: 'Bangladesh',
  availability: 'AVAILABLE FOR SELECT PROJECTS',
  currentlyBuilding: 'KNAF Industrial ERP & CUET-E-Bazar',
  email: 'sadmanshariar23@gmail.com',
  phone: '+8801690091298',
  phoneHref: 'tel:+8801690091298',
  linkedin: 'https://www.linkedin.com/in/sadman-shariare-3964a1354',
  facebook: 'Sadman Shariar',
  portraitSrc: '/assets/portrait.jpg',
  education: {
    degree: 'B.Sc. in Computer Science & Engineering (CSE)',
    institution: 'Chittagong University of Engineering & Technology (CUET)',
    expectedGrad: "CUET CSE '22",
    focus: [
      'Database Management Systems (PostgreSQL, Prisma ORM, Normalization 1NF–BCNF)',
      'System Analysis & Design (Entity Lifecycles, RBAC & Multi-Actor Workflows)',
      'Full-Stack Web Engineering & Motion Architecture',
    ],
  },
  aboutNarrative: [
    'I build digital systems where relational data integrity and visual restraint reinforce each other. Rather than separating UI craft from database architecture, I design from structured business workflows upward—so interfaces feel responsive because their underlying pipelines are clear.',
    'Currently pursuing a B.Sc. in Computer Science & Engineering at CUET (CSE \u201922) while shipping full-stack production software across industrial ERP billing workflows, campus commerce marketplaces, national sporting registries, and restaurant operations.',
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'knaf',
    number: '001',
    year: '2026',
    name: 'KNAF.',
    tagline: 'Enterprise Industrial ERP & ACID Billing Engine for KNAF Fiber Plastic & Rubber Industry.',
    category: 'INDUSTRIAL ERP / POSTGRESQL',
    status: 'CONFIDENTIAL PRODUCTION BUILD',
    summary:
      'End-to-end operational backbone automating client leads, quotations, work orders, challan dispatches, ACID-transactional billing with flexible VAT regimes, collections, and executive reporting.',
    problem:
      'Industrial manufacturing workflows fracture quickly when sales quotations, warehouse dispatch challans, partial invoicing, advance adjustments, and bank/MFS settlements live in disconnected spreadsheets.',
    process:
      'Decomposed the commercial lifecycle into 22 normalized PostgreSQL tables, enforced 8-tier role-based permissions with strict input validation, added real-time multi-terminal synchronization, and engineered automated printable GST/VAT challans alongside spreadsheet exports.',
    architectureSummary:
      'React 19 + Vite + Tailwind CSS v4 client backed by a transactional PostgreSQL relational core, role-scoped authorization guards, real-time event syncing, and production deployment automation.',
    stack: ['React 19', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Express', 'Socket.io', 'Tailwind CSS v4', 'Motion'],
    highlights: [
      '22-entity relational data model spanning sales leads, quotations, production work orders, dispatches, bills, and payment receipts',
      'Transactional billing engine handling tax-exclusive, tax-inclusive, and tax-exempt VAT modes with partial payment reconciliation',
      '8-role authorization matrix covering executive leadership, accountants, engineering staff, and field officers',
      'Automated document generation for quotations, work orders, delivery challans, invoices, and VAT certificates',
    ],
    stages: [
      { step: '01', label: 'CRM LEAD & QUOTE', module: 'Commercial Intake', detail: 'Captures client requirements, line-item specs, and quotation approvals.' },
      { step: '02', label: 'PRODUCTION ORDER', module: 'Floor Scheduling', detail: 'Converts approved quotes into factory batches and tracked production queues.' },
      { step: '03', label: 'DISPATCH LEDGER', module: 'Challan Tracking', detail: 'Monitors staged, dispatched, and delivered shipments prior to billing.' },
      { step: '04', label: 'ACID BILLING & VAT', module: 'Settlement Core', detail: 'Executes atomic payment allocation across MFS, bank, cheque, and cash.' },
    ],
    capabilityTitle: 'CONFIDENTIAL // DELIVERED SYSTEM MODULES',
    capabilities: [
      '01 · Lead-to-Receipt Transactional Lifecycle',
      '02 · Multi-Mode VAT & Advance Settlement Engine',
      '03 · 8-Role Access Control & Audit Logging',
      '04 · Instant PDF Documents & Excel Reporting',
    ],
    confidentialNote: 'Confidential client codebase — interactive system walkthrough available on request.',
    visualType: 'knaf-erp',
    emblemSrc: '/assets/knaf-logo.png',
    emblemAlt: 'KNAF Fiber Plastic and Rubber Industry mark',
  },
  {
    slug: 'uhc',
    number: '002',
    year: '2026',
    name: 'UHC.',
    tagline: 'National American Field Trial, Chartered Club & Pedigree Registry Platform.',
    category: 'REGISTRY / GEOSPATIAL WEB',
    status: 'CONFIDENTIAL HUB PLATFORM',
    summary:
      'Centralized sporting platform uniting licensed field trials, chartered clubs, verified multi-generation pedigrees, interactive regional trial mapping, and official club gear.',
    problem:
      'Regional hunting and sporting clubs manage field trial brackets, kennel lineages, competition results, and event registrations across scattered documents and regional forums without unified verification.',
    process:
      'Designed an eager public landing experience paired with 6 modular on-demand operational workspaces, coordinated slide-over inspection panels for dogs, litters, events, and results, and interactive geospatial mapping.',
    architectureSummary:
      'Modular React 19 + TypeScript + Tailwind CSS v4 web platform with dynamic bundle splitting, interactive Leaflet trial maps, multi-drawer exploration, and role-gated member access.',
    stack: ['React 19', 'TypeScript', 'Leaflet Maps', 'Tailwind CSS v4', 'Vite', 'Lucide React'],
    highlights: [
      '6 modular operational portals for field events, chartered clubs, registered lineages, gear store, memberships, and unified administration',
      'Interactive geospatial trial locator mapping regional clubs and sanctioned events',
      'Deep lineage inspection workflows for verified pedigrees, litter records, and competition placements',
      'Member-gated registration tools paired with responsive storefront cart feedback',
    ],
    stages: [
      { step: '01', label: 'TRIAL DISCOVERY', module: 'Geospatial Locator', detail: 'Filters sanctioned field trials and night competitions across regions.' },
      { step: '02', label: 'CLUB CHARTERS', module: 'Club Network', detail: 'Unites chartered chapters including Oak Ridge, Blue Ridge, and Southern chapters.' },
      { step: '03', label: 'PEDIGREE TREE', module: 'Lineage Verification', detail: 'Presents verified multi-generation working histories and trial awards.' },
      { step: '04', label: 'MEMBER WORKSPACE', module: 'Unified Operations', detail: 'Consolidates competition entry, official merchandise, and member records.' },
    ],
    capabilityTitle: 'CONFIDENTIAL // PLATFORM ARCHITECTURE HIGHLIGHTS',
    capabilities: [
      '01 · 6 Code-Split Operational Sporting Hubs',
      '02 · Interactive Regional Geospatial Trial Map',
      '03 · Multi-Generation Pedigree & Result Inspection',
      '04 · Role-Gated Member Portal & Storefront Cart',
    ],
    confidentialNote: 'Confidential codebase — product demo and architecture overview available on request.',
    visualType: 'uhc-registry',
    emblemSrc: '/assets/uhc-featured.jpg',
    emblemAlt: 'Ultimate Hound Club visual',
  },
  {
    slug: 'cuet-e-bazar',
    number: '003',
    year: '2026',
    name: 'CUET-E-BAZAR.',
    tagline: 'Campus Commerce, Verified Shops & Multi-Role Marketplace Deployed Live.',
    category: 'FULL-STACK COMMERCE',
    status: 'LIVE DEPLOYMENT',
    summary:
      'Dedicated university marketplace enabling students to buy, sell, browse campus storefronts, claim giveaways, save wishlists, and message directly inside one unified web shell.',
    problem:
      'Campus peer-to-peer sales buried in social group feeds lack structured categories, verified local shops, reliable messaging, or moderation oversight.',
    process:
      'Built a role-separated App Router web application isolating public onboarding, buyer discovery, seller dashboards, and admin moderation, connected to real-time cloud auth and scalable media storage.',
    architectureSummary:
      'Next.js 16 + React 19 + TypeScript + Tailwind CSS + Framer Motion storefront backed by Firebase authentication and an Express + MongoDB + Cloudinary REST backend.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Firebase', 'Express', 'MongoDB'],
    highlights: [
      'Clean separation between unauthenticated onboarding, marketplace discovery, seller management, and moderation controls',
      'Dedicated campus storefronts, categorized item listings, saved wishlists, community giveaways, and direct buyer-seller messaging',
      'Automated cloud media handling paired with scheduled background data hygiene tasks',
      'Deployed publicly to production on Vercel for live university testing',
    ],
    stages: [
      { step: '01', label: 'IDENTITY GATE', module: 'Role Onboarding', detail: 'Authenticates student buyers, independent sellers, and campus shop owners.' },
      { step: '02', label: 'CATALOG ENGINE', module: 'Marketplace & Shops', detail: 'Powers structured product filtering, shop storefronts, and personal wishlists.' },
      { step: '03', label: 'GIVEAWAY & CHAT', module: 'Community Flow', detail: 'Handles item giveaway claims alongside direct buyer-to-seller messaging.' },
      { step: '04', label: 'ADMIN MODERATION', module: 'Platform Oversight', detail: 'Provides listing review, shop verification, and marketplace governance.' },
    ],
    capabilityTitle: 'CONFIDENTIAL SOURCE // LIVE PRODUCT FEATURES',
    capabilities: [
      '01 · Multi-Role Buyer, Seller, Shop & Admin Portals',
      '02 · Live Production Web App on Vercel',
      '03 · Real-Time Direct Messaging & Wishlists',
      '04 · Cloud Media Storage & Automated Moderation',
    ],
    liveUrl: 'https://cuet-e-bazar.vercel.app',
    confidentialNote: 'Source code is proprietary — test the live deployment or request an architecture walkthrough.',
    visualType: 'ebazar-market',
    emblemSrc: '/assets/cuet-e-bazar.png',
    emblemAlt: 'CUET-E-Bazar brand icon',
  },
  {
    slug: 'unieats-hub',
    number: '004',
    year: '2025',
    name: 'UNIEATS HUB.',
    tagline: 'MERN Campus Food Ordering Storefront & Merchant Operations Dashboard.',
    category: 'MERN PLATFORM',
    status: 'CONFIDENTIAL MERN BUILD',
    summary:
      'Two-sided campus food delivery system connecting university students to local kitchens with frictionless ordering and a dedicated restaurant owner fulfillment portal.',
    problem:
      'Campus eateries juggle peak meal rushes over manual calls and ad-hoc chat orders with zero centralized ticket states or menu stock toggles.',
    process:
      'Modeled restaurant catalogs, line-item carts, and kitchen fulfillment lifecycles in MongoDB, built validated REST controllers, and separated views for hungry students and busy kitchen staff.',
    architectureSummary:
      'Full MERN stack (MongoDB, Express.js, React, Node.js) uniting student ordering queues with real-time merchant ticket lifecycle management.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'REST APIs', 'System Analysis & Design'],
    highlights: [
      'Student storefront featuring restaurant browsing, menu filtering, cart assembly, and live order status visibility',
      'Merchant business dashboard enabling instant menu updates, item availability toggles, and incoming order dispatch',
      'Strict multi-stage order progression from placement through kitchen preparation to delivery completion',
      'Clean separation between public dining catalogs and merchant operational analytics',
    ],
    stages: [
      { step: '01', label: 'KITCHEN INDEX', module: 'Restaurant Directory', detail: 'Curated campus eatery storefront with real-time item availability.' },
      { step: '02', label: 'CART & CHECKOUT', module: 'Order Validation', detail: 'Server-verified meal customization, pricing totals, and order placement.' },
      { step: '03', label: 'MERCHANT QUEUE', module: 'Fulfillment Console', detail: 'Live incoming ticket board organized by kitchen preparation urgency.' },
      { step: '04', label: 'DISPATCH LOOP', module: 'Status Lifecycle', detail: 'Synchronizes Pending, Preparing, Ready, and Delivered updates live.' },
    ],
    capabilityTitle: 'CONFIDENTIAL // PLATFORM WORKFLOWS',
    capabilities: [
      '01 · Student Restaurant Discovery & Ordering',
      '02 · Dedicated Restaurant Owner Business Console',
      '03 · Multi-Stage Kitchen Ticket State Tracking',
      '04 · Server-Side Order Verification & Stock Toggles',
    ],
    confidentialNote: 'Confidential private build — live walkthrough and architecture demo available on request.',
    visualType: 'unieats-mern',
  },
];

export const TOOLBOX_COLUMNS = [
  {
    code: '01 / CLIENT',
    category: 'Frontend',
    note: 'Component architecture, type safety, geospatial UI & motion choreography.',
    technologies: [
      { name: 'TypeScript', scope: 'Strict models & validated interfaces' },
      { name: 'React 19', scope: 'Concurrent UI & custom hooks' },
      { name: 'Next.js 16', scope: 'App Router, SSR & dynamic views' },
      { name: 'Tailwind CSS v4', scope: 'Token-driven design systems' },
      { name: 'GSAP & ScrollTrigger', scope: 'Timeline & scroll choreography' },
      { name: 'Motion (Framer)', scope: 'Layout & interactive UI transitions' },
      { name: 'Leaflet', scope: 'Interactive geospatial mapping' },
    ],
  },
  {
    code: '02 / SERVER',
    category: 'Backend',
    note: 'Transactional APIs, RBAC enforcement, realtime sockets & validation.',
    technologies: [
      { name: 'Node.js & Express', scope: 'RESTful controllers & middleware' },
      { name: 'Prisma ORM', scope: 'Multi-entity relational ERP systems' },
      { name: 'Mongoose', scope: 'Document modeling & integrity' },
      { name: 'Socket.io', scope: 'Real-time multi-client synchronization' },
      { name: 'JWT & Firebase Auth', scope: 'Session security & role access control' },
      { name: 'Zod & jsPDF', scope: 'Runtime guards & automated PDF export' },
    ],
  },
  {
    code: '03 / SYSTEMS',
    category: 'Infrastructure',
    note: 'Normalized relational modeling, ACID safety & cloud deployment.',
    technologies: [
      { name: 'PostgreSQL', scope: 'ACID transactions, constraints & indexing' },
      { name: 'DBMS (1NF–BCNF)', scope: 'ER decomposition & schema normalization' },
      { name: 'MongoDB', scope: 'Flexible catalog & order persistence' },
      { name: 'System Analysis & Design', scope: 'Use cases, state flows & architecture' },
      { name: 'Vercel / Nginx / PM2', scope: 'Static, SSR & Node deployment' },
      { name: 'Git & Version Control', scope: 'Clean release management & branching' },
    ],
  },
];

export const CHAPTER_INDEX = [
  { id: 'hero', code: '01', label: 'COVER' },
  { id: 'work', code: '02', label: 'WORK' },
  { id: 'about', code: '03', label: 'ABOUT' },
  { id: 'process', code: '04', label: 'PROCESS' },
  { id: 'toolbox', code: '05', label: 'TOOLBOX' },
  { id: 'contact', code: '06', label: 'CONTACT' },
];
