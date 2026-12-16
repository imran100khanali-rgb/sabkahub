"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { servicePillars, services, type ServicePillar } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServicesShowcase() {
  const [activePillar, setActivePillar] = useState<"All" | ServicePillar>("All");

  const visibleServices = useMemo(
    () =>
      activePillar === "All"
        ? services
        : services.filter((s) => s.pillar === activePillar),
    [activePillar]
  );

  const [hoveredSlug, setHoveredSlug] = useState<string>(services[0].slug);

  const activeService =
    visibleServices.find((s) => s.slug === hoveredSlug) || visibleServices[0];

  return (
    <div>
      {/* Pillar Filter Bar */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
        <button
          type="button"
          onClick={() => {
            setActivePillar("All");
            setHoveredSlug(services[0].slug);
          }}
          className={`rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm ${
            activePillar === "All"
              ? "bg-[var(--accent)] text-white shadow-xs"
              : "border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] hover:border-[var(--accent)]"
          }`}
        >
          All Services ({services.length})
        </button>
        {servicePillars.map((pillar) => {
          const active = activePillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => {
                setActivePillar(pillar.id);
                const first = services.find((s) => s.pillar === pillar.id);
                if (first) setHoveredSlug(first.slug);
              }}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm ${
                active
                  ? "bg-[var(--accent)] text-white shadow-xs"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] hover:border-[var(--accent)]"
              }`}
            >
              {pillar.title}
            </button>
          );
        })}
      </div>

      {/* Aligned Split: Numbered Service Rows + Sticky Studio Preview */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Crisp Aligned Numbered Service Rows */}
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] lg:col-span-7">
          {visibleServices.map((svc, idx) => {
            const isActive = activeService?.slug === svc.slug;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <div
                key={svc.slug}
                onMouseEnter={() => setHoveredSlug(svc.slug)}
                onFocus={() => setHoveredSlug(svc.slug)}
                className={`group relative flex items-center justify-between gap-4 border-l-4 px-5 py-4 transition-all sm:px-6 sm:py-5 ${
                  isActive
                    ? "border-l-[var(--accent)] bg-[var(--bg)]"
                    : "border-l-transparent hover:border-l-[var(--secondary)] hover:bg-[var(--bg)]/60"
                }`}
              >
                <div className="flex min-w-0 items-start gap-4">
                  <span
                    className={`mt-0.5 w-6 shrink-0 font-serif text-base font-bold italic tabular-nums ${
                      isActive
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {num}
                  </span>

                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? "border-[var(--accent)]/30 bg-[var(--accent)] text-white"
                        : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--accent)]"
                    }`}
                  >
                    <ServiceIcon name={svc.icon} className="h-4 w-4" />
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base font-bold tracking-tight text-[var(--primary)] sm:text-lg">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="hover:text-[var(--accent)]"
                      >
                        {svc.shortTitle}
                      </Link>
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {svc.shortDescription}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/services/${svc.slug}`}
                  aria-label={`Explore ${svc.shortTitle}`}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Editorial Service Preview Card */}
        {activeService && (
          <aside className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)]">
              <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)]">
                <img
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.title}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 px-3 py-1 text-[11px] font-semibold text-[var(--primary)] backdrop-blur-sm">
                  <ServiceIcon
                    name={activeService.icon}
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                  />
                  {activeService.pillar}
                </span>
              </div>

              <div className="p-7">
                <p className="font-serif text-base italic text-[var(--secondary)]">
                  {activeService.tagline}
                </p>
                <h4 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--primary)]">
                  {activeService.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {activeService.overview}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5">
                  {activeService.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-xs font-medium text-[var(--text)]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
                  >
                    {activeService.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
