// M2 Creative & Consulting — Site Data
// Single source of truth for all website content

import { companyInfo } from "./company";

export const siteConfig = companyInfo;

export const stats = [
  { value: "2015", label: "M2 founded" },
  { value: "30+", label: "Projects and engagements" },
  { value: "6", label: "Practice areas" },
  { value: "3", label: "Languages supported" },
];

export const services = [
  {
    id: "strategic-consulting",
    title: "Strategy & government advisory",
    description:
      "Practical advice for ministries, public agencies and businesses making important decisions about policy, operations and growth.",
    price: "Advisory engagement",
    icon: "Building2",
    features: [
      "Institutional strategy",
      "Procurement and tender analysis",
      "Operating model design",
      "Policies, procedures and decision support",
    ],
    flagship: "Government Advisory",
  },
  {
    id: "creative-branding",
    title: "Communications & brand systems",
    description:
      "Clear visual and editorial systems that help institutions explain their work, build trust and communicate consistently.",
    price: "Communications engagement",
    icon: "Palette",
    features: [
      "Brand identity systems",
      "Reports and policy communication",
      "Security and print design",
      "Editorial production",
    ],
    flagship: "Visual Sovereignty",
  },
  {
    id: "govtech-solutions",
    title: "Digital transformation & GovTech",
    description:
      "Digital products and information systems that make work easier to manage, measure and improve.",
    price: "Digital delivery",
    icon: "Code2",
    features: [
      "Web platforms and portals",
      "Operational dashboards",
      "Workflow automation",
      "Data architecture",
    ],
    flagship: "Sovereign SaaS",
  },
  {
    id: "digital-marketing",
    title: "Digital presence & campaigns",
    description:
      "Focused digital communications for businesses, NGOs and public-interest initiatives that need to reach the right people.",
    price: "Campaign engagement",
    icon: "Sparkles",
    features: [
      "Campaign strategy",
      "Search and content planning",
      "Stakeholder communications",
      "Tender-ready digital profiles",
    ],
    flagship: "Digital Trust Architecture",
  },
  {
    id: "professional-translation",
    title: "Translation & localization",
    description:
      "Careful Somali–English translation and localization for legal, technical, policy and development documents.",
    price: "Localization engagement",
    icon: "MessageSquare",
    features: [
      "Somali–English localization",
      "Legal and technical translation",
      "Proposal localization",
      "Policy document translation",
    ],
    flagship: "Cultural Accuracy",
  },
  {
    id: "capacity-building",
    title: "Training & capacity building",
    description:
      "Practical workshops that help teams adopt better systems, communicate clearly and carry new capabilities forward.",
    price: "Workshop engagement",
    icon: "Landmark",
    features: [
      "Team and leadership workshops",
      "Digital working practices",
      "Knowledge management",
      "Operational improvement",
    ],
    flagship: "Institutional Knowledge Transfer",
  },
];

export const products = [
  {
    name: "M2 Creative OS",
    category: "Creator Economy SaaS",
    status: "Blueprint Complete",
    statusColor: "purple",
    description:
      "A creator-focused platform concept combining learning, digital products and Somali-language features.",
    tech: ["Next.js", "Convex", "AI"],
    revenue: "Empowering Creators",
  },
  {
    name: "MASS VWMS",
    category: "Workshop Management",
    status: "Live",
    statusColor: "green",
    description:
      "Vehicle Workshop Management System. Digital job cards, live inventory tracking, customer portal, and mechanic analytics.",
    tech: ["Next.js", "Supabase", "TypeScript"],
    revenue: "Operational Clarity",
  },
  {
    name: "Kaltirsi Calendar",
    category: "Cultural Heritage",
    status: "Design Complete",
    statusColor: "green",
    description:
      "Somali indigenous calendar app with Gregorian/Islamic/Kaltirsi conversion. Preserving pastoral heritage through modern technology.",
    tech: ["React", "Convex"],
    revenue: "Cultural Preservation",
  },
  {
    name: "M2 Moving Ads",
    category: "AdTech Platform",
    status: "PRD Complete",
    statusColor: "purple",
    description:
      "A moving billboard platform concept for connecting brands with transit-based campaigns.",
    tech: ["React Native", "Supabase", "GPS"],
    revenue: "High-Visibility Reach",
  },
  {
    name: "M2 Sovereign VPN",
    category: "Privacy & Security",
    status: "Planning",
    statusColor: "gold",
    description:
      "A privacy-first VPN concept designed around Somaliland’s connectivity context.",
    tech: ["WireGuard", "Node.js"],
    revenue: "Sovereign Security",
  },
  {
    name: "Gov Digital Profiles",
    category: "GovTech",
    status: "Planning",
    statusColor: "gold",
    description:
      "A digital profile concept for public officials, including QR-enabled identity cards and media materials.",
    tech: ["Next.js", "QR", "AI"],
    revenue: "Digital Identity",
  },
];

