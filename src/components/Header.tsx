"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { servicePillars, services } from "@/data/services";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `text-[15px] font-medium transition-colors duration-200 ${
      active
        ? "text-[#1e4ed8]"
        : "text-[#0e2245] hover:text-[#1e4ed8]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Subtle Top Info Bar */}
      <div className="hidden border-b border-[#e7e1d6] bg-[#faf8f4] text-xs text-[#364763] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0e2245]">
              <MapPin className="h-3.5 w-3.5 text-[#d4892a]" />
              Ajmer · Jaipur · Serving India &amp; Global Clients
            </span>
            <span className="text-[#8896ab]">|</span>
            <span>Govt. Certified Digital Agency Since {siteConfig.established}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1e4ed8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#1e4ed8]" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0e2245] transition-colors hover:text-[#1e4ed8]"
            >
              <Phone className="h-3.5 w-3.5 text-[#1e4ed8]" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/90 bg-white/95 shadow-[0_6px_28px_rgba(14,34,69,0.06)] backdrop-blur-md"
            : "border-b border-slate-200/70 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:py-3.5">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 focus:outline-none"
            aria-label="SAB KA HUB DIGITAL WORLD Home"
          >
            <img
              src={siteConfig.logo}
              alt="SAB KA HUB DIGITAL WORLD"
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Home
            </Link>
            <Link href="/about-us" className={navLinkClass(pathname === "/about-us")}>
              About
            </Link>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 py-2 ${navLinkClass(
                  pathname.startsWith("/services")
                )}`}
                aria-expanded={servicesOpen}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[#1e4ed8]" : ""
                  }`}
                />
              </button>

              {/* Mega Dropdown */}
              {servicesOpen && (
                <div className="absolute left-1/2 top-full w-[820px] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_rgba(14,34,69,0.12)]">
                    <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d4892a]">
                          Full-Service Capabilities
                        </p>
                        <p className="text-sm font-medium text-[#0e2245]">
                          Connected strategy, web engineering, design &amp; growth
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#faf8f4] px-3.5 py-1.5 text-xs font-semibold text-[#0e2245] ring-1 ring-[#e7e1d6] transition hover:bg-[#0e2245] hover:text-white"
                      >
                        All Services
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                      {servicePillars.map((pillar) => {
                        const pillarServices = services.filter((s) =>
                          pillar.slugs.includes(s.slug)
                        );
                        return (
                          <div key={pillar.id}>
                            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1e4ed8]">
                              {pillar.title}
                            </p>
                            <ul className="space-y-1.5">
                              {pillarServices.map((svc) => (
                                <li key={svc.slug}>
                                  <Link
                                    href={`/services/${svc.slug}`}
                                    className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-[#364763] transition hover:bg-[#faf8f4] hover:text-[#0e2245]"
                                  >
                                    <span className="font-medium group-hover:translate-x-0.5 transition-transform">
                                      {svc.shortTitle}
                                    </span>
                                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100 text-[#1e4ed8]" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/portfolio"
              className={navLinkClass(pathname === "/portfolio")}
            >
              Portfolio
            </Link>
            <Link
              href="/blog"
              className={navLinkClass(pathname.startsWith("/blog"))}
            >
              Blog
            </Link>
            <Link
              href="/contact-us"
              className={navLinkClass(pathname === "/contact-us")}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={siteConfig.phoneHref}
              className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-[#0e2245] transition hover:bg-[#faf8f4] xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-[#1e4ed8]" />
              Call Now
            </a>
            <Link
              href="/contact-us#quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#0e2245] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1e4ed8] hover:shadow-md"
            >
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/contact-us#quote"
              className="rounded-full bg-[#0e2245] px-3.5 py-2 text-xs font-semibold text-white sm:text-sm"
            >
              Free Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0e2245] transition hover:bg-slate-50"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="max-h-[82vh] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-4 lg:hidden">
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
              >
                About Us
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 space-y-3 rounded-xl bg-[#faf8f4] p-3">
                    <Link
                      href="/services"
                      className="block px-2 py-1 text-sm font-semibold text-[#1e4ed8]"
                    >
                      View All Services →
                    </Link>
                    {servicePillars.map((pillar) => {
                      const items = services.filter((s) =>
                        pillar.slugs.includes(s.slug)
                      );
                      return (
                        <div key={pillar.id}>
                          <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                            {pillar.title}
                          </p>
                          <div className="mt-1 space-y-0.5">
                            {items.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                className="block rounded-md px-2 py-1.5 text-sm text-[#0e2245] hover:bg-white"
                              >
                                {svc.shortTitle}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/portfolio"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
              >
                Portfolio
              </Link>
              <Link
                href="/blog"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
              >
                Blog &amp; Insights
              </Link>
              <Link
                href="/locations"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
              >
                Locations (Ajmer &amp; Jaipur)
              </Link>
              <Link
                href="/contact-us"
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0e2245] hover:bg-[#faf8f4]"
              >
                Contact Us
              </Link>
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-[#0e2245]"
              >
                <Phone className="h-4 w-4 text-[#1e4ed8]" />
                Call Us
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0e2245] px-3 py-2.5 text-sm font-semibold text-white"
              >
                WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
