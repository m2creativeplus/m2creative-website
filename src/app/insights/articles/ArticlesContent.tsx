"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { editorialArticles } from "@/lib/editorial";
import Pagination from "@/components/ui/Pagination";

const PAGE_SIZE = 3;

export default function ArticlesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "All";
  const rawPage = Number(searchParams.get("page") || "1");
  const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(editorialArticles.map((a) => a.category)))],
    []
  );

  const filteredArticles = useMemo(() => {
    if (activeCategory === "All") return editorialArticles;
    return editorialArticles.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = filteredArticles.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const updateQuery = (nextCategory: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "All") params.set("category", nextCategory);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    router.push(qs ? `/insights/articles?${qs}` : "/insights/articles");
  };

  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => updateQuery(cat, 1)}
              className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors ${
                isActive
                  ? "bg-[#C9A84C] border-[#C9A84C] text-[#09090b] font-bold"
                  : "bg-[#141417] border-white/10 text-white/65 hover:border-[#C9A84C] hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginatedArticles.map((article) => (
          <article
            key={article.slug}
            className="bg-[#141417] border border-white/10 hover:border-[#C9A84C]/60 transition-colors flex flex-col h-full group"
          >
            <div className="relative h-52 w-full bg-[#09090b] overflow-hidden border-b border-white/10">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>

            <div className="p-7 flex flex-col flex-grow">
              <div className="flex items-center gap-4 mb-4 text-[11px] font-mono text-white/50 uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C9A84C]" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="text-xl font-bold text-white mb-3 leading-snug group-hover:text-[#C9A84C] transition-colors">
                <Link href={`/insights/articles/${article.slug}`}>{article.title}</Link>
              </h2>

              <p className="text-sm text-white/60 leading-relaxed mb-6 flex-grow">
                {article.excerpt}
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold text-[#C9A84C] uppercase tracking-[0.16em]">
                  {article.category}
                </span>
                <Link
                  href={`/insights/articles/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-white/85 hover:text-[#C9A84C] transition-colors"
                >
                  Read Briefing
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredArticles.length}
        pageSize={PAGE_SIZE}
        itemLabel="articles"
        onPageChange={(page) => updateQuery(activeCategory, page)}
      />
    </section>
  );
}
