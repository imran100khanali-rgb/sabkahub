import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { servicePillars, services } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Services — Digital Marketing, Web Development & Design",
  description:
    "Explore full-service SEO, Local SEO, AI SEO & GEO, Social Media Marketing, Google Ads, WordPress & E-commerce Website Development, Logo Design, Branding, Video Editing & Content Marketing.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              Our Services
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
              Professional Digital Solutions &amp;{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                Growth-Driven Services
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              SAB KA HUB DIGITAL WORLD brings digital marketing, search
              optimization, website engineering, graphic branding, and video
              content together under one roof—tailored for businesses in Ajmer,
              Jaipur, across India, and international markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact-us#quote"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
              >
                Get a Free Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-3.5 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)]"
              >
                WhatsApp Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6">
          {servicePillars.map((pillar, idx) => {
            const items = services.filter((s) => pillar.slugs.includes(s.slug));
            return (
              <Reveal key={pillar.id}>
                <div>
                  <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                      <span className="font-serif text-lg font-semibold italic text-[var(--secondary)]">
                        0{idx + 1} · Pillar
                      </span>
                      <h2 className="mt-1 text-3xl font-bold tracking-tight text-[var(--primary)]">
                        {pillar.title}
                      </h2>
                      <p className="mt-2 text-base text-[var(--text-muted)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((svc) => (
                      <article
                        key={svc.slug}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card)]"
                      >
                        <Link
                          href={`/services/${svc.slug}`}
                          className="block aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)]"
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
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                              <ServiceIcon
                                name={svc.icon}
                                className="h-4 w-4"
                              />
                            </span>
                            <h3 className="text-lg font-bold text-[var(--primary)]">
                              <Link
                                href={`/services/${svc.slug}`}
                                className="hover:text-[var(--accent)]"
                              >
                                {svc.title}
                              </Link>
                            </h3>
                          </div>

                          <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                            {svc.shortDescription}
                          </p>

                          <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4">
                            {svc.highlights.slice(0, 2).map((h) => (
                              <li
                                key={h}
                                className="flex items-start gap-2 text-xs text-[var(--text)]"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--secondary)]" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5">
                            <Link
                              href={`/services/${svc.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--secondary)]"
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
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
