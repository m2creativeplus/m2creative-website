import PageHero, { InteriorPage } from "@/components/PageHero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What We Do | M2 Creative & Consulting",
  description: "Explore M2 Creative & Consulting capabilities across strategy, digital transformation, technology and AI, research, creative development, and institutional governance.",
};

const capabilities = [
  {
    title: "Strategy & Consulting",
    body: "Help organizations define priorities, understand complex problems and develop practical strategies for action.",
    href: "/what-we-do/strategy-consulting",
  },
  {
    title: "Digital Transformation",
    body: "Design better digital systems, workflows and experiences that connect people, information and processes.",
    href: "/what-we-do/digital-transformation",
  },
  {
    title: "Technology & AI",
    body: "Use appropriate technology, data and AI to create useful systems, tools, automation and decision support.",
    href: "/what-we-do/technology-ai",
  },
  {
    title: "Research & Intelligence",
    body: "Turn complex information into structured research, analysis and actionable intelligence.",
    href: "/what-we-do/research-intelligence",
  },
  {
    title: "Creative & Brand",
    body: "Develop clear identities, communication systems, digital experiences and creative solutions that support organizational goals.",
    href: "/what-we-do/creative-brand",
  },
  {
    title: "Institutional & Governance",
    body: "Support institutions and organizations working through complex governance, policy, coordination and transformation challenges.",
    href: "/what-we-do/institutional-governance",
  },
];

export default function WhatWeDoPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="What We Do"
        title="Capabilities for complex challenges."
        body="M2 brings together strategy, research, technology, intelligence and creative capabilities to help organizations move from complex questions to practical action."
      />
      <section className="max-w-[1440px] mx-auto px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, body, href }) => (
            <Link key={title} href={href} className="group border border-white/10 p-8 hover:border-[#b78327]/40 transition-all">
              <h2 className="text-xl font-semibold text-white group-hover:text-[#e2b65d] transition-colors">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-white/50">{body}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#b78327]">
                Explore <ArrowUpRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </InteriorPage>
  );
}
