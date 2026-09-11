import PageHero, { InteriorPage } from "@/components/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Transformation | M2 Creative & Consulting",
  description: "M2 helps organizations design better digital systems, workflows and experiences that connect people, information and processes.",
};

const capabilities = [
  "Digital strategy", "Workflow design", "Service digitization",
  "Information architecture", "Digital product planning", "Process improvement",
  "UX/UI strategy", "Digital operating models",
];

const steps = [
  ["Map", "Understand the current state of systems, processes and workflows."],
  ["Simplify", "Identify friction, duplication and unnecessary complexity."],
  ["Design", "Develop improved systems, flows and digital experiences."],
  ["Build", "Implement and test the new approach."],
  ["Improve", "Measure, learn and iterate toward better outcomes."],
];

export default function DigitalTransformationPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Digital Transformation"
        title="Better systems. Better workflows. Better experiences."
        body="Digital transformation is not simply about introducing new technology. It is about improving how organizations work, exchange information, make decisions and serve the people who depend on them."
        cta={{ label: "Explore a digital transformation challenge", href: "/contact" }}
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
          <h2 className="text-2xl font-semibold text-white mb-6">Our approach</h2>
          <div className="space-y-6">
            {steps.map(([title, body], i) => (
              <div key={title} className="border-l-2 border-[#b78327]/30 pl-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b78327] mb-1">0{i + 1} — {title}</p>
                <p className="text-sm leading-6 text-white/50">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </InteriorPage>
  );
}
