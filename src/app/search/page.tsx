import { Suspense } from "react";
import { Metadata } from "next";
import PageHero, { InteriorPage } from "@/components/PageHero";
import SearchContent from "./SearchContent";

export const metadata: Metadata = {
  title: "Search Directory | M2 Creative & Consulting",
  description:
    "Search across M2 Creative & Consulting services, sovereign systems, institutional case studies, briefings, and public routes.",
};

export default function SearchPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="M2 DISCOVERY // DIRECTORY SEARCH"
        title="Search M2 Intelligence"
        subtitle="Filter across advisory practices, digital products, institutional dossiers, articles, and public documentation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Search" },
        ]}
        size="sm"
      />
      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-6 py-20 text-xs font-mono uppercase tracking-widest text-white/40">
            Initializing search index...
          </div>
        }
      >
        <SearchContent />
      </Suspense>
    </InteriorPage>
  );
}
