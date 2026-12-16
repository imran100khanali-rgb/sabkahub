"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search, Globe } from "lucide-react";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
} from "@/data/portfolio";

function getDomainLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function PortfolioGrid({
  limit,
  showSearch = false,
}: {
  limit?: number;
  showSearch?: boolean;
}) {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All Projects");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = portfolioProjects.filter((p) => {
      const catOk =
        activeCategory === "All Projects" || p.category === activeCategory;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sector.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && searchOk;
    });
    return limit ? list.slice(0, limit) : list;
  }, [activeCategory, query, limit]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {portfolioCategories.map((cat) => {
            const active = activeCategory === cat;
            const count =
              cat === "All Projects"
                ? portfolioProjects.length
                : portfolioProjects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
                  active
                    ? "bg-[var(--accent)] text-white shadow-xs"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] hover:border-[var(--accent)]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[var(--bg)] text-[var(--text-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {showSearch && (
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search portfolio projects"
              className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Precision-Aligned Uniform Portfolio Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center">
          <p className="text-base font-medium text-[var(--primary)]">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All Projects");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/60 hover:shadow-[var(--shadow-card)]"
            >
              {/* Sleek Browser Chrome Strip */}
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF7849]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                </div>
                <span className="inline-flex items-center gap-1 truncate text-[11px] font-medium text-[var(--text-muted)]">
                  <Globe className="h-3 w-3 text-[var(--accent)]" />
                  {getDomainLabel(project.url)}
                </span>
                <span className="text-[11px] font-bold text-[var(--secondary)]">
                  {project.number}
                </span>
              </div>

              {/* Uniform Aspect Ratio Showcase */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border)] bg-[#F4F3EE] p-4 dark:bg-[#EAE8E1]">
                <span className="absolute right-3 top-3 z-10 rounded-full bg-[#14213D]/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                  {project.category}
                </span>
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.websiteType}`}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.06]"
                  loading="lazy"
                />
              </div>

              {/* Card Body — Equal Baseline Alignment */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                  {project.sector}
                </p>
                <h3 className="mt-1.5 line-clamp-1 text-lg font-bold tracking-tight text-[var(--primary)]">
                  {project.name}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                  <span className="truncate pr-2 text-xs font-medium text-[var(--text-muted)]">
                    {project.websiteType}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary)] ring-1 ring-[var(--border)] transition hover:bg-[var(--accent)] hover:text-white hover:ring-[var(--accent)]"
                  >
                    View Site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
