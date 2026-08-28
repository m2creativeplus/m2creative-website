"use client";

import Image from "next/image";
import {
  Building2,
  Shield,
  Palette,
  Zap,
  GraduationCap,
} from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { founder, siteConfig } from "@/lib/data";

const pillarIcons: Record<string, React.ReactNode> = {
  Building2: <Building2 size={24} />,
  Shield: <Shield size={24} />,
  Palette: <Palette size={24} />,
  Zap: <Zap size={24} />,
  GraduationCap: <GraduationCap size={24} />,
};

export default function AboutPage() {
  return (
    <MainLayout>
      <main>
        {/* Agency Header Section */}
        <section className="py-20 px-8 border-b border-m2-border max-w-7xl mx-auto">
          <div className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4 mb-6">
            <span className="w-2 h-2 bg-m2-green rounded-full animate-pulse"></span>
            CORPORATE INTELLIGENCE // DIGITAL AGENCY
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
            M2 Creative & Consulting
          </h1>
          <p className="text-m2-text-muted text-lg max-w-2xl font-body">
            {siteConfig.name} is an institutional-grade digital agency based
            in Hargeisa, Republic of Somaliland. We design and build the
            visual systems, digital platforms, and strategic communications
            that sovereign institutions need to operate at an international
            standard.
          </p>
        </section>

        {/* Agency Story Section */}
        <section className="py-16 px-8 max-w-7xl mx-auto border-b border-m2-border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-m2-border">
            <div className="p-10 panel-solid border-b lg:border-b-0 lg:border-r border-m2-border relative">
              <h3 className="font-mono text-m2-gold text-sm mb-4 border-b border-m2-border pb-2 inline-block">
                01 // OPERATIONAL DOCTRINE
              </h3>
              <h2 className="text-2xl font-bold text-white mb-6 font-heading">
                Building Somaliland&apos;s Digital Future
              </h2>
              <div className="space-y-4 text-m2-text-muted leading-relaxed font-body text-sm">
                <p>
                  M2 Creative & Consulting operates with a singular
                  conviction: that technology should serve sovereignty. In a
                  world where nations outsource their most critical digital
                  infrastructure, we execute locally.
                </p>
                <p>
                  As an executing agency, we partner with government entities, international organizations, and private enterprises to deploy automated intelligence platforms and high-density SaaS products.
                </p>
                <p className="border-l-2 border-m2-gold pl-4 text-white italic">
                  We don&apos;t just provide services. We build sovereign systems that last generations.
                </p>
              </div>
            </div>

            <div className="p-10 panel-solid grid grid-cols-2 gap-8 items-center bg-m2-void">
              {[
                { value: "ISO", label: "Standard Aligned" },
                { value: "10x", label: "Productivity Multiplier" },
                { value: "SaaS", label: "Infrastructure Deployed" },
                { value: "5+", label: "Gov Nodes" },
              ].map((item, index) => (
                <div key={item.label} className={`text-center ${index < 2 ? 'border-b border-m2-border pb-8' : 'pt-2'}`}>
                  <p className="font-mono text-3xl font-bold text-m2-gold mb-1">{item.value}</p>
                  <p className="font-mono text-[9px] text-m2-text-muted uppercase tracking-widest">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Data Object (Explicitly Separated Entity) */}
        <section className="py-24 px-8 max-w-7xl mx-auto border-b border-m2-border bg-[#050505]">
          <div className="mb-12">
            <div className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4 mb-2">
              <span className="w-2 h-2 bg-m2-gold rounded-full"></span>
              INDEPENDENT STRATEGIC CONSULTANT
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              The Sovereign Architect
            </h2>
            <p className="text-m2-text-muted text-sm mt-4 max-w-2xl">
              While M2 Creative & Consulting serves as the executing agency, strategic advisory and governance architecture are spearheaded by its founder operating as an independent consultant.
            </p>
          </div>

          <div className="panel-solid border border-m2-border p-0 flex flex-col md:flex-row relative bg-[#0a0a0a]">
            <div className="md:w-1/3 shrink-0 border-b md:border-b-0 md:border-r border-m2-border relative h-64 md:h-auto overflow-hidden">
              <div className="absolute inset-0 bg-m2-void/50 z-10" />
              <div className="absolute inset-0 border-[4px] border-m2-gold/20 z-20 m-4 mix-blend-overlay pointer-events-none" />
              <Image
                src="/images/founder-portrait.png"
                alt="Eng. Mahmoud Mohamed Awaleh"
                fill
                className="object-cover object-top opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute bottom-4 left-4 z-30">
                <div className="font-mono text-[9px] text-m2-gold uppercase tracking-widest bg-black/80 px-2 py-1 inline-block mb-1">
                  ID: MAHMOUD_AWALEH
                </div>
              </div>
            </div>
            <div className="flex-1 p-10 lg:p-12">
              <div className="mb-8">
                <p className="font-mono text-[10px] text-m2-gold uppercase tracking-widest mb-2">
                  // LEAD ARCHITECT DATA
                </p>
                <h2 className="font-heading text-3xl font-bold text-white mb-1">
                  {founder.name}
                </h2>
                <p className="font-mono text-xs text-m2-text-muted mb-4 border-l border-m2-border pl-3">
                  {founder.title} · {founder.nameSomali}
                </p>
                <p className="text-sm text-m2-text-muted leading-relaxed font-body">
                  {founder.bio}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[10px] text-white uppercase tracking-widest mb-4 border-b border-m2-border pb-2 inline-block">
                  VERIFIED ATTAINMENTS
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {founder.achievements.map((achievement) => (
                    <div key={achievement} className="flex items-start gap-2">
                      <span className="font-mono text-m2-gold mt-0.5">[{'>'}]</span>
                      <p className="text-sm text-m2-text-muted font-body">{achievement}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MainLayout>
  );
}
