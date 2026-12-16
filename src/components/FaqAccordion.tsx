"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/data/faqs";

export function FaqAccordion({
  items,
  showCategoryFilter = false,
}: {
  items: FaqItem[];
  showCategoryFilter?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    ...Array.from(new Set(items.map((item) => item.category))),
  ];

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {showCategoryFilter && (
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOpenIndex(0);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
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
      )}

      <div className="divide-y divide-[#e7e1d6] border-y border-[#e7e1d6]">
        {filtered.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={faq.question} className="py-5">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-start justify-between gap-6 text-left focus:outline-none"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d4892a]">
                    {faq.category}
                  </span>
                  <span className="text-base font-semibold leading-snug text-[#0e2245] sm:text-lg">
                    {faq.question}
                  </span>
                </div>
                <span
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-[#0e2245] bg-[#0e2245] text-white"
                      : "border-[#dfd8cc] bg-[#faf8f4] text-[#0e2245]"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                </span>
              </button>
              {isOpen && (
                <div className="mt-3 pr-10 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
