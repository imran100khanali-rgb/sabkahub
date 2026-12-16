"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { servicePillars, services, type ServicePillar } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServicesShowcase() {
  const [activePillar, setActivePillar] = useState<"All" | ServicePillar>("All");

  const visibleServices =
    activePillar === "All"
      ? services
      : services.filter((s) => s.pillar === activePillar);

  return (
    <div>
      {/* Pillar Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center gap-2.5 border-b border-[#e7e1d6] pb-6">
        <button
          type="button"
          onClick={() => setActivePillar("All")}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            activePillar === "All"
              ? "bg-[#0e2245] text-white"
              : "border border-[#e7e1d6] bg-white text-[#364763] hover:border-[#0e2245]"
          }`}
        >
          All Capabilities ({services.length})
        </button>
        {servicePillars.map((pillar) => {
          const active = activePillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActivePillar(pillar.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-[#0e2245] text-white"
                  : "border border-[#e7e1d6] bg-white text-[#364763] hover:border-[#0e2245]"
              }`}
            >
              {pillar.title}
            </button>
          );
        })}
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((svc) => (
          <article
            key={svc.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7e1d6] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#cfd8e6] hover:shadow-[0_18px_42px_rgba(14,34,69,0.07)]"
          >
            <Link
              href={`/services/${svc.slug}`}
              className="relative block aspect-[16/10] overflow-hidden bg-[#f3efe8]"
            >
              <img
                src={svc.image}
                alt={svc.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0e2245] shadow-sm backdrop-blur-sm">
                <ServiceIcon name={svc.icon} className="h-3.5 w-3.5 text-[#1e4ed8]" />
                {svc.pillar}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-bold tracking-tight text-[#0e2245]">
                <Link
                  href={`/services/${svc.slug}`}
                  className="transition hover:text-[#1e4ed8]"
                >
                  {svc.shortTitle}
                </Link>
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                {svc.shortDescription}
              </p>

              <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                {svc.highlights.slice(0, 2).map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-[#364763]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4892a]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-2">
                <Link
                  href={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4ed8] transition hover:text-[#0e2245]"
                >
                  {svc.ctaLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
