import identity from "../../m2.identity.json";

export const companyInfo = {
  name: identity.organization.name,
  shortName: identity.organization.shortName,
  orgId: identity.organization.id,
  namespace: identity.organization.namespace,
  creatorInitials: identity.organization.creatorInitials,
  projectId: identity.project.id,
  standard: identity.standard,
  attribution: identity.project.attribution,
  tagline: "Strategy, Research & Project Development for a Changing Somaliland.",
  description:
    "M2 Creative & Consulting helps institutions, businesses, and development partners turn complex challenges into evidence-based strategies, investment-ready projects, and practical digital solutions.",
  domain: "m2creativeconsultancy.com",
  url: identity.organization.officialDomain,
  personalUrl: "https://m2awaleh.vercel.app",
  email: identity.organization.businessEmail,
  location: identity.organization.location,
  founded: 2015,
  social: {
    linkedin: "https://linkedin.com/in/mahmoudawaleh",
    github: "https://github.com/m2creativeplus",
    twitter: "https://x.com/m2creative",
  },
};
