import PageHero from "@/components/PageHero";
import { Lightbulb, Palette, Code, Rocket, Shield, Target } from "lucide-react";

export default function ApproachPage() {
  const steps = [
    {
      icon: Lightbulb,
      title: "1. Research & Intelligence",
      description:
        "We begin with deep research to understand your institution, audience, and strategic context. Decisions must be evidence-based.",
    },
    {
      icon: Target,
      title: "2. Strategic Planning",
      description:
        "Developing clear roadmaps, defining precise objectives, and establishing the key performance indicators for success.",
    },
    {
      icon: Palette,
      title: "3. Design & Architecture",
      description:
        "Creating visually compelling identities and robust technical architectures that align with your institutional mandate.",
    },
    {
      icon: Code,
      title: "4. Technical Development",
      description:
        "Implementing comprehensive digital solutions, platforms, and communication materials built on modern standards.",
    },
    {
      icon: Shield,
      title: "5. Testing & Verification",
      description:
        "Rigorous quality assurance, security testing, and institutional validation before any public release.",
    },
    {
      icon: Rocket,
      title: "6. Launch & Optimization",
      description:
        "Executing campaigns and platforms with precision, followed by continuous monitoring and measurable optimization.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="Our Approach"
        subtitle="A systematic, evidence-based methodology for delivering institutional transformation."
        breadcrumbs={[{ label: "About M2", href: "/about/m2" }, { label: "Our Approach" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">The M2 Methodology</h2>
          <p className="text-xl text-neutral-600 leading-relaxed">
            We don't believe in guessing. We don't believe in generic templates. 
            We believe in a rigorous, phased approach that moves organizations from 
            complex challenges to verified solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="group relative bg-neutral-50 rounded-xl p-8 hover:bg-neutral-900 transition-colors duration-300 border border-neutral-100"
            >
              <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center mb-8 group-hover:bg-neutral-800 transition-colors shadow-sm">
                <step.icon className="w-7 h-7 text-[#b78327]" />
              </div>
              <h3 className="text-xl font-bold text-neutral-900 mb-4 group-hover:text-white transition-colors">
                {step.title}
              </h3>
              <p className="text-neutral-600 group-hover:text-neutral-300 leading-relaxed transition-colors">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
