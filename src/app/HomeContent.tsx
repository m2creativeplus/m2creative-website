"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import MainLayout from "@/components/layout/MainLayout";
import IntelligenceField from "@/components/IntelligenceField";
import FloatingLeadCard from "@/components/FloatingLeadCard";
import TrustBadges from "@/components/TrustBadges";
import Ticker from "@/components/Ticker";
import AiWorkforceSection from "@/components/AiWorkforceSection";
import DigitalEcosystem from "@/components/DigitalEcosystem";
import TeamCarousel from "@/components/TeamCarousel";

const capabilities = [
  ["Strategy & Consulting", "Help organizations define priorities, understand complex problems and develop practical strategies for action.", "/what-we-do/strategy-consulting"],
  ["Digital Transformation", "Design better digital systems, workflows and experiences that connect people, information and processes.", "/what-we-do/digital-transformation"],
  ["Technology & AI", "Use appropriate technology, data and AI to create useful systems, tools, automation and decision support.", "/what-we-do/technology-ai"],
  ["Research & Intelligence", "Turn complex information into structured research, analysis and actionable intelligence.", "/what-we-do/research-intelligence"],
  ["Creative & Brand", "Develop clear identities, communication systems and creative solutions that support organizational goals.", "/what-we-do/creative-brand"],
  ["Institutional & Governance", "Support institutions working through complex governance, policy, coordination and transformation challenges.", "/what-we-do/institutional-governance"],
];

const industries = [
  "Government & Public Sector", "Infrastructure", "Energy", "Finance",
  "Trade & Logistics", "Agriculture", "Technology", "Development & NGOs",
  "Private Sector", "Investment",
];

const approach = [
  ["01", "Understand", "Define the problem, context, stakeholders and desired outcome."],
  ["02", "Research", "Gather and structure relevant information."],
  ["03", "Verify", "Distinguish established evidence from assumptions and unknowns."],
  ["04", "Analyze", "Identify patterns, constraints, opportunities and possible pathways."],
  ["05", "Design", "Develop a practical strategy, system, product or communication solution."],
  ["06", "Act", "Translate the work into implementation and measurable next steps."],
];

const principles = [
  ["Understand the context.", "Start with the real problem rather than a predetermined solution."],
  ["Build from evidence.", "Important claims, recommendations and decisions should be grounded in reliable information."],
  ["Design for action.", "Research and strategy should ultimately help people make better decisions and move forward."],
];

const engagements = [
  { name: "Somaliland National Printing Agency", short: "SNPA" },
  { name: "House of Elders", short: "GUURTI" },
  { name: "Civil Service Commission", short: "CSC" },
  { name: "MoWRD WaterOS", short: "WATEROS" },
];

