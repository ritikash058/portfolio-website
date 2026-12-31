"use client";

import { ComponentProps, useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "@/components/ProjectCard";

type Project = ComponentProps<typeof ProjectCard>;

const arrowClass =
  "h-12 w-12 flex items-center justify-center rounded-full border border-indigo-200 bg-white text-indigo-700 text-xl shadow-sm transition hover:bg-indigo-600 hover:text-white hover:border-indigo-600 disabled:opacity-40 disabled:pointer-events-none";

/**
 * Horizontal, snap-scrolling row of project cards with ← / → arrows and dots.
 * Shows 3 cards on desktop, 2 on tablet, ~1 on phones. Arrows and dots hide
 * when everything fits. Change `resetKey` (e.g. the active filter) to jump
 * back to the first card.
 */
export default function ProjectCarousel({
  items,
  label,
  resetKey,
}: {
  items: Project[];
  label: string;
  resetKey?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  // Which "page" of cards is in view, for the arrows and dots.
  const updateNav = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    // Overflow of even part of one card counts as another page, so 4 cards
    // with 3 visible gives 2 pages (rounding the ratio used to give 1).
    const overflow = el.scrollWidth - el.clientWidth;
    const pages = overflow <= 4 ? 1 : 1 + Math.ceil((overflow - 4) / el.clientWidth);
    const atEnd = el.scrollLeft >= overflow - 4;
    setPageCount(pages);
    setPage(atEnd ? pages - 1 : Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  // Back to the start when the items change; re-measure on resize.
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    updateNav();
  }, [resetKey, items.length, updateNav]);

  useEffect(() => {
    addEventListener("resize", updateNav);
    return () => removeEventListener("resize", updateNav);
  }, [updateNav]);

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateNav}
        className="no-scrollbar flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth scroll-px-4 -mx-4 px-4 pt-2 pb-8"
        aria-label={label}
        role="region"
        tabIndex={0}
      >
        {items.map((project, index) => (
          <div
            key={`${project.title}-${index}`}
            className="flex [&>*]:flex-1 shrink-0 snap-start basis-[85%] md:basis-[calc((100%-2rem)/2)] lg:basis-[calc((100%-4rem)/3)]"
          >
            <ProjectCard {...project} />
          </div>
        ))}
      </div>

      {pageCount > 1 && (
        <div className="mt-4 flex items-center justify-center gap-6">
          <button
            onClick={() => scrollByPage(-1)}
            disabled={page === 0}
            aria-label={`Previous ${label.toLowerCase()}`}
            className={arrowClass}
          >
            ←
          </button>
          <div className="flex items-center gap-2" aria-hidden>
            {Array.from({ length: pageCount }).map((_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === page ? "w-6 bg-indigo-600" : "w-2 bg-indigo-200"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => scrollByPage(1)}
            disabled={page >= pageCount - 1}
            aria-label={`Next ${label.toLowerCase()}`}
            className={arrowClass}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
