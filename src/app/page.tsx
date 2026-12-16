import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  Globe2,
  Compass,
  Layers,
  Award,
  Clock,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { clientLogos } from "@/data/clients";
import { blogPosts } from "@/data/blog";
import { homeFaqs } from "@/data/faqs";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactEnquiryBuilder } from "@/components/ContactEnquiryBuilder";
import { Reveal } from "@/components/Reveal";

const whyChooseItems = [
  {
    number: "01",
    title: "AI-Powered Digital Solutions",
    description:
      "AI-assisted marketing workflows, content optimization, and structured digital strategies designed to support smarter business decisions.",
    icon: Compass,
  },
  {
    number: "02",
    title: "SEO, AI SEO & GEO",
    description:
      "Improve organic search visibility through keyword research, technical SEO, Local SEO, structured data, and Generative Engine Optimization.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Professional Web Development",
    description:
      "Responsive, user-friendly, and SEO-conscious business, corporate, WordPress, and e-commerce websites tailored to your goals.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Creative Branding & Graphic Design",
    description:
      "Establish a consistent brand identity with custom logo design, social media creatives, brochures, packaging, and marketing graphics.",
    icon: Award,
  },
  {
    number: "05",
    title: "Local Expertise, Global Standards",
    description:
      "Based in Ajmer & Jaipur, Rajasthan—serving businesses across India and international clients in Dubai, the Bahamas, and global markets.",
    icon: MapPin,
  },
  {
    number: "06",
    title: "Govt. Certified & Accountable",
    description:
      "Officially registered and certified agency offering clear communication, defined deliverables, transparent pricing, and dedicated support.",
    icon: ShieldCheck,
  },
];

const industriesServed = [
  "Education & Coaching Institutes",
  "Hotels, Resorts & Hospitality",
  "Manufacturing & Industrial B2B",
  "Technology, SaaS & IT Services",
  "Solar & Renewable Energy",
  "Food, FMCG & Retail Brands",
  "Nonprofit & Community Foundations",
  "Real Estate, Interiors & Architecture",
];

