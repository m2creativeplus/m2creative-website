"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Search as SearchIcon } from "lucide-react";
import { services, products, caseStudies } from "@/lib/data";
import { editorialArticles, extendedCaseStudies } from "@/lib/editorial";
import Pagination from "@/components/ui/Pagination";

const PAGE_SIZE = 8;

interface SearchItem {
  id: string;
  title: string;
  type: "Service" | "Product" | "Case Study" | "Article" | "Page";
  description: string;
  href: string;
  meta: string;
}

const staticDirectoryPages: SearchItem[] = [
  {
    id: "page-what-we-do",
    title: "What We Do — Practice Areas",
    type: "Page",
    description:
      "Strategy & consulting, digital transformation, technology & AI, research & intelligence, creative & brand, and institutional governance.",
    href: "/what-we-do",
    meta: "Core Practice",
  },
  {
    id: "page-industries",
    title: "Industries & Sectors Served",
    type: "Page",
    description:
      "Government, public institutions, infrastructure, energy, finance, trade, agriculture, technology, NGOs, and private investment.",
    href: "/industries",
    meta: "Sectors",
  },
  {
    id: "page-insights",
    title: "Insights, Research & Publications",
    type: "Page",
    description:
      "Hub for articles, briefings, research reports, and empirical data publications from M2 Creative & Consulting.",
    href: "/insights",
    meta: "Knowledge Hub",
  },
  {
    id: "page-opportunities",
    title: "Opportunities & Tenders Hub",
    type: "Page",
    description:
      "Partnerships, institutional mandates, collaborative programs, and procurement opportunities across Somaliland and the region.",
    href: "/opportunities",
    meta: "Collaborations",
  },
  {
    id: "page-careers",
    title: "Careers & Fellowships at M2",
    type: "Page",
    description:
      "Openings, life at M2, and specialist advisory fellowships in Hargeisa and remote collaboration.",
    href: "/careers",
    meta: "Talent",
  },
  {
    id: "page-moad-audit",
    title: "Ministry of Agricultural Development (MoAD) Digital Audit",
    type: "Page",
    description:
      "Declassified institutional digital presence, performance, and SEO resilience audit.",
    href: "/portfolio/moad-audit",
    meta: "Audit Report",
  },
];

export default function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const activeType = searchParams.get("type") || "All";
  const rawPage = Number(searchParams.get("page") || "1");
  const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;

  const [inputValue, setInputValue] = useState(initialQuery);

  const allItems = useMemo<SearchItem[]>(() => {
    const serviceItems: SearchItem[] = services.map((s) => ({
      id: `svc-${s.id}`,
      title: s.title,
      type: "Service",
      description: s.description,
      href: "/services",
      meta: s.flagship,
    }));

    const productItems: SearchItem[] = products.map((p) => ({
      id: `prd-${p.name}`,
      title: p.name,
      type: "Product",
      description: p.description,
      href: "/products",
      meta: `${p.category} · ${p.status}`,
    }));

    const dossierItems: SearchItem[] = caseStudies.map((cs) => ({
      id: `dos-${cs.slug}`,
      title: cs.title,
      type: "Case Study",
      description: `${cs.client} — ${cs.solution}`,
      href: `/portfolio#${cs.slug}`,
      meta: cs.category,
    }));

    const extendedItems: SearchItem[] = extendedCaseStudies.map((cs) => ({
      id: `ext-${cs.id}`,
      title: cs.title,
      type: "Case Study",
      description: `${cs.client} — ${cs.description}`,
      href: cs.portfolioSlug ? `/portfolio#${cs.portfolioSlug}` : "/insights/case-studies",
      meta: cs.categoryLabel,
    }));

    const articleItems: SearchItem[] = editorialArticles.map((art) => ({
      id: `art-${art.slug}`,
      title: art.title,
      type: "Article",
      description: art.excerpt,
      href: `/insights/articles/${art.slug}`,
      meta: `${art.category} · ${art.date}`,
    }));

    return [
      ...serviceItems,
      ...productItems,
      ...dossierItems,
      ...extendedItems,
      ...articleItems,
      ...staticDirectoryPages,
    ];
  }, []);

  const types = ["All", "Service", "Product", "Case Study", "Article", "Page"];

  const filteredItems = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      const matchesType = activeType === "All" || item.type === activeType;
      if (!matchesType) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
      );
    });
  }, [allItems, activeType, initialQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedItems = filteredItems.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const pushParams = (nextQ: string, nextType: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set("q", nextQ.trim());
    if (nextType !== "All") params.set("type", nextType);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushParams(inputValue, activeType, 1);
  };

  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
      <form onSubmit={handleSubmit} className="mb-10 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <SearchIcon
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
          />
          <input
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search SNPA, Guurti, Kaltirsi, governance, AI, advisory..."
            aria-label="Search query"
            className="w-full bg-[#141417] border border-white/15 pl-12 pr-4 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C9A84C]"
          />
        </div>
        <button
          type="submit"
          className="px-7 py-3.5 bg-[#C9A84C] text-[#09090b] text-xs font-mono font-bold uppercase tracking-[0.18em] hover:bg-[#e2b65d] transition-colors"
        >
          Search Index
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mb-10">
        {types.map((t) => {
          const isActive = activeType === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => pushParams(inputValue, t, 1)}
              className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors ${
                isActive
                  ? "bg-[#C9A84C] border-[#C9A84C] text-[#09090b] font-bold"
                  : "bg-[#141417] border-white/10 text-white/65 hover:border-[#C9A84C] hover:text-white"
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>

      {paginatedItems.length === 0 ? (
        <div className="border border-white/10 bg-[#141417] p-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#C9A84C] mb-3">
            No matching entries
          </p>
          <p className="text-sm text-white/65 max-w-md mx-auto">
            Try another keyword or clear active category filters to browse the full M2 directory.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {paginatedItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group border border-white/10 bg-[#141417] p-6 hover:border-[#C9A84C] transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#C9A84C]">
                    {item.type}
                  </span>
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                    {item.meta}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white group-hover:text-[#C9A84C] transition-colors mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-white/60 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-white/75 group-hover:text-[#C9A84C] transition-colors">
                Open Entry
                <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      )}

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredItems.length}
        pageSize={PAGE_SIZE}
        itemLabel="results"
        onPageChange={(page) => pushParams(inputValue, activeType, page)}
      />
    </section>
  );
}
