"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const metrics = [
  {
    label: "Institutional capacity",
    value: "78",
    unit: "%",
    detail: "Readiness signal across governance, process and people.",
    points: "0,128 42,118 84,122 126,96 168,102 210,72 252,78 294,46 336,54 378,28",
  },
  {
    label: "Digital maturity",
    value: "64",
    unit: "%",
    detail: "Current-state signal across platforms, data and workflows.",
    points: "0,138 42,130 84,108 126,114 168,88 210,94 252,64 294,72 336,42 378,48",
  },
  {
    label: "Delivery momentum",
    value: "91",
    unit: "%",
    detail: "Execution signal from decisions made to action shipped.",
    points: "0,146 42,132 84,136 126,108 168,92 210,98 252,76 294,50 336,58 378,18",
  },
];

export default function IntelligenceField() {
  const [activeMetric, setActiveMetric] = useState(0);
  const reduceMotion = useReducedMotion();
  const metric = metrics[activeMetric];

  return (
    <section aria-labelledby="intelligence-field-title" className="border-y border-white/10 bg-[#070809]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:px-16 lg:py-28">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-telemetry">01 / Intelligence field</p>
            <h2 id="intelligence-field-title" className="mt-4 max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
              See the system before you change it.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-white/55">
              We turn scattered signals into an operating picture leaders can use. Explore a sample M2 readout below.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-2" role="tablist" aria-label="Intelligence metrics">
            {metrics.map((item, index) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={activeMetric === index}
                aria-controls={`metric-panel-${index}`}
                onClick={() => setActiveMetric(index)}
                className={`min-h-20 border p-3 text-left transition ${
                  activeMetric === index
                    ? "border-m2-gold bg-m2-gold/10 text-white"
                    : "border-white/10 text-white/45 hover:border-white/30 hover:text-white"
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em]">0{index + 1}</span>
                <span className="mt-2 block text-xs font-semibold leading-tight">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden border border-white/15 bg-[#0d1012] p-5 sm:p-8" id={`metric-panel-${activeMetric}`} role="tabpanel">
          <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />
          <motion.div
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-m2-gold/30 [transform:rotateX(62deg)_rotateZ(-18deg)]"
            animate={reduceMotion ? undefined : { rotateZ: [-18, 342] }}
            transition={reduceMotion ? undefined : { duration: 24, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-m2-gold">Live model / sample</p>
              <p className="mt-3 text-sm text-white/55">{metric.detail}</p>
            </div>
            <p className="font-mono text-5xl font-semibold tracking-[-0.06em] text-white">
              {metric.value}<span className="text-2xl text-m2-gold">{metric.unit}</span>
            </p>
          </div>
          <div className="relative z-10 mt-12">
            <svg viewBox="0 0 378 160" className="h-auto w-full overflow-visible" role="img" aria-label={`${metric.label} trend chart`}>
              <defs>
                <linearGradient id="signal-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`M${metric.points} 378,160 0,160 Z`} fill="url(#signal-fill)" />
              <motion.polyline
                key={metric.points}
                points={metric.points}
                fill="none"
                stroke="#d4af37"
                strokeWidth="3"
                strokeLinecap="square"
                initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <circle cx="378" cy={metric.points.split(" ").at(-1)?.split(",")[1]} r="5" fill="#fafafa" />
            </svg>
            <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
              <span>Context</span><span>Decision</span><span>Delivery</span>
            </div>
          </div>
          <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
            <span>Signal confidence: high</span><span className="text-m2-gold">M2 / 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
