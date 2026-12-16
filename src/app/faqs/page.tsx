import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { fullFaqs } from "@/data/faqs";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs)",
  description:
    "Answers to common questions about SAB KA HUB DIGITAL WORLD's digital marketing, SEO, Local SEO, AI SEO & GEO, Google Ads, website development, and graphic design services.",
};

export default function FaqsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: fullFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-22">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
            Help &amp; Clarity
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
            Frequently Asked{" "}
            <span className="font-serif font-normal italic text-[var(--accent)]">
              Questions
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
            Find clear answers about our digital marketing, SEO, AI SEO &amp;
            GEO, Google &amp; Meta Ads, website development, and branding
            services.
          </p>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <FaqAccordion items={fullFaqs} showCategoryFilter={true} />

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[var(--primary)]">
                Still Have a Question About Your Project?
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Reach out to our team for scope, timeline, or custom proposal
                details.
              </p>
            </div>
            <Link
              href="/contact-us#quote"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
            >
              Ask Our Team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
