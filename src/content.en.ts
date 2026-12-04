// English content of liftdigi.cz — same structure as content.ts (Czech).
// Services are in the same order as in content.ts; their URLs are mapped in src/i18n.ts.
import type { IconName, Service } from "./content";
import * as cs from "./content";

export type { IconName, Service, Reference } from "./content";

export const company = {
  ...cs.company,
  tagline: "Lifting digital projects higher",
  area: "Remote, working with clients worldwide",
};

export const images = cs.images;

export const services: Service[] = [
  {
    slug: "websites-and-e-shops",
    image: "/img/sluzby/weby-a-e-shopy.jpg",
    icon: "Globe",
    title: "Websites & e-shops",
    short: "Custom websites, e-shops and B2B portals that bring in customers.",
    intro: "We design, build and launch a website or e-shop that loads fast and that you can easily update yourself.",
    deliverables: [
      { title: "Custom UX and design", text: "We find out what your customers need and design an intuitive site. No off-the-shelf template." },
      { title: "Development and launch", text: "A fast, secure website that works on mobile and ranks well on Google." },
      { title: "E-shops and B2B", text: "E-shops for consumers and ordering portals for business customers with their own price lists." },
      { title: "Speed and accessibility", text: "We fine-tune speed and accessibility, so nobody waits and everyone can use the site." },
    ],
    outcomes: ["A website that brings in enquiries", "Easy content management", "Speed and strong Google rankings"],
    stack: ["PHP", "JavaScript", "React", "Vue", "Next.js", "WordPress", "WooCommerce", "Shoptet", "Shopify", "Figma"],
  },
  {
    slug: "apps",
    image: "/img/sluzby/aplikace.jpg",
    icon: "Smartphone",
    title: "Custom apps & systems",
    short: "Web and mobile apps, MVPs for startups and internal systems for businesses.",
    intro: "We turn your idea into an app or system that saves you work. We start with a small version you can quickly test with real users.",
    deliverables: [
      { title: "MVPs for startups", text: "A first working version of your product to validate the idea with customers and investors." },
      { title: "Bookings and orders", text: "Booking, ordering and client systems built exactly around your process." },
      { title: "Internal tools", text: "Admin panels, records and portals that replace spreadsheets and manual work." },
      { title: "Mobile apps", text: "iOS and Android apps, from prototype to release in the stores." },
    ],
    outcomes: ["Fast idea validation", "Less manual work", "A system that grows with you"],
    stack: ["React", "Vue", "Next.js", "PHP", "JavaScript", "Web apps", "iOS", "Android", "Figma"],
  },
  {
    slug: "modernization-and-redesign",
    icon: "RefreshCw",
    title: "Modernization & redesign",
    image: "/img/sluzby/modernizace-a-redesign.jpg",
    short: "We move your old website or app to modern technology and a modern look.",
    intro: "An outdated website, a slow app or a system you're afraid to touch? We move it to modern technology, refresh the design and keep what works, including your Google rankings.",
    deliverables: [
      { title: "Audit and plan", text: "We review the code, speed, security and SEO and propose what to rewrite and what to keep." },
      { title: "Rewrite on modern tech", text: "We move old code to current technology, so it's fast, secure and easy to develop further." },
      { title: "Redesign", text: "A fresh, modern look and comfortable use on mobile and desktop, true to your brand." },
      { title: "Safe migration", text: "We move content and data, set up redirects and make sure you don't lose visitors or Google rankings." },
    ],
    outcomes: ["A faster, more secure website", "A modern look that sells", "Easier management and further growth"],
    stack: ["Next.js", "React", "Vue", "PHP", "WordPress", "Figma", "Vercel"],
  },
  {
    slug: "integrations-and-ai",
    image: "/img/sluzby/integrace-a-ai.jpg",
    icon: "Workflow",
    title: "API integrations & AI automation",
    short: "We connect your systems via APIs and hand routine work over to automation and AI.",
    intro: "No more retyping data by hand. We connect your e-shop, accounting, warehouse and CRM, and deploy AI assistants where they save you the most time.",
    deliverables: [
      { title: "API integrations", text: "We connect your e-shop, accounting, warehouse, payments, carriers and CRM. Data flows on its own." },
      { title: "Process automation", text: "Invoices, orders, notifications and reports run without manual clicking." },
      { title: "AI chatbots and assistants", text: "A chatbot for your website or an internal assistant that answers from your own documents." },
      { title: "AI in everyday work", text: "We help you choose and set up AI tools that actually pay off." },
    ],
    outcomes: ["Hours of manual work saved", "Fewer copy-paste errors", "Faster replies to customers"],
    stack: ["REST API", "Make", "Zapier", "OpenAI", "Claude", "Webhooks", "PHP", "JavaScript"],
  },
  {
    slug: "social-media",
    image: "/img/sluzby/socialni-site.jpg",
    icon: "Megaphone",
    title: "Social media",
    short: "Content and management for Instagram, Facebook, TikTok and LinkedIn.",
    intro: "Planning, creating and managing content. You approve, we take care of the rest.",
    deliverables: [
      { title: "Strategy and content plan", text: "Who for, what about and how often. A monthly plan that makes sense and is easy to stick to." },
      { title: "Post creation", text: "Graphics, photos, short videos and reels. Copy that sounds like you." },
      { title: "Management and community", text: "Publishing, replying to messages and comments, and keeping track of what people say about you." },
      { title: "Monthly report", text: "Simply put: what worked, what didn't and what we'll try next." },
    ],
    outcomes: ["Regular content without the hassle", "More followers who actually buy", "A profile you're proud of"],
    stack: ["Instagram", "Facebook", "TikTok", "LinkedIn", "Canva", "CapCut"],
  },
  {
    slug: "online-marketing",
    image: "/img/sluzby/online-marketing.jpg",
    icon: "Target",
    title: "Online marketing",
    short: "Ads, SEO and email marketing that bring in customers.",
    intro: "We reach customers where they are looking for you: on Google, on social media and in their inbox. We measure everything, so every penny pulls its weight.",
    deliverables: [
      { title: "Social and Google ads", text: "Meta, Google Ads, Sklik, TikTok, YouTube and LinkedIn with precise targeting." },
      { title: "SEO", text: "Better search rankings: technical SEO, content and keywords." },
      { title: "Email marketing", text: "Newsletters and automated emails that bring customers back." },
      { title: "Measuring and fine-tuning", text: "We keep fine-tuning campaigns and clearly show what they brought you." },
    ],
    outcomes: ["More enquiries and orders", "A budget under control", "A clear view of your return"],
    stack: ["Meta Ads", "Google Ads", "Sklik", "TikTok Ads", "YouTube", "LinkedIn Ads", "Search Console", "Mailchimp", "Ecomail"],
  },
  {
    slug: "design-and-branding",
    image: "/img/sluzby/design-a-branding.jpg",
    icon: "PenTool",
    title: "Design & branding",
    short: "Logo, visual identity and materials that hold together.",
    intro: "A logo with a story and a visual style that works everywhere: on the web, on social media, in presentations and on business cards.",
    deliverables: [
      { title: "Logo and brand story", text: "Not just a picture. A logo that means something and can be drawn with a pencil." },
      { title: "Visual style", text: "Colours, fonts, photos and icons that work together." },
      { title: "Print and merch", text: "Business cards, flyers and presentations, but also T-shirts, mugs and stickers. We design them and arrange production." },
      { title: "Brand guidelines", text: "A simple guide to using your brand, so it looks the same everywhere." },
    ],
    outcomes: ["A recognisable brand", "A consistent look everywhere", "Materials ready to use"],
    stack: ["Figma", "Canva", "Illustrator", "Photoshop", "InDesign"],
  },
  {
    slug: "reports-and-data",
    image: "/img/sluzby/reporty-a-data.jpg",
    icon: "BarChart",
    title: "Reports & data",
    short: "Dashboards and reports that show what works.",
    intro: "We combine data from your e-shop, website, ads and spreadsheets into one overview that updates itself.",
    deliverables: [
      { title: "Connecting sources", text: "E-shop, website, ads, social media, CRM and spreadsheets in one place." },
      { title: "Custom dashboards", text: "The charts and numbers you actually need. Nothing more." },
      { title: "Regular reports", text: "A weekly or monthly overview straight to your inbox, with clear commentary." },
      { title: "Recommendations", text: "Not just numbers, but what they mean and what to do next." },
    ],
    outcomes: ["Decisions based on data, not gut feeling", "No more time lost on manual spreadsheets", "An overview anytime, even on your phone"],
    stack: ["Looker Studio", "Power BI", "Google Analytics 4", "Google Sheets", "Excel", "Custom reports"],
  },
  {
    slug: "maintenance-and-support",
    image: "/img/sluzby/sprava-a-podpora.jpg",
    icon: "LifeBuoy",
    title: "Maintenance & support",
    short: "Hosting, updates, security and further development. We keep everything running.",
    intro: "We don't stop at launch. For a monthly fee we monitor, update and improve, and when you need advice, we're just a phone call away.",
    deliverables: [
      { title: "Hosting and operations", text: "Fast, reliable hosting, domains and email in one place." },
      { title: "Updates and backups", text: "Regular updates and backups, so your website and data are never at risk." },
      { title: "Security and monitoring", text: "Uptime monitoring, protection against attacks and a quick response when something goes wrong." },
      { title: "Changes and consulting", text: "Small changes, further development and advice whenever you need them." },
    ],
    outcomes: ["Peace of mind and no outages", "A website that's always up to date", "One contact for everything technical"],
    stack: ["Hosting", "SSL", "Backups", "Monitoring", "Cloudflare", "Vercel"],
  },
];

