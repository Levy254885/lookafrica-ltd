/**
 * Built-in (fallback) content for LOOK AFRICA GROUP LIMITED.
 *
 * Everything here is editable from /admin. When Firestore has no stored value for a
 * collection, the website renders these defaults. Fields that have not been supplied
 * by the company (phone, address, social links, registration details) are left empty
 * on purpose: they are hidden on the public site until filled in from the dashboard.
 */

export type SiteSettings = {
  name: string;
  short: string;
  tagline: string;
  phone: string;
  email: string;
  whatsapp: string;
  ctaLabel: string;
  ctaLink: string;
  cta2Label: string;
  cta2Link: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  country: string;
  logoLight: string;
  logoDark: string;
  favicon: string;
  ogImage: string;
  linkedin: string;
  x: string;
  facebook: string;
  instagram: string;
  youtube: string;
  footerHeadline: string;
  footerBlurb: string;
  footerBadgeText: string;
  copyright: string;
  seoTitle: string;
  seoDescription: string;
  siteVisible: boolean;
  maintenanceMessage: string;
};

export const SITE: SiteSettings = {
  name: "LOOK AFRICA GROUP LIMITED",
  short: "LOOK AFRICA",
  tagline: "A diversified African business and technology group",
  phone: "",
  email: "",
  whatsapp: "",
  ctaLabel: "Get In Touch",
  ctaLink: "/contact",
  cta2Label: "Our Divisions",
  cta2Link: "/divisions",
  addressLine1: "",
  addressLine2: "",
  city: "",
  country: "",
  logoLight: "",
  logoDark: "",
  favicon: "",
  ogImage: "",
  linkedin: "",
  x: "",
  facebook: "",
  instagram: "",
  youtube: "",
  footerHeadline: "Building Africa's Next Generation Of Business And Technology.",
  footerBlurb:
    "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group focused on business services, digital solutions, brokerage and opportunities across Africa and internationally.",
  footerBadgeText: "BUSINESS · TECHNOLOGY · BROKERAGE · DIGITAL · AFRICA ·",
  copyright: "LOOK AFRICA GROUP LIMITED. All rights reserved.",
  seoTitle: "LOOK AFRICA GROUP LIMITED | African Business & Technology Group",
  seoDescription:
    "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group: business services, digital solutions, technology and brokerage across Africa and internationally.",
  siteVisible: true,
  maintenanceMessage: "Our website is being updated. Please check back shortly.",
};

/* ----------------------------------------------------------------------------
 * Divisions (the LOOK AFRICA ecosystem)
 * -------------------------------------------------------------------------- */

export type Division = {
  slug: string;
  number: string;
  title: string;
  short: string;
  summary: string;
  detail: string[];
  highlights: string[];
  capabilities: { title: string; body: string }[];
  audience: string[];
  tags: string[];
  faqs: { q: string; a: string }[];
  image: string;
  logo: string;
  link: string;
  published: boolean;
};

const IMG = {
  team: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
  office: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
  meeting: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
  work: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80",
  data: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
  tech: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=80",
};

const GENERIC_FAQ = (name: string) => [
  {
    q: `How do I find out more about ${name}?`,
    a: "Use the contact form on this website and tell us what you are looking for. A member of the LOOK AFRICA team will respond.",
  },
  {
    q: "Is this division part of LOOK AFRICA GROUP LIMITED?",
    a: "Yes. It is one of the businesses within the LOOK AFRICA ecosystem, operating under the LOOK AFRICA GROUP LIMITED parent company.",
  },
];

