import { Suspense } from "react";
import { Metadata } from "next";
import PageHero, { InteriorPage } from "@/components/PageHero";
import CaseStudiesContent from "./CaseStudiesContent";

export const metadata: Metadata = {
  title: "Case Studies | M2 Creative & Consulting",
  description:
    "Evidence-based transformations delivered across public institutions, brand architecture, and digital systems.",
};

export default function CaseStudiesPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="M2 INSIGHTS // CASE STUDIES"
        title="Case Studies"
        subtitle="Evidence-based transformations delivered across Somaliland's public institutions, enterprises, and digital ecosystems."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Case Studies" },
        ]}
      />
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-6 py-20 text-xs font-mono uppercase tracking-widest text-white/40">
            Loading case studies...
          </div>
        }
      >
        <CaseStudiesContent />
      </Suspense>
    </InteriorPage>
  );
}
