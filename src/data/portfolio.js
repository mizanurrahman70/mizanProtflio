import mediMartImg from "../assets/Project/mediMartImg.png";
import bicycleImg from "../assets/Project/bycaicle.png";
import productPulseImg from "../assets/Project/productPluseDemo.png";

export const profile = {
  name: "Md Mizanur Rahman",
  shortName: "Mizanur",
  role: "Junior Software Developer",
  focus: "Frontend / Full-Stack",
  company: "Traideas",
  companyLink: "https://traideas.com/",
  location: "Jamalpur, Mymensingh, Bangladesh",
  email: "mizanurrahmanofficial70@gmail.com",
  phone: "+880 1988-637609",
  phoneHref: "tel:+8801988637609",
  resume: "/Md_Mizanur_Rahman_Resume.pdf",
  summary:
    "Junior Software Developer with hands-on experience taking web products from design to production, including live client platforms, Shopify stores, WordPress Gutenberg block plugins and complex automation tools.",
  summaryMore:
    "I can own a project end to end, from UI design and architecture to deployment, and deliver work that real users and businesses depend on. I'm comfortable working independently or in a cross-functional team, with a track record of shipping on time and fixing critical bugs in live products.",
  socials: {
    github: "https://github.com/mizanurrahman70",
    linkedin: "https://www.linkedin.com/in/mizanur-rahman70/",
    facebook: "https://www.facebook.com/mizanurrahman.dev70/",
    x: "https://x.com/mizanur_70",
  },
};

export const stats = [
  { value: "2+", label: "Years shipping production code" },
  { value: "7+", label: "Kodezen products contributed to" },
  { value: "60+", label: "Bugs resolved in aBlocks" },
  { value: "3+", label: "Products owned end to end" },
];

export const highlights = [
  "Building production-level software and leading Shopify store projects for clients at Traideas.",
  "Independently built the complete frontend of WAB Foundation's live non-profit platform: online donations, a blood donor network and full content management.",
  "Took sole frontend ownership of Zaplane, a trigger-based automation platform, and delivered the full product.",
  "Implemented a visual workflow builder using open-source React Flow with fully custom nodes, edges and logic.",
  "Built the GameEngine frontend from scratch, owning the complete UI architecture and component system.",
  "Quickly learned React Flow, Gutenberg block APIs and Shopify with no prior experience in those areas.",
];

export const principles = [
  { title: "Own it end to end", text: "From requirements and UI design to architecture, testing and production release." },
  { title: "Ship on time", text: "Turn client requirements into production-ready features without slipping delivery." },
  { title: "Learn fast", text: "New stack, new domain: React Flow, Gutenberg and Shopify were all learned on the job." },
];

export const experience = [
  {
    company: "Traideas",
    role: "Junior Software Developer",
    period: "Nov 2026 — Present",
    current: true,
    link: "https://traideas.com/",
    summary:
      "Software and AI-automation company delivering web products and e-commerce solutions for clients.",
    impact: [
      { title: "End-to-end ownership", text: "From requirements and UI/UX design through testing and production release." },
      { title: "Shopify lead", text: "Store setup, themes, product catalogs and launch for client stores." },
      { title: "On-time delivery", text: "Client requirements turned into production-ready features." },
    ],
    tech: ["React", "Next.js", "TypeScript", "Shopify", "Tailwind CSS"],
  },
  {
    company: "WAB Foundation",
    role: "Frontend Developer",
    period: "Apr 2026 — Jun 2026",
    link: "https://www.wabfoundation.org.bd/",
    summary:
      "Live non-profit platform with donation campaigns, a blood donor network, blogs, a gallery, membership and an admin dashboard.",
    impact: [
      { title: "Solo frontend", text: "Built everything from architecture to live deployment, serving real users." },
      { title: "Online donations", text: "Campaigns with progress tracking via SSLCommerz, bKash and Nagad." },
      { title: "Bilingual + admin", text: "English / Bengali support and a full admin dashboard for the team." },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "next-intl", "React Hook Form", "Recharts", "Framer Motion"],
  },
  {
    company: "Kodezen LLC",
    role: "Frontend Developer (Full-Time)",
    period: "Nov 2024 — Apr 2026",
    link: "https://kodezen.com/",
    project: "Zaplane — Automation Platform",
    summary:
      "Trigger-based automation platform that lets users build custom workflows, similar to Bit Flow and OttoKit.",
    impact: [
      { title: "Sole frontend owner", text: "Every frontend decision on Zaplane, from architecture to release." },
      { title: "Visual workflow builder", text: "Custom nodes and edges on open-source React Flow, with no paid license." },
      { title: "Across the suite", text: "Built GameEngine from scratch; shipped on Zen Booking, QuizPress and more." },
    ],
    tech: ["React", "React Flow", "TypeScript", "Redux", "Tailwind CSS"],
  },
  {
    company: "Kodezen LLC",
    role: "Frontend Intern",
    period: "Aug 2024 — Oct 2024",
    link: "https://ablocks.pro/",
    project: "aBlocks — WordPress Gutenberg Block Plugin",
    summary:
      "A three-month internship learning the codebase, fixing real bugs and shipping features on a publicly released block plugin, before moving into a full-time role.",
    impact: [
      { title: "New blocks", text: "Table, Social Share, Notice and Filterable Gallery, built from scratch." },
      { title: "Layout systems", text: "Container, Grid and Flex for flexible page building." },
      { title: "60+ bugs resolved", text: "Improved stability for a plugin used by live users." },
    ],
    tech: ["React", "WordPress", "Gutenberg", "JavaScript"],
  },
];

