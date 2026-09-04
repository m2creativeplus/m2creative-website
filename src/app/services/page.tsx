import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | M2 Creative & Consulting",
  description: "Explore our Strategy, Research, GovTech, and Project Development services.",
};
import Link from "next/link";
import {
  Building2,
  Code2,
  Landmark,
  Palette,
  Sparkles,
  Rocket,
  MessageSquare,
  Zap,
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 size={32} />,
  Code2: <Code2 size={32} />,
  Landmark: <Landmark size={32} />,
  Palette: <Palette size={32} />,
  Sparkles: <Sparkles size={32} />,
  Zap: <Zap size={32} />,
  MessageSquare: <MessageSquare size={32} />,
};

const processSteps = [
  {
    icon: <MessageSquare size={24} />,
    title: "Listen",
    description: "A focused discovery session to understand your context, priorities and constraints.",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Define",
    description: "Turn the challenge into a clear brief, decision path and practical scope.",
  },
  {
    icon: <Code2 size={24} />,
    title: "Deliver",
    description: "Develop the strategy, communication or digital product with the right people involved.",
  },
  {
    icon: <Rocket size={24} />,
    title: "Transfer",
    description: "Document the work, support adoption and leave your team with a system they can use.",
  },
];

export default function ServicesPage() {
  return (
    <MainLayout>
      <main>
        {/* Header Section */}
        <section className="py-20 px-8 border-b border-m2-border max-w-7xl mx-auto">
          <div className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4 mb-6">
            <span className="w-2 h-2 bg-m2-green rounded-full animate-pulse"></span>
            STRATEGY, RESEARCH & DELIVERY
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
            Practical support for important work
          </h1>
          <p className="text-m2-text-muted text-lg max-w-2xl font-body">
            We help institutions, businesses and development partners understand
            complex problems, make good decisions and deliver useful change.
          </p>
        </section>

        {/* Services Grid */}
        <section className="py-16 px-8 max-w-7xl mx-auto">
          <div className="space-y-12">
            {services.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="panel-solid border border-m2-border flex flex-col lg:flex-row relative group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-m2-gold transition-colors" />
                
                {/* Left Telemetry */}
                <div className="lg:w-[280px] shrink-0 border-b lg:border-b-0 lg:border-r border-m2-border p-8 bg-m2-void">
                  <div className="text-m2-gold mb-6 border border-m2-border inline-flex p-3">
                    {iconMap[service.icon]}
                  </div>
                  <p className="font-mono text-[10px] text-m2-gold uppercase tracking-widest mb-2">
                    {"// ENGAGEMENT TYPE"}
                  </p>
                  <p className="font-mono text-xs text-m2-text-muted">
                    {service.price}
                  </p>
                  <p className="font-mono text-[10px] text-white uppercase tracking-widest mt-6 border-b border-m2-border pb-2 inline-block">
                    FOCUS AREA
                  </p>
                  <p className="font-mono text-xs text-m2-text-muted mt-2">
                    {service.flagship}
                  </p>
                </div>

                {/* Right Architecture Column */}
                <div className="flex-1 p-8 lg:p-12">
                  <h2 className="font-heading text-2xl font-bold text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-m2-text-muted leading-relaxed font-body mb-8 max-w-2xl">
                    {service.description}
                  </p>
                  
                  <h3 className="font-mono text-[10px] text-white uppercase tracking-widest mb-4">
                    WHAT WE CAN HELP WITH
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <span className="font-mono text-m2-gold mt-0.5">[{'>'}]</span>
                        <p className="text-sm text-m2-text-muted font-body">{feature}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-8 border-t border-m2-border">
                    <Link href="/contact" className="font-mono text-xs text-m2-gold hover:text-white uppercase tracking-widest flex items-center gap-2">
                      INITIATE PROTOCOL <span className="text-[10px]">↗</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process Architecture */}
        <section className="py-16 px-8 max-w-7xl mx-auto border-t border-m2-border">
          <div className="mb-12">
            <h2 className="font-heading text-2xl font-bold text-white">
              From question to next step
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-m2-border">
            {processSteps.map((step, i) => (
              <div
                key={step.title}
                className={`panel-solid p-8 relative border-b sm:border-b-0 ${
                  i < processSteps.length - 1 ? "sm:border-r" : ""
                } border-m2-border`}
              >
                <div className="font-mono text-[10px] text-m2-gold uppercase tracking-widest bg-m2-void border border-m2-border px-2 py-1 inline-block mb-6">
                  SEQ_{i + 1}
                </div>
                <div className="text-white mb-4">{step.icon}</div>
                <h3 className="font-heading text-lg font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-m2-text-muted font-body leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Global Dispatch */}
        <section className="py-24 border-t border-m2-border bg-m2-void">
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="font-mono text-xs text-m2-gold uppercase tracking-widest mb-6">
              SYSTEM REQUIREMENTS GATHERING
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
              Have a decision to make?
            </h2>
            <p className="text-m2-text-muted mb-10 font-body">
              Tell us about your challenge. We&apos;ll engineer the solution.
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
