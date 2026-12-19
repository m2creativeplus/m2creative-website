export interface EditorialArticle {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  author: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const editorialArticles: EditorialArticle[] = [
  {
    slug: "sovereign-digital-governance-somaliland",
    title: "Architecting Sovereign Digital Governance in Somaliland",
    excerpt:
      "How ministries and public institutions can transition from fragmented paper records and outsourced hosting to durable, citizen-centered digital infrastructure.",
    date: "2026-11-18",
    readTime: "7 min read",
    category: "Digital Governance",
    image: "/images/epd-architecture.png",
    author: "M2 Strategy & Institutional Advisory",
    sections: [
      {
        heading: "Institutional Continuity Before Software",
        body: [
          "Public-sector digital transformation succeeds only when legal mandates, operational workflows, and accountability structures are mapped before selecting software frameworks.",
          "Across ministries, departments, and agencies, institutional memory often lives in disconnected files or individual inboxes. Establishing unified document schemas and auditable approval trails creates resilience across leadership transitions.",
        ],
      },
      {
        heading: "Bilingual Access and Low-Bandwidth Engineering",
        body: [
          "Public portals in Somaliland must serve citizens across Somali and English while remaining responsive on mobile devices and constrained bandwidth links.",
          "By combining structured static generation, clean semantic typography, and resilient API fallbacks, public institutions reduce downtime and eliminate single points of failure.",
        ],
      },
    ],
  },
  {
    slug: "security-printing-and-national-identity-systems",
    title: "Security Printing & ISO-Aligned National Identity Systems",
    excerpt:
      "Lessons from institutional modernization on moving mission-critical public documents—from statutory gazettes to official credentials—toward auditable standards.",
    date: "2026-10-04",
    readTime: "6 min read",
    category: "Institutional Modernization",
    image: "/images/election-infographic.png",
    author: "M2 Strategy & Institutional Advisory",
    sections: [
      {
        heading: "Standardizing Official Production",
        body: [
          "National documents carry constitutional and economic trust. Aligning security print workflows with ISO 14298 and ISO 9001 quality controls strengthens traceability from raw stock to serialized issuance.",
          "A structured product catalogue and transparent unit-costing model also protect public budgets by making procurement specifications objective and repeatable.",
        ],
      },
    ],
  },
  {
    slug: "government-communication-digital-age",
    title: "Government Communication and Public Trust in the Digital Age",
    excerpt:
      "Strategies for public institutions to maintain institutional authority while improving citizen clarity, bilingual reporting, and open digital channels.",
    date: "2026-08-22",
    readTime: "6 min read",
    category: "Communications",
    image: "/portfolio/somaliland-mda-logos.png",
    author: "M2 Creative & Consulting",
    sections: [
      {
        heading: "Unified Visual Standards Across Ministries",
        body: [
          "When every department invents separate letterheads, reports, and social templates, citizens struggle to distinguish verified public notices from informal commentary.",
          "Standardized MDA visual identity systems—Paired with accessible HTML publications rather than locked image-only PDFs—make public policy searchable, verifiable, and credible.",
        ],
      },
    ],
  },
  {
    slug: "kaltirsi-indigenous-calendar-preservation",
    title: "Preserving Kaltirsi & Indigenous Heritage Through Modern Software",
    excerpt:
      "Designing accurate computational conversions linking Somali pastoral timekeeping, Hijri calendars, and Gregorian planning frameworks.",
    date: "2026-07-11",
    readTime: "5 min read",
    category: "Cultural Intelligence",
    image: "/images/smart-school-dashboard.png",
    author: "M2 Product & Research Lab",
    sections: [
      {
        heading: "From Oral Almanac to Typed Schema",
        body: [
          "Indigenous ecological and seasonal knowledge systems require structured preservation so younger generations and planners can reference them alongside modern planning calendars.",
          "By modeling regional observations cleanly without erasing local terminological nuance, digital tools turn cultural heritage into active civic infrastructure.",
        ],
      },
    ],
  },
  {
    slug: "ai-design-workflows-institutional-teams",
    title: "Structuring AI-Assisted Design & Research Workflows Responsibly",
    excerpt:
      "Moving beyond ad-hoc prompting: verification gates, provenance tracking, and human-in-the-loop review for consulting and creative studios.",
    date: "2026-05-15",
    readTime: "5 min read",
    category: "Technology & AI",
    image: "/images/m2_saip_mockup.jpg",
    author: "M2 Technology & AI Practice",
    sections: [
      {
        heading: "Verification Over Volume",
        body: [
          "AI tools accelerate drafting, layout iteration, and cross-document synthesis, but institutional deliverables fail when unverified outputs enter client or public reports.",
          "Every M2 workflow separates deterministic data checks from AI synthesis and requires primary-source attribution before publication.",
        ],
      },
    ],
  },
  {
    slug: "digital-trust-architecture-enterprise-tenders",
    title: "Digital Trust Architecture for Infrastructure & Enterprise Tenders",
    excerpt:
      "Why technically capable regional contractors lose international bids on digital perception—and how verifiable corporate portals close the gap.",
    date: "2026-03-28",
    readTime: "5 min read",
    category: "Enterprise Strategy",
    image: "/images/vpn-dashboard.png",
    author: "M2 Enterprise Advisory",
    sections: [
      {
        heading: "Due Diligence Starts on Search",
        body: [
          "International donors, development banks, and joint-venture partners evaluate local firms online long before site visits occur.",
          "Presenting audited capabilities, HSE policies, completed project dossiers, and responsive technical contacts under an owned domain directly strengthens pre-qualification outcomes.",
        ],
      },
    ],
  },
];

export interface ExtendedCaseStudyCard {
  id: string;
  portfolioSlug?: string;
  title: string;
  client: string;
  category: "government" | "branding" | "digital";
  categoryLabel: string;
  description: string;
  images: string[];
  tags: string[];
}

export const extendedCaseStudies: ExtendedCaseStudyCard[] = [
  {
    id: "csc-branding-system",
    portfolioSlug: "csc-digital-reform",
    title: "National Civil Service Branding",
    client: "Civil Service Commission",
    category: "government",
    categoryLabel: "Government & Institutional",
    description:
      "Comprehensive branding system for Civil Service Commission publications, layout templates, color schemes, and typography guidelines ensuring national consistency.",
    images: ["/images/portfolio/csc-branding-system.jpeg"],
    tags: ["Brand Identity", "Design System", "Institutional Guidelines"],
  },
  {
    id: "national-constitution",
    portfolioSlug: "guurti-portal",
    title: "Somaliland Constitution Redesign",
    client: "Republic of Somaliland",
    category: "government",
    categoryLabel: "Government & Institutional",
    description:
      "Official editorial design for the Constitution of the Republic of Somaliland featuring sovereign typography in both ceremonial red and green editions.",
    images: ["/images/portfolio/constitution-design.jpeg"],
    tags: ["Editorial Design", "National Identity", "Typography"],
  },
  {
    id: "csc-id-guidelines",
    portfolioSlug: "snpa-transformation",
    title: "National Employment ID Framework",
    client: "Civil Service Commission",
    category: "government",
    categoryLabel: "Government & Institutional",
    description:
      "Security layout and typography standards for standardized public-sector employment identification cards in Somali and English.",
    images: ["/images/portfolio/id-card-guidelines.png"],
    tags: ["Security Design", "Policy Guidelines", "Bilingual"],
  },
  {
    id: "landnest-corporate",
    title: "Landnest Corporate Identity",
    client: "Landnest General Trading",
    category: "branding",
    categoryLabel: "Brand Architecture",
    description:
      "Modern corporate identity and architectural interior signage design for Landnest General Trading.",
    images: ["/images/portfolio/landnest-office-signage.png"],
    tags: ["Corporate Identity", "Spatial Design", "Signage"],
  },
  {
    id: "digital-portfolio",
    title: "Executive Digital Presence Systems",
    client: "M2 Creative & Consulting",
    category: "digital",
    categoryLabel: "Digital Transformation",
    description:
      "High-contrast responsive web architecture and interactive product presentation interfaces built for institutional decision-makers.",
    images: [
      "/images/portfolio/macbook-mockup-1.png",
      "/images/portfolio/macbook-mockup-2.png",
      "/images/portfolio/macbook-front-view.png",
    ],
    tags: ["Web Design", "UI/UX", "Frontend Architecture"],
  },
  {
    id: "government-fleet",
    title: "National Fleet Branding",
    client: "Public Sector Institutions",
    category: "government",
    categoryLabel: "Government & Institutional",
    description:
      "Large-scale vehicle graphics and standardized visual identification guidelines for public institutional fleets.",
    images: [
      "/images/portfolio/vehicle-mockup-1.png",
      "/images/portfolio/vehicle-mockup-2.png",
    ],
    tags: ["Fleet Graphics", "Large Format", "Public Visibility"],
  },
  {
    id: "snpa-stationery",
    portfolioSlug: "snpa-transformation",
    title: "SNPA Institutional Identity & Stationery",
    client: "Somaliland National Printing Agency",
    category: "branding",
    categoryLabel: "Brand Architecture",
    description:
      "Official print stationery, seals, and institutional publication system accompanying SNPA's ISO-aligned modernization.",
    images: ["/portfolio/stationery-npa.png"],
    tags: ["Stationery", "Security Print", "ISO Modernization"],
  },
  {
    id: "xaaji-muuse-digital",
    portfolioSlug: "xaaji-muuse-construction",
    title: "Xaaji Muuse Trust & Digital Architecture",
    client: "Xaaji Muuse Construction Company",
    category: "digital",
    categoryLabel: "Digital Transformation",
    description:
      "Competitive digital audit, SERP authority roadmap, and tender-readiness architecture for a regional infrastructure contractor.",
    images: ["/images/vpn-mockup.png"],
    tags: ["Tender Readiness", "Digital Audit", "Trust Engine"],
  },
];
