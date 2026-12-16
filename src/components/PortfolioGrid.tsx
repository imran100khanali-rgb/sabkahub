"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
} from "@/data/portfolio";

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
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[#0e2245] text-white shadow-sm"
                    : "border border-[#e7e1d6] bg-[#faf8f4] text-[#364763] hover:border-[#0e2245] hover:text-[#0e2245]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#64748b]"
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
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search portfolio projects"
              className="w-full rounded-full border border-[#dfd8cc] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0e2245] placeholder:text-[#94a3b8] focus:border-[#1e4ed8] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#e7e1d6] bg-[#faf8f4] p-12 text-center">
          <p className="text-base font-medium text-[#0e2245]">
            No projects match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All Projects");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-[#0e2245] px-5 py-2 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7e1d6] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#cfd8e6] hover:shadow-[0_18px_45px_rgba(14,34,69,0.08)]"
            >
              {/* Framed Project Mockup */}
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#efeae0] bg-[#faf8f4] p-5">
                <span className="absolute left-4 top-4 z-10 rounded-full border border-[#e7e1d6] bg-white/95 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#0e2245]">
                  {project.number}
                </span>
                <span className="absolute right-4 top-4 z-10 rounded-full bg-[#0e2245]/90 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  {project.category}
                </span>
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.websiteType}`}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4892a]">
                  {project.sector}
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0e2245]">
                  {project.name}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-[#64748b]">
                    {project.websiteType}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4ed8] transition hover:text-[#0e2245]"
                  >
                    View Website
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
