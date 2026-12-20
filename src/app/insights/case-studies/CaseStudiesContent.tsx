"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { extendedCaseStudies, type ExtendedCaseStudyCard } from "@/lib/editorial";
import Pagination from "@/components/ui/Pagination";

const PAGE_SIZE = 6;

const categories = [
  { id: "all", name: "All Work" },
  { id: "government", name: "Government & Institutional" },
  { id: "branding", name: "Brand Architecture" },
  { id: "digital", name: "Digital Transformation" },
];

export default function CaseStudiesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";
  const rawPage = Number(searchParams.get("page") || "1");
  const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? Math.floor(rawPage) : 1;

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return extendedCaseStudies;
    return extendedCaseStudies.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProjects = filteredProjects.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const updateQuery = (nextCategory: string, nextPage: number) => {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "all") params.set("category", nextCategory);
    if (nextPage > 1) params.set("page", String(nextPage));
    const qs = params.toString();
    router.push(qs ? `/insights/case-studies?${qs}` : "/insights/case-studies");
  };

  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => updateQuery(category.id, 1)}
              className={`px-4 py-2 text-[11px] font-mono uppercase tracking-[0.16em] border transition-colors ${
                isActive
                  ? "bg-[#C9A84C] border-[#C9A84C] text-[#09090b] font-bold"
                  : "bg-[#141417] border-white/10 text-white/65 hover:border-[#C9A84C] hover:text-white"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginatedProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredProjects.length}
        pageSize={PAGE_SIZE}
        itemLabel="case studies"
        onPageChange={(page) => updateQuery(activeCategory, page)}
      />
    </section>
  );
}

function ProjectCard({ project }: { project: ExtendedCaseStudyCard }) {
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const detailHref = project.portfolioSlug
    ? `/portfolio#${project.portfolioSlug}`
    : `/contact?subject=${encodeURIComponent(`Case Study Inquiry: ${project.title}`)}`;

  return (
    <article className="group bg-[#141417] border border-white/10 hover:border-[#C9A84C]/60 transition-all duration-300 flex flex-col">
      <div className="relative h-64 overflow-hidden bg-[#09090b] border-b border-white/10">
        <Image
          src={project.images[imageIndex]}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {project.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label={`Previous image for ${project.title}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#09090b]/85 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:border-[#C9A84C]"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label={`Next image for ${project.title}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#09090b]/85 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:border-[#C9A84C]"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>

            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
              {project.images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 transition-all duration-300 ${
                    idx === imageIndex ? "bg-[#C9A84C] w-5" : "bg-white/45 w-1.5"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-7 flex flex-col flex-grow">
        <div className="mb-3">
          <span className="text-[10px] font-mono font-bold text-[#C9A84C] uppercase tracking-[0.18em]">
            {project.categoryLabel}
          </span>
        </div>

        <h2 className="text-xl font-bold text-white mb-2 group-hover:text-[#C9A84C] transition-colors">
          {project.title}
        </h2>
        <p className="text-xs font-mono text-white/50 uppercase tracking-wider mb-4">
          Client: {project.client}
        </p>

        <p className="text-white/65 mb-6 text-sm leading-relaxed flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono text-white/60 bg-white/5 border border-white/10 px-2.5 py-1"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 flex justify-end">
          <Link
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-white/85 hover:text-[#C9A84C] transition-colors"
          >
            {project.portfolioSlug ? "View Full Dossier" : "Request Briefing"}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
