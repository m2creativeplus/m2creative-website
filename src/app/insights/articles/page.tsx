import { Suspense } from "react";
import { Metadata } from "next";
import PageHero, { InteriorPage } from "@/components/PageHero";
import ArticlesContent from "./ArticlesContent";

export const metadata: Metadata = {
  title: "Articles & Briefings | M2 Creative & Consulting",
  description:
    "Perspectives on institutional governance, digital transformation, sovereign systems, and enterprise strategy.",
};

export default function ArticlesPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="M2 INSIGHTS // ARTICLES"
        title="Articles & Perspectives"
        subtitle="Research briefings and field notes on strategy, digital sovereignty, design systems, and institutional governance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Articles" },
        ]}
      />
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-6 py-20 text-xs font-mono uppercase tracking-widest text-white/40">
            Loading articles...
          </div>
        }
      >
        <ArticlesContent />
      </Suspense>
    </InteriorPage>
  );
}