export const DIVISIONS: Division[] = [
  {
    slug: "look-africa-lead-hunter",
    number: "01",
    title: "LOOK AFRICA LEAD HUNTER",
    short:
      "A lead generation and website auditing platform that helps businesses and developers discover opportunities, evaluate websites and manage potential clients.",
    summary:
      "LOOK AFRICA LEAD HUNTER helps businesses and developers discover opportunities, evaluate websites and manage potential clients in one place.",
    detail: [
      "Lead Hunter combines lead generation with website auditing. Teams can identify businesses that may need their services, review the state of those businesses' websites, and keep track of each potential client through the sales process.",
      "It is designed for agencies, freelancers, developers and business teams who want a more structured and evidence-based way to find and approach new clients.",
    ],
    highlights: [
      "Discover businesses and opportunities worth approaching",
      "Evaluate a prospect's website before the first conversation",
      "Manage potential clients and follow-ups in one workflow",
    ],
    capabilities: [
      { title: "Lead generation", body: "Find and organise potential clients and business opportunities." },
      { title: "Website auditing", body: "Review prospect websites to understand where you can add value." },
      { title: "Client management", body: "Track potential clients from first contact to conversation." },
    ],
    audience: ["Agencies and freelancers", "Web developers", "Business development teams"],
    tags: ["Lead generation", "Website audits", "Client management"],
    faqs: GENERIC_FAQ("LOOK AFRICA LEAD HUNTER"),
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    logo: "",
    link: "",
    published: true,
  },
  {
    slug: "look-africa-hosting",
    number: "02",
    title: "LOOK AFRICA HOSTING",
    short: "Web hosting, infrastructure and digital deployment services.",
    summary:
      "LOOK AFRICA HOSTING provides web hosting, infrastructure and digital deployment services for businesses and developers.",
    detail: [
      "LOOK AFRICA HOSTING supports businesses and developers who need a dependable home for their websites and applications, along with the infrastructure and deployment services that keep them running.",
    ],
    highlights: ["Web hosting", "Infrastructure services", "Digital deployment"],
    capabilities: [
      { title: "Web hosting", body: "Hosting for business websites and web applications." },
      { title: "Infrastructure", body: "The underlying infrastructure digital products depend on." },
      { title: "Deployment", body: "Services that help teams launch and maintain digital products." },
    ],
    audience: ["Businesses launching or moving a website", "Developers and agencies", "SMEs going digital"],
    tags: ["Hosting", "Infrastructure", "Deployment"],
    faqs: GENERIC_FAQ("LOOK AFRICA HOSTING"),
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80",
    logo: "",
    link: "",
    published: true,
  },
  {
    slug: "look-africa-search",
    number: "03",
    title: "LOOK AFRICA SEARCH",
    short: "Business discovery and search services connecting users with relevant businesses and opportunities.",
    summary:
      "LOOK AFRICA SEARCH connects users with relevant businesses and opportunities through business discovery and search services.",
    detail: [
      "LOOK AFRICA SEARCH is built around discovery: helping people and organisations find the businesses and opportunities that matter to them, and helping businesses be found.",
    ],
    highlights: ["Business discovery", "Search services", "Connecting users with opportunities"],
    capabilities: [
      { title: "Business discovery", body: "Find relevant businesses across markets and categories." },
      { title: "Search services", body: "Search that connects users with what they are looking for." },
      { title: "Opportunity matching", body: "Bring businesses and opportunities together." },
    ],
    audience: ["Businesses that want to be found", "Buyers, partners and investors", "Everyday users looking for businesses"],
    tags: ["Discovery", "Search", "Opportunities"],
    faqs: GENERIC_FAQ("LOOK AFRICA SEARCH"),
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    logo: "",
    link: "",
    published: true,
  },
  {
    slug: "leev-cel-sme-os",
    number: "04",
    title: "LEEV CEL SME OS",
    short: "Business management software designed to help small and medium-sized enterprises manage their operations.",
    summary:
      "LEEV CEL SME OS is business management software designed to help small and medium-sized enterprises manage their operations.",
    detail: [
      "LEEV CEL SME OS is an operating system for small and medium-sized enterprises. It is designed to give SME owners and teams a single, practical place to run the day-to-day work of their business.",
    ],
    highlights: ["Built for small and medium-sized enterprises", "Business management in one place", "Designed around everyday operations"],
    capabilities: [
      { title: "Operations", body: "Manage the day-to-day running of the business." },
      { title: "Business management", body: "Software that supports owners and teams as the business grows." },
      { title: "SME focus", body: "Designed for the realities of small and medium-sized enterprises." },
    ],
    audience: ["SME owners and managers", "Growing teams", "Entrepreneurs formalising their operations"],
    tags: ["SME", "Business software", "Operations"],
    faqs: GENERIC_FAQ("LEEV CEL SME OS"),
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1400&q=80",
    logo: "",
    link: "",
    published: true,
  },
  {
    slug: "hukan-seo-auditor",
    number: "05",
    title: "HUKAN SEO AUDITOR",
    short: "SEO auditing, website performance analysis and reporting tools.",
    summary:
      "HUKAN SEO AUDITOR provides SEO auditing, website performance analysis and reporting tools.",
    detail: [
      "HUKAN SEO AUDITOR helps teams understand how a website performs in search and where it can improve, with auditing, performance analysis and reporting tools.",
    ],
    highlights: ["SEO auditing", "Website performance analysis", "Reporting tools"],
    capabilities: [
      { title: "SEO auditing", body: "Review a website against search best practice." },
      { title: "Performance analysis", body: "Understand how a website performs for visitors." },
      { title: "Reporting", body: "Clear reports that can be shared with clients and teams." },
    ],
    audience: ["Agencies and SEO professionals", "Website owners", "Developers"],
    tags: ["SEO", "Performance", "Reporting"],
    faqs: GENERIC_FAQ("HUKAN SEO AUDITOR"),
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
    logo: "",
    link: "",
    published: true,
  },
];