export const paths = [
  {
    tag: "Starting out",
    title: "Launching a new project",
    text: "You have an idea or a business and want to get started online. We'll handle everything from the brand to your first customers.",
    cta: "I want to launch a project",
  },
  {
    tag: "Already running",
    title: "Strengthening what works",
    text: "Your project is running, but one area is lagging behind. We'll take on just what you need to strengthen.",
    cta: "I need a boost",
  },
];

export const stats = [
  { value: "4", unit: "+", label: "years of IT experience" },
  { value: "9", unit: "", label: "areas of digital" },
  { value: "24", unit: " h", label: "response time" },
  { value: "0", unit: " CZK", label: "for the first consultation" },
];

export const process = [
  { step: "01", image: "/img/kroky/krok-1.jpg", title: "Intro call", text: "We talk through your goals and ideas. Free and with no obligation." },
  { step: "02", image: "/img/kroky/krok-2.jpg", title: "Proposal", text: "Within a week you get a plan tailored to your needs, a timeline and a fixed price." },
  { step: "03", image: "/img/kroky/krok-3.jpg", title: "Delivery", text: "We show progress along the way. You have the final say." },
  { step: "04", image: "/img/kroky/krok-4.jpg", title: "Launch", text: "We launch, then keep measuring and fine-tuning so it keeps growing." },
];

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "Zap", title: "Simple and fast", text: "Intuitive to use and quick to load. No manual, no waiting." },
  { icon: "ShieldCheck", title: "Secure and reliable", text: "Security and data protection from the very first line of code. Tested on mobile, tablet and desktop." },
  { icon: "BarChart", title: "Measurable results", text: "We measure and report everything. Every penny goes where it delivers the most." },
  { icon: "Handshake", title: "Customer first", text: "We listen, and what we promise, we deliver. You deal with just one person." },
];

