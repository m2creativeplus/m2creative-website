"use client";

import React from "react";

const tickerItems = [
  "AI Strategy & Implementation",
  "GovTech Solutions",
  "Digital Transformation",
  "Institutional Architecture",
  "Sovereign Intelligence Pipelines",
  "QuikPay Exchange FinTech",
  "WaterOS & Agricultural Modernization",
  "MASS OS Infrastructure",
  "Guurti & Legislative Digital Systems",
  "Open Source from Somaliland",
];

export default function Ticker() {
  return (
    <div className="relative overflow-hidden bg-[#b78327] py-2.5 text-[#09090b] border-y border-[#d4af37]">
      <div className="flex w-max animate-marquee space-x-8 font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
        {/* Double array for seamless continuous loop */}
        {[...tickerItems, ...tickerItems].map((item, index) => (
          <span key={index} className="inline-flex items-center gap-3">
            <span className="text-[#09090b]/50">◆</span>
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
