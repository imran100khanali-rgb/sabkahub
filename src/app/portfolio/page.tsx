import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { clientLogos } from "@/data/clients";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Portfolio — 18 Selected Client Websites",
  description:
    "Explore 18 website design and development projects by SAB KA HUB DIGITAL WORLD across solar energy, FMCG, education, hospitality, manufacturing, technology, and nonprofits.",
};

const workflowSteps = [
  {
    step: "01",
    title: "Understand & Plan",
    desc: "We discuss your business, target customers, required pages, features, references, and project scope.",
  },
  {
    step: "02",
    title: "Design the Experience",
    desc: "We organize the page structure, visual direction, navigation, and key enquiry paths for your audience.",
  },
  {
    step: "03",
    title: "Develop & Optimize",
    desc: "We build the website with responsive layouts, clean code, content structure, and technical SEO foundations.",
  },
  {
    step: "04",
    title: "Review & Launch",
    desc: "We verify every page across desktop and mobile screens, refine details, and prepare for launch.",
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              Our Selected Work
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
              Website Design &amp; Development{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                Portfolio
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Explore all 18 selected website projects created by SAB KA HUB
              DIGITAL WORLD for organizations in Ajmer, Jaipur, Rajasthan, and
              beyond—spanning business websites, e-commerce, education,
              hospitality, manufacturing, technology, and nonprofits.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Customised to each business",
                "Mobile-responsive design",
                "SEO-aware structure",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold text-[var(--primary)]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <PortfolioGrid showSearch={true} />
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-20">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                How We Work
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[var(--primary)]">
                A Clear Process for Your Website Project
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {workflowSteps.map((w) => (
                <div
                  key={w.step}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <span className="font-serif text-xl font-semibold italic text-[var(--secondary)]">
                    {w.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[var(--primary)]">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Trusted Clients Logo Grid */}
      <section className="bg-[var(--surface)] py-20">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Trusted Clients
                </p>
                <h2 className="mt-2 text-3xl font-bold text-[var(--primary)]">
                  Clients Across Industries
                </h2>
              </div>
              <Link
                href="/contact-us#quote"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
              >
                Start Your Website Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
              {clientLogos.map((c) => (
                <div
                  key={c.name}
                  className="flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 text-center"
                >
                  <div className="flex h-16 w-full items-center justify-center rounded-xl bg-white p-2">
                    <img
                      src={c.logo}
                      alt={c.name}
                      className="max-h-12 w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-2.5 text-xs font-semibold text-[var(--primary)]">
                    {c.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
