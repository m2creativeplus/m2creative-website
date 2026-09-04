"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, Globe2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import MainLayout from "@/components/layout/MainLayout";
import IntelligenceField from "@/components/IntelligenceField";

const services = [
  ["Strategy & Advisory", "Strategic planning, institutional development and decision support."],
  ["Research & Intelligence", "Evidence generation, sector intelligence and policy analysis."],
  ["Government Advisory", "Governance diagnostics, reform support and public-sector transformation."],
  ["Project Development", "Feasibility, project structuring and implementation planning."],
  ["Investment Readiness", "Opportunity development, investor materials and project preparation."],
  ["Infrastructure Advisory", "Practical advisory for infrastructure, logistics and delivery systems."],
  ["Digital Transformation", "Data systems, AI, workflow transformation and digital platforms."],
  ["AI Solutions", "Responsible AI adoption, automation and knowledge systems."],
  ["Business Advisory", "Commercial strategy, operating models and growth decisions."],
  ["Strategic Communications", "Institutional narratives, stakeholder communications and brand systems."],
];

const proofPoints = [
  ["01", "Research", "Gather the evidence, context and signals that should shape the decision."],
  ["02", "Diagnose", "Clarify the challenge, stakeholders, constraints and opportunity."],
  ["03", "Design", "Shape the strategy, project, system or opportunity."],
  ["04", "Validate", "Test assumptions with people, data and delivery realities."],
  ["05", "Structure", "Turn direction into an investable, governable plan."],
  ["06", "Implement", "Connect the plan to workflows, measures and action."],
];

const clientLogos = [
  { name: "Somaliland National Printing Agency", short: "SNPA" },
  { name: "House of Elders", short: "GUURTI" },
  { name: "Civil Service Commission", short: "CSC" },
  { name: "MoWRD WaterOS", short: "WATEROS" },
];

const insights = [
  { title: "Institutional systems that turn policy into practice", category: "Governance", image: "/images/epd-architecture.png" },
  { title: "Designing digital infrastructure for public value", category: "Digital transformation", image: "/images/smart-school-dashboard.png" },
  { title: "From evidence to investment-ready opportunity", category: "Project development", image: "/images/hero-bg.png" },
];

const projects = [
  { title: "SNPA Transformation", client: "Somaliland National Printing Agency", image: "/images/election-infographic.png", label: "Institutional modernization" },
  { title: "Guurti Digital Portal", client: "House of Elders", image: "/images/epd-architecture.png", label: "Digital sovereignty" },
  { title: "CSC Digital Reform", client: "Civil Service Commission", image: "/images/founder-portrait.png", label: "Public-sector reform" },
  { title: "Xaaji Muuse Construction", client: "Xaaji Muuse Construction Company", image: "/images/vpn-mockup.png", label: "Infrastructure & innovation" },
];

const products = [
  { title: "M2 Creative OS", image: "/images/hero-bg.png", status: "Blueprint complete" },
  { title: "MASS VWMS", image: "/images/smart-school-dashboard.png", status: "Live platform" },
  { title: "Kaltirsi Calendar", image: "/images/m2-logo-gold.png", status: "Design complete" },
  { title: "M2 Moving Ads", image: "/images/vpn-dashboard.png", status: "PRD complete" },
  { title: "Sovereign VPN", image: "/images/vpn-mockup.png", status: "In planning" },
  { title: "Gov Digital Profiles", image: "/images/election-infographic.png", status: "In planning" },
];

