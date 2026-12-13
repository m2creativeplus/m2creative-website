import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { companyInfo } from "@/lib/company";

const routeGroups = {
  about: { label: "About", intro: "The people, principles and capabilities behind M2.", children: ["our-story", "mission-vision-values", "our-approach", "leadership", "capabilities", "partners", "faq"] },
  services: { label: "Services", intro: "Evidence-led support for institutions, investors and ambitious operators.", children: ["strategy-advisory", "research-intelligence", "government-advisory", "project-development", "investment-readiness", "digital-transformation", "communications-branding", "training-capacity-building"] },
  sectors: { label: "Sectors", intro: "Context-aware intelligence for the systems shaping Somaliland’s next chapter.", children: ["water", "energy", "infrastructure", "transport", "ports-logistics", "agriculture", "livestock", "fisheries", "mining", "telecommunications", "fintech-banking", "digital-government", "governance", "trade-investment", "education", "health", "climate-environment", "tourism", "sme-development"] },
  projects: { label: "Projects", intro: "Selected work across institutional change, research and digital delivery.", children: ["case-studies", "portfolio"] },
  insights: { label: "Insights", intro: "Ideas and evidence for people making consequential decisions.", children: ["articles", "research", "briefs", "opinion", "podcasts"] },
  reports: { label: "Reports", intro: "Structured intelligence made ready for the room where decisions happen.", children: ["research-reports", "sector-reports", "policy-reports", "annual-reports"] },
  resources: { label: "Resources", intro: "Practical tools, guides and downloads from the M2 practice.", children: ["templates", "guides", "tools", "downloads"] },
  opportunities: { label: "Opportunities", intro: "Connect capital, capability and the projects that matter.", children: ["investment", "tenders", "donors", "partnerships"] },
} as const;

const specialPages = ["privacy", "terms", "cookie-policy", "accessibility", "partners"];
const toTitle = (value: string) => value.split("-").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ");

export function generateStaticParams() {
  return [
    ...Object.entries(routeGroups).flatMap(([group, config]) => [
      { slug: [group] },
      ...config.children.map((child) => ({ slug: [group, child] })),
    ]),
    ...specialPages.map((slug) => ({ slug: [slug] })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const title = toTitle(slug.at(-1) ?? "M2 Creative");
  return {
    title: `${title} | ${companyInfo.name}`,
    description: `${title} from ${companyInfo.name}. ${companyInfo.description}`,
    robots: { index: false, follow: true },
  };
}

export default async function RoutedPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const group = routeGroups[slug[0] as keyof typeof routeGroups];
  const sectionLabel = group?.label ?? "M2 Practice";
  const title = toTitle(slug.at(-1) ?? "M2 Creative");
  const intro = group?.intro ?? "Clear information for people making important decisions.";

  return (
    <MainLayout>
    <div className="min-h-[70vh] bg-m2-obsidian px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1200px]">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          <Link href="/" className="transition hover:text-m2-gold">M2</Link><ChevronRight size={13} /><span>{sectionLabel}</span>
          {slug.length > 1 && <><ChevronRight size={13} /><span className="text-m2-gold">{title}</span></>}
        </nav>
        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-telemetry">M2 / {sectionLabel}</p>
            <h1 className="mt-5 max-w-2xl text-5xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl">{title}.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/55">{intro} This page outlines the practice area. Contact M2 to discuss your context, scope and the evidence needed for a useful plan.</p>
            <Link href="/contact" className="button-primary mt-9 inline-flex items-center gap-3 px-5 py-3 text-sm">Start a conversation <ArrowUpRight size={16} /></Link>
          </div>
          <div className="relative min-h-[300px] overflow-hidden border border-white/15 bg-[#0f1113] p-6 sm:p-9">
            <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/40"><span>Field note / 0{slug.length}</span><span className="text-m2-gold">Active</span></div>
              <div className="mt-20"><div className="h-px w-full bg-m2-gold/50" /><div className="mt-4 flex items-end justify-between"><span className="text-4xl font-semibold tracking-[-0.05em] text-white">Clarity</span><span className="font-mono text-xs text-m2-gold">→ capability</span></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </MainLayout>
  );
}
