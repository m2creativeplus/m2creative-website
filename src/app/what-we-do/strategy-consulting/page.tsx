import PageHero, { InteriorPage } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Strategy & Consulting | M2 Creative & Consulting",
  description: "M2 helps structure complex problems, identify priorities, evaluate options and develop practical strategic pathways.",
};

const services = [
  "Strategic assessment", "Problem definition", "Strategic planning",
  "Opportunity analysis", "Organizational priorities", "Decision support",
  "Transformation planning", "Strategic research",
];

const deliverables = [
  "Strategic assessments", "Strategy documents", "Roadmaps",
  "Decision frameworks", "Research briefs", "Opportunity assessments",
  "Implementation plans", "Executive briefings",
];

export default function StrategyConsultingPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Strategy & Consulting"
        title="Turn complexity into direction."
        body="Organizations often have more information than they have clarity. M2 helps structure complex problems, identify priorities, evaluate options and develop practical strategic pathways."
        cta={{ label: "Discuss a strategic challenge", href: "/contact" }}
      />
      <div className="max-w-[1440px] mx-auto px-6 py-20 sm:px-10 lg:px-16 lg:py-28 grid gap-16 lg:grid-cols-3">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">What we help with</h2>
          <ul className="space-y-3">
            {services.map((s) => (
              <li key={s} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b78327]" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">Our approach</h2>
          <div className="space-y-4">
            {["Understand", "Analyze", "Prioritize", "Design", "Act"].map((step, i) => (
              <div key={step} className="flex items-center gap-4">
                <span className="text-xs font-bold text-[#b78327]">0{i + 1}</span>
                <span className="text-sm font-semibold text-white">{step}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-white/50">
            We begin by understanding the context and desired outcome. We then structure the available evidence, identify the central challenges and opportunities, evaluate possible approaches and translate findings into practical recommendations.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-white mb-6">Deliverables</h2>
          <p className="text-sm text-white/50 mb-4">Depending on the engagement, outputs may include:</p>
          <ul className="space-y-3">
            {deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-sm text-white/60">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b78327]" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </InteriorPage>
  );
}
