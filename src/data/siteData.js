import heroVisorImg from "../assets/hero-visor.jpg";
import contactGridImg from "../assets/contact-grid.jpg";
import projectSolaraImg from "../assets/project-solara.jpg";
import projectVesperaImg from "../assets/project-vespera.jpg";
import projectKovaImg from "../assets/project-kova.jpg";
import projectVeridianImg from "../assets/project-veridian.jpg";
import projectTactileImg from "../assets/project-tactile.jpg";
import studioBannerImg from "../assets/studio-banner.jpg";
import serviceBrandImg from "../assets/service-brand.jpg";
import serviceAppImg from "../assets/service-app.jpg";

export const SITE_META = {
  brandName: "MODUS",
  fullBrand: "Modus Studio",
  codequiltersUrl: "https://www.codequilters.com/",
  quolytechUrl: "https://quolytech.com/",
  tagline:
    "We create design and development that helps teams launch faster, look sharper, and grow smarter.",
  locationLabel: "Based in",
  locationCity: "San Francisco",
  locationMapUrl: "https://maps.app.goo.gl/bcbPtQgfCgkPnXGe8",
  phone: "+1 (234) 567 890",
  footerPhone: "+1 234 567 890",
  email: "hello@modus.studio",
  footerEmail: "hello@modusdesign.agency",
  dribbbleUrl: "https://dribbble.com/",
  behanceUrl: "https://www.behance.net/",
  heroDesktopImage: heroVisorImg,
  heroMobileImage: heroVisorImg,
  studioBannerImage: studioBannerImg,
  showReelVideo:
    "https://framerusercontent.com/assets/IVu3GWW1OaZnK3UZKRObWkKb3Kc.mp4",
  contactBgImage: contactGridImg,
  emailCircleIcon:
    "https://framerusercontent.com/images/ti68VP92vdhFExYUCOrp0dqNUY.png?width=208&height=208",
  founderPortrait:
    "https://framerusercontent.com/images/ZefQQ3hPe7BQbSlL2KTqL1yIOQ0.png?scale-down-to=512&width=720&height=720",
  showcaseDotBg:
    "https://framerusercontent.com/images/xcx9ft2Vt7a4yIh8mxA8feaNJ0.png?scale-down-to=1024&width=1328&height=640",
  mapPinIcon:
    "https://framerusercontent.com/images/2OTtAjFjgKbByUxtQiW8XBU8.png?width=112&height=112",
};

export const HERO_GRID_ITEMS = [
  { type: "label", text: "Branding" },
  { type: "plus" },
  { type: "label", text: "UX/UI Design" },
  { type: "plus" },
  { type: "label", text: "Development" },
  { type: "plus" },
  { type: "label", text: "Webflow" },
  { type: "plus" },
  { type: "label", text: "App Design" },
  { type: "plus" },
];

