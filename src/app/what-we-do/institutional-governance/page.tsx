import PageHero, { InteriorPage } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Institutional & Governance | M2 Creative & Consulting",
};

const areas = [
  "Institutional strategy", "Governance systems", "Organizational design",
  "Policy research", "Stakeholder coordination", "Strategic planning",
  "Institutional communication", "Digital governance", "Knowledge systems",
];

export default function InstitutionalGovernancePage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Institutional & Governance"
        title="Stronger institutions begin with clearer systems."
        body="Institutions operate through people, processes, information, mandates and relationships. M2 supports work involving institutional development, governance, coordination, policy, strategic planning and organizational transformation."
        cta={{ label: "Discuss an institutional challenge", href: "/contact" }}
      />
      <div className="max-w-[1440px] mx-auto px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <h2 className="text-2xl font-semibold text-white mb-8">Areas we work in</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <div key={area} className="border border-white/10 px-6 py-5 text-sm font-semibold text-white/60">
              {area}
            </div>
          ))}
        </div>
      </div>
    </InteriorPage>
  );
}
