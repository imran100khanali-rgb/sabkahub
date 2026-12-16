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
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#e7e1d6] bg-[#faf8f4]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd8cc] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0e2245]">
                <span className="h-2 w-2 rounded-full bg-[#d4892a]" />
                Govt. Certified · Ajmer &amp; Jaipur · Est. {siteConfig.established}
              </div>

              <h1 className="mt-6 text-4xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0e2245] sm:text-5xl lg:text-[3.35rem]">
                Smart Digital Solutions for Businesses{" "}
                <span className="font-serif font-normal italic text-[#1e4ed8]">
                  Ready to Grow.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#364763] sm:text-lg">
                SAB KA HUB DIGITAL WORLD delivers strategic digital marketing,
                website design &amp; development, creative graphic branding, and
                video production—helping businesses in Ajmer, Jaipur, India, and
                global markets build an authoritative online presence.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us#quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e4ed8] hover:shadow-md"
                >
                  Get a Free Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#cfc6b8] bg-white px-7 py-3.5 text-sm font-semibold text-[#0e2245] transition hover:border-[#0e2245] hover:bg-[#f3efe8]"
                >
                  Explore Our Services
                </Link>
              </div>

              {/* Verified Trust Indicators */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#e7e1d6] pt-7 sm:grid-cols-4">
                {siteConfig.trustIndicators.map((item) => (
                  <div key={item.label}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#0e2245]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Editorial Studio Composition */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl border border-[#e7e1d6] bg-white p-3 shadow-[0_24px_60px_rgba(14,34,69,0.08)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f3efe8]">
                  <img
                    src="/images/hero/agency-studio.jpg"
                    alt="SAB KA HUB DIGITAL WORLD creative agency studio workspace"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 py-1.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#d4892a]">
                      One Connected Digital Partner
                    </p>
                    <p className="text-sm font-semibold text-[#0e2245]">
                      Strategy · Design · Web Engineering · Growth
                    </p>
                  </div>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1 rounded-full bg-[#faf8f4] px-3.5 py-1.5 text-xs font-semibold text-[#0e2245] ring-1 ring-[#e7e1d6] transition hover:bg-[#0e2245] hover:text-white"
                  >
                    18+ Live Client Websites
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. ABOUT SAB KA HUB */}
      <section className="border-b border-slate-100 bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Image */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#e7e1d6] bg-[#faf8f4] p-2.5">
                <img
                  src="/images/about/team-collab.jpg"
                  alt="SAB KA HUB DIGITAL WORLD team collaborating on branding and web strategy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#e7e1d6] bg-[#faf8f4] p-4">
                  <p className="text-2xl font-bold text-[#0e2245]">2021</p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    Founded in Ajmer by Asleem Mohammad
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e7e1d6] bg-[#faf8f4] p-4">
                  <p className="text-2xl font-bold text-[#0e2245]">2 Offices</p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    Ajmer &amp; Jaipur, serving India &amp; global brands
                  </p>
                </div>
              </div>
            </div>

            {/* Editorial Story */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                About SAB KA HUB
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                Empowering Businesses with Digital Excellence Since 2021
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#364763]">
                <strong>SAB KA HUB DIGITAL WORLD</strong> is a professional
                Digital Marketing, Web Development, Graphic Designing, UGC
                Content, and Video Editing Agency based in{" "}
                <strong>Ajmer and Jaipur, Rajasthan</strong>, serving businesses
                across India and international markets including Dubai and the
                Bahamas.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#364763]">
                Founded by Asleem Mohammad during 2021 through relentless
                self-learning and hands-on client work, the agency now unites
                strategists, web developers, SEO specialists, graphic designers,
                and video editors under one roof—combining strategy, technology,
                creativity, and content for sustainable business growth.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "SEO, Local SEO, Google Ads & AI SEO / GEO",
                  "Business, WordPress & E-commerce Websites",
                  "Logo Design, Brand Identity & Packaging",
                  "UGC Content, Reels & Promotional Video Editing",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#faf8f4]/70 px-4 py-3 text-sm font-medium text-[#0e2245]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e4ed8]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about-us"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
                >
                  Read Our Story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0e2245] hover:text-[#1e4ed8]"
                >
                  View Ajmer &amp; Jaipur Offices →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. SERVICES */}
      <section
        id="services"
        className="border-b border-[#e7e1d6] bg-[#faf8f4] py-20 lg:py-26"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Our Digital Growth Solutions
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                Complete Digital Marketing, Web &amp; Creative Capabilities
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Everything your business needs to establish credibility, rank in
                search and AI discovery, and convert visitors—connected under one
                agency team.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#cfc6b8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0e2245] transition hover:border-[#0e2245]"
            >
              Explore All Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <ServicesShowcase />
        </div>
      </section>

      {/* E. WHY CHOOSE US */}
      <section className="border-b border-slate-100 bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Why Choose Us
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                One Team. Connected Digital Execution.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Rather than splitting your brand across disconnected freelancers,
                SAB KA HUB aligns your visual identity, website architecture, SEO,
                and paid campaigns around measurable business objectives.
              </p>

              <div className="mt-8 rounded-2xl border border-[#e7e1d6] bg-[#faf8f4] p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0e2245]">
                  Looking for a Digital Partner in Ajmer or Jaipur?
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  Tell us what you want to build or promote and get a tailored
                  roadmap.
                </p>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1e4ed8]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {whyChooseItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="rounded-2xl border border-[#e7e1d6] bg-[#faf8f4]/50 p-6 transition hover:border-[#cfd8e6] hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1e4ed8] ring-1 ring-[#e7e1d6]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-serif text-lg font-semibold italic text-[#d4892a]">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0e2245]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* F. PORTFOLIO / OUR WORK */}
      <section
        id="portfolio"
        className="border-b border-[#e7e1d6] bg-[#faf8f4] py-20 lg:py-26"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Selected Website Projects
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                Websites We&apos;ve Helped Bring to Life
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Explore real website design and development projects built by SAB
                KA HUB DIGITAL WORLD across renewable energy, FMCG, education,
                hospitality, manufacturing, technology, and community sectors.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#0e2245] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1e4ed8]"
            >
              View Portfolio Page
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <PortfolioGrid showSearch={true} />
        </div>
      </section>

      {/* G & I. TRUSTED CLIENTS & SECTOR SHOWCASE (NO FAKE TESTIMONIALS) */}
      <section className="border-b border-slate-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
              Trusted Clients &amp; Industries
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
              Brands &amp; Organizations We&apos;ve Partnered With
            </h2>
            <p className="mt-4 text-base text-[#475569]">
              From Ajmer and Jaipur to nationwide and international businesses, we
              support diverse brands across digital marketing, web engineering,
              and creative design.
            </p>
          </div>

          {/* Client Logos Grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="group flex flex-col items-center justify-center rounded-2xl border border-[#ede8df] bg-[#faf8f4]/50 p-5 text-center transition hover:border-[#cfd8e6] hover:bg-white hover:shadow-sm"
              >
                <div className="flex h-20 w-full items-center justify-center">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    className="max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#0e2245]">
                  {client.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748b]">
                  {client.sector}
                </p>
              </div>
            ))}
          </div>

          {/* Industries Showcase Band */}
          <div className="mt-14 rounded-3xl border border-[#e7e1d6] bg-[#faf8f4] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-md">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1e4ed8]">
                  Cross-Industry Experience
                </p>
                <h3 className="mt-2 text-2xl font-bold text-[#0e2245]">
                  Tailored Digital Work Across 8+ Sectors
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Every project is built around its industry&apos;s customer
                  journey, compliance needs, and local or global search demand.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 lg:max-w-xl lg:justify-end">
                {industriesServed.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full border border-[#dfd8cc] bg-white px-4 py-2 text-xs font-semibold text-[#0e2245]"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. BLOG & INSIGHTS */}
      <section className="border-b border-[#e7e1d6] bg-[#faf8f4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Blog &amp; Insights
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                Practical Guides &amp; Agency Perspectives
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e4ed8] hover:text-[#0e2245]"
            >
              Read All {blogPosts.length} Articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {latestPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7e1d6] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(14,34,69,0.07)]"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="block aspect-[16/9] overflow-hidden bg-[#f3efe8]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748b]">
                    <span className="font-semibold text-[#1e4ed8]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.formattedDate}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-[#0e2245]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition hover:text-[#1e4ed8]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e2245] hover:text-[#1e4ed8]"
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
      </section>

      {/* J. FAQ SECTION */}
      <section className="border-b border-slate-100 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                Clarity Before You Start
              </h2>
            </div>
            <Link
              href="/faqs"
              className="text-sm font-semibold text-[#1e4ed8] hover:text-[#0e2245]"
            >
              View All FAQs →
            </Link>
          </div>

          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      {/* K. CONTACT SECTION */}
      <section className="bg-[#faf8f4] py-20 lg:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Direct Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d4892a]">
                Contact Our Team
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0e2245] sm:text-4xl">
                Let&apos;s Build Your Next Digital Chapter.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Have a project in mind? Share what you want to build, improve, or
                promote—or reach out directly via phone, WhatsApp, or email.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center justify-between rounded-2xl border border-[#e7e1d6] bg-white p-5 transition hover:border-[#1e4ed8]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff4ff] text-[#1e4ed8]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        Call Our Team
                      </p>
                      <p className="text-base font-bold text-[#0e2245]">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#64748b]" />
                </a>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#e7e1d6] bg-white p-5 transition hover:border-emerald-600"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        WhatsApp
                      </p>
                      <p className="text-base font-bold text-[#0e2245]">
                        Chat with our team
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#64748b]" />
                </a>

                <a
                  href={siteConfig.emailHref}
                  className="flex items-center justify-between rounded-2xl border border-[#e7e1d6] bg-white p-5 transition hover:border-[#1e4ed8]"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#faf8f4] text-[#d4892a]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                        Email Us
                      </p>
                      <p className="text-base font-bold text-[#0e2245]">
                        {siteConfig.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#64748b]" />
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {siteConfig.offices.map((o) => (
                  <div
                    key={o.city}
                    className="rounded-2xl border border-[#e7e1d6] bg-white p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0e2245]">
                      {o.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {o.address}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive 3-Step Enquiry Builder */}
            <div className="lg:col-span-7">
              <ContactEnquiryBuilder />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
