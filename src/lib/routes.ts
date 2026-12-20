export interface RouteGroupConfig {
  label: string;
  intro: string;
  highlightHref: string;
  highlightLabel: string;
  children: readonly string[];
}

export const routeGroups: Record<string, RouteGroupConfig> = {
  about: {
    label: "About",
    intro: "The people, principles, institutional rigor and capabilities behind M2 Creative & Consulting.",
    highlightHref: "/about",
    highlightLabel: "Explore About M2",
    children: [
      "our-story",
      "mission-vision-values",
      "our-approach",
      "capabilities",
      "faq",
    ],
  },
  services: {
    label: "Services",
    intro: "Evidence-led advisory, research, communications and delivery for public institutions and enterprise leaders.",
    highlightHref: "/services",
    highlightLabel: "View All Services",
    children: [
      "strategy-advisory",
      "research-intelligence",
      "government-advisory",
      "project-development",
      "investment-readiness",
      "digital-transformation",
      "communications-branding",
      "training-capacity-building",
    ],
  },
  industries: {
    label: "Industries",
    intro: "Sector-specific intelligence across the institutions, infrastructure and markets shaping Somaliland.",
    highlightHref: "/industries",
    highlightLabel: "All Industries",
    children: [
      "government-public-sector",
      "infrastructure",
      "energy",
      "finance",
      "trade-logistics",
      "agriculture",
      "technology",
      "development-ngos",
      "private-sector",
      "investment",
    ],
  },
  sectors: {
    label: "Sectors",
    intro: "Context-aware intelligence for the systems shaping Somaliland's next chapter.",
    highlightHref: "/industries",
    highlightLabel: "Explore Industries",
    children: [
      "water",
      "energy",
      "infrastructure",
      "transport",
      "ports-logistics",
      "agriculture",
      "livestock",
      "fisheries",
      "mining",
      "telecommunications",
      "fintech-banking",
      "digital-government",
      "governance",
      "trade-investment",
      "education",
      "health",
      "climate-environment",
      "tourism",
      "sme-development",
    ],
  },
  projects: {
    label: "Projects",
    intro: "Selected engagements across institutional change, research and digital delivery.",
    highlightHref: "/portfolio",
    highlightLabel: "View Portfolio Dossiers",
    children: ["case-studies", "portfolio"],
  },
  insights: {
    label: "Insights",
    intro: "Research briefings, empirical case studies and practical field notes for decision-makers.",
    highlightHref: "/insights/articles",
    highlightLabel: "Read Latest Articles",
    children: ["briefings", "data", "reports", "research", "briefs", "opinion"],
  },
  reports: {
    label: "Reports",
    intro: "Structured intelligence and audit documentation prepared for executive decision rooms.",
    highlightHref: "/portfolio/moad-audit",
    highlightLabel: "Read Declassified MoAD Audit",
    children: ["research-reports", "sector-reports", "policy-reports", "annual-reports"],
  },
  resources: {
    label: "Resources",
    intro: "Practical frameworks, templates and operational guides from the M2 practice.",
    highlightHref: "/products",
    highlightLabel: "Explore M2 Products",
    children: ["templates", "guides", "tools", "downloads"],
  },
  opportunities: {
    label: "Opportunities",
    intro: "Connecting institutional mandates, investment-ready briefs and collaborative partnerships.",
    highlightHref: "/contact",
    highlightLabel: "Propose a Partnership",
    children: ["investment", "tenders", "donors", "partnerships"],
  },
  careers: {
    label: "Careers",
    intro: "Work with M2 Creative & Consulting across strategy, research, visual systems and engineering.",
    highlightHref: "/contact",
    highlightLabel: "Submit Expression of Interest",
    children: ["life-at-m2", "openings"],
  },
};

