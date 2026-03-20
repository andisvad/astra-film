"use client";

import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/**
 * Pagination — Figma: simple page number row (node 153472:9901)
 * Two number boxes with 36px text, 46px height, 5px padding.
 * Active page has bolder visual weight.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Paginare" className={cn("flex items-center gap-5", className)}>
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "flex items-center justify-center min-w-[18px] h-[46px] px-[5px] py-[5px]",
            "font-heading font-bold text-[30px] leading-[1.2] cursor-pointer transition-opacity",
            page === currentPage
              ? "text-af-dark"
              : "text-af-dark/30 hover:text-af-dark/60"
          )}
          aria-current={page === currentPage ? "page" : undefined}
          aria-label={`Pagina ${page}`}
        >
          {page}
        </button>
      ))}
    </nav>
  );
}