export const featured = [
  {
    name: "WAB Foundation",
    kind: "Non-profit platform",
    description:
      "Donation campaigns with local payment gateways, a blood donor network, bilingual content and a role-based admin dashboard. Built solo and live in production.",
    tags: ["Next.js", "next-intl", "SSLCommerz", "bKash"],
    link: "https://www.wabfoundation.org.bd/",
    ownership: "Sole frontend",
  },
  {
    name: "Zaplane",
    kind: "Automation platform",
    description:
      "Trigger-based workflow automation with a drag-and-drop visual builder on open-source React Flow: custom nodes, edges and execution logic.",
    tags: ["React", "React Flow", "TypeScript"],
    link: "https://zaplane.app/",
    ownership: "Sole frontend",
  },
  {
    name: "aBlocks",
    kind: "Gutenberg block plugin",
    description:
      "A public WordPress block library. Built Table, Social Share, Notice and Filterable Gallery blocks, the Container / Grid / Flex layout systems, and resolved 60+ bugs.",
    tags: ["Gutenberg", "React", "WordPress"],
    link: "https://ablocks.pro/",
    ownership: "Core contributor",
  },
  {
    name: "GameEngine",
    kind: "Product UI",
    description:
      "Frontend built from scratch: the complete UI architecture and a reusable component system.",
    tags: ["React", "Component system"],
    link: null,
    ownership: "Built from scratch",
  },
  {
    name: "Shopify Stores",
    kind: "Client e-commerce · Traideas",
    description:
      "Leading the company's Shopify projects: store setup, theme customization, product catalogs and launch, helping clients start selling online.",
    tags: ["Shopify", "Liquid themes", "E-commerce"],
    link: null,
    ownership: "Project lead",
  },
];

export const kodezenProducts = [
  "aBlocks",
  "Zaplane",
  "GameEngine",
  "Zen Booking",
  "QuizPress",
  "Zan Community",
  "Zan Board",
];

export const sideProjects = [
  {
    name: "MediMart",
    description:
      "Medicine e-commerce with role-based auth, prescription verification, Stripe checkout, order tracking and an admin dashboard.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Stripe"],
    img: mediMartImg,
    live: "https://medimart-rose.vercel.app/",
    code: "https://github.com/mizanurrahman70/mediTrust-server",
  },
  {
    name: "Bicycle Store",
    description:
      "Bicycle e-commerce with product search and filtering, secure Stripe payments, inventory management and role dashboards.",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    img: bicycleImg,
    live: "https://bi-cycle-client-six.vercel.app/",
    code: "https://github.com/mizanurrahman70/bicycle-clint-4",
  },
  {
    name: "ProductPulse",
    description:
      "A Product Hunt-style platform to post and discover tech products, with reviews, ratings, payments and admin moderation.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    img: productPulseImg,
    live: "https://productpulse-5f3ec.web.app",
    code: "https://github.com/mizanurrahman70/ProductPulse-Client",
  },
];

export const skills = [
  {
    group: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Redux", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Prisma", "PostgreSQL", "Strapi"],
  },
  {
    group: "E-commerce",
    items: ["Shopify"],
    note: "Store setup, theme customization, product catalog management and store launch.",
  },
  {
    group: "Design & Tools",
    items: ["Figma", "Git", "GitHub", "VS Code", "Chrome DevTools", "Vercel", "Netlify", "Canva", "Cursor", "ChatGPT", "Claude", "Gemini"],
  },
  {
    group: "Soft skills",
    items: ["Communication", "Leadership", "Teamwork", "Time Management", "Adaptability", "Quick Learning", "Accountability"],
  },
];

export const education = [
  {
    degree: "Bachelor of Arts (B.A.) in Islamic History & Culture",
    school: "National University, Bangladesh",
    period: "Currently pursuing",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Bakshiganj Govt. Kiamat Ullah College",
    period: "Completed 2024",
  },
];
