"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Users, Sparkles } from "lucide-react";

interface TeamCard {
  id: number;
  role: string;
  title: string;
  description: string;
  image: string;
  isFeatured?: boolean;
}

const teamMembers: TeamCard[] = [
  {
    id: 1,
    role: "Strategy",
    title: "Strategy & Advisory",
    description: "Strategic thinking, mandate architecture, and high-stakes problem solving for public institutions.",
    image: "/images/m2_office_professionals.jpg",
  },
  {
    id: 2,
    role: "Technology",
    title: "Applied AI & GovTech",
    description: "Digital government platforms, sovereign data architectures, and automated intelligence pipelines.",
    image: "/images/m2_team_field_research.jpg",
  },
  {
    id: 3,
    role: "Creative Consulting",
    title: "M2 Creative & Consulting",
    description: "Strategy, technology, research, and institutional design — unified under one sovereign standard.",
    image: "/images/m2_collaborative_discussion.jpg",
    isFeatured: true,
  },
  {
    id: 4,
    role: "Intelligence",
    title: "Research & Analytics",
    description: "Empirical evidence, economic modeling, and tender intelligence across Somaliland.",
    image: "/images/m2_office_professionals.jpg",
  },
  {
    id: 5,
    role: "Civic Systems",
    title: "Institutional Governance",
    description: "Public administration modernization, legislative archival, and civil service systems.",
    image: "/images/m2_team_field_research.jpg",
  },
];

export default function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? teamMembers.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === teamMembers.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#09090b] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        
        {/* Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#b78327]/30 bg-[#b78327]/10 px-3.5 py-1.5 mb-4">
              <Users size={14} className="text-[#b78327]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e2b65d]">
                The M2 Team & Practice
              </span>
            </div>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              People behind <span className="text-[#b78327]">the ideas.</span>
            </h2>
            <p className="mt-3 text-base text-white/60 max-w-xl">
              Creative thinkers, strategists, technologists, and problem solvers working together to turn complex challenges into meaningful national results.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous team slide"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:border-[#b78327] hover:text-[#b78327] transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next team slide"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white hover:border-[#b78327] hover:text-[#b78327] transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Grid Track */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.slice(0, 3).map((member, idx) => {
            const actualMember = teamMembers[(currentIndex + idx) % teamMembers.length];
            return (
              <div
                key={actualMember.id}
                className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  actualMember.isFeatured
                    ? "border-[#b78327] bg-[#0f1113] shadow-xl shadow-[#b78327]/10"
                    : "border-white/10 bg-[#0f1113]/80 hover:border-white/30"
                }`}
              >
                {/* Image Aspect Box */}
                <div className="relative h-64 w-full overflow-hidden bg-neutral-900">
                  <Image
                    src={actualMember.image}
                    alt={actualMember.title}
                    fill
                    className="object-cover object-center opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1113] via-[#0f1113]/40 to-transparent" />

                  {actualMember.isFeatured && (
                    <div className="absolute top-4 right-4 inline-flex items-center gap-1 rounded-full bg-[#b78327] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                      <Sparkles size={11} /> Flagship
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="inline-flex items-center gap-2 mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#b78327]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b78327]">
                      {actualMember.role}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-white mb-2">
                    {actualMember.title}
                  </h3>

                  <p className="text-xs leading-relaxed text-white/60">
                    {actualMember.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
