"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { caseStudies } from "@/lib/data";
import Pagination from "@/components/ui/Pagination";

const DOSSIERS_PER_PAGE = 3;

const approvedArtifacts = [
  {
    title: "Somaliland National Printing Agency — Stationery & Corporate Identity",
    client: "Somaliland National Printing Agency (SNPA)",
    category: "Corporate Stationery & Institutional Branding",
    image: "/portfolio/stationery-npa.png",
  },
  {
    title: "Somaliland MDA Visual Identity Matrix",
    client: "Ministries, Departments & Agencies (Republic of Somaliland)",
    category: "Institutional Visual Identity",
    image: "/portfolio/somaliland-mda-logos.png",
  },
  {
    title: "Civil Service Commission — Spatial & Brand System",
    client: "Somaliland Civil Service Commission (CSC)",
    category: "Government Visual Communication",
    image: "/portfolio/csc-mockup.png",
  },
  {
    title: "M2 Institutional Media & Transformation System",
    client: "M2 Creative & Consulting",
    category: "Corporate Identity & Brand Architecture",
    image: "/portfolio/institutional-media-kit.png",
  },
];

export default function PortfolioContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activePillar = searchParams.get("category") || "All";
  const rawPage = Number(searchParams.get("page") || "1");
  const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(caseStudies.map((cs) => cs.category)))],
    []
  );

  const filteredDossiers = useMemo(() => {
    if (activePillar === "All") return caseStudies;
    return caseStudies.filter((cs) => cs.category === activePillar);
  }, [activePillar]);

  const totalPages = Math.max(1, Math.ceil(filteredDossiers.length / DOSSIERS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedDossiers = filteredDossiers.slice(
    (safePage - 1) * DOSSIERS_PER_PAGE,
    safePage * DOSSIERS_PER_PAGE
  );

  const updateQuery = (nextCat: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextCat && nextCat !== "All") params.set("category", nextCat);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    router.push(qs ? `/portfolio?${qs}` : "/portfolio");
  };

  return (
    <>
      <section className="py-16 px-8 max-w-7xl mx-auto">
        <div className="mb-12 panel-solid p-6 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-m2-void to-m2-void border border-red-500/20">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="font-mono text-xs text-red-500 uppercase tracking-widest mb-1">
                NEW: Declassified Audit Report
              </p>
              <h2 className="font-heading text-xl font-bold text-white">
                Ministry of Agricultural Development (MoAD)
              </h2>
              <p className="text-sm text-m2-text-muted mt-1">
                Digital Presence & SEO Vulnerability Analysis.
              </p>
            </div>
            <Link
              href="/portfolio/moad-audit"
              className="button-primary shrink-0 text-xs px-6 py-3 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
            >
              ACCESS AUDIT LOG
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activePillar === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => updateQuery(cat, 1)}
                className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors ${
                  isActive
                    ? "bg-[#C9A84C] border-[#C9A84C] text-[#09090b] font-bold"
                    : "bg-m2-void border-m2-border text-white/65 hover:border-[#C9A84C] hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="space-y-12">
          {paginatedDossiers.map((cs) => (
            <article
              key={cs.slug}
              id={cs.slug}
              className="panel-solid border border-m2-border flex flex-col lg:flex-row relative group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-m2-gold transition-colors" />

              <div className="lg:w-[350px] shrink-0 border-b lg:border-b-0 lg:border-r border-m2-border p-8 bg-m2-void">
                <div className="mb-8">
                  <p className="font-mono text-[10px] text-m2-gold mb-2 uppercase tracking-widest">
                    CLASSIFICATION: {cs.category}
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-white mb-2">
                    {cs.title}
                  </h2>
                  <p className="text-sm text-m2-text-muted font-body mb-4">
                    TARGET: {cs.client}
                  </p>
                  <p className="font-mono text-xs text-m2-text-muted border-l-2 border-m2-border pl-3">
                    ROLE_ASSUMED: {cs.role}
                  </p>
                </div>

                <div className="pt-8 border-t border-m2-border">
                  <p className="font-heading text-4xl font-bold text-m2-gold mb-1">
                    {cs.impact}
                  </p>
                  <p className="font-mono text-[10px] text-m2-text-muted uppercase">
                    {cs.impactLabel}
                  </p>
                </div>
              </div>

              <div className="flex-1 p-8 lg:p-12">
                <blockquote className="border-l border-m2-gold pl-6 mb-12">
                  <p className="text-m2-text-muted font-body text-base italic">
                    &ldquo;{cs.quote}&rdquo;
                  </p>
                </blockquote>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                  <div>
                    <h3 className="font-mono text-xs text-white uppercase tracking-widest mb-3 border-b border-m2-border pb-2">
                      The challenge
                    </h3>
                    <p className="text-sm text-m2-text-muted leading-relaxed font-body">
                      {cs.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs text-m2-gold uppercase tracking-widest mb-3 border-b border-m2-border pb-2">
                      The response
                    </h3>
                    <p className="text-sm text-m2-text-muted leading-relaxed font-body">
                      {cs.solution}
                    </p>
                  </div>
                </div>

                <div className="mb-12">
                  <h3 className="font-mono text-xs text-white uppercase tracking-widest mb-4">
                    Execution Telemetry
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cs.results.map((result) => (
                      <div key={result} className="flex items-start gap-3">
                        <span className="font-mono text-m2-gold mt-0.5">[{">"}]</span>
                        <p className="text-sm text-m2-text-muted font-body">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-m2-border">
                  {cs.metrics.map((metric, index) => (
                    <div
                      key={metric.label}
                      className={`p-4 text-center ${
                        index !== cs.metrics.length - 1 ? "border-r border-m2-border" : ""
                      }`}
                    >
                      <p className="font-mono text-xl text-white mb-1">{metric.value}</p>
                      <p className="font-mono text-[9px] text-m2-text-muted uppercase tracking-wider">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={filteredDossiers.length}
          pageSize={DOSSIERS_PER_PAGE}
          itemLabel="dossiers"
          onPageChange={(page) => updateQuery(activePillar, page)}
        />
      </section>

      <section className="py-16 px-8 max-w-7xl mx-auto border-t border-m2-border">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-m2-gold uppercase tracking-widest mb-2">
              VERIFIED CREATIVE & INSTITUTIONAL ARTWORK
            </p>
            <h2 className="font-heading text-3xl font-bold text-white">
              Approved Portfolio Artifacts
            </h2>
          </div>
          <Link
            href="/insights/case-studies"
            className="text-xs font-mono uppercase tracking-[0.16em] text-[#C9A84C] hover:text-white transition-colors"
          >
            Browse Extended Visual Case Studies →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {approvedArtifacts.map((item) => (
            <div key={item.title} className="panel-solid border border-m2-border overflow-hidden">
              <div className="relative aspect-[16/10] bg-m2-void overflow-hidden border-b border-m2-border">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <p className="font-mono text-[10px] text-m2-gold uppercase tracking-widest mb-2">
                  {item.category}
                </p>
                <h3 className="font-heading text-lg font-bold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-m2-text-muted">{item.client}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
