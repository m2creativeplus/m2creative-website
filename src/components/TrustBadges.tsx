"use client";

import React from "react";
import Image from "next/image";
import { Star, ShieldCheck } from "lucide-react";

export default function TrustBadges() {
  const logos = [
    { src: "/images/m2-logo-gold.png", alt: "M2 Creative" },
    { src: "/images/smart-school-dashboard.png", alt: "Smart School" },
    { src: "/images/epd-architecture.png", alt: "EPD Architecture" },
    { src: "/images/vpn-mockup.png", alt: "Sovereign VPN" },
    { src: "/images/m2-logo-gold.png", alt: "M2 Intelligence" },
  ];

  return (
    <section className="bg-[#09090b] border-t border-white/5 py-12">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center">
        
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-10">
          <div className="flex flex-col items-center sm:items-end border-r-0 sm:border-r border-white/10 sm:pr-8">
            <div className="flex items-center gap-1 text-[#e2b65d] mb-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-white text-xs font-semibold uppercase tracking-[0.1em]">5-Star GovTech Partner</p>
          </div>
          
          <div className="flex flex-col items-center sm:items-start sm:pl-2">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck size={20} className="text-[#b78327]" />
              <span className="text-white font-bold text-sm tracking-wide">M2 ZERO-TRUST CERTIFIED</span>
            </div>
            <p className="text-[#53646d] text-xs max-w-[200px] text-center sm:text-left">
              Secure institutional data architectures.
            </p>
          </div>
        </div>

        <div className="w-full border-y border-white/5 py-8 overflow-hidden relative">
          {/* Fading Edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10" />
          
          <p className="text-center text-[10px] uppercase tracking-[0.2em] text-[#53646d] mb-6">Trusted By Sovereign Institutions</p>
          
          <div className="flex items-center gap-16 overflow-hidden w-full">
            <div className="flex items-center gap-16 min-w-max">
              {logos.map((logo, index) => (
                <div key={index} className="relative h-8 w-24 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Image 
                    src={logo.src} 
                    alt={logo.alt} 
                    fill 
                    className="object-contain" 
                  />
                </div>
              ))}
              {/* Duplicate for smooth looping */}
              {logos.map((logo, index) => (
                <div key={`dup-${index}`} className="relative h-8 w-24 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Image 
                    src={logo.src} 
                    alt={logo.alt} 
                    fill 
                    className="object-contain" 
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
