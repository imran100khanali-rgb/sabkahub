"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import type { BlogPost } from "@/data/blog";

export function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk =
        selectedCategory === "All" || p.category === selectedCategory;
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [posts, selectedCategory, query]);

  return (
    <div>
      {/* Controls */}
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-[#0e2245] text-white"
                    : "border border-[#e7e1d6] bg-[#faf8f4] text-[#364763] hover:border-[#0e2245]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-[#dfd8cc] bg-white py-2.5 pl-10 pr-4 text-sm text-[#0e2245] focus:border-[#1e4ed8] focus:outline-none"
          />
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7e1d6] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(14,34,69,0.07)]"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="block aspect-[16/9] overflow-hidden bg-[#f3efe8]"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </Link>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2 text-xs text-[#64748b]">
                <span className="font-semibold text-[#1e4ed8]">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.formattedDate}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold leading-snug text-[#0e2245]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-[#1e4ed8]"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                {post.excerpt}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-[#64748b]">{post.readTime}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#0e2245] hover:text-[#1e4ed8]"
                >
                  Read Article
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