/* ----------------------------------------------------------------------------
 * Sectors & opportunities
 * -------------------------------------------------------------------------- */

export type Sector = {
  slug: string;
  name: string;
  short: string;
  opportunities: string[];
  focus: string[];
  approach: string;
  outcomes: string[];
  image: string;
  published: boolean;
};

export const SECTORS: Sector[] = [
  {
    slug: "business-services",
    name: "Business Services",
    short: "Practical services that help businesses operate and grow across African markets.",
    opportunities: ["Support for businesses entering or expanding in African markets", "Services that help organisations operate efficiently"],
    focus: ["Business support", "Market entry", "Operations"],
    approach:
      "LOOK AFRICA works with businesses to understand their goals and connect them with the services, platforms and partners that fit.",
    outcomes: ["Clearer path to market", "Better operational support", "Stronger business relationships"],
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1400&q=80",
    published: true,
  },
  {
    slug: "digital-solutions",
    name: "Digital Solutions",
    short: "Websites, platforms and digital tools that help organisations compete online.",
    opportunities: ["Moving operations and customer relationships online", "Building and improving digital products"],
    focus: ["Websites", "Platforms", "Digital tools"],
    approach:
      "Through our divisions, LOOK AFRICA provides tools for hosting, auditing, discovery and lead generation that support digital growth.",
    outcomes: ["Stronger digital presence", "Better visibility", "More informed decisions"],
    image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1400&q=80",
    published: true,
  },
  {
    slug: "technology",
    name: "Technology",
    short: "Software and infrastructure for businesses of every size.",
    opportunities: ["Software that fits how African businesses work", "Infrastructure for digital products"],
    focus: ["Software", "Infrastructure", "Deployment"],
    approach:
      "We build and operate technology products that solve concrete business problems, from SME management to hosting.",
    outcomes: ["Reliable technology foundations", "Faster deployment", "Scalable operations"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80",
    published: true,
  },
  {
    slug: "brokerage",
    name: "Brokerage",
    short: "Connecting buyers, sellers, partners and opportunities.",
    opportunities: ["Introductions between businesses and partners", "Facilitating commercial opportunities"],
    focus: ["Introductions", "Deal facilitation", "Partnerships"],
    approach:
      "LOOK AFRICA acts as a connector, bringing the right parties together around credible business opportunities.",
    outcomes: ["Qualified introductions", "New commercial relationships", "Faster progress on opportunities"],
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1400&q=80",
    published: true,
  },
  {
    slug: "international-opportunities",
    name: "African & International Opportunities",
    short: "Opportunities across Africa and for international partners looking to work with Africa.",
    opportunities: ["Partners seeking access to African markets", "African businesses seeking international reach"],
    focus: ["Africa", "International markets", "Cross-border partnerships"],
    approach:
      "We help organisations on both sides of a cross-border opportunity find each other and move forward with confidence.",
    outcomes: ["Wider market access", "Credible partnerships", "Long-term relationships"],
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=80",
    published: true,
  },
];

/* ----------------------------------------------------------------------------
 * Articles / news
 * -------------------------------------------------------------------------- */

export type ArticleSection = { h: string; p: string[] };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  image: string;
  author: string;
  status: "published" | "draft";
  body: ArticleSection[];
};

