"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Zap, CreditCard, Wrench, Shield, Droplets } from "lucide-react";

const ventures = [
  {
    num: "01",
    title: "M2 Creative & Consulting",
    description: "The flagship sovereign advisory and institutional transformation arm. High-stakes strategy, applied AI, GovTech, and enterprise architecture.",
    tags: ["Strategy", "GovTech", "Applied AI"],
    icon: Shield,
    isFlagship: true,
    href: "/what-we-do",
  },
  {
    num: "02",
    title: "Energy Bridge",
    description: "Renewable energy advisory, utility-scale solar feasibility, clean energy grant architecture, and sustainable power infrastructure.",
    tags: ["Solar", "Clean Energy", "Infrastructure"],
    icon: Zap,
    href: "/industries",
  },
  {
    num: "03",
    title: "QuikPay Exchange",
    description: "Digital payment rails, remittance architecture, and mobile-first FinTech solutions connecting diaspora corridors across the Horn of Africa.",
    tags: ["FinTech", "Payments", "Diaspora"],
    icon: CreditCard,
    href: "/products",
  },
  {
    num: "04",
    title: "MASS OS (VWMS)",
    description: "Sovereign multi-tenant vehicle workshop management and fleet telemetry operating system, built for commercial and public sector transport.",
    tags: ["Fleet OS", "Enterprise", "Logistics", "Live"],
    icon: Wrench,
    href: "https://mass.m2creativeconsultancy.com",
    external: true,
  },
  {
    num: "05",
    title: "MoWRD WaterOS",
    description: "National water security and agricultural intelligence system developed with the Ministry of Water Resources Development.",
    tags: ["Water Security", "Civic Tech", "MoWRD", "Live"],
    icon: Droplets,
    href: "https://water.m2creativeconsultancy.com",
    external: true,
  },
  {
    num: "06",
    title: "Guurti Sovereign Portal",
    description: "Legislative modernization, archival digitization, and elder council intelligence portal for the Republic of Somaliland House of Elders.",
    tags: ["GovTech", "Parliamentary", "Sovereign", "Live"],
    icon: Shield,
    href: "https://guurti.m2creativeconsultancy.com",
    external: true,
  },
];

export default function DigitalEcosystem() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#050505] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#b78327] mb-3">
            Sovereign Ventures & Platforms
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl leading-[1.02]">
            An Ecosystem of <br />
            <span className="text-[#b78327]">Digital Ventures.</span>
          </h2>
          <p className="mt-4 text-base text-white/60 leading-relaxed">
            M2 operates as an institutional engine, designing and deploying purpose-built platforms that drive regional economic modernization.
          </p>
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ventures.map((venture) => {
            const IconComponent = venture.icon;
            return (
              <div
                key={venture.num}
                className={`relative flex flex-col justify-between p-7 rounded-2xl border transition-all duration-300 ${
                  venture.isFlagship
                    ? "border-[#b78327] bg-[#09090b] shadow-xl shadow-[#b78327]/10"
                    : "border-white/10 bg-[#09090b]/60 hover:border-white/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-2xl font-bold text-[#b78327]/40">
                      {venture.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#b78327]">
                      <IconComponent size={20} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-white mb-3">
                    {venture.title}
                  </h3>

                  <p className="text-xs leading-relaxed text-white/60 mb-6">
                    {venture.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/5 text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={venture.href}
                    target={venture.href.startsWith("http") ? "_blank" : undefined}
                    rel={venture.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b78327] hover:text-[#e2b65d] transition-colors"
                  >
                    Explore System <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
