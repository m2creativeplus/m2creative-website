import { Metadata } from "next";

export const metadata: Metadata = {
  title: "MoAD Digital Audit | M2 Creative & Consulting",
  description: "Strategic digital audit and roadmap for the Ministry of Agricultural Development.",
};
import Link from "next/link";
import { ArrowLeft, ShieldAlert, SearchX, CheckCircle2 } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";

export default function MoADAuditPage() {
  return (
    <MainLayout>
      <main className="min-h-screen bg-m2-void pt-20 pb-24">
        {/* Header Section */}
        <section className="px-8 border-b border-m2-border max-w-7xl mx-auto pb-12">
          <div className="mb-8">
            <Link href="/portfolio" className="font-mono text-[10px] text-m2-gold uppercase tracking-widest hover:text-white flex items-center gap-2">
              <ArrowLeft size={12} />
              RETURN TO DOSSIER ARCHIVE
            </Link>
          </div>
          
          <div className="font-mono text-xs text-red-500 uppercase tracking-widest flex items-center gap-4 mb-4 border border-red-500/30 bg-red-500/10 px-3 py-1.5 w-fit">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            CRITICAL SYSTEM AUDIT
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
            MoAD: Digital Presence Audit
          </h1>
          <p className="text-m2-text-muted text-lg max-w-3xl font-body">
            Comprehensive forensic analysis of the Ministry of Agricultural Development (MoAD) digital infrastructure, search visibility, and institutional web sovereignty.
          </p>
        </section>

        {/* Global Score Summary */}
        <section className="py-12 px-8 max-w-7xl mx-auto border-b border-m2-border">
          <div className="panel-solid border border-m2-border p-8 lg:p-12 relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-900/20 via-m2-void to-m2-void">
            <div className="font-mono text-[10px] text-m2-gold uppercase tracking-widest mb-8 border-b border-m2-border pb-2 inline-block">
              EXECUTIVE SUMMARY // SOVEREIGNTY INDEX
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-m2-border pb-8 md:pb-0 md:pr-8 flex flex-col justify-center">
                <p className="font-mono text-xs text-m2-text-muted uppercase tracking-widest mb-2">Overall Score</p>
                <div className="text-7xl font-heading font-bold text-red-500 flex items-baseline gap-2">
                  18<span className="text-2xl text-m2-text-muted">/100</span>
                </div>
                <p className="text-xs text-red-400 mt-2 font-mono">STATUS: HIGH VULNERABILITY</p>
              </div>

              <div className="md:col-span-3 grid grid-cols-2 gap-4">
                <div className="border border-m2-border p-4 bg-m2-void/50">
                  <p className="font-mono text-[10px] text-m2-text-muted mb-2">SEO VISIBILITY</p>
                  <p className="text-2xl font-bold text-red-500">12%</p>
                </div>
                <div className="border border-m2-border p-4 bg-m2-void/50">
                  <p className="font-mono text-[10px] text-m2-text-muted mb-2">PERFORMANCE</p>
                  <p className="text-2xl font-bold text-orange-500">34%</p>
                </div>
                <div className="border border-m2-border p-4 bg-m2-void/50">
                  <p className="font-mono text-[10px] text-m2-text-muted mb-2">SECURITY & SSL</p>
                  <p className="text-2xl font-bold text-red-500">0%</p>
                </div>
                <div className="border border-m2-border p-4 bg-m2-void/50">
                  <p className="font-mono text-[10px] text-m2-text-muted mb-2">MOBILE RESPONSIVENESS</p>
                  <p className="text-2xl font-bold text-orange-500">41%</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Audit Details */}
        <section className="py-12 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-m2-border">
            
            {/* SEO Issues */}
            <div className="panel-solid p-8 border-b lg:border-b-0 lg:border-r border-m2-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 border border-red-500/30 bg-red-500/10 text-red-500">
                  <SearchX size={24} />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Search Engine Optimization</h3>
              </div>
              <ul className="space-y-6">
                <li className="border-l border-red-500 pl-4">
                  <p className="font-mono text-xs text-red-400 mb-1">CRITICAL: No Meta Tags</p>
                  <p className="text-sm text-m2-text-muted font-body">The site lacks basic title tags and meta descriptions. Search engines display raw HTML or generic text in results.</p>
                </li>
                <li className="border-l border-orange-500 pl-4">
                  <p className="font-mono text-xs text-orange-400 mb-1">WARNING: Broken Sitemaps</p>
                  <p className="text-sm text-m2-text-muted font-body">robots.txt and sitemap.xml are returning 404 errors, preventing Google from indexing Ministry announcements.</p>
                </li>
                <li className="border-l border-red-500 pl-4">
                  <p className="font-mono text-xs text-red-400 mb-1">CRITICAL: Orphan Pages</p>
                  <p className="text-sm text-m2-text-muted font-body">Over 60% of departmental pages are orphaned (no links pointing to them), rendering them invisible to citizens and search algorithms.</p>
                </li>
              </ul>
            </div>

            {/* Infrastructure & Security */}
            <div className="panel-solid p-8 border-b lg:border-b-0 border-m2-border">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 border border-red-500/30 bg-red-500/10 text-red-500">
                  <ShieldAlert size={24} />
                </div>
                <h3 className="font-heading text-xl font-bold text-white">Security & Infrastructure</h3>
              </div>
              <ul className="space-y-6">
                <li className="border-l border-red-500 pl-4">
                  <p className="font-mono text-xs text-red-400 mb-1">CRITICAL: SSL Configuration</p>
                  <p className="text-sm text-m2-text-muted font-body">The SSL certificate is improperly configured or expired. Browsers warn citizens that the connection is "Not Secure".</p>
                </li>
                <li className="border-l border-red-500 pl-4">
                  <p className="font-mono text-xs text-red-400 mb-1">CRITICAL: Outdated CMS Core</p>
                  <p className="text-sm text-m2-text-muted font-body">The underlying WordPress instance is running a deprecated version with known CVE vulnerabilities.</p>
                </li>
                <li className="border-l border-orange-500 pl-4">
                  <p className="font-mono text-xs text-orange-400 mb-1">WARNING: Server Response Times</p>
                  <p className="text-sm text-m2-text-muted font-body">Time to First Byte (TTFB) exceeds 2.5 seconds, failing all modern Core Web Vitals standards.</p>
                </li>
              </ul>
            </div>
            
          </div>
        </section>

        {/* Action Plan */}
        <section className="py-12 px-8 max-w-7xl mx-auto">
          <div className="panel-solid border border-m2-border p-8 lg:p-12">
            <h3 className="font-heading text-2xl font-bold text-white mb-8">The M2 Resolution Protocol</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="border border-m2-border p-6 bg-m2-void/50">
                <CheckCircle2 className="text-m2-gold mb-4" size={24} />
                <h4 className="font-heading text-lg font-bold text-white mb-2">1. Sovereign Architecture</h4>
                <p className="text-xs text-m2-text-muted font-body leading-relaxed">Migrate from legacy CMS to a statically generated, ultra-fast Next.js architecture deployed on global edge networks.</p>
              </div>
              <div className="border border-m2-border p-6 bg-m2-void/50">
                <CheckCircle2 className="text-m2-gold mb-4" size={24} />
                <h4 className="font-heading text-lg font-bold text-white mb-2">2. Search Dominance</h4>
                <p className="text-xs text-m2-text-muted font-body leading-relaxed">Implement a full programmatic SEO pipeline, structured data (JSON-LD), and proper canonical tagging for all agricultural data.</p>
              </div>
              <div className="border border-m2-border p-6 bg-m2-void/50">
                <CheckCircle2 className="text-m2-gold mb-4" size={24} />
                <h4 className="font-heading text-lg font-bold text-white mb-2">3. Gov-Grade Security</h4>
                <p className="text-xs text-m2-text-muted font-body leading-relaxed">Deploy enterprise WAF, strict HTTPS enforcement, and zero-trust architecture to protect institutional data.</p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-m2-border text-center">
              <Link href="/contact" className="button-primary inline-block">
                DEPLOY INFRASTRUCTURE UPGRADE
              </Link>
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
