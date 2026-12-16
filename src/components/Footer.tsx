import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight, Globe } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        {/* Editorial Top CTA Strip */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              One Connected Digital Partner
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--primary)] sm:text-4xl">
              Ready to Build Your Next{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                Digital Chapter?
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact-us#quote"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-6 py-3 text-sm font-semibold text-[var(--primary)] hover:border-[var(--accent)]"
            >
              WhatsApp Team
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <span className="inline-flex items-center rounded-xl transition-colors dark:bg-[#F8F7F3] dark:px-3 dark:py-1.5">
                <img
                  src={siteConfig.logo}
                  alt="SAB KA HUB DIGITAL WORLD"
                  className="h-11 w-auto object-contain"
                />
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              SAB KA HUB DIGITAL WORLD is a Govt. Certified Digital Marketing,
              Web Development, Graphic Designing, UGC Content, and Video Editing
              Agency established in 2021 in Ajmer &amp; Jaipur, Rajasthan—serving
              India and international markets.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {[
                { label: "Instagram", href: siteConfig.socials.instagram },
                { label: "LinkedIn", href: siteConfig.socials.linkedin },
                { label: "Facebook", href: siteConfig.socials.facebook },
                { label: "YouTube", href: siteConfig.socials.youtube },
                { label: "Pinterest", href: siteConfig.socials.pinterest },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Marketing & SEO */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--primary)]">
              Marketing &amp; SEO
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/digital-marketing"
                  className="hover:text-[var(--accent)]"
                >
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/seo" className="hover:text-[var(--accent)]">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/local-seo"
                  className="hover:text-[var(--accent)]"
                >
                  Local SEO &amp; GBP
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-seo-geo"
                  className="hover:text-[var(--accent)]"
                >
                  AI SEO &amp; GEO
                </Link>
              </li>
              <li>
                <Link
                  href="/services/social-media-marketing"
                  className="hover:text-[var(--accent)]"
                >
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/google-ads"
                  className="hover:text-[var(--accent)]"
                >
                  Google Ads &amp; PPC
                </Link>
              </li>
            </ul>
          </div>

          {/* Web, Design & Content */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--primary)]">
              Web, Design &amp; Content
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-[var(--accent)]"
                >
                  Website Design &amp; Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/wordpress-development"
                  className="hover:text-[var(--accent)]"
                >
                  WordPress Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ecommerce-development"
                  className="hover:text-[var(--accent)]"
                >
                  E-commerce Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/graphic-design"
                  className="hover:text-[var(--accent)]"
                >
                  Graphic Design &amp; Branding
                </Link>
              </li>
              <li>
                <Link
                  href="/services/logo-design"
                  className="hover:text-[var(--accent)]"
                >
                  Logo Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/video-editing"
                  className="hover:text-[var(--accent)]"
                >
                  Video Editing &amp; Reels
                </Link>
              </li>
              <li>
                <Link
                  href="/services/content-marketing"
                  className="hover:text-[var(--accent)]"
                >
                  Content Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/email-whatsapp-marketing"
                  className="hover:text-[var(--accent)]"
                >
                  Email &amp; WhatsApp Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--primary)]">
              Agency &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="hover:text-[var(--accent)]">
                  About Us &amp; Our Story
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[var(--accent)]">
                  Our Portfolio (18 Projects)
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[var(--accent)]">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[var(--accent)]">
                  Ajmer &amp; Jaipur Offices
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[var(--accent)]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="font-semibold text-[var(--primary)] hover:text-[var(--accent)]"
                >
                  Get a Free Quote
                </Link>
              </li>
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 font-semibold text-[var(--primary)] hover:text-[var(--accent)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent)]" />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-2 hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" />
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>

        {/* Locations Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-8 md:grid-cols-3">
          {siteConfig.offices.map((office) => (
            <div
              key={office.city}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--secondary)]" />
                {office.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {office.address}
              </p>
            </div>
          ))}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
              <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
              Service Coverage
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Ajmer · Jaipur · Pushkar · Across India · International Clients
              (Dubai, Bahamas &amp; Global)
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong className="font-semibold text-[var(--primary)]">
              SAB KA HUB DIGITAL WORLD
            </strong>
            . All Rights Reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-6" aria-label="Legal">
            <Link
              href="/privacy-policy"
              className="hover:text-[var(--primary)]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[var(--primary)]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/refund-policy"
              className="hover:text-[var(--primary)]"
            >
              Refund Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
