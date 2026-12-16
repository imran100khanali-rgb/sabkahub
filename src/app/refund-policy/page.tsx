import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Refund and Cancellation Policy for digital marketing, web development, SEO, and graphic design services provided by SAB KA HUB DIGITAL WORLD.",
};

export default function RefundPolicyPage() {
  return (
    <section className="bg-[var(--surface)] py-16 lg:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b border-[var(--border)] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)]">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Last Updated: 06/03/2026
          </p>
        </div>

        <div className="editorial-prose mt-10">
          <p>
            At <strong>SAB KA HUB DIGITAL WORLD</strong>, we strive to deliver
            transparent, high-quality Digital Marketing, Website Development,
            SEO, Graphic Design, and Video Editing services. Because digital
            creative work involves dedicated planning, specialist hours, and
            custom deliverables, please review our refund and cancellation terms
            carefully before confirming a project.
          </p>

          <h2>Project Commencement &amp; Scope</h2>
          <p>
            Work begins once the project scope, deliverables, timeline, and
            agreed advance payment are confirmed. Before initiating work, we
            encourage clients to review all proposal details and clarify any
            questions with our team.
          </p>

          <h2>Refund Eligibility</h2>
          <ul>
            <li>
              <strong>Before Work Commences:</strong> If a cancellation request
              is submitted in writing before discovery, design, development, or
              campaign setup has begun, any advance payment may be reviewed for
              a partial or full refund minus applicable administrative or payment
              gateway charges.
            </li>
            <li>
              <strong>Once Work Has Begun:</strong> Due to the custom nature of
              digital services (strategy, design concepts, coding, content
              creation, and campaign setup), payments for completed stages or
              active work cycles are generally non-refundable.
            </li>
            <li>
              <strong>Third-Party Costs:</strong> Domain registrations, web
              hosting plans, premium themes/plugins, stock licenses, and paid
              advertising budgets (Google Ads / Meta Ads) paid to third-party
              providers are strictly non-refundable.
            </li>
          </ul>

          <h2>Monthly Retainers &amp; Ongoing Services</h2>
          <p>
            For ongoing SEO, Social Media Management, Website Maintenance, or
            PPC retainers, clients may request cancellation of the upcoming
            billing cycle by providing written notice at least 7 days prior to
            the next renewal date. Completed or active monthly cycles are not
            prorated or refunded.
          </p>

          <h2>Revisions &amp; Issue Resolution</h2>
          <p>
            If you have concerns regarding a deliverable, please notify our team
            promptly so we can address refinements within your agreed project
            revision rounds. Our goal is always fair, accountable resolution.
          </p>

          <h2>Related Policies &amp; Contact</h2>
          <p>
            This policy should be read alongside our{" "}
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link> and{" "}
            <Link href="/privacy-policy">Privacy Policy</Link>. For billing or
            cancellation enquiries, contact us:
          </p>
          <ul>
            <li>
              <strong>Email:</strong> {siteConfig.email} /{" "}
              {siteConfig.supportEmail}
            </li>
            <li>
              <strong>Phone / WhatsApp:</strong> {siteConfig.phone}
            </li>
            <li>
              <strong>Location:</strong> Ajmer &amp; Jaipur, Rajasthan, India
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