export const caseStudies = [
  {
    slug: "snpa-transformation",
    title: "SNPA Transformation",
    client: "Somaliland National Printing Agency",
    category: "Institutional Modernization",
    image: "/images/election-infographic.png",
    timeline: "2024 – Present",
    role: "Chief Strategy & Innovation Advisor",
    pillar: "Sovereignty",
    impact: "ISO",
    impactLabel: "Standard Aligned",
    quote:
      "Sovereignty is not just a flag; it is the ability to produce our own secure identity.",
    challenge:
      "For decades, critical national security documents—Passports, National IDs, Tax Stamps, and Land Deeds—were being outsourced, creating significant operational inefficiencies and security vulnerabilities.",
    solution:
      "Applied a Strategic Sovereignty Doctrine: transitioned production to ISO 14298 and ISO 9001 standards, built the first Digital Product Catalogue and Granular Costing Engine.",
    results: [
      "300% operational efficiency increase",
      "Local industry protection via Presidential Decree",
      "SNPA repositioned as Secure Printing Hub of the Horn of Africa",
      "ISO Annual Meeting 2026 delegation prepared",
    ],
    metrics: [
      { value: "300%", label: "Efficiency" },
      { value: "ISO", label: "14298 & 9001" },
      { value: "100%", label: "Sovereign" },
      { value: "ICAO", label: "Compliant" },
    ],
  },
  {
    slug: "guurti-portal",
    title: "Guurti Digital Portal",
    client: "House of Elders (Golaha Guurtida)",
    category: "Digital Sovereignty",
    image: "/images/epd-architecture.png",
    timeline: "2024 – Present",
    role: "Strategic Architecture & Lead Design",
    pillar: "Modernization",
    impact: "Digital",
    impactLabel: "Motherboard",
    quote:
      "When I designed the Guurti Portal, 'Modern' wasn't enough. It had to be 'Indigenous'.",
    challenge:
      "The Somaliland House of Elders is the backbone of the nation's stability, but its institutional wisdom and legislative history were decentralized, with no unified digital framework.",
    solution:
      "Architected a unified portal balancing high-tech functionality with Somaliland's cultural soul: Digital Sovereignty Hub, Samo-Talis heritage integration, Legislative Compendium, and E-Learning Module for MPs.",
    results: [
      "Created Sovereign UI with Void & Gold design language",
      "Enhanced international parliamentary diplomacy capacity",
      "Transformed centuries of oral wisdom into searchable digital archive",
      "Bridged traditional governance and digital age",
    ],
    metrics: [
      { value: "100+", label: "Laws Digitized" },
      { value: "82", label: "MPs Connected" },
      { value: "1", label: "Unified Portal" },
      { value: "∞", label: "Heritage Preserved" },
    ],
  },
  {
    slug: "csc-digital-reform",
    title: "CSC Digital Reform",
    client: "Civil Service Commission",
    category: "Institutional Modernization",
    image: "/images/epd-architecture.png",
    timeline: "2021 – 2023",
    role: "Communications & PR Director",
    pillar: "Modernization",
    impact: "High",
    impactLabel: "Engagement Rate",
    quote:
      "Digital reform isn't just about software; it's about making the machinery of government visible and accountable to the people.",
    challenge:
      "The CSC faced the dual challenge of managing a nationwide workforce while maintaining transparent, real-time communication. Data was siloed, media channels insufficient, and no unified digital platform existed.",
    solution:
      "Led the strategic communications pivot: transparent digital reporting, policy digitization into accessible formats, knowledge repository framework, and standardized digital brand signaling professionalism.",
    results: [
      "Increased civic engagement through verified digital channels",
      "Streamlined civil service codes dissemination",
      "Created technical prototype for SNPA and Guurti modernizations",
      "Transitioned CSC from analog HR body to digital reform leader",
    ],
    metrics: [
      { value: "High", label: "Engagement" },
      { value: "100%", label: "Digital Shift" },
      { value: "24/7", label: "Accessibility" },
      { value: "1st", label: "Gov Digital PR" },
    ],
  },
  {
    slug: "xaaji-muuse-construction",
    title: "Xaaji Muuse Construction",
    client: "Xaaji Muuse Construction Company",
    category: "Infrastructure & Innovation",
    image: "/images/vpn-mockup.png",
    timeline: "February 2026",
    role: "Digital Strategist & Competitive Intelligence Lead",
    pillar: "Infrastructure",
    impact: "Trust",
    impactLabel: "Signal Architecture",
    quote:
      "We are building the trust-engine that ensures Xaaji Muuse never loses a tender based on perception again.",
    challenge:
      "Xaaji Muuse Construction is a legacy-dominant entity with massive technical capacity but minimal digital footprint. Needed verified institutional trust signals to compete internationally.",
    solution:
      "Conducted a deep Digital Audit & Strategic Proposal: competitive landscape analysis, SERP ownership strategy, institutional trust signal architecture, and alignment with international donor standards.",
    results: [
      "Brand ownership path defined for xaajimuuse.com",
      "Shifted from price-only to trust-first bidding strategy",
      "Established modernization benchmark for local construction firms",
      "Secured project history in owned secure ecosystem",
    ],
    metrics: [
      { value: "High", label: "Trust Score" },
      { value: "100%", label: "SERP Strategy" },
      { value: "ESG", label: "Aligned" },
      { value: "#1", label: "Trust Engine" },
    ],
  },
];

