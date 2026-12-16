import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { clientLogos } from "@/data/clients";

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
      <section className="border-b border-[#e7e1d6] bg-[#faf8f4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
              Our Selected Work
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#0e2245] sm:text-5xl">
              Website Design &amp; Development{" "}
              <span className="font-serif font-normal italic text-[#1e4ed8]">
                Portfolio
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#364763] sm:text-lg">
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd8cc] bg-white px-4 py-1.5 text-xs font-semibold text-[#0e2245]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1e4ed8]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <PortfolioGrid showSearch={true} />
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-[#e7e1d6] bg-[#faf8f4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#0e2245]">
              A Clear Process for Your Website Project
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((w) => (
              <div
                key={w.step}
                className="rounded-2xl border border-[#e7e1d6] bg-white p-6"
              >
                <span className="font-serif text-xl font-semibold italic text-[#d4892a]">
                  {w.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0e2245]">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {w.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Clients Logo Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Trusted Clients
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#0e2245]">
                Clients Across Industries
              </h2>
            </div>
            <Link
              href="/contact-us#quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1e4ed8]"
            >
              Start Your Website Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
            {clientLogos.map((c) => (
              <div
                key={c.name}
                className="flex flex-col items-center justify-center rounded-2xl border border-[#e7e1d6] bg-[#faf8f4]/50 p-4 text-center"
              >
                <img
                  src={c.logo}
                  alt={c.name}
                  className="h-14 w-auto object-contain"
                  loading="lazy"
                />
                <p className="mt-2.5 text-xs font-semibold text-[#0e2245]">
                  {c.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
