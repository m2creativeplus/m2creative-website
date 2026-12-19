"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  className?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  itemLabel = "items",
  className = "",
}: PaginationProps) {
  if (totalItems === 0) return null;

  const safeTotalPages = Math.max(1, totalPages);
  const clampedPage = Math.min(Math.max(1, currentPage), safeTotalPages);
  const startItem = (clampedPage - 1) * pageSize + 1;
  const endItem = Math.min(clampedPage * pageSize, totalItems);

  const getPageNumbers = (): (number | "ellipsis-start" | "ellipsis-end")[] => {
    if (safeTotalPages <= 7) {
      return Array.from({ length: safeTotalPages }, (_, idx) => idx + 1);
    }

    const pages: (number | "ellipsis-start" | "ellipsis-end")[] = [1];
    const windowStart = Math.max(2, clampedPage - 1);
    const windowEnd = Math.min(safeTotalPages - 1, clampedPage + 1);

    if (windowStart > 2) pages.push("ellipsis-start");
    for (let p = windowStart; p <= windowEnd; p += 1) {
      pages.push(p);
    }
    if (windowEnd < safeTotalPages - 1) pages.push("ellipsis-end");
    pages.push(safeTotalPages);
    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div
      className={`mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
    >
      <p className="text-xs font-mono uppercase tracking-[0.16em] text-white/50">
        Showing <span className="text-white font-semibold">{startItem}</span>–
        <span className="text-white font-semibold">{endItem}</span> of{" "}
        <span className="text-[#C9A84C] font-semibold">{totalItems}</span>{" "}
        {itemLabel}
      </p>

      {safeTotalPages > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onPageChange(clampedPage - 1)}
            disabled={clampedPage <= 1}
            aria-label="Previous page"
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/15 bg-[#141417] text-[11px] font-mono uppercase tracking-[0.14em] text-white/75 hover:border-[#C9A84C] hover:text-[#C9A84C] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft size={14} aria-hidden="true" />
            <span>Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {pages.map((entry) => {
              if (entry === "ellipsis-start" || entry === "ellipsis-end") {
                return (
                  <span
                    key={entry}
                    aria-hidden="true"
                    className="px-2 py-2 text-xs font-mono text-white/40"
                  >
                    …
                  </span>
                );
              }

              const isCurrent = entry === clampedPage;
              return (
                <button
                  key={entry}
                  type="button"
                  onClick={() => onPageChange(entry)}
                  aria-label={`Page ${entry}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`min-w-[36px] px-3 py-2 text-xs font-mono font-semibold border transition-colors ${
                    isCurrent
                      ? "bg-[#C9A84C] border-[#C9A84C] text-[#09090b]"
                      : "bg-[#141417] border-white/15 text-white/70 hover:border-[#C9A84C] hover:text-white"
                  }`}
                >
                  {entry}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onPageChange(clampedPage + 1)}
            disabled={clampedPage >= safeTotalPages}
            aria-label="Next page"
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-white/15 bg-[#141417] text-[11px] font-mono uppercase tracking-[0.14em] text-white/75 hover:border-[#C9A84C] hover:text-[#C9A84C] disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <span>Next</span>
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}
