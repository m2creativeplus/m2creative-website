import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | M2 Creative & Consulting",
  description: "Explore selected M2 engagements across institutional change, research and digital delivery.",
};
import Image from "next/image";
import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import { caseStudies } from "@/lib/data";

export default function PortfolioPage() {
  return (
    <MainLayout>
      <main>
        {/* Header Section */}
        <section className="py-20 px-8 border-b border-m2-border max-w-7xl mx-auto">
          <div className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4 mb-6">
            <span className="w-2 h-2 bg-m2-gold rounded-full animate-pulse"></span>
            SELECTED WORK // M2 DOSSIER
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
            Work that helps institutions move forward
          </h1>
          <p className="text-m2-text-muted text-lg max-w-2xl font-body">
            Selected engagements across public institutions, businesses and
            development work in Somaliland.
          </p>
        </section>

        {/* Case Studies Dossiers */}
        <section className="py-16 px-8 max-w-7xl mx-auto">
          <div className="mb-12 panel-solid p-6 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-m2-void to-m2-void border border-red-500/20">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="font-mono text-xs text-red-500 uppercase tracking-widest mb-1">NEW: Declassified Audit Report</p>
                <h3 className="font-heading text-xl font-bold text-white">Ministry of Agricultural Development (MoAD)</h3>
                <p className="text-sm text-m2-text-muted mt-1">Digital Presence & SEO Vulnerability Analysis.</p>
              </div>
              <Link href="/portfolio/moad-audit" className="button-primary shrink-0 text-xs px-6 py-3 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors">
                ACCESS AUDIT LOG
              </Link>
            </div>
          </div>

          <div className="space-y-12">
            {caseStudies.map((cs) => (
              <article
                key={cs.slug}
                id={cs.slug}
                className="panel-solid border border-m2-border flex flex-col lg:flex-row relative group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-m2-gold transition-colors" />
                
                {/* Left Telemetry Column */}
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

                {/* Right Architecture Column */}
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
                          <span className="font-mono text-m2-gold mt-0.5">[{'>'}]</span>
                          <p className="text-sm text-m2-text-muted font-body">{result}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-m2-border">
                    {cs.metrics.map((metric, index) => (
                      <div key={metric.label} className={`p-4 text-center ${index !== cs.metrics.length - 1 ? 'border-r border-m2-border' : ''}`}>
                        <p className="font-mono text-xl text-white mb-1">{metric.value}</p>
                        <p className="font-mono text-[9px] text-m2-text-muted uppercase tracking-wider">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Verified Visual Identity & Institutional Production Archive */}
        <section className="py-16 px-8 max-w-7xl mx-auto border-t border-m2-border">
          <div className="mb-10">
            <p className="font-mono text-xs text-m2-gold uppercase tracking-widest mb-2">
              VERIFIED CREATIVE & INSTITUTIONAL ARTWORK
            </p>
            <h2 className="font-heading text-3xl font-bold text-white">
              Approved Portfolio Artifacts
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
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
            ].map((item) => (
              <div key={item.title} className="panel-solid border border-m2-border overflow-hidden">
                <div className="relative aspect-[16/10] bg-m2-void overflow-hidden border-b border-m2-border">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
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

        {/* Global Dispatch */}
        <section className="py-24 border-t border-m2-border bg-m2-void">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="font-mono text-xs text-m2-gold uppercase tracking-widest mb-6">
              END OF PUBLIC LOG
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
              Have a similar challenge?
            </h2>
            <p className="text-m2-text-muted mb-10 font-body">
              Let&apos;s discuss the context, the decision and the work required.
            </p>
            <Link href="/contact" className="button-primary">
              INITIATE SECURE COMMS
            </Link>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