export default function HomeContent() {
  return (
    <MainLayout>
      <div className="bg-[#09090b] text-[#fafafa]">

        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#09090b]">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-0 left-1/4 -z-0 h-[500px] w-[500px] rounded-full bg-[#b78327]/10 blur-[140px] pointer-events-none" />

          <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#b78327]/30 bg-[#b78327]/10 px-3.5 py-1.5 mb-6">
                  <span className="h-2 w-2 rounded-full bg-[#b78327] animate-pulse" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#e2b65d]">
                    Sovereign Strategic & GovTech Advisory
                  </span>
                </div>

                <h1 className="max-w-2xl text-5xl font-semibold leading-[0.96] tracking-[-0.045em] text-white sm:text-6xl lg:text-[5.1rem]">
                  Strategy, technology and intelligence for organizations building what comes next.
                </h1>

                <p className="mt-8 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
                  Complex national challenges require more than isolated solutions. M2 Creative & Consulting unites strategic architecture, applied AI, and deep research to advise government ministries and enterprise institutions across Somaliland and the Horn of Africa.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link href="/what-we-do" className="inline-flex items-center gap-2 bg-[#b78327] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-[#09090b] shadow-lg shadow-[#b78327]/20 hover:bg-[#e2b65d] transition-all">
                    Explore What We Do <ArrowUpRight size={15} />
                  </Link>
                  <Link href="/contact" className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/80 hover:border-white/50 hover:text-white transition-all">
                    Discuss a Project <ArrowUpRight size={15} />
                  </Link>
                </div>

                {/* Key Institutional Telemetry Chips */}
                <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
                  <div>
                    <div className="text-2xl font-bold tracking-tight text-white">4+</div>
                    <div className="text-[11px] font-medium text-white/50 uppercase tracking-wider mt-0.5">National Mandates</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold tracking-tight text-white">6</div>
                    <div className="text-[11px] font-medium text-white/50 uppercase tracking-wider mt-0.5">Core Practices</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold tracking-tight text-white">Hargeisa</div>
                    <div className="text-[11px] font-medium text-white/50 uppercase tracking-wider mt-0.5">Advisory HQ</div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="relative min-h-[460px] lg:min-h-[680px] flex items-center justify-center lg:justify-end lg:pr-16 lg:py-16">
              <Image 
                src="/images/m2_office_professionals.jpg" 
                alt="M2 Creative & Consulting professionals" 
                fill 
                priority 
                loading="eager" 
                className="object-cover object-center opacity-65" 
                sizes="(max-width: 1024px) 100vw, 50vw" 
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/60 to-transparent lg:w-2/3 z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent z-10" />
              
              <div className="relative z-20 w-full max-w-md px-6">
                <FloatingLeadCard />
              </div>
            </div>
          </div>
        </section>

        <Ticker />

        <TrustBadges />

        {/* Engagements Bar */}
        <section aria-label="Selected engagements" className="border-b border-white/10 bg-[#050505]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/30">Selected engagements</p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 lg:gap-x-12">
              {engagements.map((e) => (
                <div key={e.short} className="flex items-center gap-3 text-white/70" title={e.name}>
                  <span className="flex h-9 min-w-9 items-center justify-center border border-white/20 px-2 text-[10px] font-bold tracking-tight">{e.short}</span>
                  <span className="max-w-[130px] text-[10px] font-bold uppercase leading-tight tracking-[0.08em]">{e.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="border-b border-white/10 bg-[#e2b65d] text-[#09090b]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:py-24">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em]">A multidisciplinary partner for complex challenges.</p>
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[0.97] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                M2 works across strategy, digital transformation, technology, research, creative development and institutional work.
              </h2>
            </div>
            <div className="flex flex-col justify-end lg:pl-10">
              <p className="max-w-md text-base leading-7 text-[#09090b]/70">
                Our approach connects insight with implementation. We begin by understanding the problem, establish the evidence, identify the opportunity and develop a practical path forward.
              </p>
              <Link href="/about" className="mt-8 inline-flex w-fit items-center gap-2 border-b border-[#09090b] pb-2 text-sm font-bold">
                About M2 <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <IntelligenceField />

        <AiWorkforceSection />

        {/* CAPABILITIES */}
        <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28 bg-[#09090b]">
          <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">What we do</p>
              <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">
                Capabilities designed around real problems.
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-white/55">
                Our capabilities combine strategic thinking, technology, research and creative execution.
              </p>
              <Link href="/what-we-do" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">
                Explore all capabilities <ChevronRight size={17} />
              </Link>
            </div>
            <div className="grid border-t border-white/10 sm:grid-cols-2">
              {capabilities.map(([title, description, href]) => (
                <Link href={href} key={title} className="group border-b border-white/10 py-6 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8 hover:bg-white/2 transition-colors">
                  <h3 className="font-semibold text-white group-hover:text-[#e2b65d] transition-colors">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/45">{description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#b78327]">
                    Explore <ArrowUpRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="border-y border-white/10 bg-[#050505]">
          <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">Industries</p>
              <h2 className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">
                Built around the organizations and sectors we serve.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/50">
                Different sectors face different constraints, opportunities and responsibilities. M2 develops sector-aware approaches that connect strategic priorities with relevant research, technology, creative capabilities and implementation.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {industries.map((industry) => (
                <Link
                  key={industry}
                  href={`/industries/${industry.toLowerCase().replace(/\s+&\s+/g, "-").replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                  className="border border-white/10 px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50 hover:border-[#b78327]/50 hover:text-white transition-colors"
                >
                  {industry}
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link href="/industries" className="inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">
                View all industries <ChevronRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* KNOWLEDGE */}
        <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24 bg-[#09090b]">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">Insights</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">
                Ideas are more useful when they lead to action.
              </h2>
              <p className="mt-6 leading-7 text-white/50">
                M2 develops research, analysis, briefings, reports and other knowledge resources designed to make complex subjects easier to understand and decisions easier to navigate.
              </p>
              <Link href="/insights" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">
                Explore insights <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="lg:col-span-2 grid gap-4 sm:grid-cols-3">
              {[
                { type: "Research", label: "Sector analysis, evidence mapping, policy research" },
                { type: "Briefings", label: "Concise decision-oriented analysis for complex issues" },
                { type: "Case Studies", label: "Evidence of M2 work, approach and outcomes" },
              ].map(({ type, label }) => (
                <div key={type} className="border border-white/10 p-6 hover:border-white/20 transition-colors">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b78327]">{type}</p>
                  <p className="mt-3 text-sm leading-6 text-white/55">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <DigitalEcosystem />

        <TeamCarousel />

        {/* OPPORTUNITIES */}
        <section className="border-y border-white/10 bg-[#050505]">
          <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">Opportunities</p>
                <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">
                  From information to opportunity.
                </h2>
                <p className="mt-6 leading-7 text-white/50">
                  Organizations do not need more information simply for the sake of information. They need to know what matters, what has been verified, what is relevant and what action may be possible.
                </p>
                <Link href="/opportunities" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">
                  Explore opportunities <ArrowUpRight size={15} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {["Grants", "Tenders", "Procurement", "Investment", "Partnerships", "Infrastructure"].map((cat) => (
                  <div key={cat} className="border border-white/10 p-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white/30">
                    {cat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="bg-[#062d3d] text-white">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[0.72fr_1.28fr] lg:px-16 lg:py-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2b65d]">Our approach</p>
              <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight tracking-[-0.035em]">
                Evidence before assertion. Action after understanding.
              </h2>
              <p className="mt-6 max-w-sm leading-7 text-[#b6c7cd]">
                A practical consulting cycle that keeps decisions connected to evidence, delivery and context.
              </p>
              <Link href="/about/approach" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">
                Read our approach <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {approach.map(([number, title, text]) => (
                <div key={number} className="border-t border-white/20 pt-5">
                  <div className="flex items-center justify-between text-xs text-[#e2b65d]">
                    <span>{number}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#b6c7cd]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY M2 */}
        <section className="mx-auto max-w-[1440px] bg-[#09090b] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">Why M2</p>
            <h2 className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">
              Depth, relevance and intelligence.
            </h2>
            <p className="mt-6 max-w-2xl leading-7 text-white/50">
              M2 does not aim to compete through volume. We focus on understanding the context, establishing the evidence and creating solutions that are relevant to the organizations and environments in which they will be used.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {principles.map(([title, body]) => (
              <div key={title} className="border border-white/10 p-8">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-white/50">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="border-t border-white/10 bg-[#101214]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <div>
              <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Have a challenge worth exploring?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-white/50">
                Tell us what you are working on, what you are trying to understand or where you want to go next.
              </p>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#b78327] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#09090b] hover:bg-[#e2b65d] transition-colors shrink-0">
              Talk to M2 <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

      </div>
    </MainLayout>
  );
}
