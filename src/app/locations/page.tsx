import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight, Globe2 } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Locations — Ajmer, Jaipur & Pushkar Digital Services",
  description:
    "Visit SAB KA HUB DIGITAL WORLD offices in Ajmer (Hathi Bhata) and Jaipur (Jagdamba Nagar, Heerawala), Rajasthan. Serving Ajmer, Jaipur, Pushkar, India & global clients.",
};

export default function LocationsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              Our Locations · Rajasthan, India
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
              Digital Marketing &amp; Web Solutions in{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                Ajmer &amp; Jaipur
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Find SAB KA HUB DIGITAL WORLD in Ajmer and Jaipur, Rajasthan. We
              also support hospitality, tourism, and local businesses in Pushkar
              alongside clients across India and international markets.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {siteConfig.offices.map((office, idx) => (
              <div
                key={office.city}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                    Location 0{idx + 1} · {office.city}, {office.state}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-[var(--primary)]">
                    {office.label}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {office.description}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                      <p className="text-sm font-semibold text-[var(--primary)]">
                        {office.address}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
                  >
                    Get Directions
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--accent)]" />
                    Call Office
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                Regional Service Coverage
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[var(--primary)]">
                Digital Marketing for Pushkar Businesses
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                From our nearby Ajmer office, we partner with Pushkar hotels,
                resorts, cafés, tour operators, boutiques, and local service
                providers on Local SEO, Google Business Profile optimization,
                websites, Reels, and paid campaigns.
              </p>
              <Link
                href="/contact-us#quote"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                Discuss a Pushkar project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                <Globe2 className="h-4 w-4" />
                India &amp; Worldwide
              </div>
              <h3 className="mt-2 text-2xl font-bold text-[var(--primary)]">
                Remote Project Collaboration
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                Beyond Rajasthan, SAB KA HUB DIGITAL WORLD collaborates
                remotely with brands across India as well as international
                clients in Dubai, the Bahamas, and global markets.
              </p>
              <Link
                href="/contact-us#quote"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
              >
                Start a remote collaboration
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
