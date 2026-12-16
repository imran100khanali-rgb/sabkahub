import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Globe2,
  Award,
  Users,
} from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us & Our Story",
  description:
    "Learn about SAB KA HUB DIGITAL WORLD—founded in 2021 by Asleem Mohammad in Ajmer, Rajasthan. Serving Ajmer, Jaipur, India, and international markets with Digital Marketing, Web Development, Branding & Video.",
};

const values = [
  "Skills are more powerful than degrees",
  "Consistency creates sustainable digital growth",
  "Digital platforms create global opportunities from anywhere",
  "Real growth comes from solving real business problems",
];

const teamDisciplines = [
  "Digital Marketing & Performance Strategists",
  "Technical & Local SEO / GEO Specialists",
  "Full-Stack & WordPress Web Developers",
  "Brand Identity & Graphic Designers",
  "UGC Content Creators & Video Editors",
];

export default function AboutUsPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="border-b border-[#e7e1d6] bg-[#faf8f4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                About SAB KA HUB DIGITAL WORLD
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#0e2245] sm:text-5xl">
                Empowering Businesses with Digital Excellence{" "}
                <span className="font-serif font-normal italic text-[#1e4ed8]">
                  Since 2021.
                </span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[#364763] sm:text-lg">
                SAB KA HUB DIGITAL WORLD is a Govt. Certified Digital Marketing,
                Web Development, Graphic Designing, UGC Content, and Video
                Editing Agency based in Ajmer and Jaipur, Rajasthan—partnering
                with businesses across India and international markets.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {siteConfig.trustIndicators.map((t) => (
                  <div
                    key={t.label}
                    className="rounded-2xl border border-[#e7e1d6] bg-white p-4"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b]">
                      {t.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0e2245]">
                      {t.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#e7e1d6] bg-white p-2.5 shadow-sm">
                <img
                  src="/images/about/team-collab.jpg"
                  alt="SAB KA HUB DIGITAL WORLD creative and strategy team"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story: Journey of Asleem Mohammad */}
      <section className="border-b border-slate-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
              Our Story
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
              Journey of Asleem Mohammad, Founder of SAB KA HUB
            </h2>
          </div>

          <div className="space-y-10 border-l-2 border-[#e7e1d6] pl-6 sm:pl-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1e4ed8]">
                01 · From Challenges to Opportunities
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#0e2245]">
                Finding a Scalable Path During COVID-19
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                During the challenging period of COVID-19, when opportunities were
                limited, founder <strong>Asleem Mohammad</strong> was a college
                student searching for ways to support himself and build a
                long-term future. While working as a part-time cashier at D-Mart
                to manage daily expenses, he realized that traditional roles alone
                could not offer sustainable growth—sparking a determination to
                build a skill-driven digital career.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1e4ed8]">
                02 · Self-Learning &amp; Multidisciplinary Craft
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#0e2245]">
                Mastering Design, Web Development, SEO &amp; Video
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                Beginning with a YouTube channel that introduced him to digital
                content and online business, Asleem built practical expertise
                across Graphic Design (from thumbnails to full brand identity and
                packaging), responsive Website Development, SEO &amp; Local SEO,
                and Video Editing for educational platforms and commercial brands.
              </p>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1e4ed8]">
                03 · From Freelancer to Full-Service Agency
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#0e2245]">
                Expanding Across Ajmer, Jaipur, India &amp; Global Markets
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                As client demand grew, freelance projects evolved into{" "}
                <strong>SAB KA HUB DIGITAL WORLD</strong>—established in 2021 in
                Ajmer, Rajasthan and now operating across both Ajmer and Jaipur.
                Today the agency serves businesses across India as well as
                international markets including Dubai and the Bahamas across
                education, hospitality, manufacturing, FMCG, technology, and
                nonprofit sectors.
              </p>
            </div>
          </div>

          {/* Core Beliefs */}
          <div className="mt-14 rounded-3xl border border-[#e7e1d6] bg-[#faf8f4] p-8 sm:p-10">
            <h3 className="text-xl font-bold text-[#0e2245]">
              Our Founding Principles
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {values.map((v) => (
                <div
                  key={v}
                  className="flex items-start gap-2.5 rounded-xl bg-white p-4 text-sm font-medium text-[#0e2245] ring-1 ring-[#e7e1d6]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d4892a]" />
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team & Locations */}
      <section className="bg-[#faf8f4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#e7e1d6] bg-white p-8 lg:col-span-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff4ff] text-[#1e4ed8]">
                <Users className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#0e2245]">
                Collaborative Specialist Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Under the leadership of Asleem Mohammad, our multidisciplinary
                team ensures connected, accountable delivery across every
                channel:
              </p>
              <ul className="mt-5 space-y-2.5">
                {teamDisciplines.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#0e2245]"
                  >
                    <Award className="h-4 w-4 text-[#d4892a]" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#e7e1d6] bg-white p-8 lg:col-span-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#faf8f4] text-[#d4892a]">
                <Globe2 className="h-5 w-5" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#0e2245]">
                Offices &amp; Global Reach
              </h2>
              <div className="mt-5 space-y-4">
                {siteConfig.offices.map((o) => (
                  <div
                    key={o.city}
                    className="rounded-2xl border border-[#e7e1d6] bg-[#faf8f4] p-4"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e2245]">
                      <MapPin className="h-3.5 w-3.5 text-[#1e4ed8]" />
                      {o.label}
                    </div>
                    <p className="mt-1 text-sm text-[#475569]">{o.address}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact-us#quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
                >
                  Work With Our Team
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-[#dfd8cc] px-6 py-3 text-sm font-semibold text-[#0e2245] hover:bg-[#faf8f4]"
                >
                  Explore Portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
