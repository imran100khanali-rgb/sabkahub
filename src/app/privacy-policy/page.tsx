import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for SAB KA HUB DIGITAL WORLD (www.sabkahub.com)—explaining how we collect, use, store, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[var(--surface)] py-16 lg:py-22">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="border-b border-[var(--border)] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
            Legal &amp; Compliance
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)]">
            Privacy Policy – SAB KA HUB DIGITAL WORLD
          </h1>
          <p className="mt-3 text-sm text-[var(--text-muted)]">
            Last Updated: 01/03/2026
          </p>
        </div>

        <div className="editorial-prose mt-10">
          <p>
            Welcome to <strong>SAB KA HUB DIGITAL WORLD</strong>, a trusted
            provider of Website Development, Graphic Design, SEO, and Digital
            Marketing Services in Ajmer &amp; Jaipur, Rajasthan. We respect your
            privacy and are committed to protecting the personal information you
            share with us when using our website <strong>www.sabkahub.com</strong>.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, store, and protect
            your personal information when you visit our website or use our
            digital services. By accessing our website, you agree to the terms
            described in this Privacy Policy.
          </p>

          <h2>About SAB KA HUB DIGITAL WORLD</h2>
          <p>
            SAB KA HUB DIGITAL WORLD is a professional digital solutions agency
            based in Ajmer and Jaipur, Rajasthan, India, offering Website Design
            &amp; Development, Graphic Design &amp; Branding, Digital Marketing,
            SEO &amp; AI SEO/GEO, Video Editing &amp; Media Production, E-commerce
            Website Development, Mobile App Development enquiries, and Business
            Consulting &amp; Automation Solutions.
          </p>

          <h2>Information We Collect</h2>
          <h3>Personal Information</h3>
          <p>
            When you fill out a contact form or request a consultation, we may
            collect:
          </p>
          <ul>
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Phone / WhatsApp Number</li>
            <li>Business or Brand Name</li>
            <li>Project or Service Requirements</li>
          </ul>

          <h3>Non-Personal Information</h3>
          <p>
            We may automatically collect technical usage data such as IP address,
            browser type, device information, pages visited, and time spent on
            website pages to improve website performance, SEO optimization, and
            user experience.
          </p>

          <h2>How We Use Your Information</h2>
          <ul>
            <li>Respond to inquiries about our digital marketing, web, and design services</li>
            <li>Provide website development, branding, or SEO consultations</li>
            <li>Improve website performance and user experience</li>
            <li>Share service updates or requested project proposals</li>
            <li>Analyze website traffic and visitor behavior</li>
          </ul>

          <h2>Cookies and Tracking Technologies</h2>
          <p>
            Our website may use cookies and similar tracking technologies to
            analyze website traffic, understand visitor behavior, and improve
            website performance. You can disable cookies through your browser
            settings if you prefer not to allow them.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            To deliver digital services and analyze performance, we may work with
            trusted third-party tools including Google Analytics, Google Ads,
            social media platforms, email marketing platforms, payment
            processing systems, and web hosting providers. These services operate
            under their own respective privacy policies.
          </p>

          <h2>Data Protection and Sharing Policy</h2>
          <p>
            We implement security practices including SSL encryption, secure
            hosting infrastructure, controlled access to sensitive data, and
            regular website security updates.{" "}
            <strong>
              SAB KA HUB DIGITAL WORLD does not sell or rent your personal
              information to third parties.
            </strong>{" "}
            Data may only be shared with trusted service partners assisting
            with service delivery, payment providers, or legal authorities when
            required by law.
          </p>

          <h2>Children&apos;s Privacy &amp; Your Privacy Rights</h2>
          <p>
            Our website and services are intended for individuals and businesses
            above the age of 13 years. You may request access to, correction of,
            or deletion of your personal information, or opt out of marketing
            communications at any time by contacting us.
          </p>

          <h2>Contact SAB KA HUB DIGITAL WORLD</h2>
          <p>
            If you have questions regarding this Privacy Policy or your personal
            information, please contact:
          </p>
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
