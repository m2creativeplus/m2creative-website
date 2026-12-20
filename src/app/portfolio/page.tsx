import { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import PortfolioContent from "./PortfolioContent";

export const metadata: Metadata = {
  title: "Portfolio | M2 Creative & Consulting",
  description:
    "Explore selected M2 engagements across institutional change, research, visual identity and digital delivery.",
};

export default function PortfolioPage() {
  return (
    <MainLayout>
      <main>
        <section className="py-20 px-8 border-b border-m2-border max-w-7xl mx-auto">
          <div className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4 mb-6">
            <span className="w-2 h-2 bg-m2-gold rounded-full animate-pulse" />
            SELECTED WORK // M2 DOSSIER
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
            Work that helps institutions move forward
          </h1>
          <p className="text-m2-text-muted text-lg max-w-2xl font-body">
            Selected engagements across public institutions, businesses and development work in Somaliland.
          </p>
        </section>

        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-8 py-16 text-xs font-mono uppercase tracking-widest text-white/40">
              Loading portfolio dossiers...
            </div>
          }
        >
          <PortfolioContent />
        </Suspense>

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
