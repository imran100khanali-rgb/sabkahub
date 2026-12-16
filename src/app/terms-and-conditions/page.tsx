import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms & Conditions governing the use of www.sabkahub.com and the digital marketing, web development, and graphic design services provided by SAB KA HUB DIGITAL WORLD.",
};

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-[var(--surface)] py-16 lg:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b border-[var(--border)] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Last Updated: 06/03/2026
          </p>
        </div>

        <div className="editorial-prose mt-10">
          <p>
            Welcome to <strong>SAB KA HUB DIGITAL WORLD</strong>. These Terms
            &amp; Conditions govern the use of our website{" "}
            <strong>www.sabkahub.com</strong> and the digital services we
            provide across India and internationally. By accessing or using this
            website, you agree to comply with these Terms &amp; Conditions.
          </p>

          <h2>Website Use</h2>
          <ul>
            <li>Use the website only for lawful purposes</li>
            <li>Do not engage in any activity that may harm the website or its functionality</li>
            <li>Do not attempt unauthorized access to our servers or data</li>
            <li>Do not copy, distribute, or misuse website content without permission</li>
          </ul>

          <h2>Intellectual Property Rights</h2>
          <p>
            All content on this website—including text, images, graphics, logos,
            design elements, and digital content—is the intellectual property of{" "}
            <strong>SAB KA HUB DIGITAL WORLD</strong> unless otherwise stated.
            Unauthorized reproduction, modification, distribution, or commercial
            use without written permission is prohibited.
          </p>

          <h2>Service Terms &amp; Payment Terms</h2>
          <ul>
            <li>Clients must provide accurate information and project requirements.</li>
            <li>Work begins after the agreed advance payment is received.</li>
            <li>Final project files are delivered after full payment is completed.</li>
            <li>Requests beyond the agreed scope may require additional charges.</li>
            <li>Failure to complete agreed milestones or payments may result in suspension of services.</li>
          </ul>

          <h2>Refund &amp; Cancellation</h2>
          <p>
            Refund and cancellation requests are subject to our{" "}
            <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.
            Due to the nature of digital services, refunds may not be provided
            once work has begun.
          </p>

          <h2>Digital Marketing Disclaimer &amp; Limitation of Liability</h2>
          <p>
            Results from digital marketing services such as SEO, Social Media
            Marketing, and Paid Advertising vary depending on market competition,
            platform algorithms, and business factors. Therefore, we do not
            guarantee specific rankings, traffic, or sales figures. SAB KA HUB
            DIGITAL WORLD is not liable for indirect damages, loss of business,
            or third-party technical outages beyond our control.
          </p>

          <h2>Governing Law</h2>
          <p>
            These Terms &amp; Conditions are governed by the laws of India,
            specifically under the Information Technology Act, 2000 and
            applicable legal provisions. Any disputes shall be subject to the
            jurisdiction of the courts located in Ajmer, Rajasthan, India.
          </p>

          <h2>Contact Information</h2>
          <ul>
            <li>
              <strong>Company:</strong> {siteConfig.name}
            </li>
            <li>
              <strong>Email:</strong> {siteConfig.email} /{" "}
              {siteConfig.supportEmail}
            </li>
            <li>
              <strong>Phone:</strong> {siteConfig.phone}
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
