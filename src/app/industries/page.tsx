import PageHero, { InteriorPage } from "@/components/PageHero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries | M2 Creative & Consulting",
  description: "Explore M2's sector-focused capabilities across government, infrastructure, energy, finance, trade, agriculture, technology, development, private sector and investment.",
};

const industries = [
  { title: "Government & Public Sector", body: "Building better public systems through policy, technology and institutional development.", href: "/industries/government-public-sector" },
  { title: "Infrastructure", body: "Research, strategy and intelligence for infrastructure planning, development and transformation.", href: "/industries/infrastructure" },
  { title: "Energy", body: "Research, strategic analysis, technology and intelligence around energy-related challenges and opportunities.", href: "/industries/energy" },
  { title: "Finance", body: "Research, strategy, digital transformation and intelligence for financial organizations and ecosystems.", href: "/industries/finance" },
  { title: "Trade & Logistics", body: "Research, strategy, digital systems and intelligence around interconnected trade and logistics environments.", href: "/industries/trade-logistics" },
  { title: "Agriculture", body: "Research, intelligence, strategy and technology applied to complex agricultural questions.", href: "/industries/agriculture" },
  { title: "Technology", body: "Helping organizations understand technology opportunities and translate them into practical systems.", href: "/industries/technology" },
  { title: "Development & NGOs", body: "Research, strategy, intelligence and digital systems designed around development realities.", href: "/industries/development-ngos" },
  { title: "Private Sector", body: "Research, strategy, technology and intelligence to support informed growth and transformation.", href: "/industries/private-sector" },
  { title: "Investment", body: "Research and intelligence to help decision-makers understand complex investment environments.", href: "/industries/investment" },
];

export default function IndustriesPage() {
  return (
    <InteriorPage>
      <PageHero
        eyebrow="Industries"
        title="Expertise shaped by context."
        body="The same solution does not work everywhere. M2 connects capabilities with sector-specific challenges, institutions, markets, technologies and opportunities."
      />
      <section className="max-w-[1440px] mx-auto px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map(({ title, body, href }) => (
            <Link key={title} href={href} className="group border border-white/10 p-8 hover:border-[#b78327]/40 transition-all">
              <h2 className="text-lg font-semibold text-white group-hover:text-[#e2b65d] transition-colors">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/50">{body}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#b78327]">
                Explore <ArrowUpRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </InteriorPage>
  );
}
