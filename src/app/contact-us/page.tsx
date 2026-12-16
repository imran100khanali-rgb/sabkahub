import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { ContactEnquiryBuilder } from "@/components/ContactEnquiryBuilder";

export const metadata: Metadata = {
  title: "Contact Us & Get a Free Quote",
  description:
    "Contact SAB KA HUB DIGITAL WORLD in Ajmer and Jaipur, Rajasthan. Call +91 82786 75843, email info@sabkahub.com, or build your project brief online.",
};

export default function ContactUsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              Contact SAB KA HUB DIGITAL WORLD
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
              Let&apos;s Build Your Next{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                Digital Success Story.
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Looking for a website development company or digital marketing
              agency in Ajmer or Jaipur? Tell us what you are planning and
              let&apos;s map out the right next step.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "Ajmer & Jaipur offices",
                "Serving clients across India",
                "Remote global collaboration",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold text-[var(--primary)]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 hover:border-[var(--accent)]"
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
                className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 hover:border-emerald-600"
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
                      Message our team directly
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>

              <a
                href={siteConfig.emailHref}
                className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--secondary)]/15 text-[var(--secondary)]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </p>
                    <p className="text-base font-bold text-[var(--primary)]">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
              </a>

              <div className="space-y-4 pt-4">
                <h2 className="text-lg font-bold text-[var(--primary)]">
                  Our Offices in Rajasthan
                </h2>
                {siteConfig.offices.map((office) => (
                  <div
                    key={office.city}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      <MapPin className="h-4 w-4 text-[var(--secondary)]" />
                      {office.label}
                    </div>
                    <p className="mt-2 text-sm font-medium text-[var(--primary)]">
                      {office.address}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {office.description}
                    </p>
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                    >
                      Get Directions on Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactEnquiryBuilder />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
