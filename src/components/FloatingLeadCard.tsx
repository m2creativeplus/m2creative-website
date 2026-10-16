"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Building2, ShieldCheck, Mail } from "lucide-react";

export default function FloatingLeadCard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.5 }}
      className="bg-[#0f1113]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-7 shadow-2xl shadow-black/80 relative overflow-hidden"
    >
      {/* Decorative top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#b78327] to-transparent" />

      {/* Header */}
      <div className="mb-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#b78327]/30 bg-[#b78327]/10 px-3 py-1 mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#b78327] animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2b65d]">
            Institutional Advisory
          </span>
        </div>
        <h3 className="text-2xl font-bold tracking-tight text-white">
          Discuss a project
        </h3>
        <p className="mt-1.5 text-xs text-white/60 leading-relaxed">
          Strategic partnership for government ministries, public institutions, and enterprise leaders.
        </p>
      </div>

      {/* Standard Location & Firm Telemetry */}
      <div className="space-y-3 rounded-xl border border-white/5 bg-black/40 p-4 mb-5">
        <div className="flex items-start gap-3">
          <MapPin size={16} className="text-[#b78327] shrink-0 mt-0.5" />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40">Standard Location</div>
            <div className="text-xs font-semibold text-white">Hargeisa, Republic of Somaliland</div>
            <div className="text-[11px] text-white/50">Independence Avenue • M2 Advisory HQ</div>
          </div>
        </div>

        <div className="h-[1px] bg-white/5 w-full" />

        <div className="flex items-start gap-3">
          <Building2 size={16} className="text-[#b78327] shrink-0 mt-0.5" />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40">Scope of Work</div>
            <div className="text-xs text-white/80">GovTech, Public Sector Reform & Strategic AI</div>
          </div>
        </div>

        <div className="h-[1px] bg-white/5 w-full" />

        <div className="flex items-start gap-3">
          <ShieldCheck size={16} className="text-[#009639] shrink-0 mt-0.5" />
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-white/40">Institutional Record</div>
            <div className="text-xs text-white/80">SNPA • Guurti • CSC • MoWRD WaterOS</div>
          </div>
        </div>
      </div>

      {/* Direct Action Link */}
      <Link
        href="/contact"
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#b78327] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#09090b] shadow-lg shadow-[#b78327]/20 transition-all hover:bg-[#e2b65d] hover:gap-3"
      >
        Initiate Project Discussion <ArrowUpRight size={15} />
      </Link>

      {/* Communications Line */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-white/45">
        <a href="mailto:consulting@m2creativeconsultancy.com" className="hover:text-white transition-colors flex items-center gap-1.5">
          <Mail size={12} className="text-[#b78327]" /> consulting@m2creativeconsultancy.com
        </a>
      </div>
    </motion.div>
  );
}

