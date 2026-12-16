import React from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Globe,
} from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#e7e1d6] bg-[#faf8f4] text-[#364763]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        {/* Top Row: Brand & Columns */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <img
                src={siteConfig.logo}
                alt="SAB KA HUB DIGITAL WORLD"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#475569]">
              SAB KA HUB DIGITAL WORLD is a Govt. Certified Digital Marketing, Web
              Development, Graphic Designing, UGC Content, and Video Editing Agency
              established in 2021 in Ajmer &amp; Jaipur, Rajasthan—serving businesses
              across India and international markets.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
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
                  className="inline-flex items-center gap-1 rounded-full border border-[#dfd8cc] bg-white px-3 py-1.5 text-xs font-medium text-[#0e2245] transition hover:border-[#1e4ed8] hover:text-[#1e4ed8]"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Digital Marketing Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0e2245]">
              Marketing &amp; SEO
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services/digital-marketing" className="hover:text-[#1e4ed8]">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/seo" className="hover:text-[#1e4ed8]">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link href="/services/local-seo" className="hover:text-[#1e4ed8]">
                  Local SEO &amp; GBP
                </Link>
              </li>
              <li>
                <Link href="/services/ai-seo-geo" className="hover:text-[#1e4ed8]">
                  AI SEO &amp; GEO
                </Link>
              </li>
              <li>
                <Link href="/services/social-media-marketing" className="hover:text-[#1e4ed8]">
                  Social Media Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/google-ads" className="hover:text-[#1e4ed8]">
                  Google Ads &amp; PPC
                </Link>
              </li>
            </ul>
          </div>

          {/* Design & Web Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0e2245]">
              Web, Design &amp; Content
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/services/website-development" className="hover:text-[#1e4ed8]">
                  Website Design &amp; Development
                </Link>
              </li>
              <li>
                <Link href="/services/wordpress-development" className="hover:text-[#1e4ed8]">
                  WordPress Development
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development" className="hover:text-[#1e4ed8]">
                  E-commerce Development
                </Link>
              </li>
              <li>
                <Link href="/services/graphic-design" className="hover:text-[#1e4ed8]">
                  Graphic Design &amp; Branding
                </Link>
              </li>
              <li>
                <Link href="/services/logo-design" className="hover:text-[#1e4ed8]">
                  Logo Design
                </Link>
              </li>
              <li>
                <Link href="/services/video-editing" className="hover:text-[#1e4ed8]">
                  Video Editing &amp; Reels
                </Link>
              </li>
              <li>
                <Link href="/services/content-marketing" className="hover:text-[#1e4ed8]">
                  Content Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/email-whatsapp-marketing" className="hover:text-[#1e4ed8]">
                  Email &amp; WhatsApp Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#0e2245]">
              Agency &amp; Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="hover:text-[#1e4ed8]">
                  About Us &amp; Our Story
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[#1e4ed8]">
                  Our Portfolio (18 Projects)
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#1e4ed8]">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#1e4ed8]">
                  Ajmer &amp; Jaipur Offices
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#1e4ed8]">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="font-semibold text-[#0e2245] hover:text-[#1e4ed8]">
                  Get a Free Quote
                </Link>
              </li>
            </ul>

            <div className="mt-6 space-y-2.5 border-t border-[#e7e1d6] pt-5 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 font-semibold text-[#0e2245] hover:text-[#1e4ed8]"
              >
                <Phone className="h-4 w-4 text-[#1e4ed8]" />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-2 hover:text-[#1e4ed8]"
              >
                <Mail className="h-4 w-4 text-[#1e4ed8]" />
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1e4ed8] hover:underline"
              >
                WhatsApp Our Team
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Locations Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#e7e1d6] pt-8 md:grid-cols-3">
          {siteConfig.offices.map((office) => (
            <div
              key={office.city}
              className="rounded-xl border border-[#e7e1d6] bg-white p-4"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e2245]">
                <MapPin className="h-3.5 w-3.5 text-[#d4892a]" />
                {office.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                {office.address}
              </p>
            </div>
          ))}
          <div className="rounded-xl border border-[#e7e1d6] bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0e2245]">
              <Globe className="h-3.5 w-3.5 text-[#1e4ed8]" />
              Service Coverage
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
              Ajmer · Jaipur · Pushkar · Across India · International Clients (Dubai,
              Bahamas &amp; Global)
            </p>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#e7e1d6] pt-8 text-xs text-[#64748b] sm:flex-row">
          <p>
            © {new Date().getFullYear()}{" "}
            <strong className="font-semibold text-[#0e2245]">
              SAB KA HUB DIGITAL WORLD
            </strong>
            . All Rights Reserved.
          </p>
          <nav className="flex flex-wrap items-center gap-6" aria-label="Legal">
            <Link href="/privacy-policy" className="hover:text-[#0e2245]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#0e2245]">
              Terms &amp; Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-[#0e2245]">
              Refund Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
