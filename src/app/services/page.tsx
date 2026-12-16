import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicePillars, services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Services — Digital Marketing, Web Development & Design",
  description:
    "Explore full-service SEO, Local SEO, AI SEO & GEO, Social Media Marketing, Google Ads, WordPress & E-commerce Website Development, Logo Design, Branding, Video Editing & Content Marketing.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-[#e7e1d6] bg-[#faf8f4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
              Our Services
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#0e2245] sm:text-5xl">
              Professional Digital Solutions &amp;{" "}
              <span className="font-serif font-normal italic text-[#1e4ed8]">
                Growth-Driven Services
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#364763] sm:text-lg">
              SAB KA HUB DIGITAL WORLD brings digital marketing, search
              optimization, website engineering, graphic branding, and video
              content together under one roof—tailored for businesses in Ajmer,
              Jaipur, across India, and international markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact-us#quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
              >
                Get a Free Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#cfc6b8] bg-white px-7 py-3.5 text-sm font-semibold text-[#0e2245] hover:border-[#0e2245]"
              >
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grouped by Pillar */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6">
          {servicePillars.map((pillar, idx) => {
            const items = services.filter((s) => pillar.slugs.includes(s.slug));
            return (
              <div key={pillar.id}>
                <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#e7e1d6] pb-6 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <span className="font-serif text-lg font-semibold italic text-[#d4892a]">
                      0{idx + 1} · Pillar
                    </span>
                    <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0e2245]">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-base text-[#475569]">
                      {pillar.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((svc) => (
                    <article
                      key={svc.slug}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7e1d6] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(14,34,69,0.07)]"
                    >
                      <Link
                        href={`/services/${svc.slug}`}
                        className="block aspect-[16/10] overflow-hidden bg-[#faf8f4]"
                      >
                        <img
                          src={svc.image}
                          alt={svc.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#faf8f4] text-[#1e4ed8] ring-1 ring-[#e7e1d6]">
                            <ServiceIcon name={svc.icon} className="h-4 w-4" />
                          </span>
                          <h3 className="text-lg font-bold text-[#0e2245]">
                            <Link
                              href={`/services/${svc.slug}`}
                              className="hover:text-[#1e4ed8]"
                            >
                              {svc.title}
                            </Link>
                          </h3>
                        </div>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569]">
                          {svc.shortDescription}
                        </p>

                        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                          {svc.highlights.slice(0, 2).map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2 text-xs text-[#364763]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4892a]" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5">
                          <Link
                            href={`/services/${svc.slug}`}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4ed8] hover:text-[#0e2245]"
                          >
                            {svc.ctaLabel}
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
