// All site copy lives here so pages stay small. Edit freely.
export const site = {
  name: 'Zenvo Studio',
  email: 'umeshmali0928@gmail.com',
  instagram: '@zenvostudio',
  tagline: 'Social media · Websites · Apps',
  description: 'Zenvo Studio is a digital studio for social media marketing, website development and app development.',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export type Service = {
  slug: string; icon: 'social' | 'web' | 'app'; title: string; short: string; intro: string;
  bullets: string[]; deliverables: [string, string][]; steps: [string, string][]; stack: string[]; faqs: [string, string][];
};

export const services: Service[] = [
  {
    slug: 'social-media-marketing', icon: 'social', title: 'Social media marketing',
    short: 'Scroll-stopping content, smart paid campaigns and community management that turn followers into customers.',
    intro: 'We plan, create and run social media that people actually stop for — and we tie every post and campaign back to the numbers that matter to your business.',
    bullets: ['Content strategy and calendars', 'Reels, shorts and motion posts', 'Paid ads on Meta, LinkedIn and Google', 'Monthly analytics reports'],
    deliverables: [
      ['Strategy and positioning', 'Audience research, competitor review, content pillars and a tone of voice your whole team can follow.'],
      ['Content production', 'Reels, carousels, static posts, stories and short-form video, designed and edited in-house.'],
      ['Paid campaigns', 'Campaign setup, creative testing and budget management across Meta, LinkedIn and Google.'],
      ['Community management', 'Replies, comments and DMs handled in your brand voice, with escalation rules agreed up front.'],
      ['Influencer and creator collabs', 'Shortlists, outreach and briefs for creators that fit your audience.'],
      ['Reporting', 'A clear monthly report: what we posted, what worked, what we change next month.'],
    ],
    steps: [['Audit', 'We review your current channels, content and audience.'], ['Plan', 'A 30-day content calendar and campaign plan for sign-off.'], ['Create & publish', 'We produce, schedule and post, and manage the community.'], ['Report & refine', 'Monthly review and a sharper plan for the next month.']],
    stack: ['Instagram', 'LinkedIn', 'YouTube', 'Facebook', 'X', 'Meta Ads', 'Google Ads', 'Canva', 'Adobe Creative Cloud'],
    faqs: [['Which platforms do you manage?', 'Instagram, LinkedIn, YouTube, Facebook and X. We recommend focusing on the two or three where your audience actually spends time.'], ['Do you create the content or do we?', 'We do. You review and approve; we handle design, video, copy and scheduling.'], ['Is ad spend included in your fee?', 'No. Ad budget is paid directly to the platform, so you always see exactly where it goes.']],
  },
  {
    slug: 'website-development', icon: 'web', title: 'Website development',
    short: 'Custom-designed, lightning-fast websites with motion and interaction that make your brand feel premium.',
    intro: 'From a single landing page to a full company site or online store, we design and build websites that load fast, rank well and feel memorable.',
    bullets: ['UI/UX design and prototyping', 'Landing pages and company sites', 'E-commerce and CMS builds', 'SEO-ready, mobile-first code'],
    deliverables: [
      ['UX and wireframes', 'Site map, user flows and wireframes so structure is settled before visual design.'],
      ['Visual design', 'A custom look with motion and interaction, designed in Figma and signed off page by page.'],
      ['Development', 'Clean, fast front-end code with Astro, Next.js or WordPress, depending on what fits you best.'],
      ['CMS and e-commerce', 'Editable content and online stores with Shopify, WooCommerce or a headless CMS.'],
      ['SEO foundations', 'Semantic markup, meta tags, sitemaps, structured data and Core Web Vitals tuned from day one.'],
      ['Launch and care', 'Domain, hosting, analytics setup and an optional monthly care plan.'],
    ],
    steps: [['Discover', 'Goals, audience, content and technical needs.'], ['Design', 'Wireframes, then full visual designs you can click through.'], ['Build', 'Development in sprints with a live staging link.'], ['Launch', 'Testing, go-live, analytics and handover training.']],
    stack: ['Astro', 'Next.js', 'React', 'WordPress', 'Shopify', 'Webflow', 'Figma', 'Vercel', 'Netlify'],
    faqs: [['How long does a website take?', 'Most marketing websites take three to six weeks from kickoff to launch, depending on pages, content and integrations.'], ['Will I be able to update my site myself?', 'Yes. We build on easy-to-edit CMS platforms and hand over a short training session and guide.'], ['Do you write the content?', 'We can. Copywriting is available as an add-on, or we can polish content you provide.']],
  },
  {
    slug: 'app-development', icon: 'app', title: 'App development',
    short: 'iOS, Android and web apps that feel native, from first prototype to app-store launch and beyond.',
    intro: 'We take app ideas from a rough sketch to a polished product in the App Store and Google Play — and keep improving them after launch.',
    bullets: ['Product discovery and MVPs', 'React Native and Flutter apps', 'Dashboards and web apps', 'Maintenance and scaling'],
    deliverables: [
      ['Product discovery', 'Workshops to define users, core features and what the first version must do.'],
      ['UX and UI design', 'Clickable prototypes tested with real users before development begins.'],
      ['Cross-platform apps', 'One codebase for iOS and Android with React Native or Flutter.'],
      ['Web apps and dashboards', 'Admin panels, customer portals and internal tools that work in any browser.'],
      ['Backend and APIs', 'Authentication, databases, payments and integrations with the tools you already use.'],
      ['Store launch and support', 'App Store and Google Play submission, then monthly care for updates and new features.'],
    ],
    steps: [['Discover', 'Define the problem, users and the MVP scope.'], ['Prototype', 'Clickable designs to test the idea early.'], ['Build', 'Two-week sprints with a test build every sprint.'], ['Launch & scale', 'Store release, monitoring and a roadmap for what comes next.']],
    stack: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Node.js', 'Firebase', 'Supabase', 'PostgreSQL', 'Stripe', 'Razorpay'],
    faqs: [['Native or cross-platform?', 'For most products, cross-platform (React Native or Flutter) is faster and more affordable. We recommend native only when the app needs it.'], ['Do you support apps after launch?', 'We offer monthly care plans covering updates, bug fixes, OS compatibility and new features.'], ['Who owns the code?', 'You do. Full source code and accounts are handed over at the end of the project.']],
  },
];

export const camps: [string, string, string, number][] = [
  ['Base camp', 'Discover', 'We learn your business, audience and competitors, then set clear goals.', 0],
  ['Camp one', 'Design', 'Moodboards, wireframes and prototypes you can click before anything is built.', .36],
  ['Camp two', 'Build', 'Engineering and content production in short sprints with weekly demos.', .7],
  ['Summit', 'Launch & grow', 'We ship, measure and keep improving with data-driven iterations.', 1],
];

// Placeholder concepts — replace with real case studies.
export const work = [
  { title: 'Nova Wear', kind: 'Social campaign · Brand growth', tag: 'Social', seed: 1, summary: 'A launch campaign concept for a streetwear label: short-form video, creator collabs and a paid push around a product drop.' },
  { title: 'Pulse Fitness', kind: 'Mobile app · iOS and Android', tag: 'App', seed: 2, summary: 'A workout-booking app concept with class schedules, memberships and reminders, built once for both platforms.' },
  { title: 'Orbit Analytics', kind: 'Ad performance dashboard', tag: 'Web', seed: 3, summary: 'A reporting dashboard concept that pulls ad results from several platforms into one clear weekly view.' },
  { title: 'Aether Realty', kind: 'Website · Design and build', tag: 'Web', seed: 4, summary: 'A property website concept with map search, listing pages and an enquiry flow that routes leads to agents.' },
  { title: 'Lumen Café', kind: 'Brand identity · Social', tag: 'Social', seed: 5, summary: 'A café rebrand concept: logo, menu design and an Instagram grid that carries the new look.' },
  { title: 'Kite Learning', kind: 'Web app · Course platform', tag: 'App', seed: 6, summary: 'An online course platform concept with lessons, quizzes and progress tracking for students.' },
];

export type Product = {
  name: string; slug: string; url: string | null; domain: string; badge: string; visual: 'code' | 'calc' | 'tubes' | 'image' | 'shot'; image?: string;
  text: string; feats: string[]; audience: string; price: string; where: string;
  legal?: { terms: string; privacy: string };
};

export const products: Product[] = [
  {
    name: 'CodeUnpack', slug: 'codeunpack', url: 'https://codeunpack.com', domain: 'codeunpack.com', badge: 'Free · 91 tools', visual: 'shot', image: '/images/codeunpack.webp',
    text: 'A collection of 91 free developer tools that run in the browser, for debugging API responses, inspecting tokens, testing patterns and converting data. Your input is processed locally, and no account is needed.',
    feats: ['JSON, XML, YAML, SQL formatters', 'Base64, URL, JWT decoders', 'Validators and regex', 'UUIDs and hashes', 'Subnet and cron calculators'],
    audience: 'Developers who need to debug API responses, inspect tokens, test patterns or convert data formats.',
    price: 'Free to use', where: 'Web',
  },
  {
    name: 'FinCalcPrime', slug: 'fincalcprime', url: 'https://fincalcprime.com', domain: 'fincalcprime.com', badge: 'Free · 40+ calculators', visual: 'shot', image: '/images/fincalcprime.webp',
    text: 'Free financial calculators made for India, covering investments, taxes, loans, retirement, trading and small business. Calculations run instantly in the browser, with no sign-up.',
    feats: ['SIP and CAGR', 'EMI and loans', 'Income tax, old vs new regime', 'PPF, FD, NPS', 'GST and HRA'],
    audience: 'Indian investors, taxpayers, borrowers, traders and small business owners who want quick financial estimates.',
    price: 'Free to use', where: 'Web',
  },
  {
    name: 'Pourit', slug: 'pourit', url: null, domain: 'Google Play', badge: 'Android · Coming soon', visual: 'image', image: '/images/pourit.webp',
    text: 'Pourit: Water Sort Puzzle is a relaxing colour-sorting game for Android. Pour coloured water between tubes until every tube holds a single colour.',
    feats: ['Water sort puzzle', 'Tap to pour', 'Android', 'Free, ad-supported'],
    audience: 'Anyone who enjoys calm, bite-sized logic puzzles on their phone.',
    price: 'Free, supported by ads', where: 'Google Play (Android) — coming soon',
    legal: { terms: '/products/pourit/terms', privacy: '/products/pourit/privacy' },
  },
];

export const legalContact = {
  owner: 'Zenvo Studio',
  email: 'umeshmali0928@gmail.com',
  country: 'India',
  effective: '2 December 2026',
};

export const faqs: [string, string][] = [
  ['How long does a project take?', 'Most marketing websites take three to six weeks. Apps usually run in phases, starting with an MVP in eight to twelve weeks. Social media retainers start with a 30-day plan.'],
  ['Do you work with startups and small businesses?', 'Yes. We scope projects to fit early-stage budgets and can start with a focused MVP or a single landing page.'],
  ['Can you handle social, website and app together?', 'Yes — that is what we are built for. One team keeps your brand consistent across every channel.'],
  ['How do we communicate during a project?', 'A shared project board, a weekly check-in call and a dedicated point of contact on our side.'],
  ['Do you support work after launch?', 'We offer monthly care plans covering updates, fixes, content and new features.'],
];

export const values: [string, string][] = [
  ['One team, end to end', 'Strategy, design, engineering and content under one roof, so nothing gets lost between agencies.'],
  ['Craft over templates', 'Every brand gets a custom look and motion that fits it — never a theme with the logo swapped.'],
  ['Clear and honest', 'Fixed scopes, plain-language updates and no surprise invoices.'],
  ['Built to grow', 'Fast, maintainable code and content systems that keep working long after launch.'],
];
