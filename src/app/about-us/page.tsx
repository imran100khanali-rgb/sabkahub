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
import { Reveal } from "@/components/Reveal";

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
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                About SAB KA HUB DIGITAL WORLD
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl lg:text-[3.25rem]">
                Empowering Businesses with Digital Excellence{" "}
                <span className="font-serif font-normal italic text-[var(--accent)]">
                  Since 2021.
                </span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                SAB KA HUB DIGITAL WORLD is a Govt. Certified Digital Marketing,
                Web Development, Graphic Designing, UGC Content, and Video
                Editing Agency based in Ajmer and Jaipur, Rajasthan—partnering
                with businesses across India and international markets.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {siteConfig.trustIndicators.map((t) => (
                  <div
                    key={t.label}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {t.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[var(--primary)]">
                      {t.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow-card)]">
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
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                Our Story
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                Journey of Asleem Mohammad, Founder of SAB KA HUB
              </h2>
            </div>

            <div className="space-y-10 border-l-2 border-[var(--border)] pl-6 sm:pl-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  01 · From Challenges to Opportunities
                </span>
                <h3 className="mt-2 text-xl font-bold text-[var(--primary)]">
                  Finding a Scalable Path During COVID-19
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  During the challenging period of COVID-19, when opportunities
                  were limited, founder{" "}
                  <strong className="text-[var(--primary)]">
                    Asleem Mohammad
                  </strong>{" "}
                  was a college student searching for ways to support himself and
                  build a long-term future. While working as a part-time cashier
                  at D-Mart to manage daily expenses, he realized that
                  traditional roles alone could not offer sustainable
                  growth—sparking a determination to build a skill-driven
                  digital career.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  02 · Self-Learning &amp; Multidisciplinary Craft
                </span>
                <h3 className="mt-2 text-xl font-bold text-[var(--primary)]">
                  Mastering Design, Web Development, SEO &amp; Video
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  Beginning with a YouTube channel that introduced him to
                  digital content and online business, Asleem built practical
                  expertise across Graphic Design (from thumbnails to full brand
                  identity and packaging), responsive Website Development, SEO
                  &amp; Local SEO, and Video Editing for educational platforms
                  and commercial brands.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                  03 · From Freelancer to Full-Service Agency
                </span>
                <h3 className="mt-2 text-xl font-bold text-[var(--primary)]">
                  Expanding Across Ajmer, Jaipur, India &amp; Global Markets
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  As client demand grew, freelance projects evolved into{" "}
                  <strong className="text-[var(--primary)]">
                    SAB KA HUB DIGITAL WORLD
                  </strong>
                  —established in 2021 in Ajmer, Rajasthan and now operating
                  across both Ajmer and Jaipur. Today the agency serves
                  businesses across India as well as international markets
                  including Dubai and the Bahamas across education, hospitality,
                  manufacturing, FMCG, technology, and nonprofit sectors.
                </p>
              </div>
            </div>

            {/* Core Beliefs */}
            <div className="mt-14 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8 sm:p-10">
              <h3 className="text-xl font-bold text-[var(--primary)]">
                Our Founding Principles
              </h3>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {values.map((v) => (
                  <div
                    key={v}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm font-medium text-[var(--primary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--secondary)]" />
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Team & Locations */}
      <section className="bg-[var(--bg)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 lg:col-span-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                  <Users className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[var(--primary)]">
                  Collaborative Specialist Team
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  Under the leadership of Asleem Mohammad, our
                  multidisciplinary team ensures connected, accountable delivery
                  across every channel:
                </p>
                <ul className="mt-5 space-y-2.5">
                  {teamDisciplines.map((d) => (
                    <li
                      key={d}
                      className="flex items-center gap-2.5 text-sm font-medium text-[var(--primary)]"
                    >
                      <Award className="h-4 w-4 text-[var(--secondary)]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 lg:col-span-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--secondary)]/12 text-[var(--secondary)]">
                  <Globe2 className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[var(--primary)]">
                  Offices &amp; Global Reach
                </h2>
                <div className="mt-5 space-y-4">
                  {siteConfig.offices.map((o) => (
                    <div
                      key={o.city}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                        <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {o.label}
                      </div>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        {o.address}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact-us#quote"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
                  >
                    Work With Our Team
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-6 py-3 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)]"
                  >
                    Explore Portfolio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
