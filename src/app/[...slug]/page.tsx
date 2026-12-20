import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { companyInfo } from "@/lib/company";
import { routeGroups, specialPages } from "@/lib/routes";

const toTitle = (value: string) =>
  value
    .split("-")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ""))
    .join(" ");

export const dynamicParams = false;

export function generateStaticParams() {
  const staticTopLevelOwners = new Set(["about", "services", "industries"]);
  return [
    ...Object.entries(routeGroups).flatMap(([group, config]) => [
      ...(staticTopLevelOwners.has(group) ? [] : [{ slug: [group] }]),
      ...config.children.map((child) => ({ slug: [group, child] })),
    ]),
    ...Object.keys(specialPages).map((slug) => ({ slug: [slug] })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullPath = `/${slug.join("/")}`;
  const special = slug.length === 1 ? specialPages[slug[0]] : undefined;
  const title = special ? special.title : toTitle(slug.at(-1) ?? "M2 Creative");

  return {
    title: `${title} | ${companyInfo.name}`,
    description: special ? special.summary : `${title} from ${companyInfo.name}. ${companyInfo.description}`,
    alternates: { canonical: `${companyInfo.url}${fullPath}` },
    robots: { index: true, follow: true },
  };
}

export default async function RoutedPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const special = slug.length === 1 ? specialPages[slug[0]] : undefined;
  const group = routeGroups[slug[0]];

  if (!special) {
    if (!group) notFound();
    if (slug.length === 2 && !group.children.includes(slug[1])) notFound();
    if (slug.length > 2) notFound();
  }

  const sectionLabel = special ? special.sectionLabel : group.label;
  const title = special ? special.title : toTitle(slug.at(-1) ?? group.label);
  const intro = special ? special.summary : group.intro;
  const siblingLinks = !special && group ? group.children : [];

  return (
    <MainLayout>
      <div className="min-h-[75vh] bg-[#09090b] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1200px]">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45"
          >
            <Link href="/" className="transition hover:text-[#C9A84C]">
              M2
            </Link>
            <ChevronRight size={13} />
            <span>{sectionLabel}</span>
            {slug.length > 1 && (
              <>
                <ChevronRight size={13} />
                <span className="text-[#C9A84C]">{title}</span>
              </>
            )}
          </nav>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <p className="text-telemetry">M2 // {sectionLabel.toUpperCase()}</p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                {title}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">{intro}</p>

              {special ? (
                <ul className="mt-8 space-y-4 border-t border-white/10 pt-8">
                  {special.details.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm leading-7 text-white/65">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C9A84C]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 max-w-xl text-sm leading-7 text-white/55">
                  Every M2 engagement in {title} pairs field-verified evidence with structured institutional execution tailored to your mandate and timeline.
                </p>
              )}

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href={special ? special.ctaHref : "/contact"}
                  className="inline-flex items-center gap-2 bg-[#C9A84C] px-6 py-3 text-xs font-mono font-bold uppercase tracking-[0.16em] text-[#09090b] hover:bg-[#e2b65d] transition-colors"
                >
                  {special ? special.ctaLabel : "Discuss This Practice"}
                  <ArrowUpRight size={15} />
                </Link>
                {!special && group && (
                  <Link
                    href={group.highlightHref}
                    className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-xs font-mono uppercase tracking-[0.16em] text-white/80 hover:border-[#C9A84C] hover:text-white transition-colors"
                  >
                    {group.highlightLabel}
                    <ArrowUpRight size={15} />
                  </Link>
                )}
              </div>
            </div>

            <div className="relative overflow-hidden border border-white/12 bg-[#141417] p-7 sm:p-9">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-white/45 mb-6">
                <span>{companyInfo.orgId} {"//"} {companyInfo.namespace}</span>
                <span className="text-[#C9A84C]">Verified Route</span>
              </div>

              {siblingLinks.length > 0 ? (
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.18em] text-white/50 mb-4">
                    {group.label} Directory ({siblingLinks.length})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {siblingLinks.map((child) => {
                      const active = slug.at(-1) === child;
                      const href = `/${slug[0]}/${child}`;
                      return (
                        <Link
                          key={child}
                          href={href}
                          className={`px-3.5 py-2.5 text-xs font-mono border transition-colors ${
                            active
                              ? "border-[#C9A84C] bg-[#C9A84C]/10 text-[#C9A84C]"
                              : "border-white/10 bg-[#09090b] text-white/65 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {toTitle(child)}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="h-px w-full bg-[#C9A84C]/40" />
                  <p className="text-xs font-mono text-white/55 leading-relaxed">
                    Governance Standard: {companyInfo.standard}. Official contact:{" "}
                    <a href={`mailto:${companyInfo.email}`} className="text-[#C9A84C] hover:underline">
                      {companyInfo.email}
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