export const tools: { group: string; items: string[] }[] = [
  { group: "Social media", items: ["Facebook", "Instagram", "TikTok", "LinkedIn", "YouTube"] },
  { group: "Advertising", items: ["Meta Ads", "Google Ads", "Sklik", "TikTok Ads", "LinkedIn Ads"] },
  { group: "Data & reports", items: ["Google Analytics 4", "Google Tag Manager", "Search Console", "Looker Studio", "Power BI", "Custom reports"] },
  { group: "Websites & e-shops", items: ["WordPress", "WooCommerce", "Shoptet", "Shopify"] },
  { group: "Automation & AI", items: ["Make", "Zapier", "OpenAI", "Claude"] },
  { group: "Design", items: ["Figma", "Canva", "Adobe"] },
];

export const clients = cs.clients;
export const references: import("./content").Reference[] = [
  {
    kind: "ukázka", client: "Průtok", category: "Website & brand for a tradesman", slug: "prutok",
    services: ["weby-a-e-shopy", "design-a-branding", "socialni-site"],
    title: "A tradesman you can trust at first glance",
    text: "A drain cleaning business in Brno. Our goal: people in an emergency should trust it at first glance and call right away.",
    image: "/img/portfolio/prutok/web-d1.jpg",
    did: ["Logo & brand guidelines", "Mobile-first website", "9 social media posts", "Vehicle wrap & stickers"],
  },
];
export const testimonials = cs.testimonials;

export const faq = [
  { q: "How much does it cost?", a: "It depends on the scope. After the intro call you get a fixed price that holds as long as the brief stays the same." },
  { q: "Do I have to order everything?", a: "No. Start with one service and add more whenever you like." },
  { q: "How long does it take?", a: "It depends on the scope, so you get a specific timeline in your tailored offer. What we can promise is quick communication and swift delivery, with no long waits or unnecessary delays." },
  { q: "Do we need to meet in person?", a: "No. We're based in Brno and work online with clients worldwide. We'll come by in person when it makes sense." },
  { q: "What if I want changes?", a: "We show progress continuously, so changes are handled right away, not at the end." },
];