export const MENU_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Service", to: "/service" },
  { label: "Work", to: "/work" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export const BRAND_CARDS = [
  {
    id: 1,
    name: "Vertex",
    front: "https://framerusercontent.com/images/quBkc18flPi4NQcVVrrwP6I4.svg?width=33&height=32",
    back: "https://framerusercontent.com/images/ipNLkCl7KWZ1iJiik9DLsCoVblU.svg?width=40&height=40",
    delay: 0.2,
  },
  {
    id: 2,
    name: "LOQO",
    front: "https://framerusercontent.com/images/xtWsPM8BkJCHwt8Y0AHeNBR1wQ.svg?width=141&height=32",
    back: "https://framerusercontent.com/images/VGCqbGLQmhfZ2F5UsK8Cnjalsk.svg?width=136&height=32",
    delay: 0.85,
  },
  {
    id: 3,
    name: "Orbital",
    front: "https://framerusercontent.com/images/l3sVPHyg6UHEmrLB2tvyW8LeW0.svg?width=48&height=32",
    back: "https://framerusercontent.com/images/H50RS45hcLe1meRMHaXxKPr9Jvs.svg?width=84&height=32",
    delay: 1.4,
  },
  {
    id: 4,
    name: "Chain",
    front: "https://framerusercontent.com/images/H50RS45hcLe1meRMHaXxKPr9Jvs.svg?width=84&height=32",
    back: "https://framerusercontent.com/images/l3sVPHyg6UHEmrLB2tvyW8LeW0.svg?width=48&height=32",
    delay: 0.5,
  },
  {
    id: 5,
    name: "IPSUM",
    front: "https://framerusercontent.com/images/VGCqbGLQmhfZ2F5UsK8Cnjalsk.svg?width=136&height=32",
    back: "https://framerusercontent.com/images/xtWsPM8BkJCHwt8Y0AHeNBR1wQ.svg?width=141&height=32",
    delay: 1.15,
  },
  {
    id: 6,
    name: "Prism",
    front: "https://framerusercontent.com/images/ipNLkCl7KWZ1iJiik9DLsCoVblU.svg?width=40&height=40",
    back: "https://framerusercontent.com/images/quBkc18flPi4NQcVVrrwP6I4.svg?width=33&height=32",
    delay: 1.7,
  },
];

export const STATS_ITEMS = [
  { label: "Total Awards", value: 16, suffix: "", dots: 1 },
  { label: "Years of Service", value: 5, suffix: "+", dots: 2 },
  { label: "Team Members", value: 80, suffix: "+", dots: 3 },
  { label: "Happy Clients", value: 350, suffix: "+", dots: 4 },
];

export const CAREER_STATS_ITEMS = [
  { label: "Total Awards", value: 10, suffix: "", dots: 1 },
  { label: "Years of Service", value: 3, suffix: "+", dots: 2 },
  { label: "Team Members", value: 33, suffix: "+", dots: 3 },
  { label: "Happy Clients", value: 114, suffix: "+", dots: 4 },
];

export const ABOUT_POPUP_IMAGES = [
  {
    id: "tl",
    src: projectKovaImg,
    alt: "Modus Mobile UX Concept",
    rotate: 18,
  },
  {
    id: "tr",
    src: projectTactileImg,
    alt: "Modus Tactile Interface",
    rotate: -20,
  },
  {
    id: "bl",
    src: projectVeridianImg,
    alt: "Modus Spatial Hardware Token",
    rotate: -18,
  },
  {
    id: "br",
    src: serviceAppImg,
    alt: "Modus Product Analytics UI",
    rotate: 20,
  },
];

export const PROJECTS = [
  {
    slug: "solara",
    title: "Solara",
    category: "Branding",
    year: "@2026",
    description:
      "A full identity system — logo, type, color, and voice — built to make the brand feel timeless and unmistakable.",
    image: projectSolaraImg,
    tags: ["Branding", "Brand Identity", "Packaging", "Art Direction"],
    column: "left",
    industry: "Botanical Skincare",
    timeline: "10 Weeks",
    readTime: "10 Minutes",
    serviceSummary: "Branding, Design, Development",
    liveUrl: "www.solara.studio",
  },
  {
    slug: "vespera",
    title: "Vespera",
    category: "Web Design",
    year: "@2026",
    description:
      "A responsive editorial site designed to build trust, elevate typography, and drive high-intent conversions.",
    image: projectVesperaImg,
    tags: ["Web Design", "Design System", "Motion", "Development"],
    column: "left",
    industry: "Creative Tech",
    timeline: "6 Weeks",
    readTime: "8 Minutes",
    serviceSummary: "Web Design, Strategy, Framer",
    liveUrl: "www.vespera.design",
  },
  {
    slug: "kova",
    title: "Kova",
    category: "App Design",
    year: "@2026",
    description:
      "A mobile-first financial product built for clarity, tactile rhythm, and everyday speed.",
    image: projectKovaImg,
    tags: ["App Design", "iOS UI", "Prototyping", "Design Tokens"],
    column: "left",
    industry: "Fintech",
    timeline: "8 Weeks",
    readTime: "9 Minutes",
    serviceSummary: "Product UI, Prototyping, iOS App",
    liveUrl: "www.kovaapp.io",
  },
  {
    slug: "veridian",
    title: "Veridian",
    category: "UX/UI Design",
    year: "@2026",
    description:
      "An end-to-end product experience that turns complex spatial hardware flows into something effortless and human.",
    image: projectVeridianImg,
    tags: ["UX/UI Design", "Hardware UI", "Brand Identity", "Web App"],
    column: "right",
    industry: "Spatial Computing",
    timeline: "12 Weeks",
    readTime: "11 Minutes",
    serviceSummary: "UX Architecture, UI System, React",
    liveUrl: "www.veridian.so",
  },
  {
    slug: "tactile",
    title: "Tactile",
    category: "Webflow & Framer",
    year: "@2026",
    description:
      "A fully interactive build with CMS-driven pages, scroll choreography, and a scalable component system.",
    image: projectTactileImg,
    tags: ["Webflow & Framer", "Scroll Motion", "Brand Identity", "CMS"],
    column: "right",
    industry: "Digital Wellness",
    timeline: "7 Weeks",
    readTime: "7 Minutes",
    serviceSummary: "Framer Development, Motion, CMS",
    liveUrl: "www.tactile.co",
  },
  {
    slug: "soraia",
    title: "Soraia",
    category: "Branding Design",
    year: "@2026",
    description:
      "A calm, confident visual identity and analytics suite for a modern clean-mobility brand.",
    image: serviceAppImg,
    tags: ["Branding Design", "Mobile App", "Telemetry UI", "Identity"],
    column: "right",
    industry: "Clean Mobility",
    timeline: "9 Weeks",
    readTime: "8 Minutes",
    serviceSummary: "Brand Strategy, Identity, Motion",
    liveUrl: "www.soraia.io",
  },
];

export const WORK_STRIP_IMAGES = [
  projectSolaraImg,
  projectVesperaImg,
  projectKovaImg,
  projectVeridianImg,
  projectTactileImg,
  serviceBrandImg,
  serviceAppImg,
  studioBannerImg,
  "https://framerusercontent.com/images/bfjpQnfduNjc7Wuede14k3ak44.png?scale-down-to=512&width=1200&height=1200",
  "https://framerusercontent.com/images/anjG7i5VPwWzDwB2cadjfhfIB1E.png?scale-down-to=512&width=1200&height=1200",
  "https://framerusercontent.com/images/inAxKGoP0KJkmJThjMfY4zMiI.png?scale-down-to=512&width=1200&height=1200",
];

export const SERVICE_TAGS = [
  "Branding",
  "Brand Identity",
  "Corporate Identity",
  "Brand Strategy",
  "Motion Graphics",
  "Graphic Design",
  "Logo Design",
  "Startup Branding",
];

export const SERVICES = [
  {
    number: "01",
    title: "Branding Design",
    description:
      "Identity systems that don’t just decorate — they anchor the entire experience.",
    tags: [
      "Branding",
      "Brand Identity",
      "Corporate Identity",
      "Brand Strategy",
      "Motion Graphics",
      "Graphic Design",
      "Logo Design",
      "Startup Branding",
    ],
    image: serviceBrandImg,
  },
  {
    number: "02",
    title: "UX/UI Design",
    description:
      "User flows that anticipate, interfaces that communicate. Every screen mapped with intent.",
    tags: [
      "User Research",
      "Wireframing",
      "Design Systems",
      "Web UI Design",
      "SaaS UX",
      "Prototyping",
      "Usability Testing",
      "Figma Kits",
    ],
    image: projectVesperaImg,
  },
  {
    number: "03",
    title: "Development",
    description:
      "High-fidelity builds that perform. Custom CMS, React & Framer interactions — developed without compromise.",
    tags: [
      "React Engineering",
      "Framer Builds",
      "Webflow CMS",
      "Scroll Motion",
      "Clean Code",
      "API Integrations",
      "Speed Audits",
      "Responsive QA",
    ],
    image: projectVeridianImg,
  },
  {
    number: "04",
    title: "Growth Marketing & SEO",
    description:
      "Visual storytelling for the browser paired with technical SEO and conversion strategy built to compound growth.",
    tags: [
      "Technical SEO",
      "Landing Funnels",
      "CRO Audits",
      "Analytics Setup",
      "Content Architecture",
      "A/B Testing",
      "Schema Markup",
      "Core Web Vitals",
    ],
    image: projectTactileImg,
  },
  {
    number: "05",
    title: "App Design",
    description:
      "Mobile and product interfaces that feel native, look sharp, and drive real retention.",
    tags: [
      "iOS Interfaces",
      "Android UI",
      "Native Motion",
      "Onboarding Flows",
      "Micro-interactions",
      "Design Tokens",
      "App Prototypes",
      "Retention UX",
    ],
    image: serviceAppImg,
  },
];

export const WORKING_PROCESS_STAGES = [
  {
    id: "prototype",
    title: "Prototype",
    description:
      "We interview stakeholders and users, benchmark competitors, and define a research-backed brief.",
    tags: [
      "Stakeholder Alignment",
      "User Interviews",
      "Competitive Audit",
      "Research Brief",
    ],
    image: studioBannerImg,
  },
  {
    id: "architecture",
    title: "Architecture",
    description:
      "We map user journeys, restructure the sitemap, and reduce friction across every core flow.",
    tags: ["Information Architecture", "User Flows", "Wireframing", "Sitemap"],
    image: projectVesperaImg,
  },
  {
    id: "brand",
    title: "Brand",
    description:
      "We craft expressive typography, color systems, and visual tokens built to stand apart.",
    tags: ["Visual Identity", "Art Direction", "Typography", "Brand Tokens"],
    image: serviceBrandImg,
  },
  {
    id: "design",
    title: "Design",
    description:
      "Every high-fidelity screen and interactive component is crafted, tested, and documented in Figma.",
    tags: ["UI Design", "Design System", "Interactive Prototype", "Usability QA"],
    image: projectKovaImg,
  },
  {
    id: "development",
    title: "Development",
    description:
      "Production React, Framer, or Webflow engineering with crisp motion choreography and clean speed.",
    tags: ["React & Motion", "Framer / Webflow", "CMS Setup", "Performance"],
    image: projectVeridianImg,
  },
  {
    id: "launch",
    title: "Launch",
    description:
      "Staged deployment, analytics monitoring, and post-launch optimization sprints to keep momentum high.",
    tags: ["QA Checklist", "SEO Readiness", "Analytics", "Retainer Support"],
    image: serviceAppImg,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    dots: 5,
    logoType: "svg",
    logo: "https://framerusercontent.com/images/xtWsPM8BkJCHwt8Y0AHeNBR1wQ.svg?width=141&height=32",
    quote:
      "“They didn't just redesign our site — they rebuilt how we talk about our brand. Conversions are up 47% since launch.”",
    name: "Hannah Brooks",
    role: "CMO @ Veridian",
    avatar:
      "https://framerusercontent.com/images/l8Vo4G5tl0U2sRLzFp1Rt7ObkNc.png?scale-down-to=1024&width=896&height=1200",
  },
  {
    id: 2,
    dots: 3,
    logoType: "svg",
    logo: "https://framerusercontent.com/images/H50RS45hcLe1meRMHaXxKPr9Jvs.svg?width=84&height=32",
    quote:
      '"We went from a messy, outdated site to a clean, fast platform in six weeks. Our leads have doubled."',
    name: "Claire Bennett",
    role: "Founder @ Solara",
    avatar:
      "https://framerusercontent.com/images/OXynCsfdse9Ig5HbZKoHWmrJxc0.jpg?scale-down-to=512&width=1500&height=1201",
  },
  {
    id: 3,
    dots: 3,
    logoType: "svg",
    logo: "https://framerusercontent.com/images/VGCqbGLQmhfZ2F5UsK8Cnjalsk.svg?width=136&height=32",
    quote:
      '"The team understood our goals better than we did. Every decision was tied to a real business outcome."',
    name: "Devon Hale",
    role: "Founder @ Tactile Labs",
    avatar:
      "https://framerusercontent.com/images/Fq9Rnk4oZO4YfoWNNKET0Marhc.png?scale-down-to=1024&width=961&height=1200",
  },
  {
    id: 4,
    dots: 4,
    logoType: "text",
    logoText: "Logoipsum",
    logoStyle: "italic-script",
    quote:
      '"Working with them felt like having an in-house team. Fast, thoughtful, and always one step ahead."',
    name: "Lucas Weber",
    role: "Product Lead @ Kova",
    avatar:
      "https://framerusercontent.com/images/Rt6kVfQnZ9RzaVjYCyk5yJeg2Pc.png?scale-down-to=1024&width=900&height=1200",
  },
  {
    id: 5,
    dots: 5,
    logoType: "text",
    logoText: "logoipsum",
    logoStyle: "serif",
    quote:
      '"They asked the right questions from day one. No fluff, no guesswork — just clear strategy and execution."',
    name: "Freja Holm",
    role: "CEO @ Vespera",
    avatar:
      "https://framerusercontent.com/images/pbLjJ7gE0Oe4aODaSFKvujjXK8.png?scale-down-to=1024&width=961&height=1200",
  },
];

export const FAQ_ITEMS = [
  {
    id: 0,
    column: "left",
    question: "What services does Modus Studio offer?",
    answer:
      "Modus Studio provides a range of digital services including web design, web development, branding, and product UX/UI design. Our goal is to help businesses create modern, user-friendly digital experiences that strengthen their brand and support growth.",
  },
  {
    id: 1,
    column: "left",
    question: "How long does a typical website project take?",
    answer:
      "Most website projects take between 3 and 8 weeks, depending on scope and complexity. A focused landing page or brand refresh can launch in 2–3 weeks. Full website builds with CMS, multiple pages, and custom interactions typically run 4–8 weeks. We'll give you a clear timeline before we start — and we stick to it.",
  },
  {
    id: 2,
    column: "left",
    question: "What is your design process?",
    answer:
      "We follow a structured six-stage process: Discovery & Research, Strategy & Architecture, Brand & Visual Identity, UI/UX Design, Development, and Launch & Support. Each phase has clear deliverables and checkpoints, so you always know what's happening and what comes next.",
  },
  {
    id: 3,
    column: "right",
    question: "Do you work with international clients?",
    answer:
      "Yes. We're a remote-first studio and work with clients across the US, UK, Europe, and beyond. We operate asynchronously and schedule calls across time zones, staying connected through Slack, Loom, and structured weekly updates.",
  },
  {
    id: 4,
    column: "right",
    question: "Can you redesign an existing website?",
    answer:
      "Absolutely. In fact, redesigns are one of our most common projects. We start by auditing what's working and what isn't — design, UX, content structure, performance, and SEO. Then we rebuild the experience without losing what your users already trust. The result is a site that feels familiar but performs significantly better.",
  },
  {
    id: 5,
    column: "right",
    question: "Will my website be mobile-friendly?",
    answer:
      "Yes — every website we design and build is responsive by default. We design mobile-first and test across real viewports to ensure buttons are thumb-friendly, typography is crisp, and scroll animations feel natural on any screen size.",
  },
];

export const FAQ_AVATARS = [
  "https://framerusercontent.com/images/l8Vo4G5tl0U2sRLzFp1Rt7ObkNc.png?scale-down-to=1024&width=896&height=1200",
  "https://framerusercontent.com/images/Fq9Rnk4oZO4YfoWNNKET0Marhc.png?scale-down-to=1024&width=961&height=1200",
  "https://framerusercontent.com/images/OXynCsfdse9Ig5HbZKoHWmrJxc0.jpg?scale-down-to=512&width=1500&height=1201",
  "https://framerusercontent.com/images/Rt6kVfQnZ9RzaVjYCyk5yJeg2Pc.png?scale-down-to=1024&width=900&height=1200",
  "https://framerusercontent.com/images/pbLjJ7gE0Oe4aODaSFKvujjXK8.png?scale-down-to=1024&width=961&height=1200",
];

export const BLOG_POSTS = [
  {
    slug: "why-your-brand-system-needs-to-be-a-product",
    tag: "Brand",
    readTime: "5 Min",
    title: "Why your brand system needs to be a product",
    excerpt:
      "Identity work that lives in code, scales with your team, and never gathers dust across static PDFs...",
    image: serviceAppImg,
    aspect: "1328 / 1200",
    author: "Julian Vance",
    date: "Sep 25, 2026",
  },
  {
    slug: "designing-clarity-in-connected-interfaces",
    tag: "UX/UI",
    readTime: "6 Min",
    title: "Designing hardware-grade clarity in spatial interfaces",
    excerpt:
      "How subtle lighting cues, crisp telemetry, and calm typography turn complex products into tactile tools...",
    image: projectVeridianImg,
    aspect: "1328 / 1520",
    author: "Clara Moreau",
    date: "Sep 22, 2026",
  },
  {
    slug: "motion-choreography-that-guides-attention",
    tag: "Product",
    readTime: "4 Min",
    title: "Motion choreography that guides attention without noise",
    excerpt:
      "Why purposeful spring physics and micro-transitions build user confidence across multi-step flows...",
    image: projectTactileImg,
    aspect: "1328 / 1328",
    author: "Nadia Lindqvist",
    date: "Sep 18, 2026",
  },
  {
    slug: "tactile-mobile-systems-people-return-to",
    tag: "Systems",
    readTime: "7 Min",
    title: "Building tactile mobile experiences people return to daily",
    excerpt:
      "Balancing ambient warmth, gesture ergonomics, and zero-friction habits in modern mobile product design...",
    image: projectKovaImg,
    aspect: "1328 / 1600",
    author: "Mateo Silva",
    date: "Sep 14, 2026",
  },
  {
    slug: "figma-tokens-to-production-react",
    tag: "Engineering",
    readTime: "5 Min",
    title: "From Figma tokens to production React without friction",
    excerpt:
      "Closing the design-to-code gap with shared spacing scales, variable palettes, and modular primitives...",
    image: projectVesperaImg,
    aspect: "1328 / 1600",
    author: "Tariq Rahman",
    date: "Sep 10, 2026",
  },
  {
    slug: "editorial-art-direction-for-luxury-brands",
    tag: "Strategy",
    readTime: "5 Min",
    title: "Why sensory art direction anchors high-trust launches",
    excerpt:
      "Pairing tactile materiality, warm light, and typographic restraint to separate flagship brands...",
    image: projectSolaraImg,
    aspect: "1328 / 1328",
    author: "Julian Vance",
    date: "Sep 06, 2026",
  },
];

export const SHOWCASE_PLATFORMS = [
  {
    name: "Framer",
    stat: "10+ Live Project",
    logo: "https://framerusercontent.com/images/HAVwICkO9P2JlbtLOH7tsA7g.png?width=387&height=125",
    delay: 0.2,
  },
  {
    name: "Webflow",
    stat: "5+ Live Project",
    logo: "https://framerusercontent.com/images/7FCPkTUcUoKCjI40nldOSWskHao.png?width=435&height=128",
    delay: 0.9,
  },
  {
    name: "Behance",
    stat: "Featured Work",
    logo: "https://framerusercontent.com/images/Cwsj5Vhl0lQUmiLl011q2MPLbQ.png?width=419&height=128",
    delay: 1.5,
  },
  {
    name: "Dribbble",
    stat: "Showcased Projects",
    logo: "https://framerusercontent.com/images/96Sa2vkotWBh09fJN1yXizCS4c.png?width=357&height=128",
    delay: 0.6,
  },
  {
    name: "Fiverr",
    stat: "Showcased Projects",
    logo: "https://framerusercontent.com/images/6BEmpgox1q6nSs1wVCOsmpu4xbs.png?width=412&height=128",
    delay: 1.2,
  },
  {
    name: "Upwork",
    stat: "20+ Review",
    logo: "https://framerusercontent.com/images/BulAPaMiq09ky1TmjvvwvlqdwGs.png?width=424&height=128",
    delay: 0.4,
  },
  {
    name: "Google",
    stat: "5+ Live Project",
    logo: "https://framerusercontent.com/images/AIVly6NYkEKlBlHhaPy7gR1q3SY.png?width=398&height=128",
    delay: 1.8,
  },
  {
    name: "Clutch",
    stat: "40+ Reviews",
    logo: "https://framerusercontent.com/images/YpS3yCkoQIw8fxugay4epBQkdA.png?width=280&height=128",
    delay: 1.0,
  },
];

export const PRICING_TABS = [
  "Branding",
  "UI/UX Design",
  "Framer/Webflow",
  "SaaS/WebApp",
  "Custom",
];

export const PRICING_BY_TAB = {
  Branding: [
    {
      name: "Sprint",
      price: "$2,900",
      periodA: "1 week",
      periodB: "Fixed scope",
      desc: "Landing pages, quick UX audits, design sprints.",
      features: [
        "1 core page or flow designed",
        "UX audit or heuristic review",
        "High-fidelity Figma designs",
        "2 revision rounds",
        "Developer-ready handoff file",
      ],
    },
    {
      name: "Product",
      price: "$6,500",
      periodA: "3-4 weeks",
      periodB: "Fixed scope",
      desc: "SaaS platforms, MVPs, or full website redesigns.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
    {
      name: "Partnership",
      price: "$3,900",
      periodA: "per",
      periodB: "Month",
      desc: "Teams that need continuous design support, iteration.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
  ],
  "UI/UX Design": [
    {
      name: "Sprint",
      price: "$1,900",
      periodA: "1 week",
      periodB: "Fixed scope",
      desc: "Landing pages, quick UX audits, design sprints.",
      features: [
        "1 core page or flow designed",
        "UX audit or heuristic review",
        "High-fidelity Figma designs",
        "2 revision rounds",
        "Developer-ready handoff file",
      ],
    },
    {
      name: "Product",
      price: "$5,500",
      periodA: "3-4 weeks",
      periodB: "Fixed scope",
      desc: "SaaS platforms, MVPs, or full website redesigns.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
    {
      name: "Partnership",
      price: "$4,900",
      periodA: "per",
      periodB: "Month",
      desc: "Teams that need continuous design support, iteration.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
  ],
  "Framer/Webflow": [
    {
      name: "Sprint",
      price: "$3,900",
      periodA: "1 week",
      periodB: "Fixed scope",
      desc: "Landing pages, quick UX audits, design sprints.",
      features: [
        "1 core page or flow designed",
        "UX audit or heuristic review",
        "High-fidelity Figma designs",
        "2 revision rounds",
        "Developer-ready handoff file",
      ],
    },
    {
      name: "Product",
      price: "$4,500",
      periodA: "3-4 weeks",
      periodB: "Fixed scope",
      desc: "SaaS platforms, MVPs, or full website redesigns.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
    {
      name: "Partnership",
      price: "$1,900",
      periodA: "per",
      periodB: "Month",
      desc: "Teams that need continuous design support, iteration.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
  ],
  "SaaS/WebApp": [
    {
      name: "Sprint",
      price: "$2,900",
      periodA: "1 week",
      periodB: "Fixed scope",
      desc: "Landing pages, quick UX audits, design sprints.",
      features: [
        "1 core page or flow designed",
        "UX audit or heuristic review",
        "High-fidelity Figma designs",
        "2 revision rounds",
        "Developer-ready handoff file",
      ],
    },
    {
      name: "Product",
      price: "$6,500",
      periodA: "3-4 weeks",
      periodB: "Fixed scope",
      desc: "SaaS platforms, MVPs, or full website redesigns.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
    {
      name: "Partnership",
      price: "$3,900",
      periodA: "per",
      periodB: "Month",
      desc: "Teams that need continuous design support, iteration.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
  ],
  Custom: [
    {
      name: "Sprint",
      price: "$4,999",
      periodA: "1 week",
      periodB: "Fixed scope",
      desc: "Landing pages, quick UX audits, design sprints.",
      features: [
        "1 core page or flow designed",
        "UX audit or heuristic review",
        "High-fidelity Figma designs",
        "2 revision rounds",
        "Developer-ready handoff file",
      ],
    },
    {
      name: "Product",
      price: "$7,900",
      periodA: "3-4 weeks",
      periodB: "Fixed scope",
      desc: "SaaS platforms, MVPs, or full website redesigns.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
    {
      name: "Partnership",
      price: "$4,900",
      periodA: "per",
      periodB: "Month",
      desc: "Teams that need continuous design support, iteration.",
      features: [
        "Up to 6 core screens/pages",
        "User research & journey mapping",
        "Wireframes & interactive prototype",
        "Complete UI design system",
        "Usability testing (1 round)",
      ],
    },
  ],
};

export const ABOUT_TEAM = [
  {
    name: "Julian Vance",
    role: "(Founder)",
    image:
      "https://framerusercontent.com/images/a65mlqahOeQofzAlhN7E0SIlxaA.png?scale-down-to=1024&width=1328&height=1600",
  },
  {
    name: "Clara Moreau",
    role: "(Lead Product Designer)",
    image:
      "https://framerusercontent.com/images/qvqqztvdmS0jzexL3ZZIPtW0J00.png?scale-down-to=1024&width=1328&height=1600",
  },
  {
    name: "Mateo Silva",
    role: "(UX/ UI Designer)",
    image:
      "https://framerusercontent.com/images/6PM7gczixdQSODVxboZKzHxMyVE.png?scale-down-to=1024&width=1328&height=1600",
  },
  {
    name: "Nadia Lindqvist",
    role: "(Design Director)",
    image:
      "https://framerusercontent.com/images/BafQmy2q3BRLNlT2K31xkp2enxo.png?scale-down-to=1024&width=1328&height=1600",
  },
  {
    name: "Tariq Rahman",
    role: "(Frontend & Motion Engineer)",
    image:
      "https://framerusercontent.com/images/zvELJciW0NFqrMC6VdsZ1IwfUA.png?scale-down-to=1024&width=1328&height=1600",
  },
];

export const ABOUT_ACTIVITIES = [
  studioBannerImg,
  "https://framerusercontent.com/images/ANmtcLOcxkfgBS1U9DqgBkUNohY.png?scale-down-to=1024&width=1328&height=1728",
  projectVesperaImg,
  "https://framerusercontent.com/images/7bkf7TP24kR4NPB0im0ejPKufg.png?scale-down-to=1024&width=1328&height=1728",
  projectKovaImg,
];

export const ABOUT_AWARDS = [
  {
    award: "Clutch",
    recognition: "Top UX Design Agency",
    year: "2026",
    image:
      "https://framerusercontent.com/images/icAXuF4ZrUZXcBXm5lvxmvheg9g.png?scale-down-to=512&width=816&height=816",
  },
  {
    award: "Awwwards",
    recognition: "Honorable Mention",
    year: "2025",
    image:
      "https://framerusercontent.com/images/Q1QtHsfJzHGHyExpaH1kWgJgwc.png?scale-down-to=512&width=816&height=816",
  },
  {
    award: "Behance",
    recognition: "Featured",
    year: "2026",
    image:
      "https://framerusercontent.com/images/QEldRcuAGYGPBC8FkJpPOYmtYKw.png?scale-down-to=512&width=816&height=816",
  },
  {
    award: "Framer",
    recognition: "Community Pick",
    year: "2025",
    image:
      "https://framerusercontent.com/images/bbTigjYEbxLrCfeakvw4ZukQi4k.png?scale-down-to=512&width=816&height=816",
  },
  {
    award: "Webflow",
    recognition: "Featured",
    year: "2026",
    image:
      "https://framerusercontent.com/images/fYHg9jujHw4Uye7yPzcmWnRBl1Y.png?scale-down-to=512&width=816&height=816",
  },
];

export const CAREER_JOBS = [
  {
    department: "Developer",
    deadline: "Close in  3 Days",
    workplace: "(Remote)",
    type: "(Full-time)",
    level: "(Entry Level)",
    title: "Webflow & Framer Developer",
    salary: "Salary: $3k-5K/per month",
  },
  {
    department: "Designer",
    deadline: "Close in  3 Days",
    workplace: "(Onsite)",
    type: "(Full-time)",
    level: "(Senior Level)",
    title: "Senior Product Designer (UX/UI)",
    salary: "Salary: $3k-5K/per month",
  },
  {
    department: "Designer",
    deadline: "Close in  3 Days",
    workplace: "(Remote)",
    type: "(Full-time)",
    level: "(Entry Level)",
    title: "Brand Designer",
    salary: "Salary: $3k-5K/per month",
  },
  {
    department: "Developer",
    deadline: "Close in  3 Days",
    workplace: "(Remote)",
    type: "(Full-time)",
    level: "(Entry Level)",
    title: "React & Motion Engineer",
    salary: "Salary: $3k-5K/per month",
  },
  {
    department: "Designer",
    deadline: "Close in  3 Days",
    workplace: "(Remote)",
    type: "(Full-time)",
    level: "(Entry Level)",
    title: "Product Design Lead (UX/UI)",
    salary: "Salary: $3k-5K/per month",
  },
];

export const CAREER_BENEFITS = [
  {
    icon: "https://framerusercontent.com/images/yzKhswLRnXnk2FvAK77IrZiaUKE.png?width=128&height=128",
    title: "Remote-First, Always",
    description:
      "Work from anywhere with reliable internet. We’ve been remote since day one — it’s not a temporary policy, it’s how we operate.",
  },
  {
    icon: "https://framerusercontent.com/images/U2tPM8xT7r7lmz1yBTESxS4pEo.png?width=128&height=128",
    title: "Flexible Hours",
    description:
      "We care about output, not clock-watching. Structure your day around deep work, not stand-ups.",
  },
  {
    icon: "https://framerusercontent.com/images/rtV1r7vzw3n5Vdj48KgDTw5I.png?width=128&height=128",
    title: "Unlimited Paid Time Off",
    description:
      "Take the time you need to recharge. We trust you to manage your own energy — and we mean it.",
  },
  {
    icon: "https://framerusercontent.com/images/msAKgFk5lPo5rVLj8YxCN4SrA.png?width=128&height=128",
    title: "Home Office Stipend",
    description:
      "Annual budget for your workspace — desk, chair, monitor, or a good pair of headphones. Your setup matters.",
  },
  {
    icon: "https://framerusercontent.com/images/yzKhswLRnXnk2FvAK77IrZiaUKE.png?width=128&height=128",
    title: "Learning Budget",
    description:
      "Conferences, courses, books, subscriptions — if it sharpens your craft, we fund it.",
  },
  {
    icon: "https://framerusercontent.com/images/U2tPM8xT7r7lmz1yBTESxS4pEo.png?width=128&height=128",
    title: "Direct Impact, No Layers",
    description:
      "Flat structure. Zero middle management. Your work reaches clients without passing through five approval gates.",
  },
  {
    icon: "https://framerusercontent.com/images/rtV1r7vzw3n5Vdj48KgDTw5I.png?width=128&height=128",
    title: "Team Retreats",
    description:
      "Twice a year, we gather somewhere new — to collaborate, connect, and remind ourselves that we like each other.",
  },
  {
    icon: "https://framerusercontent.com/images/msAKgFk5lPo5rVLj8YxCN4SrA.png?width=128&height=128",
    title: "Wellbeing Support",
    description:
      "Mental health days, a Calm or Headspace subscription, and a culture that actually respects the off switch.",
  },
];
