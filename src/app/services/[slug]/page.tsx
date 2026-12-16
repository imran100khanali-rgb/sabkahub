import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.title} in Ajmer & Jaipur`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = services
    .filter((s) => s.pillar === service.pillar && s.slug !== service.slug)
    .slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: ["Ajmer", "Jaipur", "Rajasthan", "India", "Worldwide"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary)]">
                <ServiceIcon
                  name={service.icon}
                  className="h-4 w-4 text-[var(--accent)]"
                />
                {service.pillar}
              </div>

              <h1 className="mt-5 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 font-serif text-xl italic text-[var(--accent)]">
                {service.tagline}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact-us#quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
                >
                  {service.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)]"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp Our Team
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow-card)]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Deliverables */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                Why It Matters
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--primary)]">
                Key Capabilities &amp; Standards
              </h2>
              <ul className="mt-6 space-y-3">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-sm font-medium text-[var(--primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                Scope &amp; Deliverables
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--primary)]">
                What&apos;s Included
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {service.deliverables.map((d, idx) => (
                  <div
                    key={d.title}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 hover:border-[var(--accent)]/50"
                  >
                    <span className="font-serif text-lg font-semibold italic text-[var(--secondary)]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[var(--primary)]">
                      {d.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {d.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              Our Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[var(--primary)]">
              How We Deliver {service.shortTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <span className="inline-block rounded-full bg-[var(--accent)]/12 px-3 py-1 text-xs font-bold text-[var(--accent)]">
                  Step {step.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[var(--primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs + CTA */}
      <section className="bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {service.faqs.length > 0 && (
            <div className="mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                Questions &amp; Answers
              </p>
              <h2 className="mt-2 mb-8 text-3xl font-bold text-[var(--primary)]">
                {service.shortTitle} FAQs
              </h2>
              <FaqAccordion
                items={service.faqs.map((f) => ({
                  ...f,
                  category: "General",
                }))}
              />
            </div>
          )}

          {/* Direct Consultation Card */}
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h3 className="text-2xl font-bold text-[var(--primary)]">
                  Ready to Discuss Your {service.shortTitle} Goals?
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Serving businesses in Ajmer, Jaipur, across India, and global
                  markets. Get a custom scope and timeline from SAB KA HUB.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--primary)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  {siteConfig.phone}
                </a>
                <Link
                  href="/contact-us#quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
                >
                  Get a Free Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Related Services */}
          {related.length > 0 && (
            <div className="mt-16 border-t border-[var(--border)] pt-12">
              <h3 className="text-xl font-bold text-[var(--primary)]">
                Related {service.pillar} Services
              </h3>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 hover:border-[var(--accent)]"
                  >
                    <p className="text-base font-bold text-[var(--primary)]">
                      {r.shortTitle}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {r.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
