"use client";

import React, { useState } from "react";
import { Terminal, Cpu, ShieldCheck, CheckCircle2 } from "lucide-react";

const agents = [
  { id: "AG-01", name: "Executive Strategic Director", status: "Active", role: "Workforce Orchestration & Mandate Governance" },
  { id: "AG-02", name: "Market & Tender Intelligence Analyst", status: "Active", role: "Horn of Africa Economic & Opportunity Signals" },
  { id: "AG-03", name: "GovTech Systems Architect", status: "Active", role: "Public Sector Digitization & Digital Registry" },
  { id: "AG-04", name: "Institutional Policy & Legal Auditor", status: "Active", role: "Sovereign Framework & Regulatory Compliance" },
  { id: "AG-05", name: "Sovereign Knowledge & FTS5 Engineer", status: "Active", role: "Institutional Memory & 35,000+ Document Index" },
  { id: "AG-06", name: "M2 Execution Governor", status: "Active", role: "Truth Verification, Anti-Hallucination & CI Quality Gates" },
];

export default function AiWorkforceSection() {
  const [selectedAgent, setSelectedAgent] = useState(agents[0]);

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#050505] py-24 sm:py-32">
      {/* Background grid accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-start">
          
          {/* Left Column: Heading and Agents List */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#b78327]/30 bg-[#b78327]/10 px-3.5 py-1.5 mb-6">
              <Cpu size={14} className="text-[#b78327]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e2b65d]">
                M2 AI Workforce OS
              </span>
            </div>

            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl leading-[1.02]">
              A Coordinated <br />
              <span className="text-[#b78327]">Agent Layer.</span>
            </h2>

            <p className="mt-6 text-base text-white/60 leading-relaxed max-w-xl">
              Autonomous execution workers with persistent SQLite FTS5 memory, coordinated workflows, and strict human-in-the-loop governance — built in Hargeisa, scaling across national infrastructure.
            </p>

            {/* Agent Telemetry Rows */}
            <div className="mt-8 space-y-2.5">
              {agents.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-lg border text-left transition-all ${
                    selectedAgent.id === agent.id
                      ? "border-[#b78327] bg-[#b78327]/10 text-white shadow-lg shadow-[#b78327]/5"
                      : "border-white/5 bg-white/[0.02] text-white/70 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#b78327] px-2 py-0.5 rounded bg-black/40 border border-[#b78327]/20">
                      {agent.id}
                    </span>
                    <span className="text-sm font-semibold tracking-tight">
                      {agent.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#009639] animate-pulse" />
                    <span className="text-[10px] font-mono text-[#009639] uppercase tracking-wider">Online</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Live Terminal Visualization */}
          <div className="space-y-6">
            <div className="rounded-xl border border-white/10 bg-[#09090b] shadow-2xl overflow-hidden font-mono text-xs">
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#0f1113] px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                  <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-2 text-[11px] text-white/40 flex items-center gap-1.5">
                    <Terminal size={12} className="text-[#b78327]" /> m2-governor-terminal // v2.0
                  </span>
                </div>
                <div className="text-[10px] text-[#b78327] font-semibold">WAL_MODE=TRUE</div>
              </div>

              {/* Terminal Body */}
              <div className="p-5 space-y-2.5 text-white/80 leading-relaxed bg-[#050505]">
                <div className="text-white/40">{"// M2 Execution Intelligence Governor — Live Stream"}</div>
                <div className="text-[#b78327]">$ m2os status --active-worker={selectedAgent.id}</div>
                <div className="text-[#009639]">✓ Agent state: [VERIFIED]</div>
                <div className="text-white/60">  Mission: {selectedAgent.role}</div>
                <div className="text-white/60">  Memory Context: M2_MEMORY.db (55,053 FTS5 documents)</div>
                <div className="text-white/40 pt-2">{"// Ingesting sovereign national data vectors"}</div>
                <div className="text-[#b78327]">$ m2os run audit --verify-routes --zero-tokens</div>
                <div className="text-[#4EC9B0]">→ 90 routes verified against Turbopack cache</div>
                <div className="text-[#4EC9B0]">→ Core Web Vitals threshold: LCP &lt; 1.2s | INP &lt; 100ms</div>
                <div className="text-[#009639]">✓ Release gate: SHIP (Zero AI token waste)</div>
                <div className="flex items-center gap-1 text-[#b78327] pt-1">
                  <span>m2@sovereign:~$</span>
                  <span className="inline-block h-3.5 w-1.5 bg-[#b78327] animate-pulse" />
                </div>
              </div>
            </div>

            {/* Pipeline Architecture Box */}
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#b78327] mb-3">
                Continuous Sovereign Pipeline
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg border border-white/5 bg-black/40 flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-[#009639] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Direct Execution</div>
                    <div className="text-[11px] text-white/50">Zero repetitive chat prompts</div>
                  </div>
                </div>
                <div className="p-3 rounded-lg border border-white/5 bg-black/40 flex items-start gap-2.5">
                  <ShieldCheck size={15} className="text-[#b78327] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">Truth Protocol</div>
                    <div className="text-[11px] text-white/50">Never claim unverified state</div>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
