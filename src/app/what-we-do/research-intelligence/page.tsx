import PageHero, { InteriorPage } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research & Intelligence | M2 Creative & Consulting",
  description: "M2 develops structured research and intelligence around defined questions and real-world needs.",
};

const capabilities = [
  "Desk research", "Institutional research", "Market research",
  "Policy research", "Sector analysis", "Opportunity research",
  "Data analysis", "Comparative research", "Intelligence briefs", "Evidence mapping",
];

const evidenceFields = [
  "Source", "Source type", "Publication date",
  "Verification date", "Evidence level", "Reviewer", "Relevant context",
];

export default function ResearchIntelligencePage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Research & Intelligence"
        title="Make complex information useful."
        body="Research becomes valuable when it helps people understand a problem, assess an opportunity or make a better decision. M2 develops structured research and intelligence around defined questions and real-world needs."
        cta={{ label: "Commission research", href: "/contact" }}
      />
      <div className="max-w-[1440px] mx-auto px-6 py-20 sm:px-10 lg:px-16 lg:py-28 grid gap-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">Capabilities</h2>
          <ul className="space-y-3">
            {capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b78327]" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-white mb-4">Our evidence approach</h2>
          <p className="text-sm leading-6 text-white/50 mb-6">
            Important information should be traceable. M2's developing evidence framework records:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {evidenceFields.map((f) => (
              <div key={f} className="border border-white/10 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </InteriorPage>
  );
}