export default function HomePage() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <>
      {/* B. HERO SECTION — Balanced Studio Bento & Editorial Impact */}
      <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left Editorial Column */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--primary)] shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-[var(--secondary)]" />
                  Govt. Certified · Ajmer &amp; Jaipur · Est.{" "}
                  {siteConfig.established}
                </div>

                <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[var(--primary)] sm:text-5xl lg:text-[3.65rem]">
                  Smart Digital Solutions for Businesses{" "}
                  <span className="font-serif font-normal italic text-[var(--accent)]">
                    Ready to Grow.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-[1.0625rem]">
                  SAB KA HUB DIGITAL WORLD unites strategic digital marketing,
                  website engineering, brand identity, and video production—built
                  for businesses in Ajmer, Jaipur, India, and international
                  markets.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact-us#quote"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[var(--accent-hover)]"
                  >
                    Get a Free Quote
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Explore Services
                  </Link>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-[var(--primary)] hover:text-[var(--accent)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--secondary)]" />
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              {/* Aligned 4-Column Trust Indicators */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-4">
                {siteConfig.trustIndicators.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3"
                  >
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs font-bold text-[var(--primary)] sm:text-sm">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Studio Bento Stack */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* Primary Studio Frame */}
              <div className="flex-1 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-[var(--shadow-card)]">
                <div className="relative h-full min-h-[240px] overflow-hidden rounded-2xl bg-[var(--surface-elevated)]">
                  <img
                    src="/images/hero/agency-studio.jpg"
                    alt="SAB KA HUB DIGITAL WORLD creative agency studio workspace"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/20 bg-[#14213D]/85 px-4 py-2.5 text-xs text-white backdrop-blur-md">
                    <span className="font-semibold">
                      Ajmer · Jaipur · Global Delivery
                    </span>
                    <span className="rounded-full bg-[#FF7849] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Studio
                    </span>
                  </div>
                </div>
              </div>

              {/* Dual Aligned Bento Highlight Cards */}
              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/portfolio"
                  className="group flex flex-col justify-between rounded-2xl bg-[#14213D] p-5 text-white shadow-sm transition hover:-translate-y-0.5 dark:border dark:border-[var(--border)] dark:bg-[#191F2B]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold italic text-[#FF956F]">
                      18+
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-bold">Live Client Websites</p>
                    <p className="mt-0.5 text-xs text-white/70">
                      Explore real projects
                    </p>
                  </div>
                </Link>

                <Link
                  href="#services"
                  className="group flex flex-col justify-between rounded-2xl bg-[#315CFF] p-5 text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#2248D8]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold italic">
                      14
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-bold">Growth Services</p>
                    <p className="mt-0.5 text-xs text-white/85">
                      SEO · Web · Branding · Ads
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kinetic Brand Marquee Strip */}
      <div className="overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] py-4">
        <div className="animate-logo-marquee flex items-center gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {[...clientLogos, ...clientLogos].map((c, idx) => (
            <span
              key={`${c.name}-${idx}`}
              className="inline-flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--secondary)]" />
              <span className="text-[var(--primary)]">{c.name}</span>
              <span className="text-[11px] opacity-70">({c.sector})</span>
            </span>
          ))}
        </div>
      </div>

      {/* C. ABOUT SAB KA HUB — Aligned Editorial Split */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Visual Column */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                <div className="flex-1 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-2.5">
                  <img
                    src="/images/about/team-collab.jpg"
                    alt="SAB KA HUB DIGITAL WORLD team collaborating on branding and web strategy"
                    className="h-full min-h-[280px] w-full rounded-2xl object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-6 py-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                    Founded by {siteConfig.founder}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--primary)]">
                    Serving Ajmer, Jaipur, India, Dubai &amp; Bahamas
                  </p>
                </div>
              </div>

              {/* Right Storytelling Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                    About SAB KA HUB
                  </p>
                  <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                    Empowering Businesses with Digital Excellence{" "}
                    <span className="font-serif font-normal italic text-[var(--accent)]">
                      Since 2021.
                    </span>
                  </h2>

                  <p className="mt-5 text-base leading-relaxed text-[var(--text)] opacity-90">
                    <strong>SAB KA HUB DIGITAL WORLD</strong> is a professional
                    Digital Marketing, Web Development, Graphic Designing, UGC
                    Content, and Video Editing Agency based in{" "}
                    <strong>Ajmer and Jaipur, Rajasthan</strong>, serving
                    businesses across India and international markets.
                  </p>
                  <p className="mt-3.5 text-base leading-relaxed text-[var(--text-muted)]">
                    Built on hands-on craftsmanship and strategic clarity, our
                    team connects SEO, paid campaigns, custom web architecture,
                    and visual storytelling into one accountable digital growth
                    partner.
                  </p>

                  {/* Aligned 2x2 Capability Grid */}
                  <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      "SEO, Local SEO, Google Ads & AI SEO / GEO",
                      "Business, WordPress & E-commerce Websites",
                      "Logo Design, Brand Identity & Packaging",
                      "UGC Content, Reels & Promotional Videos",
                    ].map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3.5 text-sm font-medium text-[var(--primary)]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Aligned Stat Strip + Actions */}
                <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="font-serif text-3xl font-bold italic text-[var(--primary)]">
                        2021
                      </span>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Established
                      </p>
                    </div>
                    <div className="h-9 w-px bg-[var(--border)]" />
                    <div>
                      <span className="font-serif text-3xl font-bold italic text-[var(--accent)]">
                        02
                      </span>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Offices
                      </p>
                    </div>
                    <div className="h-9 w-px bg-[var(--border)]" />
                    <div>
                      <span className="font-serif text-3xl font-bold italic text-[var(--secondary)]">
                        8+
                      </span>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Industries
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/about-us"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
                    >
                      Read Our Story
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* D. SERVICES — Numbered Rows & Sticky Studio Preview */}
      <section
        id="services"
        className="border-b border-[var(--border)] bg-[var(--bg)] py-20 lg:py-24"
      >
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Our Digital Growth Solutions
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                  Complete Digital Marketing, Web &amp; Creative Capabilities
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Explore All 14 Services
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ServicesShowcase />
          </div>
        </Reveal>
      </section>

      {/* F. PORTFOLIO / OUR WORK — Precision-Aligned Browser Cards */}
      <section
        id="portfolio"
        className="border-b border-[var(--border)] bg-[var(--surface)] py-20 lg:py-24"
      >
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Selected Website Projects
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                  Websites We&apos;ve Helped{" "}
                  <span className="font-serif font-normal italic text-[var(--accent)]">
                    Bring to Life
                  </span>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                  Explore all 18 real client websites built by SAB KA HUB DIGITAL
                  WORLD across solar energy, FMCG, education, hospitality,
                  manufacturing, technology, and community sectors.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
              >
                Full Portfolio Page
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <PortfolioGrid showSearch={true} />
          </div>
        </Reveal>
      </section>

      {/* E. WHY CHOOSE US — Contrast Navy Manifesto + 2x3 Equal-Height Bento */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              {/* Left High-Contrast Manifesto Card */}
              <div className="flex flex-col justify-between rounded-3xl bg-[#14213D] p-8 text-white shadow-[var(--shadow-card)] dark:border dark:border-[var(--border)] dark:bg-[#191F2B] lg:col-span-4 lg:p-10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF956F]">
                    Why Choose Us
                  </p>
                  <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white">
                    One Studio. Connected Digital Execution.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                    Rather than splitting your brand across disconnected
                    freelancers, SAB KA HUB aligns your visual identity, website
                    architecture, SEO, and paid campaigns around measurable
                    business growth.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    Start a Conversation
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Ajmer · Jaipur · India &amp; Worldwide
                  </p>
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#315CFF] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2248D8]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>

              {/* Right 2x3 Equal-Height Bento Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
                {whyChooseItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.number}
                      className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-soft)]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-serif text-xl font-bold italic text-[var(--secondary)]">
                            {item.number}
                          </span>
                        </div>
                        <h3 className="mt-5 text-lg font-bold text-[var(--primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* G & I. CLIENT SHOWCASE & INDUSTRIES SERVED */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Trusted Clients &amp; Partnerships
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                  Brands &amp; Organizations We&apos;ve Partnered With
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                From Ajmer and Jaipur to nationwide and international clients,
                we support growing businesses across digital marketing, web
                engineering, and creative design.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {clientLogos.map((client) => (
                <div
                  key={client.name}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 text-center hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex h-20 w-full items-center justify-center rounded-xl bg-white p-2.5">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-3 line-clamp-1 text-xs font-semibold text-[var(--primary)]">
                    {client.name}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)]">
                    {client.sector}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-md">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                    Cross-Industry Experience
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[var(--primary)]">
                    Tailored Digital Work Across 8+ Sectors
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Every project is built around its industry&apos;s customer
                    journey, compliance needs, and local or global search
                    demand.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 lg:max-w-xl lg:justify-end">
                  {industriesServed.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--primary)]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* H. BLOG & INSIGHTS — Aligned 3-Column Editorial Magazine Grid */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Blog &amp; Insights
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                  Practical Guides &amp; Agency Perspectives
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--secondary)]"
              >
                Read All {blogPosts.length} Articles
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {latestPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-[var(--shadow-card)]"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-[var(--surface-elevated)]"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--accent)]">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {post.formattedDate}
                      </span>
                    </div>
                    <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug text-[var(--primary)]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[var(--accent)]"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 border-t border-[var(--border)] pt-4">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--accent)]"
                      >
                        Read Article
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* J. FAQ SECTION */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Frequently Asked Questions
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                  Clarity Before You Start
                </h2>
              </div>
              <Link
                href="/faqs"
                className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--secondary)]"
              >
                View All FAQs →
              </Link>
            </div>

            <FaqAccordion items={homeFaqs} />
          </div>
        </Reveal>
      </section>

      {/* K. CONTACT SECTION */}
      <section className="bg-[var(--bg)] py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                  Contact Our Team
                </p>
                <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
                  Let&apos;s Build Your Next Digital Chapter.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                  Have a project in mind? Share what you want to build, improve,
                  or promote—or reach out directly via phone, WhatsApp, or
                  email.
                </p>

                <div className="mt-7 space-y-3.5">
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Call Our Team
                        </p>
                        <p className="text-base font-bold text-[var(--primary)]">
                          {siteConfig.phone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>

                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-emerald-600"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                        <MessageCircle className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          WhatsApp
                        </p>
                        <p className="text-base font-bold text-[var(--primary)]">
                          Chat with our team
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>

                  <a
                    href={siteConfig.emailHref}
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--secondary)]/15 text-[var(--secondary)]">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Email Us
                        </p>
                        <p className="text-base font-bold text-[var(--primary)]">
                          {siteConfig.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {siteConfig.offices.map((o) => (
                    <div
                      key={o.city}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                        {o.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {o.address}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactEnquiryBuilder />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
