"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Database, Users, Cpu } from "lucide-react";

export function M2SovereignScroll() {
  return (
    <div className="flex flex-col overflow-hidden pb-20 pt-10 bg-[#09090b]">
      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 mb-6">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2b65d]">
                M2 Sovereign Architecture
              </span>
            </div>
            <h2 className="text-3xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl leading-tight">
              Sovereign Command Center &bull;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#f7d984] to-[#B38E22]">
                Apple HIG Architecture
              </span>
            </h2>
            <p className="mt-4 text-sm md:text-lg text-white/60 max-w-2xl">
              Unifying 60,251 institutional entities, 20,000 FTS5 memory documents, and autonomous execution governance into one observable macOS command system.
            </p>
          </div>
        }
      >
        {/* Apple HIG Sovereign Window Mockup Inside 3D Container */}
        <div className="h-full w-full bg-[#121316] rounded-xl flex flex-col border border-white/10 shadow-inner overflow-hidden select-none">
          {/* Top macOS Menubar */}
          <div className="h-8 bg-[#18191e] border-b border-white/10 px-4 flex items-center justify-between text-xs text-white/70">
            <div className="flex items-center gap-3 font-semibold text-white">
              <span></span>
              <span className="tracking-wider">M2 SOVEREIGN OS</span>
              <span className="text-white/40 font-normal">|</span>
              <span className="text-[#D4AF37] font-medium text-[11px]">⚡ Execution Governor v2.0</span>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                ● 60,251 Profiles
              </span>
              <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
                3,985 Engageable
              </span>
              <span className="text-white/50">10:52 AM</span>
            </div>
          </div>

          {/* Window Chrome Header */}
          <div className="h-12 bg-[#1c1d24] border-b border-white/10 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <span className="ml-4 text-xs font-semibold text-white/90">
                Workforce Intelligence & Contact Observatory
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded border border-[#D4AF37]/20">
                SQLite WAL 250.7 MB
              </span>
            </div>
          </div>

          {/* Main Dashboard Grid Preview */}
          <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-4 gap-4 bg-gradient-to-br from-[#121316] to-[#0c0d10] overflow-hidden">
            {/* KPI Card 1 */}
            <div className="bg-[#1a1b22] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white/50">Verified Profiles</span>
                <Users className="h-4 w-4 text-[#D4AF37]" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-extrabold text-white">60,251</div>
                <div className="text-[11px] text-emerald-400 mt-1">15 Canonical Ministries</div>
              </div>
            </div>

            {/* KPI Card 2 */}
            <div className="bg-[#1a1b22] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white/50">Direct Channels</span>
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-extrabold text-emerald-400">3,985</div>
                <div className="text-[11px] text-white/60 mt-1">1,191 Emails &bull; 3,013 Phones</div>
              </div>
            </div>

            {/* KPI Card 3 */}
            <div className="bg-[#1a1b22] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white/50">FTS5 Memory</span>
                <Database className="h-4 w-4 text-blue-400" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-extrabold text-blue-400">20,000</div>
                <div className="text-[11px] text-white/60 mt-1">Sub-millisecond Queries</div>
              </div>
            </div>

            {/* KPI Card 4 */}
            <div className="bg-[#1a1b22] border border-white/10 rounded-xl p-4 flex flex-col justify-between shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-white/50">AI Governor</span>
                <Cpu className="h-4 w-4 text-purple-400" />
              </div>
              <div className="mt-3">
                <div className="text-3xl font-extrabold text-purple-400">0 Tokens</div>
                <div className="text-[11px] text-white/60 mt-1">3.3s Autonomous Cycle</div>
              </div>
            </div>

            {/* Bottom Large Split Panel */}
            <div className="md:col-span-4 bg-[#181920] border border-white/10 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 mt-2">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-[#D4AF37] to-[#B38E22] flex items-center justify-center text-xl font-bold text-black shadow-md">
                  M2
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Universal Sovereign Contact Intelligence</h4>
                  <p className="text-xs text-white/60">Exportable Apple Contacts (.vcf), Campaign Studio with RFC 5322 deliverability, and Kaltirsi 365 calendar.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-white/80">
                  WCAG 2.2 AA Verified
                </span>
                <Link
                  href="/what-we-do"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D4AF37] text-black text-xs font-bold hover:bg-[#e2b65d] transition-all"
                >
                  Explore Practice <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </div>
  );
}

export default M2SovereignScroll;