export const ARTICLES: Article[] = [
  {
    slug: "introducing-look-africa-group",
    title: "Introducing LOOK AFRICA GROUP LIMITED",
    excerpt:
      "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group. This is who we are and where we are heading.",
    date: "2026-11-27",
    readTime: "2 min read",
    category: "Company News",
    tags: ["Company", "Vision"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    author: "LOOK AFRICA",
    status: "published",
    body: [
      {
        h: "A diversified African group",
        p: [
          "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group focused on business services, digital solutions, technology, brokerage and opportunities across Africa and internationally.",
          "The group is organised as an ecosystem of businesses, each focused on a specific problem: finding leads, hosting websites, discovering businesses, managing SMEs and auditing website performance.",
        ],
      },
      {
        h: "Looking ahead",
        p: ["We will use this space to share company news, product updates and articles about doing business and building technology in Africa."],
      },
    ],
  },
  {
    slug: "the-look-africa-ecosystem",
    title: "The LOOK AFRICA ecosystem: five businesses, one group",
    excerpt:
      "An overview of LOOK AFRICA LEAD HUNTER, LOOK AFRICA HOSTING, LOOK AFRICA SEARCH, LEEV CEL SME OS and HUKAN SEO AUDITOR.",
    date: "2026-11-27",
    readTime: "3 min read",
    category: "Divisions",
    tags: ["Divisions", "Products"],
    image: "https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&w=1400&q=80",
    author: "LOOK AFRICA",
    status: "published",
    body: [
      {
        h: "Five divisions",
        p: [
          "LOOK AFRICA LEAD HUNTER is a lead generation and website auditing platform. LOOK AFRICA HOSTING provides web hosting, infrastructure and digital deployment services. LOOK AFRICA SEARCH connects users with relevant businesses and opportunities.",
          "LEEV CEL SME OS is business management software for small and medium-sized enterprises, and HUKAN SEO AUDITOR offers SEO auditing, website performance analysis and reporting tools.",
        ],
      },
    ],
  },
];

export const ARTICLE_CATEGORIES = ["Company News", "Divisions", "Technology", "Business", "Africa & Opportunities"];

/* ----------------------------------------------------------------------------
 * Homepage / about copy
 * -------------------------------------------------------------------------- */

export type HomeCopy = {
  aboutEyebrow: string;
  aboutTitle: string;
  aboutBody: string;
  aboutImage1: string;
  aboutImage1Alt: string;
  aboutImage2: string;
  aboutImage2Alt: string;
  learnMoreLabel: string;
  solutionsEyebrow: string;
  solutionsTitle: string;
  valuesEyebrow: string;
  valuesTitle: string;
  valuesBody: string;
  ctaBanner: string;
  ctaLabel: string;
  whyEyebrow: string;
  whyTitle: string;
  whyBody: string;
  whyLabel: string;
  why: { t: string; d: string; dark: boolean }[];
  divisionsEyebrow: string;
  divisionsTitle: string;
  divisionsReadMore: string;
  divisionsCtaText: string;
  divisionsCtaLabel: string;
  sectorsEyebrow: string;
  sectorsTitle: string;
  sectorsLink: string;
  articlesEyebrow: string;
  articlesTitle: string;
  articlesReadMore: string;
  testimonialsEyebrow: string;
  testimonialsTitle: string;
  partnersTitle: string;
  partnersBody: string;
  chatEyebrow: string;
  chatTitle: string;
  chatBody: string;
  contactEyebrow: string;
  contactTitle: string;
  mapImage: string;
};

export const HOME: HomeCopy = {
  aboutEyebrow: "About LOOK AFRICA",
  aboutTitle: "A Group Built For Africa's Business And Technology Future",
  aboutBody:
    "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group. Through our divisions we provide business services, digital solutions, technology, brokerage and access to opportunities across Africa and internationally.",
  aboutImage1: IMG.team,
  aboutImage1Alt: "A team collaborating in a working session",
  aboutImage2: IMG.office,
  aboutImage2Alt: "Colleagues reviewing plans together",
  learnMoreLabel: "Learn more",
  solutionsEyebrow: "Technology & digital solutions",
  solutionsTitle: "What We Offer",
  valuesEyebrow: "Vision, mission and values",
  valuesTitle: "Long-term thinking, built into everything we do.",
  valuesBody:
    "Our ambition is to build credible, lasting businesses that create opportunity across Africa and connect Africa with the world.",
  ctaBanner:
    "Looking for a partner, a platform or an opportunity? Tell us what you are working on and we will point you in the right direction.",
  ctaLabel: "Start a conversation",
  whyEyebrow: "Why work with LOOK AFRICA",
  whyTitle: "A Partner For The Long Term",
  whyBody:
    "We combine business understanding with technology, and a clear commitment to credibility and long-term relationships.",
  whyLabel: "Learn more",
  why: [
    { t: "Business And Technology", d: "A group that understands both commercial realities and the technology that supports them.", dark: false },
    { t: "An Integrated Ecosystem", d: "Five divisions that work alongside each other across hosting, search, leads, SME software and SEO.", dark: true },
    { t: "Africa And Beyond", d: "Rooted in Africa and open to international partners and opportunities.", dark: true },
    { t: "Long-Term Vision", d: "We build for durability and trust, not short-term noise.", dark: false },
  ],
  divisionsEyebrow: "Our divisions",
  divisionsTitle: "The LOOK AFRICA Ecosystem",
  divisionsReadMore: "Read more",
  divisionsCtaText: "Looking for the right division for your business? Talk to us.",
  divisionsCtaLabel: "Talk to us",
  sectorsEyebrow: "Opportunities",
  sectorsTitle: "Opportunities Across Africa And Beyond",
  sectorsLink: "All opportunities",
  articlesEyebrow: "News & articles",
  articlesTitle: "Latest From LOOK AFRICA",
  articlesReadMore: "Read more",
  testimonialsEyebrow: "Testimonials",
  testimonialsTitle: "What Our Partners Say",
  partnersTitle: "Our partners and clients",
  partnersBody: "Organisations we work with.",
  chatEyebrow: "However you prefer",
  chatTitle: "Talk To Us However You Prefer.",
  chatBody: "Reach the LOOK AFRICA team through the channels below.",
  contactEyebrow: "Contact us",
  contactTitle: "Our Team Will Respond",
  mapImage: "https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg",
};

export type AboutCopy = {
  introEyebrow: string;
  introTitle: string;
  introBody: string[];
  visionTitle: string;
  vision: string;
  missionTitle: string;
  mission: string;
  valuesTitle: string;
  values: { title: string; body: string }[];
  image: string;
  imageAlt: string;
};

export const ABOUT: AboutCopy = {
  introEyebrow: "Who we are",
  introTitle: "LOOK AFRICA GROUP LIMITED",
  introBody: [
    "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group focused on business services, digital solutions, technology, brokerage and opportunities across Africa and internationally.",
    "The group brings together a growing ecosystem of businesses, from lead generation and website auditing to hosting, business discovery, SME software and SEO analysis.",
  ],
  visionTitle: "Our vision",
  vision:
    "To be a respected African business and technology group that creates lasting opportunity across the continent and connects Africa with the world.",
  missionTitle: "Our mission",
  mission:
    "To build and operate credible businesses and technology products that help organisations grow, operate efficiently and find opportunity.",
  valuesTitle: "Core values",
  values: [
    { title: "Credibility", body: "We say what we can do and we deliver it." },
    { title: "Innovation", body: "We use technology to solve real business problems." },
    { title: "Professionalism", body: "We hold ourselves to high standards in every engagement." },
    { title: "Long-term thinking", body: "We build for durability, not for the short term." },
    { title: "Africa and the world", body: "We are rooted in Africa and open to international partnership." },
  ],
  image: IMG.team,
  imageAlt: "The LOOK AFRICA team at work",
};

export type FaqItem = { q: string; a: string };
export const SITE_FAQ: FaqItem[] = [
  {
    q: "What is LOOK AFRICA GROUP LIMITED?",
    a: "A diversified African business and technology group focused on business services, digital solutions, technology, brokerage and opportunities across Africa and internationally.",
  },
];

export type GalleryItem = { title: string; image: string; alt: string; album: string; published: boolean };
export const GALLERY: GalleryItem[] = [];

export type SeoEntry = { page: string; path: string; title: string; description: string; ogImage: string };
export const SEO_PAGES: SeoEntry[] = [
  { page: "Home", path: "/", title: "", description: "", ogImage: "" },
  { page: "About", path: "/about", title: "About LOOK AFRICA GROUP LIMITED", description: "Our vision, mission and values.", ogImage: "" },
  { page: "Divisions", path: "/divisions", title: "Our Divisions | LOOK AFRICA", description: "The LOOK AFRICA business ecosystem.", ogImage: "" },
  { page: "Opportunities", path: "/industries", title: "Opportunities | LOOK AFRICA", description: "African and international business opportunities.", ogImage: "" },
  { page: "News & Articles", path: "/insights", title: "News & Articles | LOOK AFRICA", description: "Company news and articles.", ogImage: "" },
  { page: "Contact", path: "/contact", title: "Contact LOOK AFRICA", description: "Business enquiries and contact details.", ogImage: "" },
];
