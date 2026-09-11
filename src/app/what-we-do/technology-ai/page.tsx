import PageHero, { InteriorPage } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology & AI | M2 Creative & Consulting",
  description: "M2 approaches technology and AI as tools for achieving useful outcomes — improving research, operations, decision-making and access to information.",
};

const capabilities = [
  "AI strategy", "AI-assisted workflows", "Knowledge systems",
  "Data architecture", "Automation", "Digital platforms",
  "Dashboards", "Search and discovery", "Decision-support systems", "Prototype development",
];

export default function TechnologyAIPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Technology & AI"
        title="Technology that solves a real problem."
        body="M2 approaches technology and AI as tools for achieving useful outcomes — not as technology for its own sake. We explore how software, data, automation and AI can improve research, operations, decision-making, communication and access to information."
        cta={{ label: "Talk to us about technology or AI", href: "/contact" }}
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
        <div className="border border-white/10 p-8">
          <h2 className="text-2xl font-semibold text-white mb-4">AI should be grounded in knowledge.</h2>
          <p className="text-sm leading-7 text-white/55 mb-4">
            Useful AI depends on useful information. M2's developing intelligence architecture connects AI with structured content, research, evidence, opportunities and approved knowledge.
          </p>
          <p className="text-sm font-semibold text-[#b78327]">
            No evidence → no factual claim.
          </p>
        </div>
      </div>
    </InteriorPage>
  );
}