export const founder = {
  name: "Eng. Mahmoud Mohamed Awaleh",
  nameSomali: "Maxamuud Maxamed Cawaale",
  title: "Founder & lead consultant",
  bio: "Mahmoud Mohamed Awaleh is a Somaliland-based consultant working across institutional strategy, communications, digital products and project development.",
  pillars: [
    {
      icon: "Building2",
      title: "Institutional improvement",
      description: "Helping teams clarify roles, processes and priorities.",
    },
    {
      icon: "Shield",
      title: "Digital capability",
      description: "Building practical digital tools that fit local needs and working realities.",
    },
    {
      icon: "Palette",
      title: "Clear communication",
      description: "Making complex work easier to understand and act on.",
    },
    {
      icon: "Zap",
      title: "Project development",
      description: "Turning ideas into structured, testable plans.",
    },
    {
      icon: "GraduationCap",
      title: "Knowledge transfer",
      description: "Documenting the work so teams can keep using and improving it.",
    },
  ],
  achievements: [
    "Institutional frameworks developed for SNPA",
    "National identity and public-sector design work",
    "Strategic communications and brand systems",
    "Digital products and operational prototypes",
    "Training, documentation and knowledge systems",
  ],
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export const techStack = [
  { category: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "TailwindCSS v4"] },
  { category: "Backend", items: ["Convex", "Supabase", "PostgreSQL", "Node.js"] },
  { category: "AI/ML", items: ["Gemini", "GPT-4", "Claude", "Ollama"] },
  { category: "Design", items: ["Figma", "Adobe Suite", "Framer Motion", "shadcn/ui"] },
  { category: "Deploy", items: ["Vercel", "GitHub Actions", "Docker"] },
];