export default function HomeContent() {
  return (
    <MainLayout>
      <div className="bg-[#09090b] text-[#fafafa]">
        <section className="relative overflow-hidden border-b border-white/10 bg-[#09090b]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
                <p className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b78327]">
                  <span className="h-2 w-2 rounded-full bg-[#b78327]" /> M2 Creative & Consulting
                </p>
                <h1 className="max-w-xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-6xl lg:text-[5.25rem]">
                  Strategy.
                  <br />Research.
                  <br />Project Development.
                  <br /><span className="text-[#b78327]">Innovation.</span>
                </h1>
                <p className="mt-8 max-w-lg text-base leading-7 text-[#53646d] sm:text-lg">
                  We help governments, businesses, development partners and investors make better decisions, build useful systems and move important work forward.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href="/services" className="button-primary inline-flex items-center gap-3 px-5 py-3 text-sm">
                    Explore our services <ArrowUpRight size={16} />
                  </Link>
                  <Link href="/portfolio" className="button-outline inline-flex items-center gap-3 px-5 py-3 text-sm">
                    View our work <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            </div>
            <div className="relative min-h-[440px] lg:min-h-[650px]">
              <Image src="/images/smart-school-dashboard.png" alt="M2 Creative digital platform interface" fill priority loading="eager" className="object-cover object-left" sizes="(max-width: 1024px) 100vw, 55vw" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-transparent to-transparent lg:w-1/3" />
              <div className="absolute bottom-6 left-6 max-w-xs bg-[#062d3d] p-6 text-white shadow-xl sm:bottom-10 sm:left-10">
                <p className="mb-3 text-xs uppercase tracking-[0.22em] text-[#e2b65d]">Our proposition</p>
                <p className="text-xl leading-7">From idea to <span className="text-[#e2b65d]">evidence.</span><br />From evidence to <span className="text-[#e2b65d]">action.</span></p>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Selected engagements" className="border-b border-white/10 bg-[#050505]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">Selected engagements</p>
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4 lg:gap-x-12">
              {clientLogos.map((client) => (
                <div key={client.short} className="flex items-center gap-3 text-white/80" title={client.name}>
                  <span className="flex h-9 min-w-9 items-center justify-center border border-white/20 px-2 text-[10px] font-bold tracking-tight">{client.short}</span>
                  <span className="max-w-[130px] text-[10px] font-bold uppercase leading-tight tracking-[0.08em]">{client.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 bg-[#e2b65d] text-[#09090b]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:py-24">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em]">Built for the work ahead</p>
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                The region is moving. Institutions need systems that can move with it.
              </h2>
            </div>
            <div className="flex flex-col justify-end lg:pl-10">
              <p className="max-w-md text-base leading-7 text-[#09090b]/70">
                M2 helps leaders make the next decision with more clarity, build the next capability with more confidence, and deliver outcomes that last.
              </p>
              <Link href="/about/our-approach" className="mt-8 inline-flex w-fit items-center gap-2 border-b border-[#09090b] pb-2 text-sm font-bold">
                How we work <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <IntelligenceField />

        <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-28 bg-[#09090b]">
          <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">What we do</p>
              <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">A strategic partner for complex decisions.</h2>
              <p className="mt-6 max-w-sm leading-7 text-white/60">M2 is a Somaliland-based consulting firm combining strategy, research, project development, digital delivery and communication.</p>
              <Link href="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">View all services <ChevronRight size={17} /></Link>
            </div>
            <div className="grid border-t border-white/15 sm:grid-cols-2">
              {services.map(([title, description], index) => (
                <div key={title} className="border-b border-white/15 py-6 sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
                  <div className="flex items-start gap-4">
                    <span className="text-xs font-semibold text-[#b78327]">0{index + 1}</span>
                    <div>
                      <h3 className="font-semibold text-white">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/55">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#050505]">
          <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">Selected projects</p>
                <h2 className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">Work that makes capability visible.</h2>
              </div>
              <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">View complete dossier <ArrowUpRight size={16} /></Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {projects.map((project) => (
                <Link href="/portfolio" key={project.title} className="group border border-white/15 bg-[#0f1113]">
                  <div className="relative h-56 overflow-hidden">
                    <Image src={project.image} alt={`${project.title} project visual`} fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b78327]">{project.label}</p>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-white">{project.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-white/55">{project.client}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">M2 digital ecosystem</p>
            <h2 className="mt-3 max-w-xl text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">Products and platforms built for durable value.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link href="/products" key={product.title} className="group flex min-h-32 items-center gap-5 border border-white/15 bg-[#0f1113] p-4 transition hover:border-[#b78327]">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-[#082c3b]">
                  <Image src={product.image} alt="" fill className="object-cover opacity-80 transition duration-500 group-hover:scale-110" sizes="96px" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b78327]">{product.status}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{product.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white/55">Explore <ChevronRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="bg-[#062d3d] text-white">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-20 sm:px-10 lg:grid-cols-[0.72fr_1.28fr] lg:px-16 lg:py-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2b65d]">Our approach</p>
              <h2 className="mt-4 max-w-sm text-4xl font-semibold leading-tight tracking-[-0.035em]">Start with the facts. Build from there.</h2>
              <p className="mt-6 max-w-sm leading-7 text-[#b6c7cd]">A practical consulting cycle that keeps decisions connected to evidence, delivery and local knowledge.</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {proofPoints.map(([number, title, text]) => (
                <div key={number} className="border-t border-white/20 pt-5">
                  <div className="flex items-center justify-between text-xs text-[#e2b65d]"><span>{number}</span><Check size={15} /></div>
                  <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#b6c7cd]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] bg-[#09090b] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]">Insights & research</p>
              <h2 className="mt-3 max-w-lg text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">Evidence that informs better decisions.</h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d] hover:text-white">Explore our work <ArrowUpRight size={16} /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {insights.map((insight) => (
              <Link href="/portfolio" key={insight.title} className="group overflow-hidden border border-white/15 bg-[#0f1113]">
                <div className="relative h-48 overflow-hidden">
                  <Image src={insight.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#b78327]">{insight.category}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-white">{insight.title}</h3>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#e2b65d]">Read more <ArrowUpRight size={15} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#101214]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-16 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#b78327]"><Globe2 size={15} /> Somaliland-rooted. Internationally informed.</p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Let&apos;s work on what matters next.</h2>
            </div>
            <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-[#082c3b] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#b78327]">Start a conversation <Sparkles size={16} /></Link>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