export interface SpecialPageContent {
  title: string;
  sectionLabel: string;
  summary: string;
  details: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const specialPages: Record<string, SpecialPageContent> = {
  privacy: {
    title: "Privacy Policy",
    sectionLabel: "Governance & Legal",
    summary:
      "M2 Creative & Consulting collects only information voluntarily submitted through direct communication channels for legitimate advisory evaluation and client service.",
    details: [
      "Contact submissions include only the name, email, subject, phone number (if supplied), and project message you choose to share.",
      "We do not sell, rent, or broker visitor records, and we do not deploy hidden cross-site advertising trackers.",
      "To request deletion or verification of prior correspondence, contact consulting@m2creativeconsultancy.com.",
    ],
    ctaLabel: "Contact Privacy Office",
    ctaHref: "/contact",
  },
  terms: {
    title: "Terms of Use",
    sectionLabel: "Governance & Legal",
    summary:
      "All institutional frameworks, research briefings, branding standards, and software documentation published on this domain are the intellectual property of M2 Creative & Consulting unless explicitly noted otherwise.",
    details: [
      "Public materials may be referenced with attribution for informational, policy, or educational evaluation.",
      "Commercial reproduction, client-brand redistribution, or derivative institutional licensing requires written authorization.",
      "Project timelines, advisory scopes, and deliverables are governed exclusively by signed bilateral agreements.",
    ],
    ctaLabel: "Review Engagement Inquiry",
    ctaHref: "/contact",
  },
  "cookie-policy": {
    title: "Cookie & Session Policy",
    sectionLabel: "Governance & Legal",
    summary:
      "Public pages on m2creativeconsultancy.com operate without invasive behavioral tracking cookies.",
    details: [
      "Essential functional cookies are limited strictly to authenticated administrative routes (/admin and /login).",
      "Public navigation, search queries, and pagination rely on transparent URL query parameters.",
    ],
    ctaLabel: "Back to Directory",
    ctaHref: "/search",
  },
  accessibility: {
    title: "Accessibility Statement",
    sectionLabel: "Standards & Inclusion",
    summary:
      "M2 Creative & Consulting is committed to WCAG 2.2 AA alignment across contrast, keyboard navigation, landmark semantics, and reduced-motion preferences.",
    details: [
      "All primary dropdown menus, pagination controls, forms, and interactive views support keyboard focus states and visible focus rings.",
      "Motion effects automatically respect user prefers-reduced-motion settings.",
      "Report any barrier on any route to consulting@m2creativeconsultancy.com so our engineering team can resolve it promptly.",
    ],
    ctaLabel: "Report an Accessibility Issue",
    ctaHref: "/contact",
  },
  disclaimer: {
    title: "Advisory & Research Disclaimer",
    sectionLabel: "Governance & Legal",
    summary:
      "Public articles, sector briefings, and declassified audits reflect documented evidence at their publication date and are provided for informational clarity.",
    details: [
      "Analytical materials do not constitute formal legal, statutory, or investment advice absent an executed engagement contract.",
      "Where institutional transformations are summarized, client approvals and documented public artifacts govern scope attribution.",
    ],
    ctaLabel: "Browse Verified Case Studies",
    ctaHref: "/portfolio",
  },
  partners: {
    title: "Institutional & Strategic Partners",
    sectionLabel: "Collaborations",
    summary:
      "M2 collaborates with public ministries, sovereign agencies, regional enterprises, academic researchers, and international development partners.",
    details: [
      "Engagement models range from embedded ministry advisory and regulatory design to independent audits and digital platform delivery.",
      "Prospective institutional and technical partners can submit capability profiles via our secure contact portal.",
    ],
    ctaLabel: "Explore Partnerships",
    ctaHref: "/contact",
  },
  "global-network": {
    title: "Global Somali & Diaspora Network",
    sectionLabel: "Research & Advisory",
    summary:
      "Connecting Hargeisa-based institutional delivery with Somali professionals, researchers, entrepreneurs, and technical specialists worldwide.",
    details: [
      "Applies clear five-context analytical rigor distinguishing the Republic of Somaliland alongside global diaspora hubs across Europe, North America, the GCC, and East Africa.",
      "Supports human-capital discovery, institutional knowledge transfer, and cross-border advisory collaborations.",
    ],
    ctaLabel: "View Practice Overview",
    ctaHref: "/about",
  },
};

export const coreStaticRoutes = [
  { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/about/approach", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/about/leadership", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/about/m2", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/about/partners", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/what-we-do", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/what-we-do/strategy-consulting", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/what-we-do/digital-transformation", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/what-we-do/technology-ai", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/what-we-do/research-intelligence", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/what-we-do/creative-brand", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/what-we-do/institutional-governance", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/services", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/industries", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/portfolio", changeFrequency: "weekly" as const, priority: 0.9 },
  { path: "/portfolio/moad-audit", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/products", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/insights/articles", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/insights/case-studies", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/search", changeFrequency: "weekly" as const, priority: 0.7 },
  { path: "/studio", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.85 },
];
