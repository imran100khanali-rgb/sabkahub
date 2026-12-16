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
import { ThemeToggle } from "@/components/ThemeToggle";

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
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center px-3 py-2 rounded-full text-sm font-medium tracking-[-0.01em] transition-colors duration-200 ${
      active
        ? "bg-[var(--accent)]/10 text-[var(--accent)] font-semibold"
        : "text-[var(--primary)] hover:bg-[var(--bg)] hover:text-[var(--accent)]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Studio Top Bar */}
      <div className="hidden border-b border-[var(--border)] bg-[var(--bg)] text-xs text-[var(--text-muted)] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--primary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--secondary)]" />
              Ajmer · Jaipur · India &amp; Global
            </span>
            <span className="text-[var(--border)]">|</span>
            <span>Govt. Certified Agency · Est. {siteConfig.established}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--primary)] hover:text-[var(--accent)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div
        className={`w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-[var(--border)] bg-[var(--surface)]/92 shadow-[var(--shadow-soft)] backdrop-blur-md"
            : "border-[var(--border)] bg-[var(--surface)]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center focus:outline-none"
            aria-label="SAB KA HUB DIGITAL WORLD Home"
          >
            <span className="inline-flex items-center rounded-xl transition-colors dark:bg-[#F8F7F3] dark:px-2.5 dark:py-1">
              <img
                src={siteConfig.logo}
                alt="SAB KA HUB DIGITAL WORLD"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </span>
          </Link>

          {/* Centered Desktop Navigation */}
          <nav
            className="hidden items-center gap-1.5 lg:flex"
            aria-label="Main navigation"
          >
            <Link href="/" className={navLinkClass(pathname === "/")}>
              Home
            </Link>
            <Link
              href="/about-us"
              className={navLinkClass(pathname === "/about-us")}
            >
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
                className={`gap-1 ${navLinkClass(
                  pathname.startsWith("/services")
                )}`}
                aria-expanded={servicesOpen}
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-[var(--accent)]" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 top-full w-[820px] -translate-x-1/2 pt-3">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[var(--shadow-card)]">
                    <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
                          Full-Service Capabilities
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[var(--primary)]">
                          Connected strategy, web engineering, design &amp; growth
                        </p>
                      </div>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        All 14 Services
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
                            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
                              {pillar.title}
                            </p>
                            <ul className="space-y-1">
                              {pillarServices.map((svc) => (
                                <li key={svc.slug}>
                                  <Link
                                    href={`/services/${svc.slug}`}
                                    className="group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm text-[var(--text-muted)] hover:bg-[var(--bg)] hover:text-[var(--primary)]"
                                  >
                                    <span className="font-medium transition-transform group-hover:translate-x-0.5">
                                      {svc.shortTitle}
                                    </span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)] opacity-0 transition group-hover:opacity-100" />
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

          {/* Right Controls */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <Link
              href="/contact-us#quote"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[var(--accent-hover)]"
            >
              Get a Free Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle compact />
            <Link
              href="/contact-us#quote"
              className="rounded-full bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white sm:text-sm"
            >
              Free Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="max-h-[82vh] overflow-y-auto border-t border-[var(--border)] bg-[var(--surface)] px-4 pb-6 pt-4 lg:hidden">
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              <Link
                href="/"
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
              >
                Home
              </Link>
              <Link
                href="/about-us"
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
              >
                About Us
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                    <Link
                      href="/services"
                      className="block px-2 py-1 text-sm font-semibold text-[var(--accent)]"
                    >
                      View All Services →
                    </Link>
                    {servicePillars.map((pillar) => {
                      const items = services.filter((s) =>
                        pillar.slugs.includes(s.slug)
                      );
                      return (
                        <div key={pillar.id}>
                          <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                            {pillar.title}
                          </p>
                          <div className="mt-1 space-y-0.5">
                            {items.map((svc) => (
                              <Link
                                key={svc.slug}
                                href={`/services/${svc.slug}`}
                                className="block rounded-lg px-2 py-1.5 text-sm text-[var(--primary)] hover:bg-[var(--surface)]"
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
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
              >
                Portfolio
              </Link>
              <Link
                href="/blog"
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
              >
                Blog &amp; Insights
              </Link>
              <Link
                href="/locations"
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
              >
                Locations (Ajmer &amp; Jaipur)
              </Link>
              <Link
                href="/contact-us"
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[var(--primary)] hover:bg-[var(--bg)]"
              >
                Contact Us
              </Link>
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm font-semibold text-[var(--primary)]"
              >
                <Phone className="h-4 w-4 text-[var(--accent)]" />
                Call Us
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-sm font-semibold text-white"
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
